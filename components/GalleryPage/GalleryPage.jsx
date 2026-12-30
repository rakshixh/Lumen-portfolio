"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Lightbox from "@/components/Lightbox/Lightbox";
import styles from "./GalleryPage.module.scss";

const ALL = null;
const pad = (number) => String(number).padStart(2, "0");

export default function GalleryPage({ data, projects, labels }) {
  const categories = [...new Set(projects.map((project) => project.category))];
  const [active, setActive] = useState(ALL);
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);
  const visible = active === ALL ? projects : projects.filter((project) => project.category === active);

  return (
    <main id="main" className={styles.page}>
      <section className={styles.intro}>
        <div className={styles.headlineRow}>
          <h1>{data.title}</h1>
          <span className={styles.count}>{pad(visible.length)} <i>/ {pad(projects.length)}</i></span>
        </div>
        <p className={styles.description}>{data.description}</p>
        <div className={styles.filters} role="group" aria-label={data.filterLabel}>
          {[ALL, ...categories].map((category) => <button key={category ?? "all"} type="button" aria-pressed={active === category} className={active === category ? styles.active : ""} onClick={() => setActive(category)}>{category ?? data.allLabel}</button>)}
        </div>
      </section>

      <section className={styles.gallery} aria-label={data.listLabel}>
        {visible.map((project, index) => <button key={project.id} type="button" className={styles.card} onClick={() => setSelected(project)}>
          <span className={styles.image}>
            <Image src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} sizes="(min-width: 1400px) 24vw, (min-width: 1000px) 30vw, 46vw" loading={index < 3 ? "eager" : "lazy"} />
          </span>
          <span className={styles.caption}><span>{project.title}</span><span>{project.category}</span></span>
        </button>)}
      </section>
      <Lightbox project={selected} projects={visible} labels={labels} onClose={close} onChange={setSelected} />
    </main>
  );
}
