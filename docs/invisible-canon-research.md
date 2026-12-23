# Invisible Canon public research preview

Route: /research. Eleven artist dossiers, including three editorial selections under Worth Revisiting.

## Data and editorial workflow

src/lib/research/data.ts contains sources, relationships, career records, exhibition memberships and institutional contexts. Source-checked means the inspected source supports the stated record, not that the source is independent. Artist-reported claims retain that label. Add sources and specific records together. Do not derive ownership from a roster or continuous productivity from a career span. Keep event date separate from page publication and source-check dates in any expanded schema.

Discovery views explain their criteria in the UI. The Worth Revisiting view lists explicit editorial selections, each with a work to start from, supporting sources, and a relationship disclosure where relevant. They do not claim breakout potential. Market coverage is explicitly absent. The event-year filter is not a historical-information backtest. Shared programmes may overlap an exhibition; they are optional and never labelled collaboration.

Institutional recognition separates specialist context and relationship type. No prestige hierarchy is encoded. Accession records and work-level checklists are priorities for future research. Self-inclusion and unequal coverage are disclosed.

## Optional AI source-reading service

The public dashboard needs no AI credentials. POST /api/research/draft is disabled until ALL three variables are configured in the website's Vercel project:

- RESEARCH_OPENROUTER_API_KEY: server-only provider credential, preferably separate from Tape T, with a provider-side spending limit.
- RESEARCH_MODEL: exact OpenRouter model identifier whose selected provider supports strict JSON-schema outputs. No model is hardcoded; compare models using the same manually reviewed examples before selecting one.
- RESEARCH_ADMIN_TOKEN: a random editor token at least 32 characters long. Generate locally and keep out of source control. Enter it only in the editorial form; it is held in form memory and sent over HTTPS to this endpoint.

Never use NEXT_PUBLIC_ for these values. Never export the website environment to a public file. Secrets are not returned to the browser or logged by this route. No Tape T variables are modified by this implementation.

The endpoint processes pasted source text, not arbitrary fetched URLs. It has a request size limit, 45-second provider timeout, maximum 8 claims, output token limit, exact supporting-passage validation and per-instance limit of 5 authenticated attempts per five minutes. Invalid drafts fail closed. It performs no database mutation or publishing. Public unauthenticated calls cannot spend provider credits when configured correctly.

Per-instance throttling is not a distributed quota: use a dedicated provider spending cap before enabling this on Vercel. Longer-term work should move to a durable job queue with an account-wide budget, audit history and authenticated editor sessions.

The editorial desk shows proposals and supporting passages, lets the editor accept/reject each for a draft, then downloads review JSON. Decisions are in-memory browser session state only until exported; accepting is not public publication or an independent fact check. Add approved records to data.ts through code review for this pilot.

The service does not yet search, crawl, schedule, verify linked-page contents, run Google search, build market histories or predict success. No Google key is required for this stage. Google discovery can later be a separate adapter with source attribution and deduplication.

## Verification

npm run build (types and production rendering).
node scripts/verify-research.cjs (data integrity, selectors and endpoint fail-closed checks using mocked provider responses; no model-provider calls).

Open /research at mobile and desktop widths. Check search, medium filter, event-year filter, lenses, artist selection, chart marker selection, connections with/without programmes, empty states, source links, JSON downloads, and unavailable editorial service message.

Browser checks: node scripts/verify-research-browser.cjs. Requires Playwright and Chromium in your test environment. PLAYWRIGHT_PACKAGE can point to an existing package; CHROMIUM_EXECUTABLE can select an installed browser. RESEARCH_URL defaults to http://localhost:3099/research. RESEARCH_SCREENSHOTS selects the output directory, defaulting to the OS temp directory. This browser check expects the AI endpoint to be unconfigured. Dependencies are not added to the website bundle.
