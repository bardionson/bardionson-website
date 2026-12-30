import { randomUUID } from "node:crypto";
import { Resend } from "resend";
import { getSql } from "@/lib/monitor/db";
import {
  createJobWithItems,
  ensureResearchSchema,
  recomputeJobCounters,
  type ResearchJobItemRow,
  type ResearchJobRow,
} from "@/lib/research/db";
import {
  analyzeSourceWithAi,
  resolveResearchConfig,
} from "@/lib/research/engine";
import {
  MAX_SOURCE_TEXT,
  readPublicSource,
} from "@/lib/research/public-source";
import { absoluteUrl } from "@/lib/site";

export interface CreateResearchJobInput {
  sourceUrl: string;
  subject?: string;
  author?: string;
  relationship?: string;
  sourceText?: string;
  followLinks?: boolean;
}

export async function createBackgroundJob(
  input: CreateResearchJobInput,
): Promise<
  | { ok: true; job: ResearchJobRow }
  | { ok: false; status: number; error: string }
> {
  const subjectInput = typeof input.subject === "string" ? input.subject : "";
  const sourceUrl = typeof input.sourceUrl === "string" ? input.sourceUrl.trim() : "";
  const passage = typeof input.sourceText === "string" ? input.sourceText : "";
  const authorInput = typeof input.author === "string" ? input.author : "";
  const relationshipInput =
    typeof input.relationship === "string" ? input.relationship : "";
  const followLinks = input.followLinks !== false;

  if (
    subjectInput.trim().length === 1 ||
    subjectInput.length > 120 ||
    (passage.trim().length > 0 && passage.trim().length < 40) ||
    passage.length > MAX_SOURCE_TEXT ||
    !sourceUrl ||
    sourceUrl.length > 2000 ||
    authorInput.length > 120 ||
    relationshipInput.length > 160
  ) {
    return {
      ok: false,
      status: 400,
      error:
        "Provide a source URL. A pasted passage must contain 40–18,000 characters.",
    };
  }

  try {
    const parsed = new URL(sourceUrl);
    if (
      !["https:", "http:"].includes(parsed.protocol) ||
      parsed.username ||
      parsed.password
    ) {
      return {
        ok: false,
        status: 400,
        error: "Provide a public HTTP or HTTPS source reference.",
      };
    }
  } catch {
    return { ok: false, status: 400, error: "Invalid source URL." };
  }

  const namedSubject = subjectInput.trim();
  let startUrl = sourceUrl;
  let startTitle: string | null = null;
  let linksTruncated = false;
  let items: { url: string; label: string }[] = [];

  if (followLinks || !passage.trim()) {
    try {
      const fetched = await readPublicSource(sourceUrl, namedSubject);
      startUrl = fetched.url;
      startTitle = fetched.title || fetched.url;
      linksTruncated = fetched.linksTruncated;
      items = followLinks
        ? [
            { url: fetched.url, label: fetched.title || fetched.url },
            ...fetched.links,
          ]
        : [{ url: fetched.url, label: fetched.title || fetched.url }];
    } catch (error) {
      const detail =
        error instanceof Error && error.message.length < 150
          ? error.message
          : "The source could not be downloaded.";
      return {
        ok: false,
        status: 422,
        error: `Could not read the source. ${detail} You can paste a passage instead.`,
      };
    }
  } else {
    items = [{ url: sourceUrl, label: sourceUrl }];
  }

  const job = await createJobWithItems({
    id: randomUUID(),
    startUrl,
    startTitle,
    subject: namedSubject,
    author: authorInput.trim(),
    relationship: relationshipInput.trim(),
    sourceText: passage.trim(),
    followLinks,
    linksTruncated,
    items,
  });

  return { ok: true, job };
}

function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (ch) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[ch]!,
  );
}

async function sendCompletionEmail(job: {
  id: string;
  start_url: string;
  start_title: string | null;
  status: string;
  total_items: number;
  succeeded_items: number;
  failed_items: number;
  stop_reason: string | null;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const recipients = (
    process.env.MONITOR_ALERT_EMAIL?.trim() ||
    process.env.INQUIRY_TO_EMAIL?.trim() ||
    "bardionson@gmail.com"
  )
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
  if (!recipients.length) return false;

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Bård Ionson Research Desk <onboarding@resend.dev>";
  const label = job.start_title || job.start_url;
  const statusWord = job.status === "completed" ? "finished" : "stopped";
  const researchUrl = absoluteUrl("/research");

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: recipients,
      subject: `Research Desk ${statusWord}: ${label.slice(0, 80)}`,
      html:
        `<p>Your background research job has <strong>${escapeHtml(statusWord)}</strong>.</p>` +
        `<p><strong>Source:</strong> <a href="${escapeHtml(job.start_url)}">${escapeHtml(label)}</a><br>` +
        `<strong>Succeeded:</strong> ${job.succeeded_items} / ${job.total_items}<br>` +
        `<strong>Failed:</strong> ${job.failed_items}` +
        (job.stop_reason
          ? `<br><strong>Stop reason:</strong> ${escapeHtml(job.stop_reason)}`
          : "") +
        `</p>` +
        `<p><a href="${escapeHtml(researchUrl)}">Open Research Desk to review findings</a></p>`,
    });
    return !error;
  } catch {
    return false;
  }
}

export async function processResearchBatch(options: {
  jobId?: string;
  maxItems?: number;
  maxMs?: number;
} = {}): Promise<{
  configured: boolean;
  jobId: string | null;
  status: string | null;
  processedThisBatch: number;
  emailSent: boolean;
}> {
  await ensureResearchSchema();
  const { config } = resolveResearchConfig();
  if (!config) {
    return {
      configured: false,
      jobId: null,
      status: null,
      processedThisBatch: 0,
      emailSent: false,
    };
  }

  const sql = getSql();
  const maxItems = options.maxItems ?? 5;
  const maxMs = options.maxMs ?? 40000;
  const deadline = Date.now() + maxMs;

  let job: ResearchJobRow | undefined;
  if (options.jobId) {
    const rows = (await sql`
      SELECT *
      FROM research_jobs
      WHERE id = ${options.jobId}
        AND status IN ('queued', 'running')
      LIMIT 1
    `) as ResearchJobRow[];
    job = rows[0];
  } else {
    const rows = (await sql`
      SELECT *
      FROM research_jobs
      WHERE status IN ('queued', 'running')
      ORDER BY created_at ASC
      LIMIT 1
    `) as ResearchJobRow[];
    job = rows[0];
  }

  if (!job) {
    return {
      configured: true,
      jobId: null,
      status: null,
      processedThisBatch: 0,
      emailSent: false,
    };
  }

  await sql`
    UPDATE research_jobs
    SET status = 'running',
        updated_at = NOW()
    WHERE id = ${job.id}
  `;

  // Recover items left in 'processing' if a previous serverless invocation timed out.
  await sql`
    UPDATE research_job_items
    SET status = 'pending',
        updated_at = NOW()
    WHERE job_id = ${job.id}
      AND status = 'processing'
      AND updated_at < NOW() - INTERVAL '3 minutes'
  `;

  let processedThisBatch = 0;
  let stoppedReason: string | null = null;
  const namedSubject = job.subject.trim();
  const subject = namedSubject || "Artists and works named in the source";

  while (processedThisBatch < maxItems && Date.now() < deadline) {
    const claimedRows = (await sql`
      UPDATE research_job_items
      SET status = 'processing',
          updated_at = NOW()
      WHERE id = (
        SELECT id
        FROM research_job_items
        WHERE job_id = ${job.id}
          AND status = 'pending'
          AND (next_retry_at IS NULL OR next_retry_at <= NOW())
        ORDER BY position ASC
        LIMIT 1
      )
      RETURNING *
    `) as ResearchJobItemRow[];

    const item = claimedRows[0];
    if (!item) break;

    let sourceText = "";
    let sourceUrl = item.url;
    let sourceTitle = item.label || item.url;
    let author = job.author || "Author unspecified";
    let relationship = job.relationship || "Relationship unspecified";
    let textTruncated = false;

    if (item.position === 0 && job.source_text.trim()) {
      sourceText = job.source_text.trim();
    } else {
      try {
        const fetched = await readPublicSource(item.url, namedSubject);
        sourceText = fetched.text;
        sourceUrl = fetched.url;
        sourceTitle = fetched.title || item.label || item.url;
        author =
          (item.position === 0 ? job.author : "") ||
          fetched.author ||
          "Author unspecified";
        relationship =
          (item.position === 0 ? job.relationship : "") ||
          "Relationship unspecified";
        textTruncated = fetched.textTruncated;
      } catch (error) {
        const detail =
          error instanceof Error && error.message.length < 150
            ? error.message
            : "The source could not be downloaded.";
        await sql`
          UPDATE research_job_items
          SET status = 'failed',
              error = ${`Could not read the source. ${detail}`},
              updated_at = NOW()
          WHERE id = ${item.id}
        `;
        processedThisBatch++;
        continue;
      }
    }

    if (sourceText.length < 40) {
      await sql`
        UPDATE research_job_items
        SET status = 'failed',
            error = 'The page did not contain enough text to research.',
            updated_at = NOW()
        WHERE id = ${item.id}
      `;
      processedThisBatch++;
      continue;
    }

    const analysis = await analyzeSourceWithAi({
      config,
      subject,
      namedSubject,
      sourceUrl,
      author,
      relationship,
      sourceText,
    });

    if (analysis.ok) {
      await sql`
        UPDATE research_job_items
        SET status = 'done',
            model = ${analysis.model},
            source_title = ${sourceTitle},
            text_truncated = ${textTruncated},
            claims = ${JSON.stringify(analysis.claims)}::jsonb,
            error = NULL,
            updated_at = NOW()
        WHERE id = ${item.id}
      `;
      processedThisBatch++;
    } else if (analysis.status === 429 && item.attempts < 2) {
      const delay = Math.min(Math.max(analysis.retryAfter ?? 30, 5), 300);
      await sql`
        UPDATE research_job_items
        SET status = 'pending',
            attempts = attempts + 1,
            next_retry_at = NOW() + make_interval(secs => ${delay}),
            error = ${analysis.error},
            updated_at = NOW()
        WHERE id = ${item.id}
      `;
      break;
    } else {
      await sql`
        UPDATE research_job_items
        SET status = 'failed',
            error = ${analysis.error},
            updated_at = NOW()
        WHERE id = ${item.id}
      `;
      processedThisBatch++;
      if (analysis.stopResearch) {
        stoppedReason = analysis.error;
        break;
      }
    }
  }

  const counts = await recomputeJobCounters(job.id);
  let nextStatus: string = "running";
  let shouldEmail = false;

  if (stoppedReason) {
    nextStatus = "stopped";
    await sql`
      UPDATE research_jobs
      SET status = 'stopped',
          stop_reason = ${stoppedReason},
          finished_at = NOW(),
          updated_at = NOW()
      WHERE id = ${job.id}
    `;
    shouldEmail = !job.email_sent;
  } else if (counts.pending === 0 && counts.processing === 0) {
    nextStatus = "completed";
    await sql`
      UPDATE research_jobs
      SET status = 'completed',
          finished_at = NOW(),
          updated_at = NOW()
      WHERE id = ${job.id}
    `;
    shouldEmail = !job.email_sent;
  }

  let emailSent = false;
  if (shouldEmail) {
    emailSent = await sendCompletionEmail({
      id: job.id,
      start_url: job.start_url,
      start_title: job.start_title,
      status: nextStatus,
      total_items: counts.total,
      succeeded_items: counts.done,
      failed_items: counts.failed,
      stop_reason: stoppedReason,
    });
    if (emailSent) {
      await sql`
        UPDATE research_jobs
        SET email_sent = TRUE,
            updated_at = NOW()
        WHERE id = ${job.id}
      `;
    }
  }

  return {
    configured: true,
    jobId: job.id,
    status: nextStatus,
    processedThisBatch,
    emailSent,
  };
}
