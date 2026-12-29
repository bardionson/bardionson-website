import { NextResponse } from "next/server";
import { isMonitorRequestAuthenticated } from "@/lib/monitor/auth";
import { ensureMonitorSchema, getSql, isDatabaseConfigured } from "@/lib/monitor/db";
import { normalizeChain, SHARED_CONTRACTS } from "@/lib/monitor/seed";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function parseTokenIds(input: unknown): string[] | null {
  if (Array.isArray(input)) {
    const ids = input.map((v) => String(v).trim()).filter(Boolean);
    return ids.length > 0 ? Array.from(new Set(ids)) : null;
  }
  if (typeof input === "string" && input.trim().length > 0) {
    const ids = input
      .split(/[\s,]+/)
      .map((v) => v.trim())
      .filter(Boolean);
    return ids.length > 0 ? Array.from(new Set(ids)) : null;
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
  const projects = await sql`
    SELECT id, project_key, name, slug, chain, contract_address, token_ids, is_shared_contract, source, enabled, created_at
    FROM monitor_projects
    ORDER BY enabled DESC, name ASC
  `;
  return NextResponse.json({ projects });
}

export async function POST(request: Request) {
  if (!isMonitorRequestAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  let body: {
    name?: string;
    chain?: string;
    slug?: string;
    contract_address?: string;
    token_ids?: string[] | string;
    is_shared_contract?: boolean;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = (body.name || "").trim();
  if (!name) {
    return NextResponse.json({ error: "Project name is required." }, { status: 400 });
  }

  const chain = normalizeChain(body.chain);
  const slug = body.slug?.trim() || null;
  const rawContract = body.contract_address?.trim() || null;
  const contractAddress =
    rawContract && chain !== "tezos" ? rawContract.toLowerCase() : rawContract;

  if (!slug && !contractAddress) {
    return NextResponse.json(
      { error: "Provide an OpenSea collection slug or a contract address." },
      { status: 400 }
    );
  }

  if (contractAddress) {
    if (chain === "tezos") {
      if (!/^KT1[1-9A-HJ-NP-Za-km-z]{33}$/.test(contractAddress)) {
        return NextResponse.json(
          { error: "Tezos contract must start with KT1 and be 36 characters." },
          { status: 400 }
        );
      }
    } else if (!/^0x[a-fA-F0-9]{40}$/.test(contractAddress)) {
      return NextResponse.json(
        { error: "EVM contract must be a valid 0x address." },
        { status: 400 }
      );
    }
  }

  const tokenIds = parseTokenIds(body.token_ids);
  const isShared =
    Boolean(body.is_shared_contract) ||
    Boolean(contractAddress && SHARED_CONTRACTS.has(contractAddress.toLowerCase()));

  const projectKey = slug
    ? `collection:${slug}`
    : `contract:${chain}:${contractAddress}`;

  await ensureMonitorSchema();
  const sql = getSql();
  const tokenIdsJson = tokenIds ? JSON.stringify(tokenIds) : null;

  const rows = await sql`
    INSERT INTO monitor_projects (
      project_key, name, slug, chain, contract_address, token_ids, is_shared_contract, source, enabled
    ) VALUES (
      ${projectKey}, ${name}, ${slug}, ${chain}, ${contractAddress},
      ${tokenIdsJson}::jsonb, ${isShared}, 'manual', TRUE
    )
    ON CONFLICT (project_key) DO UPDATE SET
      name = EXCLUDED.name,
      slug = COALESCE(EXCLUDED.slug, monitor_projects.slug),
      contract_address = COALESCE(EXCLUDED.contract_address, monitor_projects.contract_address),
      token_ids = COALESCE(EXCLUDED.token_ids, monitor_projects.token_ids),
      is_shared_contract = EXCLUDED.is_shared_contract,
      enabled = TRUE
    RETURNING id, project_key, name, slug, chain, contract_address, token_ids, is_shared_contract, source, enabled, created_at
  `;

  return NextResponse.json({ project: rows[0] }, { status: 201 });
}

export async function PATCH(request: Request) {
  if (!isMonitorRequestAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  let body: {
    id?: number;
    enabled?: boolean;
    name?: string;
    slug?: string | null;
    token_ids?: string[] | string | null;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const id = Number(body.id);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: "Invalid project id." }, { status: 400 });
  }

  await ensureMonitorSchema();
  const sql = getSql();

  if (typeof body.enabled === "boolean") {
    const rows = await sql`
      UPDATE monitor_projects
      SET enabled = ${body.enabled}
      WHERE id = ${id}
      RETURNING id, project_key, name, slug, chain, contract_address, token_ids, is_shared_contract, source, enabled, created_at
    `;
    return NextResponse.json({ project: rows[0] || null });
  }

  const name = typeof body.name === "string" ? body.name.trim() : null;
  const slug = body.slug !== undefined ? (body.slug?.trim() || null) : undefined;
  const tokenIds =
    body.token_ids !== undefined ? parseTokenIds(body.token_ids) : undefined;

  if (name !== null) {
    await sql`UPDATE monitor_projects SET name = ${name} WHERE id = ${id}`;
  }
  if (slug !== undefined) {
    await sql`UPDATE monitor_projects SET slug = ${slug} WHERE id = ${id}`;
  }
  if (tokenIds !== undefined) {
    const tokenIdsJson = tokenIds ? JSON.stringify(tokenIds) : null;
    await sql`UPDATE monitor_projects SET token_ids = ${tokenIdsJson}::jsonb WHERE id = ${id}`;
  }

  const rows = await sql`
    SELECT id, project_key, name, slug, chain, contract_address, token_ids, is_shared_contract, source, enabled, created_at
    FROM monitor_projects
    WHERE id = ${id}
  `;
  return NextResponse.json({ project: rows[0] || null });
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
    return NextResponse.json({ error: "Invalid project id." }, { status: 400 });
  }

  await ensureMonitorSchema();
  const sql = getSql();
  await sql`DELETE FROM monitor_projects WHERE id = ${id}`;
  return NextResponse.json({ ok: true });
}
