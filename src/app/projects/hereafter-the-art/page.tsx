import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { SITE_URL, absoluteUrl } from "@/lib/site";

const HATA_HOME_URL = "https://www.hereaftertheart.com/";
const HATA_ARTISTS_URL = "https://www.hereaftertheart.com/artists#all-artists";
const HATA_MINT_PASS_URL = "https://www.hereaftertheart.com/#mint-pass";

export const metadata: Metadata = {
  title: "Here/After The Art — Sealed Time Capsule | Bård Ionson",
  description:
    "Bård Ionson contributes a sealed, anonymous time capsule (2023–2026) to the Here/After The Art (HATA) Founding Collection alongside Sasha Stiles, Yoshi Sodeoka, Osinachi, Mark Amerika, Emi Kusano, Frederik De Wilde, and others.",
  alternates: { canonical: "/projects/hereafter-the-art" },
  openGraph: {
    type: "article",
    title: "Here/After The Art — Sealed Time Capsule | Bård Ionson",
    description:
      "A sealed, anonymous time capsule in the Here/After The Art (HATA) Founding Collection alongside Sasha Stiles, Yoshi Sodeoka, Osinachi, Mark Amerika, Emi Kusano, and Frederik De Wilde.",
    url: absoluteUrl("/projects/hereafter-the-art"),
  },
};

const featuredPeers = [
  {
    name: "Sasha Stiles",
    origin: "Kalmyk / USA",
    note: "Poet, AI researcher, and co-founder of theVERSEverse; first writer to bring AI-powered literature to Christie’s.",
  },
  {
    name: "Yoshi Sodeoka",
    origin: "USA / Japan",
    note: "Multidisciplinary video and print artist in the permanent collections of the Whitney, SFMOMA, and Museum of the Moving Image.",
  },
  {
    name: "Osinachi",
    origin: "Nigeria",
    note: "Lagos-based visual artist creating works in Microsoft Word; MoMA Postcard participant, Christie’s, Bonhams, and Toledo Museum of Art.",
  },
  {
    name: "Mark Amerika",
    origin: "USA",
    note: "Net art, glitch, and remix pioneer; Whitney Biennial exhibitor and author of My Life as an Artificial Creative Intelligence.",
  },
  {
    name: "Emi Kusano",
    origin: "Japan",
    note: "Multidisciplinary artist exhibited at M+ Hong Kong, V&A, and Saatchi Gallery; World Economic Forum Cultural Leader.",
  },
  {
    name: "Frederik De Wilde",
    origin: "Belgium",
    note: "Creator of NASA/Rice Blackest-Black nano-engineered works; Ars Electronica winner, Venice Biennale, and Centre Pompidou.",
  },
  {
    name: "Roope Rainisto",
    origin: "Finland",
    note: "AI photographer and designer known for Life In West America, Reworld, and Vacation.",
  },
  {
    name: "Dr. Ivona Tau",
    origin: "Lithuania",
    note: "Generative AI experimental photographer and motion painter exhibited at Sotheby’s, Frieze, Ars Electronica, and Art Basel Miami.",
  },
  {
    name: "Ira Greenberg",
    origin: "USA",
    note: "Creative coding pioneer, SMU Center of Creative Computation director, and author of the first major reference on Processing.",
  },
];

const additionalArtists = [
  "Zigor Samaniego",
  "PosterLad",
  "Danielle King",
  "Mark Sabb",
  "Kate Armstrong",
  "Florencia S.M. Brück",
  "Connie Bakshi",
  "Kalen Iwamoto & Julien Silvano",
  "Willea Zwey",
  "GlitchOfMind",
  "A. L. Crego",
  "Georg Eckmayr",
  "Lucas Aguirre",
  "Chris Maestas (0009)",
  "jo+kapi",
  "Uczine",
];

const pillars = [
  {
    step: "01",
    title: "Sealed Artwork",
    description:
      "Created between 2023 and 2026, each Time Capsule preserves an artist’s distinct response to a threshold moment in art, technology, and culture—remaining sealed and anonymous until collected.",
  },
  {
    step: "02",
    title: "First Witness",
    description:
      "Only the collector who claims a capsule becomes the first witness to the artist’s identity and complete response, choosing whether to reveal the work publicly or keep it private.",
  },
  {
    step: "03",
    title: "Exhibition License",
    description:
      "Each Time Capsule carries rights for personal display and institutional exhibition, gradually assembling the Founding Collection as a collective benchmark locked on the blockchain.",
  },
];

export default function HereAfterTheArtPage() {
  const pageUrl = absoluteUrl("/projects/hereafter-the-art");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: "Sealed Time Capsule — Here/After The Art Founding Collection",
    description:
      "Bård Ionson’s sealed, anonymous Time Capsule contribution to the Here/After The Art (HATA) Founding Collection.",
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    dateCreated: "2023/2026",
    creator: {
      "@type": "Person",
      "@id": `${SITE_URL}/#artist`,
      name: "Bård Ionson",
    },
    isPartOf: {
      "@type": "Collection",
      name: "Here/After The Art — Founding Collection",
      url: HATA_HOME_URL,
    },
  };

  return (
    <article className="container mx-auto px-4 py-16 md:py-20">
      <JsonLd data={jsonLd} />
      <div className="max-w-6xl mx-auto">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-4 text-sm">
          <Link href="/news" className="text-primary hover:text-white underline underline-offset-4">
            ← Studio News
          </Link>
          <span className="text-white/30">/</span>
          <Link href="/portfolio" className="text-white/70 hover:text-white underline underline-offset-4">
            Portfolio
          </Link>
        </nav>

        {/* Hero Section */}
        {/* NOTE FOR POST-LAUNCH / UNSEALING:
            1. After HATA formally announces launch, add launch/acquisition milestones here.
            2. Once the collector unseals the capsule publicly, replace this sealed dossier with the revealed artwork details and media. */}
        <header className="grid lg:grid-cols-[1.08fr_0.92fr] gap-10 lg:gap-14 items-center mt-8 mb-16">
          <div>
            <p className="text-primary uppercase tracking-[0.2em] text-xs font-semibold mb-4">
              Project · Here/After The Art (HATA)
            </p>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-white">
              Sealed Time Capsule
            </h1>
            <p className="text-xl text-white/85 leading-relaxed mb-5">
              Bård Ionson is among the distinguished international artists featured in the{" "}
              <strong className="font-semibold text-white">Here/After The Art (HATA)</strong>{" "}
              Founding Collection—a long-term initiative exploring{" "}
              <em className="italic text-white/95">The Probability Beyond</em> at the intersection of
              art, artificial intelligence, and decentralization.
            </p>
            <p className="text-lg text-white/70 leading-relaxed mb-8">
              Created between 2023 and 2026, each Time Capsule in the collection remains sealed and
              anonymous by design. Its contents cannot be shown here yet: only the collector who
              claims the capsule becomes the first witness and decides when it opens to the world.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={HATA_HOME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-primary hover:bg-primary-dark text-white px-6 py-3 font-medium transition-colors"
              >
                Explore Here/After The Art ↗
              </a>
              <a
                href={HATA_ARTISTS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/25 hover:bg-white/10 text-white px-6 py-3 font-medium transition-colors"
              >
                View Distinguished Artists ↗
              </a>
            </div>
          </div>

          {/* Custom CSS/SVG Sealed Artifact Dossier Card */}
          <div className="relative glassmorphism rounded-3xl border border-primary/35 p-6 sm:p-8 overflow-hidden bg-gradient-to-br from-[#0b0d24]/95 via-[#070816]/95 to-black/95 shadow-[0_0_50px_rgba(129,140,248,0.12)]">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 text-primary/15"
              viewBox="0 0 200 200"
              fill="none"
            >
              <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
              <circle cx="100" cy="100" r="62" stroke="currentColor" strokeWidth="1" />
              <rect x="64" y="64" width="72" height="72" rx="12" stroke="currentColor" strokeWidth="1" />
              <path d="M100 12V38M100 162V188M12 100H38M162 100H188" stroke="currentColor" strokeWidth="1" />
            </svg>

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-5 border-b border-white/10">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                  <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                  STATUS: SEALED · AWAITING FIRST WITNESS
                </span>
                <span className="font-mono text-xs text-white/45">HATA · 2023–2026</span>
              </div>

              <div className="mb-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/45 mb-2">
                  Artifact Dossier
                </p>
                <p className="font-serif text-2xl sm:text-3xl text-white/95 tracking-tight">
                  Sealed Artifact — Bård Ionson
                </p>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="border-t border-white/10 pt-3">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-primary/90 mb-1">
                    Collection
                  </dt>
                  <dd className="text-white/85">Here/After The Art — Founding Collection</dd>
                </div>
                <div className="border-t border-white/10 pt-3">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-primary/90 mb-1">
                    Creation Window
                  </dt>
                  <dd className="text-white/85">2023–2026</dd>
                </div>
                <div className="border-t border-white/10 pt-3">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-primary/90 mb-1">
                    Artist Identity on Capsule
                  </dt>
                  <dd className="text-white/85">Anonymous Until Collected</dd>
                </div>
                <div className="border-t border-white/10 pt-3">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-primary/90 mb-1">
                    Title &amp; Contents
                  </dt>
                  <dd className="font-mono text-xs text-white/60 bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 mt-1">
                    [Sealed Until Unsealed by Collector]
                  </dd>
                </div>
                <div className="border-t border-white/10 pt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-primary/90 mb-1">
                      License
                    </dt>
                    <dd className="text-white/80">Personal &amp; Institutional Exhibition Rights</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-primary/90 mb-1">
                      Mint Pass
                    </dt>
                    <dd className="text-white/80">1 ETH via Here/After The Art</dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </header>

        {/* How the Time Capsule Works */}
        <section aria-labelledby="how-it-works-heading" className="mb-16">
          <div className="max-w-3xl mb-8">
            <p className="text-primary uppercase tracking-[0.2em] text-xs font-semibold mb-2">
              Architecture of the Capsule
            </p>
            <h2 id="how-it-works-heading" className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
              How the Time Capsule Works
            </h2>
            <p className="text-white/70 leading-relaxed">
              Here/After The Art asks invited artists to respond to a defining threshold in
              contemporary creativity—locking those perspectives on the blockchain while turning
              discovery into an act of patronage.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="glassmorphism rounded-2xl p-6 sm:p-7 border border-white/10">
                <p className="font-mono text-xs text-primary mb-3">{pillar.step}</p>
                <h3 className="text-xl font-bold text-white mb-3">{pillar.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Distinguished Artists Roster */}
        <section aria-labelledby="artists-roster-heading" className="mb-16 border-t border-white/10 pt-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-3xl">
              <p className="text-primary uppercase tracking-[0.2em] text-xs font-semibold mb-2">
                Founding Collection Roster
              </p>
              <h2 id="artists-roster-heading" className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
                Distinguished Artists in the Founding Collection
              </h2>
              <p className="text-white/70 leading-relaxed">
                Because each Time Capsule remains anonymous until collected, every acquisition draws
                from a shared international roster spanning major museum collections, auction houses,
                net-art pioneers, AI literature, and generative media.
              </p>
            </div>
            <a
              href={HATA_ARTISTS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-sm font-medium text-primary underline underline-offset-4 hover:text-white"
            >
              Full artist profiles on HATA ↗
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {featuredPeers.map((peer) => (
              <div key={peer.name} className="glassmorphism rounded-2xl p-5 border border-white/10">
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <h3 className="text-lg font-bold text-white">{peer.name}</h3>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-primary/85 shrink-0">
                    {peer.origin}
                  </span>
                </div>
                <p className="text-sm text-white/65 leading-relaxed">{peer.note}</p>
              </div>
            ))}
          </div>

          <div className="glassmorphism rounded-2xl p-6 border border-white/10">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-primary mb-3">
              Also Featured on the Here/After The Art Roster
            </p>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              {additionalArtists.join(" · ")} · and <strong className="text-white">Bård Ionson</strong>
            </p>
          </div>
        </section>

        {/* Follow the Unsealing + Mint Pass */}
        <section
          aria-labelledby="follow-unsealing-heading"
          className="glassmorphism rounded-3xl border border-primary/30 p-8 md:p-10 mb-16 bg-gradient-to-r from-primary/10 via-white/[0.02] to-transparent"
        >
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-2">
                Follow the Unsealing
              </p>
              <h2 id="follow-unsealing-heading" className="text-2xl sm:text-3xl font-serif font-normal text-white mb-3">
                Get notified when this Time Capsule opens
              </h2>
              <p className="text-white/70 leading-relaxed mb-6 max-w-xl">
                Join the studio list for announcements as the Here/After The Art Founding Collection
                unfolds—and to see Bård Ionson’s work the moment its collector unseals it.
              </p>
              <NewsletterForm />
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-primary mb-2">
                HATA Mint Pass · 1 ETH
              </p>
              <h3 className="text-xl font-bold text-white mb-2">Become a First Witness</h3>
              <p className="text-sm text-white/65 leading-relaxed mb-5">
                Collectors and institutions can explore the Time Capsule Mint Pass directly on
                Here/After The Art.
              </p>
              <a
                href={HATA_MINT_PASS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition-colors"
              >
                Explore HATA Mint Pass ↗
              </a>
            </div>
          </div>
        </section>

        {/* Credits & Footer */}
        <section aria-labelledby="hata-credits-heading" className="border-t border-white/10 pt-10 mb-10">
          <h2 id="hata-credits-heading" className="text-sm font-mono uppercase tracking-[0.18em] text-white/50 mb-3">
            Project Credits
          </h2>
          <p className="text-sm sm:text-base text-white/70 leading-relaxed max-w-3xl">
            <strong className="text-white">Here/After The Art</strong> was co-founded by{" "}
            <strong className="text-white">Richard Klocke</strong> and{" "}
            <strong className="text-white">Jana Kubátová</strong>, with curator{" "}
            <strong className="text-white">Michelle Rennerová</strong> and Web3 development and
            legal architecture by <strong className="text-white">Artiffine</strong>.
          </p>
        </section>

        <footer className="flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-8 text-sm">
          <Link
            href="/news/hereafter-the-art-founding-collection"
            className="text-primary hover:text-white underline underline-offset-4"
          >
            Read the studio announcement
          </Link>
          <Link href="/cv" className="text-primary hover:text-white underline underline-offset-4">
            CV and exhibitions
          </Link>
          <a
            href="mailto:Bard@bardIonson.com?subject=Here%2FAfter%20The%20Art"
            className="text-primary hover:text-white underline underline-offset-4"
          >
            Studio inquiries
          </a>
        </footer>
      </div>
    </article>
  );
}
