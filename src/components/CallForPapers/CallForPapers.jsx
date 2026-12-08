import { Fragment } from "react";
import { FiDownload } from "react-icons/fi";
import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import styles from "./CallForPapers.module.css";

const TRACKS = [
  {
    title: "Track 1: Pervasive and Ubiquitous Computing",
    rows: [
      [
        "Ambient Intelligence",
        "Speech and Image processing in Pervasive Computing",
        "Energy-Efficient and Green Pervasive Computing",
      ],
      [
        "Context Aware Systems",
        "Stress / Emotional Response Analysis",
        "Machine Learning and Data Mining in Pervasive Computing",
      ],
      [
        "Context Modeling and Reasoning",
        "Embedded Networks in Pervasive Computing",
        "Internet of Things / Cyber Physical Systems",
      ],
      [
        "Human-Computer Interaction",
        "Programming Paradigms for Pervasive Computing Systems",
        "Middleware for Pervasive Services and Applications",
      ],
      [
        "Augmented Reality",
        "Software Evaluation and Maintenance In Pervasive Computing Systems",
        "Acquiring Models of Everyday Activities for Robotic Control",
      ],
      [
        "Interaction in Dynamic Smart Environments",
        "Positioning and Tracking Technologies",
        "Mobile Computing Systems",
      ],
      [
        "Cognitive Computing In Pervasive Systems",
        "Indoor Positioning Technologies and Techniques",
        "Ubiquitous Computing Systems and Services",
      ],
      [
        "Sensor Fusion in Pervasive Computing",
        "Outdoor Location Systems and Technologies",
        "Wearable Computing",
      ],
      [
        "Pervasive Health Care Systems",
        "Smart-Object Services for Consumers",
        "Security and Privacy",
      ],
      [
        "Pervasive Computing Aspects of Social Networks",
        "Smart Homes",
        "Elderly Care Applications",
      ],
      [
        "Games for Mental Health",
        "Smart Cards & Devices",
        "Child Care Applications",
      ],
      [
        "Biomedical Sensors and Devices",
        "Smart Vehicles",
        "Applications for Differently abled and Illiterate people",
      ],
    ],
  },
  {
    title: "Track 2: Mobile Communication & Networking",
    rows: [
      [
        "Sensors and Sensor Networks",
        "Distributed Intelligent Agents",
        "Hand-off Issues in Mobile Networking",
      ],
      [
        "Configuration of Wireless Sensor Networks",
        "Software Defined Networking",
        "Combined Sensing Systems and Infrastructures",
      ],
      [
        "Deployment Support for Wireless Sensor Networks",
        "Protocols, and Technologies",
        "Security and Privacy",
      ],
      [
        "Collaborative Data Management for Wireless Sensor Networks",
        "Urban and Mobile Crowd Sensing and Intelligence",
        "Body Sensor Networks",
      ],
      [
        "Wireless Sensor Networks in Agriculture",
        "Adaptive Communication Protocols",
        "Pervasive Communication Technologies",
      ],
      [
        "Programming Abstractions for Large Scale Deployment of Wireless Sensor Networks",
        "Multimedia Streaming in Mobile Internet",
        "Interaction Techniques for Continuous Information Spaces",
      ],
      [
        "Mobile Communication",
        "Opportunistic Networking in Pervasive Systems",
        "Delay Tolerant Networks",
      ],
      ["Mobile IP", "Storage Networks", "Routing in Battle Grade Networks"],
      [
        "Intelligent Transportation Systems",
        "Virtual Immersive Communications",
        "WSN in Natural Disaster Management",
      ],
      ["Vehicular Networks", "Real Time Networks", "Near Field Communication"],
    ],
  },
  {
    title: "Track 3: Robotics for Healthcare and Assistive Technologies",
    rows: [
      [
        "Revolutionizing the healthcare and assistive technology landscape",
        "Transformative solutions for patient care",
        "Diagnosis, rehabilitation, and support for individuals with disabilities or age-related challenges",
      ],
      [
        "AI-driven robotic systems specifically designed for healthcare and assistive purposes",
        "Integration of AI in robotic systems to enhance healthcare delivery",
        "Integration of AI in support independent living",
      ],
      [
        "Improve the quality of life for patients",
        "Intelligent assistive devices",
        "Robotic rehabilitation systems",
      ],
      [
        "Surgical robotics and AI-based diagnostics",
        "Remote monitoring and personalized care technologies",
        "",
      ],
    ],
  },
];

const CallForPapers = () => {
  return (
    <PageLayout>
      <PageHeading title="Call for Papers" />

      <section className={styles.section}>
        <h2 className="section-heading">Overview</h2>
        <div className="card-surface">
          <p>
            We invite original, high-quality research articles that align with
            the conference themes and are written in English. All submissions
            will undergo a peer review process, assessing factors such as
            originality, technical depth, and relevance to the conference.
            Authors are required to affirm the originality of their work upon
            final submission.
          </p>
          <p>
            It would be a double blind review. CMT shall be used along with
            Turnitin Similarity Checker. The editors shall not allow review of
            papers having similarity above 10% and AI plagiarism above 5%. After
            two blind reviews the TPC Chair shall assign a third reviewer in
            case of any conflict. The papers will be accepted only if a minimum
            of two reviewers recommend strongly. It would be ensured that all
            corrections as advised by reviewers are incorporated through
            shepherding. Editors will have a final check before issue of
            acceptance notification.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="section-heading">Conference Tracks &amp; Topics</h2>
        <div className="table-scroll">
          <table className={`academic-table ${styles.cfpTable}`}>
            <tbody>
              {TRACKS.map((track) => (
                <Fragment key={track.title}>
                  <tr className={styles.trackHeaderRow}>
                    <th colSpan={3} scope="colgroup">
                      {track.title}
                    </th>
                  </tr>
                  {track.rows.map((row, rowIdx) => (
                    <tr key={`${track.title}-${rowIdx}`}>
                      {row.map((cell, cellIdx) => (
                        <td key={`${track.title}-${rowIdx}-${cellIdx}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>

        <div className={styles.ctaRow}>
          <a
            href="/docs/Author_Guidelines1.doc"
            download="Paper Format"
            className="btn btn-primary"
          >
            <FiDownload aria-hidden="true" />
            Download Paper Format (.doc)
          </a>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="section-heading">PAPER SUBMISSION INFORMATION</h2>
        <div className="card-surface">
          <p className={styles.awardCallout}>
            <strong>
              The Best Paper Award will be conferred on one outstanding paper
              from each track of the conference, in recognition of its quality,
              originality, and contribution.
            </strong>
          </p>
          <p>
            All papers should be prepared as per author guidelines. The
            manuscript written should be thoroughly checked for grammatical or
            typographical errors before submission. Authors should ensure that
            the similarity score of their research paper is not above 10%.
            Manuscripts having similarity score more than 10% and AI plagiarism
            more than 5% shall not be processed. All review manuscripts should
            be submitted in PDF format without author names and affiliations
            using CMT kit as per the Template in Word (A4) or in LaTeX.
          </p>

          <h3 className={styles.subHeading}>REVIEW PROCESS</h3>
          <p>
            All papers having a similarity score less than 10% shall be
            processed through double blind review by the members of the
            Technical Program Committee. There will be the following probable
            review result:
          </p>
          <ul className={styles.reviewList}>
            <li>Accepted for Oral presentation</li>
          </ul>
          <p>
            For papers accepted with minor corrections, authors will be required
            to incorporate all corrections and submit the revised paper by mail.
          </p>

          <h3 className={styles.subHeading}>ORAL PRESENTATION</h3>
          <p>
            The author / presenter shall prepare a 15-minute presentation about
            the research paper contribution including Objective, Justification,
            Methodology, Results, and Conclusion as per template. There will be
            3–5 minutes of query time. The presentation schedule will be
            displayed well before time.
          </p>
        </div>
      </section>
    </PageLayout>
  );
};

export default CallForPapers;
