import { timingSafeEqual } from "node:crypto";
import { BlobNotFoundError, get, head, put } from "@vercel/blob";
import { Resend } from "resend";
import { studioDispatchResendKey } from "@/lib/studio-dispatch-config";
import { absoluteUrl } from "@/lib/site";
import {
  publishedDispatchPaths,
  readDispatchPage,
  studioDispatchMessage,
} from "@/lib/studio-dispatch";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;

const baselinePath = "studio-dispatch/v2/launch-baseline.json";

async function fetchPublished(path: string) {
  const response = await fetch(absoluteUrl(path), {
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Could not read the published page.");
  return response.text();
}

async function readBaseline(token: string) {
  const saved = await get(baselinePath, { access: "public", token });
  if (!saved) return null;
  if (saved.statusCode !== 200)
    throw new Error("Could not read the launch baseline.");
  const paths: unknown = await new Response(saved.stream).json();
  if (
    !Array.isArray(paths) ||
    !paths.length ||
    !paths.every((path) => typeof path === "string")
  ) {
    throw new Error("Invalid launch baseline.");
  }
  return new Set<string>(paths);
}

async function saveBaseline(paths: string[], token: string) {
  try {
    await put(baselinePath, JSON.stringify(paths), {
      access: "public",
      contentType: "application/json",
      allowOverwrite: false,
      addRandomSuffix: false,
      token,
    });
  } catch (error) {
    if (!(await hasClaim(baselinePath, token))) throw error;
  }
}

function hasClaim(path: string, token: string) {
  return head(path, { token }).then(
    () => true,
    (error: unknown) => {
      if (error instanceof BlobNotFoundError) return false;
      throw error;
    },
  );
}

async function claimPost(path: string, token: string) {
  try {
    // Store a marker without email addresses, credentials, or provider IDs.
    await put(path, "Broadcast claimed", {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: false,
      token,
    });
    return true;
  } catch (error) {
    // Another invocation may have claimed the post. Never send twice.
    if (await hasClaim(path, token)) return false;
    throw error;
  }
}

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret)
    return Response.json(
      { error: "Studio Dispatch is not configured." },
      { status: 503 },
    );
  const actual = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  const apiKey = studioDispatchResendKey();
  const segmentId =
    process.env.RESEND_SEGMENT_ID?.trim() ||
    process.env.RESEND_AUDIENCE_ID?.trim();
  const from =
    process.env.STUDIO_DISPATCH_FROM_EMAIL?.trim() ||
    process.env.RESEND_FROM_EMAIL?.trim();
  const address = process.env.STUDIO_DISPATCH_MAILING_ADDRESS?.trim();
  const blobToken = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (!apiKey || !segmentId || !from || !address || !blobToken) {
    return Response.json(
      { error: "Studio Dispatch is not configured." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  let paths: string[];
  let baseline: Set<string> | null;
  try {
    paths = publishedDispatchPaths(await fetchPublished("/sitemap.xml"));
    baseline = await readBaseline(blobToken);
    if (baseline === null) {
      // The first run records the existing site without emailing its archive.
      await saveBaseline(paths, blobToken);
      return Response.json({ initialized: true, queued: 0 });
    }
  } catch {
    console.error(
      "Studio Dispatch could not read the sitemap or launch baseline.",
    );
    return Response.json(
      { error: "Could not check publications." },
      { status: 502 },
    );
  }

  let queued = 0;
  let failures = 0;
  for (const path of paths) {
    if (baseline.has(path)) continue;
    const claim = "studio-dispatch/v2/sent" + path + ".txt";
    let draftId: string | undefined;
    try {
      if (await hasClaim(claim, blobToken)) continue;

      // Create a draft first. A duplicate draft from an overlapping run can
      // never send because only one invocation may create the Blob marker.
      const page = readDispatchPage(await fetchPublished(path), path);
      const draft = await resend.broadcasts.create({
        ...studioDispatchMessage(page, address),
        segmentId,
        from,
      });
      if (draft.error || !draft.data?.id) {
        console.error("Studio Dispatch draft failed", path, draft.error?.name);
        failures++;
        continue;
      }
      draftId = draft.data.id;
      if (!(await claimPost(claim, blobToken))) continue;

      // Keep the marker if the send outcome is uncertain. An operator can
      // check this exact broadcast in Resend before retrying the send.
      const sent = await resend.broadcasts.send(draftId);
      if (sent.error || !sent.data?.id) {
        console.error(
          "Studio Dispatch send needs review",
          path,
          draftId,
          sent.error?.name,
        );
        failures++;
        continue;
      }
      queued++;
    } catch {
      console.error("Studio Dispatch needs review", path, draftId);
      failures++;
    }
  }

  return Response.json({ queued, failures }, { status: failures ? 502 : 200 });
}

// Deployment operator endpoint. It prepares the subscriber audience and never sends a broadcast.
export async function POST(request: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  const actual = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from("Bearer " + secret);
  if (
    !secret ||
    actual.length !== expected.length ||
    !timingSafeEqual(actual, expected)
  ) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
  const apiKey = studioDispatchResendKey();
  if (!apiKey)
    return Response.json(
      { error: "Resend is not configured." },
      { status: 503 },
    );
  const resend = new Resend(apiKey);
  const segmentName = "Studio Dispatch · bardionson.art";
  const input = new URL(request.url).searchParams;
  const action = input.get("action");
  try {
    if (action === "prepare") {
      const domains = await resend.domains.list({ limit: 100 });
      if (domains.error || !domains.data) {
        return Response.json(
          {
            error: "Cannot inspect Resend domains.",
            detail: domains.error?.name,
          },
          { status: 502 },
        );
      }
      const verifiedDomains = domains.data.data
        .filter(
          ({ name, status }) =>
            status === "verified" && /(^|\.)bardionson\.(art|com)$/.test(name),
        )
        .map(({ name }) => name);
      const segments = await resend.segments.list({ limit: 100 });
      if (segments.error || !segments.data) {
        return Response.json(
          {
            error: "Cannot inspect Resend segments.",
            detail: segments.error?.name,
          },
          { status: 502 },
        );
      }
      const matches = segments.data.data.filter(
        (segment) => segment.name === segmentName,
      );
      if (matches.length > 1 || segments.data.has_more) {
        return Response.json(
          { error: "The newsletter segment requires manual identification." },
          { status: 409 },
        );
      }
      let segmentId = matches[0]?.id;
      if (!segmentId) {
        const created = await resend.segments.create({ name: segmentName });
        if (created.error || !created.data?.id) {
          return Response.json(
            {
              error: "Cannot create the newsletter segment.",
              detail: created.error?.name,
            },
            { status: 502 },
          );
        }
        segmentId = created.data.id;
      }
      return Response.json({ segmentId, verifiedDomains });
    }
    if (action === "enroll") {
      const segmentId = input.get("segmentId");
      const after = input.get("after") || undefined;
      if (!segmentId)
        return Response.json({ error: "Segment required." }, { status: 400 });
      const segment = await resend.segments.get(segmentId);
      if (segment.error || segment.data?.name !== segmentName) {
        return Response.json(
          { error: "Studio Dispatch segment not found." },
          { status: 404 },
        );
      }
      const contacts = await resend.contacts.list({ limit: 20, after });
      if (contacts.error || !contacts.data) {
        return Response.json(
          {
            error: "Cannot read existing subscriptions.",
            detail: contacts.error?.name,
          },
          { status: 502 },
        );
      }
      let added = 0;
      let skipped = 0;
      for (const contact of contacts.data.data) {
        if (contact.unsubscribed !== false) {
          skipped++;
          continue;
        }
        // Stay below Resend's default request rate.
        await new Promise((resolve) => setTimeout(resolve, 550));
        const result = await resend.contacts.segments.add({
          contactId: contact.id,
          segmentId,
        });
        if (result.error) {
          const memberships = await resend.contacts.segments.list({
            contactId: contact.id,
          });
          if (!memberships.data?.data.some((entry) => entry.id === segmentId)) {
            return Response.json(
              {
                error: "Could not enroll a subscribed contact.",
                detail: result.error.name,
              },
              { status: 502 },
            );
          }
        }
        added++;
      }
      const cursor = contacts.data.has_more
        ? contacts.data.data.at(-1)?.id
        : null;
      return Response.json({ added, skipped, cursor });
    }
    if (action === "announce") {
      const segmentId = process.env.RESEND_SEGMENT_ID?.trim();
      const address = process.env.STUDIO_DISPATCH_MAILING_ADDRESS?.trim();
      const from = process.env.STUDIO_DISPATCH_FROM_EMAIL?.trim();
      const token = process.env.BLOB_READ_WRITE_TOKEN?.trim();
      if (!segmentId || !address || !from || !token) {
        return Response.json(
          { error: "Announcement settings are incomplete." },
          { status: 503 },
        );
      }
      const baseline = await readBaseline(token);
      if (!baseline)
        return Response.json(
          { error: "Initialize the launch baseline first." },
          { status: 409 },
        );
      const claim = "studio-dispatch/v2/invisible-canon-announcement.txt";
      if (await hasClaim(claim, token)) {
        return Response.json(
          {
            error:
              "The announcement was already claimed. Check the broadcast in Resend.",
          },
          { status: 409 },
        );
      }

      const postPath = "/news/the-invisible-canon-ai-art-superrare";
      const article = readDispatchPage(
        await fetchPublished(postPath),
        postPath,
      );
      const message = studioDispatchMessage(article, address);
      const footer = message.html.slice(message.html.indexOf("<hr>"));
      const draft = await resend.broadcasts.create({
        name: "Studio Dispatch / The Invisible Canon launch",
        from,
        replyTo: message.replyTo,
        segmentId,
        subject:
          "The Invisible Canon: a new essay and artist research dashboard",
        html:
          "<p>Hi,</p>" +
          "<p>Ten flips tell you that a work can circulate. What can a single sale followed by years in one collection tell us? I wrote about that question and the history of early AI art on SuperRare in my latest essay, <em>The Invisible Canon</em>.</p>" +
          '<p><a href="' +
          absoluteUrl(postPath) +
          '">Read the essay</a></p>' +
          "<p>I also opened a public preview of the research dashboard. You can explore artists’ timelines, see who exhibited together, and follow links to the sources. The first Worth Revisiting selections are Lawrence W. Lee, Ness Nissla, and Brandi Kyle.</p>" +
          '<p><a href="' +
          absoluteUrl("/research") +
          '">Explore the artist research dashboard</a></p>' +
          "<p>Thanks for reading,<br>Bård</p>" +
          footer,
      });
      if (draft.error || !draft.data?.id) {
        return Response.json(
          {
            error: "Could not create the announcement.",
            detail: draft.error?.name,
          },
          { status: 502 },
        );
      }
      if (!(await claimPost(claim, token))) {
        return Response.json(
          { error: "The announcement was already claimed." },
          { status: 409 },
        );
      }
      console.info(
        "Studio Dispatch launch announcement broadcast",
        draft.data.id,
      );
      const sent = await resend.broadcasts.send(draft.data.id);
      if (sent.error || !sent.data?.id) {
        return Response.json(
          {
            error: "Confirm the announcement status before retrying.",
            broadcastId: draft.data.id,
            detail: sent.error?.name,
          },
          { status: 502 },
        );
      }
      return Response.json({ queued: true, broadcastId: draft.data.id });
    }
    return Response.json({ error: "Unknown setup action." }, { status: 400 });
  } catch {
    return Response.json(
      { error: "Could not prepare Studio Dispatch." },
      { status: 502 },
    );
  }
}
