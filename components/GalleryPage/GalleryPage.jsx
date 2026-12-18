"use client";

import { useMemo, useState } from "react";
import Lightbox from "@/components/Lightbox/Lightbox";
import styles from "./GalleryPage.module.scss";

export default function GalleryPage({ data, labels }) {
  const categories = data?.categories ?? [];
  const projects = categories.flatMap((category) => (category.items ?? []).map((item, index) => ({
    ...item,
    id: item.id ?? `${category.name}-${index}`,
    category: category.name,
    image: { src: item.src, alt: item.alt ?? item.title },
  })));
  const filters = ["All work", ...categories.map((category) => category.name)];
  const [active, setActive] = useState(filters[0]);
  const [selected, setSelected] = useState(null);
  const visible = useMemo(() => projects.filter((project) => active === filters[0] || project.category === active), [active, filters, projects]);

  return (
    <main className={styles.page}>
      <section className={styles.intro}>
        <p className={styles.eyebrow}>{data.eyebrow}</p>
        <div className={styles.headlineRow}>
          <h1>{data.sectionTitle}</h1>
          <span className={styles.count}>{String(visible.length).padStart(2, "0")} <i>/ {String(projects.length).padStart(2, "0")}</i></span>
        </div>
        <p className={styles.description}>{data.description}</p>
        <div className={styles.filters} role="group" aria-label="Filter gallery by category">
          {filters.map((category) => <button key={category} type="button" aria-pressed={active === category} className={active === category ? styles.active : ""} onClick={() => setActive(category)}>{category}</button>)}
        </div>
      </section>

      <section className={styles.gallery} aria-label="Creative work gallery">
        {visible.map((project, index) => <button key={project.id} type="button" className={styles.card} onClick={() => setSelected(project)} aria-label={`View ${project.title}`}>
          <span className={styles.image}>
            {project.image?.src && <img src={project.image.src} alt={project.image.alt ?? project.title} loading={index < 3 ? "eager" : "lazy"} />}
            <span className={styles.imageFallback} aria-hidden="true"><i/><i/><i/></span>
          </span>
        </button>)}
      </section>
      <Lightbox project={selected} projects={visible} labels={labels} onClose={() => setSelected(null)} onChange={setSelected} />
    </main>
  );
}
