/**
 * Server-only Stripe Checkout Session helpers.
 * Never import this file from "use client" components.
 */

export function skuToStripePriceEnvKey(sku: string): string {
  const normalized = sku.trim().toUpperCase().replace(/[^A-Z0-9]+/g, "_");
  return `STRIPE_PRICE_${normalized}`;
}

export function getServerStripePriceId(sku: string, catalogPriceId?: string): string | undefined {
  if (catalogPriceId && catalogPriceId.trim()) {
    return catalogPriceId.trim();
  }
  const envKey = skuToStripePriceEnvKey(sku);
  const value = process.env[envKey];
  return value && value.trim() ? value.trim() : undefined;
}

export function isStripeSessionCheckoutConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_SECRET_KEY.trim());
}

export function canCheckoutSkuViaSession(sku: string, catalogPriceId?: string): boolean {
  return isStripeSessionCheckoutConfigured() && Boolean(getServerStripePriceId(sku, catalogPriceId));
}
