import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import ProfileCard from "../ui/ProfileCard";
import cardStyles from "../ui/ProfileCard.module.css";
import data from "./data.json";

const Speakers = () => {
  return (
    <PageLayout>
      <PageHeading title="Keynotes & Session Chairs" />

      <section>
        <h2 className="section-heading">Guest</h2>
        <div className={cardStyles.grid}>
          {data.Guest.map((item, index) => (
            <ProfileCard
              key={`guest-${index}-${item.name}`}
              name={item.name}
              role={item.title}
              institution={item.institution}
              location={item.location}
              img={item.img}
              showAvatar
            />
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-heading">Session Chair</h2>
        <div className={cardStyles.grid}>
          {data.SessionChair.map((item, index) => (
            <ProfileCard
              key={`chair-${index}-${item.name}`}
              name={item.name}
              role={item.title}
              institution={item.institution}
              location={item.location}
              img={item.img}
              showAvatar
            />
          ))}
        </div>
      </section>
    </PageLayout>
  );
};

export default Speakers;
