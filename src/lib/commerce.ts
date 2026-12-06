import { works, type AvailabilityStatus, type Work } from "@/app/collect/catalog";

/**
 * Shared cart-ready item model used across specialty site handoffs,
 * client cart state (when enabled), and Stripe Checkout Session creation.
 */
export interface CartItem {
  sku: string;
  slug: string;
  title: string;
  variantLabel?: string;
  unitAmountCents: number;
  currency: "USD";
  quantity: number;
  image?: string;
  note?: string;
  fromSite?: string;
}

export interface CheckoutLineInput {
  sku: string;
  quantity: number;
  note?: string;
}

export const COMMERCE_CONFIG = {
  cartEnabled: process.env.NEXT_PUBLIC_ENABLE_CART === "true",
  cartStorageKey: "bardionson_studio_cart_v1",
  allowedShippingCountries: [
    "US",
    "CA",
    "GB",
    "AU",
    "AT",
    "BE",
    "CH",
    "DE",
    "DK",
    "ES",
    "FI",
    "FR",
    "IE",
    "IT",
    "JP",
    "NL",
    "NO",
    "NZ",
    "PT",
    "SE",
    "SG",
  ] as const,
};

export interface CatalogSkuMatch {
  sku: string;
  slug: string;
  title: string;
  variantLabel?: string;
  priceText?: string;
  unitAmountCents?: number;
  currency: "USD";
  availability: AvailabilityStatus;
  status: Work["status"];
  shippingMode: "standard" | "studio_quote";
  checkoutUrl?: string;
  stripePriceId?: string;
  image?: string;
  store?: string;
  originSite?: string;
}

/**
 * Flattens all catalog works and variants into canonical SKU records.
 */
export function listCatalogItems(): CatalogSkuMatch[] {
  const items: CatalogSkuMatch[] = [];

  for (const work of works) {
    const coverImage = work.pictures[0]?.src;

    if (work.variants && work.variants.length > 0) {
      for (const variant of work.variants) {
        items.push({
          sku: variant.sku,
          slug: work.slug,
          title: work.title,
          variantLabel: variant.label,
          priceText: variant.price,
          unitAmountCents: variant.unitAmountCents,
          currency: variant.currency || work.currency || "USD",
          availability: variant.availability || work.availability,
          status: work.status,
          shippingMode: work.shippingMode || "standard",
          checkoutUrl: variant.checkoutUrl || work.checkoutUrl,
          stripePriceId: variant.stripePriceId || work.stripePriceId,
          image: coverImage,
          store: work.store,
          originSite: work.originSite,
        });
      }
      if (work.unitAmountCents || work.checkoutUrl || work.stripePriceId) {
        items.push({
          sku: work.sku,
          slug: work.slug,
          title: work.title,
          priceText: work.price,
          unitAmountCents: work.unitAmountCents,
          currency: work.currency || "USD",
          availability: work.availability,
          status: work.status,
          shippingMode: work.shippingMode || "standard",
          checkoutUrl: work.checkoutUrl,
          stripePriceId: work.stripePriceId,
          image: coverImage,
          store: work.store,
          originSite: work.originSite,
        });
      }
      continue;
    }

    items.push({
      sku: work.sku,
      slug: work.slug,
      title: work.title,
      priceText: work.price,
      unitAmountCents: work.unitAmountCents,
      currency: work.currency || "USD",
      availability: work.availability,
      status: work.status,
      shippingMode: work.shippingMode || "standard",
      checkoutUrl: work.checkoutUrl,
      stripePriceId: work.stripePriceId,
      image: coverImage,
      store: work.store,
      originSite: work.originSite,
    });
  }

  return items;
}

export function findCatalogItemBySku(sku: string): CatalogSkuMatch | undefined {
  const normalized = sku.trim().toLowerCase();
  return listCatalogItems().find((item) => item.sku.toLowerCase() === normalized);
}

export function formatUsdFromCents(cents: number): string {
  const whole = cents / 100;
  const formatted = Number.isInteger(whole)
    ? whole.toLocaleString("en-US")
    : whole.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `$${formatted} USD`;
}

export const KNOWN_REFERRAL_SITES: Record<string, string> = {
  "spiral-bardionson": "Spiral / SuperRare",
  "sage-66": "SAGE-66 Anomaly",
  sageanomaly: "SAGE Anomaly",
  "fountain-art": "Fountain Art",
  inthesky: "In The Sky",
  bardsfreakyfaces: "Bard's Freaky Faces",
  "soul-scroll": "Soul Scroll",
};

export function formatReferralLabel(from?: string | null): string | null {
  if (!from) return null;
  const trimmed = from.trim();
  if (!trimmed) return null;
  const key = trimmed.toLowerCase();
  if (KNOWN_REFERRAL_SITES[key]) {
    return KNOWN_REFERRAL_SITES[key];
  }
  const cleaned = trimmed.replace(/[^a-zA-Z0-9.\-_ /]/g, "").trim().slice(0, 60);
  return cleaned || null;
}

export function sanitizeItemParam(item?: string | null): string | null {
  if (!item) return null;
  const cleaned = item.replace(/[^a-zA-Z0-9.#\-_ /]/g, "").trim().slice(0, 80);
  return cleaned || null;
}

/**
 * Formats a Stripe-compatible `client_reference_id` (alphanumeric, `-`, `_`, max 200 chars)
 * so Stripe receipts capture the SKU, referring microsite, and selected item number.
 */
export function buildStripeClientReferenceId(
  from?: string | null,
  item?: string | null,
  sku?: string,
): string | undefined {
  const parts = [sku, from, item]
    .map((part) => (part ? part.trim().replace(/[^a-zA-Z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") : ""))
    .filter(Boolean);

  if (parts.length === 0) return undefined;
  return parts.join("__").slice(0, 200);
}

/**
 * Safely appends `client_reference_id` onto an external Stripe Payment Link URL.
 */
export function appendStripeReference(paymentLinkUrl: string, ref?: string): string {
  if (!ref) return paymentLinkUrl;
  try {
    const parsed = new URL(paymentLinkUrl);
    if (parsed.protocol !== "https:") return paymentLinkUrl;
    parsed.searchParams.set("client_reference_id", ref);
    return parsed.toString();
  } catch {
    return paymentLinkUrl;
  }
}

const TRUSTED_RETURN_HOSTS = [
  "bardionson.art",
  "bardionson.com",
  "superrare.com",
  "sageanomaly.com",
  "fountain-art.com",
  "inthesky.art",
  "bardsfreakyfaces.com",
];

/**
 * Validates `?return=` URLs so only known artist/partner domains are linked back to.
 */
export function validateTrustedReturnUrl(raw?: string | null): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") return null;
    const host = parsed.hostname.toLowerCase();
    const isTrusted = TRUSTED_RETURN_HOSTS.some(
      (domain) => host === domain || host.endsWith(`.${domain}`),
    );
    return isTrusted ? parsed.toString() : null;
  } catch {
    return null;
  }
}
