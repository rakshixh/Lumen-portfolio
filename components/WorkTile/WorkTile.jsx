import Image from "next/image";
import styles from "./WorkTile.module.scss";

export default function WorkTile({ project, onOpen }) {
  const image = project?.image;
  if (!project?.title || !project.category || !image?.src || !image.alt) return null;
  return (
    <figure className={styles.tile}>
      <button type="button" className={styles.imageWrap} style={{ "--tile-ratio": `${image.width ?? 1000} / ${image.height ?? 1200}` }} onClick={() => onOpen(project)} aria-label={[project.title, project.category, project.caption].filter(Boolean).join(" — ")}>
        <Image src={image.src} alt={image.alt} width={image.width ?? 1000} height={image.height ?? 1200} sizes="(min-width: 1440px) 25vw, (min-width: 1024px) 33vw, 50vw" />
        <span className={styles.overlay} aria-hidden="true"><span className={styles.title}>{project.title}</span><span className={styles.category}>{project.category}</span></span>
      </button>
      <figcaption className={styles.caption}><span>{project.title}</span><span>{project.category}</span></figcaption>
    </figure>
  );
}
