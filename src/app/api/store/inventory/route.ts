import { NextRequest, NextResponse } from "next/server";
import { COMMERCE_CONFIG, listCatalogItems } from "@/lib/commerce";
import { canCheckoutSkuViaSession } from "@/lib/stripe-server";
import { SITE_URL, STUDIO_EMAIL, absoluteUrl } from "@/lib/site";

export const runtime = "nodejs";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

export function GET(req: NextRequest) {
  const skuFilter = req.nextUrl.searchParams.get("sku")?.trim().toLowerCase();
  const slugFilter = req.nextUrl.searchParams.get("slug")?.trim().toLowerCase();

  let items = listCatalogItems().map((entry) => ({
    sku: entry.sku,
    slug: entry.slug,
    title: entry.title,
    variantLabel: entry.variantLabel ?? null,
    priceText: entry.priceText ?? null,
    unitAmountCents: entry.unitAmountCents ?? null,
    currency: entry.currency,
    availability: entry.availability,
    status: entry.status,
    shippingMode: entry.shippingMode,
    originSite: entry.originSite ?? null,
    buyPageUrl: absoluteUrl(`/collect/${entry.slug}`),
    paymentLinkUrl: entry.checkoutUrl ?? null,
    superrareUrl: entry.store ?? null,
    sessionCheckoutReady: canCheckoutSkuViaSession(entry.sku, entry.stripePriceId),
    image: entry.image ? absoluteUrl(entry.image) : null,
  }));

  if (skuFilter) {
    items = items.filter((item) => item.sku.toLowerCase() === skuFilter);
  }
  if (slugFilter) {
    items = items.filter((item) => item.slug.toLowerCase() === slugFilter);
  }

  return NextResponse.json(
    {
      canonicalDomain: SITE_URL,
      studioEmail: STUDIO_EMAIL,
      cartEnabled: COMMERCE_CONFIG.cartEnabled,
      checkoutApiUrl: absoluteUrl("/api/checkout"),
      handoffExample:
        `${SITE_URL}/collect/q7-entity-display-scope` +
        "?from=spiral-bardionson&item=Scope-07&return=https://spiral-bardionson.superrare.com/?view=device",
      count: items.length,
      items,
    },
    {
      headers: {
        ...CORS_HEADERS,
        "Cache-Control": "public, max-age=60, stale-while-revalidate=300",
      },
    },
  );
}
