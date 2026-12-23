"use client";
import { useState } from "react";
import styles from "./research.module.css";
interface Claim {
  kind: string;
  year: number | null;
  summary: string;
  evidence: string;
  scope: string;
  review?: "accepted" | "rejected";
}
interface Draft {
  subject: string;
  claims: Claim[];
  model: string;
  source: { url: string; author: string; relationship: string };
  warning: string;
}
export default function ResearchDesk() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [draft, setDraft] = useState<Draft | null>(null);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    setBusy(true);
    setMessage("");
    setDraft(null);
    try {
      const response = await fetch("/api/research/draft", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${values.get("token")}`,
        },
        body: JSON.stringify({
          subject: values.get("subject"),
          sourceUrl: values.get("sourceUrl"),
          sourceText: values.get("sourceText"),
          author: values.get("author"),
          relationship: values.get("relationship"),
        }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || "Research request failed.");
      setDraft(data);
      setMessage(
        "Draft ready. Check each proposed claim against its passage before exporting.",
      );
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Research request failed.",
      );
    } finally {
      setBusy(false);
    }
  }
  function review(index: number, status: "accepted" | "rejected") {
    setDraft((current) =>
      current
        ? {
            ...current,
            claims: current.claims.map((claim, i) =>
              i === index ? { ...claim, review: status } : claim,
            ),
          }
        : null,
    );
  }
  function download() {
    if (!draft) return;
    const url = URL.createObjectURL(
      new Blob(
        [
          JSON.stringify(
            {
              ...draft,
              publicationStatus: "unpublished",
              reviewedAt: new Date().toISOString(),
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
        A protected tool for the editor. It proposes records from supplied text;
        it does not browse or publish. A server-side model connection and editor
        access token are required. Reviews remain in this browser session until
        exported.
      </p>
      <form onSubmit={submit}>
        <label>
          Artist or subject
          <input
            name="subject"
            required
            maxLength={120}
            placeholder="Artist name"
          />
        </label>
        <label>
          Source URL
          <input name="sourceUrl" required type="url" placeholder="https://…" />
        </label>
        <label>
          Author
          <input name="author" required maxLength={120} />
        </label>
        <label>
          Author relationship
          <input
            name="relationship"
            required
            maxLength={160}
            placeholder="Curator, collector, representing gallery, artist…"
          />
        </label>
        <label>
          Source passage
          <textarea
            name="sourceText"
            required
            minLength={40}
            maxLength={18000}
            placeholder="Paste the passage to examine. This text and its attribution will be sent to the configured model provider."
          />
        </label>
        <label>
          Editor access token
          <input name="token" required type="password" autoComplete="off" />
        </label>
        <button type="submit" disabled={busy}>
          {busy ? "Preparing a source-grounded draft…" : "Prepare review draft"}
        </button>
      </form>
      <p role="status" aria-live="polite">
        {message}
      </p>
      {draft && (
        <div>
          <p>
            {draft.warning} Model: {draft.model}. Review decisions are editorial
            notes, not proof that the source is accurate.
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
          <button type="button" onClick={download}>
            Download review JSON
          </button>
        </div>
      )}
    </details>
  );
}
