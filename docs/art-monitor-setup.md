# Art & Wallet Monitor Setup (`bardionson.art/monitor`)

This feature monitors Bård Ionson's wallets and art collections across Ethereum, Optimism, Polygon, Shape, Base, and Tezos (Objkt / fxhash), stores activity in **Neon Postgres**, and sends batched **Resend** email alerts when artworks are listed, sold, offered on, or bid on.

## 1. Environment Variables

Set these in **Vercel Project Settings → Environment Variables** (and in `.env.local` for local testing):

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | **Yes** | Neon Postgres connection string (`postgresql://...`). (`MONITOR_DATABASE_URL` is also checked first if you want a separate variable name.) |
| `MONITOR_ADMIN_PASSWORD` | **Yes** | Password used to unlock `/monitor` and call admin API routes. |
| `CRON_SECRET` | **Yes** | Secret bearer token that authorizes `/api/monitor/cron`. Vercel automatically sends `Authorization: Bearer $CRON_SECRET` to cron routes. |
| `OPENSEA_API_KEY` | Recommended | OpenSea v2 API key for listings, sales, and offers across EVM chains and collection slugs. |
| `ALCHEMY_API_KEY` | Recommended | Alchemy Ethereum Mainnet key (or set `ETH_RPC_URL` directly) for on-chain SuperRare Bazaar & Auction event scanning. |
| `RESEND_API_KEY` | Recommended | Resend API key for digest and test emails (already used by `/api/inquire`). |
| `RESEND_FROM_EMAIL` | Optional | Verified sender address, e.g. `Art Monitor <monitor@bardionson.art>`. Defaults to `onboarding@resend.dev`. |
| `MONITOR_ALERT_EMAIL` | Optional | Comma-separated recipient email(s). Defaults to `INQUIRY_TO_EMAIL` or `bardionson@gmail.com`. |

Tezos monitoring uses Objkt's public v3 GraphQL API (`https://data.objkt.com/v3/graphql`) and requires **no API key**.

## 2. Automatic Database Setup & Gallery Seeding

No manual SQL migrations are needed:
- On first dashboard load or first sync, the app automatically creates:
  - `monitor_wallets`
  - `monitor_projects`
  - `monitor_events`
  - `monitor_sync_state`
  - `monitor_runs`
- If both `monitor_wallets` and `monitor_projects` are empty, the first sync automatically imports:
  - EVM wallets from `src/config/wallets.ts`
  - Secondary gallery collections and token IDs from `src/data/nfts.json` + `src/config/collections.json`
  - Additional contract/token references parsed from `src/data/primary-works.json`
- Shared contracts (Art Blocks, SuperRare V1/V2, Async Art, OpenSea Shared Storefront, KnownOrigin, MakersPlace) are automatically scoped by `token_ids` so other artists' works never trigger false alerts.
- The **first baseline sync** for each source marks backfilled historical events as already seen (`emailed_at = NOW()`) so you won't be spammed by old activity. Only new events detected on subsequent runs trigger emails.

## 3. Adding Tezos Wallets or New Projects

1. Open `https://bardionson.art/monitor` and sign in with `MONITOR_ADMIN_PASSWORD`.
2. In the **Wallets** tab, paste any Tezos address (`tz1...`, `tz2...`, `KT1...`) or additional EVM wallet (`0x...`).
3. In the **Projects & Contracts** tab, add any new OpenSea slug or contract (mark **Shared contract** and list token IDs if it shares a contract with other artists).
4. Use **Sync Gallery Catalog** after updating `src/data/nfts.json` or `src/data/primary-works.json`.
5. Use **Test Email** to confirm Resend delivery before waiting for a live sale.

## 4. Scheduled Polling (`vercel.json`)

`vercel.json` configures Vercel Cron to hit `/api/monitor/cron` every **20 minutes**:

```json
{
  "crons": [
    {
      "path": "/api/monitor/cron",
      "schedule": "*/20 * * * *"
    }
  ]
}
```

### Vercel Hobby Plan Note
Vercel's **Pro** plan supports `*/20 * * * *`. If this project is on the **Hobby** plan (which only permits once-per-day Vercel crons), change `schedule` in `vercel.json` to `"0 9 * * *"` (or remove `crons`) and call `https://bardionson.art/api/monitor/cron` every 15–20 minutes from an external scheduler like **cron-job.org** or a **GitHub Actions** schedule with header:

```text
Authorization: Bearer <YOUR_CRON_SECRET>
```
