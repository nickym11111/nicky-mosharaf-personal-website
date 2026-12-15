"use client";

import { useEffect, useRef } from "react";
import Clouds from "./Clouds";

/**
 * The scroll-driven sky. Every <section data-sky="#hex" data-time="8:04 AM"> on the page is a
 * stop: as you scroll between two sections the background blends from one colour to the next,
 * the clouds change colour with it, the sun sinks from the top right to below the horizon, and the
 * clock shows the nearest time.
 * It writes styles straight to the DOM on each animation frame, so scrolling never re-renders React.
 */
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const rgb = (c: number[]) => `rgb(${c.join(",")})`;

const SUN_START = hex("#f6d77a"); // pale morning sun
const SUN_END = hex("#f08a3c"); // deep orange at sunset

export default function Sky() {
  const sky = useRef<HTMLDivElement>(null);
  const sun = useRef<HTMLDivElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const clouds = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("section[data-sky]")];
    if (!sections.length) return;
    let frame = 0;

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
      const cloud = mix(hex(cur.dataset.cloud ?? "#ffffff"), hex(next.dataset.cloud ?? "#ffffff"), t);
      clouds.current?.style.setProperty("--cloud", rgb(cloud));
      // shaded underside: halfway between the cloud and a darker version of the sky
      const shade = mix(cloud, colour.map((v) => v * 0.78), 0.5);
      clouds.current?.style.setProperty("--cloud-shade", rgb(shade));
      if (clock.current) clock.current.textContent = (t > 0.5 ? next : cur).dataset.time ?? "";

      // The sun sets over the whole page: high at the top, gone below the horizon by dusk.
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (sun.current) {
        const size = 90 + p * 110;
        sun.current.style.width = sun.current.style.height = `${size}px`;
        sun.current.style.top = `${8 + p * 92}vh`;
        sun.current.style.right = `${10 + p * 30}vw`;
        // a glowing sun: a near-white centre fading to its colour, with a soft halo
        const glow = mix(SUN_START, SUN_END, Math.min(p * 1.15, 1));
        const core = mix(glow, [255, 255, 255], 0.7);
        sun.current.style.background = `radial-gradient(circle, ${rgb(core)} 0%, ${rgb(core)} 45%, ${rgb(glow)} 100%)`;
        sun.current.style.boxShadow = `0 0 ${size * 0.7}px ${size * 0.3}px rgba(${glow.join(",")},0.5)`;
        sun.current.style.opacity = p > 0.9 ? String(Math.max(0, (1 - p) * 10)) : "1";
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
      <div ref={sky} aria-hidden="true" className="fixed inset-0 -z-10 bg-[#eef3f7]" />
      <div
        ref={sun}
        aria-hidden="true"
        className="fixed -z-10 h-[90px] w-[90px] rounded-full bg-[#f6d77a]"
        style={{ top: "8vh", right: "10vw" }}
      />
      {/* clouds float in front of the sun, behind the page content */}
      <div ref={clouds} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <Clouds />
      </div>
      <div className="fixed right-4 top-4 z-50 rounded-full bg-white/80 px-3.5 py-1.5 text-[13px] font-semibold tracking-wide text-[#2a2320] shadow-sm backdrop-blur sm:right-6 sm:top-5">
        <span ref={clock}>8:04 AM</span>
      </div>
    </>
  );
}
