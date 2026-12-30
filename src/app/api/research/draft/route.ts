import { NextRequest, NextResponse } from "next/server";
import {
  analyzeSourceWithAi,
  resolveResearchConfig,
  verifyResearchToken,
} from "@/lib/research/engine";
import {
  MAX_SOURCE_TEXT,
  readPublicSource,
} from "@/lib/research/public-source";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const buckets = new Map<string, { count: number; expires: number }>();
let loggedConfigurationIssue = false;

function reply(error: string, status: number) {
  return NextResponse.json(
    { error },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

function unavailable(issues: string[]) {
  if (process.env.VERCEL === "1" && !loggedConfigurationIssue) {
    loggedConfigurationIssue = true;
    console.error("Editorial research configuration:", issues.join("; "));
  }
  return reply(
    "AI research is not connected yet. The public archive works without API credentials; the editor must configure the protected research service.",
    503,
  );
}

export async function POST(request: NextRequest) {
  const { config, status: configStatus } = resolveResearchConfig();
  if (!config) return unavailable(configStatus.issues);

  if (!verifyResearchToken(request, config.adminToken))
    return reply("Editor access required.", 401);

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 32000) return reply("Source submission is too large.", 413);
  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (Buffer.byteLength(text, "utf8") > 32000)
      return reply("Source submission is too large.", 413);
    body = JSON.parse(text);
    if (!body || typeof body !== "object" || Array.isArray(body))
      return reply("Invalid source submission.", 400);
  } catch {
    return reply("Invalid JSON submission.", 400);
  }

  const mode = body.mode ?? "draft";
  const subjectInput = body.subject ?? "";
  const sourceUrl = body.sourceUrl;
  const passage = body.sourceText ?? "";
  const authorInput = body.author ?? "";
  const relationshipInput = body.relationship ?? "";
  if (
    typeof mode !== "string" ||
    !["draft", "discover", "linked"].includes(mode) ||
    typeof subjectInput !== "string" ||
    subjectInput.trim().length === 1 ||
    subjectInput.length > 120 ||
    typeof passage !== "string" ||
    (passage.trim().length > 0 && passage.trim().length < 40) ||
    passage.length > MAX_SOURCE_TEXT ||
    typeof sourceUrl !== "string" ||
    sourceUrl.length > 2000 ||
    typeof authorInput !== "string" ||
    authorInput.length > 120 ||
    typeof relationshipInput !== "string" ||
    relationshipInput.length > 160
  )
    return reply(
      "Provide a source URL. A pasted passage must contain 40–18,000 characters.",
      400,
    );
  try {
    const url = new URL(sourceUrl);
    if (
      !["https:", "http:"].includes(url.protocol) ||
      url.username ||
      url.password
    )
      return reply("Provide a public HTTP or HTTPS source reference.", 400);
  } catch {
    return reply("Invalid source URL.", 400);
  }

  // Keep manual requests and automated link reading on separate per-instance limits.
  const current = Date.now();
  const bucketKey = mode === "linked" ? "linked" : "editor";
  const limit = mode === "linked" ? 30 : 5;
  const windowMs = mode === "linked" ? 60000 : 300000;
  const bucket = buckets.get(bucketKey);
  if (bucket && bucket.expires > current && bucket.count >= limit)
    return NextResponse.json(
      { error: "Research limit reached. Please wait before retrying." },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          "Retry-After": String(
            Math.max(1, Math.ceil((bucket.expires - current) / 1000)),
          ),
        },
      },
    );
  if (bucket && bucket.expires > current) bucket.count++;
  else buckets.set(bucketKey, { count: 1, expires: current + windowMs });

  let fetched: Awaited<ReturnType<typeof readPublicSource>> | undefined;
  const namedSubject = subjectInput.trim();
  const subject = namedSubject || "Artists and works named in the source";
  if (!passage.trim() || mode === "discover") {
    try {
      fetched = await readPublicSource(sourceUrl, namedSubject);
    } catch (error) {
      const detail =
        error instanceof Error && error.message.length < 150
          ? error.message
          : "The source could not be downloaded.";
      return reply(
        `Could not read the source. ${detail} You can paste a passage instead.`,
        422,
      );
    }
  }
  if (mode === "discover" && fetched) {
    return NextResponse.json(
      {
        source: { url: fetched.url, title: fetched.title },
        links: fetched.links,
        linksTruncated: fetched.linksTruncated,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  const sourceText = fetched?.text ?? passage.trim();
  if (sourceText.length < 40)
    return reply("The page did not contain enough text to research.", 422);
  const source = {
    url: fetched?.url ?? sourceUrl,
    title: fetched?.title,
    author: authorInput.trim() || fetched?.author || "Author unspecified",
    relationship: relationshipInput.trim() || "Relationship unspecified",
  };

  const analysis = await analyzeSourceWithAi({
    config,
    subject,
    namedSubject,
    sourceUrl: source.url,
    author: source.author,
    relationship: source.relationship,
    sourceText,
  });

  if (!analysis.ok) {
    const headers = new Headers({ "Cache-Control": "no-store" });
    if (analysis.retryAfter) {
      headers.set("Retry-After", String(analysis.retryAfter));
    }
    return NextResponse.json(
      { error: analysis.error, stopResearch: analysis.stopResearch },
      { status: analysis.status, headers },
    );
  }

  return NextResponse.json(
    {
      subject,
      claims: analysis.claims,
      model: analysis.model,
      source,
      links: mode === "draft" ? (fetched?.links ?? []) : [],
      textTruncated: fetched?.textTruncated ?? false,
      warning: fetched
        ? "Unpublished AI proposal based on text fetched from the cited page."
        : "Unpublished AI proposal based on the passage you supplied.",
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
