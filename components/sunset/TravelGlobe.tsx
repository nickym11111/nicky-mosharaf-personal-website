"use client";

import createGlobe from "cobe";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Place } from "@/lib/content";

/**
 * "Off the clock": a slowly spinning globe with a pin for every place, a list of places grouped
 * by region, and a postcard for the selected place. Choosing a place turns the globe to face it.
 * You can also drag the globe. Places without a photo yet show a "photo coming soon" postcard.
 *
 * Uses cobe (a ~6 KB WebGL globe). The globe is driven from our own animation loop through
 * globe.update(); with reduced motion it doesn't auto-spin and turns instantly.
 */
const REGIONS: Place["region"][] = ["Americas", "Europe", "Middle East & Africa", "Oceania"];

// The globe angles that put a [lat, lng] location facing the viewer (from cobe's docs).
const anglesFor = ([lat, lng]: [number, number]): [number, number] => [
  Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2),
  (lat * Math.PI) / 180,
];

export default function TravelGlobe({ places }: { places: Place[] }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [selected, setSelected] = useState(() => Math.max(0, places.findIndex((p) => p.name === "Italy")));
  const target = useRef<[number, number] | null>(anglesFor(places[selected].location));
  const drag = useRef<{ x: number; phi: number } | null>(null);
  const view = useRef({ phi: 0, theta: 0.3 });

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = el.offsetWidth;

    const globe = createGlobe(el, {
      devicePixelRatio: dpr,
      width: width * dpr,
      height: width * dpr,
      phi: view.current.phi,
      theta: view.current.theta,
      dark: 0,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 5,
      baseColor: [0.99, 0.9, 0.78], // warm cream
      markerColor: [0.24, 0.36, 0.46], // slate blue, like the stamps and pins elsewhere
      glowColor: [1, 0.85, 0.65], // sunset glow
      markers: places.map((p) => ({ location: p.location, size: p.photo ? 0.06 : 0.045 })),
    });

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const v = view.current;
      const t = target.current;
      if (t && !drag.current) {
        // ease towards the chosen place, taking the short way round
        let d = t[0] - v.phi;
        d = Math.atan2(Math.sin(d), Math.cos(d));
        v.phi += still ? d : d * 0.08;
        v.theta += still ? t[1] - v.theta : (t[1] - v.theta) * 0.08;
        if (Math.abs(d) < 0.001) target.current = null;
      } else if (!drag.current && !still) {
        v.phi += 0.0025; // idle spin
      }
      if (el.offsetWidth !== width) width = el.offsetWidth;
      globe.update({ phi: v.phi, theta: v.theta, width: width * dpr, height: width * dpr });
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      globe.destroy();
    };
  }, [places]);

  const choose = (i: number) => {
    setSelected(i);
    target.current = anglesFor(places[i].location);
  };

  const place = places[selected];
  const withPhotos = places.filter((p) => p.photo).length;

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      {/* the globe: drag to spin */}
      <div className="mx-auto aspect-square w-full max-w-[520px]">
        <canvas
          ref={canvas}
          aria-label={`Globe with pins on ${places.length} places I've been`}
          role="img"
          className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
          onPointerDown={(e) => {
            drag.current = { x: e.clientX, phi: view.current.phi };
            target.current = null;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (drag.current) view.current.phi = drag.current.phi + (e.clientX - drag.current.x) / 150;
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
        />
      </div>

      <div className="flex flex-col gap-7">
        {/* postcard for the selected place */}
        <article className="sun-shadow relative mx-auto w-full max-w-[420px] -rotate-1 bg-[#fffdf6] p-2.5 pb-4 lg:mx-0">
          {place.photo ? (
            <Image
              src={place.photo}
              alt={place.name}
              width={400}
              height={260}
              sizes="(max-width: 640px) 90vw, 400px"
              className="aspect-[20/13] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[20/13] w-full items-center justify-center border-2 border-dashed border-[#e2c79c] bg-[#f6ead6] text-sm text-[#5a4234]">
              Photo coming soon
            </div>
          )}
          <p className="mt-2.5 px-1 font-display text-lg italic">Greetings from {place.name}</p>
          <span className="absolute right-5 top-5 flex h-[60px] w-[50px] items-center justify-center border-2 border-[#3e5c76] bg-[#fffdf6] p-1 text-center font-mono text-[8px] font-semibold tracking-[1px] text-[#3e5c76] outline-dotted outline-[3px] outline-[#fffdf6]">
            {place.name.toUpperCase()}
          </span>
        </article>

        {/* every place, grouped by region */}
        <div className="flex flex-col gap-4">
          <p className="text-sm text-[#3a2e26]">
            {places.length} places · {withPhotos} with photos. Pick one to spin the globe there.
          </p>
          {REGIONS.map((region) => (
            <div key={region}>
              <p className="mb-1.5 font-mono text-[10.5px] font-semibold tracking-[2px] text-[#5a4234]">
                {region.toUpperCase()}
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {places.map((p, i) =>
                  p.region === region ? (
                    <li key={p.name}>
                      <button
                        type="button"
                        onClick={() => choose(i)}
                        aria-pressed={i === selected}
                        className={`rounded-full border px-3 py-1.5 text-[13px] transition-colors ${
                          i === selected
                            ? "border-[#2a2320] bg-[#2a2320] text-[#fff8ec]"
                            : "border-[#d9a46c] bg-[#fbe3c4] hover:border-[#2a2320]"
                        }`}
                      >
                        {p.name}
                        {!p.photo && <span className="sr-only"> (photo coming soon)</span>}
                      </button>
                    </li>
                  ) : null,
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
