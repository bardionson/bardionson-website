import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { works } from "../catalog";
import { ArtGallery } from "../gallery";
import JsonLd from "@/components/JsonLd";
import { StudioInquiryForm } from "@/components/forms/StudioInquiryForm";
import { SITE_URL, STUDIO_EMAIL, absoluteUrl } from "@/lib/site";
import "../collect.css";

type Props = { params: { slug: string } };
export function generateStaticParams() { return works.map(({ slug }) => ({ slug })); }
export function generateMetadata({ params }: Props): Metadata {
  const work = works.find(item => item.slug === params.slug);
  if (!work) return {};
  const image = work.pictures[0]?.src;
  return {
    title: `${work.title} | Collect | Bård Ionson`,
    description: work.story,
    alternates: { canonical: `/collect/${work.slug}` },
    openGraph: image ? {
      title: `${work.title} | Bård Ionson`,
      description: work.story,
      url: `/collect/${work.slug}`,
      images: [{ url: image, alt: work.pictures[0].caption }],
    } : undefined,
  };
}
export default function WorkPage({ params }: Props) {
  const work = works.find(item => item.slug === params.slug);
  if (!work) notFound();
  const email = `mailto:${STUDIO_EMAIL}?subject=` + encodeURIComponent((work.store ? "Direct studio order — " : "Artwork inquiry — ") + work.title) +
    "&body=" + encodeURIComponent(work.store ? `Hello Bård,\n\nI would like to order a ${work.title} directly from the studio. Please confirm availability and shipping to:\nCity, postal code, country:\n` : work.slug === "fountain-405" ? `Hello Bård,\n\nI'm interested in purchasing ${work.title}, listed at ${work.price}. Please confirm availability, the included NFT, and shipping to:\nCity, postal code, country:\n` : `Hello Bård,\n\nI'm interested in ${work.title}. Could you share availability, pricing and delivery details?\n`);
  const priceMatch = work.price?.match(/\$(\d[\d,]*)/);
  const numericPrice = priceMatch ? Number(priceMatch[1].replace(/,/g, "")) : undefined;
  const available = work.status !== "Sold" && work.status !== "Reserved";
  const artworkUrl = absoluteUrl(`/collect/${work.slug}`);
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: work.title,
    artMedium: work.medium,
    description: work.story,
    url: artworkUrl,
    image: work.pictures.map(p => absoluteUrl(p.src)),
    creator: { "@type": "Person", "@id": `${SITE_URL}/#artist`, name: "Bård Ionson" },
    ...(work.dimensions ? { size: work.dimensions } : {}),
    ...(numericPrice ? {
      offers: {
        "@type": "Offer",
        price: String(numericPrice),
        priceCurrency: "USD",
        availability: available ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
        url: work.store || artworkUrl,
        seller: { "@type": "Person", name: "Bård Ionson Studio", email: STUDIO_EMAIL },
      },
    } : {}),
  };
  return <article className="collect detail"><Link className="back" href="/collect#physical">← Physical works</Link>
    <JsonLd data={jsonLd} />
    <div className="detail-grid"><ArtGallery pictures={work.pictures} title={work.title} />
      <div className="object-info"><small>{work.status}</small><h1>{work.title}</h1><p className="medium">{work.medium}</p>
        <dl>{work.price && <div><dt>Price</dt><dd>{work.price}</dd></div>}{work.dimensions && <div><dt>Artwork dimensions</dt><dd>{work.dimensions}</dd></div>}
          {work.facts.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        {work.slug === "fountain-405" && <a className="token-link" href="https://opensea.io/assets/ethereum/0x3ac9ef13007e2f8ad860a77f5fdf14696acf1e02/405">View original token ↗</a>}
        {work.status !== "Sold" && work.status !== "Reserved" && (
          <div className="space-y-4">
            {work.variants && work.variants.length > 0 && (
              <div className="space-y-2.5 border-t border-white/10 pt-4">
                <p className="text-xs uppercase tracking-wider text-white/60">Available options</p>
                <div className="space-y-2">
                  {work.variants.map((variant) => (
                    <a
                      key={variant.checkoutUrl}
                      href={variant.checkoutUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-4 rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm hover:border-primary transition-colors"
                    >
                      <span className="font-medium text-white">{variant.label}</span>
                      <span className="font-semibold text-primary shrink-0">{variant.price} · Buy Now ↗</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
            <div className="flex flex-wrap items-center gap-4">
              {work.checkoutUrl && (
                <a className="cta" href={work.checkoutUrl} target="_blank" rel="noreferrer">
                  Buy Now (Card / Apple Pay) ↗
                </a>
              )}
              <a className={work.checkoutUrl ? "underline underline-offset-4" : "cta"} href={email}>
                {work.store ? "Order by email from the studio ↗" : work.slug === "fountain-405" ? "Email the studio to purchase ↗" : "Email the studio to inquire ↗"}
              </a>
              {work.store && <a className="underline underline-offset-4" href={work.store}>Choose a scope for SuperRare checkout ↗</a>}
            </div>
          </div>
        )}
      </div></div>
    <section className="story"><h2>Studio notes</h2><div><p>{work.story}</p><Link href={work.source}>{work.sourceLabel} →</Link></div></section>
    {work.status !== "Sold" && work.status !== "Reserved" && (
      <section className="mb-10">
        <StudioInquiryForm
          defaultTopic={`Artwork inquiry — ${work.title}`}
          heading={`Inquire directly about ${work.title}`}
          description="Send your delivery city and postal code for availability, framing/shipping quotes, or payment options."
          submitLabel="Send artwork inquiry"
        />
      </section>
    )}
    <Link className="back" href="/collect">Explore the collection →</Link>
  </article>;
}
