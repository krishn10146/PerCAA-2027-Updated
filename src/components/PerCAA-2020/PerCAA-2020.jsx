import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import styles from "./PerCAA-2020.module.css";

const PerCAA_2020 = () => {
  return (
    <PageLayout>
      <PageHeading title="PerCAA-2020" />

      <div className={`card-surface ${styles.comingSoonCard}`}>
        <p className={styles.comingSoonTitle}>Coming Soon...</p>
        <p className={styles.comingSoonSub}>
          Archive details and proceedings for PerCAA-2020 will be updated soon.
        </p>
      </div>
    </PageLayout>
  );
};

export default PerCAA_2020;
