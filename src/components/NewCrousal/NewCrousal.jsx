import { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import styles from "./NewCrousal.module.css";

const SLIDES = [
  {
    src: "/TopCrousalIMages/new.jpeg",
    alt: "Poornima College of Engineering campus overview",
  },
  {
    src: "/TopCrousalIMages/1st.png",
    alt: "PerCAA conference banner highlights",
  },
  {
    src: "/TopCrousalIMages/Faculty.png",
    alt: "Poornima College of Engineering faculty and conference organizers",
  },
];

const NewCrousal = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [paused]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <section
      className={styles.wrapper}
      aria-label="Conference highlights carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={styles.carousel}>
        <div
          className={styles.track}
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {SLIDES.map((slide, idx) => (
            <div key={slide.src} className={styles.slide}>
              <img
                className={styles.slideImage}
                src={slide.src}
                alt={slide.alt}
                loading={idx === 0 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          className={`${styles.navBtn} ${styles.prevBtn}`}
          onClick={goPrev}
          aria-label="Previous slide"
        >
          <FiChevronLeft />
        </button>
        <button
          type="button"
          className={`${styles.navBtn} ${styles.nextBtn}`}
          onClick={goNext}
          aria-label="Next slide"
        >
          <FiChevronRight />
        </button>

        <div className={styles.dots} role="tablist" aria-label="Slide selector">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Go to slide ${idx + 1}`}
              className={`${styles.dot} ${
                idx === activeIndex ? styles.dotActive : ""
              }`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewCrousal;
