import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/monitor/db";
import { resolveResearchConfig } from "@/lib/research/engine";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const { status } = resolveResearchConfig();
  return NextResponse.json(
    {
      ...status,
      database: isDatabaseConfigured(),
      cronSecret: Boolean(process.env.CRON_SECRET?.trim()),
      resend: Boolean(process.env.RESEND_API_KEY?.trim()),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
