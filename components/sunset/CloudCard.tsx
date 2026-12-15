"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A text card shaped like a flat cartoon cloud.
 *
 * The card measures itself, then draws one white SVG shape around its content:
 * - a row of overlapping puffs along the top (sized to the card's width, so no gaps between them),
 * - a rounded lobe bulging out a little on each side,
 * - a flat bottom with softly rounded corners.
 * All parts share one fill, so together they read as a single cloud outline. Until the size is
 * known (first paint) the card shows a plain white rounded box. Cards bob gently; they stay still
 * for reduced motion (see CloudCardStyles).
 */

// Per-shape puff sizes and how far each puff sits down from the top edge, so cards differ.
const PATTERNS = [
  { sizes: [1.0, 1.35, 1.1, 0.9, 1.2], drops: [0.15, -0.05, 0.1, 0.2, 0.05] },
  { sizes: [1.15, 1.0, 1.3, 0.95, 1.1], drops: [0.0, 0.2, -0.05, 0.15, 0.1] },
  { sizes: [0.9, 1.2, 1.0, 1.35, 1.05], drops: [0.2, 0.05, 0.15, -0.05, 0.1] },
];

const SIDE = 18; // how far the side lobes bulge past the card, in px

type Circle = { cx: number; cy: number; r: number };

function cloudGeometry(w: number, h: number, shape: number) {
  const { sizes, drops } = PATTERNS[shape % PATTERNS.length];
  const n = Math.min(5, Math.max(3, Math.round(w / 150)));
  const slot = w / n;
  const puffs: Circle[] = Array.from({ length: n }, (_, i) => {
    const r = (slot * 1.15 * sizes[i]) / 2;
    // a positive drop moves the puff's centre below the top edge; the puff bulges up by r - cy
    return { cx: slot * (i + 0.5), cy: r * 0.25 * (1 + drops[i]), r };
  });
  const sideR = Math.min(h * 0.32, 70);
  const sides: Circle[] = [
    { cx: sideR - SIDE, cy: h * 0.55, r: sideR },
    { cx: w - sideR + SIDE, cy: h * 0.55, r: sideR },
  ];
  const bulge = Math.max(...puffs.map((p) => p.r - p.cy), 0);
  return { circles: [...puffs, ...sides], bulge };
}

export default function CloudCard({
  shape = 0,
  bob = 7,
  className = "",
  children,
}: {
  shape?: 0 | 1 | 2;
  /** Seconds per bob; give neighbouring cards different values so they don't move together. */
  bob?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const body = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = body.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.target.getBoundingClientRect();
      setSize({ w: Math.round(width), h: Math.round(height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const geo = size ? cloudGeometry(size.w, size.h, shape) : null;
  const pad = 4;

  return (
    <div className={`cloud-bob relative mx-5 ${className}`} style={{ animationDuration: `${bob}s` }}>
      {size && geo && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute overflow-visible"
          style={{ left: -SIDE - pad, top: -geo.bulge - pad }}
          width={size.w + 2 * (SIDE + pad)}
          height={size.h + geo.bulge + 2 * pad}
        >
          <g fill="#ffffff" transform={`translate(${SIDE + pad} ${geo.bulge + pad})`}>
            <rect x={0} y={0} width={size.w} height={size.h} rx={28} />
            {geo.circles.map((c, i) => (
              <circle key={i} cx={c.cx} cy={c.cy} r={c.r} />
            ))}
          </g>
        </svg>
      )}
      <div
        ref={body}
        className={`relative px-7 pb-8 pt-4 sm:px-10 sm:pb-9 sm:pt-5 ${size ? "" : "rounded-[28px] bg-white"}`}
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
  )
}
