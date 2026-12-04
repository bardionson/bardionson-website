import type { Metadata } from "next";
import localFont from "next/font/local";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import AuthProvider from "@/components/AuthProvider";
import SearchModal from "@/components/SearchModal";
import MobileNav from "@/components/MobileNav";
import { mainNavigation, studioInquiry } from "@/lib/navigation";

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
  title: "Bård Ionson - Fine Digital Art",
  description: "Bård Ionson Artist Studio & Gallery",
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
                  <Link key={link.href} href={link.href} className={`hover:text-white transition-colors ${link.href === "/collect" ? "text-primary" : ""}`}>{link.label}</Link>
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
            <div className="container mx-auto px-4 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-white/60 text-sm">
              <p>© {new Date().getFullYear()} Bård Ionson Studio. All rights reserved.</p>
              <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3">
                <Link href="/cv" className="hover:text-white transition-colors">CV</Link>
                <Link href="/news" className="hover:text-white transition-colors">News &amp; Press</Link>
                <Link href="/collectors" className="hover:text-white transition-colors">Collectors Vault</Link>
                <a href={studioInquiry} className="hover:text-white transition-colors">Studio inquiries</a>
                <a href="https://twitter.com/bardionson" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Twitter (X)</a>
              </nav>
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
