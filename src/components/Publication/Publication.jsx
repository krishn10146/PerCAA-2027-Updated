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
        <h2 className="section-heading">To be announced.</h2>
        <div className={`card-surface ${styles.publicationCard}`}>
          <div className={styles.textBlock}>
            <p>
              {}
            </p>
          </div>
          <div className={styles.logoWrap}>
            <img/>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Publication;
