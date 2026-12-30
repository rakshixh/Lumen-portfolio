"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Nav.module.scss";

const BAR_HEIGHT = 72;

export default function Nav({ data, siteName, alwaysSolid = false }) {
  const [open, setOpen] = useState(false);
  const [tone, setTone] = useState("clear");
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let previous = window.scrollY;
    const update = () => {
      const current = window.scrollY;
      // The opening is dark, so the bar stays dark until the work section reaches it.
      const pastOpening = (document.getElementById("work")?.getBoundingClientRect().top ?? 0) <= BAR_HEIGHT;
      setTone(current < 24 ? "clear" : pastOpening ? "solid" : "dark");
      if (Math.abs(current - previous) > 6) {
        setHidden(current > previous && current > BAR_HEIGHT);
        previous = current;
      }
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);
  return (
    <header className={`${styles.header} ${open || alwaysSolid || tone === "solid" ? styles.solid : ""} ${tone === "dark" ? styles.dark : ""} ${hidden && !open ? styles.hidden : ""} ${open ? styles.menuOpen : ""}`}>
      <a className={styles.skip} href="#main">{data.skipLinkLabel}</a>
      <nav className={styles.nav} aria-label={data.navigationLabel}>
        <Link href="/" className={`${styles.logo} display`} aria-label={data.homeLabel}>{siteName}</Link>
        <div className={`${styles.links} ${open ? styles.open : ""}`} id="site-menu">
          {data.links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
        </div>
        <button className={styles.toggle} type="button" aria-controls="site-menu" aria-label={open ? data.menuCloseLabel : data.menuOpenLabel} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </nav>
    </header>
  );
}
