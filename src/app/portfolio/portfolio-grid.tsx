"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PRACTICE_TAGS, type PortfolioWork, type PracticeTag } from "./works";

type FilterMode = "all" | "highlights" | PracticeTag;

function WorkActionLink({ href, label }: { href: string; label: string }) {
  const isInternal = href.startsWith("/");
  const className =
    "inline-flex items-center text-primary hover:text-white font-medium pb-1 border-b border-primary/30 hover:border-primary transition-all";
  if (isInternal) {
    return (
      <Link href={href} className={className}>
        {label}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {label}
    </a>
  );
}

export default function PortfolioGrid({ works }: { works: PortfolioWork[] }) {
  const [filter, setFilter] = useState<FilterMode>("all");

  const filteredWorks =
    filter === "all"
      ? works
      : filter === "highlights"
        ? works.filter((w) => w.featured)
        : works.filter((w) => w.tags.includes(filter));

  const tagCount = (tag: PracticeTag) => works.filter((w) => w.tags.includes(tag)).length;
  const highlightsCount = works.filter((w) => w.featured).length;

  return (
    <div>
      <div
        role="group"
        aria-label="Filter portfolio by medium or highlight"
        className="flex flex-wrap items-center gap-2.5 mb-10 pb-6 border-b border-white/10"
      >
        <button
          type="button"
          onClick={() => setFilter("all")}
          aria-pressed={filter === "all"}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            filter === "all"
              ? "bg-primary text-white"
              : "bg-white/5 text-white/75 border border-white/10 hover:bg-white/10 hover:text-white"
          }`}
        >
          All Works ({works.length})
        </button>
        <button
          type="button"
          onClick={() => setFilter("highlights")}
          aria-pressed={filter === "highlights"}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            filter === "highlights"
              ? "bg-primary text-white"
              : "bg-white/5 text-white/75 border border-white/10 hover:bg-white/10 hover:text-white"
          }`}
        >
          Selected Highlights ({highlightsCount})
        </button>
        {PRACTICE_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setFilter(tag)}
            aria-pressed={filter === tag}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              filter === tag
                ? "bg-primary text-white"
                : "bg-white/5 text-white/75 border border-white/10 hover:bg-white/10 hover:text-white"
            }`}
          >
            {tag} ({tagCount(tag)})
          </button>
        ))}
      </div>

      <div className="grid gap-8">
        {filteredWorks.map((work, i) => (
          <article
            key={work.title}
            className={`glassmorphism rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row ${
              i % 2 !== 0 ? "md:flex-row-reverse" : ""
            } gap-8 items-center hover:border-primary/30 transition-all group`}
          >
            <div className="w-full md:w-2/5 aspect-square bg-white/5 rounded-2xl overflow-hidden relative group-hover:shadow-[0_0_30px_rgba(129,140,248,0.15)] transition-all">
              {work.video ? (
                <video
                  src={work.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : work.image ? (
                <Image
                  src={work.image}
                  alt={work.imageAlt ?? work.title}
                  fill
                  unoptimized={work.image.endsWith(".svg") || work.image.endsWith(".gif")}
                  className={`${
                    work.platform.startsWith("Fountain") ? "object-contain" : "object-cover"
                  } transition-transform duration-700 group-hover:scale-105`}
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-white/20">
                  <span className="text-sm">{work.title}</span>
                </div>
              )}
            </div>

            <div className="w-full md:w-3/5">
              <p className="text-xs font-mono uppercase tracking-wider text-primary/90 mb-2">
                {work.passage}
              </p>
              <h2 className="text-2xl md:text-3xl font-bold group-hover:text-primary transition-colors mb-3">
                {work.title}
              </h2>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-block text-xs bg-primary/20 text-primary border border-primary/30 rounded-full px-3 py-1">
                  {work.platform}
                </span>
                {work.tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setFilter(tag)}
                    className="text-xs bg-white/5 hover:bg-white/10 text-white/65 hover:text-white border border-white/10 rounded-full px-2.5 py-1 transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
              <p className="text-white/65 mb-6 leading-relaxed">{work.description}</p>
              <div className="flex flex-wrap items-start gap-x-6 gap-y-4">
                <WorkActionLink
                  href={work.link}
                  label={work.ctaLabel || "View Collection →"}
                />
                {work.secondaryLink && (
                  <WorkActionLink
                    href={work.secondaryLink.href}
                    label={work.secondaryLink.label + " →"}
                  />
                )}
                {work.collectionLink && (
                  <WorkActionLink
                    href={work.collectionLink.href}
                    label={work.collectionLink.label + " →"}
                  />
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
