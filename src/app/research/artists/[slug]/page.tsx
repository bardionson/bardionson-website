import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { artists } from "@/lib/research/data";
import ResearchDashboard from "../../research-dashboard";
export const dynamicParams = false;
export function generateStaticParams() {
  return artists.map((artist) => ({ slug: artist.id }));
}
export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const artist = artists.find((item) => item.id === params.slug);
  if (!artist) return {};
  return {
    title: `${artist.name} — Career & Exhibition Research | The Invisible Canon`,
    description: `${artist.description} A provisional, source-linked career dossier with exhibition connections and visible research gaps.`,
    alternates: { canonical: `/research/artists/${artist.id}` },
  };
}
export default function ArtistResearchPage({
  params,
}: {
  params: { slug: string };
}) {
  const artist = artists.find((item) => item.id === params.slug);
  if (!artist) notFound();
  return <ResearchDashboard initialArtistId={artist.id} />;
}
