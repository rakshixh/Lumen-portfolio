import styles from "./Contact.module.scss";

export default function Contact({ data }) {
  return (
    <section id="contact" className={styles.section}>
      <h2 className={styles.title}>{data.title}</h2>
      {data.email && <a className={styles.main} href={`mailto:${data.email}`}>{data.email}</a>}
      {data.link && <a className={styles.main} href={data.link.url} target="_blank" rel="noopener noreferrer">{data.link.label}</a>}
      {data.socials.length > 0 && <ul className={styles.socials}>{data.socials.map((social) => <li key={social.name}><a href={social.url} target="_blank" rel="noopener noreferrer">{social.name}</a></li>)}</ul>}
    </section>
  );
}
