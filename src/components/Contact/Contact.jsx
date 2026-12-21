import { FiMapPin, FiPhone, FiExternalLink } from "react-icons/fi";
import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import ProfileCard from "../ui/ProfileCard";
import cardStyles from "../ui/ProfileCard.module.css";
import styles from "./Contact.module.css";

const CONTACTS = [
  {
    name: "Dr. Nikita Jain",
    role: "Organizing Chair",
    phone: "+91 9413069023",
    img: "/oc/Nikita Jain.jpeg",
  },
  {
    name: "Dr. Abhishek Sharma",
    role: "Convenor",
    phone: "+91 9897257571",
    img: "/oc/Abhishek_Sharma.jpg",
  },
  {
    name: "Dr. Sonam Gour",
    role: "Convenor",
    phone: "+91 9509885411",
    img: "/oc/Sonam Gour.jpeg",
  },
];

const Contact = () => {
  return (
    <PageLayout showSidebar={false}>
      <PageHeading
        badge="Get in Touch"
        title="Contact Details"
        subtitle="Reach out to the PerCAA 2027 Secretariat and Organizing Committee for paper submissions, registration, or general inquiries."
      />

      <section className={styles.section}>
        <h2 className="section-heading">Conference Secretariat</h2>
        <div className={`card-surface ${styles.secretariatCard}`}>
          <div className={styles.secretariatRow}>
            <div className={styles.iconWrap} aria-hidden="true">
              <FiMapPin />
            </div>
            <div>
              <h3 className={styles.secretariatTitle}>
                Poornima College of Engineering
              </h3>
              <p className={styles.secretariatText}>
                ISI-6, RIICO Institutional Area, Sitapura, Jaipur, Rajasthan
                302022, India
              </p>
              <a
                href="https://www.google.com/maps?q=Poornima+College+of+Engineering,+Jaipur,+Rajasthan"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Open in Google Maps <FiExternalLink style={{ verticalAlign: "middle" }} />
              </a>
            </div>
          </div>

          <div className={styles.secretariatRow}>
            <div className={styles.iconWrap} aria-hidden="true">
              <FiPhone />
            </div>
            <div>
              <h3 className={styles.secretariatTitle}>Helpline Numbers</h3>
              <div className={styles.phoneChips}>
                <a href="tel:+919413069023" className={styles.phoneChip}>
                  +91 9413069023
                </a>
                <a href="tel:+919897257571" className={styles.phoneChip}>
                  +91 9897257571
                </a>
                <a href="tel:+919509885411" className={styles.phoneChip}>
                  +91 9509885411
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="section-heading">Correspondence / Query</h2>
        <div className={cardStyles.gridWide}>
          {CONTACTS.map((person) => (
            <ProfileCard
              key={person.name}
              name={person.name}
              role={person.role}
              phone={person.phone}
              img={person.img}
              variant="circular"
            />
          ))}
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;
