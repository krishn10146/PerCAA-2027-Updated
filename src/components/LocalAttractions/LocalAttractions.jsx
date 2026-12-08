import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import data from "./data.json";
import styles from "./LocalAttractions.module.css";

const LocalAttractions = () => {
  return (
    <PageLayout>
      <PageHeading title="Local Attractions" />

      <div className={styles.list}>
        {data.map((attraction) => (
          <article className={`card-surface ${styles.card}`} key={attraction.name}>
            <h2 className={styles.heading}>
              <a
                href={attraction.wiki}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.headingLink}
              >
                {attraction.name}
              </a>
            </h2>

            <div className={styles.details}>
              <div className={styles.imageWrap}>
                <img
                  src={attraction.image}
                  alt={attraction.name}
                  loading="lazy"
                />
              </div>
              <p className={styles.description}>{attraction.description}</p>
            </div>
          </article>
        ))}
      </div>
    </PageLayout>
  );
};

export default LocalAttractions;
