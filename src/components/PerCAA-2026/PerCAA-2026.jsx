import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import styles from "./PerCAA-2026.module.css";

const PerCAA_2026 = () => {
  return (
    <PageLayout>
      <PageHeading title="PerCAA-2025" />

      <div className={`card-surface ${styles.noticeCard}`}>
        <h2 className={styles.noticeTitle}>Proceedings Under Publications</h2>
      </div>
    </PageLayout>
  );
};

export default PerCAA_2026;
