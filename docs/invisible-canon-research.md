# Invisible Canon public research preview

Route: /research. Artist dossiers and editorial selections under Worth Revisiting.

## Data and editorial workflow

src/lib/research/data.ts contains sources, relationships, career records, exhibition memberships and institutional contexts. Source-checked means the inspected source supports the stated record, not that the source is independent. Artist-reported claims retain that label. Add sources and specific records together. Do not derive ownership from a roster or continuous productivity from a career span. Keep event date separate from page publication and source-check dates in any expanded schema.

Discovery views explain their criteria in the UI. The Worth Revisiting view lists explicit editorial selections, each with a work to start from, supporting sources, and a relationship disclosure where relevant. They do not claim breakout potential. Market coverage is explicitly absent. The event-year filter is not a historical-information backtest. Shared programmes may overlap an exhibition; they are optional and never labelled collaboration.

Institutional recognition separates specialist context and relationship type. No prestige hierarchy is encoded. Accession records and work-level checklists are priorities for future research. Self-inclusion and unequal coverage are disclosed.

## Optional AI source-reading service

The public dashboard needs no AI credentials. Configure the editorial service in Vercel Production and redeploy.

| Variable | Direct Google Gemini setting |
| --- | --- |
| `RESEARCH_PROVIDER` | `google` |
| `GOOGLE_API_KEY` | A server-side Gemini API key (`RESEARCH_GOOGLE_API_KEY` and `GEMINI_API_KEY` are also accepted in priority order) |
| `RESEARCH_MODEL` | Optional. Defaults to `gemini-2.5-flash` when using Google |
| `RESEARCH_ADMIN_TOKEN` | The secret you use to sign in to the editorial form. |

To switch later to **OpenRouter**, set `RESEARCH_PROVIDER=openrouter`, `RESEARCH_OPENROUTER_API_KEY`, and an OpenRouter model ID in `RESEARCH_MODEL`. To switch to **direct OpenAI**, set `RESEARCH_PROVIDER=openai`, `RESEARCH_OPENAI_API_KEY`, and an OpenAI model ID that supports strict structured outputs. If `RESEARCH_PROVIDER` is unset, Google is used when a Google key is set without `RESEARCH_OPENROUTER_API_KEY`; otherwise OpenRouter is selected. Calls use the configured provider only.

Never use NEXT_PUBLIC_ for these values. Never export the website environment to a public file. Secrets are not returned to the browser or logged by this route. No Tape T variables are modified by this implementation.

A public URL is enough to start. A pasted passage can focus the model on particular text. **Research page and linked sources** scans the starting document for direct references, then reads the document and each distinct link it finds. It accepts public HTML, plain text, and Markdown. Each run includes up to 1,000 links and each source is read within a 4 MB download limit and an 18,000-character text window. The desk reports long-page truncation and links it could not read. It checks every returned passage against the text submitted to the model.

The desk also supports **background research jobs** backed by Neon Postgres (`DATABASE_URL`). Click **Run in background (safe to close tab)** to queue a URL and its discovered links into `research_jobs` and `research_job_items`. You can close the tab immediately: `/api/research/cron` runs once daily (`0 14 * * *` in `vercel.json`, 14:00 UTC / 9:00 AM EST, authorized by `CRON_SECRET`), processes pending sources in batches, persists every finding and error to Neon, and sends a completion email via Resend when a job finishes or stops. Reopen `/research` and click **Load saved jobs** to inspect progress, accept or reject claims (persisted in Neon), stop a job, or download the JSON export.

A read-only, non-secret status endpoint at `/api/research/status` reports provider, model, token, database, cron, and email readiness without exposing any credentials.

The browser-driven **Research page and linked sources** mode remains available for quick in-tab runs. Each linked page can use one model call. There are per-instance limits of 5 manual or discovery requests per five minutes and 30 linked requests per minute. Set the provider's spending cap for the size of run you want to allow.

The desk lets an editor accept or reject findings and download a JSON review file with sources and failures. Export the file before closing the tab to keep the results. Review and add approved records to data.ts through code review.

The run follows direct references only. Scheduled jobs, general web search, and PDF or sign-in-only sources are outside this workflow. No Google Search API key is required; a Gemini API key is only needed when using `RESEARCH_PROVIDER=google`.

[Martin Lukas Ostachowski’s History of Crypto Art and NFTs](https://mlo.art/research/history-of-crypto-art/) is a seed source for discovering artists with documented early visibility. Follow the linked primary sources and check later activity before drawing conclusions about an artist’s visibility today.

## Verification

npm run build (types and production rendering).
node scripts/verify-research.cjs (data integrity, selectors and endpoint fail-closed checks using mocked provider responses; no model-provider calls).

Open /research at mobile and desktop widths. Check search, medium filter, event-year filter, lenses, artist selection, chart marker selection, connections with/without programmes, empty states, source links, JSON downloads, and unavailable editorial service message.

Browser checks: node scripts/verify-research-browser.cjs. Requires Playwright and Chromium in your test environment. PLAYWRIGHT_PACKAGE can point to an existing package; CHROMIUM_EXECUTABLE can select an installed browser. RESEARCH_URL defaults to http://localhost:3099/research. RESEARCH_SCREENSHOTS selects the output directory, defaulting to the OS temp directory. This browser check expects the AI endpoint to be unconfigured. Dependencies are not added to the website bundle.
