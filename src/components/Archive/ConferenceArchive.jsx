import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import styles from "./ConferenceArchive.module.css";

const ConferenceArchive = ({
  title,
  subtitle,
  overview = "Conference details will be added here.",
  photos = [],
  organizers = [],
  paperLinks = [],
  papersStatus = "Conference papers will be added here.",
}) => (
  <PageLayout>
    <PageHeading title={title} subtitle={subtitle} />

    <div className="card-surface">
      <p>{overview}</p>
    </div>

    <section className={styles.section}>
      <h2 className="section-heading">Glimpses of {title}</h2>
      {photos.length > 0 ? (
        <div className={styles.glimpsesGallery}>
          {photos.map((photo) => (
            <div key={photo.src} className={styles.photoCard}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </div>
          ))}
        </div>
      ) : (
        <div className="card-surface">
          <p>Conference photos will be added here.</p>
        </div>
      )}
    </section>

    <section className={styles.section}>
      <h2 className="section-heading">Organising Committee</h2>
      <div className="card-surface">
        {organizers.length > 0 ? (
          <ul className={styles.bulletList}>
            {organizers.map((organizer) => (
              <li key={organizer}>{organizer}</li>
            ))}
          </ul>
        ) : (
          <p>Committee details will be added here.</p>
        )}
      </div>
    </section>

    <section className={styles.section}>
      <h2 className="section-heading">Past Conference Papers</h2>
      <div className="card-surface">
        {paperLinks.length > 0 ? (
          <ul className={styles.bulletList}>
            {paperLinks.map(({ href, label }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="text-link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p>{papersStatus}</p>
        )}
      </div>
    </section>
  </PageLayout>
);

export default ConferenceArchive;
