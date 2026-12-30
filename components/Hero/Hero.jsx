import Image from "next/image";
import HeroObject from "@/components/HeroObject/HeroObject";
import styles from "./Hero.module.scss";

export default function Hero({ data, owner }) {
  return (
    <section className={styles.hero} aria-label={data.title} data-scroll-track style={{ "--screens": data.object?.scrollScreens ?? 0 }}>
      <div className={styles.stage}>
        {data.image && <Image className={styles.image} src={data.image.src} alt={data.image.alt} fill preload={!data.object} sizes="100vw" />}
        <div className={styles.words}><h1 className={styles.title} style={{ "--characters": Math.max([...data.title].length, 4) }}>{data.title}</h1></div>
        {data.object && <HeroObject data={data.object} />}
        <div className={`${styles.words} ${styles.bottom}`}>
          <div className={styles.details}>
            <p>{data.subtitle}</p>
            <p>{owner.name}<br />{owner.location}</p>
            <a href="#work">{data.scrollCueLabel}<span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
