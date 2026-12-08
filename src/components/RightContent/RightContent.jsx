import { IMPORTANT_DATES } from "../../data/importantDates";
import naac from "/logos/naac.png";
import Poornima_Logo from "/img/Poornima_Logo_logo-removebg.png";
import styles from "./RightContent.module.css";

const RightContent = () => {
  return (
    <div className={styles.rightContent}>
      <section className={styles.block}>
        <h2 className={styles.sectionHeading}>Organized By</h2>
        <div className={styles.logoCard}>
          <div className={styles.poornimaLogoWrap}>
            <img
              src={Poornima_Logo}
              alt="Poornima College of Engineering"
              loading="lazy"
            />
          </div>
          <div className={styles.naacLogoWrap}>
            <img
              src={naac}
              alt="NAAC A+ Accredited Institution"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className={styles.block}>
        <h2 className={styles.sectionHeading}>Important Dates</h2>
        <div className="table-scroll">
          <table className={`academic-table ${styles.datesTable}`}>
            <thead>
              <tr>
                <th>Event</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {IMPORTANT_DATES.map((item) => (
                <tr key={item.event}>
                  <td>{item.event}</td>
                  <td className={styles.dateCell}>
                    {item.date.length === 2 ? (
                      <>
                        <span className={styles.cut}>{item.date[0]}</span>
                        <br />
                        <strong>{item.date[1]}</strong>
                      </>
                    ) : (
                      item.date[0]
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.block}>
        <h2 className={`${styles.sectionHeading} ${styles.smallHeading}`}>
          Sponsored by
        </h2>
        <div className={styles.logoCard}>
          <div className={styles.sponsorLogoWrap}>
            <img
              src={Poornima_Logo}
              alt="Poornima College of Engineering"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default RightContent;
