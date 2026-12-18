import Image from "next/image";
import Reveal from "@/components/Reveal/Reveal";
import StatCounter from "@/components/StatCounter/StatCounter";
import styles from "./About.module.scss";

export default function About({ data, owner }) {
  if (!data) return null;
  const stats = (data.stats ?? []).filter((stat) => stat && stat.value !== undefined && stat.label);
  const ownerLine = [owner?.name, owner?.role, owner?.location].filter(Boolean).join(" · ");
  const hasPortrait = Boolean(data.portrait?.src && data.portrait.alt);
  if (!data.sectionTitle && !data.bio && !ownerLine && !hasPortrait && !stats.length) return null;
  return (
    <section id="about" className={styles.section}>
      <div className={styles.intro}>
        {hasPortrait && <Reveal className={styles.portrait}><Image src={data.portrait.src} alt={data.portrait.alt} width={1000} height={1200} sizes="(min-width: 768px) 42vw, 100vw" /></Reveal>}
        <Reveal className={styles.copy}>{data.eyebrow && <p className={styles.eyebrow}>{data.eyebrow}</p>}{data.sectionTitle && <h2>{data.sectionTitle}</h2>}{ownerLine && <p className={styles.owner}>{ownerLine}</p>}{data.bio && <p className={styles.bio}>{data.bio}</p>}</Reveal>
      </div>
      {stats.length > 0 && <div className={styles.stats}>{stats.map((stat, index) => <StatCounter key={`${stat.label}-${index}`} stat={stat} />)}</div>}
    </section>
  );
}
