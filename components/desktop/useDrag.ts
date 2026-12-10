"use client";

import { useRef } from "react";

/**
 * Pointer-based dragging. Call `onPointerDown` from the drag handle; `onMove`
 * receives the new top-left position. `moved()` tells a click handler whether
 * the pointer travelled far enough to count as a drag rather than a click.
 */
export function useDrag(
  getPos: () => { x: number; y: number },
  onMove: (x: number, y: number) => void,
) {
  const start = useRef<{ px: number; py: number; x: number; y: number } | null>(null);
  const travelled = useRef(0);

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    // Dragging is a desktop-only affordance; on small screens windows are full-screen.
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    const { x, y } = getPos();
    start.current = { px: e.clientX, py: e.clientY, x, y };
    travelled.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const s = start.current;
    if (!s) return;
    const dx = e.clientX - s.px;
    const dy = e.clientY - s.py;
    travelled.current = Math.max(travelled.current, Math.abs(dx) + Math.abs(dy));
    const maxX = window.innerWidth - 120;
    const maxY = window.innerHeight - 90;
    onMove(Math.min(Math.max(s.x + dx, -40), maxX), Math.min(Math.max(s.y + dy, 36), maxY));
  };

  const onPointerUp = (e: React.PointerEvent<HTMLElement>) => {
    start.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return {
    handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp },
    moved: () => travelled.current > 4,
  };
}
