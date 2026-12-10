import { NextResponse } from "next/server";
import { studioWorks, works } from "@/app/collect/catalog";
import { selection } from "@/app/licensing/selection";
import primaryWorks from "@/data/primary-works.json";
import { FRANCISCO_CAROLINUM_GALLERY_URL, SAME_AS_LINKS, SITE_NAME, SITE_URL, STUDIO_EMAIL, absoluteUrl } from "@/lib/site";
import { PROJECT_MICROSITES } from "@/lib/microsites";

export const runtime = "nodejs";

function parseUsdPrice(priceText?: string): number | null {
  if (!priceText) return null;
  const match = priceText.match(/\$(\d[\d,]*)/);
  return match ? Number(match[1].replace(/,/g, "")) : null;
}

export async function GET() {
  const catalog = {
    artist: {
      name: SITE_NAME,
      canonicalUrl: SITE_URL,
      email: STUDIO_EMAIL,
      bio: "Generative artist and systems engineer based in Virginia creating art since 2012 and minting on-chain works since 2018.",
      permanentCollections: [
        { institution: "Bodleian Libraries, University of Oxford", work: "Battledore (2019)" },
        { institution: "Francisco Carolinum Museum, Linz, Austria", work: "Alternate Fires (from Painting with Fire)", galleryUrl: FRANCISCO_CAROLINUM_GALLERY_URL },
        { institution: "Museum of Crypto Art (MoCA)", work: "Selected works" },
        { institution: "Museum of Contemporary Digital Art (MoCDA)", work: "Selected works" },
      ],
      honors: [
        { year: 2026, title: "Finalist (Top 25 of ~2,000)", event: "Inaugural .ART Award", work: "Balloons In The Sky (with Jennifer Ionson)" },
        { year: 2025, title: "Emerging Artist Finalist", event: "Arab Bank Switzerland Digital Art Prize", work: "Vanishing Of The Genuine: Bone Flag" },
        { year: 2024, title: "Prize Winner (AI Category)", event: "We Love the Art, Optimism", work: "Spirit Of Fire" },
        { year: 2024, title: "Finalist with Distinction", event: "CONTACT ATTEMPT, Herbert W. Franke Foundation", work: "Arecibo Return" },
        { year: 2023, title: "Finalist", event: "Arab Bank Switzerland NFT Art Prize", work: "Future Is Where East & West Touch" },
      ],
      sameAs: SAME_AS_LINKS,
    },
    physicalWorks: works.map((work) => ({
      sku: work.sku,
      slug: work.slug,
      title: work.title,
      medium: work.medium,
      dimensions: work.dimensions ?? null,
      status: work.status,
      availability: work.availability,
      originSite: work.originSite ?? null,
      priceText: work.price ?? null,
      priceUsd: work.unitAmountCents ? work.unitAmountCents / 100 : parseUsdPrice(work.price),
      unitAmountCents: work.unitAmountCents ?? null,
      currency: work.unitAmountCents || parseUsdPrice(work.price) ? "USD" : null,
      description: work.story,
      url: absoluteUrl(`/collect/${work.slug}`),
      checkoutUrl: work.checkoutUrl ?? work.store ?? null,
      superrareUrl: work.store ?? null,
      images: work.pictures.map((p) => ({
        url: absoluteUrl(p.src),
        caption: p.caption,
      })),
    })),
    printAtHome: {
      title: "Nudes At The Beach 2",
      priceUsd: 25,
      currency: "USD",
      editionType: "Open edition digital download (personal printing)",
      formats: ["Square (6048 × 6048)", "Landscape 16:9 (6144 × 3456)", "Landscape 4:3 (6144 × 4608)"],
      url: absoluteUrl("/print-at-home"),
      checkoutUrl: "https://payhip.com/b/D43zs",
    },
    digitalPrimaryMarket: {
      pageUrl: absoluteUrl("/primary-market"),
      featuredWork: {
        title: "Tape T Is In The System",
        series: "SAGE Anomaly",
        galleryUrl: "https://spiral-bardionson.superrare.com/gallery",
        processUrl: absoluteUrl("/process/tape-t-is-in-the-system"),
      },
      count: primaryWorks.length,
      items: primaryWorks,
    },
    printLicensing: {
      pageUrl: absoluteUrl("/licensing"),
      inquiryEmail: STUDIO_EMAIL,
      series: selection.map((series) => ({
        id: series.id,
        title: series.title,
        credit: series.credit,
        workCount: series.works.length,
        works: series.works.map((w) => ({
          id: w.id,
          title: w.title,
          detail: w.detail,
        })),
      })),
    },
    inDevelopment: studioWorks.map(([title, description]) => ({ title, description })),
    installations: {
      pageUrl: absoluteUrl("/installations"),
      engagementModels: [
        "Single-Event Rental (1–3 days)",
        "Monthly Venue Placement / Revenue Share",
        "Rent-to-Own Pilot",
        "Outright Purchase / Permanent Acquisition",
      ],
      systems: [
        {
          title: "Balloons In The Sky",
          url: absoluteUrl("/balloons-in-the-sky"),
          offlineCapable: true,
          offlineNote: "Runs locally offline in print-only mode when NFT minting, customer email, and online digital copy features are disabled.",
        },
        {
          title: "Bones In The Sky",
          url: absoluteUrl("/projects/sky-bones"),
          offlineCapable: true,
          offlineNote: "Runs locally offline in print-only mode when NFT minting, customer email, and online digital copy features are disabled.",
        },
        {
          title: "Tape T Is In The System",
          url: absoluteUrl("/process/tape-t-is-in-the-system"),
          offlineCapable: false,
          offlineNote: "Requires active internet connection for live conversational AI and SuperRare minting.",
        },
      ],
    },
    processStudies: [
      { title: "Balloons In The Sky", url: absoluteUrl("/balloons-in-the-sky") },
      { title: "Bones In The Sky", url: absoluteUrl("/projects/sky-bones") },
      { title: "Painting With Fire", url: absoluteUrl("/process/painting-with-fire") },
      { title: "Tape T Is In The System", url: absoluteUrl("/process/tape-t-is-in-the-system") },
      { title: "Q7 Entity Display Scope", url: absoluteUrl("/process/q7-display-scope") },
      { title: "Soul Scroll / Holy Roller", url: absoluteUrl("/process/soul-scroll") },
    ],
    projectMicrosites: PROJECT_MICROSITES.map((site) => ({
      name: site.name,
      domain: site.domain,
      url: site.url,
      eyebrow: site.eyebrow,
      description: site.description,
      canonicalStoryUrl: absoluteUrl(site.storyPath),
      secondaryUrls: site.secondaryUrls?.map((s) => ({
        label: s.label,
        url: absoluteUrl(s.url),
      })) ?? [],
    })),
    agentEndpoints: {
      catalog: absoluteUrl("/api/agent/catalog"),
      storeInventory: absoluteUrl("/api/store/inventory"),
      pressKit: absoluteUrl("/press-kit"),
      x402Manifest: absoluteUrl("/.well-known/x402.json"),
      llmsTxt: absoluteUrl("/llms.txt"),
      llmsFullTxt: absoluteUrl("/llms-full.txt"),
      rssFeed: absoluteUrl("/feed.xml"),
      sitemap: absoluteUrl("/sitemap.xml"),
    },
  };

  return NextResponse.json(catalog, {
    headers: {
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
