import { getAllArticles } from "@/lib/markdown";
import { SITE_NAME, SITE_URL, STUDIO_EMAIL, absoluteUrl } from "@/lib/site";

export const runtime = "nodejs";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822(dateStr: string): string {
  const parsed = new Date(dateStr);
  return Number.isNaN(parsed.getTime()) ? new Date().toUTCString() : parsed.toUTCString();
}

export async function GET() {
  const articles = getAllArticles().slice(0, 30);
  const feedUrl = absoluteUrl("/feed.xml");

  const itemsXml = articles
    .map((article) => {
      const link = absoluteUrl(`/news/${article.slug}`);
      return [
        "    <item>",
        `      <title>${escapeXml(article.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${escapeXml(toRfc822(article.date))}</pubDate>`,
        `      <description>${escapeXml(article.excerpt || article.title)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${SITE_NAME} — Studio News & Press`)}</title>
    <link>${escapeXml(SITE_URL)}</link>
    <description>${escapeXml("Studio news, exhibition announcements, artist writings, and press releases from Bård Ionson Studio.")}</description>
    <language>en-us</language>
    <managingEditor>${escapeXml(STUDIO_EMAIL)} (${escapeXml(SITE_NAME)})</managingEditor>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
