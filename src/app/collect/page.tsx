import { ArtistBio, ArtistStatement } from "@/components/ArtistProfile";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { works, studioWorks } from "./catalog";
import "./collect.css";
import { studioInquiry } from "@/lib/navigation";
import { StudioInquiryForm } from "@/components/forms/StudioInquiryForm";

export const metadata: Metadata = {
  title: "Collect | Bård Ionson",
  description: "Collect physical art, digital works, print-at-home editions, and explore print licensing by Bård Ionson.",
  alternates: { canonical: "/collect" },
};

export default function CollectPage() {
  return <div className="collect">
    <header className="collect-head"><h1>Collect</h1>
      <nav aria-label="Browse the collection"><a href="#physical">Physical Art</a><a href="#downloads">Print at Home</a><a href="#studio">In the studio</a><a href="#bio">Artist bio &amp; statement</a></nav>
    </header>
    <p className="collect-intro">Original artworks, digital editions, and ways to bring art into your home or collection. Contact the studio for help choosing a work.</p>
    <nav className="collect-options" aria-label="Ways to collect">
      <a href="#physical" className="collect-option"><h2>Physical Art</h2><p>Paintings, Polaroids, prints, and electronic art objects.</p></a>
      <Link href="/primary-market" className="collect-option"><h2>Digital Art</h2><p>NFTs and editions offered by the studio and its galleries.</p></Link>
      <Link href="/print-at-home" className="collect-option"><h2>Print at Home</h2><p>Download artwork to print yourself or with your preferred print shop.</p></Link>
      <Link href="/secondary-market" className="collect-option"><h2>Collector Resales</h2><p>Explore works held by collectors and check marketplace listings.</p></Link>
      <Link href="/licensing" className="collect-option"><h2>Print Licensing</h2><p>Discuss reproducing selected works for a business or publishing project.</p></Link>
      <Link href="/installations" className="collect-option"><h2>Host or Acquire Installations</h2><p>Rent interactive installations for events or acquire a permanent system for your venue.</p></Link>
    </nav>
    <section id="physical"><h2>Physical Art</h2>
      <div className="work-grid">{works.map(work => <Link key={work.slug} href={`/collect/${work.slug}`} className="work-card">
        <div className="art-mat"><Image src={work.pictures[0].src} alt={work.pictures[0].caption} width={900} height={675} sizes="(max-width: 700px) 100vw, 50vw" /></div>
        <div className="work-line"><h3>{work.title}</h3></div>
        <p>{[work.medium, work.dimensions].filter(Boolean).join(" · ")}</p><small>{[work.price, work.status].filter(Boolean).join(" · ")}</small>
      </Link>)}</div>
    </section>
    <section id="downloads"><h2>Print at Home</h2>
      <Link href="/print-at-home" className="download-card"><Image src="/print-previews/nudes-at-the-beach-2.jpg" alt="Square composition of Nudes At The Beach 2" width={1000} height={1000} sizes="(max-width: 700px) 100vw, 360px" />
      <div><small>Personal-use digital download · $25 USD</small><h3>Nudes At The Beach 2</h3>
      <p>Three compositions to print yourself or take to your preferred print shop.</p><b>View artwork and print options</b></div></Link>
    </section>
    <section id="studio"><h2>In the studio</h2><p className="intro">Display objects and video sculptures in development.</p>
      <dl className="studio-list">{studioWorks.map(([title, description]) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>
      <div className="mt-8">
        <StudioInquiryForm
          heading="Join the waitlist & studio edition interest"
          description="Interested in the upcoming Color E-Ink ESP32 frame, signed photo-paper prints, or Instax/Polaroid studio proof packs? Tell the studio what you’d like to collect."
          topicOptions={[
            "Color E-Ink ESP32 Art Frame (Waitlist)",
            "Signed Photo-Paper Prints (Balloons / Bones / Fire / Smoke)",
            "Instax / Polaroid Studio Proof Pack",
            "Commission / Installation Rental",
            "General Studio Inquiry",
          ]}
          submitLabel="Join waitlist / inquire"
        />
      </div>
    </section>
    <section className="collect-contact" aria-labelledby="studio-inquiries"><h2 id="studio-inquiries">Studio inquiries</h2>
      <p>For artwork availability, shipping, or help starting a collection, <a href={studioInquiry}>contact the studio</a>.</p>
      <p>Already a collector? <Link href="/collectors">Visit the Collectors Vault</Link>.</p>
    </section>
    <div className="max-w-3xl"><ArtistBio /><ArtistStatement /><Link href="/cv" className="underline underline-offset-4">View the full CV</Link></div>
  </div>;
}
