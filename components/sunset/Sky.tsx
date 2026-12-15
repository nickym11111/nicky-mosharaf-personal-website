"use client";

import { useEffect, useRef } from "react";

/**
 * The scroll-driven sky. Every <section data-sky="#hex" data-time="8:04 AM"> on the page is a
 * stop: as you scroll between two sections the background blends from one colour to the next,
 * the sun sinks from the top right to below the horizon, and the clock shows the nearest time.
 * It writes styles straight to the DOM on each animation frame, so scrolling never re-renders React.
 *
 * It also lights the page: objects with the `sun-shadow` class (or that read the --sun-x/--sun-y
 * variables) cast a shadow away from the sun. As the sun sinks the shadow swings round, grows
 * longer and softer, warms from cool grey-blue to orange-brown, and fades out once the sun sets.
 * With reduced motion the shadow is set once and doesn't move.
 */
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const rgb = (c: number[]) => `rgb(${c.join(",")})`;

const SUN_START = hex("#f6d77a"); // pale morning sun
const SUN_END = hex("#f08a3c"); // deep orange at sunset

// Shadow colour through the day: cool morning, warm afternoon, orange-brown at golden hour.
const SHADOW_STOPS: [number, number[]][] = [
  [0, [70, 82, 100]],
  [0.45, [105, 72, 45]],
  [0.75, [140, 62, 32]],
  [1, [140, 62, 32]],
];
function shadowColour(p: number) {
  const k = SHADOW_STOPS.findIndex(([at]) => at >= p);
  if (k <= 0) return SHADOW_STOPS[0][1];
  const [a, ca] = SHADOW_STOPS[k - 1];
  const [b, cb] = SHADOW_STOPS[k];
  return mix(ca, cb, (p - a) / (b - a));
}

export default function Sky() {
  const sky = useRef<HTMLDivElement>(null);
  const sun = useRef<HTMLDivElement>(null);
  const clock = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("section[data-sky]")];
    if (!sections.length) return;
    let frame = 0;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let shadowSet = false;

    const update = () => {
      frame = 0;
      const mid = window.scrollY + window.innerHeight / 2;
      // Which two sections is the middle of the screen between?
      let i = sections.findIndex((s) => s.offsetTop + s.offsetHeight > mid);
      if (i === -1) i = sections.length - 1;
      const cur = sections[i];
      const next = sections[i + 1] ?? cur;
      const within = (mid - cur.offsetTop) / cur.offsetHeight;
      // Hold each section's colour for most of it, then blend over its last 40%.
      const t = Math.min(Math.max((within - 0.6) / 0.4, 0), 1);
      const colour = mix(hex(cur.dataset.sky!), hex(next.dataset.sky!), t);
      if (sky.current) sky.current.style.backgroundColor = rgb(colour);
      if (clock.current) clock.current.textContent = (t > 0.5 ? next : cur).dataset.time ?? "";

      // The sun sets over the whole page: high at the top, gone below the horizon by dusk.
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (sun.current) {
        const size = 90 + p * 110;
        sun.current.style.width = sun.current.style.height = `${size}px`;
        sun.current.style.top = `${8 + p * 92}vh`;
        sun.current.style.right = `${10 + p * 30}vw`;
        sun.current.style.backgroundColor = rgb(mix(SUN_START, SUN_END, Math.min(p * 1.15, 1)));
        sun.current.style.opacity = p > 0.9 ? String(Math.max(0, (1 - p) * 10)) : "1";

        // Shadows point from the sun towards the middle of the screen, i.e. away from the light.
        if (!(still && shadowSet)) {
          const w = window.innerWidth;
          const h = window.innerHeight;
          const sunX = w * (1 - (10 + p * 30) / 100) - size / 2;
          const sunY = h * ((8 + p * 92) / 100) + size / 2;
          const dx = w / 2 - sunX;
          const dy = h / 2 - sunY;
          const len = Math.hypot(dx, dy) || 1;
          const reach = 8 + 28 * p; // longer as the sun gets lower
          const alpha = (0.2 + 0.1 * p) * (p > 0.85 ? Math.max(0, (0.97 - p) / 0.12) : 1); // gone after sunset
          const root = document.documentElement.style;
          root.setProperty("--sun-x", `${((dx / len) * reach).toFixed(1)}px`);
          root.setProperty("--sun-y", `${((dy / len) * reach).toFixed(1)}px`);
          root.setProperty("--sun-blur", `${(16 + 14 * p).toFixed(1)}px`);
          root.setProperty("--sun-shade", `rgba(${shadowColour(p).join(",")},${alpha.toFixed(3)})`);
          shadowSet = true;
        }
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      {/* the sunlit shadow, shared by everything with class="sun-shadow" */}
      <style>{`
        :root { --sun-x: -6px; --sun-y: 9px; --sun-blur: 16px; --sun-shade: rgba(70,82,100,0.2); }
        .sun-shadow { box-shadow: var(--sun-x) var(--sun-y) var(--sun-blur) var(--sun-shade); }
      `}</style>
      <div ref={sky} aria-hidden="true" className="fixed inset-0 -z-10 bg-[#eef3f7]" />
      <div
        ref={sun}
        aria-hidden="true"
        className="fixed -z-10 h-[90px] w-[90px] rounded-full bg-[#f6d77a]"
        style={{ top: "8vh", right: "10vw" }}
      />
      <div className="fixed right-4 top-4 z-50 rounded-full bg-white/80 px-3.5 py-1.5 text-[13px] font-semibold tracking-wide text-[#2a2320] shadow-sm backdrop-blur sm:right-6 sm:top-5">
        <span ref={clock}>8:04 AM</span>
      </div>
    </>
  );
}
