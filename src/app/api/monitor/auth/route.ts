import { NextResponse } from "next/server";
import {
  createSessionCookieValue,
  getMonitorConfigStatus,
  getSessionCookieOptions,
  isMonitorPasswordConfigured,
  isMonitorRequestAuthenticated,
  MONITOR_SESSION_COOKIE,
  verifyAdminPassword,
} from "@/lib/monitor/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  return NextResponse.json({
    authenticated: isMonitorRequestAuthenticated(request),
    config: getMonitorConfigStatus(),
  });
}

export async function POST(request: Request) {
  if (!isMonitorPasswordConfigured()) {
    return NextResponse.json(
      { error: "MONITOR_ADMIN_PASSWORD is not configured on the server." },
      { status: 503 }
    );
  }

  let body: { password?: string };
  try {
    body = (await request.json()) as { password?: string };
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const password = body.password || "";
  if (!verifyAdminPassword(password)) {
    return NextResponse.json({ error: "Invalid password." }, { status: 401 });
  }

  const token = createSessionCookieValue();
  const res = NextResponse.json({
    authenticated: true,
    config: getMonitorConfigStatus(),
  });
  res.cookies.set({
    ...getSessionCookieOptions(),
    value: token,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set({
    name: MONITOR_SESSION_COOKIE,
    value: "",
    path: "/",
    httpOnly: true,
    maxAge: 0,
  });
  return res;
}
