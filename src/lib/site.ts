import { BONES_EXPERIENCE_URL } from "@/lib/microsites";

export const SITE_URL = "https://bardionson.art";
export const SITE_NAME = "Bård Ionson";
export const STUDIO_EMAIL = "Bard@bardIonson.com";
export const FRANCISCO_CAROLINUM_GALLERY_URL = "https://www.sovrn.art/collections/fransisco-carolinum/";
export const FRANCISCO_CAROLINUM_EXHIBITION_URL = "https://www.ooekultur.at/exhibition-detail/collection-francisco-carolinum";
export const DEFAULT_OG_IMAGE =
  "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/1778794988036-Digital-Anomaly.jpg";

export const SAME_AS_LINKS = [
  "https://twitter.com/bardionson",
  "https://instagram.com/bardionson",
  "https://superrare.com/bardionson",
  "https://www.artblocks.io/user/bardionson",
  "https://www.mocda.org/artists/b%C3%A5rd-ionson",
  "https://www.raster.art/artist/bard-ionson",
  "https://fountain-art.com",
  "https://www.sageanomaly.com",
  "https://bardsfreakyfaces.com",
  "https://www.inthesky.art",
  "https://balloons.inthesky.art",
  BONES_EXPERIENCE_URL,
  "https://soul-scroll.bardionson.com",
];

/** Resolve a site-relative path or URL into an absolute https://bardionson.art URL. */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}
