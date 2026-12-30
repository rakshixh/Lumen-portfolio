"use client";

import { useEffect, useRef } from "react";
import useMediaQuery from "@/hooks/useMediaQuery";
import useReducedMotion from "@/hooks/useReducedMotion";
import styles from "./Cursor.module.scss";

const INTERACTIVE = "a[href], button:not(:disabled)";
const RESTING_SIZE = 30;
const LINK_MARGIN = 7;
const PHOTO_MARGIN = -16;
const PRESS_SHRINK = 5;
const SCREEN_EDGE = 12;
const FOLLOW_SPEED = 13;
const CORNERS = [[0, 0], [1, 0], [1, 1], [0, 1]];

/** The box to frame: the whole photo in a photo card, otherwise the link or button itself. */
function frameAround(element) {
  const photo = element.querySelector("img")?.parentElement;
  const { left, top, right, bottom } = (photo ?? element).getBoundingClientRect();
  const margin = photo ? PHOTO_MARGIN : LINK_MARGIN;
  // Keeps all four corners on screen when a photo is taller than the window.
  return {
    left: Math.max(left - margin, SCREEN_EDGE),
    top: Math.max(top - margin, SCREEN_EDGE),
    right: Math.min(right + margin, window.innerWidth - SCREEN_EDGE),
    bottom: Math.min(bottom + margin, window.innerHeight - SCREEN_EDGE),
  };
}

/** A camera focus frame that follows the mouse and locks onto links, buttons and photos. */
export default function Cursor() {
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reducedMotion = useReducedMotion();
  const enabled = finePointer && !reducedMotion;
  const root = useRef(null);
  const dot = useRef(null);
  const corners = useRef([]);

  useEffect(() => {
    if (!enabled) return undefined;
    const page = document.documentElement;
    const pointer = { x: 0, y: 0 };
    let current = null;
    let locked = null;
    let pressed = false;
    let frame = 0;
    let previous = 0;

    const goal = () => {
      const half = RESTING_SIZE / 2;
      const box = locked
        ? frameAround(locked)
        : { left: pointer.x - half, top: pointer.y - half, right: pointer.x + half, bottom: pointer.y + half };
      const shrink = pressed ? PRESS_SHRINK : 0;
      return { left: box.left + shrink, top: box.top + shrink, right: box.right - shrink, bottom: box.bottom - shrink };
    };

    // Runs only while the frame is catching up, so an idle page does no work.
    const animate = (now) => {
      if (locked && !locked.isConnected) lock(null);
      const target = goal();
      const step = 1 - Math.exp((-FOLLOW_SPEED * Math.min(now - previous, 50)) / 1000);
      previous = now;
      let settled = true;
      for (const side of Object.keys(target)) {
        const gap = target[side] - current[side];
        if (Math.abs(gap) < 0.1) current[side] = target[side];
        else { current[side] += gap * step; settled = false; }
      }
      dot.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`;
      CORNERS.forEach(([right, bottom], index) => {
        const x = right ? current.right : current.left;
        const y = bottom ? current.bottom : current.top;
        corners.current[index].style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${index * 90}deg)`;
      });
      frame = settled ? 0 : requestAnimationFrame(animate);
    };
    const wake = () => {
      if (frame || !current) return;
      previous = performance.now();
      frame = requestAnimationFrame(animate);
    };
    const lock = (element) => {
      locked = element;
      if (element) root.current.dataset.locked = element.querySelector("img") ? "photo" : "link";
      else delete root.current.dataset.locked;
    };
    const hide = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      current = null;
      delete page.dataset.customCursor;
      root.current.removeAttribute("data-visible");
    };

    const onMove = (event) => {
      // Laptops with a touch screen send both kinds of input.
      if (event.pointerType === "touch") { hide(); return; }
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (!current) {
        current = { left: pointer.x, top: pointer.y, right: pointer.x, bottom: pointer.y };
        page.dataset.customCursor = "";
        root.current.setAttribute("data-visible", "");
      }
      lock(event.target.closest?.(INTERACTIVE) ?? null);
      wake();
    };
    const onOver = (event) => { lock(event.target.closest?.(INTERACTIVE) ?? null); wake(); };
    const onPress = (event) => {
      pressed = event.type === "pointerdown";
      root.current.toggleAttribute("data-pressed", pressed);
      wake();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    window.addEventListener("pointerdown", onPress);
    window.addEventListener("pointerup", onPress);
    window.addEventListener("pointercancel", onPress);
    window.addEventListener("scroll", wake, { passive: true });
    page.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onPress);
      window.removeEventListener("pointerup", onPress);
      window.removeEventListener("pointercancel", onPress);
      window.removeEventListener("scroll", wake);
      page.removeEventListener("pointerleave", hide);
      cancelAnimationFrame(frame);
      delete page.dataset.customCursor;
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div ref={root} className={styles.cursor} aria-hidden="true">
      <span ref={dot} className={styles.dot} />
      {CORNERS.map((corner, index) => <span key={corner.join()} ref={(element) => { corners.current[index] = element; }} className={styles.corner} />)}
    </div>
  );
}
