import { buildGalleryTokenIndex, normalizeChain, SHARED_CONTRACTS } from "../seed";
import type {
  CollectorResult,
  DetectedEventInput,
  MonitorChain,
  MonitorEventType,
  MonitorProject,
  MonitorWallet,
} from "../types";

const BASE_URL = "https://api.opensea.io/api/v2";
const EVM_CHAINS: MonitorChain[] = [
  "ethereum",
  "optimism",
  "polygon",
  "shape",
  "base",
];
const SUPERRARE_CONTRACTS = new Set([
  "0x41a322b28d0ff354040e2cbc676f0320d8c8850d",
  "0xb932a70a57673d89f4acffbe830e8ed7f75fb9e0",
]);

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

interface OpenSeaPayment {
  quantity?: string;
  token_address?: string;
  decimals?: number;
  symbol?: string;
}

interface OpenSeaNftRef {
  identifier?: string;
  collection?: string;
  contract?: string;
  token_standard?: string;
  name?: string;
  image_url?: string;
  display_image_url?: string;
  opensea_url?: string;
}

interface OpenSeaAssetEvent {
  event_type?: string;
  order_type?: string;
  order_hash?: string;
  chain?: string;
  event_timestamp?: number;
  transaction?: string;
  maker?: string;
  taker?: string;
  buyer?: string;
  seller?: string;
  payment?: OpenSeaPayment;
  asset?: OpenSeaNftRef;
  nft?: OpenSeaNftRef;
}

async function fetchOpenSeaEvents(
  path: string,
  apiKey: string
): Promise<{ events: OpenSeaAssetEvent[]; status: number }> {
  const url = `${BASE_URL}${path}`;
  for (let attempt = 0; attempt < 2; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const res = await fetch(url, {
        headers: {
          "x-api-key": apiKey,
          accept: "application/json",
        },
        signal: controller.signal,
        cache: "no-store",
      });
      if (res.status === 429 && attempt === 0) {
        await sleep(1500);
        continue;
      }
      if (!res.ok) {
        return { events: [], status: res.status };
      }
      const data = (await res.json()) as { asset_events?: OpenSeaAssetEvent[] };
      return {
        events: Array.isArray(data.asset_events) ? data.asset_events : [],
        status: res.status,
      };
    } catch {
      if (attempt === 0) {
        await sleep(800);
        continue;
      }
      return { events: [], status: 0 };
    } finally {
      clearTimeout(timer);
    }
  }
  return { events: [], status: 0 };
}

function mapEventType(ev: OpenSeaAssetEvent): MonitorEventType | null {
  if (ev.event_type === "sale") return "sale";
  if (ev.event_type === "order") {
    const ot = (ev.order_type || "").toLowerCase();
    if (ot === "listing") return "listing";
    if (
      ot === "item_offer" ||
      ot === "collection_offer" ||
      ot === "trait_offer" ||
      ot.includes("offer")
    ) {
      return "offer";
    }
  }
  if (ev.event_type === "listing") return "listing";
  if (ev.event_type === "offer") return "offer";
  return null;
}

function parsePayment(payment?: OpenSeaPayment): {
  amount: number | null;
  currency: string | null;
} {
  if (!payment?.quantity) return { amount: null, currency: null };
  try {
    const decimals = typeof payment.decimals === "number" ? payment.decimals : 18;
    const raw = BigInt(payment.quantity);
    const divisor = Math.pow(10, decimals);
    const amount = Number(raw) / divisor;
    if (!Number.isFinite(amount)) return { amount: null, currency: null };
    return {
      amount,
      currency: payment.symbol || "ETH",
    };
  } catch {
    return { amount: null, currency: payment.symbol || null };
  }
}

export async function collectOpenSeaEvents(params: {
  wallets: MonitorWallet[];
  projects: MonitorProject[];
  cursorTimestamp: string | null;
}): Promise<CollectorResult> {
  const sourceKey = "opensea";
  const apiKey = process.env.OPENSEA_API_KEY?.trim();
  if (!apiKey) {
    return {
      sourceKey,
      status: "skipped",
      events: [],
      note: "OPENSEA_API_KEY not configured",
    };
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const nowIso = new Date(nowSec * 1000).toISOString();
  // Default baseline lookback: 7 days; incremental: overlap by 5 minutes to avoid boundary misses
  const afterSec = params.cursorTimestamp
    ? Math.max(0, Math.floor(new Date(params.cursorTimestamp).getTime() / 1000) - 300)
    : nowSec - 7 * 24 * 60 * 60;

  const evmWallets = params.wallets
    .filter((w) => w.enabled && w.chain_family === "evm")
    .map((w) => w.address.toLowerCase());
  const walletSet = new Set(evmWallets);

  const tokenIndex = buildGalleryTokenIndex();
  const projectBySlug = new Map<string, MonitorProject>();
  const projectByContract = new Map<string, MonitorProject[]>();
  for (const p of params.projects) {
    if (!p.enabled || p.chain === "tezos") continue;
    if (p.slug) projectBySlug.set(p.slug, p);
    if (p.contract_address) {
      const ck = `${p.chain}:${p.contract_address.toLowerCase()}`;
      const list = projectByContract.get(ck) || [];
      list.push(p);
      projectByContract.set(ck, list);
    }
  }

  const tasks: Array<{
    path: string;
    hintProject?: MonitorProject;
    hintChain?: MonitorChain;
  }> = [];

  // 1. Collection slug events
  for (const p of params.projects) {
    if (!p.enabled || p.chain === "tezos" || !p.slug) continue;
    tasks.push({
      path: `/events/collection/${encodeURIComponent(p.slug)}?event_type=listing&event_type=sale&event_type=offer&after=${afterSec}&limit=50`,
      hintProject: p,
      hintChain: p.chain,
    });
  }

  // 2. Account events for each EVM wallet across EVM chains
  for (const addr of evmWallets) {
    for (const chain of EVM_CHAINS) {
      tasks.push({
        path: `/events/accounts/${addr}?chain=${chain}&event_type=listing&event_type=sale&event_type=offer&after=${afterSec}&limit=50`,
        hintChain: chain,
      });
    }
  }

  // 3. Small shared-contract fallback (excluding SuperRare V1/V2 which superrare.ts covers)
  for (const p of params.projects) {
    if (
      !p.enabled ||
      p.chain === "tezos" ||
      p.slug ||
      !p.contract_address ||
      !Array.isArray(p.token_ids) ||
      p.token_ids.length === 0 ||
      p.token_ids.length > 20 ||
      SUPERRARE_CONTRACTS.has(p.contract_address.toLowerCase())
    ) {
      continue;
    }
    for (const tokenId of p.token_ids) {
      tasks.push({
        path: `/events/chain/${p.chain}/contract/${p.contract_address.toLowerCase()}/nfts/${encodeURIComponent(tokenId)}?after=${afterSec}&limit=25`,
        hintProject: p,
        hintChain: p.chain,
      });
    }
  }

  const eventsByKey = new Map<string, DetectedEventInput>();
  let requestsMade = 0;
  let errors = 0;

  const CONCURRENCY = 4;
  for (let i = 0; i < tasks.length; i += CONCURRENCY) {
    const batch = tasks.slice(i, i + CONCURRENCY);
    const results = await Promise.all(
      batch.map(async (task) => {
        requestsMade++;
        const res = await fetchOpenSeaEvents(task.path, apiKey);
        return { task, res };
      })
    );

    for (const { task, res } of results) {
      if (res.status === 0 || res.status >= 500 || res.status === 429) {
        errors++;
        continue;
      }

      for (const raw of res.events) {
        const eventType = mapEventType(raw);
        if (!eventType) continue;

        const nft = raw.nft || raw.asset;
        const chain = normalizeChain(raw.chain || task.hintChain || "ethereum");
        const contract = nft?.contract ? nft.contract.toLowerCase() : task.hintProject?.contract_address?.toLowerCase() || null;
        const tokenId = nft?.identifier != null ? String(nft.identifier) : null;
        const tsSec = typeof raw.event_timestamp === "number" ? raw.event_timestamp : nowSec;
        const occurredAt = new Date(tsSec * 1000).toISOString();

        const maker = (raw.maker || raw.seller || "").toLowerCase() || null;
        const taker = (raw.taker || raw.buyer || "").toLowerCase() || null;

        let matchedWallet: string | null = null;
        if (maker && walletSet.has(maker)) matchedWallet = maker;
        else if (taker && walletSet.has(taker)) matchedWallet = taker;

        // Match project cleanly (guard shared contracts by token_ids when coming from account stream)
        let matchedProject: MonitorProject | undefined = task.hintProject;
        if (!matchedProject && nft?.collection) {
          matchedProject = projectBySlug.get(nft.collection);
        }
        if (!matchedProject && contract) {
          const candidates = projectByContract.get(`${chain}:${contract}`) || [];
          matchedProject = candidates.find((c) => {
            if (!c.is_shared_contract && !SHARED_CONTRACTS.has(contract)) return true;
            if (!tokenId || !Array.isArray(c.token_ids)) return false;
            return c.token_ids.includes(tokenId);
          });
        }

        const galleryMeta =
          contract && tokenId
            ? tokenIndex.get(`${chain}:${contract}:${tokenId}`)
            : undefined;

        const { amount, currency } = parsePayment(raw.payment);
        const orderOrTx = raw.order_hash || raw.transaction || "evt";
        const eventKey = `opensea:${chain}:${eventType}:${orderOrTx}:${contract || "none"}:${tokenId || "none"}:${tsSec}`;

        const marketplaceUrl =
          nft?.opensea_url ||
          galleryMeta?.openseaUrl ||
          (contract && tokenId
            ? `https://opensea.io/assets/${chain}/${contract}/${tokenId}`
            : null);

        if (!eventsByKey.has(eventKey)) {
          eventsByKey.set(eventKey, {
            event_key: eventKey,
            event_type: eventType,
            marketplace: "OpenSea",
            chain,
            project_id: matchedProject?.id ?? null,
            project_name:
              matchedProject?.name || galleryMeta?.collectionName || nft?.collection || null,
            contract_address: contract,
            token_id: tokenId,
            token_name:
              nft?.name || galleryMeta?.name || (tokenId ? `#${tokenId}` : null),
            image_url:
              nft?.display_image_url ||
              nft?.image_url ||
              galleryMeta?.imageUrl ||
              null,
            price_amount: amount,
            price_currency: currency,
            price_usd: null,
            maker_address: maker,
            taker_address: taker,
            matched_wallet: matchedWallet,
            tx_hash: raw.transaction || null,
            marketplace_url: marketplaceUrl,
            occurred_at: occurredAt,
            raw_payload: {
              event_type: raw.event_type,
              order_type: raw.order_type,
              order_hash: raw.order_hash,
            },
          });
        }
      }
    }

    if (i + CONCURRENCY < tasks.length) {
      await sleep(200);
    }
  }

  const events = Array.from(eventsByKey.values());
  const failedAll = tasks.length > 0 && errors === tasks.length;

  return {
    sourceKey,
    status: failedAll ? "error" : "ok",
    events,
    nextCursorTimestamp: nowIso,
    requestsMade,
    error: errors > 0 ? `${errors} of ${tasks.length} OpenSea requests failed` : undefined,
    note: `Checked ${tasks.length} OpenSea endpoints (${requestsMade} requests)`,
  };
}
