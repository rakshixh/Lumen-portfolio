import Reveal from "@/components/Reveal/Reveal";
import StatCounter from "@/components/StatCounter/StatCounter";
import Link from "next/link";
import styles from "./About.module.scss";

export default function About({ data, owner }) {
  if (!data) return null;
  const stats = (data.stats ?? []).filter((stat) => stat && stat.value !== undefined && stat.label);
  const ownerDetails = [owner?.role, owner?.location].filter(Boolean).join(" · ");
  const hasPortrait = Boolean(data.portrait?.src && data.portrait.alt);
  if (!data.sectionTitle && !data.bio && !owner?.name && !ownerDetails && !hasPortrait && !stats.length) return null;
  return (
    <section id="about" className={styles.section}>
      <div className={styles.intro}>
        {hasPortrait && <Reveal className={styles.portrait}><div className={styles.illustration} role="img" aria-label={data.portrait.alt}><span/><i/><i/></div></Reveal>}
        <div className={styles.textContent}>
          <Reveal className={styles.copy}>{data.eyebrow && <p className={styles.eyebrow}>{data.eyebrow}</p>}{data.sectionTitle && <h2>{data.sectionTitle}</h2>}{owner?.name && <p className={styles.ownerName}>{owner.name}</p>}{ownerDetails && <p className={styles.owner}>{ownerDetails}</p>}</Reveal>
          {data.bio && <Reveal className={styles.bioBlock}><p className={styles.bio}>{data.bio}</p><Link className={styles.button} href="#contact">{data.buttonLabel || "Start a conversation"}<span aria-hidden="true">↗</span></Link></Reveal>}
        </div>
      </div>
      {stats.length > 0 && <div className={styles.stats}>{stats.map((stat, index) => <StatCounter key={`${stat.label}-${index}`} stat={stat} />)}</div>}
    </section>
  );
}
