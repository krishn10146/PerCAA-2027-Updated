import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import { IMPORTANT_DATES } from "../../data/importantDates";
import styles from "./ImportantDates.module.css";

const ImportantDates = () => {
  return (
    <PageLayout showSidebar={false}>
      <PageHeading title="Important Dates" />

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
    </PageLayout>
  );
};

export default ImportantDates;
