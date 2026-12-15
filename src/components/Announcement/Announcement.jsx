import { Link } from "react-router-dom";
import { FiArrowRight, FiAward, FiBell, FiCalendar, FiFileText } from "react-icons/fi";
import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import styles from "./Announcement.module.css";

const ANNOUNCEMENT_ITEMS = [
  {
    id: "cfp-2027",
    category: "Call for Papers",
    date: "January 11, 2027",
    icon: FiFileText,
    title: "Call for Original Research Papers — PerCAA 2027",
    summary:
      "We invite original, high-quality research articles aligned with the conference themes in English. All submissions undergo double-blind peer review via Microsoft CMT along with Turnitin Similarity Checker (similarity <= 10%, AI plagiarism <= 5%).",
    to: "/callForPaper",
    cta: "Read More",
  },
  {
    id: "best-paper-award",
    category: "Awards",
    date: "PerCAA 2027",
    icon: FiAward,
    title: "Best Paper Award Across Every Conference Track",
    summary:
      "The Best Paper Award will be conferred on one outstanding paper from each track of the conference, in recognition of its quality, originality, and contribution.",
    to: "/callForPaper",
    cta: "Read More",
  },
  {
    id: "author-guidelines",
    category: "Author Guidelines",
    date: "Updated for 2027",
    icon: FiBell,
    title: "Manuscript Preparation & Paper Format Available",
    summary:
      "Review manuscripts must be submitted in PDF format without author names and affiliations using CMT kit as per the Word (A4) or LaTeX template. Download the official paper format and guidelines PDF.",
    to: "/author-guidelines",
    cta: "Read More",
  },
  {
    id: "important-dates",
    category: "Schedule & Deadlines",
    date: "December 04–05, 2027",
    icon: FiCalendar,
    title: "Key Submission, Notification & Registration Deadlines",
    summary:
      "Final Paper Submission Deadline is July 15, 2027, Author Notification on July 30, 2027, Camera Ready Paper Submission on August 10, 2027, and Last Date of Registration on September 10, 2027.",
    to: "/important-dates",
    cta: "Read More",
  },
];

const Announcement = () => {
  return (
    <PageLayout>
      <PageHeading
        badge="Updates & Notices"
        title="Announcements"
        subtitle="Official updates, submission guidelines, and key milestones for the 4th International Conference on Pervasive Computing Advances and Applications (PerCAA 2027)."
      />

      <div className={styles.grid}>
        {ANNOUNCEMENT_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.id} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.categoryBadge}>
                  <Icon aria-hidden="true" />
                  <span>{item.category}</span>
                </span>
                <span className={styles.dateBadge}>{item.date}</span>
              </div>

              <h2 className={styles.title}>{item.title}</h2>
              <p className={styles.summary}>{item.summary}</p>

              <div className={styles.cardFooter}>
                <Link to={item.to} className="btn btn-primary">
                  <span>{item.cta}</span>
                  <FiArrowRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </PageLayout>
  );
};

export default Announcement;
