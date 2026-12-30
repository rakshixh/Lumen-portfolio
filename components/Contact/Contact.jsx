import Icons from "@/components/Icons/Icons";
import Reveal from "@/components/Reveal/Reveal";
import styles from "./Contact.module.scss";

export default function Contact({ data }) {
  return (
    <section id="contact" className={styles.section}>
      <Reveal>
        <p className={styles.eyebrow}>{data.eyebrow}</p>
        <h2>{data.title}</h2>
        <a className={styles.email} href={`mailto:${data.email}`}>{data.email}<Icons name="arrow" className={styles.arrow} /></a>
      </Reveal>
      {data.socials.length > 0 && <ul className={styles.socials}>{data.socials.map((social) => <li key={social.name}><a href={social.url} aria-label={social.name} target="_blank" rel="noopener noreferrer"><Icons name={social.icon} /></a></li>)}</ul>}
    </section>
  );
}
