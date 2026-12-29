import { createPublicClient, formatUnits, http, parseAbiItem } from "viem";
import { mainnet } from "viem/chains";
import { buildGalleryTokenIndex, SHARED_CONTRACTS } from "../seed";
import type {
  CollectorResult,
  DetectedEventInput,
  MonitorEventType,
  MonitorProject,
  MonitorWallet,
} from "../types";

const SUPERRARE_BAZAAR =
  "0x6D7c44773C52D396F43c2D511B81aa168E9a7a42" as const;
const SUPERRARE_AUCTION =
  "0x2947F98C42597966a0ec25e92843c09ac17Fbaa7" as const;

const KNOWN_CURRENCIES: Record<string, { symbol: string; decimals: number }> = {
  "0x0000000000000000000000000000000000000000": { symbol: "ETH", decimals: 18 },
  "0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2": { symbol: "WETH", decimals: 18 },
  "0xba5bde662c17e2adff1075610382b9b691296350": { symbol: "RARE", decimals: 18 },
  "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48": { symbol: "USDC", decimals: 6 },
};

const BAZAAR_EVENTS = [
  parseAbiItem(
    "event SetSalePrice(address indexed _originContract, address indexed _currencyAddress, address indexed _target, uint256 _amount, uint256 _tokenId, address[] _splitAddresses, uint8[] _splitRatios)"
  ),
  parseAbiItem(
    "event Sold(address indexed _originContract, address indexed _buyer, address indexed _seller, address _currencyAddress, uint256 _amount, uint256 _tokenId)"
  ),
  parseAbiItem(
    "event AcceptOffer(address indexed _originContract, address indexed _bidder, address indexed _seller, address _currencyAddress, uint256 _amount, uint256 _tokenId)"
  ),
  parseAbiItem(
    "event OfferPlaced(address indexed _originContract, address indexed _bidder, address indexed _currencyAddress, uint256 _amount, uint256 _tokenId, bool _convertible)"
  ),
];

const AUCTION_EVENTS = [
  parseAbiItem(
    "event NewColdieAuction(address indexed _contractAddress, uint256 indexed _tokenId, address indexed _auctionCreator, address _currencyAddress, uint256 _startingTime, uint256 _minimumBid, uint256 _lengthOfAuction)"
  ),
  parseAbiItem(
    "event NewScheduledAuction(address indexed _contractAddress, uint256 indexed _tokenId, address indexed _auctionCreator, address _currencyAddress, uint256 _startingTime, uint256 _minimumBid, uint256 _lengthOfAuction)"
  ),
  parseAbiItem(
    "event AuctionBid(address indexed _contractAddress, address indexed _bidder, uint256 indexed _tokenId, address _currencyAddress, uint256 _amount, bool _startedAuction, uint256 _newAuctionLength, address _previousBidder)"
  ),
  parseAbiItem(
    "event AuctionSettled(address indexed _contractAddress, address indexed _bidder, address _seller, uint256 indexed _tokenId, address _currencyAddress, uint256 _amount)"
  ),
];

const BASELINE_LOOKBACK_BLOCKS = BigInt(7200); // ~24h on Ethereum mainnet
const MAX_SCAN_BLOCKS = BigInt(20000);
const CHUNK_SIZE = BigInt(2000);

function getRpcUrl(): string | null {
  const explicit = process.env.ETH_RPC_URL?.trim();
  if (explicit) return explicit;
  const alchemyKey = process.env.ALCHEMY_API_KEY?.trim();
  if (alchemyKey) {
    return `https://eth-mainnet.g.alchemy.com/v2/${alchemyKey}`;
  }
  return null;
}

function resolveCurrency(addr?: string): { symbol: string; decimals: number } {
  const key = (addr || "0x0000000000000000000000000000000000000000").toLowerCase();
  return KNOWN_CURRENCIES[key] || { symbol: "ERC20", decimals: 18 };
}

function parseAmount(raw: bigint | undefined, currencyAddr?: string): {
  amount: number | null;
  currency: string;
} {
  const { symbol, decimals } = resolveCurrency(currencyAddr);
  if (raw === undefined) return { amount: null, currency: symbol };
  const val = Number(formatUnits(raw, decimals));
  return {
    amount: Number.isFinite(val) ? val : null,
    currency: symbol,
  };
}

export async function collectSuperRareEvents(params: {
  wallets: MonitorWallet[];
  projects: MonitorProject[];
  cursorBlock: string | null;
}): Promise<CollectorResult> {
  const sourceKey = "superrare";
  const rpcUrl = getRpcUrl();
  if (!rpcUrl) {
    return {
      sourceKey,
      status: "skipped",
      events: [],
      note: "ALCHEMY_API_KEY or ETH_RPC_URL not configured",
    };
  }

  const walletSet = new Set(
    params.wallets
      .filter((w) => w.enabled && w.chain_family === "evm")
      .map((w) => w.address.toLowerCase())
  );

  // Index Ethereum projects by contract address
  const ethProjectsByContract = new Map<string, MonitorProject[]>();
  for (const p of params.projects) {
    if (!p.enabled || p.chain !== "ethereum" || !p.contract_address) continue;
    const c = p.contract_address.toLowerCase();
    const list = ethProjectsByContract.get(c) || [];
    list.push(p);
    ethProjectsByContract.set(c, list);
  }

  const matchProject = (
    contractLower: string,
    tokenId: string
  ): MonitorProject | null => {
    const candidates = ethProjectsByContract.get(contractLower);
    if (!candidates) return null;
    for (const c of candidates) {
      if (!c.is_shared_contract && !SHARED_CONTRACTS.has(contractLower)) {
        return c;
      }
      if (Array.isArray(c.token_ids) && c.token_ids.includes(tokenId)) {
        return c;
      }
    }
    return null;
  };

  try {
    const client = createPublicClient({
      chain: mainnet,
      transport: http(rpcUrl, { timeout: 12000 }),
    });

    const latestBlock = await client.getBlockNumber();
    let fromBlock: bigint;
    if (params.cursorBlock && /^\d+$/.test(params.cursorBlock)) {
      fromBlock = BigInt(params.cursorBlock) + BigInt(1);
    } else {
      fromBlock =
        latestBlock > BASELINE_LOOKBACK_BLOCKS
          ? latestBlock - BASELINE_LOOKBACK_BLOCKS
          : BigInt(0);
    }

    if (latestBlock - fromBlock > MAX_SCAN_BLOCKS) {
      fromBlock = latestBlock - MAX_SCAN_BLOCKS;
    }

    if (fromBlock > latestBlock) {
      return {
        sourceKey,
        status: "ok",
        events: [],
        nextCursorBlock: latestBlock,
        note: "Already caught up to latest block",
      };
    }

    const tokenIndex = buildGalleryTokenIndex();
    const matchedLogs: Array<{
      eventType: MonitorEventType;
      originContract: string;
      tokenId: string;
      currencyAddr?: string;
      rawAmount?: bigint;
      maker: string | null;
      taker: string | null;
      matchedWallet: string | null;
      matchedProject: MonitorProject | null;
      blockNumber: bigint;
      txHash: string;
      logIndex: number;
      eventName: string;
    }> = [];

    for (let start = fromBlock; start <= latestBlock; start += CHUNK_SIZE) {
      const end =
        start + CHUNK_SIZE - BigInt(1) <= latestBlock
          ? start + CHUNK_SIZE - BigInt(1)
          : latestBlock;

      const [bazaarLogs, auctionLogs] = await Promise.all([
        client.getLogs({
          address: SUPERRARE_BAZAAR,
          events: BAZAAR_EVENTS,
          fromBlock: start,
          toBlock: end,
        }),
        client.getLogs({
          address: SUPERRARE_AUCTION,
          events: AUCTION_EVENTS,
          fromBlock: start,
          toBlock: end,
        }),
      ]);

      for (const log of bazaarLogs) {
        const args = log.args as Record<string, unknown>;
        const originContract = String(args._originContract || "").toLowerCase();
        const tokenId = args._tokenId != null ? String(args._tokenId) : "";
        if (!originContract || !tokenId || !log.transactionHash) continue;

        const amountRaw = args._amount as bigint | undefined;
        let eventType: MonitorEventType | null = null;
        let maker: string | null = null;
        let taker: string | null = null;

        if (log.eventName === "SetSalePrice") {
          if (amountRaw === BigInt(0)) continue; // Clearing price / delisting
          eventType = "listing";
          maker = args._target ? String(args._target).toLowerCase() : null;
        } else if (log.eventName === "Sold") {
          eventType = "sale";
          maker = args._seller ? String(args._seller).toLowerCase() : null;
          taker = args._buyer ? String(args._buyer).toLowerCase() : null;
        } else if (log.eventName === "AcceptOffer") {
          eventType = "sale";
          maker = args._seller ? String(args._seller).toLowerCase() : null;
          taker = args._bidder ? String(args._bidder).toLowerCase() : null;
        } else if (log.eventName === "OfferPlaced") {
          eventType = "offer";
          maker = args._bidder ? String(args._bidder).toLowerCase() : null;
        }

        if (!eventType) continue;
        const matchedProject = matchProject(originContract, tokenId);
        const matchedWallet =
          maker && walletSet.has(maker)
            ? maker
            : taker && walletSet.has(taker)
            ? taker
            : null;

        if (!matchedProject && !matchedWallet) continue;

        matchedLogs.push({
          eventType,
          originContract,
          tokenId,
          currencyAddr: args._currencyAddress
            ? String(args._currencyAddress)
            : undefined,
          rawAmount: amountRaw,
          maker,
          taker,
          matchedWallet,
          matchedProject,
          blockNumber: log.blockNumber,
          txHash: log.transactionHash,
          logIndex: log.logIndex,
          eventName: log.eventName,
        });
      }

      for (const log of auctionLogs) {
        const args = log.args as Record<string, unknown>;
        const originContract = String(args._contractAddress || "").toLowerCase();
        const tokenId = args._tokenId != null ? String(args._tokenId) : "";
        if (!originContract || !tokenId || !log.transactionHash) continue;

        let eventType: MonitorEventType | null = null;
        let maker: string | null = null;
        let taker: string | null = null;
        let rawAmount: bigint | undefined;

        if (
          log.eventName === "NewColdieAuction" ||
          log.eventName === "NewScheduledAuction"
        ) {
          eventType = "listing";
          maker = args._auctionCreator
            ? String(args._auctionCreator).toLowerCase()
            : null;
          rawAmount = args._minimumBid as bigint | undefined;
        } else if (log.eventName === "AuctionBid") {
          eventType = "bid";
          maker = args._bidder ? String(args._bidder).toLowerCase() : null;
          taker = args._previousBidder
            ? String(args._previousBidder).toLowerCase()
            : null;
          rawAmount = args._amount as bigint | undefined;
        } else if (log.eventName === "AuctionSettled") {
          eventType = "sale";
          maker = args._seller ? String(args._seller).toLowerCase() : null;
          taker = args._bidder ? String(args._bidder).toLowerCase() : null;
          rawAmount = args._amount as bigint | undefined;
        }

        if (!eventType) continue;
        const matchedProject = matchProject(originContract, tokenId);
        const matchedWallet =
          maker && walletSet.has(maker)
            ? maker
            : taker && walletSet.has(taker)
            ? taker
            : null;

        if (!matchedProject && !matchedWallet) continue;

        matchedLogs.push({
          eventType,
          originContract,
          tokenId,
          currencyAddr: args._currencyAddress
            ? String(args._currencyAddress)
            : undefined,
          rawAmount,
          maker,
          taker,
          matchedWallet,
          matchedProject,
          blockNumber: log.blockNumber,
          txHash: log.transactionHash,
          logIndex: log.logIndex,
          eventName: log.eventName,
        });
      }
    }

    // Fetch block timestamps only for matched logs
    const uniqueBlocks = Array.from(
      new Set(matchedLogs.map((l) => l.blockNumber))
    );
    const blockTimestamps = new Map<bigint, string>();
    await Promise.all(
      uniqueBlocks.slice(0, 30).map(async (bn) => {
        try {
          const blk = await client.getBlock({ blockNumber: bn });
          blockTimestamps.set(
            bn,
            new Date(Number(blk.timestamp) * 1000).toISOString()
          );
        } catch {
          blockTimestamps.set(bn, new Date().toISOString());
        }
      })
    );

    const events: DetectedEventInput[] = matchedLogs.map((item) => {
      const { amount, currency } = parseAmount(item.rawAmount, item.currencyAddr);
      const galleryMeta = tokenIndex.get(
        `ethereum:${item.originContract}:${item.tokenId}`
      );
      return {
        event_key: `superrare:${item.txHash}:${item.logIndex}`,
        event_type: item.eventType,
        marketplace: "SuperRare",
        chain: "ethereum",
        project_id: item.matchedProject?.id ?? null,
        project_name:
          item.matchedProject?.name || galleryMeta?.collectionName || "SuperRare",
        contract_address: item.originContract,
        token_id: item.tokenId,
        token_name: galleryMeta?.name || `#${item.tokenId}`,
        image_url: galleryMeta?.imageUrl || null,
        price_amount: amount,
        price_currency: currency,
        price_usd: null,
        maker_address: item.maker,
        taker_address: item.taker,
        matched_wallet: item.matchedWallet,
        tx_hash: item.txHash,
        marketplace_url: `https://superrare.com/artwork/eth/${item.originContract}/${item.tokenId}`,
        occurred_at:
          blockTimestamps.get(item.blockNumber) || new Date().toISOString(),
        raw_payload: {
          event_name: item.eventName,
          block_number: item.blockNumber.toString(),
        },
      };
    });

    return {
      sourceKey,
      status: "ok",
      events,
      nextCursorBlock: latestBlock,
      nextCursorTimestamp: new Date().toISOString(),
      note: `Scanned blocks ${fromBlock.toString()}..${latestBlock.toString()}`,
    };
  } catch (err) {
    return {
      sourceKey,
      status: "error",
      events: [],
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
