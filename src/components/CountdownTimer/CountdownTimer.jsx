import { useEffect, useState } from "react";
import { FiCalendar, FiClock, FiRadio, FiCheckCircle } from "react-icons/fi";
import { CONFERENCE_CONFIG } from "../../data/importantDates";
import styles from "./CountdownTimer.module.css";

function getConferenceState(nowMs) {
  const startMs = Date.parse(CONFERENCE_CONFIG.startDateISO);
  const endMs = Date.parse(CONFERENCE_CONFIG.endDateISO);

  if (Number.isNaN(startMs) || Number.isNaN(endMs)) {
    return { status: "upcoming", days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  if (nowMs >= startMs && nowMs <= endMs) {
    return { status: "live", days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  if (nowMs > endMs) {
    return { status: "ended", days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const diff = Math.max(0, startMs - nowMs);
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { status: "upcoming", days, hours, minutes, seconds };
}

function padTwo(value) {
  return String(value).padStart(2, "0");
}

const CountdownTimer = () => {
  const [timeState, setTimeState] = useState(() => getConferenceState(Date.now()));

  useEffect(() => {
    const update = () => {
      setTimeState(getConferenceState(Date.now()));
    };

    update();
    const timerId = setInterval(update, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, []);

  const units = [
    { label: "Days", value: String(timeState.days) },
    { label: "Hours", value: padTwo(timeState.hours) },
    { label: "Minutes", value: padTwo(timeState.minutes) },
    { label: "Seconds", value: padTwo(timeState.seconds) },
  ];

  return (
    <section
      className={styles.countdownSection}
      aria-label="Conference countdown timer"
    >
      <div className={styles.container}>
        <div className={styles.glowOrbLeft} aria-hidden="true" />
        <div className={styles.glowOrbRight} aria-hidden="true" />

        <div className={styles.header}>
          <span className={styles.badge}>
            <FiClock aria-hidden="true" />
            <span>IST ({CONFERENCE_CONFIG.timezone})</span>
          </span>
          <h2 className={styles.heading}>The Conference Begins In</h2>
        </div>

        {timeState.status === "upcoming" && (
          <div className={styles.grid} role="timer" aria-live="polite">
            {units.map((unit) => (
              <div key={unit.label} className={styles.unitCard}>
                <div key={unit.value} className={styles.unitValue}>
                  {unit.value}
                </div>
                <div className={styles.unitLabel}>{unit.label}</div>
              </div>
            ))}
          </div>
        )}

        {timeState.status === "live" && (
          <div className={styles.statusBanner} role="status" aria-live="polite">
            <FiRadio className={styles.statusIconLive} aria-hidden="true" />
            <span>The Conference Is Live!</span>
          </div>
        )}

        {timeState.status === "ended" && (
          <div className={styles.statusBanner} role="status" aria-live="polite">
            <FiCheckCircle className={styles.statusIconEnded} aria-hidden="true" />
            <span>Thank You for Being Part of PerCAA 2027</span>
          </div>
        )}

        <div className={styles.dateFooter}>
          <FiCalendar aria-hidden="true" />
          <span>
            {CONFERENCE_CONFIG.dateDisplay} &bull; {CONFERENCE_CONFIG.venueShort}
          </span>
        </div>
      </div>
    </section>
  );
};

export default CountdownTimer;
