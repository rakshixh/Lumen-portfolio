import styles from "./WorkTile.module.scss";

export default function WorkTile({ project, onOpen }) {
  if (!project?.title || !project.category) return null;
  const tone = (project.id - 1) % 6;
  return (
    <figure className={styles.tile}>
      <button type="button" className={`${styles.imageWrap} ${styles[`tone${tone}`]}`} onClick={() => onOpen(project)} aria-label={[project.title, project.category, project.caption].filter(Boolean).join(" — ")}>
        <span className={styles.art} aria-hidden="true"><i/><i/><i/></span>
        <span className={styles.overlay} aria-hidden="true"><span className={styles.title}>{project.title}</span><span className={styles.category}>{project.category}</span></span>
        <span className={styles.index}>{String(project.id).padStart(2,"0")}</span>
      </button>
      <figcaption className={styles.caption}><span>{project.title}</span><span>{project.category}</span></figcaption>
    </figure>
  );
}
