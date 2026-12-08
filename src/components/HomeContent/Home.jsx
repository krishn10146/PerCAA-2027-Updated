import PageLayout from "../ui/PageLayout";
import NewCrousal from "../NewCrousal/NewCrousal";
import styles from "./Home.module.css";

function Home() {
  return (
    <PageLayout hero={<NewCrousal />}>
      <section className={styles.section}>
        <h2 className="section-heading">ABOUT THE CONFERENCE</h2>
        <div className="card-surface">
          <p>
            PerCAA-2027 (Pervasive Computing Advances and Applications) aims to
            unite scholars, scientists, and researchers, facilitating the
            exchange of their knowledge, expertise, and experiences concerning
            advancements in the field of computing, as well as sciences and
            communication technologies.
          </p>
          <p>
            The conference involves at all levels leading academicians from
            India and abroad having expertise in the Pervasive Computing domain.
            Maintaining quality of research and publications is the primary
            objective of the organizers. Dr. Sajal Das and Dr. Mohan Kumar are
            founding members of the IEEE Conference on Pervasive Computing
            (PerCom) organized since 2003. Their advice and support have been
            sought for its planning and execution. The conference aims to create
            a leading interdisciplinary platform, fostering global connections
            among educators, researchers, and practitioners. Furthermore, it
            will facilitate the presentation and discussion of the latest
            innovations, trends, and issues in the relevant research areas.
          </p>
        </div>
      </section>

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
