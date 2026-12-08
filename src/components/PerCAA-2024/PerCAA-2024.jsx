import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import styles from "./PerCAA-2024.module.css";

const PerCAA_2024 = () => {
  const glimpses = [
    { src: "/PerCAA2024/Glimpse1.jpg", alt: "PerCAA 2024 Glimpse 1" },
    { src: "/PerCAA2024/Glimpse2.jpg", alt: "PerCAA 2024 Glimpse 2" },
    { src: "/PerCAA2024/Glimpse3.jpg", alt: "PerCAA 2024 Glimpse 3" },
    { src: "/PerCAA2024/Glimpse4.jpg", alt: "PerCAA 2024 Glimpse 4" },
    { src: "/PerCAA2024/Glimpse5.jpg", alt: "PerCAA 2024 Glimpse 5" },
    { src: "/PerCAA2024/G.jpg", alt: "PerCAA 2024 Glimpse 6" },
  ];

  return (
    <PageLayout>
      <PageHeading
        title="PerCAA-2024"
        subtitle="2nd International Conference on Pervasive Computing and Advanced Algorithms"
      />

      <div className="card-surface">
        <p>
          PerCAA 2024 marked the 2nd International Conference on Pervasive
          Computing Advances and Applications, held on October 18–19, 2024, at
          Poornima College of Engineering, Jaipur, Rajasthan. Technically
          sponsored by the Meerut ACM Professional Chapter, the conference served
          as a vibrant platform for researchers, academicians, and industry
          experts to exchange ideas and showcase innovations in the ever-evolving
          field of pervasive computing. With a strong emphasis on real-world
          applications and future-forward technologies, PerCAA 2024 highlighted
          cutting-edge advancements that are shaping smarter, more connected
          environments.
        </p>
      </div>

      <section className={styles.section}>
        <h2 className="section-heading">Glimpses of PerCAA-2024</h2>
        <div className={styles.glimpsesGallery}>
          {glimpses.map((photo) => (
            <div key={photo.src} className={styles.photoCard}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="section-heading">Organising Committee</h2>
        <div className="card-surface">
          <ul className={styles.bulletList}>
            <li>Poornima College of Engineering, Jaipur, Rajasthan, India</li>
            <li>Jaipur ACM Professional Chapter</li>
            <li>Meerut ACM Professional Chapter</li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="section-heading">Past Conference Papers</h2>
        <div className="card-surface">
          <ul className={styles.bulletList}>
            <li>
              <a
                href="https://digital-library.theiet.org/toc/icp/2024/38"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Click here for Published Papers of PerCAA-2024
              </a>
            </li>
            <li>
              <a
                href="https://per-caa-2024.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Click here for PerCAA-2024 conference details
              </a>
            </li>
          </ul>
        </div>
      </section>
    </PageLayout>
  );
};

export default PerCAA_2024;
