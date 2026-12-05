import Link from "next/link";
import type { Metadata } from "next";

import { getBardIonsonArt } from '@/lib/data-source';
import { enrichAndSortCollections } from '@/lib/collection-utils';
import Gallery from '@/components/Gallery';

export const metadata: Metadata = {
  title: "Collector Resales | Bård Ionson",
  description: "Explore Bård Ionson artworks held by collectors and follow marketplace links for current resale listings.",
  alternates: { canonical: "/secondary-market" },
};

// Use ISR (Incremental Static Regeneration) to revalidate the cache exactly once per hour.
// This prevents hitting OpenSea/Alchemy API limits on every request while keeping data fresh.
export const revalidate = 3600;

export default async function SecondaryMarketPage() {
    const grouped = await getBardIonsonArt();
    const collections = enrichAndSortCollections(grouped);

    return (
        <div className="container mx-auto px-4 py-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="max-w-7xl mx-auto">
                <Link href="/collect" className="inline-block mb-8 text-primary underline underline-offset-4">Collect</Link>
                <div className="text-center mb-16 relative">
                    <div className="absolute inset-0 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

                    <h1 className="relative z-10 text-5xl md:text-6xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-white">
                        Collector Resales
                    </h1>

                    <p className="relative z-10 text-xl text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
                        Explore minted works held by collectors. Secondary-market sales are resales by existing owners; appearing here does not mean a work is listed for sale. Check the marketplace for current listings and prices.
                    </p>
                </div>

                <section id="fire-and-bone" aria-labelledby="fire-and-bone-title" className="relative z-10 scroll-mt-24 glassmorphism rounded-3xl p-6 md:p-8 mb-12 grid md:grid-cols-2 gap-8 items-center">
                    <video src="https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/projects/Bard_Ionson-FireAndBone-sm.mp4" controls muted loop playsInline preload="metadata" aria-label="Fire and Bone artwork preview" className="w-full rounded-2xl" />
                    <div>
                        <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-3">Secondary market only</p>
                        <h2 id="fire-and-bone-title" className="text-3xl font-bold mb-4">Fire and Bone</h2>
                        <p className="text-white/75 text-lg leading-relaxed mb-6">Released with Hash Gallery as part of Double Take #1. The primary release has ended. Future purchases are through collector resales; check the marketplace for current listings.</p>
                        <a href="https://verse.works/series/fire-and-bone-by-bard-ionson" target="_blank" rel="noreferrer" className="text-primary underline underline-offset-4 hover:text-white">View editions on Verse</a>
                    </div>
                </section>

                <div className="relative z-10">
                    <Gallery initialCollections={collections} />
                </div>
            </div>
        </div>
    );
}
