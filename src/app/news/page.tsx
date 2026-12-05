import Link from "next/link";
import type { Metadata } from "next";
import { getAllArticles } from "@/lib/markdown";

export const metadata: Metadata = {
    title: "News & Press | Bård Ionson",
    description: "Studio news, exhibition announcements, artist writings, and press releases featuring Bård Ionson.",
    alternates: { canonical: "/news" },
};

const releases = [
    {
        title: "Twenty-Five Artists Named Finalists in the Inaugural .ART Award",
        date: "2026-11-30",
        dateLabel: "November 30, 2026",
        summary: "Bård and Jennifer Ionson are named among the 25 finalists in the inaugural .ART Award, selected from close to 2,000 applications.",
        url: "https://www.einpresswire.com/article/959829188/twenty-five-artists-named-finalists-in-the-inaugural-art-award",
        news: "/news/art-award-2026-finalists",
    },
    {
        title: "Sixty-Three Artists Named Semi-Finalists in the Inaugural .ART Award",
        date: "2026-11-19",
        dateLabel: "November 19, 2026",
        summary: "The earlier announcement recognizes Bård and Jennifer Ionson among the 63 semifinalists. Their entry is Balloons In The Sky.",
        url: "https://www.einpresswire.com/article/957539341/sixty-three-artists-named-semi-finalists-in-the-inaugural-art-award",
        news: "/news/art-award-2026-semifinalists",
    },
];

export default function NewsPage() {
    const articles = getAllArticles();

    // Group by year
    const grouped: Record<string, typeof articles> = {};
    articles.forEach(article => {
        const year = new Date(article.date).getFullYear().toString();
        if (!grouped[year]) grouped[year] = [];
        grouped[year].push(article);
    });

    return (
        <div className="container mx-auto px-4 py-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-white">
                    News &amp; Press
                </h1>
                <p className="text-xl text-white/60 mb-8 font-light">
                    Studio notes, exhibition announcements, artist writings, and press coverage.
                </p>

                <nav aria-label="News and press sections" className="flex flex-wrap gap-6 mb-12 text-primary underline underline-offset-4">
                    <a href="#studio-news">Studio news</a><a href="#press">Press releases</a><Link href="/press-kit">Press Kit &amp; Jury Dossier →</Link>
                </nav>
                <section id="press" aria-labelledby="press-releases-title" className="scroll-mt-24 mb-16">
                    <h2 id="press-releases-title" className="text-3xl font-bold mb-8">Press releases</h2>
                    <div className="space-y-6">
                        {releases.map(release => (
                            <article key={release.url} className="glassmorphism rounded-2xl p-6 md:p-8">
                                <p className="text-sm text-white/60 mb-3">.ART Registry · EIN Presswire · <time dateTime={release.date}>{release.dateLabel}</time></p>
                                <h3 className="text-2xl font-bold leading-snug mb-4">{release.title}</h3>
                                <p className="text-base text-white/75 leading-relaxed mb-6">{release.summary}</p>
                                <div className="flex flex-wrap gap-x-6 gap-y-3 text-base">
                                    <a href={release.url} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-4 hover:text-white">Read the original press release</a>
                                    <Link href={release.news} className="text-white/80 underline underline-offset-4 hover:text-white">Read the studio news</Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
                <section id="studio-news" aria-labelledby="studio-news-title" className="scroll-mt-24">
                <h2 id="studio-news-title" className="text-3xl font-bold mb-8">Studio news</h2>
                {Object.entries(grouped).sort(([a], [b]) => Number(b) - Number(a)).map(([year, posts]) => (
                    <div key={year} className="mb-16">
                        <h2 className="text-3xl font-bold mb-8 text-primary/80 border-b border-white/10 pb-4">{year}</h2>
                        <div className="space-y-4">
                            {posts.map((article, i) => (
                                <Link
                                    key={i}
                                    href={`/news/${article.slug}`}
                                    className="block glassmorphism rounded-2xl p-6 hover:border-primary/30 transition-all group"
                                >
                                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-2">
                                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                                            {article.title}
                                        </h3>
                                        <span className="text-sm text-white/40 whitespace-nowrap shrink-0">
                                            {new Date(article.date).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })}
                                        </span>
                                    </div>
                                    <p className="text-white/60 text-sm leading-relaxed line-clamp-2">{article.excerpt}</p>
                                    <span className="inline-flex items-center text-primary text-sm mt-3 group-hover:text-white transition-colors">
                                        Read Article →
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                ))}
                </section>
            </div>
        </div>
    );
}
