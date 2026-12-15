"use client";

import { useId } from "react";
import type { Palette } from "./palette";

/**
 * Technique 1: SVG noise filters, no packages.
 * Each cloud is three soft blurred ellipses (back, middle, front). The browser's feTurbulence
 * filter generates fractal noise and feDisplacementMap uses it to tear their edges into wisps.
 * The middle layer uses the shade colour, sitting a little lower, so each cloud gets a darker
 * underside. The trick of drawing the ellipse off-screen and showing only its box-shadow keeps
 * the blur soft without blurring any other content.
 */
function Cloud({
  x,
  y,
  w,
  h,
  palette,
  ids,
  drift,
}: {
  x: string;
  y: string;
  w: number;
  h: number;
  palette: Palette;
  ids: { back: string; mid: string; front: string };
  drift: number;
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
    <div
      aria-hidden="true"
      className="cloud-lab-drift"
      style={{ position: "absolute", left: x, top: y, width: w, height: h, animationDuration: `${drift}s` }}
    >
      {layer(ids.back, palette.light, 0, 16, 26)}
      {layer(ids.mid, palette.shade, 18, 22, 6, 0.7)}
      {layer(ids.front, palette.light, -6, 18, 0, 0.9)}
    </div>
  );
}

export default function SvgClouds({ palette }: { palette: Palette }) {
  const base = useId().replace(/:/g, "");
  const ids = { back: `${base}-back`, mid: `${base}-mid`, front: `${base}-front` };
  const sunSize = 120;

  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: palette.sky }}>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id={ids.back} x="-50%" y="-50%" width="200%" height="200%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={4} seed={3} />
          <feDisplacementMap in="SourceGraphic" scale={110} />
        </filter>
        <filter id={ids.mid} x="-50%" y="-50%" width="200%" height="200%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={3} seed={7} />
          <feDisplacementMap in="SourceGraphic" scale={95} />
        </filter>
        <filter id={ids.front} x="-50%" y="-50%" width="200%" height="200%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={2} seed={11} />
          <feDisplacementMap in="SourceGraphic" scale={70} />
        </filter>
      </svg>

      {/* sun: bright core, wide soft glow that fades into the sky */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: `calc(${palette.sun.x * 100}% - ${sunSize * 2}px)`,
          top: `calc(${palette.sun.y * 100}% - ${sunSize * 2}px)`,
          width: sunSize * 4,
          height: sunSize * 4,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${palette.sunGlow}cc 0%, ${palette.sunGlow}55 22%, ${palette.sunGlow}00 60%)`,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: `calc(${palette.sun.x * 100}% - ${sunSize / 2}px)`,
          top: `calc(${palette.sun.y * 100}% - ${sunSize / 2}px)`,
          width: sunSize,
          height: sunSize,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${palette.sunCore} 0%, ${palette.sunCore} 55%, ${palette.sunGlow} 100%)`,
          boxShadow: `0 0 60px 24px ${palette.sunGlow}99`,
        }}
      />

      <Cloud x="6%" y="30%" w={300} h={120} palette={palette} ids={ids} drift={70} />
      <Cloud x="38%" y="12%" w={220} h={90} palette={palette} ids={ids} drift={90} />
      <Cloud x="56%" y="58%" w={280} h={110} palette={palette} ids={ids} drift={80} />
    </div>
  );
}
