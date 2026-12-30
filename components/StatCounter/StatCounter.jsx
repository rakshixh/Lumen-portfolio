"use client";

import { useEffect, useState } from "react";
import useInView from "@/hooks/useInView";
import useReducedMotion from "@/hooks/useReducedMotion";
import styles from "./StatCounter.module.scss";

const DURATION = 1100;

export default function StatCounter({ stat }) {
  const [ref, visible] = useInView();
  const [count, setCount] = useState(0);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    if (!visible || reducedMotion) return undefined;
    let frame = 0;
    const started = performance.now();
    const tick = (now) => {
      const progress = Math.min(Math.max((now - started) / DURATION, 0), 1);
      setCount(progress < 1 ? Math.round(stat.value * (1 - (1 - progress) ** 3)) : stat.value);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion, stat.value, visible]);
  return <div ref={ref} className={styles.stat}><span className={`${styles.value} display`}>{reducedMotion ? stat.value : count}{stat.suffix}</span><span className={styles.label}>{stat.label}</span></div>;
}
