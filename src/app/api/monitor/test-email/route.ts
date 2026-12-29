import { NextResponse } from "next/server";
import { isMonitorRequestAuthenticated } from "@/lib/monitor/auth";
import { sendTestMonitorEmail } from "@/lib/monitor/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isMonitorRequestAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const res = await sendTestMonitorEmail();
  if (!res.sent) {
    return NextResponse.json(res, { status: 500 });
  }
  return NextResponse.json(res);
}
