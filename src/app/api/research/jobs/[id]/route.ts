import { NextRequest, NextResponse } from "next/server";
import {
  getResearchJobWithItems,
  isDatabaseConfigured,
  stopResearchJob,
  updateItemClaimReview,
} from "@/lib/research/db";
import {
  resolveResearchConfig,
  verifyResearchToken,
} from "@/lib/research/engine";
import { processResearchBatch } from "@/lib/research/worker";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

function reply(error: string, status: number) {
  return NextResponse.json(
    { error },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function GET(
  request: NextRequest,
  context: { params: { id: string } },
) {
  const { config } = resolveResearchConfig();
  if (!config) return reply("AI research is not connected yet.", 503);
  if (!verifyResearchToken(request, config.adminToken)) {
    return reply("Editor access required.", 401);
  }
  if (!isDatabaseConfigured()) {
    return reply("Neon database (DATABASE_URL) is not configured.", 503);
  }

  try {
    const data = await getResearchJobWithItems(context.params.id);
    if (!data) return reply("Research job not found.", 404);
    return NextResponse.json(data, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return reply("Could not load research job.", 500);
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: { id: string } },
) {
  const { config } = resolveResearchConfig();
  if (!config) return reply("AI research is not connected yet.", 503);
  if (!verifyResearchToken(request, config.adminToken)) {
    return reply("Editor access required.", 401);
  }
  if (!isDatabaseConfigured()) {
    return reply("Neon database (DATABASE_URL) is not configured.", 503);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return reply("Invalid request body.", 400);
    }
  } catch {
    return reply("Invalid JSON body.", 400);
  }

  const jobId = context.params.id;
  const action = body.action;

  try {
    if (action === "tick") {
      await processResearchBatch({ jobId, maxItems: 3, maxMs: 35000 });
    } else if (action === "stop") {
      await stopResearchJob(jobId);
    } else if (action === "review") {
      const itemId = Number(body.itemId);
      const claimIndex = Number(body.claimIndex);
      const review = body.review;
      if (
        !Number.isInteger(itemId) ||
        !Number.isInteger(claimIndex) ||
        (review !== "accepted" && review !== "rejected")
      ) {
        return reply("Invalid review update.", 400);
      }
      const updated = await updateItemClaimReview({
        jobId,
        itemId,
        claimIndex,
        review,
      });
      if (!updated) return reply("Claim not found.", 404);
    } else {
      return reply("Unknown action.", 400);
    }

    const data = await getResearchJobWithItems(jobId);
    if (!data) return reply("Research job not found.", 404);
    return NextResponse.json(data, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return reply("Could not update research job.", 500);
  }
}
