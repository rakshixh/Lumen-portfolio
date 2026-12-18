"use client";

import { useRef } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal/Reveal";
import useReducedMotion from "@/hooks/useReducedMotion";
import styles from "./Featured.module.scss";

export default function Featured({ data, projects = [], onOpen, labels }) {
  const rail = useRef(null);
  const reducedMotion = useReducedMotion();
  const items = (data?.items ?? []).filter((item) => item?.title && item.number && item.image?.src && item.image.alt && projects.some((project) => project?.id === item.projectId && project.title && project.category && project.image?.src && project.image.alt));
  if (!items.length) return null;
  const scroll = (direction) => rail.current?.scrollBy({ left: direction * rail.current.clientWidth * 0.78, behavior: reducedMotion ? "auto" : "smooth" });
  return (
    <section className={styles.section} aria-label={data.sectionTitle}>
      <div className={styles.heading}><Reveal>{data.eyebrow && <p className={styles.eyebrow}>{data.eyebrow}</p>}{data.sectionTitle && <h2>{data.sectionTitle}</h2>}</Reveal>
        <div className={styles.controls}>
          {labels?.prevLabel && <button type="button" onClick={() => scroll(-1)} aria-label={labels.prevLabel}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6" /></svg></button>}
          {labels?.nextLabel && <button type="button" onClick={() => scroll(1)} aria-label={labels.nextLabel}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" /></svg></button>}
        </div>
      </div>
      <div className={styles.rail} ref={rail}>
        {items.map((item) => {
          const project = projects.find((entry) => entry?.id === item.projectId);
          return <button className={styles.card} key={`${item.number}-${item.projectId}`} type="button" onClick={() => onOpen(project)} aria-label={[item.title, labels?.openLabel].filter(Boolean).join(" — ")}>
            <span className={styles.image}>{<Image src={item.image.src} alt={item.image.alt ?? ""} fill sizes="(min-width: 768px) 72vw, 88vw" />}</span>
            <span className={styles.caption}><span className={`${styles.number} display`}>{item.number}</span><span className={styles.title}>{item.title}</span></span>
          </button>;
        })}
      </div>
    </section>
  );
}
