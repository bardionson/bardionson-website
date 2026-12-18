import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { getExhibitionBySlug, getAllExhibitions } from '@/lib/exhibitions';
import { ExhibitionContent, ExhibitionVideos } from '@/components/ExhibitionContent';
import JsonLd from '@/components/JsonLd';
import { SITE_URL, absoluteUrl } from '@/lib/site';
import Link from 'next/link';

export async function generateStaticParams() {
    const exhibitions = getAllExhibitions();
    return exhibitions.map((ex) => ({
        slug: ex.slug,
    }));
}

function summarizeExhibition(content: string, venue?: string, year?: string): string {
    const clean = content
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/<[^>]+>/g, ' ')
        .replace(/[#*_`>-]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    if (clean) return clean.slice(0, 160);
    return [venue, year].filter(Boolean).join(' · ') || 'Exhibition by Bård Ionson.';
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
    const exhibition = getExhibitionBySlug(params.slug);
    if (!exhibition) return {};
    const description = exhibition.description || summarizeExhibition(exhibition.content, exhibition.venue, exhibition.year);
    const canonicalPath = `/exhibitions/${exhibition.mergedInto || exhibition.slug}`;
    return {
        title: `${exhibition.title} | Exhibitions | Bård Ionson`,
        description,
        alternates: { canonical: canonicalPath },
        openGraph: {
            title: `${exhibition.title} | Bård Ionson`,
            description,
            url: canonicalPath,
            ...(exhibition.image ? { images: [{ url: exhibition.image, alt: exhibition.title }] } : {}),
        },
        twitter: {
            card: "summary_large_image",
            creator: "@bardionson",
            title: `${exhibition.title} | Bård Ionson`,
            description,
            ...(exhibition.image ? { images: [{ url: exhibition.image, alt: exhibition.title }] } : {}),
        },
    };
}

export default function ExhibitionPage({ params }: { params: { slug: string } }) {
    const exhibition = getExhibitionBySlug(params.slug);

    if (!exhibition) {
        notFound();
    }

    if (exhibition.mergedInto) permanentRedirect(`/exhibitions/${exhibition.mergedInto}`);

    const exhibitionUrl = absoluteUrl(`/exhibitions/${exhibition.slug}`);
    const description = summarizeExhibition(exhibition.content, exhibition.venue, exhibition.year);
    const jsonLd: Record<string, unknown> = {
        "@context": "https://schema.org",
        "@type": "ExhibitionEvent",
        name: exhibition.title,
        url: exhibitionUrl,
        description,
        ...(exhibition.startDate || exhibition.year ? { startDate: exhibition.startDate || exhibition.year } : {}),
        ...(exhibition.venue ? { location: { "@type": "Place", name: exhibition.venue } } : {}),
        ...(exhibition.image ? { image: absoluteUrl(exhibition.image) } : {}),
        performer: { "@type": "Person", "@id": `${SITE_URL}/#artist`, name: "Bård Ionson" },
    };

    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl pt-32 min-h-screen">
            <JsonLd data={jsonLd} />
            <Link href="/exhibitions" className="inline-block mb-8 text-white/60 hover:text-white transition-colors">
                ← Back to Exhibitions
            </Link>

            <article className="prose prose-invert lg:prose-xl mx-auto prose-img:rounded-xl prose-a:text-primary">
                <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{exhibition.title}</h1>

                <div className="flex flex-wrap items-center gap-4 text-white/60 mb-8 border-b border-white/10 pb-8">
                    <span className="bg-white/5 border border-white/10 text-white/80 px-3 py-1 rounded-full text-sm">{exhibition.year}</span>
                    {exhibition.link && (
                        <a href={exhibition.link} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                            Visit Project Link
                        </a>
                    )}
                </div>

                {exhibition.image && !exhibition.content.includes(exhibition.image) && (
                    <img
                        src={exhibition.image}
                        alt={exhibition.title}
                        className="w-full h-auto rounded-xl mb-12 shadow-2xl"
                    />
                )}

                <div className="mt-8 prose-headings:font-bold prose-a:text-primary hover:prose-a:text-white prose-img:rounded-2xl">
                    <ExhibitionContent content={exhibition.content} title={exhibition.title} />
                    <ExhibitionVideos videos={exhibition.videos} />
                </div>
            </article>
        </div>
    );
}
