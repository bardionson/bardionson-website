import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured, listResearchJobs } from "@/lib/research/db";
import {
  resolveResearchConfig,
  verifyResearchToken,
} from "@/lib/research/engine";
import { createBackgroundJob } from "@/lib/research/worker";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

function reply(error: string, status: number) {
  return NextResponse.json(
    { error },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function GET(request: NextRequest) {
  const { config, status } = resolveResearchConfig();
  if (!config) {
    return reply(
      "AI research is not connected yet. Check the server configuration.",
      503,
    );
  }
  if (!verifyResearchToken(request, config.adminToken)) {
    return reply("Editor access required.", 401);
  }
  if (!isDatabaseConfigured()) {
    return reply("Neon database (DATABASE_URL) is not configured.", 503);
  }

  try {
    const jobs = await listResearchJobs(25);
    return NextResponse.json(
      { jobs, status },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return reply("Could not load saved research jobs.", 500);
  }
}

export async function POST(request: NextRequest) {
  const { config } = resolveResearchConfig();
  if (!config) {
    return reply(
      "AI research is not connected yet. Check the server configuration.",
      503,
    );
  }
  if (!verifyResearchToken(request, config.adminToken)) {
    return reply("Editor access required.", 401);
  }
  if (!isDatabaseConfigured()) {
    return reply("Neon database (DATABASE_URL) is not configured.", 503);
  }

  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (Buffer.byteLength(text, "utf8") > 32000) {
      return reply("Source submission is too large.", 413);
    }
    body = JSON.parse(text);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return reply("Invalid source submission.", 400);
    }
  } catch {
    return reply("Invalid JSON submission.", 400);
  }

  try {
    const created = await createBackgroundJob({
      sourceUrl: typeof body.sourceUrl === "string" ? body.sourceUrl : "",
      subject: typeof body.subject === "string" ? body.subject : "",
      author: typeof body.author === "string" ? body.author : "",
      relationship:
        typeof body.relationship === "string" ? body.relationship : "",
      sourceText: typeof body.sourceText === "string" ? body.sourceText : "",
      followLinks: body.followLinks !== false,
    });
    if (!created.ok) {
      return reply(created.error, created.status);
    }
    return NextResponse.json(
      { job: created.job },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return reply("Could not create background research job.", 500);
  }
}
