# Invisible Canon public research preview

Route: /research. Artist dossiers and editorial selections under Worth Revisiting.

## Data and editorial workflow

src/lib/research/data.ts contains sources, relationships, career records, exhibition memberships and institutional contexts. Source-checked means the inspected source supports the stated record, not that the source is independent. Artist-reported claims retain that label. Add sources and specific records together. Do not derive ownership from a roster or continuous productivity from a career span. Keep event date separate from page publication and source-check dates in any expanded schema.

Discovery views explain their criteria in the UI. The Worth Revisiting view lists explicit editorial selections, each with a work to start from, supporting sources, and a relationship disclosure where relevant. They do not claim breakout potential. Market coverage is explicitly absent. The event-year filter is not a historical-information backtest. Shared programmes may overlap an exhibition; they are optional and never labelled collaboration.

Institutional recognition separates specialist context and relationship type. No prestige hierarchy is encoded. Accession records and work-level checklists are priorities for future research. Self-inclusion and unequal coverage are disclosed.

## Optional AI source-reading service

The public dashboard needs no AI credentials. Configure the editorial service in Vercel Production and redeploy.

| Variable | Direct OpenAI setting |
| --- | --- |
| `RESEARCH_PROVIDER` | `openai` |
| `RESEARCH_OPENAI_API_KEY` | A server-side key from the OpenAI API project in the organization that holds the credits |
| `RESEARCH_MODEL` | A direct OpenAI model ID that supports strict structured outputs, such as `gpt-6-sol` |
| `RESEARCH_ADMIN_TOKEN` | A random secret of at least 32 characters. Enter it only in the editorial form. |

For OpenRouter, use `RESEARCH_PROVIDER=openrouter`, `RESEARCH_OPENROUTER_API_KEY`, and an OpenRouter model ID. An unset provider preserves the previous OpenRouter configuration. Calls use the configured provider only.

Never use NEXT_PUBLIC_ for these values. Never export the website environment to a public file. Secrets are not returned to the browser or logged by this route. No Tape T variables are modified by this implementation.

The endpoint processes pasted source text, not arbitrary fetched URLs. It has a request size limit, 45-second provider timeout, maximum 8 claims, output token limit, exact supporting-passage validation and per-instance limit of 5 authenticated attempts per five minutes. Invalid drafts fail closed. It performs no database mutation or publishing. Public unauthenticated calls cannot spend provider credits when configured correctly.

Per-instance throttling is not a distributed quota: use a dedicated provider spending cap before enabling this on Vercel. Longer-term work should move to a durable job queue with an account-wide budget, audit history and authenticated editor sessions.

The editorial desk shows proposals and supporting passages, lets the editor accept/reject each for a draft, then downloads review JSON. Decisions are in-memory browser session state only until exported; accepting is not public publication or an independent fact check. Add approved records to data.ts through code review for this pilot.

The service does not yet search, crawl, schedule, verify linked-page contents, run Google search, build market histories or predict success. No Google key is required for this stage. Google discovery can later be a separate adapter with source attribution and deduplication.

[Martin Lukas Ostachowski’s History of Crypto Art and NFTs](https://mlo.art/research/history-of-crypto-art/) is a seed source for discovering artists with documented early visibility. Follow the linked primary sources and check later activity before drawing conclusions about an artist’s visibility today.

## Verification

npm run build (types and production rendering).
node scripts/verify-research.cjs (data integrity, selectors and endpoint fail-closed checks using mocked provider responses; no model-provider calls).

Open /research at mobile and desktop widths. Check search, medium filter, event-year filter, lenses, artist selection, chart marker selection, connections with/without programmes, empty states, source links, JSON downloads, and unavailable editorial service message.

Browser checks: node scripts/verify-research-browser.cjs. Requires Playwright and Chromium in your test environment. PLAYWRIGHT_PACKAGE can point to an existing package; CHROMIUM_EXECUTABLE can select an installed browser. RESEARCH_URL defaults to http://localhost:3099/research. RESEARCH_SCREENSHOTS selects the output directory, defaulting to the OS temp directory. This browser check expects the AI endpoint to be unconfigured. Dependencies are not added to the website bundle.
