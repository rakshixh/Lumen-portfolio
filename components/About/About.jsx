import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal/Reveal";
import StatCounter from "@/components/StatCounter/StatCounter";
import styles from "./About.module.scss";

export default function About({ data, owner }) {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.intro}>
        {data.portrait && <Reveal className={styles.portrait}><div><Image src={data.portrait.src} alt={data.portrait.alt} fill sizes="(min-width: 768px) 42vw, 90vw" /></div></Reveal>}
        <div className={styles.textContent}>
          <Reveal className={styles.copy}>
            <p className={styles.eyebrow}>{data.eyebrow}</p>
            <h2>{data.title}</h2>
            <p className={styles.ownerName}>{owner.name}</p>
            <p className={styles.owner}>{owner.role} · {owner.location}</p>
          </Reveal>
          <Reveal className={styles.bioBlock}>
            <p className={styles.bio}>{data.bio}</p>
            {data.button && <Link className={styles.button} href={data.button.href}>{data.button.label}<span aria-hidden="true">↗</span></Link>}
          </Reveal>
        </div>
      </div>
      {data.stats.length > 0 && <div className={styles.stats}>{data.stats.map((stat) => <StatCounter key={stat.label} stat={stat} />)}</div>}
    </section>
  );
}
