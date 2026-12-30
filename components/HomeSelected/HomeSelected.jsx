import Image from "next/image";
import Link from "next/link";
import styles from "./HomeSelected.module.scss";

export default function HomeSelected({ data, projects }) {
  const items = projects.filter((project) => project.featured);
  if (!items.length) return null;

  return (
    <section id="work" className={styles.section} aria-label={data.title}>
      <div className={styles.heading}>
        <div><p className={styles.eyebrow}>{data.eyebrow}</p><h2>{data.title}</h2></div>
        <Link className={styles.all} href="/gallery">{data.linkLabel} <span aria-hidden="true">↗</span></Link>
      </div>
      <div className={styles.grid}>
        {items.map((item) => <Link className={styles.card} href="/gallery" key={item.id}>
          <span className={styles.image}><Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 950px) 30vw, (min-width: 600px) 45vw, 90vw" /></span>
          <span className={styles.label}>{item.title}</span>
        </Link>)}
      </div>
      <div className={styles.separator} aria-hidden="true" />
    </section>
  );
}
