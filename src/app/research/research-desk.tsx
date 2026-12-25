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
  const activeRequest = useRef<AbortController | null>(null);
  const active =
    readings.find((reading) => reading.input.url === selected) ?? readings[0];
  const draft = active?.draft;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (activeRequest.current) return;
    const button = (event.nativeEvent as SubmitEvent).submitter;
    const follow = button?.getAttribute("value") === "follow";
    const form = new FormData(event.currentTarget);
    const token = String(form.get("token") ?? "");
    const fields = {
      subject: String(form.get("subject") ?? ""),
      sourceUrl: String(form.get("sourceUrl") ?? ""),
      sourceText: String(form.get("sourceText") ?? ""),
      author: String(form.get("author") ?? ""),
      relationship: String(form.get("relationship") ?? ""),
    };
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
    <details className={styles.desk}>
      <summary>Editorial research desk · source reading & review</summary>
      <p>
        Enter a public document URL. Research the page alone or follow its links
        for findings with source passages. Keep this tab open during linked
        research.
      </p>
      <form onSubmit={submit}>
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
          <button type="submit" value="follow" disabled={busy}>
            Research page and linked sources
          </button>
          <button type="submit" disabled={busy}>
            Prepare review draft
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
