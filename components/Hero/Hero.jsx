import Image from "next/image";
import Reveal from "@/components/Reveal/Reveal";
import styles from "./Hero.module.scss";

export default function Hero({ data }) {
  if (!data || (!data.title && !data.subtitle && !(data.image?.src && data.image.alt))) return null;
  return (
    <section className={styles.hero} aria-label={data.title}>
      {data.image?.src && data.image.alt && <Image className={styles.image} src={data.image.src} alt={data.image.alt} fill priority sizes="100vw" />}
      <div className={styles.shade} />
      <div className={styles.content}>
        <Reveal>{data.subtitle && <p className={styles.kicker}>{data.subtitle}</p>}{data.title && <h1 className={styles.title}>{data.title}</h1>}</Reveal>
      </div>
      {data.scrollCueLabel && <a className={styles.cue} href="#work"><span aria-hidden="true" />{data.scrollCueLabel}</a>}
    </section>
  );
}
