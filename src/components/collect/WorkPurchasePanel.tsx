"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Work } from "@/app/collect/catalog";
import { StudioInquiryForm } from "@/components/forms/StudioInquiryForm";
import {
  appendStripeReference,
  buildStripeClientReferenceId,
  formatReferralLabel,
  sanitizeItemParam,
  validateTrustedReturnUrl,
} from "@/lib/commerce";

interface WorkPurchasePanelProps {
  work: Work;
  emailHref: string;
  sessionCheckoutReady: boolean;
  variantSessionReadyMap?: Record<string, boolean>;
}

function appendContextToMailto(
  baseMailto: string,
  fromLabel: string | null,
  selectedItem: string | null,
): string {
  if (!fromLabel && !selectedItem) return baseMailto;
  const extraLines = [
    selectedItem ? `Selected item: ${selectedItem}` : "",
    fromLabel ? `Referring site: ${fromLabel}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const bodyToken = "&body=";
  const idx = baseMailto.indexOf(bodyToken);
  if (idx === -1) return baseMailto;
  const prefix = baseMailto.slice(0, idx + bodyToken.length);
  const existingBody = decodeURIComponent(baseMailto.slice(idx + bodyToken.length));
  const updatedBody = `${existingBody}\n${extraLines}\n`;
  return `${prefix}${encodeURIComponent(updatedBody)}`;
}

export function WorkPurchasePanel({
  work,
  emailHref,
  sessionCheckoutReady,
  variantSessionReadyMap = {},
}: WorkPurchasePanelProps) {
  const searchParams = useSearchParams();
  const [loadingSku, setLoadingSku] = useState<string | null>(null);
  const [checkoutError, setCheckoutError] = useState<string>("");

  const fromRaw = searchParams.get("from");
  const itemRaw = searchParams.get("item");
  const returnRaw = searchParams.get("return");

  const fromLabel = formatReferralLabel(fromRaw);
  const selectedItem = sanitizeItemParam(itemRaw);
  const returnUrl = validateTrustedReturnUrl(returnRaw);
  const stripeRef = buildStripeClientReferenceId(fromRaw, selectedItem, work.sku);
  const contextualEmailHref = appendContextToMailto(emailHref, fromLabel, selectedItem);

  const startSessionCheckout = async (sku: string) => {
    setLoadingSku(sku);
    setCheckoutError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: [{ sku, quantity: 1, note: selectedItem ?? undefined }],
          from: fromRaw ?? undefined,
          item: selectedItem ?? undefined,
          cancelPath: `/collect/${work.slug}`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.url) {
        setCheckoutError(data?.error || "Unable to start Stripe checkout right now.");
        setLoadingSku(null);
        return;
      }
      window.location.href = data.url;
    } catch {
      setCheckoutError("Network error contacting Stripe checkout. Try the studio email below.");
      setLoadingSku(null);
    }
  };

  const hasDirectPaymentLink = Boolean(work.checkoutUrl);
  const hasVariantCheckout = Boolean(
    work.variants?.some(
      (variant) => Boolean(variant.checkoutUrl) || Boolean(variantSessionReadyMap[variant.sku]),
    ),
  );
  const hasPrimaryCardCheckout = sessionCheckoutReady || hasDirectPaymentLink || hasVariantCheckout;
  const storeLinkLabel = work.storeLabel || "Choose a scope for SuperRare checkout";

  return (
    <div className="space-y-4">
      {(fromLabel || selectedItem) && (
        <div className="rounded-xl border border-primary/35 bg-primary/10 px-4 py-3 text-sm text-white/90">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-0.5">
              {fromLabel && (
                <p>
                  Arrived from <span className="font-semibold text-white">{fromLabel}</span>
                </p>
              )}
              {selectedItem && (
                <p className="text-xs text-white/75">
                  Selected item: <span className="font-semibold text-primary">{selectedItem}</span>
                </p>
              )}
            </div>
            {returnUrl && (
              <a
                href={returnUrl}
                className="text-xs font-medium text-primary underline underline-offset-4 hover:text-white"
              >
                ← Return to {fromLabel || "project site"}
              </a>
            )}
          </div>
        </div>
      )}

      {work.variants && work.variants.length > 0 && (
        <div className="space-y-2.5 border-t border-white/10 pt-4">
          <p className="text-xs uppercase tracking-wider text-white/60">Select checkout option</p>
          <div className="space-y-2">
            {work.variants.map((variant) => {
              const useSession = Boolean(variantSessionReadyMap[variant.sku]);
              if (useSession) {
                return (
                  <button
                    key={variant.sku}
                    type="button"
                    disabled={loadingSku !== null}
                    onClick={() => startSessionCheckout(variant.sku)}
                    className="w-full flex items-center justify-between gap-4 rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm hover:border-primary hover:bg-primary/20 transition-colors text-left disabled:opacity-60"
                  >
                    <span className="font-medium text-white">{variant.label}</span>
                    <span className="font-semibold text-primary shrink-0">
                      {loadingSku === variant.sku ? "Redirecting..." : `${variant.price} · Buy Now →`}
                    </span>
                  </button>
                );
              }

              if (variant.checkoutUrl) {
                const variantStripeRef = buildStripeClientReferenceId(
                  fromRaw,
                  selectedItem,
                  variant.sku,
                );
                return (
                  <a
                    key={variant.sku}
                    href={appendStripeReference(variant.checkoutUrl, variantStripeRef)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm hover:border-primary hover:bg-primary/20 transition-colors"
                  >
                    <span className="font-medium text-white">{variant.label}</span>
                    <span className="font-semibold text-primary shrink-0">
                      {variant.price} · Buy Now ↗
                    </span>
                  </a>
                );
              }

              return (
                <div
                  key={variant.sku}
                  className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm"
                >
                  <span className="font-medium text-white/85">{variant.label}</span>
                  <span className="text-white/60 shrink-0">{variant.price}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4">
        {!hasVariantCheckout &&
          (sessionCheckoutReady ? (
            <button
              type="button"
              disabled={loadingSku !== null}
              onClick={() => startSessionCheckout(work.sku)}
              className="cta disabled:opacity-60"
            >
              {loadingSku === work.sku ? "Redirecting to Stripe..." : "Buy Now (Card / Apple Pay) →"}
            </button>
          ) : (
            work.checkoutUrl && (
              <a
                className="cta"
                href={appendStripeReference(work.checkoutUrl, stripeRef)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buy Now (Card / Apple Pay) ↗
              </a>
            )
          ))}

        <a className={hasPrimaryCardCheckout ? "underline underline-offset-4" : "cta"} href={contextualEmailHref}>
          {work.store
            ? "Order by email from the studio ↗"
            : work.slug === "fountain-405"
              ? "Email the studio to purchase ↗"
              : "Email the studio to inquire ↗"}
        </a>

        {work.store && (
          <a className="underline underline-offset-4" href={work.store}>
            {storeLinkLabel} ↗
          </a>
        )}
      </div>

      {checkoutError && (
        <p role="alert" className="text-sm text-red-400">
          {checkoutError}
        </p>
      )}
    </div>
  );
}

export function WorkInquirySection({ work }: { work: Work }) {
  const searchParams = useSearchParams();
  const fromLabel = formatReferralLabel(searchParams.get("from"));
  const selectedItem = sanitizeItemParam(searchParams.get("item"));

  const defaultTopic = selectedItem
    ? `Artwork inquiry — ${work.title} (${selectedItem})`
    : `Artwork inquiry — ${work.title}`;

  const messageLines: string[] = [];
  if (selectedItem) messageLines.push(`Selected item: ${selectedItem}`);
  if (fromLabel) messageLines.push(`Referred from: ${fromLabel}`);
  if (messageLines.length > 0) {
    messageLines.push("Shipping city / postal code: ");
  }

  return (
    <StudioInquiryForm
      key={`${work.slug}-${fromLabel || ""}-${selectedItem || ""}`}
      defaultTopic={defaultTopic}
      defaultMessage={messageLines.join("\n")}
      heading={`Inquire directly about ${work.title}`}
      description="Send your delivery city and postal code for availability, framing/shipping quotes, or payment options."
      submitLabel="Send artwork inquiry"
    />
  );
}
