"use client";

import { useId } from "react";

/**
 * Soft, realistic clouds made with SVG noise filters (no packages).
 * Each cloud is three blurred ellipses. The browser's feTurbulence filter generates fractal
 * noise and feDisplacementMap uses it to tear their edges into wisps. The middle layer uses
 * the darker --cloud-shade colour and sits a little lower, giving each cloud a shaded underside.
 * Colours come from --cloud and --cloud-shade, which <Sky> blends as you scroll.
 *
 * Each ellipse is drawn off-screen and only its box-shadow is shown, so the blur stays soft
 * without blurring anything else.
 */
const CLOUDS = [
  { left: "4vw", top: "14vh", w: 300, h: 110, drift: 95, delay: 0 },
  { left: "55vw", top: "10vh", w: 200, h: 80, drift: 120, delay: -40 },
  { left: "28vw", top: "58vh", w: 320, h: 120, drift: 105, delay: -20 },
  { left: "74vw", top: "42vh", w: 240, h: 90, drift: 130, delay: -70 },
  { left: "8vw", top: "80vh", w: 190, h: 75, drift: 110, delay: -55 },
];

function Cloud({
  w,
  h,
  ids,
}: {
  w: number;
  h: number;
  ids: { back: string; mid: string; front: string };
}) {
  const layer = (filter: string, color: string, dy: number, blur: number, spread: number, opacity = 1) => (
    <div
      style={{
        position: "absolute",
        left: -w,
        top: -h,
        width: w,
        height: h,
        borderRadius: "50%",
        boxShadow: `${w}px ${h + dy}px ${blur}px ${spread}px ${color}`,
        filter: `url(#${filter})`,
        opacity,
      }}
    />
  );
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      {layer(ids.back, "var(--cloud, #ffffff)", 0, 16, 24)}
      {layer(ids.mid, "var(--cloud-shade, #c9d4de)", 16, 20, 4, 0.7)}
      {layer(ids.front, "var(--cloud, #ffffff)", -6, 16, 0, 0.9)}
    </div>
  );
}

export default function Clouds() {
  const base = useId().replace(/:/g, "");
  const ids = { back: `${base}-back`, mid: `${base}-mid`, front: `${base}-front` };
  return (
    <>
      <style>{`
        @keyframes cloud-drift { from { transform: translateX(-3vw) } to { transform: translateX(3vw) } }
        .cloud-drift { animation: cloud-drift ease-in-out infinite alternate; }
        @media (prefers-reduced-motion: reduce) { .cloud-drift { animation: none } }
      `}</style>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id={ids.back} x="-50%" y="-50%" width="200%" height="200%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={4} seed={3} />
          <feDisplacementMap in="SourceGraphic" scale={100} />
        </filter>
        <filter id={ids.mid} x="-50%" y="-50%" width="200%" height="200%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={3} seed={7} />
          <feDisplacementMap in="SourceGraphic" scale={85} />
        </filter>
        <filter id={ids.front} x="-50%" y="-50%" width="200%" height="200%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={2} seed={11} />
          <feDisplacementMap in="SourceGraphic" scale={65} />
        </filter>
      </svg>
      {CLOUDS.map((c, i) => (
        <div
          key={i}
          className="cloud-drift absolute"
          style={{ left: c.left, top: c.top, animationDuration: `${c.drift}s`, animationDelay: `${c.delay}s` }}
        >
          <Cloud w={c.w} h={c.h} ids={ids} />
        </div>
      ))}
    </>
  );
}
