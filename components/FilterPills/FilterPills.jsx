import styles from "./FilterPills.module.scss";

export default function FilterPills({ filters = [], active, onChange }) {
  if (!filters.length) return null;
  return <div className={styles.filters} role="group" aria-label={filters.join(", ")}>{filters.map((filter) => (
    <button key={filter} type="button" className={active === filter ? styles.active : ""} aria-pressed={active === filter} onClick={() => onChange(filter)}>{filter}</button>
  ))}</div>;
}
