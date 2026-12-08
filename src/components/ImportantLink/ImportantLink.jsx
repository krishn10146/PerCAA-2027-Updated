import styles from "./ImportantLink.module.css";

const ANNOUNCEMENTS = [
  "4th International Conference on Pervasive Computing Advances and Applications (PerCAA 2027) — 04th–05th December, 2027 at Poornima College of Engineering, Jaipur",
  "The Best Paper Award will be conferred on one outstanding paper from each track of the conference, in recognition of its quality, originality, and contribution.",
];

const ImportantBanner = () => {
  return (
    <div className={styles.banner} role="region" aria-label="Important announcements">
      <div className={styles.label}>IMPORTANT</div>
      <div className={styles.marqueeContainer}>
        <div className={styles.marqueeTrack}>
          {ANNOUNCEMENTS.concat(ANNOUNCEMENTS).map((text, index) => (
            <span key={index} className={styles.item}>
              • {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImportantBanner;
