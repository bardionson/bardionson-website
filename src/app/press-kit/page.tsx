import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { alternateFires } from "@/app/process/painting-with-fire/media";
import { FRANCISCO_CAROLINUM_GALLERY_URL, STUDIO_EMAIL, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Press Kit & Jury Dossier | Bård Ionson",
  description:
    "Curatorial and press dossier for Bård Ionson: approved biographies, museum provenance, international honors (including 2026 .ART Award Finalist), press quotes, CV downloads, and high-resolution press visuals.",
  alternates: { canonical: "/press-kit" },
  openGraph: {
    title: "Press Kit & Jury Dossier | Bård Ionson",
    description:
      "Approved bios, museum collections, awards, press voices, and downloadable documentation for curators, journalists, and award juries.",
    url: "/press-kit",
    images: [
      {
        url: "/balloons-case-study/jennifer-img_4587.webp",
        width: 1600,
        height: 1067,
        alt: "Balloons In The Sky by Bård and Jennifer Ionson",
      },
    ],
  },
};

const honors = [
  { year: "2026", title: "Finalist (Top 25 of ~2,000 applications)", event: "Inaugural .ART Award", work: "Balloons In The Sky (with Jennifer Ionson)" },
  { year: "2025", title: "Emerging Artist Finalist", event: "Arab Bank Switzerland Digital Art Prize", work: "Vanishing Of The Genuine: Bone Flag" },
  { year: "2024", title: "Prize Winner (AI Category)", event: "We Love the Art, Optimism", work: "Spirit Of Fire" },
  { year: "2024", title: "Finalist with Distinction", event: "CONTACT ATTEMPT, Herbert W. Franke Foundation", work: "Arecibo Return (Planetarium Hamburg, Bochum & Deutsches Museum)" },
  { year: "2023", title: "Finalist", event: "Arab Bank Switzerland NFT Art Prize", work: "Future Is Where East & West Touch" },
];

const quotes = [
  {
    quote: "…he builds images that turn some of the annoying variability infecting traditional GANs into powerful visions that demand attention and introspection and won’t let go.",
    author: "Lawrence Lee",
    role: "Artist & collector",
  },
  {
    quote: "Bard is a pioneer in his field, a master of his technique and a talented artist.",
    author: "Benoit Couty",
    role: "Founder, Museum of Crypto Art (MoCA)",
  },
  {
    quote: "His production is extensive, and this latest series perfectly reflects his systematic approach to the art practice.",
    author: "Mattia Cuttini",
    role: "Artist & collector",
  },
];

const pressVisuals = [
  {
    title: "Balloons In The Sky — Source Photograph",
    src: "/balloons-case-study/jennifer-img_4587.webp",
    credit: "Bård & Jennifer Ionson · Photograph © Jennifer Ionson",
    caption: "Albuquerque International Balloon Fiesta launch field before dawn.",
  },
  {
    title: "Balloons In The Sky — Lisbon Installation",
    src: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/IMG_5111%20copy.jpg",
    credit: "Bård & Jennifer Ionson · HASH Gallery, NFC Summit Lisbon, 2026",
    caption: "Interactive 75-inch StyleGAN display and physical red capture button.",
  },
  {
    title: "Tape T Is In The System & Q7 Scope",
    src: "/tape-q7-process/tape-t-gallery-visitor.webp",
    credit: "Bård Ionson · ./spiral, Fondazione Aversano, New York, 2026",
    caption: "Gallery visitor conversing with The Entity via the handheld Q7 Entity Display Scope.",
  },
  {
    title: "Fountain #405 — Framed Large-Format Polaroid",
    src: "/collect-art/fountain-framed.jpg",
    credit: "Bård Ionson · 22 × 35 in Polaroid, UV-framed",
    caption: "GAN artwork brought back into analog physical film with SuperSense.",
  },
  {
    title: "Faces In The Cloud — Oil on Canvas",
    src: "/collect-art/faces_in_the_cloud-bard_ionson.jpg",
    credit: "Bård Ionson · 24 × 24 in oil on canvas, ARTificial 2019",
    caption: "Neural network portrait translated back into oil painting.",
  },
  {
    title: "Bones In The Sky",
    src: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/bones-in-the-sky.png",
    credit: "Bård Ionson · Art Blocks Weekend, Marfa, 2025",
    caption: "The Simulation Trilogy, Part II — 35mm film & StyleGAN desert bone stream.",
  },
];

export default function PressKitPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-16 md:py-20">
      <Link href="/about" className="text-sm text-white/60 hover:text-white transition-colors">
        ← About Bård Ionson
      </Link>

      <header className="mt-8 mb-14">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">
          Curatorial, Press &amp; Contest Dossier
        </p>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tighter mb-5 bg-clip-text text-transparent bg-gradient-to-r from-primary to-white">
          Press Kit &amp; Jury Dossier
        </h1>
        <p className="text-lg sm:text-xl text-white/75 leading-relaxed max-w-3xl">
          Approved biographies, museum provenance, international honors, press quotes, and downloadable
          documentation for journalists, curators, exhibition partners, and competition juries.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="/Bard_Ionson_CV_2026.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-primary hover:bg-primary-dark px-5 py-2.5 text-sm font-semibold text-white transition-colors"
          >
            2026 Full CV (PDF) ↗
          </a>
          <a
            href="/licensing/Bard_Ionson_Selected_CV.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/25 hover:bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition-colors"
          >
            Selected CV (PDF) ↗
          </a>
          <a
            href="https://www.inthesky.art/images/Balloons_In_The_Sky_Spec_Sheet.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/25 hover:bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition-colors"
          >
            Installation Spec Sheet (PDF) ↗
          </a>
        </div>
      </header>

      <section aria-labelledby="bios-title" className="mb-16 space-y-6">
        <h2 id="bios-title" className="text-3xl font-serif">Approved Artist Biographies</h2>

        <div className="glassmorphism rounded-2xl p-6 sm:p-8 border border-white/10">
          <p className="text-xs font-mono uppercase tracking-wider text-primary mb-3">Short Bio (~50 words)</p>
          <p className="text-white/80 leading-relaxed">
            Bård Ionson is a Virginia-based generative artist and systems engineer creating art since 2012 and minting on-chain since 2018.
            His work bridges photography, custom AI/GAN models, electronic hardware, and blockchain provenance, and is held in the permanent collections
            of the Bodleian Libraries at Oxford and the Francisco Carolinum Museum in Linz.
          </p>
        </div>

        <div className="glassmorphism rounded-2xl p-6 sm:p-8 border border-white/10">
          <p className="text-xs font-mono uppercase tracking-wider text-primary mb-3">Medium Bio (~150 words)</p>
          <p className="text-white/80 leading-relaxed">
            Born in Denver, Colorado, and based in Virginia, Bård Ionson works across generative AI, photography, 35mm and Polaroid film,
            code, painting, and custom electronic installations. Drawn toward oscilloscope and electronic art after encountering Nam June Paik’s
            <em> Internet Dwellers</em> around 2012, he trained his first neural network on his own oscilloscope work in 2018 and became an early
            SuperRare and Art Blocks artist. His works are held in the permanent collections of the Bodleian Libraries at the University of Oxford
            (<em>Battledore</em>, the library’s first NFT) and the Francisco Carolinum Museum in Linz, Austria (<a href={FRANCISCO_CAROLINUM_GALLERY_URL} className="underline underline-offset-4 hover:text-white"><em>Alternate Fires</em></a>). In 2026,
            Bård and Jennifer Ionson were named among 25 finalists from nearly 2,000 applications for the inaugural .ART Award for their interactive
            installation <em>Balloons In The Sky</em>.
          </p>
        </div>

        <div className="glassmorphism rounded-2xl p-6 sm:p-8 border border-white/10">
          <p className="text-xs font-mono uppercase tracking-wider text-primary mb-3">Extended Practice Statement</p>
          <div className="space-y-4 text-white/80 leading-relaxed">
            <p>
              I am drawn to the space between things: the familiar and the strange, the physical and the imagined, the moment we see and the one we remember.
              By architecting custom GPU systems alongside analog photography, film, oil painting, ESP32 hardware, and smart contracts, my practice moves
              images across physical, electronic, and digital worlds—capturing the subtle distortions that appear with each passage.
            </p>
            <p>
              Recent public works focus on audience choice as a creative act. In <em>The Simulation Trilogy</em>—spanning <em>Painting With Fire</em>,
              <em> Bones In The Sky</em>, and <em>Balloons In The Sky</em> (with Jennifer Ionson)—custom generative models trained on original studio
              photography produce continuous streams of imagery until a visitor presses a button to freeze a single moment onto archival paper and on-chain provenance.
              In <em>Tape T Is In The System</em> and the handheld <em>Q7 Entity Display Scope</em>, eight years of science-fiction worldbuilding
              (<em>SAGE Anomaly</em>) evolve into conversational AI systems that generate and collect art alongside their audience.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="provenance-honors-title" className="mb-16 grid gap-8 md:grid-cols-2">
        <div className="glassmorphism rounded-2xl p-6 sm:p-8 border border-white/10">
          <h2 id="provenance-honors-title" className="text-2xl font-serif mb-5">Permanent Collections</h2>
          <ul className="space-y-4 text-sm text-white/75 leading-relaxed">
            <li><strong className="text-white">Bodleian Libraries, University of Oxford</strong> — <em>Battledore</em> (2019), first NFT to enter the Weston Library collection (with physical artifact).</li>
            <li className="flex items-start gap-4">
              <div>
                <strong className="text-white">Francisco Carolinum Museum, Linz</strong> — <em>Alternate Fires</em>, from <em>Painting with Fire</em> (exhibited in <em>3 Blockchains, One Collection</em>, 2026–27). <a href={FRANCISCO_CAROLINUM_GALLERY_URL} className="text-primary underline underline-offset-4 hover:text-white">View the Sovrn gallery</a>.
              </div>
              <Link href="/process/painting-with-fire#alternate-fires" aria-label="Read about Alternate Fires" className="w-20 shrink-0 overflow-hidden rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:w-24">
                <Image
                  src={alternateFires.src}
                  alt={alternateFires.alt}
                  width={alternateFires.width}
                  height={alternateFires.height}
                  sizes="(min-width: 640px) 96px, 80px"
                  className="h-auto w-full"
                />
              </Link>
            </li>
            <li><strong className="text-white">Museum of Crypto Art (MoCA)</strong> — Paris &amp; New York Permanent Collections.</li>
            <li><strong className="text-white">MoCDA</strong> — Museum of Contemporary Digital Art.</li>
          </ul>
        </div>

        <div className="glassmorphism rounded-2xl p-6 sm:p-8 border border-white/10">
          <h2 className="text-2xl font-serif mb-5">Selected Honors (2023–2026)</h2>
          <ul className="space-y-3 text-sm text-white/75">
            {honors.map((h) => (
              <li key={h.event + h.year} className="border-b border-white/10 pb-3 last:border-0 last:pb-0">
                <span className="font-mono text-primary mr-2">{h.year}</span>
                <strong className="text-white">{h.title}</strong> · {h.event}
                <span className="block text-xs text-white/55 mt-0.5 italic">{h.work}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="press-voices-title" className="mb-16">
        <h2 id="press-voices-title" className="text-3xl font-serif mb-6">Critical &amp; Collector Voices</h2>
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          {quotes.map((item) => (
            <blockquote key={item.author} className="glassmorphism rounded-2xl p-6 border border-white/10 flex flex-col justify-between gap-4">
              <p className="text-sm text-white/80 leading-relaxed italic">&ldquo;{item.quote}&rdquo;</p>
              <footer className="text-xs text-white/55">
                <strong className="text-white not-italic block">{item.author}</strong>
                {item.role}
              </footer>
            </blockquote>
          ))}
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <a href="https://whitewall.art/art/art-award-2026-meet-the-25-finalists/" target="_blank" rel="noreferrer" className="text-primary underline underline-offset-4 hover:text-white">
            Whitewall: .ART Award 2026 Finalists ↗
          </a>
          <a href="https://www.einpresswire.com/article/959829188/twenty-five-artists-named-finalists-in-the-inaugural-art-award" target="_blank" rel="noreferrer" className="text-primary underline underline-offset-4 hover:text-white">
            EIN Presswire: Inaugural .ART Award Announcement ↗
          </a>
          <Link href="/news" className="text-white/80 underline underline-offset-4 hover:text-white">
            All News &amp; Press →
          </Link>
        </div>
      </section>

      <section aria-labelledby="visuals-title" className="mb-16">
        <h2 id="visuals-title" className="text-3xl font-serif mb-3">Press-Approved Visuals</h2>
        <p className="text-sm text-white/60 mb-8">
          Please include the listed credit line with editorial or jury reproductions. Higher-resolution exhibition stills are available on request.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pressVisuals.map((vis) => (
            <figure key={vis.title} className="glassmorphism rounded-2xl overflow-hidden border border-white/10 flex flex-col">
              <div className="relative aspect-[4/3] bg-black/40">
                <Image
                  src={vis.src}
                  alt={vis.caption}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-4 flex flex-col flex-1 justify-between gap-2 text-xs">
                <div>
                  <p className="font-semibold text-white text-sm mb-1">{vis.title}</p>
                  <p className="text-white/65 leading-relaxed">{vis.caption}</p>
                  <p className="text-white/45 mt-1.5">{vis.credit}</p>
                </div>
                <a
                  href={absoluteUrl(vis.src)}
                  target="_blank"
                  rel="noreferrer"
                  className="pt-2 text-primary underline underline-offset-4 hover:text-white"
                >
                  Open full image ↗
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="glassmorphism rounded-2xl p-6 sm:p-8 border border-primary/30 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-serif text-white mb-2">Press, Curatorial &amp; Jury Inquiries</h2>
          <p className="text-sm text-white/70">
            For interviews, high-resolution press files, or exhibition &amp; installation loans, contact{" "}
            <a href={`mailto:${STUDIO_EMAIL}`} className="text-primary underline underline-offset-4 hover:text-white">
              {STUDIO_EMAIL}
            </a>
            .
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link href="/installations" className="rounded-full bg-primary hover:bg-primary-dark px-5 py-2.5 text-sm font-semibold text-white transition-colors">
            Host an Installation
          </Link>
          <Link href="/cv" className="rounded-full border border-white/25 hover:bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition-colors">
            View Full CV
          </Link>
        </div>
      </section>
    </div>
  );
}
