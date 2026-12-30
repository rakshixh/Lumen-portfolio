import Image from "next/image";
import Link from "next/link";
import styles from "./SelectedWork.module.scss";

export default function SelectedWork({ data, projects }) {
  const items = projects.filter((project) => project.featured);
  if (!items.length) return null;

  return (
    <section id="work" className={styles.section}>
      <div className={styles.heading}>
        <h2>{data.title}</h2>
        <Link href="/gallery">{data.linkLabel} ({projects.length})</Link>
      </div>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.id}>
            <Link className={styles.card} href="/gallery">
              <span className={styles.frame}><Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 768px) 92vw, 100vw" /></span>
              <span className={styles.caption}><span className={styles.title}>{item.title}</span><span>{item.caption}</span><span>{item.category}</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
