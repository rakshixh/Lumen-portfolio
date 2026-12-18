"use client";

import { useMemo, useState } from "react";
import FilterPills from "@/components/FilterPills/FilterPills";
import WorkTile from "@/components/WorkTile/WorkTile";
import Reveal from "@/components/Reveal/Reveal";
import useReducedMotion from "@/hooks/useReducedMotion";
import styles from "./Work.module.scss";

export default function Work({ data, onOpen }) {
  const filters = (data?.filters ?? []).filter((filter) => typeof filter === "string" && filter);
  const projects = (data?.projects ?? []).filter((project) => project?.title && project.category && project.image?.src && project.image.alt);
  const [active, setActive] = useState(filters[0]);
  const [leaving, setLeaving] = useState(false);
  const [entering, setEntering] = useState(false);
  const reducedMotion = useReducedMotion();
  const visible = useMemo(() => projects.filter((project) => active === filters[0] || project.category === active), [active, filters, projects]);
  const changeFilter = (filter) => {
    if (filter === active) return;
    if (reducedMotion) { setActive(filter); return; }
    setLeaving(true);
    window.setTimeout(() => {
      setActive(filter);
      setLeaving(false);
      setEntering(true);
      window.setTimeout(() => setEntering(false), 20);
    }, 160);
  };
  if (!data || !projects.length) return null;
  return (
    <section id="work" className={styles.section}>
      <div className={styles.heading}><Reveal>{data.eyebrow && <p className={styles.eyebrow}>{data.eyebrow}</p>}{data.sectionTitle && <h2>{data.sectionTitle}</h2>}</Reveal><FilterPills filters={filters} active={active} onChange={changeFilter} /></div>
      <div className={`${styles.grid} ${leaving ? styles.leaving : ""} ${entering ? styles.entering : ""}`}>
        {visible.map((project) => <WorkTile key={project.id} project={project} onOpen={onOpen} />)}
      </div>
    </section>
  );
}
