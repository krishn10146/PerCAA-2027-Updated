import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import IET_logo from "/logos/IET_logo.png";
import Scopus from "/logos/spocuslogo.png";
import styles from "./Publication.module.css";

const Publication = () => {
  return (
    <PageLayout>
      <PageHeading title="Publication Partner" />

      <section className={styles.section}>
        <h2 className="section-heading">IET</h2>
        <div className={`card-surface ${styles.publicationCard}`}>
          <div className={styles.textBlock}>
            <p>
              The conference proceedings will be published by the Institution of
              Engineering and Technology (IET) on the IET Digital Library,
              indexed by IET Inspec. The IET Digital Library holds more than
              190,000 technical papers from 1994 onwards for all IET journals,
              magazines, books, conference publications, and seminar digests,
              the IET&apos;s member magazine Engineering &amp; Technology, plus
              seminar digests and conference publications.
            </p>
          </div>
          <div className={styles.logoWrap}>
            <img src={IET_logo} alt="Institution of Engineering and Technology (IET)" loading="lazy" />
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="section-heading">SCOPUS INDEX JOURNAL</h2>
        <div className={`card-surface ${styles.publicationCard}`}>
          <div className={styles.textBlock}>
            <p>
              The conference proceedings will be indexed in Scopus, the
              world&apos;s largest abstract and citation database of
              peer-reviewed literature, owned by Elsevier. Scopus covers more
              than 40,000 journals, books, and conference proceedings across
              science, technology, medicine, social sciences, and humanities.
              Recognized globally for research quality and impact, Scopus
              provides citation tracking, author profiles, and institutional
              metrics. Publications indexed in Scopus ensure international
              visibility, credibility, and recognition in academic and
              professional communities.
            </p>
            <p>
              <a
                href="https://www.eurekaselect.com/public/call-for-papers-detail/7267/specialissue"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                https://www.eurekaselect.com/public/call-for-papers-detail/7267/specialissue
              </a>
            </p>
            <p className={styles.note}>
              &ldquo;Selected papers submitted to the mentioned journal. Terms
              and conditions apply.&rdquo;
            </p>
          </div>
          <div className={styles.logoWrap}>
            <img src={Scopus} alt="Scopus Indexed Journal" loading="lazy" />
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Publication;
