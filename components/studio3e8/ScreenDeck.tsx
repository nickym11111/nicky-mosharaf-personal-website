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
 * The touchscreen before/after pairs, stacked exactly on top of each other so only one shows at a
 * time and switching crossfades in place. The tabs pick a pair; a click on the screens shows the next.
 */
export default function ScreenDeck({ pairs, start = 0 }: { pairs: readonly ScreenPair[]; start?: number }) {
  const [active, setActive] = useState(start);
  const n = pairs.length;
  const go = (i: number) => setActive(((i % n) + n) % n);

  return (
    <div className="flex flex-col gap-2">
      {/* every pair sits in the same grid cell, so the stack is as tall as one pair */}
      <div className="grid">
        {pairs.map((pair, i) => {
          const depth = (i - active + n) % n; // 0 = on top
          const behind = depth > 0;
          return (
            <div
              key={pair.file}
              aria-hidden={behind}
              inert={behind}
              className="col-start-1 row-start-1"
              style={{ zIndex: n - depth }}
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
                        sizes="(min-width: 768px) 360px, 46vw"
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

      {/* controls: quiet text tabs; the one showing is dark and underlined */}
      <div className="flex flex-wrap items-center gap-x-5">
        {pairs.map((pair, i) => (
          <button
            key={pair.file}
            type="button"
            onClick={() => go(i)}
            aria-pressed={i === active}
            className={`min-h-11 text-[14px] underline-offset-[6px] transition-colors ${
              i === active ? "font-semibold text-[#2a2320] underline decoration-2" : "text-[#7a6a5c] hover:text-[#2a2320]"
            }`}
          >
            {pair.name}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        Showing {pairs[active].name}, {active + 1} of {n}
      </p>
    </div>
  );
}
