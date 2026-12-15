"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A text card drawn as one of the site's flat cartoon clouds.
 *
 * Uses the exact cloud shapes from the original background clouds (same puffs, same sizes and
 * positions, on a 200 x 100 grid). The card measures its content, scales the shape uniformly so
 * the cloud is as wide as the content, and lines the content up with the top of the cloud's
 * body. The only change from the background clouds is that the flat base extends down to fit
 * the text. Until the size is known (first paint) the card shows a plain white rounded box.
 * Cards bob gently and stay still for reduced motion (see CloudCardStyles).
 */
type Shape = { circles: [number, number, number][]; base: [number, number, number, number] };

// Copied from the background clouds (commit e5152ca, components/sunset/Clouds.tsx).
const SHAPES: Shape[] = [
  { circles: [[52, 66, 26], [92, 50, 38], [138, 60, 30], [166, 74, 18]], base: [30, 66, 150, 30] },
  { circles: [[60, 62, 30], [108, 56, 36], [146, 70, 22]], base: [36, 66, 128, 30] },
  { circles: [[44, 72, 18], [78, 58, 28], [118, 46, 36], [156, 66, 24]], base: [28, 70, 150, 26] },
];

/** How far above the base (in shape units) the text may start; the puffs are solid there. */
const TEXT_ABOVE_BASE = 20;

function extent(shape: Shape) {
  const [bx, by, bw] = shape.base;
  const minX = Math.min(bx, ...shape.circles.map(([cx, , r]) => cx - r));
  const maxX = Math.max(bx + bw, ...shape.circles.map(([cx, , r]) => cx + r));
  const topY = Math.min(...shape.circles.map(([, cy, r]) => cy - r));
  return { minX, maxX, topY, textTop: by - TEXT_ABOVE_BASE };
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

  const s = SHAPES[shape];
  const e = extent(s);
  const [bx, by, bw, bh] = s.base;

  let svg = null;
  if (size) {
    const scale = size.w / (e.maxX - e.minX);
    const above = (e.textTop - e.topY) * scale; // puff height above where the text starts
    // the base runs from its usual top down to the bottom of the text
    const baseBottom = e.textTop + size.h / scale;
    svg = (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute left-0 overflow-visible"
        style={{ top: -above }}
        width={size.w}
        height={size.h + above}
        viewBox={`${e.minX} ${e.topY} ${e.maxX - e.minX} ${baseBottom - e.topY}`}
      >
        <g fill="#ffffff">
          {s.circles.map(([cx, cy, r]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
          ))}
          <rect x={bx} y={by} width={bw} height={baseBottom - by} rx={bh / 2} />
        </g>
      </svg>
    );
  }

  return (
    <div className={`cloud-bob relative ${className}`} style={{ animationDuration: `${bob}s` }}>
      {svg}
      <div
        ref={body}
        className={`relative px-10 pb-8 pt-2 sm:px-12 sm:pb-9 ${size ? "" : "rounded-[28px] bg-white"}`}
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
