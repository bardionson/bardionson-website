import { load } from "cheerio";
import { absoluteUrl, SITE_URL, STUDIO_EMAIL } from "@/lib/site";

const unsubscribeUrl = "{{{RESEND_UNSUBSCRIBE_URL}}}";
const categories: Record<string, string> = {
  news: "Studio news",
  exhibitions: "Exhibition",
  projects: "Project",
  process: "Process",
};

export function publishedDispatchPaths(sitemap: string): string[] {
  const xml = load(sitemap, { xml: true });
  if (!xml("urlset").length) throw new Error("Publication sitemap is invalid.");
  const paths = new Set<string>();
  for (const location of xml("urlset > url > loc").toArray()) {
    const url = new URL(xml(location).text().trim());
    if (url.origin !== SITE_URL || url.search || url.hash) continue;
    const route = url.pathname.match(/^\/([a-z]+)\/[a-z0-9][a-z0-9._-]*\/?$/);
    if (route && Object.hasOwn(categories, route[1])) {
      paths.add(url.pathname.replace(/\/$/, ""));
    }
  }
  const published = Array.from(paths).sort();
  if (!published.some((path) => path.startsWith("/news/"))) {
    throw new Error("Publication sitemap has no news pages.");
  }
  return published;
}

export function readDispatchPage(html: string, path: string) {
  const page = load(html);
  const title = (page("main h1").first().text() || page("title").first().text())
    .replace(/\s+/g, " ")
    .trim();
  if (!title) throw new Error("Publication title is missing.");
  const excerpt = page('meta[name="description"]')
    .first()
    .attr("content")
    ?.trim();
  return { path, title, excerpt };
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"'{}]/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
        "{": "&#123;",
        "}": "&#125;",
      })[character]!,
  );
}

export function studioDispatchMessage(
  page: ReturnType<typeof readDispatchPage>,
  address: string,
) {
  const link = absoluteUrl(page.path);
  const category = categories[page.path.split("/")[1]];
  return {
    name: "Studio Dispatch / " + page.path,
    subject: "Studio Dispatch — " + page.title,
    replyTo: STUDIO_EMAIL,
    html:
      "<p>Studio Dispatch · Bård Ionson</p>" +
      "<p>" +
      escapeHtml(category) +
      "</p>" +
      "<h1>" +
      escapeHtml(page.title) +
      "</h1>" +
      (page.excerpt ? "<p>" + escapeHtml(page.excerpt) + "</p>" : "") +
      '<p><a href="' +
      escapeHtml(link) +
      '">Read on bardionson.art</a></p><hr>' +
      "<p>You received this email because you subscribed to Studio Dispatch.</p>" +
      "<p>" +
      escapeHtml(address).replace(/\r?\n/g, "<br>") +
      "</p>" +
      '<p><a href="' +
      unsubscribeUrl +
      '">Unsubscribe</a></p>',
  };
}
