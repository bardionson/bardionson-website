import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-24 text-center">
      <div className="glassmorphism rounded-3xl p-8 sm:p-14 border border-white/10">
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-4">
          404 · Signal Lost
        </p>
        <h1 className="text-4xl sm:text-6xl font-serif font-normal text-white mb-5">
          Page not found
        </h1>
        <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-xl mx-auto mb-8">
          This URL may have moved during the studio archive update. Explore the main collections below or press{" "}
          <kbd className="rounded border border-white/20 bg-white/5 px-2 py-0.5 text-xs font-mono text-white/80">⌘K</kbd>{" "}
          to search all works, exhibitions, and writings.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-primary hover:bg-primary-dark px-6 py-2.5 text-sm font-semibold text-white transition-colors"
          >
            Home
          </Link>
          <Link
            href="/portfolio"
            className="rounded-full border border-white/25 hover:bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition-colors"
          >
            Portfolio
          </Link>
          <Link
            href="/collect"
            className="rounded-full border border-white/25 hover:bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition-colors"
          >
            Collect
          </Link>
          <Link
            href="/installations"
            className="rounded-full border border-white/25 hover:bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition-colors"
          >
            Installations
          </Link>
          <Link
            href="/exhibitions"
            className="rounded-full border border-white/25 hover:bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition-colors"
          >
            Exhibitions
          </Link>
          <Link
            href="/press-kit"
            className="rounded-full border border-white/25 hover:bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition-colors"
          >
            Press Kit
          </Link>
        </div>
      </div>
    </div>
  );
}
