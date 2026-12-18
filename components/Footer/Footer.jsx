import styles from "./Footer.module.scss";

export default function Footer({ data }) {
  if (!data?.text) return null;
  return <footer className={styles.footer}><p>{data.text}</p>{data.backToTopLabel && <a href="#main" aria-label={data.backToTopLabel}>{data.backToTopLabel}</a>}</footer>;
}
