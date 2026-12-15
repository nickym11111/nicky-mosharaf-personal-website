"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A text card shaped like a cartoon cloud: one continuous scalloped outline all the way round.
 *
 * The card measures its content and traces a very rounded rectangle around it. It walks that
 * outline clockwise, dropping points at varied spacing, and joins each pair of points with an
 * arc that bulges outward. Bumps are big and round along the top, medium on the sides, and
 * smaller and flatter along the bottom, the way real cloud bottoms flatten out. Each `shape`
 * uses a different rhythm of bump sizes so neighbouring cards don't match.
 *
 * Until the size is known (first paint) the card shows a plain white rounded box. Cards bob
 * gently and stay still for reduced motion (see CloudCardStyles).
 */

// Multipliers applied to bump spacing in turn, one rhythm per shape.
const RHYTHMS = [
  [1.0, 1.3, 0.85, 1.15, 0.95, 1.25, 0.9],
  [1.2, 0.9, 1.1, 1.35, 0.85, 1.0, 1.15],
  [0.9, 1.15, 1.3, 0.95, 1.2, 0.85, 1.05],
];

const MARGIN = 70; // room around the card for bumps to bulge into, in px

type Pt = { x: number; y: number; ny: number }; // ny: vertical part of the outward normal

/** A point a distance `s` clockwise along a rounded rectangle, starting at the top-left. */
function pointAt(s: number, w: number, h: number, r: number): Pt {
  const top = w - 2 * r;
  const side = h - 2 * r;
  const arc = (Math.PI / 2) * r;
  const corner = (cx: number, cy: number, startAngle: number, d: number): Pt => {
    const a = startAngle + d / r;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a), ny: Math.sin(a) };
  };
  const segs: [number, (d: number) => Pt][] = [
    [top, (d) => ({ x: r + d, y: 0, ny: -1 })],
    [arc, (d) => corner(w - r, r, -Math.PI / 2, d)],
    [side, (d) => ({ x: w, y: r + d, ny: 0 })],
    [arc, (d) => corner(w - r, h - r, 0, d)],
    [top, (d) => ({ x: w - r - d, y: h, ny: 1 })],
    [arc, (d) => corner(r, h - r, Math.PI / 2, d)],
    [side, (d) => ({ x: 0, y: h - r - d, ny: 0 })],
    [arc, (d) => corner(r, r, Math.PI, d)],
  ];
  for (const [len, at] of segs) {
    if (s <= len) return at(s);
    s -= len;
  }
  return { x: r, y: 0, ny: -1 };
}

function cloudPath(w: number, h: number, shape: number) {
  const r = Math.min(w, h) * 0.42;
  const perimeter = 2 * (w - 2 * r) + 2 * (h - 2 * r) + 2 * Math.PI * r;
  const rhythm = RHYTHMS[shape % RHYTHMS.length];

  // walk the outline, choosing the next gap from where we are (top, side or bottom)
  const gaps: number[] = [];
  let s = 0;
  for (let i = 0; s < perimeter; i++) {
    const { ny } = pointAt(s, w, h, r);
    const base =
      ny < -0.5 ? Math.min(Math.max(w * 0.2, 80), 150) : ny > 0.5 ? Math.min(Math.max(w * 0.17, 70), 130) : Math.min(Math.max(h * 0.45, 60), 105);
    const gap = base * rhythm[i % rhythm.length];
    gaps.push(gap);
    s += gap;
  }
  // stretch the gaps slightly so the last bump lands exactly back at the start
  const stretch = perimeter / gaps.reduce((a, b) => a + b, 0);
  const pts: Pt[] = [];
  s = 0;
  for (const g of gaps) {
    pts.push(pointAt(s, w, h, r));
    s += g * stretch;
  }

  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const chord = Math.hypot(b.x - a.x, b.y - a.y);
    // round bumps on top and sides; a larger radius on the bottom makes flatter bumps
    const bottom = (a.ny + b.ny) / 2 > 0.5;
    const radius = chord * (bottom ? 0.95 : 0.56);
    // clockwise walk + sweep-flag 1 = each arc bulges outward
    d += ` A ${radius.toFixed(1)} ${radius.toFixed(1)} 0 0 1 ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }
  return `${d} Z`;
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

  return (
    <div className={`cloud-bob relative mx-8 ${className}`} style={{ animationDuration: `${bob}s` }}>
      {size && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute overflow-visible"
          style={{ left: -MARGIN, top: -MARGIN }}
          width={size.w + 2 * MARGIN}
          height={size.h + 2 * MARGIN}
          viewBox={`${-MARGIN} ${-MARGIN} ${size.w + 2 * MARGIN} ${size.h + 2 * MARGIN}`}
        >
          <path d={cloudPath(size.w, size.h, shape)} fill="#ffffff" />
        </svg>
      )}
      <div
        ref={body}
        className={`relative px-8 py-8 sm:px-10 sm:py-9 ${size ? "" : "rounded-[40px] bg-white"}`}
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
