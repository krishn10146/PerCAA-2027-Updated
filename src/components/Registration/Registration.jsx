import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import styles from "./Registration.module.css";

const Registration = () => {
  const tableData = {
    categories: [
      "Regular author academician/industry person",
      "Regular author academician/industry person (IEEE/ACM)",
      "Regular author student (Ph.D./PG)",
      "Regular author student (Ph.D./PG) IEEE/ACM",
      "Attendee / Co-author",
    ],
    earlyBid: {
      national: ["₹8100", "₹7200", "₹6200", "₹5400", "60% of Respective Category"],
      international: ["$220", "$240", "$140", "$120", "60% of Respective Category"],
    },
    lateRegistration: {
      national: ["₹9100", "₹8100", "₹7200", "₹6300", "60% of Respective Category"],
      international: ["$330", "$300", "$240", "$150", "60% of Respective Category"],
    },
  };

  const { categories, earlyBid, lateRegistration } = tableData;

  const paymentItems = [
    { label: "Account Name", value: "POORNIMA COLLEGE PART THREE" },
    { label: "Account No", value: "50200068727931" },
    { label: "Bank Name", value: "HDFC BANK LTD" },
    {
      label: "Bank Branch Address",
      value:
        "F129, RIICO INDUSTRIAL AREA, SITAPURA, SANGANER, JAIPUR 302022, RAJASTHAN, INDIA",
    },
    { label: "IFSC Code", value: "HDFC0003873" },
    { label: "Swift Code", value: "HDFCINBBXXX" },
    { label: "MICR Code", value: "302240028" },
    { label: "Bank Code", value: "3873" },
    { label: "Type of Account", value: "CURRENT ACCOUNT" },
  ];

  return (
    <PageLayout>
      <PageHeading title="Registration" />

      <section className={styles.section}>
        <h2 className="section-heading">Registration Fees</h2>
        <div className="table-scroll">
          <table className={`academic-table ${styles.regTable}`}>
            <thead>
              <tr>
                <th rowSpan={2} className={styles.categoryHeader}>
                  Category
                </th>
                <th colSpan={2} className={styles.groupHeader}>
                  Early Bird Registration
                  <br />
                  <span className={styles.dateSub}>(15 December, 2027)</span>
                </th>
                <th colSpan={2} className={styles.groupHeader}>
                  Late Registration
                  <br />
                  <span className={styles.dateSub}>(01 March, 2027)</span>
                </th>
              </tr>
              <tr className={styles.subHeaderRow}>
                <th>National Authors (INR)</th>
                <th>International Authors ($)</th>
                <th>National Authors (INR)</th>
                <th>International Authors ($)</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category, index) => (
                <tr key={category}>
                  <td className={styles.categoryCell}>{category}</td>
                  <td>{earlyBid.national[index]}</td>
                  <td>{earlyBid.international[index]}</td>
                  <td>{lateRegistration.national[index]}</td>
                  <td>{lateRegistration.international[index]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="section-heading">Payment Details</h2>
        <div className="card-surface">
          <ul className={styles.paymentDetails}>
            {paymentItems.map((item) => (
              <li key={item.label} className={styles.paymentRow}>
                <span className={styles.paymentLabel}>{item.label}:</span>
                <span className={styles.paymentValue}>{item.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageLayout>
  );
};

export default Registration;
