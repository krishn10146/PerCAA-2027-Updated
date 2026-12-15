import { Link } from "react-router-dom";
import { FiDownload, FiCalendar, FiArrowRight } from "react-icons/fi";
import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import { IMPORTANT_DATES } from "../../data/importantDates";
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
      <PageHeading
        badge="Program & Registration"
        title="Registration"
        subtitle="Conference registration categories, fee structure, key dates, and official bank transfer details for PerCAA 2027."
      />

      <section className={styles.section}>
        <div className="card-surface" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
          <div>
            <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--color-primary)", marginBottom: "4px" }}>
              Conference Registration Form
            </h2>
            <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--color-text-secondary)" }}>
              Download the official registration form or review the conference schedule &amp; important dates.
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <a
              href="/docs/RegistrationForm.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <FiDownload aria-hidden="true" />
              <span>Registration Form (.pdf)</span>
            </a>
            <Link to="/important-dates" className="btn btn-outline">
              <FiCalendar aria-hidden="true" />
              <span>Important Dates</span>
            </Link>
          </div>
        </div>
      </section>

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

      <section className={styles.section}>
        <h2 className="section-heading">Schedule &amp; Key Milestones</h2>
        <div className="table-scroll">
          <table className="academic-table">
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
                  <td style={{ fontWeight: 600, color: "var(--color-primary)" }}>
                    {item.date[item.date.length - 1]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: "16px" }}>
          <Link to="/speakers" className="btn btn-outline">
            <span>View Keynotes &amp; Session Chairs</span>
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PageLayout>
  );
};

export default Registration;
