import type { Metadata } from "next";
import localFont from "next/font/local";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import AuthProvider from "@/components/AuthProvider";
import JsonLd from "@/components/JsonLd";
import SearchModal from "@/components/SearchModal";
import MobileNav from "@/components/MobileNav";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { mainNavigation, studioInquiry } from "@/lib/navigation";
import { PROJECT_MICROSITES } from "@/lib/microsites";
import { DEFAULT_OG_IMAGE, SAME_AS_LINKS, SITE_NAME, SITE_URL, STUDIO_EMAIL } from "@/lib/site";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bård Ionson — Fine Digital Art",
    template: "%s",
  },
  description:
    "Bård Ionson — Generative AI, GAN, blockchain, and electronic installation artist. Held in the permanent collections of the Bodleian Libraries at Oxford and Francisco Carolinum Museum; 2026 .ART Award finalist.",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: "Bård Ionson — Fine Digital Art",
    description:
      "Generative AI, GAN, blockchain, and electronic installation art exposing the distortions between physical, digital, and simulated realities.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Bård Ionson — Art in the Age of Simulated Reality",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@bardionson",
  },
  alternates: {
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`,
    },
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#artist`,
      name: "Bård Ionson",
      alternateName: "Bard Ionson",
      url: SITE_URL,
      email: STUDIO_EMAIL,
      jobTitle: "Artist & Generative Systems Engineer",
      description:
        "Generative artist and systems engineer working across AI, GANs, photography, electronic sculpture, and blockchain provenance.",
      sameAs: SAME_AS_LINKS,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#artist` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased font-sans selection:bg-primary/30 selection:text-primary-foreground`} suppressHydrationWarning>
        <AuthProvider>
          <header className="sticky top-0 z-50 w-full glassmorphism border-b-0 border-white/5">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
              <Link href="/" className="text-2xl font-serif font-bold tracking-tighter hover:text-primary transition-colors">
                Bård Ionson
              </Link>
              <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 text-base font-medium text-white/70">
                {mainNavigation.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={
                      link.href === "/collect"
                        ? "rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1 text-primary hover:bg-primary hover:text-white transition-colors"
                        : "hover:text-white transition-colors"
                    }
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="flex items-center gap-3">
                <SearchModal />
                <MobileNav />
              </div>
            </div>
          </header>

          <main className="min-h-[calc(100vh-4rem-1px)]">
            {children}
          </main>

          <footer className="border-t border-white/10 glassmorphism mt-20">
            <div className="container mx-auto px-4 py-10 space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
                <div className="max-w-md">
                  <p className="text-base font-semibold text-white">Studio Dispatch</p>
                  <p className="text-sm text-white/60 mt-1">
                    Email updates for new studio news, exhibitions, projects, and process notes.
                  </p>
                </div>
                <NewsletterForm />
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pb-6 border-b border-white/10 text-xs text-white/55">
                <span className="uppercase tracking-wider text-white/40">Project Sites:</span>
                {PROJECT_MICROSITES.map((site) => (
                  <a key={site.domain} href={site.url} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                    {site.domain} ↗
                  </a>
                ))}
                <Link href="/portfolio#worlds" className="text-primary underline underline-offset-4 hover:text-white">
                  Explore all worlds
                </Link>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-white/60 text-sm">
                <p>© {new Date().getFullYear()} Bård Ionson Studio. All rights reserved.</p>
                <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3">
                  <Link href="/installations" className="hover:text-white transition-colors">Installations</Link>
                  <Link href="/public-art" className="hover:text-white transition-colors">Public Art</Link>
                  <Link href="/press-kit" className="hover:text-white transition-colors">Press Kit</Link>
                  <Link href="/cv" className="hover:text-white transition-colors">CV</Link>
                  <Link href="/news" className="hover:text-white transition-colors">News &amp; Press</Link>
                  <a href={studioInquiry} className="hover:text-white transition-colors">Studio inquiries</a>
                  <a href="https://twitter.com/bardionson" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Twitter (X)</a>
                </nav>
              </div>
            </div>
          </footer>
          <JsonLd data={siteJsonLd} />
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  );
}
