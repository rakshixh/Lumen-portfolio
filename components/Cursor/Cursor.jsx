"use client";

import { useEffect, useRef } from "react";
import useMediaQuery from "@/hooks/useMediaQuery";
import useReducedMotion from "@/hooks/useReducedMotion";
import styles from "./Cursor.module.scss";

const place = (element, x, y) => element?.style.setProperty("transform", `translate3d(${x}px, ${y}px, 0)`);

export default function Cursor() {
  const enabled = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reducedMotion = useReducedMotion();
  const cursor = useRef(null);
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    if (!enabled) return undefined;
    const target = { x: 0, y: 0 };
    const trail = { x: 0, y: 0 };
    let frame = 0;
    let shown = false;
    // Runs only while the ring is catching up, so an idle page does no work.
    const animate = () => {
      const dx = target.x - trail.x;
      const dy = target.y - trail.y;
      const settled = reducedMotion || Math.hypot(dx, dy) < 0.1;
      trail.x = settled ? target.x : trail.x + dx * 0.16;
      trail.y = settled ? target.y : trail.y + dy * 0.16;
      place(dot.current, target.x, target.y);
      place(ring.current, trail.x, trail.y);
      frame = settled ? 0 : requestAnimationFrame(animate);
    };
    const move = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!shown) {
        shown = true;
        Object.assign(trail, target);
        cursor.current?.style.setProperty("opacity", "1");
      }
      if (!frame) frame = requestAnimationFrame(animate);
    };
    const hover = (event) => ring.current?.classList.toggle(styles.grow, Boolean(event.target.closest("a, button, [role='button']")));
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", hover);
    return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerover", hover); cancelAnimationFrame(frame); };
  }, [enabled, reducedMotion]);
  if (!enabled) return null;
  return <div ref={cursor} className={styles.cursor} aria-hidden="true"><span ref={dot} className={styles.dot} /><span ref={ring} className={styles.ring} /></div>;
}
