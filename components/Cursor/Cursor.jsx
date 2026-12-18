"use client";

import { useEffect, useRef } from "react";
import useMediaQuery from "@/hooks/useMediaQuery";
import useReducedMotion from "@/hooks/useReducedMotion";
import styles from "./Cursor.module.scss";

export default function Cursor() {
  const enabled = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reducedMotion = useReducedMotion();
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    if (!enabled) return undefined;
    let frame = 0;
    let x = 0;
    let y = 0;
    let ringX = 0;
    let ringY = 0;
    const move = (event) => { x = event.clientX; y = event.clientY; };
    const hover = (event) => ring.current?.classList.toggle(styles.grow, Boolean(event.target.closest("a, button, [role='button']")));
    const animate = () => {
      ringX = reducedMotion ? x : ringX + (x - ringX) * 0.16;
      ringY = reducedMotion ? y : ringY + (y - ringY) * 0.16;
      dot.current?.style.setProperty("transform", `translate3d(${x}px, ${y}px, 0)`);
      ring.current?.style.setProperty("transform", `translate3d(${ringX}px, ${ringY}px, 0)`);
      frame = requestAnimationFrame(animate);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", hover);
    frame = requestAnimationFrame(animate);
    return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerover", hover); cancelAnimationFrame(frame); };
  }, [enabled, reducedMotion]);
  if (!enabled) return null;
  return <div className={styles.cursor} aria-hidden="true"><span ref={dot} className={styles.dot} /><span ref={ring} className={styles.ring} /></div>;
}
