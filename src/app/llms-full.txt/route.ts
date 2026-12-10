import { works } from "@/app/collect/catalog";
import { selection } from "@/app/licensing/selection";
import { portfolioWorks } from "@/app/portfolio/works";
import { getAllExhibitions } from "@/lib/exhibitions";
import { getAllArticles } from "@/lib/markdown";
import { PROJECT_MICROSITES } from "@/lib/microsites";
import { FRANCISCO_CAROLINUM_GALLERY_URL, SITE_URL, STUDIO_EMAIL, absoluteUrl } from "@/lib/site";

export const runtime = "nodejs";

export async function GET() {
  const articles = getAllArticles().slice(0, 25);
  const exhibitions = getAllExhibitions()
    .filter((ex) => !ex.mergedInto)
    .slice(0, 25);

  const lines: string[] = [
    "# Bård Ionson — Complete Studio & Portfolio Index (llms-full.txt)",
    "",
    "> Bård Ionson is a Virginia-based generative artist and systems engineer creating art since 2012 and minting on-chain since 2018. His work bridges photography, analog 35mm and large-format Polaroid film, custom AI/GAN models, ESP32 hardware, and Ethereum/Bitcoin smart contracts.",
    "",
    `- Canonical Website: ${SITE_URL}`,
    `- Studio Inquiries: ${STUDIO_EMAIL}`,
    `- JSON Catalog (Free): ${absoluteUrl("/api/agent/catalog")}`,
    `- x402 Paid Archive Manifest: ${absoluteUrl("/.well-known/x402.json")}`,
    `- RSS Feed: ${absoluteUrl("/feed.xml")}`,
    `- XML Sitemap: ${absoluteUrl("/sitemap.xml")}`,
    "",
    "## Permanent Museum Collections",
    "- **Bodleian Libraries, University of Oxford**: *Battledore* (2019), first NFT to enter the Weston Library collection (with physical artifact).",
    `- **Francisco Carolinum Museum, Linz, Austria**: *Alternate Fires* (from *Painting with Fire*). [Sovrn gallery](${FRANCISCO_CAROLINUM_GALLERY_URL}).`,
    "- **Museum of Crypto Art (MoCA)** & **Museum of Contemporary Digital Art (MoCDA)**: Selected works.",
    "",
    "## Honors & Awards",
    "- **2026**: Finalist (Top 25 of ~2,000), Inaugural .ART Award — *Balloons In The Sky* (with Jennifer Ionson)",
    "- **2025**: Emerging Artist Finalist, Arab Bank Switzerland Digital Art Prize — *Vanishing Of The Genuine: Bone Flag*",
    "- **2024**: Prize Winner (AI Category), We Love the Art, Optimism — *Spirit Of Fire*",
    "- **2024**: Finalist with Distinction, CONTACT ATTEMPT, Herbert W. Franke Foundation — *Arecibo Return*",
    "- **2023**: Finalist, Arab Bank Switzerland NFT Art Prize — *Future Is Where East & West Touch*",
    "",
    "## Available Works to Collect",
    `- Collection Overview: ${absoluteUrl("/collect")}`,
    `- Press Kit & Jury Dossier (bios, provenance, honors, press visuals, PDFs): ${absoluteUrl("/press-kit")}`,
    ...works.map((w) => {
      const details = [w.medium, w.dimensions, w.price, w.status].filter(Boolean).join(" · ");
      return `- **${w.title}** (${details}): ${absoluteUrl(`/collect/${w.slug}`)} — ${w.story}`;
    }),
    `- **Print at Home — Nudes At The Beach 2** (Open edition digital download, Square / 16:9 / 4:3, $25 USD via Payhip): ${absoluteUrl("/print-at-home")}`,
    `- **Print Licensing** (${selection.map((s) => s.title).join(", ")}): ${absoluteUrl("/licensing")}`,
    `- **Host or Acquire Installations** (Event rentals, monthly placements, rent-to-own, and outright purchase for Balloons In The Sky & Bones In The Sky [configurable for offline print-only or online] and Tape T Is In The System [internet required]): ${absoluteUrl("/installations")}`,
    `- **Digital Primary Market**: ${absoluteUrl("/primary-market")}`,
    `- **Collector Resales (Secondary Market)**: ${absoluteUrl("/secondary-market")}`,
    "",
    "## Interactive Project Microsites & Worlds",
    ...PROJECT_MICROSITES.map((site) => {
      const extras = site.secondaryUrls?.map((s) => `${s.label}: ${absoluteUrl(s.url)}`).join(" | ");
      return `- **${site.name}** (${site.url}) — ${site.description} Hub page: ${absoluteUrl(site.storyPath)}${extras ? ` (${extras})` : ""}`;
    }),
    "",
    "## Portfolio Works & Medium Passages",
    ...portfolioWorks.map(
      (w) =>
        `- **${w.title}** [${w.tags.join(", ")}] (${w.passage}) — ${absoluteUrl(w.link)} — ${w.description}`,
    ),
    "",
    "## Process Case Studies",
    `- Balloons In The Sky (Simulation Trilogy, Part III): ${absoluteUrl("/balloons-in-the-sky")}`,
    `- Bones In The Sky (Simulation Trilogy, Part II): ${absoluteUrl("/projects/sky-bones")}`,
    `- Painting With Fire (Simulation Trilogy, Part I): ${absoluteUrl("/process/painting-with-fire")}`,
    `- Tape T Is In The System (SAGE Anomaly / ./spiral): ${absoluteUrl("/process/tape-t-is-in-the-system")}`,
    `- Q7 Entity Display Scope (ESP32 hardware): ${absoluteUrl("/process/q7-display-scope")}`,
    `- Soul Scroll / Holy Roller (2017–2022): ${absoluteUrl("/process/soul-scroll")}`,
    "",
    "## Recent Exhibitions (Selected 25)",
    ...exhibitions.map(
      (ex) =>
        `- **${ex.title}** (${ex.year}${ex.venue ? ` · ${ex.venue}` : ""}): ${absoluteUrl(`/exhibitions/${ex.slug}`)}`,
    ),
    "",
    "## Recent Studio News & Press (Selected 25)",
    ...articles.map(
      (a) => `- **${a.title}** (${a.date}): ${absoluteUrl(`/news/${a.slug}`)} — ${a.excerpt}`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
