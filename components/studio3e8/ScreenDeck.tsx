"use client";

import Image from "next/image";
import { useState } from "react";

export type ScreenPair = {
  name: string;
  /** File stem: /images/studio3e8/touchscreen-<file>-before.jpg and -after.jpg */
  file: string;
  before: string;
  after: string;
};

/**
 * The touchscreen before/after pairs as a stack of cards. One pair sits on top; the others peek out
 * behind it, tilted like the time cards on the home page. The tabs, the arrows, or a click on the
 * top card bring the next pair to the front.
 */
export default function ScreenDeck({ pairs, start = 0 }: { pairs: readonly ScreenPair[]; start?: number }) {
  const [active, setActive] = useState(start);
  const n = pairs.length;
  const go = (i: number) => setActive(((i % n) + n) % n);

  return (
    <div className="flex flex-col gap-5">
      {/* the stack: every card sits in the same grid cell, so the stack is as tall as one card */}
      <div className="grid px-2 pt-2 pb-5">
        {pairs.map((pair, i) => {
          const depth = (i - active + n) % n; // 0 = on top
          const behind = depth > 0;
          return (
            <div
              key={pair.file}
              aria-hidden={behind}
              inert={behind}
              className="col-start-1 row-start-1 rounded-lg border border-[#e7dcc6] bg-[#fffdf6] p-3 shadow-[0_12px_26px_rgba(120,90,40,0.16)] transition-transform duration-300 ease-out motion-reduce:transition-none"
              style={{
                zIndex: n - depth,
                transform:
                  depth === 0
                    ? "none"
                    : depth === 1
                      ? "translate(12px, 12px) rotate(1.8deg) scale(0.97)"
                      : "translate(-10px, 20px) rotate(-2deg) scale(0.94)",
              }}
            >
              <button
                type="button"
                onClick={() => go(active + 1)}
                className={`block w-full cursor-pointer text-left transition-opacity duration-300 motion-reduce:transition-none ${
                  behind ? "opacity-0" : "opacity-100"
                }`}
              >
                <span className="sr-only">{pair.name}, before and after. Show the next screen.</span>
                <span className="grid grid-cols-2 gap-2.5">
                  {(["before", "after"] as const).map((when) => (
                    <span key={when} className="flex flex-col gap-1.5">
                      <Image
                        src={`/images/studio3e8/touchscreen-${pair.file}-${when}.jpg`}
                        alt={`${pair.name} screen, ${when} the redesign: ${pair[when]}`}
                        width={1200}
                        height={760}
                        sizes="(min-width: 1024px) 290px, 44vw"
                        className="aspect-[16/10] w-full rounded-md bg-[#1d1f21] object-contain"
                      />
                      <span className="font-mono text-[11px] font-semibold tracking-[1px] text-[#5a4e44]">
                        {when.toUpperCase()}
                      </span>
                    </span>
                  ))}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {/* controls */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => go(active - 1)}
          aria-label="Previous screen"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e7dcc6] bg-[#fffdf6] hover:bg-white"
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        {pairs.map((pair, i) => (
          <button
            key={pair.file}
            type="button"
            onClick={() => go(i)}
            aria-pressed={i === active}
            className={`h-11 rounded-full border px-4 text-[13px] font-semibold ${
              i === active
                ? "border-[#2a2320] bg-[#2a2320] text-[#fffdf6]"
                : "border-[#e7dcc6] bg-[#fffdf6] text-[#2a2320] hover:bg-white"
            }`}
          >
            {pair.name}
          </button>
        ))}
        <button
          type="button"
          onClick={() => go(active + 1)}
          aria-label="Next screen"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e7dcc6] bg-[#fffdf6] hover:bg-white"
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
      <p aria-live="polite" className="sr-only">
        Showing {pairs[active].name}, {active + 1} of {n}
      </p>
    </div>
  );
}
