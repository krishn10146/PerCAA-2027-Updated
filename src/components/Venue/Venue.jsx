import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import styles from "./Venue.module.css";

const Venue = () => {
  return (
    <PageLayout>
      <PageHeading title="Conference Venue" />

      <div className={`card-surface ${styles.venueCard}`}>
        <div className={styles.imageWrap}>
          <img
            src="/TopCrousalIMages/Poornima_venue.jpg"
            alt="Poornima College of Engineering Campus, Jaipur"
          />
        </div>
        <div className={styles.venueDetails}>
          <h2 className={styles.venueHeading}>Poornima College Of Engineering</h2>
          <p className={styles.venueAddress}>
            ISI-6, RIICO Institutional Area, Sitapura, Jaipur, Rajasthan 302022
          </p>
        </div>
      </div>

      <section className="card-surface">
        <h2 className="section-heading">Location Map</h2>
        <div className={styles.mapWrap}>
          <iframe
            title="Poornima College of Engineering Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3562.3354834915117!2d75.85364299999999!3d26.765574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c1c7f8fffffff%3A0x7ee5a5f5b127bb8d!2sPoornima%20College%20of%20Engineering%20-%20PCE%20%7C%20Best%20College%20for%20Engineering%20in%20Jaipur%20%7C%20NAAC%20A%2B%20Accredited!5e0!3m2!1sen!2sin!4v1753116313513!5m2!1sen!2sin"
            className={styles.mapIframe}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </PageLayout>
  );
};

export default Venue;
