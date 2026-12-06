import type { Metadata } from "next";
import Link from "next/link";
import { STUDIO_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thank You — Order Confirmed | Bård Ionson",
  description: "Thank you for collecting artwork by Bård Ionson.",
  alternates: { canonical: "/collect/thank-you" },
  robots: { index: false, follow: false },
};

export default function CollectThankYouPage() {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-24 text-center">
      <div className="glassmorphism rounded-3xl p-8 sm:p-12 border border-primary/30">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">
          Studio Confirmation
        </p>
        <h1 className="text-4xl sm:text-5xl font-serif font-normal text-white mb-5">
          Thank you for collecting
        </h1>
        <p className="text-base sm:text-lg text-white/75 leading-relaxed mb-8">
          Your order is confirmed. Stripe has sent an email receipt with itemized tax and shipping
          details, and Bård Ionson Studio will follow up by email with tracking, edition details, or
          provenance notes once your work is prepared for shipment.
        </p>
        <p className="text-sm text-white/55 mb-8">
          Questions about delivery or framing? Email{" "}
          <a href={`mailto:${STUDIO_EMAIL}`} className="text-primary underline underline-offset-4 hover:text-white">
            {STUDIO_EMAIL}
          </a>
          .
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/collect"
            className="rounded-full bg-primary hover:bg-primary-dark px-6 py-3 text-sm font-semibold text-white transition-colors"
          >
            Back to Collect
          </Link>
          <Link
            href="/portfolio"
            className="rounded-full border border-white/25 hover:bg-white/10 px-6 py-3 text-sm font-medium text-white transition-colors"
          >
            Explore Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
