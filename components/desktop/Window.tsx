"use client";

import { useRef } from "react";
import { useDrag } from "./useDrag";

export type WinState = {
  open: boolean;
  min: boolean;
  z: number;
  /** Pixel position once placed or dragged; null means "use the CSS starting spot". */
  x: number | null;
  y: number | null;
};

export default function Window({
  id,
  title,
  width,
  autoPos,
  className = "",
  state,
  focused,
  onFocus,
  onClose,
  onMinimize,
  onMove,
  children,
}: {
  id: string;
  title: string;
  width: number;
  /** CSS starting position used while state.x/y are null. */
  autoPos?: { x: string; y: string };
  className?: string;
  state: WinState;
  focused: boolean;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMove: (x: number, y: number) => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { handlers } = useDrag(
    () => ({ x: state.x ?? ref.current?.offsetLeft ?? 0, y: state.y ?? ref.current?.offsetTop ?? 0 }),
    onMove,
  );

  if (!state.open || state.min) return null;

  const titleId = `win-${id}-title`;
  const stop = (e: React.PointerEvent) => e.stopPropagation();

  return (
    <section
      ref={ref}
      id={`win-${id}`}
      role="dialog"
      aria-labelledby={titleId}
      onPointerDownCapture={onFocus}
      style={
        {
          zIndex: 20 + state.z,
          "--x": state.x === null ? (autoPos?.x ?? "60px") : `${state.x}px`,
          "--y": state.y === null ? (autoPos?.y ?? "64px") : `${state.y}px`,
          "--w": `${width}px`,
        } as React.CSSProperties
      }
      className={`fixed inset-x-0 top-[34px] bottom-0 flex flex-col bg-win text-ink md:absolute md:inset-auto md:left-(--x) md:top-(--y) md:w-(--w) md:max-w-[calc(100vw-32px)] md:max-h-[calc(100vh-130px)] md:overflow-hidden md:rounded-xl md:border md:border-line ${
        focused ? "md:shadow-[0_24px_60px_rgba(26,26,26,0.10)]" : "md:shadow-[0_14px_40px_rgba(26,26,26,0.07)]"
      } ${className}`}
    >
      <header
        {...handlers}
        className="relative flex h-12 shrink-0 select-none items-center gap-0.5 border-b border-[#e6e0d4] bg-bar px-2 md:h-9 md:cursor-grab md:active:cursor-grabbing"
      >
        <button
          type="button"
          onClick={onClose}
          onPointerDown={stop}
          aria-label={`Close ${title}`}
          className="group grid h-10 w-10 place-items-center md:h-6 md:w-6"
        >
          <span className="h-3 w-3 rounded-full bg-ink transition-transform group-hover:scale-125" />
        </button>
        <button
          type="button"
          onClick={onMinimize}
          onPointerDown={stop}
          aria-label={`Minimize ${title}`}
          className="group hidden h-6 w-6 place-items-center md:grid"
        >
          <span className="h-3 w-3 rounded-full bg-[#cfc7b8] transition-colors group-hover:bg-muted" />
        </button>
        <span aria-hidden="true" className="hidden h-6 w-6 place-items-center md:grid">
          <span className="h-3 w-3 rounded-full bg-[#cfc7b8]" />
        </span>
        <h2
          id={titleId}
          className="pointer-events-none absolute inset-x-0 text-center text-[13px] text-muted md:text-xs"
        >
          {title}
        </h2>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
    </section>
  );
}
