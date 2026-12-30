import styles from "./Intro.module.scss";

export default function Intro({ data }) {
  return (
    <section className={styles.section}>
      <p className={styles.text}>{data.text}</p>
    </section>
  );
}
