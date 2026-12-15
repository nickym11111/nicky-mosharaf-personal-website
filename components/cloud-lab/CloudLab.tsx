"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { PALETTES, type TimeOfDay } from "./palette";
import SvgClouds from "./SvgClouds";
import ShaderClouds from "./ShaderClouds";

// three.js only runs in the browser, so load the drei panel on the client only.
const DreiClouds = dynamic(() => import("./DreiClouds"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-black/5" />,
});

const PANELS = [
  {
    id: "svg",
    title: "1 · SVG noise filters",
    note: "No package. Built-in browser noise roughens soft blurred shapes into wisps; the sun is a gradient with a wide glow.",
    Component: SvgClouds,
  },
  {
    id: "shader",
    title: "2 · WebGL shader",
    note: "No package. Clouds are drawn from layered noise on the graphics card and lit by the sun, so edges facing it glow.",
    Component: ShaderClouds,
  },
  {
    id: "drei",
    title: "3 · @react-three/drei clouds",
    note: "Adds three.js (~150–200 KB). Volumetric clouds made of lit 3D sprites, with a glowing sun behind them.",
    Component: DreiClouds,
  },
] as const;

export default function CloudLab({ initial = "morning" }: { initial?: TimeOfDay }) {
  const [time, setTime] = useState<TimeOfDay>(initial);
  const palette = PALETTES[time];

  return (
    <main className="min-h-screen bg-[#faf7f0] px-6 py-10 text-[#2a2320] sm:px-10">
      <style>{`
        @keyframes cloud-lab-drift { from { transform: translateX(-40px) } to { transform: translateX(40px) } }
        .cloud-lab-drift { animation: cloud-lab-drift 80s ease-in-out infinite alternate; }
        @media (prefers-reduced-motion: reduce) { .cloud-lab-drift { animation: none } }
      `}</style>

      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="flex flex-col gap-3">
          <p className="text-xs uppercase tracking-widest text-[#5a4e44]">Test page · not linked from the site</p>
          <h1 className="font-display text-4xl">Cloud lab</h1>
          <p className="max-w-2xl text-[#4a4038]">
            Three ways to draw clouds and a matching sun. Switch the time of day to see how each one handles the
            home page&apos;s sky colours.
          </p>
          <div role="group" aria-label="Time of day" className="flex flex-wrap gap-2">
            {(Object.keys(PALETTES) as TimeOfDay[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTime(t)}
                aria-pressed={t === time}
                className={`rounded-full border px-4 py-2 text-sm ${
                  t === time ? "border-[#2a2320] bg-[#2a2320] text-white" : "border-[#d9cbb0] hover:border-[#2a2320]"
                }`}
              >
                {PALETTES[t].label}
              </button>
            ))}
          </div>
        </header>

        {PANELS.map(({ id, title, note, Component }) => (
          <section key={id} aria-labelledby={`${id}-title`} className="flex flex-col gap-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 id={`${id}-title`} className="font-display text-2xl">
                {title}
              </h2>
              <p className="max-w-xl text-sm text-[#5a4e44]">{note}</p>
            </div>
            <div className="h-[420px] overflow-hidden rounded-2xl">
              <Component palette={palette} />
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
