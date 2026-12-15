import styles from "./PageHeading.module.css";

const PageHeading = ({ title, subtitle, badge }) => {
  return (
    <div className={styles.wrapper}>
      {badge && <span className={styles.badge}>{badge}</span>}
      <div className={styles.headingRow}>
        <span className={styles.titleLine} aria-hidden="true" />
        <h1 className={styles.title}>{title}</h1>
        <span className={styles.titleLine} aria-hidden="true" />
      </div>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
};

export default PageHeading;
