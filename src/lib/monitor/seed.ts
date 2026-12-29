import fs from "fs";
import path from "path";
import { WALLET_ADDRESSES } from "@/config/wallets";
import collectionsConfig from "@/config/collections.json";
import { ensureMonitorSchema, getSql } from "./db";
import type {
  GalleryTokenMeta,
  MonitorChain,
  SeedProjectInput,
  SeedWalletInput,
} from "./types";

export const SHARED_CONTRACTS = new Set<string>([
  "0xa7d8d9ef8d8ce8992df33d8b8cf4aebabd5bd270", // Art Blocks
  "0x495f947276749ce646f68ac8c248420045cb7b5e", // OpenSea Shared Storefront
  "0x41a322b28d0ff354040e2cbc676f0320d8c8850d", // SuperRare V1
  "0xb932a70a57673d89f4acffbe830e8ed7f75fb9e0", // SuperRare V2
  "0xb6dae651468e9593e4581705a09c10a76ac1e0c8", // Async Art
  "0xfbeef911dc5821886e1dda71586d90ed28174b7d", // KnownOrigin
  "0x2a46f2ffd99e19a89476e2f62270e0a35bbf0756", // MakersPlace
]);

const SYNTHETIC_SLUGS = new Set<string>([
  "superrare",
  "async-art",
  "knownorigin",
  "makersplace",
]);

const KNOWN_SHARED_LABELS: Record<string, string> = {
  "0xa7d8d9ef8d8ce8992df33d8b8cf4aebabd5bd270": "Art Blocks",
  "0x495f947276749ce646f68ac8c248420045cb7b5e": "OpenSea Shared Storefront",
  "0x41a322b28d0ff354040e2cbc676f0320d8c8850d": "SuperRare V1",
  "0xb932a70a57673d89f4acffbe830e8ed7f75fb9e0": "SuperRare V2",
  "0xb6dae651468e9593e4581705a09c10a76ac1e0c8": "Async Art",
  "0xfbeef911dc5821886e1dda71586d90ed28174b7d": "KnownOrigin",
  "0x2a46f2ffd99e19a89476e2f62270e0a35bbf0756": "MakersPlace",
};

interface RawNftItem {
  identifier?: string;
  collection?: string;
  contract?: string;
  name?: string;
  image_url?: string;
  display_image_url?: string;
  opensea_url?: string;
}

interface RawCollectionGroup {
  name?: string;
  slug?: string;
  nfts?: RawNftItem[];
}

interface RawPrimaryWork {
  market?: string;
  series?: string;
  title?: string;
  chain?: string;
  location?: string;
  image?: string;
  previewImage?: string;
}

const configMap = collectionsConfig as Record<
  string,
  { displayName?: string; priority?: number } | undefined
>;

export function normalizeChain(raw?: string | null): MonitorChain {
  const value = (raw || "").trim().toLowerCase();
  if (value === "eth" || value === "ethereum" || value === "mainnet") {
    return "ethereum";
  }
  if (value === "optimism" || value === "optimisim" || value === "op") {
    return "optimism";
  }
  if (value === "polygon" || value === "matic") {
    return "polygon";
  }
  if (value === "shape") {
    return "shape";
  }
  if (value === "base") {
    return "base";
  }
  if (value === "tezos" || value === "xtz") {
    return "tezos";
  }
  return "ethereum";
}

function chainFromOpenSeaUrl(url?: string): MonitorChain {
  if (!url) return "ethereum";
  const match = url.match(/opensea\.io\/assets\/([^/]+)\//i);
  return normalizeChain(match?.[1]);
}

function isEvmAddress(addr?: string | null): addr is string {
  return Boolean(addr && /^0x[a-fA-F0-9]{40}$/.test(addr.trim()));
}

function safeReadJson<T>(relativePath: string, fallback: T): T {
  try {
    const filePath = path.join(process.cwd(), relativePath);
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, "utf-8")) as T;
  } catch {
    return fallback;
  }
}

function parsePrimaryWorkLocation(location?: string): {
  chain: MonitorChain;
  contract: string;
  tokenId: string;
} | null {
  if (!location) return null;

  const rasterMatch = location.match(
    /raster\.art\/token\/([^/]+)\/(0x[a-fA-F0-9]{40})\/([^/?#]+)/i
  );
  if (rasterMatch) {
    return {
      chain: normalizeChain(rasterMatch[1]),
      contract: rasterMatch[2].toLowerCase(),
      tokenId: rasterMatch[3],
    };
  }

  const srMatch = location.match(
    /superrare\.com\/artwork\/([^/]+)\/(0x[a-fA-F0-9]{40})\/([^/?#]+)/i
  );
  if (srMatch) {
    return {
      chain: normalizeChain(srMatch[1]),
      contract: srMatch[2].toLowerCase(),
      tokenId: srMatch[3],
    };
  }

  return null;
}

function sortUniqueTokenIds(ids: Iterable<string>): string[] {
  const unique = Array.from(new Set(Array.from(ids).map((v) => String(v).trim()).filter(Boolean)));
  return unique.sort((a, b) => {
    if (/^\d+$/.test(a) && /^\d+$/.test(b)) {
      const ba = BigInt(a);
      const bb = BigInt(b);
      return ba < bb ? -1 : ba > bb ? 1 : 0;
    }
    return a.localeCompare(b);
  });
}

let cachedSeedData: {
  wallets: SeedWalletInput[];
  projects: SeedProjectInput[];
  tokenIndex: Map<string, GalleryTokenMeta>;
} | null = null;

function computeGallerySeed() {
  const wallets: SeedWalletInput[] = WALLET_ADDRESSES.map((addr, idx) => ({
    address: addr.trim().toLowerCase(),
    chain_family: "evm" as const,
    label: idx === 0 ? "Bard Primary Wallet" : `Bard Wallet ${idx + 1}`,
  }));

  const tokenIndex = new Map<string, GalleryTokenMeta>();
  const projectMap = new Map<
    string,
    {
      project_key: string;
      name: string;
      slug: string | null;
      chain: MonitorChain;
      contract_address: string | null;
      token_ids: Set<string>;
      is_shared_contract: boolean;
      source: string;
    }
  >();

  // Helper index to know if a (chain, contract) is already tracked
  const contractToKeys = new Map<string, string[]>();

  const registerProject = (entry: {
    project_key: string;
    name: string;
    slug: string | null;
    chain: MonitorChain;
    contract_address: string | null;
    token_ids: Iterable<string>;
    is_shared_contract: boolean;
    source: string;
  }) => {
    const existing = projectMap.get(entry.project_key);
    if (existing) {
      if (!existing.slug && entry.slug) existing.slug = entry.slug;
      for (const id of Array.from(entry.token_ids)) existing.token_ids.add(String(id));
      if (entry.is_shared_contract) existing.is_shared_contract = true;
      return;
    }
    const tokenSet = new Set<string>();
    for (const id of Array.from(entry.token_ids)) tokenSet.add(String(id));
    projectMap.set(entry.project_key, {
      ...entry,
      token_ids: tokenSet,
    });
    if (entry.contract_address) {
      const ck = `${entry.chain}:${entry.contract_address}`;
      const list = contractToKeys.get(ck) || [];
      if (!list.includes(entry.project_key)) {
        list.push(entry.project_key);
        contractToKeys.set(ck, list);
      }
    }
  };

  // 1. Secondary gallery (nfts.json)
  const nftsData = safeReadJson<Record<string, RawCollectionGroup>>(
    "src/data/nfts.json",
    {}
  );

  for (const [slugKey, group] of Object.entries(nftsData)) {
    const items = Array.isArray(group?.nfts) ? group.nfts : [];
    if (items.length === 0) continue;

    const displayName =
      configMap[slugKey]?.displayName || group?.name || slugKey;
    const isSynthetic = SYNTHETIC_SLUGS.has(slugKey.toLowerCase());

    // Group items inside this collection by (chain, contract)
    const byContract = new Map<
      string,
      { chain: MonitorChain; contract: string; tokenIds: Set<string> }
    >();

    for (const item of items) {
      const contract = isEvmAddress(item.contract)
        ? item.contract.toLowerCase()
        : null;
      const chain = chainFromOpenSeaUrl(item.opensea_url);
      const tokenId = item.identifier != null ? String(item.identifier).trim() : "";

      if (contract && tokenId) {
        tokenIndex.set(`${chain}:${contract}:${tokenId}`, {
          name: item.name || `#${tokenId}`,
          imageUrl: item.display_image_url || item.image_url || undefined,
          collectionName: displayName,
          openseaUrl: item.opensea_url || undefined,
        });

        const ck = `${chain}:${contract}`;
        let bucket = byContract.get(ck);
        if (!bucket) {
          bucket = { chain, contract, tokenIds: new Set<string>() };
          byContract.set(ck, bucket);
        }
        bucket.tokenIds.add(tokenId);
      }
    }

    const contractEntries = Array.from(byContract.values());
    if (contractEntries.length === 0) continue;

    if (isSynthetic) {
      // Split synthetic multi-contract groups (e.g. superrare, async-art) by contract
      // and do NOT set an OpenSea collection slug (since /events/collection/superrare would match everyone!)
      for (const bucket of contractEntries) {
        const isShared = SHARED_CONTRACTS.has(bucket.contract);
        const label =
          KNOWN_SHARED_LABELS[bucket.contract] ||
          `${displayName} (${bucket.contract.slice(0, 8)})`;
        registerProject({
          project_key: `contract:${bucket.chain}:${bucket.contract}`,
          name: label,
          slug: null,
          chain: bucket.chain,
          contract_address: bucket.contract,
          token_ids: bucket.tokenIds,
          is_shared_contract: isShared,
          source: "secondary-gallery",
        });
      }
    } else if (contractEntries.length === 1) {
      const bucket = contractEntries[0];
      const isShared = SHARED_CONTRACTS.has(bucket.contract);
      registerProject({
        project_key: `collection:${slugKey}`,
        name: displayName,
        slug: slugKey,
        chain: bucket.chain,
        contract_address: bucket.contract,
        token_ids: bucket.tokenIds,
        is_shared_contract: isShared,
        source: "secondary-gallery",
      });
    } else {
      // Multi-contract collection with a real OpenSea slug: assign slug to largest contract
      contractEntries.sort((a, b) => b.tokenIds.size - a.tokenIds.size);
      contractEntries.forEach((bucket, index) => {
        const isShared = SHARED_CONTRACTS.has(bucket.contract);
        registerProject({
          project_key:
            index === 0
              ? `collection:${slugKey}`
              : `collection:${slugKey}:${bucket.chain}:${bucket.contract.slice(0, 8)}`,
          name:
            index === 0
              ? displayName
              : `${displayName} (${bucket.contract.slice(0, 8)})`,
          slug: index === 0 ? slugKey : null,
          chain: bucket.chain,
          contract_address: bucket.contract,
          token_ids: bucket.tokenIds,
          is_shared_contract: isShared,
          source: "secondary-gallery",
        });
      });
    }
  }

  // 2. Primary works (primary-works.json) — merge any missing contracts/tokens
  const primaryWorks = safeReadJson<RawPrimaryWork[]>(
    "src/data/primary-works.json",
    []
  );

  for (const work of primaryWorks) {
    const parsed = parsePrimaryWorkLocation(work.location);
    if (!parsed) continue;

    const { chain, contract, tokenId } = parsed;
    const tokenKey = `${chain}:${contract}:${tokenId}`;
    if (!tokenIndex.has(tokenKey)) {
      tokenIndex.set(tokenKey, {
        name: work.title || `#${tokenId}`,
        imageUrl: work.previewImage || work.image || undefined,
        collectionName: work.series || work.market || undefined,
        openseaUrl: undefined,
      });
    }

    const ck = `${chain}:${contract}`;
    const existingKeys = contractToKeys.get(ck);
    if (existingKeys && existingKeys.length > 0) {
      // Merge tokenId into the first matching project for this contract
      const target = projectMap.get(existingKeys[0]);
      if (target) target.token_ids.add(tokenId);
      continue;
    }

    const isShared = SHARED_CONTRACTS.has(contract);
    const label =
      KNOWN_SHARED_LABELS[contract] ||
      work.series ||
      (work.market ? `${work.market} (${contract.slice(0, 8)})` : `Contract ${contract.slice(0, 8)}`);

    registerProject({
      project_key: `contract:${chain}:${contract}`,
      name: label,
      slug: null,
      chain,
      contract_address: contract,
      token_ids: [tokenId],
      is_shared_contract: isShared,
      source: "primary-gallery",
    });
  }

  const projects: SeedProjectInput[] = Array.from(projectMap.values())
    .map((p) => ({
      project_key: p.project_key,
      name: p.name,
      slug: p.slug,
      chain: p.chain,
      contract_address: p.contract_address,
      token_ids:
        p.token_ids.size > 0 ? sortUniqueTokenIds(p.token_ids) : null,
      is_shared_contract: p.is_shared_contract,
      source: p.source,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return { wallets, projects, tokenIndex };
}

export function extractGallerySeedData(): {
  wallets: SeedWalletInput[];
  projects: SeedProjectInput[];
} {
  if (!cachedSeedData) {
    cachedSeedData = computeGallerySeed();
  }
  return {
    wallets: cachedSeedData.wallets,
    projects: cachedSeedData.projects,
  };
}

export function buildGalleryTokenIndex(): Map<string, GalleryTokenMeta> {
  if (!cachedSeedData) {
    cachedSeedData = computeGallerySeed();
  }
  return cachedSeedData.tokenIndex;
}

export async function seedMonitorFromGallery(): Promise<{
  walletsAdded: number;
  walletsTotal: number;
  projectsUpserted: number;
  tokensTracked: number;
}> {
  await ensureMonitorSchema();
  const sql = getSql();
  const { wallets, projects } = extractGallerySeedData();

  let walletsAdded = 0;
  for (const w of wallets) {
    const inserted = await sql`
      INSERT INTO monitor_wallets (address, chain_family, label, enabled)
      VALUES (${w.address}, ${w.chain_family}, ${w.label}, TRUE)
      ON CONFLICT (address, chain_family) DO NOTHING
      RETURNING id
    `;
    if (inserted.length > 0) walletsAdded++;
  }

  let projectsUpserted = 0;
  let tokensTracked = 0;
  for (const p of projects) {
    const tokenIdsJson = p.token_ids ? JSON.stringify(p.token_ids) : null;
    if (p.token_ids) tokensTracked += p.token_ids.length;

    await sql`
      INSERT INTO monitor_projects (
        project_key,
        name,
        slug,
        chain,
        contract_address,
        token_ids,
        is_shared_contract,
        source,
        enabled
      )
      VALUES (
        ${p.project_key},
        ${p.name},
        ${p.slug},
        ${p.chain},
        ${p.contract_address},
        ${tokenIdsJson}::jsonb,
        ${p.is_shared_contract},
        ${p.source},
        TRUE
      )
      ON CONFLICT (project_key) DO UPDATE SET
        name = EXCLUDED.name,
        slug = COALESCE(monitor_projects.slug, EXCLUDED.slug),
        chain = EXCLUDED.chain,
        contract_address = COALESCE(monitor_projects.contract_address, EXCLUDED.contract_address),
        token_ids = CASE
          WHEN EXCLUDED.token_ids IS NOT NULL THEN EXCLUDED.token_ids
          ELSE monitor_projects.token_ids
        END,
        is_shared_contract = (monitor_projects.is_shared_contract OR EXCLUDED.is_shared_contract)
    `;
    projectsUpserted++;
  }

  return {
    walletsAdded,
    walletsTotal: wallets.length,
    projectsUpserted,
    tokensTracked,
  };
}
