import ConferenceArchive from "../Archive/ConferenceArchive";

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
    <ConferenceArchive
      title="PerCAA-2024"
      subtitle="2nd International Conference on Pervasive Computing and Advanced Algorithms"
      overview="PerCAA 2024 marked the 2nd International Conference on Pervasive Computing Advances and Applications, held on October 18–19, 2024, at Poornima College of Engineering, Jaipur, Rajasthan. Technically sponsored by the Meerut ACM Professional Chapter, the conference served as a vibrant platform for researchers, academicians, and industry experts to exchange ideas and showcase innovations in the ever-evolving field of pervasive computing. With a strong emphasis on real-world applications and future-forward technologies, PerCAA 2024 highlighted cutting-edge advancements that are shaping smarter, more connected environments."
      photos={glimpses}
      organizers={[
        "Poornima College of Engineering, Jaipur, Rajasthan, India",
        "Jaipur ACM Professional Chapter",
        "Meerut ACM Professional Chapter",
      ]}
      paperLinks={[
        {
          href: "https://digital-library.theiet.org/toc/icp/2024/38",
          label: "Click here for Published Papers of PerCAA-2024",
        },
        {
          href: "https://per-caa-2024.vercel.app/",
          label: "Click here for PerCAA-2024 conference details",
        },
      ]}
    />
  );
};

export default PerCAA_2024;
