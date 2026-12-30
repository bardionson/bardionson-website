import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/research/db";
import { verifyCronSecret } from "@/lib/research/engine";
import { processResearchBatch } from "@/lib/research/worker";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(request: NextRequest) {
  if (!verifyCronSecret(request)) {
    return NextResponse.json(
      { error: "Unauthorized." },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { ok: false, skipped: "DATABASE_URL is not configured." },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const result = await processResearchBatch({ maxItems: 6, maxMs: 42000 });
    return NextResponse.json(
      { ok: true, ...result },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Background research batch failed." },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
