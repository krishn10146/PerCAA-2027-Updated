import { Link } from "react-router-dom";
import { FiBookOpen, FiExternalLink, FiArrowRight } from "react-icons/fi";
import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import styles from "./Publication.module.css";

const PARTNER_LOGOS = [
  { src: "/logos/IET_logo.png", alt: "IET Digital Library" },
  { src: "/logos/scopus.jpg", alt: "Scopus Indexing" },
  { src: "/logos/acm_logo.png", alt: "ACM" },
];

const Publication = () => {
  return (
    <PageLayout>
      <PageHeading
        badge="Proceedings & Indexing"
        title="Publication Partner"
        subtitle="Publication and indexing details for PerCAA 2027 proceedings."
      />

      <section className={styles.section}>
        <h2 className="section-heading">PerCAA 2027 Publication Status</h2>
        <div className={`card-surface ${styles.statusCard}`}>
          <div className={styles.statusIcon} aria-hidden="true">
            <FiBookOpen />
          </div>
          <div className={styles.statusBody}>
            <h3 className={styles.statusTitle}>To be announced.</h3>
            <p>
              Official publication partner and indexing details for PerCAA 2027
              will be announced here shortly. Maintaining the quality of research
              and publications remains the primary objective of the organizers.
            </p>
            <div className={styles.actions}>
              <Link to="/callForPaper" className="btn btn-primary">
                <span>View Call for Papers</span>
                <FiArrowRight aria-hidden="true" />
              </Link>
              <a
                href="https://digital-library.theiet.org/toc/icp/2024/38"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <span>PerCAA 2024 Published Papers</span>
                <FiExternalLink aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="section-heading">Indexing &amp; Academic Partners</h2>
        <div className={styles.logosGrid}>
          {PARTNER_LOGOS.map((logo) => (
            <div key={logo.src} className={styles.logoCard}>
              <img src={logo.src} alt={logo.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
};

export default Publication;
