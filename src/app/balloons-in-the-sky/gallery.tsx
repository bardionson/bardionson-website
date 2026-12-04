"use client";

import { useEffect, useRef, useState } from "react";
import type { CaseStudyImage } from "./media";

type Props = { images: CaseStudyImage[]; label: string; initialCount?: number; columns?: 2 | 3; frameAspect?: "4/3" | "3/4"; itemLabel?: "photograph" | "image" };

export function CaseStudyGallery({ images, label, initialCount = 4, columns = 2, frameAspect = "4/3", itemLabel = "photograph" }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const visible = expanded ? images : images.slice(0, initialCount);
  const selected = active === null ? null : images[active];
  const isOpen = Boolean(selected);

  useEffect(() => {
    if (!isOpen) return;
    const element = dialog.current;
    if (element && !element.open) element.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const step = event.key === "ArrowRight" ? 1 : -1;
        setActive(current => current === null ? null : (current + step + images.length) % images.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = overflow; window.removeEventListener("keydown", onKey); };
  }, [isOpen, images.length]);

  function close() { dialog.current?.close(); }

  return <div aria-label={label}>
    <div className={`grid gap-6 ${images.length === 1 ? "" : columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"}`}>
      {visible.map((photo, index) => <figure key={photo.src}>
        <button type="button" onClick={event => { opener.current = event.currentTarget; setActive(index); }} aria-haspopup="dialog" aria-label={`Enlarge: ${photo.alt}`} style={{ aspectRatio: frameAspect }} className="relative w-full flex items-center justify-center bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
          <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" className="w-full h-full object-contain" />
          <span className="absolute right-3 bottom-3 px-2 py-1 rounded bg-black/75 text-sm text-white">Enlarge</span>
        </button>
        <figcaption className="mt-3 text-base leading-relaxed text-white/75">{photo.caption}<span className="block mt-1 text-sm text-white/55">{photo.credit}</span></figcaption>
      </figure>)}
    </div>
    {images.length > initialCount && <button type="button" onClick={() => setExpanded(value => !value)} aria-expanded={expanded} className="mt-6 rounded-full border border-white/25 px-6 py-3 text-base hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
      {expanded ? `Show fewer ${itemLabel}s` : `View all ${images.length} ${itemLabel}s`}
    </button>}
    <dialog ref={dialog} onClose={() => { setActive(null); opener.current?.focus({ preventScroll: true }); }} onClick={event => {
      if (event.target !== event.currentTarget) return;
      const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) close();
    }} aria-label={label + " enlarged view"} className="m-auto w-[min(96vw,1200px)] max-h-[96dvh] overflow-y-auto rounded-xl border border-white/20 bg-[#090912] p-4 sm:p-6 text-white backdrop:bg-black/90">
      {selected && <>
        <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
          <p role="status" className="text-sm text-white/70">{(active ?? 0) + 1} of {images.length}<span className="sr-only">. {selected.alt}</span></p>
          <button type="button" onClick={close} autoFocus className="rounded border border-white/30 px-4 py-2 hover:bg-white/10">Close</button>
        </div>
        <img src={selected.src} alt={selected.alt} width={selected.width} height={selected.height} className="mx-auto max-h-[68dvh] max-w-full w-auto h-auto object-contain" />
        <p className="mt-4 text-base leading-relaxed">{selected.caption}<span className="block mt-1 text-sm text-white/60">{selected.credit}</span></p>
        {images.length > 1 && <div className="mt-4 flex flex-wrap justify-between gap-4">
          <button type="button" onClick={() => setActive(current => current === null ? null : (current - 1 + images.length) % images.length)} className="rounded border border-white/30 px-4 py-2 hover:bg-white/10">Previous {itemLabel}</button>
          <button type="button" onClick={() => setActive(current => current === null ? null : (current + 1) % images.length)} className="rounded border border-white/30 px-4 py-2 hover:bg-white/10">Next {itemLabel}</button>
        </div>}
      </>}
    </dialog>
  </div>;
}
