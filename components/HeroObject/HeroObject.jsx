"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import useReducedMotion from "@/hooks/useReducedMotion";
import styles from "./HeroObject.module.scss";

const MIN_DEVICE_MEMORY_GB = 4;

function prefersStillImage() {
  return navigator.connection?.saveData || (navigator.deviceMemory ?? 8) < MIN_DEVICE_MEMORY_GB;
}

/** Shows the still image straight away, then swaps in the 3D object on devices that suit it. */
export default function HeroObject({ data }) {
  const root = useRef(null);
  const canvas = useRef(null);
  const [ready, setReady] = useState(false);
  const reducedMotion = useReducedMotion();
  const { model, lighting, poster } = data;

  useEffect(() => {
    const element = root.current;
    // The section is only tall enough to scroll through when there is something to animate.
    const track = element.closest("[data-scroll-track]");
    const keepStill = () => { track.dataset.still = ""; };
    if (reducedMotion || prefersStillImage()) { keepStill(); return undefined; }
    delete track.dataset.still;
    const cleanups = [];
    let cancelled = false;

    const start = async () => {
      const { createHeroScene } = await import("@/lib/hero-scene");
      if (cancelled) return;
      const scene = await createHeroScene(canvas.current, { model, lighting });
      if (cancelled) { scene.dispose(); return; }

      let inView = true;
      const updateRunning = () => scene.setRunning(inView && !document.hidden);
      const visibility = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; updateRunning(); });
      const size = new ResizeObserver(([entry]) => {
        const { width, height } = entry.contentRect;
        if (width && height) scene.resize(width, height);
      });
      const onPointer = (event) => scene.setPointer((event.clientX / window.innerWidth) * 2 - 1, 1 - (event.clientY / window.innerHeight) * 2);
      // Browsers can take the graphics card back, for example after a phone sleeps.
      const onContextLost = () => setReady(false);
      const onContextRestored = () => setReady(true);
      const onScroll = () => {
        const { top, height } = track.getBoundingClientRect();
        const distance = height - window.innerHeight;
        scene.setProgress(distance > 0 ? Math.min(Math.max(-top / distance, 0), 1) : 0);
      };

      visibility.observe(element);
      size.observe(element);
      window.addEventListener("pointermove", onPointer, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      document.addEventListener("visibilitychange", updateRunning);
      element.addEventListener("webglcontextlost", onContextLost, true);
      element.addEventListener("webglcontextrestored", onContextRestored, true);
      onScroll();
      updateRunning();
      setReady(true);
      cleanups.push(() => {
        visibility.disconnect();
        size.disconnect();
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("scroll", onScroll);
        document.removeEventListener("visibilitychange", updateRunning);
        element.removeEventListener("webglcontextlost", onContextLost, true);
        element.removeEventListener("webglcontextrestored", onContextRestored, true);
        scene.dispose();
      });
    };

    // The still image stays in place if 3D cannot start.
    const begin = () => start().catch((error) => {
      console.warn("The 3D hero could not start.", error);
      keepStill();
    });
    const idle = window.requestIdleCallback ? window.requestIdleCallback(begin, { timeout: 1500 }) : window.setTimeout(begin, 300);
    return () => {
      cancelled = true;
      (window.cancelIdleCallback ?? window.clearTimeout)(idle);
      cleanups.forEach((cleanup) => cleanup());
      setReady(false);
    };
  }, [lighting, model, reducedMotion]);

  return (
    <div ref={root} className={`${styles.object} ${ready ? styles.ready : ""}`}>
      <div className={styles.poster}><Image src={poster.src} alt={poster.alt} fill preload sizes="100vw" /></div>
      <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
    </div>
  );
}
