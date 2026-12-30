import { getSql, isDatabaseConfigured } from "@/lib/monitor/db";
import type { ResearchClaim } from "@/lib/research/engine";

export { isDatabaseConfigured };

export type ResearchJobStatus =
  | "queued"
  | "running"
  | "completed"
  | "stopped"
  | "failed";

export interface ResearchJobRow {
  id: string;
  start_url: string;
  start_title: string | null;
  subject: string;
  author: string;
  relationship: string;
  source_text: string;
  follow_links: boolean;
  status: ResearchJobStatus;
  total_items: number;
  processed_items: number;
  succeeded_items: number;
  failed_items: number;
  links_truncated: boolean;
  stop_reason: string | null;
  email_sent: boolean;
  created_at: string;
  updated_at: string;
  finished_at: string | null;
}

export interface ResearchJobItemRow {
  id: number;
  job_id: string;
  position: number;
  url: string;
  label: string;
  status: "pending" | "processing" | "done" | "failed";
  attempts: number;
  next_retry_at: string | null;
  model: string | null;
  source_title: string | null;
  text_truncated: boolean;
  claims: ResearchClaim[] | null;
  error: string | null;
  updated_at: string;
}

let researchSchemaPromise: Promise<void> | null = null;

export async function ensureResearchSchema(): Promise<void> {
  if (!researchSchemaPromise) {
    researchSchemaPromise = (async () => {
      const sql = getSql();

      await sql`
        CREATE TABLE IF NOT EXISTS research_jobs (
          id TEXT PRIMARY KEY,
          start_url TEXT NOT NULL,
          start_title TEXT,
          subject TEXT NOT NULL DEFAULT '',
          author TEXT NOT NULL DEFAULT '',
          relationship TEXT NOT NULL DEFAULT '',
          source_text TEXT NOT NULL DEFAULT '',
          follow_links BOOLEAN NOT NULL DEFAULT TRUE,
          status TEXT NOT NULL DEFAULT 'queued',
          total_items INTEGER NOT NULL DEFAULT 0,
          processed_items INTEGER NOT NULL DEFAULT 0,
          succeeded_items INTEGER NOT NULL DEFAULT 0,
          failed_items INTEGER NOT NULL DEFAULT 0,
          links_truncated BOOLEAN NOT NULL DEFAULT FALSE,
          stop_reason TEXT,
          email_sent BOOLEAN NOT NULL DEFAULT FALSE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          finished_at TIMESTAMPTZ
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS research_job_items (
          id SERIAL PRIMARY KEY,
          job_id TEXT NOT NULL REFERENCES research_jobs(id) ON DELETE CASCADE,
          position INTEGER NOT NULL,
          url TEXT NOT NULL,
          label TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'pending',
          attempts INTEGER NOT NULL DEFAULT 0,
          next_retry_at TIMESTAMPTZ,
          model TEXT,
          source_title TEXT,
          text_truncated BOOLEAN NOT NULL DEFAULT FALSE,
          claims JSONB,
          error TEXT,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          UNIQUE (job_id, position)
        )
      `;

      await sql`
        CREATE INDEX IF NOT EXISTS idx_research_job_items_pending
        ON research_job_items (job_id, status, position)
      `;
    })().catch((err) => {
      researchSchemaPromise = null;
      throw err;
    });
  }

  return researchSchemaPromise;
}

export async function createJobWithItems(params: {
  id: string;
  startUrl: string;
  startTitle: string | null;
  subject: string;
  author: string;
  relationship: string;
  sourceText: string;
  followLinks: boolean;
  linksTruncated: boolean;
  items: { url: string; label: string }[];
}): Promise<ResearchJobRow> {
  await ensureResearchSchema();
  const sql = getSql();

  const [job] = (await sql`
    INSERT INTO research_jobs (
      id, start_url, start_title, subject, author, relationship,
      source_text, follow_links, status, total_items, links_truncated
    )
    VALUES (
      ${params.id},
      ${params.startUrl},
      ${params.startTitle},
      ${params.subject},
      ${params.author},
      ${params.relationship},
      ${params.sourceText},
      ${params.followLinks},
      'queued',
      ${params.items.length},
      ${params.linksTruncated}
    )
    RETURNING *
  `) as ResearchJobRow[];

  const batchSize = 50;
  for (let start = 0; start < params.items.length; start += batchSize) {
    const chunk = params.items.slice(start, start + batchSize);
    await Promise.all(
      chunk.map((item, offset) =>
        sql`
          INSERT INTO research_job_items (job_id, position, url, label, status)
          VALUES (${params.id}, ${start + offset}, ${item.url}, ${item.label}, 'pending')
          ON CONFLICT (job_id, position) DO NOTHING
        `,
      ),
    );
  }

  return job;
}

export async function listResearchJobs(limit = 25): Promise<ResearchJobRow[]> {
  await ensureResearchSchema();
  const sql = getSql();
  const rows = (await sql`
    SELECT
      id, start_url, start_title, subject, author, relationship,
      '' AS source_text, follow_links, status, total_items,
      processed_items, succeeded_items, failed_items, links_truncated,
      stop_reason, email_sent, created_at, updated_at, finished_at
    FROM research_jobs
    ORDER BY created_at DESC
    LIMIT ${limit}
  `) as ResearchJobRow[];
  return rows;
}

export async function getResearchJobWithItems(
  jobId: string,
): Promise<{ job: ResearchJobRow; items: ResearchJobItemRow[] } | null> {
  await ensureResearchSchema();
  const sql = getSql();
  const [job] = (await sql`
    SELECT
      id, start_url, start_title, subject, author, relationship,
      '' AS source_text, follow_links, status, total_items,
      processed_items, succeeded_items, failed_items, links_truncated,
      stop_reason, email_sent, created_at, updated_at, finished_at
    FROM research_jobs
    WHERE id = ${jobId}
    LIMIT 1
  `) as ResearchJobRow[];
  if (!job) return null;

  const items = (await sql`
    SELECT *
    FROM research_job_items
    WHERE job_id = ${jobId}
    ORDER BY position ASC
  `) as ResearchJobItemRow[];

  return { job, items };
}

export async function stopResearchJob(
  jobId: string,
  reason = "Stopped by editor.",
): Promise<ResearchJobRow | null> {
  await ensureResearchSchema();
  const sql = getSql();
  const [job] = (await sql`
    UPDATE research_jobs
    SET status = 'stopped',
        stop_reason = ${reason},
        finished_at = COALESCE(finished_at, NOW()),
        updated_at = NOW()
    WHERE id = ${jobId}
      AND status IN ('queued', 'running')
    RETURNING
      id, start_url, start_title, subject, author, relationship,
      '' AS source_text, follow_links, status, total_items,
      processed_items, succeeded_items, failed_items, links_truncated,
      stop_reason, email_sent, created_at, updated_at, finished_at
  `) as ResearchJobRow[];
  return job ?? null;
}

export async function recomputeJobCounters(
  jobId: string,
): Promise<{
  total: number;
  done: number;
  failed: number;
  pending: number;
  processing: number;
}> {
  const sql = getSql();
  const [row] = (await sql`
    SELECT
      COUNT(*)::int AS total,
      COUNT(*) FILTER (WHERE status = 'done')::int AS done,
      COUNT(*) FILTER (WHERE status = 'failed')::int AS failed,
      COUNT(*) FILTER (WHERE status = 'pending')::int AS pending,
      COUNT(*) FILTER (WHERE status = 'processing')::int AS processing
    FROM research_job_items
    WHERE job_id = ${jobId}
  `) as {
    total: number;
    done: number;
    failed: number;
    pending: number;
    processing: number;
  }[];

  const counts = row ?? {
    total: 0,
    done: 0,
    failed: 0,
    pending: 0,
    processing: 0,
  };

  await sql`
    UPDATE research_jobs
    SET total_items = ${counts.total},
        processed_items = ${counts.done + counts.failed},
        succeeded_items = ${counts.done},
        failed_items = ${counts.failed},
        updated_at = NOW()
    WHERE id = ${jobId}
  `;

  return counts;
}

export async function updateItemClaimReview(params: {
  jobId: string;
  itemId: number;
  claimIndex: number;
  review: "accepted" | "rejected";
}): Promise<boolean> {
  await ensureResearchSchema();
  const sql = getSql();
  const [item] = (await sql`
    SELECT id, claims
    FROM research_job_items
    WHERE id = ${params.itemId} AND job_id = ${params.jobId}
    LIMIT 1
  `) as { id: number; claims: ResearchClaim[] | null }[];
  if (!item || !Array.isArray(item.claims)) return false;
  if (params.claimIndex < 0 || params.claimIndex >= item.claims.length) {
    return false;
  }

  const nextClaims = item.claims.map((claim, idx) =>
    idx === params.claimIndex ? { ...claim, review: params.review } : claim,
  );
  await sql`
    UPDATE research_job_items
    SET claims = ${JSON.stringify(nextClaims)}::jsonb,
        updated_at = NOW()
    WHERE id = ${params.itemId} AND job_id = ${params.jobId}
  `;
  return true;
}
