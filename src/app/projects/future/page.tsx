import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ExhibitionVideo from "./exhibition-video";

const originalArtwork = "https://ipfs.transientusercontent.xyz/ipfs/bafybeigirqbajl44kvarsbfppt4ynnrzt2fm3xzvusttsakorctw26p2ri/media";
const artworkRecord = "https://www.transient.xyz/nfts/ethereum/0x3c19c89855d32f80698415ca32ae0915fa8dea95/4";

export const metadata: Metadata = {
    title: "Future — Moments Of The Unknown | Bård Ionson",
    description: "Future, a collaboration between Justin Aversano and Bård Ionson. Polaroid portraits and imagined identities meet in a generative moving image, with exhibition film and installation photography.",
    alternates: { canonical: "https://www.bardionson.com/projects/future" },
    openGraph: {
        title: "Future — Moments Of The Unknown",
        description: "A collaboration between Justin Aversano and Bård Ionson, blending analog portraits with generated identities.",
        url: "https://www.bardionson.com/projects/future",
        images: [{ url: "https://www.bardionson.com/exhibition-art/node-occupy-future.webp", width: 1200, height: 1600, alt: "Installation view of Future" }],
    },
};

export default function FutureProjectPage() {
    return (
        <article className="container mx-auto px-4 py-16 md:py-20">
            <div className="max-w-6xl mx-auto">
                <Link href="/portfolio" className="text-primary hover:text-white underline underline-offset-4">Portfolio</Link>
                <header className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mt-8 mb-16">
                    <div>
                        <p className="text-primary uppercase tracking-widest text-sm mb-4">Project · Moments Of The Unknown</p>
                        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-white">Future</h1>
                        <p className="text-xl text-white/85 leading-relaxed mb-6">A collaboration by Justin Aversano and Bård Ionson.</p>
                        <p className="text-xl text-white/70 leading-relaxed">Real people and imagined identities meet in a continuously transforming portrait. Polaroid photography becomes the material for an artificial intelligence model, carrying a recorded moment into an uncertain future.</p>
                        <a href="#exhibition-film" className="inline-block mt-8 bg-primary hover:bg-primary-dark text-white rounded-full px-6 py-3 font-medium transition-colors">Watch the exhibition film</a>
                    </div>
                    <figure>
                        <Image src="/exhibition-art/node-occupy-future.webp" alt="Future installed on two adjoining faces of a large LED display, with a shifting portrait beside a field of digital color" width={1200} height={1600} priority sizes="(max-width: 1024px) 100vw, 50vw" className="w-full h-auto max-h-[680px] object-contain rounded-2xl" />
                        <figcaption className="text-sm text-white/60 mt-3 leading-relaxed">Installation view of <em>Future</em>. Photograph supplied by Bård Ionson.</figcaption>
                    </figure>
                </header>

                <section aria-labelledby="about-future" className="max-w-3xl mb-16">
                    <h2 id="about-future" className="text-3xl font-bold tracking-tight mb-6">Between the real and the imagined</h2>
                    <div className="space-y-5 text-lg text-white/70 leading-relaxed">
                        <p><em>Future</em> blends 366 Polaroids from Justin Aversano’s <em>Moments Of The Unknown</em> with more than 10,000 AI-generated portraits from <em>Atlas</em>. Through StyleGAN, photographed faces merge with people who have never existed.</p>
                        <p>The original artwork uses the latest Ethereum block hash at the moment it loads to choose a version. Its one-minute loops pair the changing portraits with AI-generated soundtracks prompted by the images.</p>
                        <p>The wider <em>Moments Of The Unknown</em> project follows Aversano’s year-long journey across seven continents through Super 8 portraits, Polaroids, and daily encounters. <em>Future</em> brings those encounters into the trilogy’s imagined future, alongside <em>Past</em> and <em>Present</em>.</p>
                    </div>
                    <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-white/10 py-6 mt-8">
                        <div><dt className="text-sm text-primary mb-1">Medium</dt><dd className="text-white/80">StyleGAN moving image</dd></div>
                        <div><dt className="text-sm text-primary mb-1">Format</dt><dd className="text-white/80">Square, 2048 × 2048</dd></div>
                        <div><dt className="text-sm text-primary mb-1">Loop</dt><dd className="text-white/80">One minute per version</dd></div>
                    </dl>
                    <div className="flex flex-wrap gap-x-6 gap-y-3 mt-6">
                        <a href={originalArtwork} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-white underline underline-offset-4">Open the generative artwork</a>
                        <a href={artworkRecord} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-white underline underline-offset-4">Artwork on Transient</a>
                    </div>
                </section>

                <section aria-labelledby="installation-photos-heading" className="mb-16">
                    <h2 id="installation-photos-heading" className="text-3xl font-bold tracking-tight mb-6">Installation photography</h2>
                    <figure className="max-w-xl">
                        <Image src="/future/thrift-shop-installation.webp" alt="Future installed on an LED cube beneath the skylights at Enter Through the Thrift Shop in New York" width={1012} height={1800} sizes="(max-width: 640px) 100vw, 576px" className="w-full h-auto rounded-2xl" />
                        <figcaption className="text-sm text-white/60 mt-3 leading-relaxed"><em>Future</em> at Enter Through the Thrift Shop, New York. Photograph supplied by Bård Ionson.</figcaption>
                    </figure>
                </section>

                <section id="exhibition-film" aria-labelledby="film-heading" className="scroll-mt-24 mb-16">
                    <h2 id="film-heading" className="text-3xl font-bold tracking-tight mb-4">Inside the exhibition</h2>
                    <p className="text-lg text-white/70 leading-relaxed max-w-3xl mb-6">A film by Bård Ionson documenting <em>Future</em> at <em>Enter Through the Thrift Shop</em> in Greenwich Village, New York.</p>
                    <ExhibitionVideo />
                    <div className="flex flex-wrap gap-x-6 gap-y-3 items-center mt-4">
                        <p className="text-sm text-white/60">Exhibition film · 5 minutes 22 seconds</p>
                        <a href="https://vimeo.com/1246943685" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-white underline underline-offset-4">Watch on Vimeo</a>
                    </div>
                </section>

                <section aria-labelledby="exhibitions-heading" className="max-w-4xl mb-16">
                    <h2 id="exhibitions-heading" className="text-3xl font-bold tracking-tight mb-6">Exhibition history</h2>
                    <ul className="divide-y divide-white/10 border-y border-white/10">
                        <li className="py-5"><h3 className="text-xl font-semibold mb-2">OCCUPY 2 · NODE</h3><p className="text-white/70 leading-relaxed mb-3">Palo Alto, California · November 27–29 and December 18–20, 2026</p><div className="flex flex-wrap gap-x-6 gap-y-3"><Link href="/exhibitions/node-occupy-2026" className="text-primary hover:text-white underline underline-offset-4">Exhibition details</Link><a href="https://nodefoundation.com/program/occupy" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-white underline underline-offset-4">Official NODE program</a></div></li>
                        <li className="py-5"><h3 className="text-xl font-semibold mb-2">Enter Through the Thrift Shop</h3><p className="text-white/70 leading-relaxed mb-3">60–62 East 11th Street, New York · November 11–26, 2026</p><p className="text-white/60 leading-relaxed mb-3">The wider exhibition was curated by Justin Aversano and Viktoria Nagibina, bringing paintings, film, photography, and generative media across seven floors.</p><div className="flex flex-wrap gap-x-6 gap-y-3"><Link href="/exhibitions/enter-through-the-thrift-shop-2026" className="text-primary hover:text-white underline underline-offset-4">Exhibition details</Link><a href="https://momentsoftheunknown.com/rsvp/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-white underline underline-offset-4">Official exhibition background</a></div></li>
                        <li className="py-5"><h3 className="text-xl font-semibold mb-2">NFC Summit</h3><p className="text-white/70">Lisbon, Portugal · 2026</p></li>
                        <li className="py-5"><h3 className="text-xl font-semibold mb-2">Glitch Gallery</h3><p className="text-white/70">Marfa, Texas · 2025</p></li>
                    </ul>
                </section>

                <footer className="flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-8">
                    <a href="https://momentsoftheunknown.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-white underline underline-offset-4">Moments Of The Unknown</a>
                    <Link href="/cv" className="text-primary hover:text-white underline underline-offset-4">CV and exhibitions</Link>
                    <a href="mailto:Bard@bardIonson.com?subject=Future%20project" className="text-primary hover:text-white underline underline-offset-4">Studio inquiries</a>
                </footer>
            </div>
        </article>
    );
}
