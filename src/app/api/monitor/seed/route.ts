import { NextResponse } from "next/server";
import { isMonitorRequestAuthenticated } from "@/lib/monitor/auth";
import { isDatabaseConfigured } from "@/lib/monitor/db";
import { seedMonitorFromGallery } from "@/lib/monitor/seed";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isMonitorRequestAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "DATABASE_URL (or MONITOR_DATABASE_URL) is not configured." },
      { status: 503 }
    );
  }

  try {
    const result = await seedMonitorFromGallery();
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Seed failed." },
      { status: 500 }
    );
  }
}
