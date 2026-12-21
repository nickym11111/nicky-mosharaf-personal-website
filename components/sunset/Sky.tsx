"use client";

import { useEffect, useRef } from "react";

/**
 * The scroll-driven sky. Every <section data-sky="#hex" data-time="8:04 AM"> on the page is a
 * stop: as you scroll between two sections the background blends from one colour to the next,
 * over about a screen of scrolling centred on the edge between them. A section can list in-between
 * colours to pass through on the way to the next one (data-via="#hex,#hex") and stretch its blend
 * (data-blend="1.8" screens' worth), for big changes like golden hour to night.
 * the sun sinks from the top right to below the horizon, and the clock shows the nearest time.
 * It writes styles straight to the DOM on each animation frame, so scrolling never re-renders React.
 *
 * It also lights the page: objects with the `sun-shadow` class (or that read the --sun-x/--sun-y
 * variables) cast a shadow away from the sun. As the sun sinks the shadow swings round, grows
 * longer and softer, warms from cool grey-blue to orange-brown, and fades out once the sun sets.
 * With reduced motion the shadow is set once and doesn't move.
 */
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: number[], b: number[], t: number, round = true) =>
  a.map((v, i) => (round ? Math.round(v + (b[i] - v) * t) : v + (b[i] - v) * t));
const rgb = (c: number[]) => `rgb(${c.join(",")})`;

// Sky colours are blended in OKLab, which follows how bright and saturated colours look to the eye,
// so in-between colours stay clear (orange to purple passes through rose, not muddy brown).
const toLinear = (c: number) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const fromLinear = (c: number) =>
  Math.round(255 * Math.min(Math.max(c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055, 0), 1));
function toOklab([r, g, b]: number[]) {
  const [R, G, B] = [r, g, b].map(toLinear);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}
function fromOklab([L, A, B]: number[]) {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map(fromLinear);
}
/** The colour a share `t` (0 to 1) of the way along a list of hex colours, evenly spaced. */
function along(stops: string[], t: number) {
  const seg = t * (stops.length - 1);
  const k = Math.min(Math.floor(seg), stops.length - 2);
  return fromOklab(mix(toOklab(hex(stops[k])), toOklab(hex(stops[k + 1])), seg - k, false));
}

const BLEND = 0.9; // screens of scrolling each colour change takes, unless a section asks for more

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
    // Tells CSS the sky is running, so sections can drop the fallback backgrounds they need
    // without it (see the dark section in app/page.tsx).
    document.documentElement.classList.add("sky-on");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let shadowSet = false;

    const update = () => {
      frame = 0;
      const mid = window.scrollY + window.innerHeight / 2;
      // Which section is the middle of the screen in, and which of its edges is it nearer?
      let i = sections.findIndex((s) => s.offsetTop + s.offsetHeight > mid);
      if (i === -1) i = sections.length - 1;
      const top = sections[i].offsetTop;
      const bottom = top + sections[i].offsetHeight;
      const [a, b, edge] =
        mid - top < bottom - mid && i > 0
          ? [i - 1, i, top]
          : i < sections.length - 1
            ? [i, i + 1, bottom]
            : [i, i, bottom];
      // Blend across the edge over about a screen of scrolling, centred on it (longer where a
      // section asks for it with data-blend), but never past the middle of either section.
      const span = window.innerHeight * BLEND * Number(sections[a].dataset.blend ?? 1);
      // The middle of the screen can't go above half a screen from the top or below half a screen
      // from the bottom, so blends near either end must finish within that range.
      const lowest = document.documentElement.scrollHeight - window.innerHeight / 2;
      const highest = window.innerHeight / 2;
      const before = Math.max(Math.min(span / 2, sections[a].offsetHeight / 2, edge - highest), 1);
      const after = Math.max(Math.min(span / 2, sections[b].offsetHeight / 2, lowest - edge), 1);
      const t = a === b ? 0 : Math.min(Math.max((mid - (edge - before)) / (before + after), 0), 1);
      // pass through any in-between colours the earlier section lists (data-via)
      const stops = [sections[a].dataset.sky!, ...(sections[a].dataset.via?.split(",") ?? []), sections[b].dataset.sky!];
      if (sky.current) sky.current.style.backgroundColor = rgb(along(stops, t));
      if (clock.current) clock.current.textContent = sections[t > 0.5 ? b : a].dataset.time ?? "";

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
      document.documentElement.classList.remove("sky-on");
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
        .sky-on section[data-dark] { background: none !important; }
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
