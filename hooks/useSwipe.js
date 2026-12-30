"use client";

import { useRef } from "react";

export default function useSwipe({ onLeft, onRight, onDown }) {
  const start = useRef(null);
  return {
    onPointerDown: (event) => {
      if (event.pointerType === "mouse") return;
      start.current = { x: event.clientX, y: event.clientY };
    },
    onPointerUp: (event) => {
      if (!start.current) return;
      const dx = event.clientX - start.current.x;
      const dy = event.clientY - start.current.y;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? onLeft : onRight)?.();
      else if (dy > 64 && dy > Math.abs(dx)) onDown?.();
      start.current = null;
    },
    onPointerCancel: () => { start.current = null; },
  };
}
