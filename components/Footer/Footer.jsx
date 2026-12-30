import styles from "./Footer.module.scss";

export default function Footer({ text, backToTopLabel }) {
  return <footer className={styles.footer}><p>{text}</p><a href="#main">{backToTopLabel}</a></footer>;
}
