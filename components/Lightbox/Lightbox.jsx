"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import useLockBodyScroll from "@/hooks/useLockBodyScroll";
import useSwipe from "@/hooks/useSwipe";
import styles from "./Lightbox.module.scss";

export default function Lightbox({ project, projects = [], labels, onClose, onChange }) {
  const [mounted, setMounted] = useState(false);
  const dialog = useRef(null);
  useLockBodyScroll(Boolean(project));
  useEffect(() => { setMounted(true); }, []);
  const move = useCallback((direction) => {
    if (!project || projects.length < 2) return;
    const index = projects.findIndex((entry) => entry.id === project.id);
    onChange(projects[(index + direction + projects.length) % projects.length]);
  }, [onChange, project, projects]);
  useEffect(() => {
    if (!project) return undefined;
    const previous = document.activeElement;
    dialog.current?.focus();
    const keydown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "Tab") {
        const focusable = dialog.current?.querySelectorAll("button:not(:disabled), [href], [tabindex]:not([tabindex='-1'])");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", keydown);
    return () => { window.removeEventListener("keydown", keydown); previous?.focus?.(); };
  }, [move, onClose, project]);
  const swipe = useSwipe({ onLeft: () => move(1), onRight: () => move(-1), onDown: onClose });
  if (!project || !mounted || typeof document === "undefined") return null;
  const image = project.image ?? {};
  const projectIndex = Math.max(0, projects.findIndex((entry) => entry.id === project.id));
  return createPortal(
    <div className={styles.backdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section ref={dialog} className={styles.dialog} role="dialog" aria-modal="true" aria-label={[project.title, project.category].filter(Boolean).join(", ")} tabIndex={-1} {...swipe}>
        {labels?.closeLabel && <button className={`${styles.control} ${styles.close}`} type="button" onClick={onClose} aria-label={labels.closeLabel}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18" /></svg></button>}
        {labels?.prevLabel && <button className={`${styles.control} ${styles.previous}`} type="button" onClick={() => move(-1)} aria-label={labels.prevLabel} disabled={projects.length < 2}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6" /></svg></button>}
        <div className={styles.frame}>{image.src && <img src={image.src} alt={image.alt ?? ""} />}</div>
        {labels?.nextLabel && <button className={`${styles.control} ${styles.next}`} type="button" onClick={() => move(1)} aria-label={labels.nextLabel} disabled={projects.length < 2}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" /></svg></button>}
        <div className={styles.caption}><div><h2>{project.title}</h2><p>{project.description ?? project.caption ?? ""}</p></div><span className={styles.counter}>{String(projectIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span></div>
      </section>
    </div>,
    document.body,
  );
}
