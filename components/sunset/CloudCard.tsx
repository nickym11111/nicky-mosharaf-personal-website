"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A text card shaped like a classic cartoon cloud: a flat bottom with round bumps along the top,
 * small at the edges and biggest near the middle, so the outline rises into a triangular mound.
 *
 * The card measures its width and its text, then builds the cloud:
 * - one row of overlapping circles, all sitting on the same flat bottom line; their sizes follow
 *   `PEAKS` (small, bigger, biggest, smaller...), which gives the mound its triangle shape;
 * - a band along the bottom between the end circles, so the bottom is one flat line with the
 *   end circles rounding off its corners.
 * The circles are grown until the centred text block fits inside the cloud: its lower lines in the
 * wide body, its short top lines (label, title) up under the dome. Until it has measured itself, the card shows a plain white
 * rounded box. Cards bob gently and stay still for reduced motion (see CloudCardStyles).
 */

// Relative bump sizes from left to right: one big dome with smaller bumps sitting lower on each
// side, like classic cartoon clouds. Each card's dome sits in a slightly different place.
const PEAKS = [
  [0.45, 0.75, 1.0, 0.78, 0.48],
  [0.5, 0.82, 1.0, 0.7, 0.42],
  [0.42, 0.68, 0.9, 1.0, 0.52],
];

const SHADOW = "#eadfc9"; // a flat shadow along the bottom edge, a shade deeper than the cream sky
const SHADOW_DROP = 7; // px of room left below the cloud for its shadow

const TEXT_WIDTH = 0.66; // text block width as a share of the card's width
const BOTTOM_PAD = 26; // space between the text and the flat bottom, px
const EDGE_ROOM = 12; // minimum cloud around the text block, px
// Text in a card is centred, so its top lines (label, title) are short. Only the top part of the
// block has to fit under the dome, and only at this share of the full width; that keeps the
// dome compact and lets the text fill it.
const TOP_SHARE = 0.35;
const TOP_WIDTH = 0.62;

type Circle = { x: number; r: number }; // centre x and radius; every circle sits on the bottom line

function buildCloud(width: number, textH: number, peaks: number[], align: "center" | "left") {
  const textW = width * TEXT_WIDTH;
  const tx0 = (width - textW) / 2 - EDGE_ROOM;
  const tx1 = (width + textW) / 2 + EDGE_ROOM;
  const ty0 = BOTTOM_PAD - EDGE_ROOM / 2; // heights above the bottom line
  const ty1 = BOTTOM_PAD + textH + EDGE_ROOM;

  // grow the bumps until the whole text block sits inside the cloud
  for (let k = Math.max(40, textH / 2); k < 3000; k += 4) {
    const radii = peaks.map((p) => p * k);
    const first = radii[0];
    const last = radii[radii.length - 1];
    const step = (width - first - last) / (radii.length - 1);
    const circles: Circle[] = radii.map((r, i) => ({ x: first + step * i, r }));
    // neighbours must overlap, or the top would have notches between bumps
    if (circles.some((c, i) => i > 0 && c.x - circles[i - 1].x > (c.r + circles[i - 1].r) * 0.8)) continue;
    const band = Math.min(first, last); // height of the flat strip along the bottom
    const inside = (x: number, y: number) =>
      (y <= band && x >= circles[0].x && x <= circles[circles.length - 1].x) ||
      circles.some((c) => (x - c.x) ** 2 + (y - c.r) ** 2 <= c.r ** 2);
    let fits = true;
    const mid = width / 2;
    const half = (tx1 - tx0) / 2;
    for (let row = 0; row <= 8 && fits; row++) {
      const t = row / 8; // 0 = bottom of the text block, 1 = top
      const y = ty0 + (ty1 - ty0) * t;
      // full width for most of the block, narrowing towards the top lines
      const narrow = t <= 1 - TOP_SHARE ? 1 : 1 - (1 - TOP_WIDTH) * ((t - (1 - TOP_SHARE)) / TOP_SHARE);
      // centred text narrows around the middle; left-aligned text keeps its left edge
      const x0 = align === "left" ? tx0 : mid - half * narrow;
      for (let col = 0; col <= 14 && fits; col++) {
        fits = inside(x0 + ((2 * half * narrow) * col) / 14, y);
      }
    }
    if (fits) {
      const height = Math.max(...radii.map((r) => 2 * r));
      return { circles, band, height, textW };
    }
  }
  return null;
}

export default function CloudCard({
  shape = 0,
  bob = 7,
  align = "center",
  className = "",
  children,
}: {
  shape?: 0 | 1 | 2;
  /** How the text lines up inside the cloud; the cloud's shape is fitted to match. */
  align?: "center" | "left";
  /** Seconds per bob; give neighbouring cards different values so they don't move together. */
  bob?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number | null>(null);
  const [textH, setTextH] = useState<number | null>(null);

  useEffect(() => {
    const w = wrap.current;
    const c = content.current;
    if (!w || !c) return;
    const ro = new ResizeObserver(() => {
      setWidth(Math.round(w.getBoundingClientRect().width));
      setTextH(Math.round(c.getBoundingClientRect().height));
    });
    ro.observe(w);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  const cloud = width !== null && textH !== null ? buildCloud(width, textH, PEAKS[shape], align) : null;

  return (
    <div
      ref={wrap}
      className={`cloud-bob relative ${className}`}
      style={{ animationDuration: `${bob}s`, height: cloud ? cloud.height : undefined }}
    >
      {cloud && width !== null && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 overflow-visible"
          width={width}
          height={cloud.height + SHADOW_DROP}
          viewBox={`0 0 ${width} ${cloud.height + SHADOW_DROP}`}
        >
          {/* the same shape twice: a shadow nudged down, then the white cloud on top */}
          {[
            { fill: SHADOW, dy: SHADOW_DROP },
            { fill: "#ffffff", dy: 0 },
          ].map(({ fill, dy }) => (
            <g
              key={fill}
              fill={fill}
              // the shadow copy slides with the sun (see Sky); the white cloud stays put
              style={
                dy
                  ? { transform: "translate(calc(var(--sun-x, 0px) * 0.6), calc(var(--sun-y, 7px) * 0.6 + 3px))" }
                  : undefined
              }
            >
              {cloud.circles.map((c) => (
                <circle key={c.x} cx={c.x} cy={cloud.height - c.r} r={c.r} />
              ))}
              <rect
                x={cloud.circles[0].x}
                y={cloud.height - cloud.band}
                width={cloud.circles[cloud.circles.length - 1].x - cloud.circles[0].x}
                height={cloud.band}
              />
            </g>
          ))}
        </svg>
      )}
      <div
        ref={content}
        className={`${align === "left" ? "text-left" : "text-center"} ${cloud ? "absolute" : "relative mx-auto rounded-[32px] bg-white p-8"}`}
        style={{
          width: width !== null ? width * TEXT_WIDTH : undefined,
          ...(cloud && width !== null && textH !== null
            ? { left: (width - cloud.textW) / 2, top: cloud.height - BOTTOM_PAD - textH }
            : {}),
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** The keyframes for CloudCard's gentle bob; render once on the page. */
export function CloudCardStyles() {
  return (
    <style>{`
      @keyframes cloud-bob { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-8px) } }
      .cloud-bob { animation: cloud-bob ease-in-out infinite; }
      @media (prefers-reduced-motion: reduce) { .cloud-bob { animation: none } }
    `}</style>
  );
}
