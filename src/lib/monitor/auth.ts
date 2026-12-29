import crypto from "crypto";
import { cookies } from "next/headers";
import { isDatabaseConfigured } from "./db";
import type { MonitorConfigStatus } from "./types";

export const MONITOR_SESSION_COOKIE = "monitor_session";
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

function getAdminPassword(): string | null {
  const pw = process.env.MONITOR_ADMIN_PASSWORD?.trim();
  return pw && pw.length > 0 ? pw : null;
}

function getCronSecret(): string | null {
  const secret = process.env.CRON_SECRET?.trim();
  return secret && secret.length > 0 ? secret : null;
}

function getSigningSecret(): string | null {
  const explicit =
    process.env.MONITOR_SESSION_SECRET?.trim() ||
    process.env.NEXTAUTH_SECRET?.trim();
  const pw = getAdminPassword();
  if (explicit && pw) return `${explicit}:${pw}`;
  return pw || explicit || null;
}

function timingSafeEqualString(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a, "utf8").digest();
  const hashB = crypto.createHash("sha256").update(b, "utf8").digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function isMonitorPasswordConfigured(): boolean {
  return getAdminPassword() !== null;
}

export function verifyAdminPassword(candidate: string): boolean {
  const expected = getAdminPassword();
  if (!expected || !candidate) return false;
  return timingSafeEqualString(candidate, expected);
}

export function createSessionCookieValue(nowMs: number = Date.now()): string {
  const secret = getSigningSecret();
  if (!secret) {
    throw new Error("MONITOR_ADMIN_PASSWORD is not configured.");
  }
  const expiresAt = String(nowMs + SESSION_TTL_MS);
  const sig = crypto
    .createHmac("sha256", secret)
    .update(expiresAt, "utf8")
    .digest("hex");
  return `${expiresAt}.${sig}`;
}

export function verifySessionCookieValue(
  cookieVal: string | undefined | null,
  nowMs: number = Date.now()
): boolean {
  if (!cookieVal) return false;
  const secret = getSigningSecret();
  if (!secret) return false;

  const dotIdx = cookieVal.indexOf(".");
  if (dotIdx <= 0) return false;

  const expiresAtStr = cookieVal.slice(0, dotIdx);
  const providedSig = cookieVal.slice(dotIdx + 1);
  if (!/^\d+$/.test(expiresAtStr) || !/^[0-9a-f]{64}$/i.test(providedSig)) {
    return false;
  }

  const expiresAt = Number(expiresAtStr);
  if (!Number.isFinite(expiresAt) || expiresAt <= nowMs) {
    return false;
  }

  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(expiresAtStr, "utf8")
    .digest("hex");

  return timingSafeEqualString(providedSig.toLowerCase(), expectedSig.toLowerCase());
}

function parseCookieHeader(header: string | null, name: string): string | null {
  if (!header) return null;
  const parts = header.split(";");
  for (const part of parts) {
    const eqIdx = part.indexOf("=");
    if (eqIdx === -1) continue;
    const key = part.slice(0, eqIdx).trim();
    if (key === name) {
      return decodeURIComponent(part.slice(eqIdx + 1).trim());
    }
  }
  return null;
}

function extractBearerToken(request?: Request): string | null {
  const auth = request?.headers.get("authorization")?.trim();
  if (!auth) return null;
  const match = auth.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : null;
}

export function isMonitorRequestAuthenticated(request?: Request): boolean {
  const bearer = extractBearerToken(request);
  if (bearer && verifyAdminPassword(bearer)) {
    return true;
  }

  if (request) {
    const cookieVal = parseCookieHeader(
      request.headers.get("cookie"),
      MONITOR_SESSION_COOKIE
    );
    if (verifySessionCookieValue(cookieVal)) {
      return true;
    }
  }

  try {
    const store = cookies();
    const cookieVal = store.get(MONITOR_SESSION_COOKIE)?.value;
    return verifySessionCookieValue(cookieVal);
  } catch {
    return false;
  }
}

export function isCronRequestAuthorized(request: Request): {
  authorized: boolean;
  via: "cron" | "admin" | null;
} {
  const bearer = extractBearerToken(request);
  const cronSecret = getCronSecret();

  if (bearer && cronSecret && timingSafeEqualString(bearer, cronSecret)) {
    return { authorized: true, via: "cron" };
  }

  if (isMonitorRequestAuthenticated(request)) {
    return { authorized: true, via: "admin" };
  }

  return { authorized: false, via: null };
}

export function getMonitorAlertEmail(): string {
  return (
    process.env.MONITOR_ALERT_EMAIL?.trim() ||
    process.env.INQUIRY_TO_EMAIL?.trim() ||
    "bardionson@gmail.com"
  );
}

export function getMonitorConfigStatus(): MonitorConfigStatus {
  const hasAlchemy = Boolean(
    process.env.ETH_RPC_URL?.trim() || process.env.ALCHEMY_API_KEY?.trim()
  );
  return {
    database: isDatabaseConfigured(),
    adminPassword: isMonitorPasswordConfigured(),
    cronSecret: getCronSecret() !== null,
    opensea: Boolean(process.env.OPENSEA_API_KEY?.trim()),
    alchemy: hasAlchemy,
    resend: Boolean(process.env.RESEND_API_KEY?.trim()),
    alertEmail: getMonitorAlertEmail(),
  };
}

export function getSessionCookieOptions() {
  return {
    name: MONITOR_SESSION_COOKIE,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  };
}
