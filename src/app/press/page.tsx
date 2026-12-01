import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Press | Bård Ionson",
    description: "Press releases and announcements featuring Bård Ionson and his collaborations, including the 2026 .ART Award with Jennifer Ionson.",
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

export default function PressPage() {
    return (
        <div className="container mx-auto px-4 py-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-white">Press</h1>
                <p className="text-xl text-white/70 leading-relaxed mb-12">Press releases and announcements featuring Bård Ionson and his collaborations.</p>
                <section aria-labelledby="press-releases-title">
                    <h2 id="press-releases-title" className="text-2xl font-bold mb-6">Press releases</h2>
                    <div className="space-y-6">
                        {releases.map((release) => (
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
                <div className="flex flex-wrap gap-6 mt-12 text-base">
                    <Link href="/news" className="text-primary underline underline-offset-4 hover:text-white">More studio news</Link>
                    <Link href="/cv" className="text-primary underline underline-offset-4 hover:text-white">View the CV</Link>
                </div>
            </div>
        </div>
    );
}
