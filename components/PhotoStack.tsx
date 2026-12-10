"use client";

import { useState } from "react";
import Image from "next/image";

const TILTS = [-4, 3, -6, 5, -3, 4];

export default function PhotoStack({
  imagePaths,
  captions,
  aspect = "aspect-[4/5]",
  width = "w-44",
  objectPositions = {},
  align = "end",
  dotsGap = "mt-4",
}: {
  imagePaths: (string | null)[];
  captions?: (string | null)[];
  aspect?: string;
  width?: string;
  objectPositions?: Record<string, string>;
  align?: "end" | "center";
  dotsGap?: string;
}) {
  const photos = imagePaths.filter((src): src is string => !!src);
  const photoCaptions = imagePaths
    .map((src, i) => (src ? captions?.[i] ?? null : null))
    .filter((_, i) => imagePaths[i] !== null);
  const [order, setOrder] = useState(() => photos.map((_, i) => i));

  if (photos.length === 0) return null;

  const advance = () => {
    if (photos.length < 2) return;
    setOrder((prev) => [...prev.slice(1), prev[0]]);
  };

  return (
    <div
      className={`shrink-0 self-start sm:self-center flex flex-col ${
        align === "center" ? "items-center" : "items-end"
      }`}
    >
      <div
        className={`relative ${width} ${aspect} ${photos.length > 1 ? "cursor-pointer" : ""}`}
        onClick={advance}
        role={photos.length > 1 ? "button" : undefined}
        aria-label={photos.length > 1 ? "Show next photo" : undefined}
      >
        {order.map((photoIdx, pos) => {
          const tilt = TILTS[photoIdx % TILTS.length];
          const isTop = pos === 0;
          const depth = Math.min(pos, 3);
          return (
            <div
              key={photoIdx}
              className="absolute inset-0 bg-white p-1.5 pb-6 shadow-md border border-stone-200 transition-transform duration-500 ease-out"
              style={{
                transform: isTop
                  ? `rotate(${tilt * 0.4}deg)`
                  : `rotate(${tilt}deg) translate(${depth * 4}px, ${depth * 3}px)`,
                zIndex: photos.length - pos,
              }}
            >
              <div className="relative w-full h-full overflow-hidden bg-stone-100">
                <Image
                  src={photos[photoIdx]}
                  alt="Photo"
                  fill
                  // Stacks are at most w-80 (320px) wide; without this, Next assumes 100vw
                  // and serves viewport-sized images for a small card.
                  sizes="320px"
                  className="object-cover"
                  style={{ objectPosition: objectPositions[photos[photoIdx]] ?? "center" }}
                />
              </div>
              {photoCaptions[photoIdx] && (
                <p className="absolute bottom-1 inset-x-0 text-center text-[11px] tracking-wide text-stone-500">
                  {photoCaptions[photoIdx]}
                </p>
              )}
            </div>
          );
        })}
      </div>
      {photos.length > 1 && (
        <div className={`flex items-center gap-1.5 ${dotsGap}`}>
          {photos.map((_, i) => (
            <span
              key={i}
              className={`h-1 w-1 rounded-full ${
                i === order[0] ? "bg-green" : "bg-stone-300"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
