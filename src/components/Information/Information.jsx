import { Link } from "react-router-dom";
import {
  FiFileText,
  FiBookOpen,
  FiCalendar,
  FiMapPin,
  FiCompass,
  FiCreditCard,
  FiDownload,
  FiArrowRight,
  FiExternalLink,
} from "react-icons/fi";
import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import styles from "./Information.module.css";

const INFO_CARDS = [
  {
    icon: FiFileText,
    title: "Call for Papers",
    description:
      "Explore conference tracks, review criteria, similarity thresholds, and oral presentation guidelines.",
    to: "/callForPaper",
  },
  {
    icon: FiBookOpen,
    title: "Author Guidelines",
    description:
      "Access manuscript formatting instructions, Word template downloads, and official PDF guidelines.",
    to: "/author-guidelines",
  },
  {
    icon: FiCalendar,
    title: "Important Dates",
    description:
      "Track submission deadlines, author notification, camera-ready dates, and conference schedule.",
    to: "/important-dates",
  },
  {
    icon: FiMapPin,
    title: "Venue",
    description:
      "Location details, campus address, and interactive map for Poornima College of Engineering, Jaipur.",
    to: "/venue",
  },
  {
    icon: FiCompass,
    title: "Local Attractions",
    description:
      "Discover iconic heritage landmarks and cultural attractions across Jaipur, the Pink City.",
    to: "/local-attractions",
  },
  {
    icon: FiCreditCard,
    title: "Registration",
    description:
      "View national and international author registration categories, fees, and bank payment details.",
    to: "/registration",
  },
];

const DOCUMENTS = [
  {
    title: "Author Guidelines & Paper Format (.doc)",
    href: "/docs/Author_Guidelines1.doc",
    download: "Paper Format",
    type: "Word Document",
  },
  {
    title: "Author Guidelines (.pdf)",
    href: "/docs/Author_Guidelines1.pdf",
    external: true,
    type: "PDF Document",
  },
  {
    title: "Registration Form (.pdf)",
    href: "/docs/RegistrationForm.pdf",
    external: true,
    type: "PDF Form",
  },
  {
    title: "PerCAA Conference Flex (.pdf)",
    href: "/docs/PerCAA Flex.pdf",
    external: true,
    type: "Brochure / Flex",
  },
];

const Information = () => {
  return (
    <PageLayout>
      <PageHeading
        badge="Conference Guide"
        title="Conference Information"
        subtitle="Quick access to submission resources, venue logistics, Jaipur attractions, and downloadable conference documents."
      />

      <section className={styles.section}>
        <h2 className="section-heading">Information Directory</h2>
        <div className={styles.cardsGrid}>
          {INFO_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link key={card.to} to={card.to} className={styles.infoCard}>
                <div className={styles.iconBox} aria-hidden="true">
                  <Icon />
                </div>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardDesc}>{card.description}</p>
                <span className={styles.cardLink}>
                  <span>Open Page</span>
                  <FiArrowRight aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="section-heading">Downloadable Documents &amp; Forms</h2>
        <div className={styles.docsGrid}>
          {DOCUMENTS.map((doc) => (
            <a
              key={doc.href}
              href={doc.href}
              download={doc.download}
              target={doc.external ? "_blank" : undefined}
              rel={doc.external ? "noopener noreferrer" : undefined}
              className={styles.docCard}
            >
              <div className={styles.docMeta}>
                <span className={styles.docType}>{doc.type}</span>
                <span className={styles.docTitle}>{doc.title}</span>
              </div>
              <span className={styles.docIcon} aria-hidden="true">
                {doc.external ? <FiExternalLink /> : <FiDownload />}
              </span>
            </a>
          ))}
        </div>
      </section>
    </PageLayout>
  );
};

export default Information;
