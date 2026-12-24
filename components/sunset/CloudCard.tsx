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
 * wide body, its short top lines (label, title) up under the dome. The dome can only grow so tall
 * (MAX_CROWN); past that, as on phones where the text wraps into a tall block, the same crown is
 * lifted onto a body with rounded bottom corners and small bumps down its sides, rather than ballooning into a blob. Until it has measured itself, the card shows a plain white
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

// The bumpy top never gets taller than this share of the card's width, so it keeps the wide,
// flat-bottomed look of the desktop clouds. When narrow cards (phones, tablets) need more room
// for their text, the cloud grows a straight-sided body under the same top instead of the bumps
// ballooning into one round blob.
const MAX_CROWN = 0.58;
// Narrow cards are mostly straight-sided body, so their text can run wider.
const NARROW = 400; // px: phone and tablet cards are 300-350 px wide, desktop ones 400+
const NARROW_TEXT_WIDTH = 0.78;

type Circle = { x: number; r: number }; // centre x and radius; every circle sits on the crown's bottom line

/**
 * The cloud is the classic shape (a row of circles on a flat strip) lifted by `lift` px, sitting on
 * a straight-sided body with rounded bottom corners. With lift 0 it is just the classic shape.
 */
type Cloud = {
  circles: Circle[];
  band: number;
  lift: number;
  end: number;
  height: number;
  textW: number;
  /** Bumps down both sides of the body, so a tall cloud stays puffy instead of becoming a box. */
  puffs: Puff[];
  /** How far the body's straight edge sits in from each side when it has puffs (0 when it doesn't). */
  inset: number;
};
/** A side lobe: centre height above the bottom line, radius, how far it sticks out past the card's edge, and which side. */
type Puff = { y: number; r: number; out: number; side: "left" | "right" };
/** A lobe's centre x. */
const puffX = (p: Puff, width: number) => (p.side === "left" ? p.r - p.out : width - p.r + p.out);

// Side lobes bulge out past the card's edge into the page margin (the SVG draws outside its box), so a
// tall cloud on a phone gets an uneven outline instead of a box's straight sides. Lobes are staggered
// between the left and right sides and vary in size and how far they stick out.
const PUFF_SIZE = 0.85; // radius, as a share of the end bump's
const PUFF_OUT = 16; // px the biggest lobes reach past the card's edge; page margins on phones are ~23 px

/** The lobes down each side of a body `lift` px tall, between the bottom corners and the crown. */
function sidePuffs(end: number, lift: number): { puffs: Puff[]; inset: number } {
  const r = end * PUFF_SIZE;
  if (lift < r) return { puffs: [], inset: 0 };
  const n = Math.max(1, Math.round(lift / (1.5 * r)));
  const puffs: Puff[] = [];
  for (let i = 0; i < n; i++) {
    const big = i % 2 === 0;
    // left side: lobes centred in each slot; right side: shifted, so the two sides don't mirror
    puffs.push({ y: end + (lift * (i + 0.5)) / n, r: r * (big ? 1 : 0.8), out: PUFF_OUT * (big ? 1 : 0.55), side: "left" });
    puffs.push({
      y: end + (lift * (i + (n === 1 ? 0.35 : 0.8))) / n,
      r: r * (big ? 0.85 : 1),
      out: PUFF_OUT * (big ? 0.6 : 1),
      side: "right",
    });
  }
  return { puffs, inset: 0 };
}


function makeCloud(width: number, k: number, peaks: number[], lift: number): Omit<Cloud, "textW"> | null {
  const radii = peaks.map((p) => p * k);
  // a body needs matching end bumps so its straight sides meet both of them cleanly
  if (lift > 0) radii[0] = radii[radii.length - 1] = Math.min(radii[0], radii[radii.length - 1]);
  const first = radii[0];
  const last = radii[radii.length - 1];
  const step = (width - first - last) / (radii.length - 1);
  const circles: Circle[] = radii.map((r, i) => ({ x: first + step * i, r }));
  // neighbours must overlap, or the top would have notches between bumps
  if (circles.some((c, i) => i > 0 && c.x - circles[i - 1].x > (c.r + circles[i - 1].r) * 0.8)) return null;
  const band = Math.min(first, last); // height of the flat strip along the crown's bottom
  const { puffs, inset } = lift > 0 ? sidePuffs(first, lift) : { puffs: [], inset: 0 };
  return { circles, band, lift, end: first, height: lift + Math.max(...radii.map((r) => 2 * r)), puffs, inset };
}

/** Is the point (x, y) inside the cloud? y is the height above the bottom line. */
function inside(c: Omit<Cloud, "textW">, width: number, x: number, y: number) {
  const { circles, band, lift, end, puffs, inset } = c;
  const a = circles[0].x;
  const b = circles[circles.length - 1].x;
  // the crown: the circles and the flat strip under them, lifted
  if (y >= lift && y <= lift + band && x >= a && x <= b) return true;
  if (circles.some((ci) => (x - ci.x) ** 2 + (y - lift - ci.r) ** 2 <= ci.r ** 2)) return true;
  if (lift === 0) return false;
  // the body: sides between the end bumps (straight, or bumpy when it has puffs), and rounded bottom corners
  if (y >= end && y <= lift + end && x >= inset && x <= width - inset) return true;
  if (puffs.some((p) => (x - puffX(p, width)) ** 2 + (y - p.y) ** 2 <= p.r ** 2)) return true;
  if (y >= 0 && y <= end && x >= a && x <= b) return true;
  return [a, b].some((cx) => (x - cx) ** 2 + (y - end) ** 2 <= end ** 2);
}

function buildCloud(width: number, textH: number, peaks: number[], align: "center" | "left"): Cloud | null {
  const textW = width * (width < NARROW ? NARROW_TEXT_WIDTH : TEXT_WIDTH);
  const tx0 = (width - textW) / 2 - EDGE_ROOM;
  const tx1 = (width + textW) / 2 + EDGE_ROOM;
  const ty0 = BOTTOM_PAD - EDGE_ROOM / 2; // heights above the bottom line
  const ty1 = BOTTOM_PAD + textH + EDGE_ROOM;
  const mid = width / 2;
  const half = (tx1 - tx0) / 2;

  const fits = (c: Omit<Cloud, "textW">) => {
    for (let row = 0; row <= 8; row++) {
      const t = row / 8; // 0 = bottom of the text block, 1 = top
      const y = ty0 + (ty1 - ty0) * t;
      // full width for most of the block, narrowing towards the top lines
      const narrow = t <= 1 - TOP_SHARE ? 1 : 1 - (1 - TOP_WIDTH) * ((t - (1 - TOP_SHARE)) / TOP_SHARE);
      // centred text narrows around the middle; left-aligned text keeps its left edge
      const x0 = align === "left" ? tx0 : mid - half * narrow;
      for (let col = 0; col <= 14; col++) {
        if (!inside(c, width, x0 + (2 * half * narrow * col) / 14, y)) return false;
      }
    }
    return true;
  };

  // grow the bumps until the whole text block sits inside the cloud, up to the crown's size limit
  const maxK = (MAX_CROWN * width) / (2 * Math.max(...peaks));
  let largest: Omit<Cloud, "textW"> | null = null;
  for (let k = Math.max(40, textH / 2); k <= maxK; k += 4) {
    const c = makeCloud(width, k, peaks, 0);
    if (!c) continue;
    if (fits(c)) return { ...c, textW };
    largest = c;
  }
  // still too much text: keep the biggest crown allowed and raise it on a body until the text fits
  const k = largest ? largest.circles[0].r / peaks[0] : maxK;
  for (let lift = 4; lift < 3000; lift += 4) {
    const c = makeCloud(width, Math.min(k, maxK), peaks, lift);
    if (c && fits(c)) return { ...c, textW };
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
                <circle key={c.x} cx={c.x} cy={cloud.height - cloud.lift - c.r} r={c.r} />
              ))}
              <rect
                x={cloud.circles[0].x}
                y={cloud.height - cloud.lift - cloud.band}
                width={cloud.circles[cloud.circles.length - 1].x - cloud.circles[0].x}
                height={cloud.band}
              />
              {cloud.lift > 0 && (
                <>
                  {/* the body under the crown: straight sides, rounded bottom corners */}
                  <rect
                    x={cloud.inset}
                    y={cloud.height - cloud.lift - cloud.end}
                    width={width - 2 * cloud.inset}
                    height={cloud.lift}
                  />
                  {cloud.puffs.map((p) => {
                    return <circle key={`${p.side}-${p.y}`} cx={puffX(p, width)} cy={cloud.height - p.y} r={p.r} />;
                  })}
                  <rect
                    x={cloud.circles[0].x}
                    y={cloud.height - cloud.end}
                    width={cloud.circles[cloud.circles.length - 1].x - cloud.circles[0].x}
                    height={cloud.end}
                  />
                  <circle cx={cloud.circles[0].x} cy={cloud.height - cloud.end} r={cloud.end} />
                  <circle cx={cloud.circles[cloud.circles.length - 1].x} cy={cloud.height - cloud.end} r={cloud.end} />
                </>
              )}
            </g>
          ))}
        </svg>
      )}
      <div
        ref={content}
        className={`${align === "left" ? "text-left" : "text-center"} ${cloud ? "absolute" : "relative mx-auto rounded-[32px] bg-white p-8"}`}
        style={{
          width: width !== null ? (cloud ? cloud.textW : width * TEXT_WIDTH) : undefined,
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
