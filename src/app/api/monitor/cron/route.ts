import { NextResponse } from "next/server";
import { isCronRequestAuthorized } from "@/lib/monitor/auth";
import { isDatabaseConfigured } from "@/lib/monitor/db";
import { runMonitorSync } from "@/lib/monitor/sync";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

async function handle(request: Request) {
  const auth = isCronRequestAuthorized(request);
  if (!auth.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "DATABASE_URL (or MONITOR_DATABASE_URL) is not configured." },
      { status: 503 }
    );
  }

  let sendEmail = true;
  let baselineOnly = false;
  if (request.method === "POST") {
    try {
      const body = (await request.json()) as {
        sendEmail?: boolean;
        baselineOnly?: boolean;
      };
      if (typeof body.sendEmail === "boolean") sendEmail = body.sendEmail;
      if (typeof body.baselineOnly === "boolean") baselineOnly = body.baselineOnly;
    } catch {
      // Allow empty POST body
    }
  } else {
    const url = new URL(request.url);
    if (url.searchParams.get("sendEmail") === "false") sendEmail = false;
    if (url.searchParams.get("baselineOnly") === "true") baselineOnly = true;
  }

  try {
    const result = await runMonitorSync({
      trigger: auth.via === "cron" ? "cron" : "manual",
      sendEmail,
      baselineOnly,
    });
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Monitor sync failed.",
      },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  return handle(request);
}

export async function POST(request: Request) {
  return handle(request);
}
