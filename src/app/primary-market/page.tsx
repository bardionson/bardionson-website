import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import PrimaryWorksGrid from "@/components/PrimaryWorksGrid";
import { studioInquiry } from "@/lib/navigation";

export const metadata: Metadata = {
    title: "Digital Art | Bård Ionson",
    description: "Explore digital artworks and editions by Bård Ionson, featuring Tape T Is In The System.",
    alternates: { canonical: "/primary-market" },
};

export default function PrimaryMarketPage() {
    return (
        <div className="container mx-auto px-4 py-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <Link href="/collect" className="inline-block mb-6 text-primary underline underline-offset-4">Collect</Link>
                    <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-white">Digital Art</h1>
                    <p className="text-xl text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
                        NFTs and editions offered by the studio and its galleries. Primary-market works are first sales by the artist.
                    </p>
                    <p className="mt-4 text-base text-white/60">Check the linked platform for current availability and pricing.</p>
                </div>

                <section aria-labelledby="featured-digital-art" className="glassmorphism rounded-3xl p-6 md:p-12 mb-20">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                        <div className="aspect-square relative bg-black/50 rounded-2xl overflow-hidden">
                            <Image src="https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/news/spiral-exhibition/q7-entity-display-scope.jpg"
                                alt="Q7 Entity Display Scope, a physical window into Tape T Is In The System" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain" />
                        </div>
                        <div className="space-y-6">
                            <p className="text-primary font-bold tracking-wider text-sm uppercase">Featured project · SAGE Anomaly</p>
                            <h2 id="featured-digital-art" className="text-3xl md:text-4xl font-bold">Tape T Is In The System</h2>
                            <p className="text-white/75 text-lg leading-relaxed">Conversations with The Entity become digital artworks in the SAGE Anomaly universe. Explore a growing gallery shaped by the dialogue between visitors and an AI presence.</p>
                            <p className="text-white/65 text-base leading-relaxed">The Q7 Entity Display Scope brings this world into a physical object. Explore the digital gallery or discover the companion display.</p>
                            <div className="flex flex-wrap gap-4">
                                <a href="https://spiral-bardionson.superrare.com/gallery" target="_blank" rel="noreferrer" className="inline-block bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-full font-medium transition-colors">Explore the Tape T gallery</a>
                                <Link href="/collect/q7-entity-display-scope" className="inline-block border border-white/25 hover:bg-white/10 px-6 py-3 rounded-full font-medium transition-colors">View the Display Scope</Link>
                            </div>
                            <div className="flex flex-wrap gap-x-6 gap-y-3"><Link href="/process/tape-t-is-in-the-system" className="inline-block text-primary underline underline-offset-4">How Tape T developed</Link><Link href="/news/spiral-exhibition" className="inline-block text-primary underline underline-offset-4">Read the exhibition story</Link></div>
                        </div>
                    </div>
                </section>
                <div className="mb-20"><PrimaryWorksGrid /></div>
                <div className="flex flex-wrap justify-center gap-6 pt-8 border-t border-white/10 text-base">
                    <Link href="/secondary-market" className="text-primary underline underline-offset-4">Browse collector resales</Link>
                    <a href={studioInquiry} className="text-primary underline underline-offset-4">Studio inquiries</a>
                </div>
            </div>
        </div>
    );
}
