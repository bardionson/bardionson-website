import type {
  CollectorResult,
  DetectedEventInput,
  MonitorEventType,
  MonitorProject,
  MonitorWallet,
} from "../types";

const OBJKT_GRAPHQL_URL = "https://data.objkt.com/v3/graphql";

const TRACKED_MARKETPLACE_EVENTS = [
  "list_create",
  "list_buy",
  "offer_create",
  "offer_accept",
  "english_auction_create",
  "english_auction_bid",
  "english_auction_settle",
  "dutch_auction_create",
  "dutch_auction_buy",
];

interface ObjktEventRow {
  id: number | string;
  timestamp: string;
  ophash?: string | null;
  marketplace_event_type?: string | null;
  fa_contract?: string | null;
  price_xtz?: number | string | null;
  amount?: number | string | null;
  creator_address?: string | null;
  recipient_address?: string | null;
  token?: {
    token_id?: string | null;
    name?: string | null;
    thumbnail_uri?: string | null;
    display_uri?: string | null;
    artifact_uri?: string | null;
    fa_contract?: string | null;
    creators?: Array<{ creator_address?: string | null }>;
  } | null;
}

function mapObjktEventType(raw?: string | null): MonitorEventType | null {
  switch (raw) {
    case "list_create":
    case "english_auction_create":
    case "dutch_auction_create":
      return "listing";
    case "list_buy":
    case "offer_accept":
    case "english_auction_settle":
    case "dutch_auction_buy":
      return "sale";
    case "offer_create":
      return "offer";
    case "english_auction_bid":
      return "bid";
    default:
      return null;
  }
}

function resolveTezosImageUrl(uri?: string | null): string | null {
  if (!uri) return null;
  if (uri.startsWith("ipfs://")) {
    const cid = uri.slice("ipfs://".length);
    return `https://assets.objkt.media/file/assets-003/${cid}/thumb400`;
  }
  return uri;
}

function parseXtz(mutez?: number | string | null): number | null {
  if (mutez === null || mutez === undefined) return null;
  const num = typeof mutez === "string" ? Number(mutez) : mutez;
  if (!Number.isFinite(num)) return null;
  return num / 1_000_000;
}

const QUERY = `
  query MonitorTezosEvents($since: timestamp!, $types: [String!]!, $orFilter: [event_bool_exp!]!) {
    event(
      where: {
        timestamp: { _gt: $since }
        marketplace_event_type: { _in: $types }
        _or: $orFilter
      }
      order_by: { timestamp: asc }
      limit: 150
    ) {
      id
      timestamp
      ophash
      marketplace_event_type
      fa_contract
      price_xtz
      amount
      creator_address
      recipient_address
      token {
        token_id
        name
        thumbnail_uri
        display_uri
        artifact_uri
        fa_contract
        creators {
          creator_address
        }
      }
    }
  }
`;

export async function collectObjktEvents(params: {
  wallets: MonitorWallet[];
  projects: MonitorProject[];
  cursorTimestamp: string | null;
}): Promise<CollectorResult> {
  const sourceKey = "objkt";

  const tezosWallets = params.wallets
    .filter((w) => w.enabled && w.chain_family === "tezos")
    .map((w) => w.address.trim());
  const tezosProjects = params.projects.filter(
    (p) => p.enabled && p.chain === "tezos" && p.contract_address
  );

  if (tezosWallets.length === 0 && tezosProjects.length === 0) {
    return {
      sourceKey,
      status: "skipped",
      events: [],
      note: "No Tezos wallets or projects configured yet",
    };
  }

  const orFilter: Array<Record<string, unknown>> = [];
  if (tezosWallets.length > 0) {
    orFilter.push({
      token: { creators: { creator_address: { _in: tezosWallets } } },
    });
    orFilter.push({ creator_address: { _in: tezosWallets } });
    orFilter.push({ recipient_address: { _in: tezosWallets } });
  }
  const projectContracts = tezosProjects
    .map((p) => p.contract_address!.trim())
    .filter(Boolean);
  if (projectContracts.length > 0) {
    orFilter.push({ fa_contract: { _in: projectContracts } });
  }

  const nowIso = new Date().toISOString();
  const sinceIso = params.cursorTimestamp
    ? new Date(new Date(params.cursorTimestamp).getTime() - 60_000).toISOString()
    : new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();

  const walletSet = new Set(tezosWallets);
  const projectByContract = new Map<string, MonitorProject>();
  for (const p of tezosProjects) {
    if (p.contract_address) projectByContract.set(p.contract_address.trim(), p);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(OBJKT_GRAPHQL_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        query: QUERY,
        variables: {
          since: sinceIso,
          types: TRACKED_MARKETPLACE_EVENTS,
          orFilter,
        },
      }),
      signal: controller.signal,
      cache: "no-store",
    });

    if (!res.ok) {
      return {
        sourceKey,
        status: "error",
        events: [],
        error: `Objkt GraphQL HTTP ${res.status}`,
      };
    }

    const json = (await res.json()) as {
      data?: { event?: ObjktEventRow[] };
      errors?: Array<{ message?: string }>;
    };

    if (json.errors?.length) {
      return {
        sourceKey,
        status: "error",
        events: [],
        error: json.errors.map((e) => e.message).join("; "),
      };
    }

    const rows = json.data?.event || [];
    const events: DetectedEventInput[] = [];
    let latestTs = sinceIso;

    for (const row of rows) {
      const eventType = mapObjktEventType(row.marketplace_event_type);
      if (!eventType) continue;

      if (row.timestamp && row.timestamp > latestTs) {
        latestTs = row.timestamp;
      }

      const contract = row.fa_contract || row.token?.fa_contract || null;
      const tokenId = row.token?.token_id ? String(row.token.token_id) : null;
      const matchedProject = contract ? projectByContract.get(contract) : undefined;

      // Guard shared contract by token_ids if specified
      if (
        matchedProject?.is_shared_contract &&
        Array.isArray(matchedProject.token_ids) &&
        tokenId &&
        !matchedProject.token_ids.includes(tokenId)
      ) {
        continue;
      }

      const maker = row.creator_address || null;
      const taker = row.recipient_address || null;
      const creatorAddrs =
        row.token?.creators?.map((c) => c.creator_address).filter(Boolean) || [];

      let matchedWallet: string | null = null;
      if (maker && walletSet.has(maker)) matchedWallet = maker;
      else if (taker && walletSet.has(taker)) matchedWallet = taker;
      else {
        const hit = creatorAddrs.find((a) => a && walletSet.has(a));
        if (hit) matchedWallet = hit;
      }

      const isFxhash =
        matchedProject?.name?.toLowerCase().includes("fxhash") || false;
      const marketplace = isFxhash ? "fxhash" : "Objkt";

      events.push({
        event_key: `objkt:${row.id}`,
        event_type: eventType,
        marketplace,
        chain: "tezos",
        project_id: matchedProject?.id ?? null,
        project_name: matchedProject?.name || marketplace,
        contract_address: contract,
        token_id: tokenId,
        token_name: row.token?.name || (tokenId ? `#${tokenId}` : null),
        image_url: resolveTezosImageUrl(
          row.token?.thumbnail_uri || row.token?.display_uri
        ),
        price_amount: parseXtz(row.price_xtz),
        price_currency: "XTZ",
        price_usd: null,
        maker_address: maker,
        taker_address: taker,
        matched_wallet: matchedWallet,
        tx_hash: row.ophash || null,
        marketplace_url:
          contract && tokenId
            ? `https://objkt.com/tokens/${contract}/${tokenId}`
            : null,
        occurred_at: row.timestamp || nowIso,
        raw_payload: {
          marketplace_event_type: row.marketplace_event_type,
        },
      });
    }

    return {
      sourceKey,
      status: "ok",
      events,
      nextCursorTimestamp: rows.length > 0 ? latestTs : nowIso,
      requestsMade: 1,
      note: `Fetched ${rows.length} Tezos events from Objkt`,
    };
  } catch (err) {
    return {
      sourceKey,
      status: "error",
      events: [],
      error: err instanceof Error ? err.message : String(err),
    };
  } finally {
    clearTimeout(timer);
  }
}
