import { NextResponse } from "next/server";
import {
  getMonitorConfigStatus,
  isMonitorRequestAuthenticated,
} from "@/lib/monitor/auth";
import { ensureMonitorSchema, getSql, isDatabaseConfigured } from "@/lib/monitor/db";
import type { MonitorEvent, MonitorProject, MonitorRun, MonitorSyncState, MonitorWallet } from "@/lib/monitor/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!isMonitorRequestAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const config = getMonitorConfigStatus();
  if (!isDatabaseConfigured()) {
    return NextResponse.json({
      config,
      stats: {
        walletsCount: 0,
        projectsCount: 0,
        tokensCount: 0,
        eventsCount: 0,
        salesCount: 0,
        listingsCount: 0,
        offersCount: 0,
        bidsCount: 0,
        unemailedCount: 0,
        lastRunAt: null,
        lastRunStatus: null,
      },
      events: [],
      wallets: [],
      projects: [],
      runs: [],
      syncStates: [],
    });
  }

  await ensureMonitorSchema();
  const sql = getSql();

  const url = new URL(request.url);
  const typeFilter = url.searchParams.get("type")?.trim().toLowerCase() || "";
  const chainFilter = url.searchParams.get("chain")?.trim().toLowerCase() || "";
  const qFilter = url.searchParams.get("q")?.trim().toLowerCase() || "";
  const limitRaw = Number(url.searchParams.get("limit") || "100");
  const limit = Number.isFinite(limitRaw)
    ? Math.max(1, Math.min(250, Math.floor(limitRaw)))
    : 100;

  const [walletsRows, projectsRows, runsRows, syncRows, countsRows, eventsRows] =
    await Promise.all([
      sql`
        SELECT id, address, chain_family, label, enabled, created_at
        FROM monitor_wallets
        ORDER BY chain_family ASC, created_at ASC
      `,
      sql`
        SELECT id, project_key, name, slug, chain, contract_address, token_ids, is_shared_contract, source, enabled, created_at
        FROM monitor_projects
        ORDER BY enabled DESC, name ASC
      `,
      sql`
        SELECT id, started_at, finished_at, trigger, status, events_inserted, email_sent, summary, error_message
        FROM monitor_runs
        ORDER BY started_at DESC
        LIMIT 25
      `,
      sql`
        SELECT source_key, cursor_timestamp, cursor_block, last_run_at, last_status, last_error, events_found
        FROM monitor_sync_state
        ORDER BY source_key ASC
      `,
      sql`
        SELECT
          COUNT(*)::int AS total,
          COUNT(*) FILTER (WHERE event_type = 'sale')::int AS sales,
          COUNT(*) FILTER (WHERE event_type = 'listing')::int AS listings,
          COUNT(*) FILTER (WHERE event_type = 'offer')::int AS offers,
          COUNT(*) FILTER (WHERE event_type = 'bid')::int AS bids,
          COUNT(*) FILTER (WHERE emailed_at IS NULL)::int AS unemailed
        FROM monitor_events
      `,
      sql`
        SELECT
          id, event_key, event_type, marketplace, chain,
          project_id, project_name, contract_address, token_id,
          token_name, image_url, price_amount, price_currency,
          price_usd, maker_address, taker_address, matched_wallet,
          tx_hash, marketplace_url, occurred_at, detected_at, emailed_at
        FROM monitor_events
        ORDER BY occurred_at DESC
        LIMIT 500
      `,
    ]);

  const wallets = walletsRows as unknown as MonitorWallet[];
  const projects = projectsRows as unknown as MonitorProject[];
  const runs = runsRows as unknown as MonitorRun[];
  const syncStates = syncRows as unknown as MonitorSyncState[];
  const allEvents = eventsRows as unknown as MonitorEvent[];

  const filteredEvents = allEvents
    .filter((ev) => {
      if (typeFilter && typeFilter !== "all" && ev.event_type !== typeFilter) {
        return false;
      }
      if (chainFilter && chainFilter !== "all" && ev.chain !== chainFilter) {
        return false;
      }
      if (qFilter) {
        const hay = [
          ev.token_name,
          ev.project_name,
          ev.contract_address,
          ev.token_id,
          ev.marketplace,
          ev.maker_address,
          ev.taker_address,
          ev.matched_wallet,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(qFilter)) return false;
      }
      return true;
    })
    .slice(0, limit);

  let tokensCount = 0;
  for (const p of projects) {
    if (Array.isArray(p.token_ids)) tokensCount += p.token_ids.length;
  }

  const c = (countsRows[0] || {}) as Record<string, number>;
  const lastRun = runs[0] || null;

  return NextResponse.json({
    config,
    stats: {
      walletsCount: wallets.length,
      projectsCount: projects.length,
      tokensCount,
      eventsCount: Number(c.total || 0),
      salesCount: Number(c.sales || 0),
      listingsCount: Number(c.listings || 0),
      offersCount: Number(c.offers || 0),
      bidsCount: Number(c.bids || 0),
      unemailedCount: Number(c.unemailed || 0),
      lastRunAt: lastRun?.started_at || null,
      lastRunStatus: lastRun?.status || null,
    },
    events: filteredEvents,
    wallets,
    projects,
    runs,
    syncStates,
  });
}
