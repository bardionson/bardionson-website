import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { StudioInquiryForm } from "@/components/forms/StudioInquiryForm";
import { SITE_URL, STUDIO_EMAIL, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Host or Acquire an Installation | Bård Ionson",
  description:
    "Rent, place, or acquire interactive generative art installations by Bård Ionson—Balloons In The Sky, Bones In The Sky, and Tape T Is In The System—for events, venues, galleries, and permanent collections.",
  alternates: { canonical: "/installations" },
  openGraph: {
    title: "Host or Acquire an Installation | Bård Ionson",
    description:
      "Turnkey interactive AI & physical-print art installations available for single events, venue placements, rent-to-own pilots, or permanent acquisition.",
    url: "/installations",
    images: [
      {
        url: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/IMG_5111%20copy.jpg",
        alt: "Balloons In The Sky display and physical red button at NFC Summit in Lisbon",
      },
    ],
  },
};

const installations = [
  {
    title: "Balloons In The Sky",
    subtitle: "With Jennifer Ionson · 2026 .ART Award Finalist",
    image: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/IMG_5111%20copy.jpg",
    alt: "The Balloons In The Sky display and its red button at NFC Summit in Lisbon",
    description:
      "A 75-inch portrait stream of generative hot-air balloon imagery trained on 15,000 original Albuquerque photographs. Guests press a tactile red button to freeze a moment and receive a one-of-a-kind physical photograph, with optional 1/1 NFT minting and digital email delivery.",
    connectivity: "Offline print-only OR full online mode",
    connectivityNote:
      "Can run 100% locally with no internet connection when NFT minting, customer email, and online digital copy delivery are disabled.",
    bestFor: "Conferences, luxury event centers, hospitality venues, galas, and festivals",
    href: "/balloons-in-the-sky",
    hrefLabel: "Read case study →",
  },
  {
    title: "Bones In The Sky",
    subtitle: "The Simulation Trilogy, Part II · Art Blocks Weekend Marfa",
    image: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/bones-in-the-sky.png",
    alt: "Bones In The Sky generative imagery",
    description:
      "Trained on Bård’s analog 35mm film and digital photographs of desert bones against the New Mexico sky. Visitors watch the slowly evolving latent stream and trigger a frame capture—configurable on the same compact DNP dye-sublimation printer hardware as Balloons In The Sky (or archival print setups) for stand-alone event printing.",
    connectivity: "Offline print-only OR full online mode",
    connectivityNote:
      "Can run 100% locally with no internet connection when NFT minting, customer email, and online digital copy delivery are disabled.",
    bestFor: "Art fairs, boutique hotels, design shows, wineries, and galleries",
    href: "/projects/sky-bones",
    hrefLabel: "Read case study →",
  },
  {
    title: "Tape T Is In The System",
    subtitle: "SAGE Anomaly · ./spiral, New York",
    image: "/tape-q7-process/tape-t-gallery-visitor.webp",
    alt: "Visitor speaking with The Entity beside the Q7 Display Scope at ./spiral in New York",
    description:
      "Visitors converse with The Entity—an autonomous AI persona from the SAGE Anomaly universe—that responds through speech, generates live code-drawn artworks, and pairs with handheld Q7 Entity Display Scopes.",
    connectivity: "Requires internet connection",
    connectivityNote:
      "Live conversational AI, agent council reasoning, and SuperRare minting require an active internet connection.",
    bestFor: "AI & technology summits, innovation labs, corporate retreats, and museums",
    href: "/process/tape-t-is-in-the-system",
    hrefLabel: "Read case study →",
  },
];

const engagementModels = [
  {
    title: "Single-Event Rental",
    timing: "1–3 days",
    description:
      "Turnkey experiential installation for a conference, gala, product launch, or private celebration. Includes local workstation, button, printer, and media supplies; display screen can be sourced from your venue’s AV.",
  },
  {
    title: "Monthly Venue Placement",
    timing: "1–6 months · Base fee or rev-share",
    description:
      "Ongoing installation for event centers, boutique hotels, lobbies, and galleries—available as a flat monthly placement or base fee paired with revenue sharing on guest prints.",
  },
  {
    title: "Rent-to-Own Pilot",
    timing: "Trial toward acquisition",
    description:
      "Test an installation at your venue across a live event or 30-day showcase. If you choose to acquire the system afterward, 100% of the pilot rental fee can be credited toward the purchase price.",
  },
  {
    title: "Outright Purchase",
    timing: "Permanent installation & deed",
    description:
      "Acquire a complete, dedicated installation for permanent exhibition in an event center, corporate collection, or private home—configured for online minting or self-contained offline print-only operation.",
  },
];

const installationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Interactive Generative Art Installation Rental & Acquisition",
  serviceType: "Interactive Art Installation Rental, Venue Placement, and Acquisition",
  url: absoluteUrl("/installations"),
  description:
    "Turnkey interactive AI and physical-print art installations by Bård Ionson (Balloons In The Sky, Bones In The Sky, Tape T Is In The System) available for events, venue placements, rent-to-own pilots, and outright acquisition.",
  provider: {
    "@type": "Person",
    "@id": `${SITE_URL}/#artist`,
    name: "Bård Ionson",
    email: STUDIO_EMAIL,
  },
  areaServed: ["United States", "Europe", "Worldwide"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Installation Engagement Models",
    itemListElement: engagementModels.map((model) => ({
      "@type": "Offer",
      name: model.title,
      description: model.description,
    })),
  },
};

export default function InstallationsPage() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-16 md:py-20">
      <JsonLd data={installationJsonLd} />

      <Link href="/collect" className="text-sm text-white/60 hover:text-white transition-colors">
        ← Back to Collect
      </Link>

      <header className="mt-8 mb-14 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">
          Events · Venues · Permanent Collections
        </p>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tighter mb-5 bg-clip-text text-transparent bg-gradient-to-r from-primary to-white">
          Host or Acquire an Installation
        </h1>
        <p className="text-lg sm:text-xl text-white/75 leading-relaxed">
          Bring a living generative artwork into your conference, event center, gallery, or permanent collection.
          Visitors interact directly with the piece—and leave holding a one-of-a-kind physical print.
          Available for single-event rentals, monthly venue placements, rent-to-own pilots, and outright purchase.
        </p>
        <div className="mt-7 flex flex-wrap gap-4">
          <a
            href="#booking"
            className="rounded-full bg-primary hover:bg-primary-dark px-6 py-3 text-sm font-semibold text-white transition-colors"
          >
            Request dates or acquisition pricing
          </a>
          <a
            href="https://www.inthesky.art/images/Balloons_In_The_Sky_Spec_Sheet.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/25 hover:bg-white/10 px-6 py-3 text-sm font-medium text-white transition-colors"
          >
            Download hardware spec sheet (PDF) ↗
          </a>
        </div>
      </header>

      <section aria-labelledby="available-installations-title" className="mb-20">
        <h2 id="available-installations-title" className="text-3xl font-serif mb-8">
          Available Installations
        </h2>
        <div className="grid gap-8 lg:grid-cols-3">
          {installations.map((item) => (
            <article
              key={item.title}
              className="glassmorphism rounded-2xl overflow-hidden flex flex-col border border-white/10 hover:border-primary/40 transition-colors"
            >
              <div className="relative aspect-[16/10] bg-black/50">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs text-primary font-medium mb-2">{item.subtitle}</p>
                <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed mb-5">{item.description}</p>
                <div className="mt-auto space-y-3 pt-4 border-t border-white/10 text-xs">
                  <div>
                    <span className="inline-block rounded-full bg-primary/15 border border-primary/30 text-primary px-2.5 py-1 font-medium mb-1.5">
                      {item.connectivity}
                    </span>
                    <p className="text-white/60 leading-relaxed">{item.connectivityNote}</p>
                  </div>
                  <p className="text-white/55">
                    <strong className="text-white/80">Best for:</strong> {item.bestFor}
                  </p>
                  <Link
                    href={item.href}
                    className="inline-block pt-1 text-sm font-medium text-primary underline underline-offset-4 hover:text-white"
                  >
                    {item.hrefLabel}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="engagement-models-title" className="mb-20">
        <h2 id="engagement-models-title" className="text-3xl font-serif mb-8">
          Four Ways to Host or Own
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {engagementModels.map((model) => (
            <div key={model.title} className="glassmorphism rounded-2xl p-6 border border-white/10">
              <p className="text-xs font-mono uppercase tracking-wider text-primary mb-2">
                {model.timing}
              </p>
              <h3 className="text-xl font-bold text-white mb-3">{model.title}</h3>
              <p className="text-sm text-white/70 leading-relaxed">{model.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="logistics-title" className="glassmorphism rounded-3xl p-6 sm:p-10 mb-20 border border-white/10">
        <h2 id="logistics-title" className="text-3xl font-serif mb-6">
          Venue Requirements &amp; Offline Operation
        </h2>
        <div className="grid gap-8 md:grid-cols-2 text-sm sm:text-base text-white/75 leading-relaxed">
          <div className="space-y-4">
            <p>
              <strong className="text-white">Compact footprint &amp; easy AV:</strong> The core compute and printing unit packs cleanly (small-form-factor Ubuntu workstation, USB physical capture button, and dye-sublimation printer). Your venue can supply any 55–75&quot; portrait or landscape display locally, or we can arrange full AV delivery.
            </p>
            <p>
              <strong className="text-white">Standard power &amp; quick setup:</strong> Runs on a standard 120V venue circuit within a ~6 × 6 ft guest footprint. Setup and calibration take roughly 30 minutes.
            </p>
            <p>
              <strong className="text-white">Shared hardware / dual-program option:</strong> Because <em>Balloons In The Sky</em> and <em>Bones In The Sky</em> can both run on the same Terra workstation, USB capture button, and DNP dye-sublimation printer kit, an event center or multi-day festival can switch between installations on one compact system.
            </p>
          </div>
          <div className="space-y-4">
            <p>
              <strong className="text-white">Local offline mode (Balloons &amp; Bones):</strong> For venues without reliable Wi-Fi or permanent owners who want zero network dependencies, <em>Balloons In The Sky</em> and <em>Bones In The Sky</em> can be configured to run <strong>completely offline</strong>—disabling on-chain NFT minting, customer email delivery, and online digital copies while keeping the live generative stream, red-button freeze, and instant physical printing intact.
            </p>
            <p>
              <strong className="text-white">Online mode (Tape T &amp; full NFT editions):</strong> <em>Tape T Is In The System</em> requires an active internet connection for live AI dialogue and SuperRare minting, as do the NFT minting and customer email features on <em>Balloons</em> and <em>Bones</em>.
            </p>
          </div>
        </div>
      </section>

      <section id="booking" className="scroll-mt-24">
        <StudioInquiryForm
          heading="Inquire about hosting or acquiring an installation"
          description="Tell us which installation (Balloons, Bones, or Tape T), your target dates and city/venue, estimated attendance, and whether you prefer offline print-only or full online mode."
          topicOptions={[
            "Installation — Single-Event Rental (1–3 days)",
            "Installation — Monthly Placement / Revenue Share",
            "Installation — Rent-to-Own Pilot",
            "Installation — Outright Purchase / Acquisition",
          ]}
          submitLabel="Send installation inquiry"
        />
      </section>
    </div>
  );
}
