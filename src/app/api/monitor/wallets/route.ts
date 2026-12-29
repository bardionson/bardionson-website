import { NextResponse } from "next/server";
import { isMonitorRequestAuthenticated } from "@/lib/monitor/auth";
import { ensureMonitorSchema, getSql, isDatabaseConfigured } from "@/lib/monitor/db";
import type { ChainFamily } from "@/lib/monitor/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EVM_RE = /^0x[a-fA-F0-9]{40}$/;
const TEZOS_RE = /^(tz1|tz2|tz3|KT1)[1-9A-HJ-NP-Za-km-z]{33}$/;

function detectWallet(raw: string): { address: string; chain_family: ChainFamily } | null {
  const trimmed = raw.trim();
  if (EVM_RE.test(trimmed)) {
    return { address: trimmed.toLowerCase(), chain_family: "evm" };
  }
  if (TEZOS_RE.test(trimmed)) {
    return { address: trimmed, chain_family: "tezos" };
  }
  return null;
}

export async function GET(request: Request) {
  if (!isMonitorRequestAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }
  await ensureMonitorSchema();
  const sql = getSql();
  const wallets = await sql`
    SELECT id, address, chain_family, label, enabled, created_at
    FROM monitor_wallets
    ORDER BY chain_family ASC, created_at ASC
  `;
  return NextResponse.json({ wallets });
}

export async function POST(request: Request) {
  if (!isMonitorRequestAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  let body: { address?: string; label?: string };
  try {
    body = (await request.json()) as { address?: string; label?: string };
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const detected = detectWallet(body.address || "");
  if (!detected) {
    return NextResponse.json(
      {
        error:
          "Enter a valid EVM address (0x...) or Tezos address (tz1/tz2/tz3/KT1...).",
      },
      { status: 400 }
    );
  }

  const label = (body.label || "").trim().slice(0, 80);
  await ensureMonitorSchema();
  const sql = getSql();

  const rows = await sql`
    INSERT INTO monitor_wallets (address, chain_family, label, enabled)
    VALUES (${detected.address}, ${detected.chain_family}, ${label}, TRUE)
    ON CONFLICT (address, chain_family) DO UPDATE SET
      label = CASE WHEN EXCLUDED.label <> '' THEN EXCLUDED.label ELSE monitor_wallets.label END,
      enabled = TRUE
    RETURNING id, address, chain_family, label, enabled, created_at
  `;

  return NextResponse.json({ wallet: rows[0] }, { status: 201 });
}

export async function PATCH(request: Request) {
  if (!isMonitorRequestAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  let body: { id?: number; enabled?: boolean; label?: string };
  try {
    body = (await request.json()) as { id?: number; enabled?: boolean; label?: string };
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const id = Number(body.id);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: "Invalid wallet id." }, { status: 400 });
  }

  await ensureMonitorSchema();
  const sql = getSql();

  if (typeof body.enabled === "boolean" && typeof body.label === "string") {
    const rows = await sql`
      UPDATE monitor_wallets
      SET enabled = ${body.enabled}, label = ${body.label.trim().slice(0, 80)}
      WHERE id = ${id}
      RETURNING id, address, chain_family, label, enabled, created_at
    `;
    return NextResponse.json({ wallet: rows[0] || null });
  }
  if (typeof body.enabled === "boolean") {
    const rows = await sql`
      UPDATE monitor_wallets
      SET enabled = ${body.enabled}
      WHERE id = ${id}
      RETURNING id, address, chain_family, label, enabled, created_at
    `;
    return NextResponse.json({ wallet: rows[0] || null });
  }
  if (typeof body.label === "string") {
    const rows = await sql`
      UPDATE monitor_wallets
      SET label = ${body.label.trim().slice(0, 80)}
      WHERE id = ${id}
      RETURNING id, address, chain_family, label, enabled, created_at
    `;
    return NextResponse.json({ wallet: rows[0] || null });
  }

  return NextResponse.json({ error: "No update fields provided." }, { status: 400 });
}

export async function DELETE(request: Request) {
  if (!isMonitorRequestAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const url = new URL(request.url);
  const id = Number(url.searchParams.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: "Invalid wallet id." }, { status: 400 });
  }

  await ensureMonitorSchema();
  const sql = getSql();
  await sql`DELETE FROM monitor_wallets WHERE id = ${id}`;
  return NextResponse.json({ ok: true });
}
