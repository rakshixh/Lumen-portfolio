"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Nav.module.scss";

export default function Nav({ data, alwaysSolid = false }) {
  const [open, setOpen] = useState(!data?.menuOpenLabel || !data?.menuCloseLabel);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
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
  const links = (data?.links ?? []).filter((link) => link?.label && link.href);
  return (
    <header className={`${styles.header} ${scrolled || open || alwaysSolid ? styles.solid : ""} ${open ? styles.menuOpen : ""}`}>
      {data?.skipLinkLabel && <a className={styles.skip} href="#main">{data.skipLinkLabel}</a>}
      <nav className={styles.nav} aria-label={data?.navigationLabel}>
        {data?.siteName && (data.homeHref ? <Link href={data.homeHref} className={`${styles.logo} display`} aria-label={data.siteNameLabel || data.siteName}>{data.siteName}</Link> : <span className={`${styles.logo} display`}>{data.siteName}</span>)}
        <div className={`${styles.links} ${open ? styles.open : ""}`} id="site-menu">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
        </div>
        {data?.menuOpenLabel && data?.menuCloseLabel && <button className={styles.toggle} type="button" aria-controls="site-menu" aria-label={open ? data.menuCloseLabel : data.menuOpenLabel} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>}
      </nav>
    </header>
  );
}
