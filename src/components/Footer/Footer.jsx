import { Link } from "react-router-dom";
import {
  FaPhone,
  FaMapMarkerAlt,
  FaGlobe,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";
import styles from "./Footer.module.css";

const QUICK_LINKS_COL1 = [
  { to: "/", label: "Home" },
  { to: "/announcement", label: "Announcements" },
  { to: "/callForPaper", label: "Call for Papers" },
  { to: "/author-guidelines", label: "Author Guidelines" },
  { to: "/important-dates", label: "Important Dates" },
  { to: "/organizing-committee", label: "Organizing Committee" },
  { to: "/technical-committee", label: "Technical Program Committee" },
  { to: "/local-organizing-comittee", label: "Local Organizing Committee" },
];

const QUICK_LINKS_COL2 = [
  { to: "/registration", label: "Registration" },
  { to: "/speakers", label: "Keynotes & Session Chairs" },
  { to: "/archive", label: "Conference Archive" },
  { to: "/PerCAA-2026", label: "PerCAA-2025" },
  { to: "/PerCAA-2024", label: "PerCAA-2024" },
  { to: "/PerCAA-2020", label: "PerCAA-2020" },
  { to: "/information", label: "Information Hub" },
  { to: "/venue", label: "Venue" },
  { to: "/local-attractions", label: "Local Attractions" },
  { to: "/publication", label: "Publication" },
  { to: "/contact", label: "Contact" },
];

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={`${styles.section} ${styles.about}`}>
          <div className={styles.brandRow}>
            <img
              src="/logos/PerCAA_logo.png"
              alt="PerCAA 2027 Logo"
              className={styles.footerLogo}
              loading="lazy"
            />
            <div>
              <h3>PerCAA 2027</h3>
              <span className={styles.editionTag}>4th Edition • Dec 04–05, 2027</span>
            </div>
          </div>
          <p>
            4<sup>th</sup> International Conference on Pervasive Computing Advances
            and Applications (PerCAA 2027), hosted by Poornima College of
            Engineering, Jaipur.
          </p>
        </div>

        <div className={`${styles.section} ${styles.contact}`}>
          <h4>Contact Us</h4>

          <div className={styles.contactRow}>
            <FaPhone className={styles.icon} aria-hidden="true" />
            <div className={styles.phoneList}>
              <a href="tel:+919413069023">+91 9413069023</a>
              <a href="tel:+919897257571">+91 9897257571</a>
              <a href="tel:+919509885411">+91 9509885411</a>
            </div>
          </div>

          <div className={styles.contactRow}>
            <FaMapMarkerAlt className={styles.icon} aria-hidden="true" />
            <a
              href="https://www.google.com/maps?q=Poornima+College+of+Engineering,+Jaipur,+Rajasthan"
              target="_blank"
              rel="noopener noreferrer"
            >
              Poornima College of Engineering,
              <br />
              Jaipur, Rajasthan
            </a>
          </div>

          <div className={styles.socialIcons}>
            <a
              href="https://www.facebook.com/Poornima.College.Engineering/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Poornima College Facebook"
            >
              <FaFacebook />
            </a>
            <a
              href="https://twitter.com/poornimacollege"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Poornima College Twitter"
            >
              <FaTwitter />
            </a>
            <a
              href="https://www.instagram.com/poornimacollege?igsh=MTVzeDQ4ZmF6anoxNQ=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Poornima College Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.linkedin.com/school/poornima-college-of-engineering-jaipur/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Poornima College LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        <div className={`${styles.section} ${styles.linksSection}`}>
          <h4>Quick Links</h4>
          <div className={styles.quickLinksGrid}>
            <ul>
              {QUICK_LINKS_COL1.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
            <ul>
              {QUICK_LINKS_COL2.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>
          © 2027 Poornima College of Engineering | Designed &amp; Developed by Team
          PerCAA
        </p>
        <p className={styles.websiteRow}>
          <FaGlobe aria-hidden="true" />
          <a
            href="https://percaa.poornima.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            percaa.poornima.org
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
