import Link from "next/link";
import Icons from "@/components/Icons/Icons";
import Reveal from "@/components/Reveal/Reveal";
import styles from "./Contact.module.scss";

export default function Contact({ data }) {
  if (!data) return null;
  const socials = (data.socials ?? []).filter((social) => social?.name && social.url);
  if (!data.eyebrow && !data.sectionTitle && !data.email && !socials.length) return null;
  return (
    <section id="contact" className={styles.section}>
      <Reveal>{data.eyebrow && <p className={styles.eyebrow}>{data.eyebrow}</p>}{data.sectionTitle && <h2>{data.sectionTitle}</h2>}
        {data.email && <Link className={styles.email} href={`mailto:${data.email}`}>{data.email}<Icons name="arrow" className={styles.arrow} /></Link>}
      </Reveal>
      {socials.length > 0 && <ul className={styles.socials}>{socials.map((social) => <li key={social.name}><Link href={social.url} aria-label={social.name} target="_blank" rel="noreferrer"><Icons name={social.icon} /></Link></li>)}</ul>}
    </section>
  );
}
