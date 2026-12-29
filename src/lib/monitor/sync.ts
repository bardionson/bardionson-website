import { ensureMonitorSchema, getSql } from "./db";
import { seedMonitorFromGallery } from "./seed";
import { sendEventsDigestEmail } from "./email";
import { collectOpenSeaEvents } from "./collectors/opensea";
import { collectSuperRareEvents } from "./collectors/superrare";
import { collectObjktEvents } from "./collectors/objkt";
import type {
  CollectorResult,
  MonitorEvent,
  MonitorProject,
  MonitorSyncState,
  MonitorWallet,
} from "./types";

export interface SyncRunResult {
  runId: number;
  status: "ok" | "partial" | "error";
  eventsInserted: number;
  emailSent: boolean;
  emailError?: string;
  autoSeeded: boolean;
  sources: Array<{
    sourceKey: string;
    status: "ok" | "skipped" | "error";
    found: number;
    inserted: number;
    baseline: boolean;
    note?: string;
    error?: string;
  }>;
}

export async function runMonitorSync(options?: {
  trigger?: string;
  sendEmail?: boolean;
  baselineOnly?: boolean;
}): Promise<SyncRunResult> {
  const trigger = options?.trigger || "manual";
  const sendEmail = options?.sendEmail !== false;
  const baselineOnly = options?.baselineOnly === true;

  await ensureMonitorSchema();
  const sql = getSql();

  // Auto-seed on very first run if empty
  let autoSeeded = false;
  const [walletCountRow, projectCountRow] = await Promise.all([
    sql`SELECT COUNT(*)::int AS cnt FROM monitor_wallets`,
    sql`SELECT COUNT(*)::int AS cnt FROM monitor_projects`,
  ]);
  const walletCount = Number((walletCountRow[0] as { cnt?: number })?.cnt || 0);
  const projectCount = Number((projectCountRow[0] as { cnt?: number })?.cnt || 0);
  if (walletCount === 0 && projectCount === 0) {
    await seedMonitorFromGallery();
    autoSeeded = true;
  }

  const runRows = await sql`
    INSERT INTO monitor_runs (trigger, status)
    VALUES (${trigger}, 'running')
    RETURNING id
  `;
  const runId = Number((runRows[0] as { id: number }).id);

  try {
    const [walletRows, projectRows, syncStateRows] = await Promise.all([
      sql`SELECT id, address, chain_family, label, enabled, created_at FROM monitor_wallets WHERE enabled = TRUE`,
      sql`SELECT id, project_key, name, slug, chain, contract_address, token_ids, is_shared_contract, source, enabled, created_at FROM monitor_projects WHERE enabled = TRUE`,
      sql`SELECT source_key, cursor_timestamp, cursor_block, last_run_at, last_status, last_error, events_found FROM monitor_sync_state`,
    ]);

    const wallets = walletRows as unknown as MonitorWallet[];
    const projects = projectRows as unknown as MonitorProject[];
    const stateMap = new Map<string, MonitorSyncState>();
    for (const row of syncStateRows as unknown as MonitorSyncState[]) {
      stateMap.set(row.source_key, row);
    }

    const osState = stateMap.get("opensea");
    const srState = stateMap.get("superrare");
    const objktState = stateMap.get("objkt");

    const settled = await Promise.allSettled([
      collectOpenSeaEvents({
        wallets,
        projects,
        cursorTimestamp: osState?.cursor_timestamp || null,
      }),
      collectSuperRareEvents({
        wallets,
        projects,
        cursorBlock: srState?.cursor_block || null,
      }),
      collectObjktEvents({
        wallets,
        projects,
        cursorTimestamp: objktState?.cursor_timestamp || null,
      }),
    ]);

    const sourceNames = ["opensea", "superrare", "objkt"];
    const collectorResults: CollectorResult[] = settled.map((res, idx) => {
      if (res.status === "fulfilled") return res.value;
      return {
        sourceKey: sourceNames[idx],
        status: "error",
        events: [],
        error:
          res.reason instanceof Error
            ? res.reason.message
            : String(res.reason),
      };
    });

    let totalInserted = 0;
    let okCount = 0;
    let errorCount = 0;
    const sourceSummaries: SyncRunResult["sources"] = [];

    for (const result of collectorResults) {
      const priorState = stateMap.get(result.sourceKey);
      const isBaseline = !priorState || baselineOnly;
      let insertedForSource = 0;

      if (result.status === "ok") okCount++;
      if (result.status === "error") errorCount++;

      for (const ev of result.events) {
        const rawJson = ev.raw_payload ? JSON.stringify(ev.raw_payload) : null;
        const rows = isBaseline
          ? await sql`
              INSERT INTO monitor_events (
                event_key, event_type, marketplace, chain,
                project_id, project_name, contract_address, token_id,
                token_name, image_url, price_amount, price_currency,
                price_usd, maker_address, taker_address, matched_wallet,
                tx_hash, marketplace_url, occurred_at, emailed_at, raw_payload
              ) VALUES (
                ${ev.event_key}, ${ev.event_type}, ${ev.marketplace}, ${ev.chain},
                ${ev.project_id ?? null}, ${ev.project_name ?? null},
                ${ev.contract_address ?? null}, ${ev.token_id ?? null},
                ${ev.token_name ?? null}, ${ev.image_url ?? null},
                ${ev.price_amount ?? null}, ${ev.price_currency ?? null},
                ${ev.price_usd ?? null}, ${ev.maker_address ?? null},
                ${ev.taker_address ?? null}, ${ev.matched_wallet ?? null},
                ${ev.tx_hash ?? null}, ${ev.marketplace_url ?? null},
                ${ev.occurred_at}, NOW(), ${rawJson}::jsonb
              )
              ON CONFLICT (event_key) DO NOTHING
              RETURNING id
            `
          : await sql`
              INSERT INTO monitor_events (
                event_key, event_type, marketplace, chain,
                project_id, project_name, contract_address, token_id,
                token_name, image_url, price_amount, price_currency,
                price_usd, maker_address, taker_address, matched_wallet,
                tx_hash, marketplace_url, occurred_at, emailed_at, raw_payload
              ) VALUES (
                ${ev.event_key}, ${ev.event_type}, ${ev.marketplace}, ${ev.chain},
                ${ev.project_id ?? null}, ${ev.project_name ?? null},
                ${ev.contract_address ?? null}, ${ev.token_id ?? null},
                ${ev.token_name ?? null}, ${ev.image_url ?? null},
                ${ev.price_amount ?? null}, ${ev.price_currency ?? null},
                ${ev.price_usd ?? null}, ${ev.maker_address ?? null},
                ${ev.taker_address ?? null}, ${ev.matched_wallet ?? null},
                ${ev.tx_hash ?? null}, ${ev.marketplace_url ?? null},
                ${ev.occurred_at}, NULL, ${rawJson}::jsonb
              )
              ON CONFLICT (event_key) DO NOTHING
              RETURNING id
            `;

        if (rows.length > 0) {
          insertedForSource++;
          totalInserted++;
        }
      }

      // Persist sync cursor & status only when not skipped
      if (result.status !== "skipped") {
        const nextTs =
          result.status === "ok" && result.nextCursorTimestamp
            ? result.nextCursorTimestamp
            : priorState?.cursor_timestamp || null;
        const nextBlk =
          result.status === "ok" && result.nextCursorBlock !== undefined && result.nextCursorBlock !== null
            ? result.nextCursorBlock.toString()
            : priorState?.cursor_block || null;

        await sql`
          INSERT INTO monitor_sync_state (
            source_key, cursor_timestamp, cursor_block, last_run_at, last_status, last_error, events_found
          ) VALUES (
            ${result.sourceKey},
            ${nextTs},
            ${nextBlk},
            NOW(),
            ${result.status},
            ${result.error ?? null},
            ${result.events.length}
          )
          ON CONFLICT (source_key) DO UPDATE SET
            cursor_timestamp = COALESCE(EXCLUDED.cursor_timestamp, monitor_sync_state.cursor_timestamp),
            cursor_block = COALESCE(EXCLUDED.cursor_block, monitor_sync_state.cursor_block),
            last_run_at = NOW(),
            last_status = EXCLUDED.last_status,
            last_error = EXCLUDED.last_error,
            events_found = EXCLUDED.events_found
        `;
      }

      sourceSummaries.push({
        sourceKey: result.sourceKey,
        status: result.status,
        found: result.events.length,
        inserted: insertedForSource,
        baseline: isBaseline,
        note: result.note,
        error: result.error,
      });
    }

    // Batched email notification for all unemailed non-baseline events
    let emailSent = false;
    let emailError: string | undefined;

    if (sendEmail && !baselineOnly) {
      const pendingRows = await sql`
        SELECT
          id, event_key, event_type, marketplace, chain,
          project_id, project_name, contract_address, token_id,
          token_name, image_url, price_amount, price_currency,
          price_usd, maker_address, taker_address, matched_wallet,
          tx_hash, marketplace_url, occurred_at, detected_at, emailed_at
        FROM monitor_events
        WHERE emailed_at IS NULL
        ORDER BY occurred_at DESC
        LIMIT 100
      `;
      const pending = pendingRows as unknown as MonitorEvent[];

      if (pending.length > 0) {
        const emailRes = await sendEventsDigestEmail(pending);
        emailSent = emailRes.sent;
        emailError = emailRes.error;

        if (emailRes.sent) {
          for (const ev of pending) {
            await sql`
              UPDATE monitor_events SET emailed_at = NOW() WHERE id = ${ev.id}
            `;
          }
        }
      }
    }

    const overallStatus: "ok" | "partial" | "error" =
      errorCount === 0 ? "ok" : okCount > 0 ? "partial" : "error";

    const summary = {
      autoSeeded,
      sources: sourceSummaries,
      emailError: emailError || null,
    };

    await sql`
      UPDATE monitor_runs
      SET
        finished_at = NOW(),
        status = ${overallStatus},
        events_inserted = ${totalInserted},
        email_sent = ${emailSent},
        summary = ${JSON.stringify(summary)}::jsonb,
        error_message = ${errorCount > 0 ? sourceSummaries.filter((s) => s.error).map((s) => `${s.sourceKey}: ${s.error}`).join("; ") : null}
      WHERE id = ${runId}
    `;

    return {
      runId,
      status: overallStatus,
      eventsInserted: totalInserted,
      emailSent,
      emailError,
      autoSeeded,
      sources: sourceSummaries,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    await sql`
      UPDATE monitor_runs
      SET finished_at = NOW(), status = 'error', error_message = ${message}
      WHERE id = ${runId}
    `;
    throw err;
  }
}
