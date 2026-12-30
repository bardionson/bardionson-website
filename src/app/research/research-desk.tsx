"use client";
import { useRef, useState } from "react";
import styles from "./research.module.css";

interface Claim {
  kind: string;
  year: number | null;
  summary: string;
  evidence: string;
  scope: string;
  review?: "accepted" | "rejected";
}
interface SourceReference {
  url: string;
  label: string;
}
interface Draft {
  subject: string;
  claims: Claim[];
  model: string;
  source: { url: string; title?: string; author: string; relationship: string };
  links: SourceReference[];
  textTruncated: boolean;
  warning: string;
}
interface Discovery {
  source: { url: string; title: string };
  links: SourceReference[];
  linksTruncated: boolean;
}
interface Reading {
  input: SourceReference;
  draft: Draft;
}
interface ResearchRun {
  startUrl: string;
  total: number;
  processed: number;
  linksTruncated: boolean;
  failures: { source: SourceReference; error: string }[];
}
interface ServiceStatus {
  configured: boolean;
  provider: string;
  providerSource: string;
  adminToken: boolean;
  apiKey: boolean;
  model: string | null;
  modelSource: string;
  modelValid: boolean;
  database: boolean;
  cronSecret: boolean;
  resend: boolean;
  issues: string[];
}
interface SavedJob {
  id: string;
  start_url: string;
  start_title: string | null;
  subject: string;
  status: string;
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
interface SavedJobItem {
  id: number;
  position: number;
  url: string;
  label: string;
  status: "pending" | "processing" | "done" | "failed";
  model: string | null;
  source_title: string | null;
  text_truncated: boolean;
  claims: Claim[] | null;
  error: string | null;
}

class ResearchError extends Error {
  constructor(
    message: string,
    readonly halt: boolean,
  ) {
    super(message);
  }
}

async function readSource<T>(
  token: string,
  body: Record<string, string>,
  signal: AbortSignal,
  onWait: (seconds: number) => void,
): Promise<T> {
  for (let attempt = 0; attempt < 3; attempt++) {
    signal.throwIfAborted();
    const response = await fetch("/api/research/draft", {
      method: "POST",
      signal,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });
    const delay = Number(response.headers.get("Retry-After"));
    const wait = delay > 0 ? delay : 5 * 2 ** attempt + Math.random();
    if (response.status === 429 && attempt < 2 && wait <= 120) {
      onWait(Math.ceil(wait));
      await new Promise<void>((resolve, reject) => {
        const stop = () => {
          window.clearTimeout(timer);
          reject(signal.reason);
        };
        const timer = window.setTimeout(() => {
          signal.removeEventListener("abort", stop);
          resolve();
        }, wait * 1000);
        signal.addEventListener("abort", stop, { once: true });
      });
      continue;
    }
    const data = await response.json().catch(() => null);
    if (!response.ok) {
      const message =
        typeof data?.error === "string"
          ? data.error
          : "Research request failed.";
      throw new ResearchError(
        message,
        [401, 429, 503].includes(response.status) ||
          data?.stopResearch === true,
      );
    }
    if (!data)
      throw new ResearchError(
        "The server returned an unreadable response.",
        false,
      );
    return data as T;
  }
  throw new ResearchError("Research is temporarily rate limited.", true);
}

export default function ResearchDesk() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [readings, setReadings] = useState<Reading[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [run, setRun] = useState<ResearchRun | null>(null);
  const [serviceStatus, setServiceStatus] = useState<ServiceStatus | null>(null);
  const [savedJobs, setSavedJobs] = useState<SavedJob[]>([]);
  const [openJob, setOpenJob] = useState<{
    job: SavedJob;
    items: SavedJobItem[];
  } | null>(null);
  const [jobsBusy, setJobsBusy] = useState(false);
  const [jobsMessage, setJobsMessage] = useState("");
  const activeRequest = useRef<AbortController | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const active =
    readings.find((reading) => reading.input.url === selected) ?? readings[0];
  const draft = active?.draft;

  function currentToken() {
    if (!formRef.current) return "";
    return String(new FormData(formRef.current).get("token") ?? "");
  }

  async function loadStatus() {
    try {
      const response = await fetch("/api/research/status", {
        cache: "no-store",
      });
      if (response.ok) {
        setServiceStatus((await response.json()) as ServiceStatus);
      }
    } catch {
      // Non-blocking status display.
    }
  }

  async function loadSavedJobs(tokenOverride?: string) {
    const token = tokenOverride ?? currentToken();
    if (!token) {
      setJobsMessage("Enter your Editor access token first.");
      return;
    }
    setJobsBusy(true);
    setJobsMessage("Loading saved jobs…");
    try {
      const response = await fetch("/api/research/jobs", {
        cache: "no-store",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        setJobsMessage(data?.error || "Could not load saved jobs.");
        return;
      }
      setSavedJobs(Array.isArray(data?.jobs) ? data.jobs : []);
      if (data?.status) setServiceStatus(data.status as ServiceStatus);
      setJobsMessage(
        data?.jobs?.length
          ? `Loaded ${data.jobs.length} saved job${data.jobs.length === 1 ? "" : "s"}.`
          : "No saved background jobs yet.",
      );
    } catch {
      setJobsMessage("Could not reach saved jobs.");
    } finally {
      setJobsBusy(false);
    }
  }

  async function openSavedJob(jobId: string, tokenOverride?: string) {
    const token = tokenOverride ?? currentToken();
    if (!token) {
      setJobsMessage("Enter your Editor access token first.");
      return;
    }
    setJobsBusy(true);
    try {
      const response = await fetch(`/api/research/jobs/${jobId}`, {
        cache: "no-store",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.job) {
        setJobsMessage(data?.error || "Could not open job.");
        return;
      }
      setOpenJob({ job: data.job, items: data.items ?? [] });
      setSavedJobs((prev) =>
        prev.map((entry) => (entry.id === data.job.id ? data.job : entry)),
      );
    } catch {
      setJobsMessage("Could not open job.");
    } finally {
      setJobsBusy(false);
    }
  }

  async function mutateSavedJob(
    jobId: string,
    payload: Record<string, unknown>,
    tokenOverride?: string,
    silent = false,
  ): Promise<{ job: SavedJob; items: SavedJobItem[] } | null> {
    const token = tokenOverride ?? currentToken();
    if (!token) {
      if (!silent) setJobsMessage("Enter your Editor access token first.");
      return null;
    }
    if (!silent) setJobsBusy(true);
    try {
      const response = await fetch(`/api/research/jobs/${jobId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.job) {
        if (!silent) setJobsMessage(data?.error || "Could not update job.");
        return null;
      }
      setOpenJob({ job: data.job, items: data.items ?? [] });
      setSavedJobs((prev) => {
        const exists = prev.some((entry) => entry.id === data.job.id);
        return exists
          ? prev.map((entry) => (entry.id === data.job.id ? data.job : entry))
          : [data.job, ...prev];
      });
      return { job: data.job, items: data.items ?? [] };
    } catch {
      if (!silent) setJobsMessage("Could not update job.");
      return null;
    } finally {
      if (!silent) setJobsBusy(false);
    }
  }

  function downloadSavedJob(target: { job: SavedJob; items: SavedJobItem[] }) {
    const url = URL.createObjectURL(
      new Blob(
        [
          JSON.stringify(
            {
              job: target.job,
              items: target.items,
              publicationStatus: "unpublished",
              exportedAt: new Date().toISOString(),
            },
            null,
            2,
          ),
        ],
        { type: "application/json" },
      ),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = `research-job-${target.job.id.slice(0, 8)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (activeRequest.current) return;
    const button = (event.nativeEvent as SubmitEvent).submitter;
    const submitValue = button?.getAttribute("value") ?? "";
    const follow = submitValue === "follow";
    const background = submitValue === "background";
    const form = new FormData(event.currentTarget);
    const token = String(form.get("token") ?? "");
    const fields = {
      subject: String(form.get("subject") ?? ""),
      sourceUrl: String(form.get("sourceUrl") ?? ""),
      sourceText: String(form.get("sourceText") ?? ""),
      author: String(form.get("author") ?? ""),
      relationship: String(form.get("relationship") ?? ""),
    };

    if (background) {
      const controller = new AbortController();
      activeRequest.current = controller;
      setBusy(true);
      setMessage("Queuing background research job…");
      try {
        const response = await fetch("/api/research/jobs", {
          method: "POST",
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ ...fields, followLinks: true }),
        });
        const data = await response.json().catch(() => null);
        if (!response.ok || !data?.job) {
          setMessage(data?.error || "Could not queue background job.");
          return;
        }
        const job = data.job as SavedJob;
        setSavedJobs((prev) => [
          job,
          ...prev.filter((entry) => entry.id !== job.id),
        ]);
        setMessage(
          `Saved job queued (${job.total_items} source${job.total_items === 1 ? "" : "s"}). Safe to close this tab — it will run in the background and email you when finished.`,
        );
        // Kick off one batch immediately while the tab is still open so small jobs finish fast.
        const updated = await mutateSavedJob(
          job.id,
          { action: "tick" },
          token,
          true,
        );
        if (updated?.job.status === "completed") {
          setMessage(
            `Background job completed (${updated.job.succeeded_items} / ${updated.job.total_items} succeeded). Review findings below.`,
          );
        } else if (updated?.job.status === "stopped") {
          setMessage(
            `Background job stopped: ${updated.job.stop_reason || "Review details below."}`,
          );
        }
      } catch {
        setMessage("Could not queue background job.");
      } finally {
        activeRequest.current = null;
        setBusy(false);
      }
      return;
    }

    const controller = new AbortController();
    const signal = controller.signal;
    activeRequest.current = controller;
    setBusy(true);
    setMessage(
      follow ? "Finding links in the document…" : "Reading the source…",
    );
    setReadings([]);
    setSelected(null);
    setRun(null);
    const onWait = (seconds: number) =>
      setMessage(
        "Rate limited. Retrying the current source in " +
          seconds +
          " seconds. Keep this tab open.",
      );
    try {
      if (!follow) {
        const draft = await readSource<Draft>(token, fields, signal, onWait);
        setReadings([
          { input: { url: fields.sourceUrl, label: fields.sourceUrl }, draft },
        ]);
        setMessage(
          "Draft ready. Review each finding against its supporting passage.",
        );
        return;
      }

      const discovery = await readSource<Discovery>(
        token,
        { sourceUrl: fields.sourceUrl, mode: "discover" },
        signal,
        onWait,
      );
      const queue = [
        { url: discovery.source.url, label: discovery.source.title },
        ...discovery.links,
      ];
      const firstRun = {
        startUrl: discovery.source.url,
        total: queue.length,
        processed: 0,
        linksTruncated: discovery.linksTruncated,
        failures: [],
      };
      setRun(firstRun);
      setMessage(
        "Reading the document and following its links. Keep this tab open.",
      );
      const processSource = async (index: number) => {
        const input = queue[index];
        try {
          const draft = await readSource<Draft>(
            token,
            {
              ...(index === 0 ? fields : { subject: fields.subject }),
              sourceUrl: input.url,
              mode: "linked",
            },
            signal,
            onWait,
          );
          setMessage(
            "Reading the document and following its links. Keep this tab open.",
          );
          setReadings((previous) => [...previous, { input, draft }]);
          setRun(
            (previous) =>
              previous && {
                ...previous,
                processed: previous.processed + 1,
              },
          );
        } catch (error) {
          if (signal.aborted) return;
          if (error instanceof ResearchError && error.halt) {
            controller.abort();
            throw error;
          }
          setRun(
            (previous) =>
              previous && {
                ...previous,
                processed: previous.processed + 1,
                failures: [
                  ...previous.failures,
                  {
                    source: input,
                    error:
                      error instanceof Error
                        ? error.message
                        : "Unable to read this source.",
                  },
                ],
              },
          );
        }
      };
      // Read the document first to catch account errors before starting the linked requests.
      await processSource(0);
      let cursor = 1;
      const processLinks = async () => {
        while (cursor < queue.length && !signal.aborted)
          await processSource(cursor++);
      };
      await Promise.all(
        Array.from({ length: Math.min(3, queue.length - 1) }, processLinks),
      );
      setMessage(
        signal.aborted
          ? "Research stopped. Findings collected so far are available below."
          : "Research finished. Review or download the findings below.",
      );
    } catch (error) {
      setMessage(
        error instanceof ResearchError
          ? follow
            ? "Research stopped. " + error.message
            : error.message
          : signal.aborted
            ? "Research stopped. Findings collected so far are available below."
            : "The research request could not be completed.",
      );
    } finally {
      activeRequest.current = null;
      setBusy(false);
    }
  }

  function review(index: number, status: "accepted" | "rejected") {
    setReadings((previous) =>
      previous.map((reading) =>
        reading.input.url === active?.input.url
          ? {
              ...reading,
              draft: {
                ...reading.draft,
                claims: reading.draft.claims.map((claim, i) =>
                  i === index ? { ...claim, review: status } : claim,
                ),
              },
            }
          : reading,
      ),
    );
  }

  function download() {
    const url = URL.createObjectURL(
      new Blob(
        [
          JSON.stringify(
            {
              ...(run
                ? {
                    researchRun: run,
                    sources: readings.map((reading) => reading.draft),
                  }
                : draft),
              publicationStatus: "unpublished",
              exportedAt: new Date().toISOString(),
            },
            null,
            2,
          ),
        ],
        { type: "application/json" },
      ),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "research-review-draft.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <details
      className={styles.desk}
      onToggle={(event) => {
        if ((event.currentTarget as HTMLDetailsElement).open && !serviceStatus) {
          void loadStatus();
        }
      }}
    >
      <summary>Editorial research desk · source reading & review</summary>
      <p>
        Enter a public document URL. Queue it in the background (safe to close
        this tab — results save to Neon and email you when finished), or run a
        quick draft directly in this tab.
      </p>
      {serviceStatus && (
        <p role="note">
          Status: {serviceStatus.configured ? "AI ready" : "AI needs setup"} ·
          Provider: {serviceStatus.provider}
          {serviceStatus.model ? ` (${serviceStatus.model})` : ""} · Database:{" "}
          {serviceStatus.database ? "connected" : "missing"} · Cron:{" "}
          {serviceStatus.cronSecret ? "ready" : "missing"} · Email:{" "}
          {serviceStatus.resend ? "ready" : "missing"}
          {serviceStatus.issues.length > 0 &&
            ` · Issues: ${serviceStatus.issues.join("; ")}`}
        </p>
      )}
      <form ref={formRef} onSubmit={submit}>
        <label>
          Artist or subject (optional)
          <input name="subject" maxLength={120} placeholder="Artist name" />
        </label>
        <label>
          Source URL
          <input name="sourceUrl" required type="url" placeholder="https://…" />
        </label>
        <label>
          Author (optional)
          <input name="author" maxLength={120} />
        </label>
        <label>
          Author relationship (optional)
          <input
            name="relationship"
            maxLength={160}
            placeholder="Curator, collector, representing gallery, artist…"
          />
        </label>
        <label>
          Source passage (optional)
          <textarea
            name="sourceText"
            minLength={40}
            maxLength={18000}
            placeholder="Leave blank to read the page. Paste text here if you want to use a specific passage."
          />
        </label>
        <label>
          Editor access token
          <input name="token" required type="password" autoComplete="off" />
        </label>
        <div className={styles.researchActions}>
          <button type="submit" value="background" disabled={busy}>
            Run in background (safe to close tab)
          </button>
          <button type="submit" value="follow" disabled={busy}>
            Research page and linked sources
          </button>
          <button type="submit" disabled={busy}>
            Prepare review draft
          </button>
          <button
            type="button"
            disabled={jobsBusy}
            onClick={() => void loadSavedJobs()}
          >
            Load saved jobs
          </button>
          {busy && (
            <button
              type="button"
              onClick={() => activeRequest.current?.abort()}
            >
              Stop research
            </button>
          )}
        </div>
      </form>
      <p role="status" aria-live="polite">
        {message}
      </p>
      {(jobsMessage || savedJobs.length > 0 || openJob) && (
        <div>
          <h3>Saved background jobs</h3>
          {jobsMessage && <p>{jobsMessage}</p>}
          {savedJobs.length > 0 && (
            <ul>
              {savedJobs.map((job) => (
                <li className={styles.draftClaim} key={job.id}>
                  <small>
                    {job.status} · {job.processed_items} of {job.total_items}{" "}
                    processed ({job.succeeded_items} read, {job.failed_items}{" "}
                    failed)
                    {job.email_sent ? " · email sent" : ""}
                  </small>
                  <p>
                    <a
                      href={job.start_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {job.start_title || job.start_url}
                    </a>
                  </p>
                  {job.stop_reason && <p>Stopped: {job.stop_reason}</p>}
                  <div className={styles.researchActions}>
                    <button
                      type="button"
                      disabled={jobsBusy}
                      onClick={() => void openSavedJob(job.id)}
                    >
                      Open
                    </button>
                    {["queued", "running"].includes(job.status) && (
                      <>
                        <button
                          type="button"
                          disabled={jobsBusy}
                          onClick={() =>
                            void mutateSavedJob(job.id, { action: "tick" })
                          }
                        >
                          Process next batch
                        </button>
                        <button
                          type="button"
                          disabled={jobsBusy}
                          onClick={() =>
                            void mutateSavedJob(job.id, { action: "stop" })
                          }
                        >
                          Stop job
                        </button>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
          {openJob && (
            <div>
              <p>
                Viewing job: <strong>{openJob.job.start_title || openJob.job.start_url}</strong>{" "}
                ({openJob.job.status} · {openJob.job.processed_items} /{" "}
                {openJob.job.total_items})
              </p>
              <div className={styles.researchActions}>
                <button
                  type="button"
                  onClick={() => downloadSavedJob(openJob)}
                >
                  Download job JSON
                </button>
              </div>
              {openJob.items.map((item) => (
                <article className={styles.draftClaim} key={item.id}>
                  <small>
                    #{item.position + 1} · {item.status}
                    {item.model ? ` · ${item.model}` : ""}
                    {item.text_truncated ? " · truncated" : ""}
                  </small>
                  <p className={styles.researchLink}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.source_title || item.label || item.url}
                    </a>
                  </p>
                  {item.error && <p>{item.error}</p>}
                  {Array.isArray(item.claims) &&
                    item.claims.length === 0 &&
                    item.status === "done" && (
                      <p>No supported claims were returned.</p>
                    )}
                  {Array.isArray(item.claims) &&
                    item.claims.map((claim, claimIndex) => (
                      <div key={claimIndex}>
                        <small>
                          {claim.year ?? "Date not established"} · {claim.kind}{" "}
                          · {claim.scope} · {claim.review ?? "pending"}
                        </small>
                        <p>{claim.summary}</p>
                        <blockquote>{claim.evidence}</blockquote>
                        <button
                          type="button"
                          disabled={jobsBusy}
                          aria-pressed={claim.review === "accepted"}
                          onClick={() =>
                            void mutateSavedJob(openJob.job.id, {
                              action: "review",
                              itemId: item.id,
                              claimIndex,
                              review: "accepted",
                            })
                          }
                        >
                          Accept for editorial draft
                        </button>
                        <button
                          type="button"
                          disabled={jobsBusy}
                          aria-pressed={claim.review === "rejected"}
                          onClick={() =>
                            void mutateSavedJob(openJob.job.id, {
                              action: "review",
                              itemId: item.id,
                              claimIndex,
                              review: "rejected",
                            })
                          }
                        >
                          Reject
                        </button>
                      </div>
                    ))}
                </article>
              ))}
            </div>
          )}
        </div>
      )}
      {run && (
        <div>
          <p>
            {run.processed} of {run.total} sources processed · {readings.length}{" "}
            read · {run.failures.length} unavailable ·{" "}
            {run.total - run.processed} remaining
            {run.linksTruncated &&
              " · The document exceeded the 1,000-link limit"}
          </p>
          {run.failures.length > 0 && (
            <details>
              <summary>Sources that could not be read</summary>
              <ul>
                {run.failures.map(({ source, error }) => (
                  <li className={styles.researchLink} key={source.url}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {source.label}
                    </a>
                    <p>{error}</p>
                  </li>
                ))}
              </ul>
            </details>
          )}
          {readings.length > 1 && (
            <label>
              Sources read
              <select
                value={active?.input.url ?? ""}
                onChange={(event) => setSelected(event.target.value)}
              >
                {readings.map(({ input, draft }) => (
                  <option key={input.url} value={input.url}>
                    {draft.source.title || input.label} ({draft.claims.length}{" "}
                    findings)
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      )}
      {draft && (
        <div>
          <p className={styles.researchLink}>
            <a
              href={draft.source.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {draft.source.title || "Open source"}
            </a>
          </p>
          <p>
            {draft.warning} Model: {draft.model}.{" "}
            {draft.textTruncated &&
              "Only a portion of this long page was read."}
          </p>
          {draft.claims.length === 0 && (
            <p>No supported claims were returned.</p>
          )}
          {draft.claims.map((claim, index) => (
            <article className={styles.draftClaim} key={index}>
              <small>
                {claim.year ?? "Date not established"} · {claim.kind} ·{" "}
                {claim.scope} · {claim.review ?? "pending"}
              </small>
              <p>{claim.summary}</p>
              <blockquote>{claim.evidence}</blockquote>
              <button
                type="button"
                aria-pressed={claim.review === "accepted"}
                onClick={() => review(index, "accepted")}
              >
                Accept for editorial draft
              </button>
              <button
                type="button"
                aria-pressed={claim.review === "rejected"}
                onClick={() => review(index, "rejected")}
              >
                Reject
              </button>
            </article>
          ))}
          {draft.links.length > 0 && (
            <details>
              <summary>References on this page ({draft.links.length})</summary>
              <ul>
                {draft.links.map((link) => (
                  <li className={styles.researchLink} key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      )}
      {(draft || run) && (
        <button type="button" onClick={download}>
          {run ? "Download all research findings" : "Download review JSON"}
        </button>
      )}
    </details>
  );
}
