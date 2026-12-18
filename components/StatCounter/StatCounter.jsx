"use client";

import { useEffect, useState } from "react";
import useInView from "@/hooks/useInView";
import useReducedMotion from "@/hooks/useReducedMotion";
import styles from "./StatCounter.module.scss";

export default function StatCounter({ stat }) {
  const [ref, visible] = useInView();
  const [count, setCount] = useState(0);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    if (!visible || !stat) return undefined;
    if (reducedMotion) { setCount(stat.value); return undefined; }
    let frame = 0;
    const started = performance.now();
    const duration = 1100;
    const tick = (now) => {
      const progress = Math.min((now - started) / duration, 1);
      setCount(Math.round(stat.value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion, stat, visible]);
  if (!stat || stat.value === undefined || !stat.label) return null;
  return <div ref={ref} className={styles.stat}><span className={`${styles.value} display`}>{count}{stat.suffix}</span><span className={styles.label}>{stat.label}</span></div>;
}
