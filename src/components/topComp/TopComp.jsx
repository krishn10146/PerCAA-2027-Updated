import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import styles from "./TopComp.module.css";

function TopComp() {
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleVideoEnded = (e) => {
    const videoEl = e.currentTarget;
    timeoutRef.current = setTimeout(() => {
      videoEl.currentTime = 0;
      videoEl.play().catch(() => {});
    }, 2 * 60 * 1000);
  };

  return (
    <header className={styles.topComp}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logoLink} aria-label="PerCAA 2027 Home">
          <video
            className={styles.logoVideo}
            autoPlay
            muted
            playsInline
            onEnded={handleVideoEnded}
          >
            <source src="/logos/PerCAA_vid.mp4" type="video/mp4" />
            PerCAA 2027 Logo
          </video>
        </Link>

        <div className={styles.topHead}>
          <div className={styles.percaa}>PerCAA 2027</div>
          <div className={styles.subtitle}>
            4<sup>th</sup> International Conference on Pervasive Computing Advances and Applications
          </div>
          <div className={styles.dateBadge}>
            04<sup>th</sup> - 05<sup>th</sup> December, 2027
          </div>
        </div>
      </div>
    </header>
  );
}

export default TopComp;
