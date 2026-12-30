import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { StudioInquiryForm } from "@/components/forms/StudioInquiryForm";
import { SITE_URL, STUDIO_EMAIL, absoluteUrl } from "@/lib/site";
import { ARTCRUSH_URL, communityActivations } from "./media";
import {
  BarricadeWorksGallery,
  DigitalScreenSamplesGrid,
  TransitShowcaseGrid,
} from "./gallery";

export const metadata: Metadata = {
  title: "Public Art, Transit Screens & Community Installations | Bård Ionson",
  description:
    "Public art and transit portfolio of Virginia-based artist Bård Ionson: proven international transit-screen placements, ≤20-second digital video samples, construction barricade panel art, and hands-on community print activations.",
  alternates: { canonical: "/public-art" },
  openGraph: {
    title: "Public Art, Transit Screens & Community Installations | Bård Ionson",
    description:
      "Transit screen placements, ≤20-second video loops, large-scale construction barricade artworks, and offline-capable interactive community installations.",
    url: "/public-art",
    images: [
      {
        url: "/public-art/belgium-namur-station-california.webp",
        alt: "California Series artwork displayed directly above train departure boards at Namur rail station in Belgium",
      },
    ],
  },
};

const publicArtJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Public Art, Transit Digital Screens & Community Installations",
  serviceType:
    "Temporary Public Art, Digital Transit Signage, Construction Barricade Wraps, and Interactive Community Activations",
  url: absoluteUrl("/public-art"),
  description:
    "Virginia-based generative artist Bård Ionson provides proven transit-screen motion works (editable to ≤20 seconds across custom aspect ratios), scalable barricade and architectural panel artworks, and hands-on interactive print installations.",
  provider: {
    "@type": "Person",
    "@id": `${SITE_URL}/#artist`,
    name: "Bård Ionson",
    email: STUDIO_EMAIL,
  },
  areaServed: [
    "Washington, D.C.",
    "Virginia",
    "Maryland",
    "United States",
    "International",
  ],
};

const jumpLinks = [
  { href: "#transit-proof", label: "Transit Screen Proof" },
  { href: "#video-samples", label: "≤20s Video Samples" },
  { href: "#barricade-art", label: "Construction & Wall Art" },
  { href: "#community-events", label: "Community Activations" },
  { href: "#qualifications", label: "DMV Roots & Specs" },
];

export default function PublicArtPage() {
  const leadActivation = communityActivations[0];
  const secondaryActivations = communityActivations.slice(1);

  return (
    <div className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
      <JsonLd data={publicArtJsonLd} />

      {/* HERO */}
      <header className="mb-12 max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">
          Northern Virginia · Washington Metropolitan Region · Public &amp; Transit Art
        </p>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-white">
          Public Art, Transit Screens &amp; Community Installations
        </h1>
        <p className="text-lg sm:text-xl text-white/75 leading-relaxed max-w-3xl">
          Luminous, welcoming digital artworks and hands-on interactive experiences built for shared civic spaces—combining proven international transit-screen deployments with scalable construction-barricade designs and offline-ready community print activations.
        </p>
        <p className="mt-4 text-sm text-white/55">
          Based in Prince William County, Virginia (DMV) · Prior exhibitions in Washington, D.C. &amp; Northern Virginia · Works held by the Bodleian Libraries (Oxford) and Francisco Carolinum Museum (Linz) · 2026 .ART Award Finalist
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#video-samples"
            className="rounded-full bg-primary hover:bg-primary-dark px-6 py-3 text-sm font-semibold text-white transition-colors"
          >
            Watch ≤20s Video Samples
          </a>
          <a
            href="/licensing/Bard_Ionson_Selected_CV.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/25 hover:bg-white/10 px-6 py-3 text-sm font-medium text-white transition-colors"
          >
            Selected CV (2-page PDF) ↗
          </a>
          <a
            href="#inquiries"
            className="rounded-full border border-white/20 hover:bg-white/10 px-6 py-3 text-sm font-medium text-white/85 transition-colors"
          >
            Inquire
          </a>
        </div>
      </header>

      {/* JUMP NAV */}
      <nav
        aria-label="Public art portfolio sections"
        className="mb-16 flex gap-2 overflow-x-auto whitespace-nowrap border-y border-white/15 py-4 sm:flex-wrap"
      >
        {jumpLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="rounded-full border border-white/10 bg-white/5 hover:border-primary/40 hover:text-primary px-4 py-1.5 text-sm text-white/75 transition-colors"
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* SECTION 1: PROVEN TRANSIT SCREENS */}
      <section id="transit-proof" className="scroll-mt-24 mb-20">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-primary mb-2">
            Real-World Deployments
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif mb-3">
            Proven on Public Transit &amp; Civic Screens
          </h2>
          <p className="text-white/70 leading-relaxed">
            In partnership with{" "}
            <a
              href={ARTCRUSH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-4 hover:text-white transition-colors"
            >
              ArtCrush Gallery ↗
            </a>
            , the global public digital-art platform, alongside Clear Channel, Times OOH, and regional outdoor media networks, these works have played above rail departure boards, inside airport terminals, on public kiosks, architectural concourses, highway billboards, and street-level transit signage across Belgium (Namur Rail Station), India (Chandigarh Airport), the Netherlands, Spain, Jordan, and New York City (including Oculus Digital Visions).
          </p>
        </div>

        <TransitShowcaseGrid />
      </section>

      {/* SECTION 2: <=20s DIGITAL SCREEN VIDEO SAMPLES */}
      <section id="video-samples" className="scroll-mt-24 mb-20">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-primary mb-2">
              Digital Screen Activations
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif mb-3">
              Video Work Samples (≤20 Seconds)
            </h2>
            <p className="text-white/70 leading-relaxed">
              Every work below can be trimmed to an exact 10, 15, or 20-second loop and exported to custom portrait, landscape, square, or ultrawide station LED dimensions.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300">
            Ready for custom transit pixel grids
          </span>
        </div>

        <DigitalScreenSamplesGrid />
      </section>

      {/* SECTION 3: CONSTRUCTION BARRICADE & WALL ART */}
      <section id="barricade-art" className="scroll-mt-24 mb-20">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-primary mb-2">
            Barricade, Construction Wall &amp; Station Panel Art
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif mb-3">
            Large-Scale Print &amp; Wrap Designs
          </h2>
          <p className="text-white/70 leading-relaxed">
            Color-rich, family-friendly imagery and deterministic geometric compositions suited for temporary construction barriers, mezzanine walls, and corridor signage. All masters are supplied in modifiable high-resolution formats ready for vinyl wraps, corrugated plastic, or aluminum panels. Click any artwork to enlarge.
          </p>
        </div>

        <BarricadeWorksGallery />
      </section>

      {/* SECTION 4: COMMUNITY & SPECIAL EVENT ACTIVATIONS */}
      <section id="community-events" className="scroll-mt-24 mb-20">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-primary mb-2">
            Community &amp; Special Event Activations
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif mb-3">
            Hands-On Interactive Installations
          </h2>
          <p className="text-white/70 leading-relaxed">
            Designed for station anniversaries, public engagement pop-ups, and cultural celebrations where riders participate directly and leave holding a physical artwork.
          </p>
        </div>

        {/* Hero Community Activation */}
        <article className="glassmorphism rounded-3xl overflow-hidden border border-primary/30 mb-8 grid lg:grid-cols-2">
          <div className="bg-black/50 relative min-h-[280px]">
            <img
              src={leadActivation.image}
              alt={leadActivation.alt}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-6 sm:p-8 flex flex-col justify-center gap-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {leadActivation.subtitle}
            </p>
            <h3 className="text-3xl font-bold text-white">
              {leadActivation.title}
            </h3>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              {leadActivation.description}
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-xs pt-2">
              <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                <p className="text-white/45 uppercase tracking-wider mb-1">Connectivity</p>
                <p className="text-emerald-300 font-medium">{leadActivation.connectivity}</p>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                <p className="text-white/45 uppercase tracking-wider mb-1">Space &amp; Power</p>
                <p className="text-white/85 font-medium">{leadActivation.footprint}</p>
              </div>
            </div>
            <p className="text-xs text-white/60">
              <strong className="text-white/85">Ideal for:</strong> {leadActivation.bestFor}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={leadActivation.href}
                className="rounded-full bg-primary hover:bg-primary-dark px-5 py-2.5 text-sm font-medium text-white transition-colors"
              >
                {leadActivation.hrefLabel}
              </Link>
              {leadActivation.specSheetUrl && (
                <a
                  href={leadActivation.specSheetUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/25 hover:bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition-colors"
                >
                  Hardware Spec Sheet (PDF) ↗
                </a>
              )}
            </div>
          </div>
        </article>

        {/* Embedded Video Doc for Balloons Installation */}
        {leadActivation.vimeoId && (
          <figure className="glassmorphism rounded-2xl p-4 sm:p-6 border border-white/10 mb-8">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
              <iframe
                src={`https://player.vimeo.com/video/${leadActivation.vimeoId}?badge=0&autopause=0&dnt=1`}
                title="Balloons In The Sky interactive installation documentation"
                loading="lazy"
                allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
            <figcaption className="mt-3 text-sm text-white/60">
              <em>Balloons In The Sky</em> live installation documentation — guests pressing the capture button to receive an instant physical print.{" "}
              <a
                href={`https://vimeo.com/${leadActivation.vimeoId}`}
                target="_blank"
                rel="noreferrer"
                className="text-primary underline underline-offset-4 hover:text-white"
              >
                Watch on Vimeo ↗
              </a>
            </figcaption>
          </figure>
        )}

        {/* Secondary Activations */}
        <div className="grid gap-6 md:grid-cols-2">
          {secondaryActivations.map((act) => (
            <article
              key={act.id}
              className="glassmorphism rounded-2xl overflow-hidden border border-white/10 flex flex-col"
            >
              <div className="aspect-[16/10] bg-black/50 overflow-hidden">
                <img
                  src={act.image}
                  alt={act.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs font-mono uppercase tracking-wider text-primary mb-1.5">
                  {act.subtitle}
                </p>
                <h3 className="text-2xl font-bold text-white mb-2">{act.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed mb-4">
                  {act.description}
                </p>
                <div className="mt-auto space-y-2 pt-4 border-t border-white/10 text-xs text-white/65">
                  <p>
                    <strong className="text-white/85">Connectivity:</strong> {act.connectivity}
                  </p>
                  <p>
                    <strong className="text-white/85">Footprint:</strong> {act.footprint}
                  </p>
                  <Link
                    href={act.href}
                    className="inline-block pt-1 text-sm font-medium text-primary underline underline-offset-4 hover:text-white"
                  >
                    {act.hrefLabel}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 5: REGIONAL ROOTS, TECHNICAL SPECS & BIO */}
      <section
        id="qualifications"
        className="scroll-mt-24 glassmorphism rounded-3xl p-6 sm:p-10 mb-16 border border-white/10"
      >
        <h2 className="text-3xl font-serif mb-8">
          Regional Roots, Technical Readiness &amp; Qualifications
        </h2>
        <div className="grid gap-8 md:grid-cols-3 text-sm text-white/75 leading-relaxed">
          <div className="space-y-3">
            <h3 className="text-base font-bold text-white">DMV &amp; Virginia Residency</h3>
            <p>
              Based in <strong>Bristow, Virginia (Prince William County)</strong> within the Washington metropolitan region. Prior regional presentations include <em>Outside Forces</em> at <strong>Art Enables (Washington, D.C.)</strong>, solo exhibition <em>ARTificial</em> at <strong>Bull Run Library (Manassas, VA)</strong>, and <em>MLCon</em> (Chantilly, VA).
            </p>
            <p>
              Also featured twice on <strong>ArtBoxDMV</strong> (WERA radio, Arlington, VA).
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-base font-bold text-white">Production &amp; File Specs</h3>
            <ul className="space-y-1.5 list-disc list-inside">
              <li>
                <strong>Digital screens:</strong> H.264 / ProRes loops trimmed exactly to ≤20 seconds, custom-rendered for portrait, landscape, square, or ultrawide LED grids.
              </li>
              <li>
                <strong>Construction barricades:</strong> Modifiable high-resolution print masters (CMYK/RGB TIFF, PNG, or layered vector/PSD) for vinyl wraps, corrugated plastic, or aluminum panels.
              </li>
              <li>
                <strong>Community events:</strong> Self-contained offline print station; standard 120V power, ~6 × 6 ft footprint, fast 30-minute load-in.
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="text-base font-bold text-white">Selected Collections &amp; Honors</h3>
            <ul className="space-y-1.5 list-disc list-inside">
              <li>Bodleian Libraries, University of Oxford (<em>Battledore</em>)</li>
              <li>Francisco Carolinum Museum, Linz (<em>Alternate Fires</em>)</li>
              <li>2026 .ART Award Finalist (<em>Balloons In The Sky</em>)</li>
              <li>2024 We Love the Art Winner, AI Category (<em>Spirit Of Fire</em>)</li>
              <li>
                <a
                  href={ARTCRUSH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-4 hover:text-white transition-colors"
                >
                  ArtCrush Gallery ↗
                </a>{" "}
                — Belgium, India, Netherlands, Spain, Jordan &amp; NYC
              </li>
            </ul>
            <div className="pt-2 flex flex-wrap gap-3 text-sm">
              <a
                href="/licensing/Bard_Ionson_Selected_CV.pdf"
                target="_blank"
                rel="noreferrer"
                className="text-primary underline underline-offset-4 hover:text-white"
              >
                2-Page Selected CV ↗
              </a>
              <Link
                href="/installations"
                className="text-white/75 underline underline-offset-4 hover:text-white"
              >
                Installation Logistics →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INQUIRY FORM */}
      <section id="inquiries" className="scroll-mt-24">
        <StudioInquiryForm
          heading="Public Art & Transit Commission Inquiries"
          description="Share your site, screen dimensions, barricade specifications, or community event dates. High-resolution print masters and custom ≤20-second video cuts can be prepared promptly upon selection."
          topicOptions={[
            "Public Art — Digital Screen Activation",
            "Public Art — Construction Barricade / Wall Wrap",
            "Public Art — Community / Special Event Activation",
            "Public Art — Temporary Station Installation",
          ]}
          submitLabel="Send public art inquiry"
        />
      </section>
    </div>
  );
}
