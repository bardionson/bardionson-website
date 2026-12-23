import { NextResponse } from 'next/server';
import { getAllArticles } from '@/lib/markdown';
import { getAllProjects } from '@/lib/projects';
import { getAllExhibitions } from '@/lib/exhibitions';
import { works } from '@/app/collect/catalog';

export interface SearchItem {
    type: 'news' | 'project' | 'exhibition';
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    url: string;
}

const curatedPages: SearchItem[] = [
    { type: "project", slug: "invisible-canon-research", title: "The Invisible Canon — Artist Research", excerpt: "Artist directory, career timelines, exhibition connections and institutional contexts. Public research preview.", date: "2026-12-23", url: "/research" },
    {
        type: 'project',
        slug: 'balloons-in-the-sky',
        title: 'Balloons In The Sky — Case Study',
        excerpt: 'With Jennifer Ionson. 2026 .ART Award Finalist interactive StyleGAN installation at NFC Summit Lisbon.',
        date: '2026',
        url: '/balloons-in-the-sky',
    },
    {
        type: 'project',
        slug: 'tape-t-is-in-the-system',
        title: 'Tape T Is In The System — Process',
        excerpt: 'SAGE Anomaly live AI agent installation at ./spiral in New York where The Entity creates and mints art.',
        date: '2026',
        url: '/process/tape-t-is-in-the-system',
    },
    {
        type: 'project',
        slug: 'q7-display-scope',
        title: 'Q7 Entity Display Scope — Process',
        excerpt: 'Handheld ESP32 round AMOLED art display with touch, voice, art clocks, and Wi-Fi-responsive imagery.',
        date: '2026',
        url: '/process/q7-display-scope',
    },
    {
        type: 'project',
        slug: 'painting-with-fire-process',
        title: 'Painting With Fire — Process',
        excerpt: 'Simulation Trilogy Part I: DCGAN, Pix2Pix, and StyleGAN history in fire and Alternate Fires.',
        date: '2024',
        url: '/process/painting-with-fire',
    },
    {
        type: 'project',
        slug: 'soul-scroll-process',
        title: 'Soul Scroll / Holy Roller — Process',
        excerpt: 'From the 2017 wooden Twitter prayer machine to the 2022 Ethereum and metal installation at CADAF NYC.',
        date: '2022',
        url: '/process/soul-scroll',
    },
    {
        type: 'project',
        slug: 'california',
        title: 'California Collection',
        excerpt: 'Over 2,000 family road-trip photographs transformed through StyleGAN2 moving images.',
        date: '2022',
        url: '/california',
    },
    {
        type: 'project',
        slug: 'future',
        title: 'Future — Moments Of The Unknown',
        excerpt: 'Collaboration with Justin Aversano blending 366 Polaroids with 10,000+ AI-generated portraits.',
        date: '2026',
        url: '/projects/future',
    },
    {
        type: 'project',
        slug: 'sky-bones',
        title: 'Bones In The Sky — Case Study',
        excerpt: 'Simulation Trilogy Part II: bone photographs, StyleGAN stream, Marfa installation, and archival prints.',
        date: '2025',
        url: '/projects/sky-bones',
    },
    {
        type: 'project',
        slug: 'we-are-anarchy-on-chains',
        title: 'We Are Anarchy On Chain(s)',
        excerpt: 'On-chain generative art across Ethereum, Bitcoin, Polygon, and Optimism.',
        date: '2024',
        url: '/projects/we-are-anarchy-on-chains',
    },
    {
        type: 'project',
        slug: 'print-at-home',
        title: 'Print at Home — Digital Downloads',
        excerpt: 'Nudes At The Beach 2 ($25 USD) high-resolution digital formats to print at home or a print shop.',
        date: '2026',
        url: '/print-at-home',
    },
    {
        type: 'project',
        slug: 'licensing',
        title: 'Print Licensing',
        excerpt: 'Selected generative and photographic series available for commercial and publishing print licensing.',
        date: '2026',
        url: '/licensing',
    },
    {
        type: 'project',
        slug: 'installations',
        title: 'Host or Acquire an Installation',
        excerpt: 'Rent, place, or purchase Balloons In The Sky, Bones In The Sky, or Tape T Is In The System for events, venues, or permanent collections.',
        date: '2026',
        url: '/installations',
    },
    {
        type: 'news',
        slug: 'press-kit',
        title: 'Press Kit & Jury Dossier',
        excerpt: 'Approved bios, museum collections, honors, press quotes, CV PDFs, and press-ready visuals for curators and juries.',
        date: '2026',
        url: '/press-kit',
    },
];

export async function GET() {
    const news: SearchItem[] = getAllArticles().map((a) => ({
        type: 'news',
        slug: a.slug,
        title: a.title,
        excerpt: a.excerpt || '',
        date: a.date,
        url: `/news/${a.slug}`,
    }));

    const dedicatedSlugs = new Set(['future', 'sky-bones', 'we-are-anarchy-on-chains']);
    const projects: SearchItem[] = getAllProjects()
        .filter((p) => !dedicatedSlugs.has(p.slug) && p.title.trim().length > 0)
        .map((p) => ({
            type: 'project',
            slug: p.slug,
            title: p.title,
            excerpt: p.content.replace(/[#!\[\]()*_`>-]/g, '').slice(0, 150),
            date: p.date,
            url: `/projects/${p.slug}`,
        }));

    const collectItems: SearchItem[] = works.map((w) => ({
        type: 'project',
        slug: `collect-${w.slug}`,
        title: `Collect: ${w.title}`,
        excerpt: [w.medium, w.price, w.status].filter(Boolean).join(' · '),
        date: '2026',
        url: `/collect/${w.slug}`,
    }));

    const exhibitions: SearchItem[] = getAllExhibitions()
        .filter((e) => !e.mergedInto)
        .map((e) => ({
            type: 'exhibition',
            slug: e.slug,
            title: e.title,
            excerpt: e.venue || e.content.replace(/[#!\[\]()*_`>-]/g, '').slice(0, 150),
            date: e.year,
            url: `/exhibitions/${e.slug}`,
        }));

    const seenUrls = new Set<string>();
    const items = [...curatedPages, ...collectItems, ...news, ...projects, ...exhibitions].filter((item) => {
        if (seenUrls.has(item.url)) return false;
        seenUrls.add(item.url);
        return true;
    });

    return NextResponse.json(items, {
        headers: { 'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400' },
    });
}
