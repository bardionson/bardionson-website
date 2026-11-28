"use client";

import Image from "next/image";
import { useState } from "react";

export default function ExhibitionVideo() {
    const [playing, setPlaying] = useState(false);

    return (
        <div className="aspect-video rounded-2xl overflow-hidden bg-black border border-white/10">
            {playing ? (
                <iframe src="https://player.vimeo.com/video/1246943685?autoplay=1&dnt=1&title=0&byline=0&portrait=0" title="Future exhibition film by Bård Ionson" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="w-full h-full border-0" />
            ) : (
                <button type="button" onClick={() => setPlaying(true)} aria-label="Play the Future exhibition film" className="relative w-full h-full group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:-outline-offset-4">
                    <Image src="/future/exhibition-film.webp" alt="Future on display at Enter Through the Thrift Shop in New York" width={1280} height={720} sizes="(max-width: 1024px) 100vw, 80vw" className="w-full h-full object-contain" />
                    <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/85 border border-white/30 px-5 py-3 text-base text-white whitespace-nowrap group-hover:bg-primary group-focus-visible:bg-primary transition-colors">Play exhibition film</span>
                </button>
            )}
        </div>
    );
}
