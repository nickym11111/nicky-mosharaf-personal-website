"use client";

import Image, { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Place } from "@/lib/content";

/**
 * "Off the clock": a big, slowly spinning globe with a pin for every place. Click a pin and the
 * globe turns to face it and, once it stops, a photo pops up above it, captioned with the place's
 * name. Click the pin again, another pin, or drag the globe to close it. Places
 * without a photo yet show "Photo coming soon". You can also drag the globe.
 *
 * How the pins are clickable: cobe (a ~6 KB WebGL globe) draws the pins, and for each marker with
 * an `id` it also places an invisible CSS anchor (`--cobe-<id>`) on top of it and sets
 * `--cobe-visible-<id>` on :root while that pin faces the viewer. Our buttons and the photo
 * pop-up are positioned on those anchors with CSS Anchor Positioning, and use the visibility
 * variable so pins round the back are hidden and can't be clicked. Browsers without anchor
 * positioning, and phones, get a row of place buttons under the globe instead (pure CSS, see <style>).
 */
const pinId = (name: string) => "pin-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

// The globe has a fixed tilt of about 20° towards the north, where almost every place is, so the
// pins sit around the middle rather than bunched at the top. The equator still runs straight
// across (just below the centre), and choosing a place only turns the globe left or right.
// phiFor is the turn that brings a longitude to the front (from cobe's docs).
const TILT = 0.35;
const TURN_MS = 500; // how long turning to a place takes
const HOLD_MS = 2000; // how long the idle spin stays paused after a click or a drag
const SPIN_PER_MS = (2 * Math.PI) / 40000; // idle spin: one full turn every 40 seconds
const phiFor = (lng: number) => Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2);

// Size props for a place's photo, shared by the popup and the prefetch below so both ask for the
// same files (and the popup finds them already downloaded).
const photoProps = (p: Place) => ({
  src: p.photo!,
  alt: p.name,
  width: p.wide ? 280 : 210,
  height: p.wide ? 210 : 280,
  sizes: p.wide ? "280px" : "210px",
});

// Anchor positioning isn't in React's CSS types yet.
type AnchorStyle = React.CSSProperties & { positionAnchor?: string };

export default function TravelGlobe({ places }: { places: Place[] }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  // the photo appears once the globe has finished turning, so it doesn't slide along with the pin
  const [arrived, setArrived] = useState(false);
  // the turn in progress: from/to angle and when it started (time-based, so frame rate doesn't matter)
  const target = useRef<{ from: number; to: number; start: number | null } | null>(null);
  const drag = useRef<{ x: number; phi: number } | null>(null);
  // pausing the idle spin, so pins are easy to click: for HOLD_MS after a click, and during a drag
  // plus HOLD_MS after letting go. Handlers ask for a hold; the loop times it.
  const holdRequested = useRef(false);
  const view = useRef({ phi: 0 });
  // read by the animation loop, so opening a photo doesn't rebuild the globe
  const openRef = useRef<number | null>(null);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // Download every photo in the background once the globe is getting close to the screen, so
  // clicking a pin shows its photo straight away instead of waiting for it to load.
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        for (const p of places) {
          if (!p.photo) continue;
          const { props } = getImageProps(photoProps(p));
          const img = new window.Image();
          if (props.sizes) img.sizes = props.sizes; // sizes before srcset, so the right one is picked
          if (props.srcSet) img.srcset = props.srcSet;
          img.src = props.src;
        }
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [places]);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let globe: { update: (o: object) => void; destroy: () => void } | null = null;
    let raf = 0;
    let gone = false;

    // The globe's code (cobe and WebGL) only loads and starts once the globe is getting close to
    // the screen, so it doesn't slow down the first view of the page.
    const start = async () => {
      const { default: createGlobe } = await import("cobe");
      if (gone) return;
      // cobe takes the size in CSS pixels and multiplies by devicePixelRatio itself
      let width = el.offsetWidth;
      const g = createGlobe(el, {
        devicePixelRatio: dpr,
        width,
        height: width,
        phi: view.current.phi,
        theta: TILT,
        shading: 0, // flat colours instead of the lit look (whose land reads as near-black dots)
        dark: 0,
        diffuse: 1.2,
        mapSamples: 22000, // finer dots
        mapBrightness: 2,
        mapColor: [0.85, 0.55, 0.38], // land: warm terracotta
        mapFade: 0.08, // land fades only right at the edge, so pins near it still sit on land
        baseColor: [0.99, 0.93, 0.84], // ocean: warm cream
        markerColor: [0.24, 0.36, 0.46], // slate blue, like the stamps and pins elsewhere
        glowColor: [1, 0.85, 0.65], // sunset glow
        markers: places.map((p) => ({ location: p.location, size: p.photo ? 0.05 : 0.038, id: pinId(p.name) })),
        markerElevation: 0, // pins sit flat on the surface, so they never poke out past the globe's edge
        markerSurface: 0, // crisp, solid discs rather than soft shaded dots
      });
      globe = g;

      let resumeAt = 0;
      let last = performance.now();
      const tick = () => {
        raf = requestAnimationFrame(tick);
        const now = performance.now();
        const dt = Math.min(now - last, 100); // ms since the last frame (capped, e.g. after a background tab)
        last = now;
        if (holdRequested.current) {
          resumeAt = now + HOLD_MS;
          holdRequested.current = false;
        }
        const v = view.current;
        const t = target.current;
        if (t !== null && !drag.current) {
          // turn to the chosen place over a fixed time, easing out; show the photo when done
          if (t.start === null) t.start = now; // the turn starts on its first frame
          const p = still ? 1 : Math.min(1, (now - t.start) / TURN_MS);
          const eased = 1 - (1 - p) ** 3;
          v.phi = t.from + (t.to - t.from) * eased;
          if (p >= 1) {
            target.current = null;
            setArrived(true);
          }
        } else if (!drag.current && !still && openRef.current === null && now >= resumeAt) {
          v.phi += SPIN_PER_MS * dt; // idle spin: paused just after a click or drag, and while a photo is open
        }
        // only pass a size when it changes: setting it resets (and blanks) the canvas
        if (el.offsetWidth !== width) {
          width = el.offsetWidth;
          g.update({ phi: v.phi, theta: TILT, width, height: width });
        } else {
          g.update({ phi: v.phi, theta: TILT });
        }
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        start();
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    return () => {
      gone = true;
      io.disconnect();
      cancelAnimationFrame(raf);
      globe?.destroy();
    };
  }, [places]);

  const choose = (i: number) => {
    if (open === i) return setOpen(null); // clicking the same pin again closes it
    setOpen(i);
    setArrived(false);
    // take the short way round
    const from = view.current.phi;
    let d = phiFor(places[i].location[1]) - from;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    target.current = { from, to: from + d, start: null };
  };

  const place = open === null ? null : places[open];

  return (
    <div className="flex flex-col items-center gap-5">
      <style>{`
        .globe-pin, .globe-popup { display: none; }
        @supports (anchor-name: --a) {
          @media (min-width: 640px) {
            .globe-pin { display: block; }
            .globe-popup { display: block; }
            .globe-list { display: none; }
          }
        }
      `}</style>

      {/* the globe sits inside its canvas with ~10% of empty margin; trim it so it doesn't stack on the gaps above and below */}
      <div
        className="relative mx-auto -my-8 aspect-square w-full max-w-[760px] sm:-my-16"
        onPointerDownCapture={() => (holdRequested.current = true)} // any click on the globe or a pin
      >
        <canvas
          ref={canvas}
          aria-label={`Globe with pins on ${places.length} places I've been`}
          role="img"
          className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
          onPointerDown={(e) => {
            drag.current = { x: e.clientX, phi: view.current.phi };
            target.current = null;
            setOpen(null); // dragging closes the photo
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (drag.current) view.current.phi = drag.current.phi + (e.clientX - drag.current.x) / 150;
          }}
          onPointerUp={() => {
            drag.current = null;
            holdRequested.current = true; // stay still for a moment after letting go
          }}
          onPointerCancel={() => {
            drag.current = null;
            holdRequested.current = true;
          }}
        />

        {/* a clickable spot on every pin; hidden and unclickable while the pin is round the back */}
        {places.map((p, i) => {
          const id = pinId(p.name);
          const style: AnchorStyle = {
            positionAnchor: `--cobe-${id}`,
            left: "anchor(center)",
            top: "anchor(center)",
            opacity: `var(--cobe-visible-${id}, 0)`,
            pointerEvents: `var(--cobe-visible-${id}, none)` as React.CSSProperties["pointerEvents"],
          };
          return (
            <button
              key={p.name}
              type="button"
              onClick={() => choose(i)}
              aria-label={p.name}
              aria-pressed={open === i}
              title={p.name}
              className="globe-pin absolute z-10 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-transparent transition-colors hover:border-white focus-visible:border-white"
              style={style}
            />
          );
        })}

        {/* the photo for the open pin, popping up above it */}
        {place && arrived && (
          <figure
            className="globe-popup sun-shadow absolute z-20 m-0 -translate-x-1/2 -rotate-2 bg-[#fffaf0] p-2 pb-11"
            style={
              {
                positionAnchor: `--cobe-${pinId(place.name)}`,
                left: "anchor(center)",
                bottom: "calc(anchor(top) + 18px)",
              } as AnchorStyle
            }
          >
            {place.photo ? (
              // most travel photos are portrait; landscape ones are marked `wide`
              <Image
                {...photoProps(place)}
                alt={place.name}
                className={`block object-cover ${place.wide ? "h-[210px] w-[280px]" : "h-[280px] w-[210px]"}`}
              />
            ) : (
              <div className="flex h-[280px] w-[210px] items-center justify-center border-2 border-dashed border-[#e2c79c] bg-[#f6ead6] text-sm text-[#5a4234]">
                Photo coming soon
              </div>
            )}
            <figcaption className="absolute inset-x-0 bottom-3 text-center font-display text-base italic">
              {place.name}
            </figcaption>
          </figure>
        )}
      </div>

      {/* phones (where the globe is small and pins sit too close to tap) and browsers without anchor
          positioning: pick a place here and the globe turns to it; the photo shows below */}
      <div className="globe-list flex w-full max-w-2xl flex-col items-center gap-5">
        <ul className="flex flex-wrap justify-center gap-1.5">
          {places.map((p, i) => (
            <li key={p.name}>
              <button
                type="button"
                onClick={() => choose(i)}
                aria-pressed={open === i}
                className={`rounded-full border px-3 py-1.5 text-[13px] ${
                  open === i ? "border-[#2a2320] bg-[#2a2320] text-[#fff8ec]" : "border-[#d9a46c] bg-[#fbe3c4]"
                }`}
              >
                {p.name}
              </button>
            </li>
          ))}
        </ul>
        {place && (
          <figure className="sun-shadow relative m-0 bg-[#fffaf0] p-2 pb-11">
            {place.photo ? (
              <Image
                {...photoProps(place)}
                alt={place.name}
                className={`block object-cover ${place.wide ? "h-[210px] w-[280px]" : "h-[280px] w-[210px]"}`}
              />
            ) : (
              <div className="flex h-[220px] w-[320px] max-w-full items-center justify-center bg-[#f6ead6] text-sm text-[#5a4234]">
                Photo coming soon
              </div>
            )}
            <figcaption className="absolute inset-x-0 bottom-3 text-center font-display italic">{place.name}</figcaption>
          </figure>
        )}
      </div>
    </div>
  );
}
