import Link from "next/link";
import type { Metadata } from "next";
import PortfolioGrid from "./portfolio-grid";
import { portfolioWorks } from "./works";
import { getAllProjects } from "@/lib/projects";
import { PROJECT_MICROSITES } from "@/lib/microsites";

export const metadata: Metadata = {
    title: "Portfolio | Bård Ionson",
    description:
        "A curated selection of works by Bård Ionson exploring artificial intelligence, generative systems, photography, electronic objects, and blockchain provenance.",
    alternates: { canonical: "/portfolio" },
};

const excludedArchiveSlugs = new Set([
    "artist-portfolio",
    "home",
    "marketplace",
    "personal-use-nft-license",
    "sky-bones",
    "future",
    "we-are-anarchy-on-chains",
]);

export default function PortfolioPage() {
    const archiveProjects = getAllProjects().filter(
        (p) => p.title.trim().length > 0 && !excludedArchiveSlugs.has(p.slug),
    );

    return (
        <div className="container mx-auto px-4 py-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-white">
                    Portfolio
                </h1>
                <div className="flex flex-col items-start gap-6 mb-12">
                    <p className="text-xl text-white/70 font-light max-w-2xl">
                        Works moving between artificial intelligence, analog film, interactive installations,
                        custom ESP32 hardware, and on-chain provenance. Filter by medium or browse selected highlights.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <Link href="/collect" className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-full font-medium transition-colors whitespace-nowrap">
                            Collect Works
                        </Link>
                        <Link href="/licensing" className="glassmorphism hover:bg-white/10 text-white px-6 py-3 rounded-full font-medium transition-colors whitespace-nowrap">
                            Print Licensing
                        </Link>
                        <Link href="/public-art" className="glassmorphism hover:bg-white/10 text-white px-6 py-3 rounded-full font-medium transition-colors whitespace-nowrap">
                            Public Art
                        </Link>
                        <Link href="/cv" className="glassmorphism hover:bg-white/10 text-white px-6 py-3 rounded-full font-medium transition-all hover:scale-105 inline-flex items-center gap-2 whitespace-nowrap">
                            View Full CV &amp; Exhibitions →
                        </Link>
                    </div>
                </div>

                <PortfolioGrid works={portfolioWorks} />

                {/* Interactive Project Sites & Worlds */}
                <section id="worlds" aria-labelledby="worlds-title" className="mt-20 pt-12 border-t border-white/10 scroll-mt-24">
                    <div className="mb-8">
                        <h2 id="worlds-title" className="text-2xl md:text-3xl font-bold mb-2">
                            Interactive Project Sites &amp; Worlds
                        </h2>
                        <p className="text-white/55 text-sm max-w-2xl">
                            Dedicated web experiences, remix experiments, and installation portals built alongside the studio archive.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {PROJECT_MICROSITES.map((site) => (
                            <div key={site.domain} className="glassmorphism rounded-2xl p-6 flex flex-col justify-between gap-4 border border-white/10 hover:border-primary/40 transition-colors">
                                <div>
                                    <p className="text-xs font-mono uppercase tracking-wider text-primary mb-2">
                                        {site.eyebrow}
                                    </p>
                                    <h3 className="text-xl font-bold text-white mb-2">{site.name}</h3>
                                    <p className="text-sm text-white/65 leading-relaxed">{site.description}</p>
                                </div>
                                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                                    <a href={site.url} target="_blank" rel="noreferrer" className="text-primary font-medium hover:text-white underline underline-offset-4">
                                        {site.domain} ↗
                                    </a>
                                    <Link href={site.storyPath} className="text-white/75 hover:text-white underline underline-offset-4">
                                        {site.storyLabel} →
                                    </Link>
                                    {site.secondaryUrls?.map((extra) => (
                                        <a key={extra.url} href={extra.url} target={extra.url.startsWith("/") ? undefined : "_blank"} rel={extra.url.startsWith("/") ? undefined : "noreferrer"} className="text-xs text-white/55 hover:text-primary underline underline-offset-4">
                                            {extra.label} ↗
                                        </a>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Complete Project Archive */}
                <section aria-labelledby="project-archive-title" className="mt-20 pt-12 border-t border-white/10">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                        <div>
                            <h2 id="project-archive-title" className="text-2xl md:text-3xl font-bold mb-2">
                                Complete Project Archive
                            </h2>
                            <p className="text-white/55 text-sm">
                                Historical works, series notes, and studio experiments from the archive.
                            </p>
                        </div>
                        <Link href="/process" className="text-sm text-primary underline underline-offset-4 hover:text-white shrink-0">
                            Deep Process Case Studies →
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {archiveProjects.map((project) => (
                            <Link
                                key={project.slug}
                                href={`/projects/${project.slug}`}
                                className="glassmorphism rounded-2xl p-5 hover:border-primary/40 transition-colors group flex flex-col justify-between gap-2"
                            >
                                <span className="font-semibold text-white group-hover:text-primary transition-colors">
                                    {project.title}
                                </span>
                                <span className="text-xs text-white/45 group-hover:text-primary/80 transition-colors">
                                    Open project →
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>

                <section id="galleries" aria-labelledby="galleries-title" className="mt-20 pt-12 border-t border-white/10 scroll-mt-24">
                    <h2 id="galleries-title" className="text-2xl font-bold mb-8">Galleries and platforms</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        <a href="https://www.hashgallery.digital/" target="_blank" rel="noreferrer" className="glassmorphism rounded-2xl p-8 hover:border-primary/40 transition-all group">
                            <h3 className="text-xl font-bold group-hover:text-primary transition-colors mb-2">HASH Gallery</h3>
                            <p className="text-white/50 text-sm leading-relaxed">Represents Balloons In The Sky, an installation by Bård and Jennifer Ionson.</p>
                            <span className="inline-block mt-4 text-primary text-sm">hashgallery.digital →</span>
                        </a>
                        <a href="https://www.raster.art/artist/bard-ionson" target="_blank" rel="noreferrer" className="glassmorphism rounded-2xl p-8 hover:border-primary/40 transition-all group">
                            <h3 className="text-xl font-bold group-hover:text-primary transition-colors mb-2">Raster</h3>
                            <p className="text-white/50 text-sm leading-relaxed">Browse works across chains and marketplaces on Raster.</p>
                            <span className="inline-block mt-4 text-primary text-sm">raster.art →</span>
                        </a>
                        <a href="https://superrare.com/bardionson" target="_blank" rel="noreferrer" className="glassmorphism rounded-2xl p-8 hover:border-primary/40 transition-all group">
                            <h3 className="text-xl font-bold group-hover:text-primary transition-colors mb-2">SuperRare</h3>
                            <p className="text-white/50 text-sm leading-relaxed">Original works since 2018 — one of the earliest artists on the platform.</p>
                            <span className="inline-block mt-4 text-primary text-sm">superrare.com →</span>
                        </a>
                        <a href="https://originknown.io/artist/0x01cb023186cab05220554ee75b4d69921dd051f1" target="_blank" rel="noreferrer" className="glassmorphism rounded-2xl p-8 hover:border-primary/40 transition-all group">
                            <h3 className="text-xl font-bold group-hover:text-primary transition-colors mb-2">KnownOrigin Archive</h3>
                            <p className="text-white/50 text-sm leading-relaxed">Browse Bård Ionson’s works from the original KnownOrigin marketplace in the restored OriginKnown archive.</p>
                            <span className="inline-block mt-4 text-primary text-sm">originknown.io →</span>
                        </a>
                    </div>
                </section>
            </div>
        </div>
    );
}
