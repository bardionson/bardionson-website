import { Resolver } from "node:dns/promises";
import { request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";
import { BlockList, isIP } from "node:net";
import { load } from "cheerio";

export const MAX_SOURCE_TEXT = 18000;
const MAX_LINKS = 1000;
const MAX_BYTES = 4 * 1024 * 1024;
const blocked = new BlockList();
for (const [address, prefix] of [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.0.2.0", 24],
  ["192.88.99.0", 24],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["198.51.100.0", 24],
  ["203.0.113.0", 24],
  ["224.0.0.0", 3],
] as const) {
  blocked.addSubnet(address, prefix);
}

export function normalise(text: string) {
  return text.replace(/\s+/g, " ").trim();
}

function publicUrl(input: string, base?: URL): URL {
  const url = new URL(input, base);
  const host = url.hostname.replace(/\.$/, "");
  if (
    !["https:", "http:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.port ||
    !host.includes(".") ||
    isIP(host) ||
    /\.(?:localhost|local|internal|test|invalid|onion)$/i.test(host)
  ) {
    throw new Error("Use a public HTTP or HTTPS page on a standard port.");
  }
  url.hash = "";
  return url;
}

type Download = { next: string } | { contentType: string; body: string };

async function download(url: URL, signal: AbortSignal): Promise<Download> {
  const dns = new Resolver({ timeout: 2300, tries: 1 });
  const addresses = await dns.resolve4(url.hostname);
  const address = addresses[0];
  if (!address || addresses.some((entry) => blocked.check(entry)))
    throw new Error("The source resolves to an address that cannot be read.");
  signal.throwIfAborted();

  // Pin the connection to the checked address while retaining hostname-based TLS.
  const request = url.protocol === "https:" ? httpsRequest : httpRequest;
  return new Promise((resolve, reject) => {
    const req = request(
      url,
      {
        method: "GET",
        agent: false,
        family: 4,
        lookup: (_host, _options, callback) => callback(null, address, 4),
        signal,
        headers: {
          Accept: "text/html, application/xhtml+xml, text/plain, text/markdown",
          "Accept-Encoding": "identity",
          "User-Agent": "Invisible-Canon-Research/1.0",
        },
      },
      (response) => {
        const status = response.statusCode ?? 0;
        if (
          [301, 302, 303, 307, 308].includes(status) &&
          response.headers.location
        ) {
          response.destroy();
          resolve({ next: response.headers.location });
          return;
        }
        if (status < 200 || status >= 300) {
          response.destroy();
          reject(new Error(`The site returned HTTP ${status}.`));
          return;
        }
        const contentType = (response.headers["content-type"] ?? "")
          .split(";")[0]
          .trim()
          .toLowerCase();
        if (
          ![
            "text/html",
            "application/xhtml+xml",
            "text/plain",
            "text/markdown",
            "text/x-markdown",
          ].includes(contentType)
        ) {
          response.destroy();
          reject(new Error("This source is not a readable HTML or text page."));
          return;
        }
        if (
          (response.headers["content-encoding"] &&
            response.headers["content-encoding"] !== "identity") ||
          Number(response.headers["content-length"]) > MAX_BYTES
        ) {
          response.destroy();
          reject(new Error("The response is compressed or exceeds 4 MB."));
          return;
        }

        const chunks: Buffer[] = [];
        let size = 0;
        response.on("data", (chunk: Buffer) => {
          size += chunk.length;
          if (size > MAX_BYTES) {
            response.destroy(new Error("The source exceeds 4 MB."));
            return;
          }
          chunks.push(chunk);
        });
        response.once("error", reject);
        response.once("end", () => {
          resolve({
            contentType,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
      },
    );
    req.once("error", reject);
    req.end();
  });
}

export interface SourceLink {
  url: string;
  label: string;
}

export function parseSource(
  body: string,
  contentType: string,
  url: URL,
  subject?: string,
) {
  const links = new Map<string, SourceLink>();
  let linksTruncated = false;
  function addLink(href: string, label: string) {
    if (!href.trim() || href.startsWith("#")) return;
    try {
      const target = publicUrl(href, url);
      if (
        target.href.length > 2000 ||
        url.href === target.href ||
        links.has(target.href)
      )
        return;
      if (links.size >= MAX_LINKS) {
        linksTruncated = true;
        return;
      }
      links.set(target.href, {
        url: target.href,
        label: normalise(label).slice(0, 220) || target.hostname,
      });
    } catch {
      // Ignore non-web links and malformed references.
    }
  }

  let title = url.hostname;
  let author = "";
  let text: string;
  if (contentType === "text/html" || contentType === "application/xhtml+xml") {
    const $ = load(body);
    title =
      normalise($("title").first().text() || $("h1").first().text()) || title;
    author = normalise($('meta[name="author"]').first().attr("content") ?? "");
    $(
      "script, style, template, noscript, nav, footer, [role=navigation], [hidden]",
    ).remove();
    const main = $("main, [role=main]").first();
    const article = $("article").first();
    const content = main.length ? main : article.length ? article : $("body");
    content.find("a[href]").each((_, element) => {
      const link = $(element);
      addLink(link.attr("href") ?? "", link.text());
    });
    content
      .find("p, li, h1, h2, h3, h4, blockquote, br, div, tr")
      .each((_, node) => {
        $(node).after(" ");
      });
    text = normalise(content.text());
  } else {
    for (const match of body.match(/https?:\/\/[^\s<>"\]}]+/g) ?? []) {
      const href = match.replace(/[.),;]+$/, "");
      addLink(href, href);
    }
    text = normalise(body);
  }

  let start = 0;
  if (text.length > MAX_SOURCE_TEXT && subject) {
    const location = text.toLowerCase().indexOf(subject.toLowerCase());
    if (location > 0)
      start = Math.min(
        Math.max(location - 1400, 0),
        text.length - MAX_SOURCE_TEXT,
      );
  }
  return {
    url: url.href,
    title: title.slice(0, 200),
    author: author.slice(0, 120),
    text: text.slice(start, start + MAX_SOURCE_TEXT),
    links: Array.from(links.values()),
    linksTruncated,
    textTruncated: text.length > MAX_SOURCE_TEXT,
  };
}

export async function readPublicSource(input: string, subject?: string) {
  let url = publicUrl(input);
  const signal = AbortSignal.timeout(12000);
  for (let redirects = 0; redirects <= 4; redirects++) {
    const result = await download(url, signal);
    if (!("next" in result)) {
      return parseSource(result.body, result.contentType, url, subject);
    }
    url = publicUrl(result.next, url);
  }
  throw new Error("The source redirects too many times.");
}
