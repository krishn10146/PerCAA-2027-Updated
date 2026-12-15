import { Link } from "react-router-dom";
import {
  FiUsers,
  FiFileText,
  FiGlobe,
  FiBookOpen,
  FiCalendar,
  FiArrowRight,
  FiBell,
} from "react-icons/fi";
import PageLayout from "../ui/PageLayout";
import NewCrousal from "../NewCrousal/NewCrousal";
import CountdownTimer from "../CountdownTimer/CountdownTimer";
import ProfileCard from "../ui/ProfileCard";
import { IMPORTANT_DATES } from "../../data/importantDates";
import committeeData from "../OrganizingCommittee/data.json";
import styles from "./Home.module.css";

const HIGHLIGHTS = [
  {
    icon: FiUsers,
    title: "International Speakers",
    description:
      "Keynote addresses and invited talks from leading global academicians and researchers in pervasive computing.",
    to: "/speakers",
    cta: "View Speakers",
  },
  {
    icon: FiFileText,
    title: "Research Presentations",
    description:
      "Double-blind peer-reviewed oral presentations across three specialized tracks with Best Paper Awards.",
    to: "/callForPaper",
    cta: "Explore Tracks",
  },
  {
    icon: FiGlobe,
    title: "Networking Opportunities",
    description:
      "Connect with scholars, practitioners, and industry leaders at Poornima College of Engineering, Jaipur.",
    to: "/venue",
    cta: "Conference Venue",
  },
  {
    icon: FiBookOpen,
    title: "Publication Opportunities",
    description:
      "High-quality research dissemination and proceedings indexing with recognized academic publication partners.",
    to: "/publication",
    cta: "Publication Info",
  },
];

const HOME_ANNOUNCEMENTS = [
  {
    category: "Call for Papers",
    date: "January 11, 2027",
    title: "Paper Submissions Open for PerCAA 2027",
    summary:
      "Original, unpublished research articles are invited across Pervasive Computing, Mobile Communication, and Healthcare Robotics.",
    to: "/callForPaper",
  },
  {
    category: "Guidelines",
    date: "Updated for 2027",
    title: "Author Guidelines & Paper Format",
    summary:
      "Download the official manuscript template and review similarity thresholds (<=10%) and AI plagiarism (<5%) policies.",
    to: "/author-guidelines",
  },
  {
    category: "Recognition",
    date: "PerCAA 2027",
    title: "Best Paper Award Across All Tracks",
    summary:
      "One outstanding paper from each conference track will receive the Best Paper Award for quality, originality, and contribution.",
    to: "/announcement",
  },
];

const COMMITTEE_PREVIEW = [
  ...(committeeData.ChiefPatron || []).slice(0, 2),
  ...(committeeData.GeneralChair || []).slice(0, 1),
  ...(committeeData.OrganizingChair || []).slice(0, 1),
  ...(committeeData.Convenor || []).slice(0, 2),
];

function Home() {
  return (
    <PageLayout
      hero={
        <>
          <NewCrousal />
          <CountdownTimer />
        </>
      }
    >
      {/* Conference Highlights */}
      <section className={styles.section}>
        <h2 className="section-heading">CONFERENCE HIGHLIGHTS</h2>
        <div className={styles.highlightsGrid}>
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className={styles.highlightCard}>
                <div className={styles.highlightIconWrap} aria-hidden="true">
                  <Icon />
                </div>
                <h3 className={styles.highlightTitle}>{item.title}</h3>
                <p className={styles.highlightDesc}>{item.description}</p>
                <Link to={item.to} className={styles.highlightLink}>
                  <span>{item.cta}</span>
                  <FiArrowRight aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* About PerCAA */}
      <section id="about-percaa" className={styles.section}>
        <h2 className="section-heading">ABOUT THE CONFERENCE</h2>
        <div className="card-surface">
          <div className={styles.aboutSplit}>
            <div className={styles.aboutMedia}>
              <img
                src="/TopCrousalIMages/Poornima_venue.jpg"
                alt="Poornima College of Engineering, Jaipur"
                loading="lazy"
              />
            </div>
            <div className={styles.aboutCopy}>
              <p>
                PerCAA-2027 (Pervasive Computing Advances and Applications) aims to
                unite scholars, scientists, and researchers, facilitating the
                exchange of their knowledge, expertise, and experiences
                concerning advancements in the field of computing, as well as
                sciences and communication technologies.
              </p>
              <p>
                The conference involves at all levels leading academicians from
                India and abroad having expertise in the Pervasive Computing
                domain. Maintaining quality of research and publications is the
                primary objective of the organizers. Dr. Sajal Das and Dr. Mohan
                Kumar are founding members of the IEEE Conference on Pervasive
                Computing (PerCom) organized since 2003. Their advice and support
                have been sought for its planning and execution.
              </p>
              <div className={styles.aboutActions}>
                <Link to="/callForPaper" className="btn btn-primary">
                  <span>Learn More</span>
                  <FiArrowRight aria-hidden="true" />
                </Link>
                <Link to="/registration" className="btn btn-outline">
                  Registration Details
                </Link>
              </div>
            </div>
          </div>
          <p className={styles.aboutExtra}>
            The conference aims to create a leading interdisciplinary platform,
            fostering global connections among educators, researchers, and
            practitioners. Furthermore, it will facilitate the presentation and
            discussion of the latest innovations, trends, and issues in the
            relevant research areas.
          </p>
        </div>
      </section>

      {/* Important Dates */}
      <section className={styles.section}>
        <div className={styles.sectionHeaderRow}>
          <h2 className="section-heading" style={{ flex: 1, marginBottom: 0 }}>
            IMPORTANT DATES
          </h2>
          <Link to="/important-dates" className={styles.inlineViewAll}>
            <span>Full Schedule</span>
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.datesGrid}>
          {IMPORTANT_DATES.map((item) => (
            <div key={item.event} className={styles.dateCard}>
              <div className={styles.dateIcon} aria-hidden="true">
                <FiCalendar />
              </div>
              <div className={styles.dateEvent}>{item.event}</div>
              <div className={styles.dateValue}>{item.date[item.date.length - 1]}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Announcements */}
      <section className={styles.section}>
        <div className={styles.sectionHeaderRow}>
          <h2 className="section-heading" style={{ flex: 1, marginBottom: 0 }}>
            LATEST ANNOUNCEMENTS
          </h2>
          <Link to="/announcement" className={styles.inlineViewAll}>
            <span>All Announcements</span>
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.announcementsGrid}>
          {HOME_ANNOUNCEMENTS.map((item) => (
            <article key={item.title} className={styles.announcementCard}>
              <div className={styles.announcementTop}>
                <span className={styles.announcementTag}>
                  <FiBell aria-hidden="true" />
                  {item.category}
                </span>
                <span className={styles.announcementDate}>{item.date}</span>
              </div>
              <h3 className={styles.announcementTitle}>{item.title}</h3>
              <p className={styles.announcementSummary}>{item.summary}</p>
              <Link to={item.to} className={styles.highlightLink}>
                <span>Read More</span>
                <FiArrowRight aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Organizing Committee Preview */}
      <section className={styles.section}>
        <div className={styles.sectionHeaderRow}>
          <h2 className="section-heading" style={{ flex: 1, marginBottom: 0 }}>
            ORGANIZING COMMITTEE
          </h2>
          <Link to="/organizing-committee" className={styles.inlineViewAll}>
            <span>View All Members</span>
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.committeeGrid}>
          {COMMITTEE_PREVIEW.map((member, index) => (
            <ProfileCard
              key={`${member.name}-${index}`}
              name={member.name}
              role={member.title}
              institution={member.institution}
              location={member.location}
              img={member.img}
            />
          ))}
        </div>
        <div className={styles.centerAction}>
          <Link to="/organizing-committee" className="btn btn-primary">
            <span>View All Members</span>
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* About Poornima College */}
      <section className={styles.section}>
        <h2 className="section-heading">ABOUT POORNIMA COLLEGE</h2>
        <div className="card-surface">
          <p>
            Poornima College of Engineering, established in the year 2000, aims
            to impart pragmatic technical education at par with international
            standards. With an innovation-driven approach and cosmopolitan-based
            learning, we relentlessly follow the pursuit of excellence. In our
            magnificent journey of Silver Jubilee, we have set benchmarks and
            reached new pinnacles in engineering disciplines. Poornima College
            offers a pleasant and engaging environment to its students. The
            student&apos;s routine revolves around a balanced amount of work,
            play, and leisure time activities. Moreover, the college curriculum
            is structured in a way that is both engaging and challenging.
            Project-based learning, problem-based learning, and the freedom to
            select desired subjects enhance student participation in college
            activities.
          </p>
          <p>
            Furthermore, a weekly induction programme, mentor system, and close
            student-teacher relationship help to keep students eager and
            motivated to study. Creative engagement is maintained throughout the
            year by organizing frequent technical, sports, and cultural
            activities at departmental, intra-institutional, and
            inter-institutional levels. Last but not least, Jaipur&apos;s
            pleasant climate, good food, transportation system, parks, and other
            amenities make a stay at the Poornima campus comfortable and
            advantageous for the overall development of students.
          </p>
          <p>
            We have been awarded a prestigious NAAC A+ accreditation and enjoy
            autonomous status by the UGC. These accolades reflect our commitment
            to quality education and research. As we embark on these two days of
            insightful presentations, engaging discussions, and networking
            opportunities, let us embrace the spirit of innovation and
            sustainability that drives us all.
          </p>
        </div>
      </section>

      {/* About Department */}
      <section className={styles.section}>
        <h2 className="section-heading">
          ABOUT DEPARTMENT OF COMPUTER ENGINEERING
        </h2>
        <div className="card-surface">
          <p>
            Computer Engineering combines the academic disciplines of
            electronics engineering and computer sciences, enabling our
            engineering graduates to combine their understanding of computer
            hardware and software to innovate in the field. Computer engineering
            programmes prepare graduates for rewarding careers in design,
            development, research, and testing of various hardware and software
            systems. The department focuses not only on theoretical aspects but
            emphasizes the overall development of students. It conducts various
            co-curricular activities such as informative workshops and
            industrial visits to companies, making students industry-ready with
            practical exposure, expert talks on new technologies, and technical
            events like coding competitions and hackathons. We believe such
            activities help them meet the demands of industry and the evolving
            market.
          </p>
        </div>
      </section>

      {/* Acknowledgment */}
      <section className={styles.section}>
        <div className={`card-surface ${styles.acknowledgmentCard}`}>
          <p>
            <strong>Acknowledgment:</strong> The Microsoft CMT service was used
            for managing the peer-reviewing process for this conference. This
            service was provided for free by Microsoft and they bore all
            expenses, including costs for Azure cloud services as well as for
            software development and support.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}

export default Home;
