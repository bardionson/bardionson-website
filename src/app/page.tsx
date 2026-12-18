import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MuseumCollectionCredits } from "@/components/ArtistProfile";
import { alternateFires } from "@/app/process/painting-with-fire/media";
import { FRANCISCO_CAROLINUM_GALLERY_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bård Ionson — Fine Digital Art",
  description:
    "Bård Ionson — Generative AI, GAN, blockchain, and electronic installation artist. Held in the permanent collections of the Bodleian Libraries at Oxford and Francisco Carolinum Museum; 2026 .ART Award finalist.",
  alternates: { canonical: "/" },
};

const featuredWorks = [
  {
    src: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/bone-flag.jpg",
    title: "Vanishing Of The Genuine: Bone Flag",
    year: "2024",
    width: 2048,
    height: 1152,
    href: "/projects/sky-bones",
    action: "Explore series →",
  },
  {
    src: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/color-magic-planets.png",
    title: "Color Magic Planets",
    year: "2022",
    width: 1536,
    height: 1536,
    href: "/projects/color-magic",
    action: "Explore project →",
  },
  {
    src: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/desolation-of-empire.jpg",
    title: "Desolation Of Empire",
    year: "2024",
    width: 1024,
    height: 1024,
    href: "/portfolio",
    action: "View in portfolio →",
  },
  {
    src: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/naked-flames.jpg",
    title: "Naked Flames",
    year: "2024",
    width: 600,
    height: 338,
    href: "/news/why-fire-and-nakedness",
    action: "Read studio notes →",
  },
  {
    src: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/nudes-at-the-beach.jpg",
    title: "Nudes At The Beach",
    year: "2019",
    width: 1000,
    height: 1000,
    href: "/print-at-home",
    action: "Print at Home · $25 →",
    badge: "Print at Home · $25",
  },
  {
    src: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/redwood-forest.jpg",
    title: "From The Redwood Forest",
    year: "2022",
    width: 576,
    height: 1024,
    href: "/california",
    action: "Explore California →",
  },
  {
    src: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/sg3-seed.png",
    title: "Painting With Fire",
    year: "2023",
    width: 1024,
    height: 1024,
    href: "/process/painting-with-fire",
    action: "Read case study →",
  },
  {
    src: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/bones-in-the-sky.png",
    title: "Bones In The Sky",
    year: "2025",
    width: 930,
    height: 620,
    href: "/projects/sky-bones",
    action: "Read case study →",
  },
  {
    src: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/signed.jpg",
    title: "Signed Edition",
    year: "2025",
    width: 1024,
    height: 1024,
    href: "/collect",
    action: "Collect works →",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section with Background Art */}
      <section className="relative min-h-[90svh] flex flex-col items-center justify-center gap-12 py-16 md:gap-16 md:py-20 overflow-hidden">
        {/* Hero background image */}
        <Image
          src="https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/1778794988036-Digital-Anomaly.jpg"
          alt="Balloons In The Sky by Bård and Jennifer Ionson"
          fill
          className="object-cover opacity-90"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050510]/20 via-[#050510]/20 to-[#050510]/80 z-10" />

        <div className="container relative z-20 px-4 flex flex-col items-center text-center [text-shadow:0_2px_4px_rgba(0,0,0,0.8)]">
          <div className="mb-6 font-serif text-3xl md:text-4xl text-indigo-200 font-medium tracking-wide">
            Bård Ionson
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 text-white">
            Art in the Age of <br />
            <span className="text-indigo-200">Simulated Reality</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mb-10 font-normal">
            <MuseumCollectionCredits includeWorks={false} />{' '}
            Creating art since 2012. Entered the NFT space in 2018 with SuperRare.
            Creator of Color Magic Planets, The 8, and Naked Flames.
            Exposing the distortions between realities through AI, GANs, and human perception.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/portfolio"
              className="glassmorphism hover:bg-white/10 text-white px-8 py-4 rounded-full font-medium transition-all hover:scale-105 active:scale-95"
            >
              Explore Portfolio
            </Link>
            <Link
              href="/collect"
              className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-medium transition-all hover:scale-105 active:scale-95"
            >
              Collect Works
            </Link>
          </div>
        </div>
      </section>

      <aside className="border-b border-white/10 bg-white/[0.035]" aria-labelledby="site-award-title">
        <div className="container mx-auto flex max-w-6xl items-center gap-4 px-4 py-4 sm:gap-5 sm:px-6">
          <Image
            src="/awards/art-award-2026-finalist-red.svg"
            alt=""
            width={64}
            height={64}
            unoptimized
            className="h-14 w-14 shrink-0 sm:h-16 sm:w-16"
          />
          <div className="flex min-w-0 flex-1 flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
            <div>
              <p id="site-award-title" className="text-sm font-semibold text-white sm:text-base">2026 .ART Award finalists</p>
              <p className="mt-1 text-sm leading-relaxed text-white/65">Bård and Jennifer Ionson were named among 25 finalists from ~2,000 submissions for the work and creative process documented at bardionson.art.</p>
            </div>
            <Link href="/news/art-award-2026-finalists" className="shrink-0 text-sm font-medium text-primary underline underline-offset-4 hover:text-white">
              Finalist announcement →
            </Link>
          </div>
        </div>
      </aside>

      {/* Recognition & Provenance Strip */}
      <section className="border-b border-white/10 bg-white/[0.02]" aria-label="Recognition and museum provenance">
        <div className="container mx-auto max-w-6xl px-4 py-3.5 sm:px-6 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-white/65">
          <p className="leading-relaxed">
            <span className="text-white/90 font-medium">Collections &amp; Honors:</span>{" "}
            Bodleian Libraries (Oxford) · Francisco Carolinum Museum (Linz) · 2026 .ART Award Finalist · 2024 Optimism AI Art Prize Winner · Arab Bank Switzerland Finalist (2023 &amp; 2025)
          </p>
          <Link href="/cv#honors" className="shrink-0 text-primary underline underline-offset-4 hover:text-white">
            Full recognition →
          </Link>
        </div>
      </section>

      <aside className="border-b border-white/10 bg-white/[0.025]" aria-labelledby="hata-callout-title">
        <div className="container mx-auto flex max-w-6xl items-center gap-4 px-4 py-4 sm:gap-5 sm:px-6">
          <div
            aria-hidden="true"
            className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border border-primary/40 bg-black/50 text-center sm:h-16 sm:w-16"
          >
            <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-white">HATA</span>
            <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-primary">Sealed</span>
          </div>
          <div className="flex min-w-0 flex-1 flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <p id="hata-callout-title" className="text-sm font-semibold text-white sm:text-base">
                  Here/After The Art — Founding Collection
                </p>
                <span className="rounded-full border border-primary/40 bg-primary/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary">
                  Sealed Time Capsule
                </span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-white/65">
                Bård Ionson is featured alongside Sasha Stiles, Yoshi Sodeoka, Osinachi, Mark Amerika, Emi Kusano, and Frederik De Wilde; his capsule remains sealed until claimed by its first witness.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-4 text-sm font-medium">
              <Link href="/projects/hereafter-the-art" className="text-primary underline underline-offset-4 hover:text-white">
                View sealed dossier →
              </Link>
              <a
                href="https://www.hereaftertheart.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 underline underline-offset-4 hover:text-white"
              >
                Here/After The Art ↗
              </a>
            </div>
          </div>
        </div>
      </aside>

      <section className="container mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:py-16" aria-labelledby="tape-title">
        <div>
          <p className="mb-4 text-sm font-medium text-primary">Bård Ionson · ./spiral, New York</p>
          <h2 id="tape-title" className="max-w-xl font-serif text-4xl leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Tape T Is In The System
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">
            At <em>./spiral</em>, visitors talked with The Entity, an AI that makes and mints art on SuperRare. The handheld <strong className="font-semibold text-white">Q7 Entity Display Scope</strong> brings that encounter beyond the gallery.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4">
            <a href="https://spiral-bardionson.superrare.com/" className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
              Talk with The Entity
            </a>
            <Link href="/process/tape-t-is-in-the-system" className="text-sm font-semibold text-primary underline underline-offset-4 hover:text-white">
              Explore Tape T →
            </Link>
            <Link href="/process/q7-display-scope" className="text-sm font-semibold text-primary underline underline-offset-4 hover:text-white">
              Meet the Q7 Display Scope →
            </Link>
            <Link href="/installations" className="text-sm font-semibold text-white/80 underline underline-offset-4 hover:text-white">
              Host an installation →
            </Link>
          </div>
        </div>
        <figure>
          <div className="relative mx-auto aspect-square w-full max-w-[460px] overflow-hidden rounded-2xl border border-white/10 bg-black lg:ml-auto lg:mr-0">
            <Image
              src="/tape-q7-process/tape-t-gallery-visitor.webp"
              alt="A gallery visitor leans toward the round Q7 Entity Display Scope beside a screen showing geometric artwork"
              fill
              className="object-cover object-[center_54%]"
              sizes="(min-width: 1024px) 460px, (min-width: 540px) 460px, calc(100vw - 32px)"
            />
          </div>
          <figcaption className="mx-auto mt-3 max-w-[460px] text-sm text-white/60 lg:ml-auto lg:mr-0">A visitor meets The Entity at ./spiral, New York.</figcaption>
        </figure>
      </section>

      <section className="container mx-auto max-w-6xl px-4 pb-8 sm:px-6 sm:pb-12" aria-labelledby="balloons-title">
        <div className="grid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div className="px-5 py-6 sm:p-8 md:order-2 md:px-10">
            <p className="mb-2 text-sm font-medium text-primary">Bård and Jennifer Ionson · NFC Summit, Lisbon</p>
            <h2 id="balloons-title" className="font-serif text-3xl tracking-tight text-white sm:text-4xl">Balloons In The Sky</h2>
            <p className="mt-3 text-base leading-relaxed text-white/75">
              Photographs by Bård and Jennifer Ionson at the Albuquerque Balloon Fiesta became the starting point for a changing stream of images. Visitors in Lisbon pressed a button to choose a moment and took it home as a print and an NFT.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              <Link href="/balloons-in-the-sky" className="text-primary underline underline-offset-4 hover:text-white">
                How Balloons In The Sky was made →
              </Link>
              <Link href="/installations" className="text-white/80 underline underline-offset-4 hover:text-white">
                Rent or acquire this installation →
              </Link>
            </div>
          </div>
          <div className="relative aspect-[16/9] bg-black md:order-1 md:aspect-auto md:min-h-64 md:self-stretch">
            <Image
              src="https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/IMG_5111%20copy.jpg"
              alt="The Balloons In The Sky display and its red button at NFC Summit in Lisbon"
              fill
              className="object-cover"
              sizes="(min-width: 1152px) 498px, (min-width: 768px) 44vw, calc(100vw - 32px)"
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10 md:py-14" aria-labelledby="print-at-home-title">
        <div className="glassmorphism rounded-3xl border-primary/30 p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8 bg-gradient-to-r from-primary/10 to-transparent">
          <div className="max-w-2xl">
            <p className="text-primary text-xs font-semibold uppercase tracking-[0.2em] mb-3">Print at Home · Available now</p>
            <h2 id="print-at-home-title" className="text-3xl md:text-4xl font-bold tracking-tight mb-3">Download art. Print it your way.</h2>
            <p className="text-white/65 leading-relaxed">Nudes At The Beach 2 · $25 for three high-resolution formats. Download the artwork and print at home or with your favorite print shop.</p>
          </div>
          <Link href="/print-at-home" className="shrink-0 rounded-full bg-primary hover:bg-primary-dark px-6 py-3 font-medium transition-colors text-center">Explore Print at Home →</Link>
        </div>
      </section>

      {/* Ways to Collect & Host */}
      <section className="py-16 container mx-auto px-4 border-t border-white/5" aria-labelledby="ways-to-collect-title">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
            <div>
              <h2 id="ways-to-collect-title" className="text-3xl md:text-4xl font-bold mb-2">Ways to Collect &amp; Host</h2>
              <p className="text-white/55">From $25 digital print editions to handheld hardware, framed Polaroids, and event installations.</p>
            </div>
            <Link href="/collect" className="text-primary hover:text-white underline underline-offset-4 text-sm shrink-0">
              Browse all collecting options →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <Link href="/print-at-home" className="glassmorphism rounded-2xl p-6 hover:border-primary/40 transition-colors group">
              <p className="text-xs font-mono uppercase tracking-wider text-primary mb-2">$25 USD · Payhip</p>
              <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors mb-2">Print at Home</h3>
              <p className="text-sm text-white/65 leading-relaxed">Three high-resolution formats of <em>Nudes At The Beach 2</em> ready to print yourself.</p>
            </Link>
            <Link href="/collect/q7-entity-display-scope" className="glassmorphism rounded-2xl p-6 hover:border-primary/40 transition-colors group">
              <p className="text-xs font-mono uppercase tracking-wider text-primary mb-2">$550 USD · Hardware</p>
              <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors mb-2">Q7 Display Scope</h3>
              <p className="text-sm text-white/65 leading-relaxed">Handheld ESP32 art object with voice, touch, art clocks, and The Entity.</p>
            </Link>
            <Link href="/collect#physical" className="glassmorphism rounded-2xl p-6 hover:border-primary/40 transition-colors group">
              <p className="text-xs font-mono uppercase tracking-wider text-primary mb-2">$2,400 – $4,000+</p>
              <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors mb-2">Framed Originals</h3>
              <p className="text-sm text-white/65 leading-relaxed">Oil on canvas, UV-framed 20×24 Polaroids, and signed archival prints.</p>
            </Link>
            <Link href="/installations" className="glassmorphism rounded-2xl p-6 hover:border-primary/40 transition-colors group">
              <p className="text-xs font-mono uppercase tracking-wider text-primary mb-2">Events &amp; Venues</p>
              <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors mb-2">Host an Installation</h3>
              <p className="text-sm text-white/65 leading-relaxed">Rent or acquire <em>Balloons</em>, <em>Bones</em> (offline-ready), or <em>Tape T</em>.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Critical & Collector Voices */}
      <section className="py-16 container mx-auto px-4 border-t border-white/5" aria-labelledby="voices-title">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
            <h2 id="voices-title" className="text-2xl md:text-3xl font-bold">Critical &amp; Collector Voices</h2>
            <div className="flex flex-wrap gap-5 text-sm">
              <Link href="/about" className="text-primary underline underline-offset-4 hover:text-white">About the Artist →</Link>
              <Link href="/press-kit" className="text-primary underline underline-offset-4 hover:text-white">Press Kit &amp; Jury Dossier →</Link>
              <Link href="/cv" className="text-white/70 underline underline-offset-4 hover:text-white">Full CV →</Link>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <blockquote className="glassmorphism rounded-2xl p-6 flex flex-col justify-between gap-4">
              <p className="text-sm text-white/80 leading-relaxed italic">
                &ldquo;…he builds images that turn some of the annoying variability infecting traditional GANs into powerful visions that demand attention and introspection and won’t let go.&rdquo;
              </p>
              <footer className="text-xs text-white/55">
                <strong className="text-white not-italic block">Lawrence Lee</strong>
                Artist &amp; collector
              </footer>
            </blockquote>
            <blockquote className="glassmorphism rounded-2xl p-6 flex flex-col justify-between gap-4">
              <p className="text-sm text-white/80 leading-relaxed italic">
                &ldquo;Bard is a pioneer in his field, a master of his technique and a talented artist.&rdquo;
              </p>
              <footer className="text-xs text-white/55">
                <strong className="text-white not-italic block">Benoit Couty</strong>
                Founder, Museum of Crypto Art (MoCA)
              </footer>
            </blockquote>
            <blockquote className="glassmorphism rounded-2xl p-6 flex flex-col justify-between gap-4">
              <p className="text-sm text-white/80 leading-relaxed italic">
                &ldquo;His production is extensive, and this latest series perfectly reflects his systematic approach to the art practice.&rdquo;
              </p>
              <footer className="text-xs text-white/55">
                <strong className="text-white not-italic block">Mattia Cuttini</strong>
                Artist &amp; collector
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Featured Works Gallery */}
      <section className="py-20 container mx-auto px-4 border-t border-white/5">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Works</h2>
            <p className="text-white/50">Selected pieces from the studio.</p>
          </div>
          <Link href="/portfolio" className="text-primary hover:text-primary-dark hover:underline underline-offset-4 mt-4 md:mt-0 transition-colors">
            View Full Portfolio →
          </Link>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {featuredWorks.map((work) => (
            <Link
              key={work.title}
              href={work.href}
              className="group relative block overflow-hidden rounded-2xl glassmorphism hover:border-primary/40 transition-all break-inside-avoid focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4"
            >
              <Image
                src={work.src}
                alt={work.title}
                width={work.width}
                height={work.height}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 block"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              {work.badge && (
                <span className="absolute top-3 right-3 rounded-full bg-black/75 border border-primary/40 px-3 py-1 text-xs font-medium text-primary backdrop-blur-sm">
                  {work.badge}
                </span>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <h3 className="font-bold text-white text-lg">{work.title}</h3>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <p className="text-white/65 text-sm">{work.year}</p>
                  <span className="text-xs font-medium text-primary">{work.action}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* The Simulation Trilogy */}
      <section className="py-20 container mx-auto px-4 border-t border-white/5">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The Simulation Trilogy</h2>
            <p className="text-white/50">A three-part series exploring elevation, memory, and simulated reality.</p>
          </div>
          <Link href="/process" className="text-primary hover:text-primary-dark hover:underline underline-offset-4 mt-4 md:mt-0 transition-colors">
            Explore Process Studies →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/process/painting-with-fire" className="group glassmorphism rounded-2xl overflow-hidden hover:border-primary/30 transition-all">
            <div className="relative aspect-video">
              <Image
                src="https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/sg3-seed.png"
                alt="Painting With Fire"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
            <div className="p-6">
              <p className="text-xs text-white/40 mb-1">Part I</p>
              <h3 className="text-xl font-bold group-hover:text-primary transition-colors">Painting With Fire</h3>
            </div>
          </Link>
          <Link href="/projects/sky-bones" className="group glassmorphism rounded-2xl overflow-hidden hover:border-primary/30 transition-all">
            <div className="relative aspect-video">
              <Image
                src="https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/bones-in-the-sky.png"
                alt="Bones In The Sky"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
            <div className="p-6">
              <p className="text-xs text-white/40 mb-1">Part II</p>
              <h3 className="text-xl font-bold group-hover:text-primary transition-colors">Bones In The Sky</h3>
            </div>
          </Link>
          <Link href="/balloons-in-the-sky" className="group glassmorphism rounded-2xl overflow-hidden hover:border-primary/30 transition-all">
            <div className="relative aspect-video">
              <Image
                src="/balloons-case-study/jennifer-img_4587.webp"
                alt="Balloons In The Sky"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
            <div className="p-6">
              <p className="text-xs text-white/40 mb-1">Part III</p>
              <h3 className="text-xl font-bold group-hover:text-primary transition-colors">Balloons In The Sky</h3>
            </div>
          </Link>
        </div>
      </section>

      {/* Current Exhibitions */}
      <section className="py-20 container mx-auto px-4 border-t border-white/5">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Recent Exhibitions</h2>
            <p className="text-white/50">Where to find Bård&apos;s work globally and digitally.</p>
          </div>
          <Link href="/exhibitions" className="text-primary hover:text-primary-dark hover:underline underline-offset-4 mt-4 md:mt-0 transition-colors">
            View All Exhibitions →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          <Link href="/exhibitions/spiral-superrare-2026" className="glassmorphism rounded-2xl overflow-hidden group hover:border-primary/50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4">
            <div className="relative aspect-video">
              <Image src="https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/news/spiral-exhibition/q7-entity-display-scope.jpg" alt="Q7 Entity Display Scope from Tape T Is In The System" fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">Tape T Is In The System</h3>
              <p className="text-sm text-white/60">./spiral · Fondazione Aversano</p>
              <p className="text-sm text-white/50 mt-1">New York · September 3–10, 2026</p>
            </div>
          </Link>
          <Link href="/exhibitions/bones-in-the-sky-marfa" className="glassmorphism rounded-2xl overflow-hidden group hover:border-primary/50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4">
            <div className="relative aspect-video">
              <Image src="https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/bones-in-the-sky.png" alt="Bones In The Sky" fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">Bones In The Sky — Marfa</h3>
              <p className="text-sm text-white/50">Oct 16 – 19, 2025</p>
              <p className="text-xs text-white/40 mt-1">Art Blocks Weekend</p>
            </div>
          </Link>
          <Link href="/exhibitions/arab-bank-switzerland-digital-art-prize-2025" className="glassmorphism rounded-2xl overflow-hidden group hover:border-primary/50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4">
            <div className="relative aspect-video">
              <Image src="https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/bone-flag.jpg" alt="ABS Digital Art Prize" fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">ABS Digital Art Prize</h3>
              <p className="text-sm text-white/50">Arab Bank Switzerland • Lisbon</p>
              <p className="text-xs text-white/40 mt-1">June 4–5, 2025</p>
            </div>
          </Link>
          <a href="https://www.expanded.art/exhibitions/reimagine-tomorrow-ai-biennale" target="_blank" rel="noreferrer" className="glassmorphism rounded-2xl overflow-hidden group hover:border-primary/50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4">
            <div className="relative aspect-video">
              <Image src="https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/naked-flames.jpg" alt="REIMAGINE TOMORROW" fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">REIMAGINE TOMORROW</h3>
              <p className="text-sm text-white/50">AI Biennale, Essen</p>
              <p className="text-xs text-white/40 mt-1">Nov 17–24, 2024</p>
            </div>
          </a>
        </div>
      </section>

      {/* Museum Collections */}
      <section className="py-20 container mx-auto px-4 border-t border-white/5">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Permanent Museum Collections</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
          <Link href="/news/oxford-university-nft" className="glassmorphism rounded-2xl p-6 text-center hover:border-primary/50 transition-colors group">
            <h3 className="font-bold group-hover:text-primary transition-colors">Bodleian Library</h3>
            <p className="text-sm text-white/50 mt-1">Oxford University</p>
            <p className="text-xs text-white/30 mt-1 italic">Battledore</p>
          </Link>
          <div className="glassmorphism rounded-2xl p-6 text-center">
            <h3 className="font-bold">Francisco Carolinum Museum</h3>
            <p className="text-sm text-white/50 mt-1">Museum, Linz</p>
            <Link href="/process/painting-with-fire#alternate-fires" aria-label="Read about Alternate Fires" className="mx-auto mt-3 block max-w-[11rem] overflow-hidden rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
              <Image
                src={alternateFires.src}
                alt={alternateFires.alt}
                width={alternateFires.width}
                height={alternateFires.height}
                sizes="176px"
                className="h-auto w-full"
              />
            </Link>
            <p className="text-xs text-white/60 mt-1 italic">Alternate Fires (Painting with Fire)</p>
            <Link href="/exhibitions/francisco-carolinum-2026" className="mt-3 block text-sm text-primary underline underline-offset-4 hover:text-white">Current exhibition (2026–27)</Link>
            <a href={FRANCISCO_CAROLINUM_GALLERY_URL} className="mt-2 block text-sm text-primary underline underline-offset-4 hover:text-white">View the Sovrn gallery</a>
            <a href="https://x.com/ooeculture/status/2000913855791149466" target="_blank" rel="noreferrer" className="mt-2 block text-xs text-white/65 underline underline-offset-4 hover:text-white">Museum announcement</a>
          </div>
          <a href="https://www.cryptovoxels.com/play?coords=E@148W,125N" target="_blank" rel="noreferrer" className="glassmorphism rounded-2xl p-6 text-center hover:border-primary/50 transition-colors group">
            <h3 className="font-bold group-hover:text-primary transition-colors">Museum of Crypto Art</h3>
            <p className="text-sm text-white/50 mt-1">Paris MoCA</p>
          </a>
          <a href="https://app.museumofcryptoart.com/collection/the-permanent-collection" target="_blank" rel="noreferrer" className="glassmorphism rounded-2xl p-6 text-center hover:border-primary/50 transition-colors group">
            <h3 className="font-bold group-hover:text-primary transition-colors">Museum of Crypto Art</h3>
            <p className="text-sm text-white/50 mt-1">NY MOCA</p>
          </a>
          <a href="https://www.mocda.org/artists/b%C3%A5rd-ionson" target="_blank" rel="noreferrer" className="glassmorphism rounded-2xl p-6 text-center hover:border-primary/50 transition-colors group">
            <h3 className="font-bold group-hover:text-primary transition-colors">MoCDA</h3>
            <p className="text-sm text-white/50 mt-1">Museum of Contemporary Digital Art</p>
          </a>
        </div>
      </section>
    </div>
  );
}
