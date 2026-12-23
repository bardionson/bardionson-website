import { timingSafeEqual } from "node:crypto";
import { BlobNotFoundError, get, head, put } from "@vercel/blob";
import { Resend } from "resend";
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

  const apiKey = process.env.RESEND_API_KEY?.trim();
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
