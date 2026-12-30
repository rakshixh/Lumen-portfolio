import Image from "next/image";
import Reveal from "@/components/Reveal/Reveal";
import styles from "./Hero.module.scss";

export default function Hero({ data }) {
  return (
    <section className={styles.hero} aria-label={data.title}>
      {data.image && <Image className={styles.image} src={data.image.src} alt={data.image.alt} fill preload sizes="100vw" />}
      {data.image && <div className={styles.shade} />}
      <div className={styles.content}>
        <Reveal><p className={styles.kicker}>{data.subtitle}</p><h1 className={styles.title}>{data.title}</h1></Reveal>
      </div>
      <a className={styles.cue} href="#work"><span aria-hidden="true" />{data.scrollCueLabel}</a>
    </section>
  );
}
