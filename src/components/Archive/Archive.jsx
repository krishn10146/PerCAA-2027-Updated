import { Link } from "react-router-dom";
import { FiArrowRight, FiExternalLink, FiCalendar } from "react-icons/fi";
import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import styles from "./Archive.module.css";

const ARCHIVE_EDITIONS = [
  {
    year: "PerCAA 2025",
    route: "/PerCAA-2026",
    date: "3rd Edition",
    image: "/TopCrousalIMages/1st.png",
    description:
      "Proceedings Under Publications. Explore the latest updates and proceedings status for PerCAA-2025.",
    cta: "View PerCAA 2025",
  },
  {
    year: "PerCAA 2024",
    route: "/PerCAA-2024",
    date: "October 18–19, 2024",
    image: "/PerCAA2024/Glimpse1.jpg",
    description:
      "2nd International Conference on Pervasive Computing Advances and Applications, held at Poornima College of Engineering, Jaipur, technically sponsored by the Meerut ACM Professional Chapter.",
    cta: "Explore PerCAA 2024",
    externalUrl: "https://digital-library.theiet.org/toc/icp/2024/38",
    externalLabel: "Published Papers (IET)",
  },
  {
    year: "PerCAA 2020",
    route: "/PerCAA-2020",
    date: "1st Edition",
    image: "/TopCrousalIMages/Poornima_venue.jpg",
    description:
      "Inaugural edition of the International Conference on Pervasive Computing Advances and Applications. Archive details and proceedings will be updated soon.",
    cta: "View PerCAA 2020",
  },
];

const Archive = () => {
  return (
    <PageLayout>
      <PageHeading
        badge="Past Editions"
        title="Conference Archive"
        subtitle="Explore previous editions of the International Conference on Pervasive Computing Advances and Applications (PerCAA)."
      />

      <div className={styles.grid}>
        {ARCHIVE_EDITIONS.map((edition) => (
          <article key={edition.year} className={styles.card}>
            <div className={styles.imageWrap}>
              <img
                src={edition.image}
                alt={edition.year}
                loading="lazy"
              />
              <span className={styles.yearBadge}>{edition.year}</span>
            </div>

            <div className={styles.body}>
              <div className={styles.meta}>
                <FiCalendar aria-hidden="true" />
                <span>{edition.date}</span>
              </div>
              <h2 className={styles.title}>{edition.year}</h2>
              <p className={styles.desc}>{edition.description}</p>

              <div className={styles.actions}>
                <Link to={edition.route} className="btn btn-primary">
                  <span>{edition.cta}</span>
                  <FiArrowRight aria-hidden="true" />
                </Link>
                {edition.externalUrl && (
                  <a
                    href={edition.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    <span>{edition.externalLabel}</span>
                    <FiExternalLink aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </PageLayout>
  );
};

export default Archive;
