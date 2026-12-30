import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const allowPaths = [
  "/",
  "/api/agent/catalog",
  "/.well-known/x402.json",
  "/llms.txt",
  "/llms-full.txt",
  "/feed.xml",
];

const disallowPaths = [
  "/api/auth/",
  "/api/subscribe",
  "/api/inquire",
  "/api/monitor/",
  "/api/research/",
  "/collectors",
  "/monitor",
  "/admin/",
];

const aiSearchBots = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: allowPaths,
        disallow: disallowPaths,
      },
      ...aiSearchBots.map((userAgent) => ({
        userAgent,
        allow: allowPaths,
        disallow: disallowPaths,
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
