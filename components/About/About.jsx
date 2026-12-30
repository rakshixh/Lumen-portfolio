import Image from "next/image";
import Link from "next/link";
import StatCounter from "@/components/StatCounter/StatCounter";
import styles from "./About.module.scss";

export default function About({ data, owner }) {
  return (
    <section id="about" className={styles.section}>
      <h2 className={styles.title}>{data.title}</h2>
      <div className={styles.body}>
        <p className={styles.bio}>{data.bio}</p>
        <p className={styles.owner}>{owner.name}<br />{owner.role}, {owner.location}</p>
        {data.button && <Link className={styles.button} href={data.button.href}>{data.button.label}</Link>}
      </div>
      {data.portrait && <div className={styles.portrait}><Image src={data.portrait.src} alt={data.portrait.alt} fill sizes="(min-width: 768px) 30vw, 100vw" /></div>}
      {data.stats.length > 0 && <div className={styles.stats}>{data.stats.map((stat) => <StatCounter key={stat.label} stat={stat} />)}</div>}
    </section>
  );
}
