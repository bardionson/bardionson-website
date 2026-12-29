export type ChainFamily = "evm" | "tezos";

export type MonitorChain =
  | "ethereum"
  | "optimism"
  | "polygon"
  | "shape"
  | "base"
  | "tezos";

export type MonitorEventType = "listing" | "sale" | "offer" | "bid";

export type MonitorMarketplace =
  | "OpenSea"
  | "SuperRare"
  | "Objkt"
  | "fxhash"
  | string;

export interface MonitorWallet {
  id: number;
  address: string;
  chain_family: ChainFamily;
  label: string;
  enabled: boolean;
  created_at: string;
}

export interface MonitorProject {
  id: number;
  project_key: string;
  name: string;
  slug: string | null;
  chain: MonitorChain;
  contract_address: string | null;
  token_ids: string[] | null;
  is_shared_contract: boolean;
  source: string;
  enabled: boolean;
  created_at: string;
}

export interface MonitorEvent {
  id: number;
  event_key: string;
  event_type: MonitorEventType;
  marketplace: string;
  chain: MonitorChain;
  project_id: number | null;
  project_name: string | null;
  contract_address: string | null;
  token_id: string | null;
  token_name: string | null;
  image_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_usd: number | null;
  maker_address: string | null;
  taker_address: string | null;
  matched_wallet: string | null;
  tx_hash: string | null;
  marketplace_url: string | null;
  occurred_at: string;
  detected_at: string;
  emailed_at: string | null;
  raw_payload?: Record<string, unknown> | null;
}

export interface MonitorSyncState {
  source_key: string;
  cursor_timestamp: string | null;
  cursor_block: string | null;
  last_run_at: string | null;
  last_status: string;
  last_error: string | null;
  events_found: number;
}

export interface MonitorRun {
  id: number;
  started_at: string;
  finished_at: string | null;
  trigger: string;
  status: string;
  events_inserted: number;
  email_sent: boolean;
  summary: Record<string, unknown> | null;
  error_message: string | null;
}

export interface DetectedEventInput {
  event_key: string;
  event_type: MonitorEventType;
  marketplace: string;
  chain: MonitorChain;
  project_id?: number | null;
  project_name?: string | null;
  contract_address?: string | null;
  token_id?: string | null;
  token_name?: string | null;
  image_url?: string | null;
  price_amount?: number | null;
  price_currency?: string | null;
  price_usd?: number | null;
  maker_address?: string | null;
  taker_address?: string | null;
  matched_wallet?: string | null;
  tx_hash?: string | null;
  marketplace_url?: string | null;
  occurred_at: string;
  raw_payload?: Record<string, unknown> | null;
}

export interface CollectorResult {
  sourceKey: string;
  status: "ok" | "skipped" | "error";
  events: DetectedEventInput[];
  nextCursorTimestamp?: string | null;
  nextCursorBlock?: bigint | null;
  error?: string;
  note?: string;
  requestsMade?: number;
}

export interface MonitorConfigStatus {
  database: boolean;
  adminPassword: boolean;
  cronSecret: boolean;
  opensea: boolean;
  alchemy: boolean;
  resend: boolean;
  alertEmail: string;
}

export interface GalleryTokenMeta {
  name: string;
  imageUrl?: string;
  collectionName?: string;
  openseaUrl?: string;
}

export interface SeedWalletInput {
  address: string;
  chain_family: ChainFamily;
  label: string;
}

export interface SeedProjectInput {
  project_key: string;
  name: string;
  slug: string | null;
  chain: MonitorChain;
  contract_address: string | null;
  token_ids: string[] | null;
  is_shared_contract: boolean;
  source: string;
}
