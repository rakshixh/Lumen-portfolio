import Link from "next/link";
import styles from "./HomeSelected.module.scss";

export default function HomeSelected({ data, title = "Selected work" }) {
  const selected = new Set(data?.homeSelection ?? []);
  const items = (data?.categories ?? []).flatMap((category) => (category.items ?? [])
    .filter((item) => selected.has(item.id))
    .map((item) => ({ ...item, category: category.name })));
  if (!items.length) return null;

  return (
    <section id="work" className={styles.section} aria-label={title}>
      <div className={styles.heading}>
        <div><p className={styles.eyebrow}>A few selected frames</p><h2>{title}</h2></div>
        <Link className={styles.all} href="/gallery">Explore the gallery <span aria-hidden="true">↗</span></Link>
      </div>
      <div className={styles.grid}>
        {items.map((item) => <Link className={styles.card} href="/gallery" key={item.id} aria-label={`View ${item.title} in gallery`}>
          <span className={styles.image}>{item.src && <img src={item.src} alt={item.alt ?? item.title} loading="lazy" />}</span>
          <span className={styles.label}>{item.title}</span>
        </Link>)}
      </div>
      <div className={styles.separator} aria-hidden="true" />
    </section>
  );
}
