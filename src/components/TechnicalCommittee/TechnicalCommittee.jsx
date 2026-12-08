import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import ProfileCard from "../ui/ProfileCard";
import cardStyles from "../ui/ProfileCard.module.css";
import data from "./data.json";

const TechnicalCommittee = () => {
  return (
    <PageLayout>
      <PageHeading title="Technical Committee" />

      <div className={cardStyles.grid}>
        {data.map((item, index) => (
          <ProfileCard
            key={`${item.name}-${index}`}
            name={item.name}
            institution={item.college}
            variant="compact"
          />
        ))}
      </div>
    </PageLayout>
  );
};

export default TechnicalCommittee;
