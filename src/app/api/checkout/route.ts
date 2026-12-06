import { NextRequest, NextResponse } from "next/server";
import {
  COMMERCE_CONFIG,
  buildStripeClientReferenceId,
  findCatalogItemBySku,
  formatReferralLabel,
  sanitizeItemParam,
  type CheckoutLineInput,
} from "@/lib/commerce";
import { getServerStripePriceId, isStripeSessionCheckoutConfigured } from "@/lib/stripe-server";
import { SITE_URL } from "@/lib/site";

export const runtime = "nodejs";

function sanitizeCancelPath(cancelPath: unknown, fallbackPath: string): string {
  if (typeof cancelPath !== "string") return fallbackPath;
  const trimmed = cancelPath.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.includes("\\")) {
    return fallbackPath;
  }
  return trimmed.slice(0, 200);
}

export async function POST(req: NextRequest) {
  let body: {
    items?: unknown;
    from?: unknown;
    item?: unknown;
    cancelPath?: unknown;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 20) {
    return NextResponse.json(
      { error: "Request must include a non-empty items array (max 20 items)." },
      { status: 400 },
    );
  }

  const parsedItems: CheckoutLineInput[] = [];
  for (const rawItem of body.items) {
    if (!rawItem || typeof rawItem !== "object") {
      return NextResponse.json({ error: "Each cart item must be an object." }, { status: 400 });
    }
    const candidate = rawItem as { sku?: unknown; quantity?: unknown; note?: unknown };
    if (typeof candidate.sku !== "string" || !candidate.sku.trim()) {
      return NextResponse.json({ error: "Each item requires a valid sku string." }, { status: 400 });
    }
    const qty = Number(candidate.quantity);
    if (!Number.isInteger(qty) || qty < 1 || qty > 10) {
      return NextResponse.json(
        { error: `Invalid quantity for SKU ${candidate.sku}: must be an integer between 1 and 10.` },
        { status: 400 },
      );
    }
    parsedItems.push({
      sku: candidate.sku.trim(),
      quantity: qty,
      note: typeof candidate.note === "string" ? candidate.note.trim().slice(0, 200) : undefined,
    });
  }

  if (!isStripeSessionCheckoutConfigured()) {
    return NextResponse.json(
      {
        error:
          "Direct Stripe Checkout Sessions are not configured yet. Use the Payment Link or studio inquiry form.",
        configured: false,
      },
      { status: 503 },
    );
  }

  const resolvedLines: Array<{
    sku: string;
    slug: string;
    priceId: string;
    quantity: number;
    note?: string;
  }> = [];

  for (const line of parsedItems) {
    const catalogItem = findCatalogItemBySku(line.sku);
    if (!catalogItem) {
      return NextResponse.json({ error: `Unknown SKU: ${line.sku}`, sku: line.sku }, { status: 400 });
    }
    if (catalogItem.availability === "sold" || catalogItem.availability === "reserved") {
      return NextResponse.json(
        { error: `${catalogItem.title} (${line.sku}) is no longer available.`, sku: line.sku },
        { status: 409 },
      );
    }
    const priceId = getServerStripePriceId(catalogItem.sku, catalogItem.stripePriceId);
    if (!priceId) {
      return NextResponse.json(
        { error: `Stripe Price ID not configured for SKU: ${catalogItem.sku}`, sku: catalogItem.sku },
        { status: 422 },
      );
    }
    resolvedLines.push({
      sku: catalogItem.sku,
      slug: catalogItem.slug,
      priceId,
      quantity: line.quantity,
      note: line.note,
    });
  }

  const fromRaw = typeof body.from === "string" ? body.from : undefined;
  const itemRaw = typeof body.item === "string" ? body.item : undefined;
  const fromLabel = formatReferralLabel(fromRaw);
  const selectedItem = sanitizeItemParam(itemRaw);
  const fallbackCancel =
    resolvedLines.length === 1 ? `/collect/${resolvedLines[0].slug}` : "/collect";
  const cancelPath = sanitizeCancelPath(body.cancelPath, fallbackCancel);

  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("success_url", `${SITE_URL}/collect/thank-you?session_id={CHECKOUT_SESSION_ID}`);
  params.set("cancel_url", `${SITE_URL}${cancelPath}`);
  params.set("automatic_tax[enabled]", "true");
  params.set("allow_promotion_codes", "true");
  params.set("billing_address_collection", "auto");

  COMMERCE_CONFIG.allowedShippingCountries.forEach((country, idx) => {
    params.set(`shipping_address_collection[allowed_countries][${idx}]`, country);
  });

  resolvedLines.forEach((line, idx) => {
    params.set(`line_items[${idx}][price]`, line.priceId);
    params.set(`line_items[${idx}][quantity]`, String(line.quantity));
    if (line.note) {
      params.set(`metadata[item_${idx}_note]`, `${line.sku}: ${line.note}`.slice(0, 500));
    }
  });

  const clientRef = buildStripeClientReferenceId(
    fromRaw,
    selectedItem,
    resolvedLines.map((line) => line.sku).join("_"),
  );
  if (clientRef) {
    params.set("client_reference_id", clientRef);
  }
  if (fromLabel) {
    params.set("metadata[from_site]", fromLabel.slice(0, 500));
  }
  if (selectedItem) {
    params.set("metadata[selected_item]", selectedItem.slice(0, 500));
  }
  params.set(
    "metadata[skus]",
    resolvedLines
      .map((line) => `${line.sku}x${line.quantity}`)
      .join(",")
      .slice(0, 500),
  );

  try {
    const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });

    const stripeData = await stripeRes.json();
    if (!stripeRes.ok || !stripeData?.url) {
      console.error("[/api/checkout] Stripe error:", stripeData);
      return NextResponse.json(
        { error: "Unable to create Stripe checkout session right now." },
        { status: 502 },
      );
    }

    return NextResponse.json({
      url: stripeData.url,
      sessionId: stripeData.id,
    });
  } catch (error) {
    console.error("[/api/checkout] Network error contacting Stripe:", error);
    return NextResponse.json(
      { error: "Unable to reach payment processor right now." },
      { status: 502 },
    );
  }
}
