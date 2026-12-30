"use client";

import useInView from "@/hooks/useInView";
import styles from "./Reveal.module.scss";

export default function Reveal({ children, className = "", index = 0 }) {
  const [ref, visible] = useInView();
  return <div ref={ref} className={`${styles.reveal} ${visible ? styles.visible : ""} ${className}`} style={{ "--i": index }}>{children}</div>;
}
