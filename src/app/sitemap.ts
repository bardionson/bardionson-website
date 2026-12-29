import { artists as researchArtists } from "@/lib/research/data";
import type { MetadataRoute } from "next";
import { works } from "@/app/collect/catalog";
import { getAllExhibitions } from "@/lib/exhibitions";
import { getAllArticles } from "@/lib/markdown";
import { getAllProjects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/site";

const staticRoutes: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/portfolio", changeFrequency: "weekly", priority: 0.9 },
  { path: "/collect", changeFrequency: "weekly", priority: 0.9 },
  { path: "/print-at-home", changeFrequency: "weekly", priority: 0.85 },
  { path: "/installations", changeFrequency: "monthly", priority: 0.85 },
  { path: "/public-art", changeFrequency: "monthly", priority: 0.85 },
  { path: "/primary-market", changeFrequency: "weekly", priority: 0.85 },
  { path: "/secondary-market", changeFrequency: "daily", priority: 0.75 },
  { path: "/licensing", changeFrequency: "monthly", priority: 0.8 },
  { path: "/process", changeFrequency: "monthly", priority: 0.85 },
  { path: "/balloons-in-the-sky", changeFrequency: "monthly", priority: 0.85 },
  { path: "/process/tape-t-is-in-the-system", changeFrequency: "monthly", priority: 0.85 },
  { path: "/process/q7-display-scope", changeFrequency: "monthly", priority: 0.85 },
  { path: "/process/painting-with-fire", changeFrequency: "monthly", priority: 0.8 },
  { path: "/process/soul-scroll", changeFrequency: "monthly", priority: 0.8 },
  { path: "/california", changeFrequency: "monthly", priority: 0.75 },
  { path: "/exhibitions", changeFrequency: "weekly", priority: 0.85 },
  { path: "/news", changeFrequency: "weekly", priority: 0.85 },
  { path: "/research", changeFrequency: "weekly", priority: 0.7 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/cv", changeFrequency: "monthly", priority: 0.8 },
  { path: "/press-kit", changeFrequency: "monthly", priority: 0.85 },
  { path: "/projects/future", changeFrequency: "monthly", priority: 0.8 },
  { path: "/projects/hereafter-the-art", changeFrequency: "weekly", priority: 0.85 },
  { path: "/projects/sky-bones", changeFrequency: "monthly", priority: 0.85 },
  { path: "/projects/we-are-anarchy-on-chains", changeFrequency: "monthly", priority: 0.8 },
  { path: "/soul-scroll", changeFrequency: "monthly", priority: 0.6 },
];

function safeDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries = new Map<string, MetadataRoute.Sitemap[number]>();

  for (const route of staticRoutes) {
    const url = absoluteUrl(route.path);
    entries.set(url, {
      url,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    });
  }

  for (const work of works) {
    const url = absoluteUrl(`/collect/${work.slug}`);
    entries.set(url, {
      url,
      changeFrequency: "weekly",
      priority: 0.85,
    });
  }

  for (const article of getAllArticles()) {
    const url = absoluteUrl(`/news/${article.slug}`);
    entries.set(url, {
      url,
      lastModified: safeDate(article.date),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const exhibition of getAllExhibitions()) {
    if (exhibition.mergedInto) continue;
    const url = absoluteUrl(`/exhibitions/${exhibition.slug}`);
    entries.set(url, {
      url,
      lastModified: safeDate(exhibition.startDate || exhibition.year),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  const dedicatedProjects = new Set(["future", "hereafter-the-art", "we-are-anarchy-on-chains", "sky-bones"]);
  for (const project of getAllProjects()) {
    if (dedicatedProjects.has(project.slug)) continue;
    const url = absoluteUrl(`/projects/${project.slug}`);
    entries.set(url, {
      url,
      lastModified: safeDate(project.date),
      changeFrequency: "monthly",
      priority: 0.65,
    });
  }

  for (const artist of researchArtists) {
    const url = absoluteUrl(`/research/artists/${artist.id}`);
    entries.set(url, { url, changeFrequency: "monthly", priority: 0.55 });
  }
  return Array.from(entries.values());
}
