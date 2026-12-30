"use client";

import { useRef, useState } from "react";
import { Play, X } from "lucide-react";
import {
  ARTCRUSH_URL,
  barricadeWorks,
  digitalScreenSamples,
  transitShowcase,
  type BarricadeWork,
} from "./media";

function aspectClass(aspect: "landscape" | "portrait" | "square") {
  if (aspect === "portrait") return "aspect-[9/16] max-h-[420px] mx-auto";
  if (aspect === "square") return "aspect-square max-h-[380px] mx-auto";
  return "aspect-video";
}

function renderPartner(partner: string) {
  const token = "ArtCrush Gallery";
  if (!partner.includes(token)) return partner;
  const parts = partner.split(token);
  return parts.map((part, index) => (
    <span key={index}>
      {part}
      {index < parts.length - 1 && (
        <a
          href={ARTCRUSH_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-white transition-colors"
        >
          {token}
        </a>
      )}
    </span>
  ));
}

function VimeoPreviewCard({
  id,
  title,
  poster,
  aspect,
}: {
  id: number;
  title: string;
  poster?: string;
  aspect: "landscape" | "portrait" | "square";
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl bg-black/60 border border-white/10 ${aspectClass(
        aspect
      )}`}
    >
      {playing ? (
        <iframe
          src={`https://player.vimeo.com/video/${id}?autoplay=1&dnt=1&title=0&byline=0&portrait=0`}
          title={`${title} on Vimeo`}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${title} on Vimeo`}
          className="group relative h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          {poster && (
            <img
              src={poster}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )}
          <span className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors flex items-center justify-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-black/80 border border-white/25 px-4 py-2 text-xs font-medium text-white group-hover:bg-primary group-hover:border-primary transition-colors">
              <Play className="w-3.5 h-3.5 fill-current" />
              Play 4K Preview
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

export function TransitShowcaseGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {transitShowcase.map((item) => (
        <article
          key={item.id}
          className="glassmorphism rounded-2xl overflow-hidden border border-white/10 flex flex-col"
        >
          <div className="bg-black/50 p-3 flex items-center justify-center min-h-[240px]">
            {item.kind === "video" ? (
              <video
                src={item.src}
                poster={item.poster}
                controls
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={item.alt}
                className={`w-full rounded-xl bg-black object-cover ${
                  item.aspect === "portrait"
                    ? "max-h-[340px] w-auto max-w-full"
                    : "aspect-video"
                }`}
              />
            ) : (
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full aspect-video rounded-xl object-cover"
              />
            )}
          </div>
          <div className="p-5 flex flex-col flex-1">
            <p className="text-xs font-mono uppercase tracking-wider text-primary mb-1.5">
              {item.location} · {item.date}
            </p>
            <h3 className="text-lg font-bold text-white leading-snug mb-1.5">
              {item.title}
            </h3>
            <p className="text-xs text-white/55 mb-3">
              {item.artwork} · {renderPartner(item.partner)}
            </p>
            <p className="text-sm text-white/70 leading-relaxed mt-auto">
              {item.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function DigitalScreenSamplesGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {digitalScreenSamples.map((sample) => (
        <article
          key={sample.id}
          className="glassmorphism rounded-2xl p-4 border border-white/10 flex flex-col"
        >
          <div className="mb-4 bg-black/50 rounded-xl p-2 flex items-center justify-center min-h-[220px]">
            {sample.kind === "mp4" && (
              <video
                src={sample.src}
                poster={sample.poster}
                controls
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={sample.alt}
                className={`w-full rounded-lg bg-black object-contain ${aspectClass(
                  sample.aspect
                )}`}
              />
            )}
            {sample.kind === "gif" && (
              <img
                src={sample.src}
                alt={sample.alt}
                loading="lazy"
                className="w-full aspect-square max-h-[300px] rounded-lg object-contain mx-auto"
              />
            )}
            {sample.kind === "vimeo" && sample.vimeoId && (
              <VimeoPreviewCard
                id={sample.vimeoId}
                title={sample.title}
                poster={sample.poster}
                aspect={sample.aspect}
              />
            )}
          </div>
          <div className="flex flex-wrap gap-2 mb-2">
            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-primary/15 border border-primary/30 text-primary">
              {sample.formatLabel}
            </span>
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/65">
              {sample.durationLabel}
            </span>
          </div>
          <h3 className="text-lg font-bold text-white leading-snug mb-1">
            {sample.title}
          </h3>
          <p className="text-xs text-white/50 mb-2">{sample.series}</p>
          <p className="text-sm text-white/70 leading-relaxed mt-auto">
            {sample.description}
          </p>
        </article>
      ))}
    </div>
  );
}

export function BarricadeWorksGallery() {
  const [selected, setSelected] = useState<BarricadeWork>(barricadeWorks[0]);
  const dialogRef = useRef<HTMLDialogElement>(null);

  function openLightbox(work: BarricadeWork) {
    setSelected(work);
    dialogRef.current?.showModal();
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {barricadeWorks.map((work) => (
          <figure
            key={work.id}
            className="glassmorphism rounded-2xl p-4 border border-white/10 flex flex-col"
          >
            <button
              type="button"
              onClick={() => openLightbox(work)}
              aria-label={`Enlarge ${work.title}`}
              className="group relative flex aspect-square w-full items-center justify-center rounded-xl bg-black/40 border border-white/10 p-3 overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <img
                src={work.src}
                width={work.width}
                height={work.height}
                alt={work.alt}
                loading="lazy"
                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/85 border border-white/20 px-3 py-1 text-xs text-white/85 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity">
                Enlarge
              </span>
            </button>
            <figcaption className="mt-4 flex flex-col flex-1">
              <p className="text-xs font-mono uppercase tracking-wider text-primary mb-1">
                {work.series}
              </p>
              <h3 className="text-lg font-bold text-white leading-snug">
                {work.title}
              </h3>
              <p className="text-xs text-white/50 mt-0.5 mb-2">{work.credit}</p>
              <p className="text-sm text-white/70 mt-auto leading-relaxed">
                {work.applicationNote}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="public-art-lightbox-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current.close();
        }}
        className="fixed inset-0 m-auto max-h-[95dvh] w-[95vw] max-w-5xl overflow-auto rounded-2xl border border-white/20 bg-[#0d0e1a] p-4 sm:p-6 text-white backdrop:bg-black/90"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-primary">
              {selected.series}
            </p>
            <h2 id="public-art-lightbox-title" className="text-xl font-bold mt-0.5">
              {selected.title}
            </h2>
            <p className="text-xs text-white/60 mt-1">
              {selected.credit} · {selected.applicationNote}
            </p>
          </div>
          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="Close preview"
            className="rounded-full border border-white/25 p-2 hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <img
          src={selected.src}
          width={selected.width}
          height={selected.height}
          alt={selected.alt}
          className="mx-auto max-h-[70dvh] w-full object-contain rounded-xl bg-black/40"
        />
      </dialog>
    </>
  );
}
