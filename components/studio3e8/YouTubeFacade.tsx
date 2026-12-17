"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * A YouTube video that costs nothing until it's played: a thumbnail and a play button, swapped
 * for the privacy-enhanced (youtube-nocookie) player only on click. A plain embed loads about
 * 1 MB of YouTube scripts up front, which would cost the page its Lighthouse scores.
 */
export default function YouTubeFacade({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-[#2a2320]">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 h-full w-full cursor-pointer"
        >
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            fill
            sizes="(min-width: 1024px) 360px, 100vw"
            className="object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#2a2320]/85 transition-transform group-hover:scale-110 group-focus-visible:scale-110"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#fffdf6">
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
