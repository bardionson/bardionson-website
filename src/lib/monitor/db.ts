import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

function getDatabaseUrl(): string | null {
  const url =
    process.env.MONITOR_DATABASE_URL?.trim() ||
    process.env.DATABASE_URL?.trim() ||
    "";
  return url.length > 0 ? url : null;
}

export function isDatabaseConfigured(): boolean {
  return getDatabaseUrl() !== null;
}

let cachedSql: NeonQueryFunction<false, false> | null = null;
let cachedUrl: string | null = null;

export function getSql(): NeonQueryFunction<false, false> {
  const url = getDatabaseUrl();
  if (!url) {
    throw new Error(
      "Neon database is not configured. Set MONITOR_DATABASE_URL or DATABASE_URL."
    );
  }
  if (!cachedSql || cachedUrl !== url) {
    cachedSql = neon(url);
    cachedUrl = url;
  }
  return cachedSql;
}

let schemaPromise: Promise<void> | null = null;

export async function ensureMonitorSchema(): Promise<void> {
  if (!schemaPromise) {
    schemaPromise = (async () => {
      const sql = getSql();

      await sql`
        CREATE TABLE IF NOT EXISTS monitor_wallets (
          id SERIAL PRIMARY KEY,
          address TEXT NOT NULL,
          chain_family TEXT NOT NULL CHECK (chain_family IN ('evm', 'tezos')),
          label TEXT NOT NULL DEFAULT '',
          enabled BOOLEAN NOT NULL DEFAULT TRUE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          UNIQUE (address, chain_family)
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS monitor_projects (
          id SERIAL PRIMARY KEY,
          project_key TEXT NOT NULL UNIQUE,
          name TEXT NOT NULL,
          slug TEXT,
          chain TEXT NOT NULL,
          contract_address TEXT,
          token_ids JSONB,
          is_shared_contract BOOLEAN NOT NULL DEFAULT FALSE,
          source TEXT NOT NULL DEFAULT 'manual',
          enabled BOOLEAN NOT NULL DEFAULT TRUE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS monitor_events (
          id SERIAL PRIMARY KEY,
          event_key TEXT NOT NULL UNIQUE,
          event_type TEXT NOT NULL CHECK (event_type IN ('listing', 'sale', 'offer', 'bid')),
          marketplace TEXT NOT NULL,
          chain TEXT NOT NULL,
          project_id INTEGER REFERENCES monitor_projects(id) ON DELETE SET NULL,
          project_name TEXT,
          contract_address TEXT,
          token_id TEXT,
          token_name TEXT,
          image_url TEXT,
          price_amount DOUBLE PRECISION,
          price_currency TEXT,
          price_usd DOUBLE PRECISION,
          maker_address TEXT,
          taker_address TEXT,
          matched_wallet TEXT,
          tx_hash TEXT,
          marketplace_url TEXT,
          occurred_at TIMESTAMPTZ NOT NULL,
          detected_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          emailed_at TIMESTAMPTZ,
          raw_payload JSONB
        )
      `;

      await sql`
        CREATE INDEX IF NOT EXISTS idx_monitor_events_occurred_at
        ON monitor_events (occurred_at DESC)
      `;

      await sql`
        CREATE INDEX IF NOT EXISTS idx_monitor_events_type_occurred_at
        ON monitor_events (event_type, occurred_at DESC)
      `;

      await sql`
        CREATE INDEX IF NOT EXISTS idx_monitor_events_unemailed
        ON monitor_events (emailed_at)
        WHERE emailed_at IS NULL
      `;

      await sql`
        CREATE INDEX IF NOT EXISTS idx_monitor_events_token
        ON monitor_events (chain, contract_address, token_id)
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS monitor_sync_state (
          source_key TEXT PRIMARY KEY,
          cursor_timestamp TIMESTAMPTZ,
          cursor_block BIGINT,
          last_run_at TIMESTAMPTZ,
          last_status TEXT NOT NULL DEFAULT 'ok',
          last_error TEXT,
          events_found INTEGER NOT NULL DEFAULT 0
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS monitor_runs (
          id SERIAL PRIMARY KEY,
          started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          finished_at TIMESTAMPTZ,
          trigger TEXT NOT NULL,
          status TEXT NOT NULL DEFAULT 'running',
          events_inserted INTEGER NOT NULL DEFAULT 0,
          email_sent BOOLEAN NOT NULL DEFAULT FALSE,
          summary JSONB,
          error_message TEXT
        )
      `;
    })().catch((err) => {
      schemaPromise = null;
      throw err;
    });
  }

  return schemaPromise;
}
