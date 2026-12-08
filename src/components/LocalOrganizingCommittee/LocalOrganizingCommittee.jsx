import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import ProfileCard from "../ui/ProfileCard";
import cardStyles from "../ui/ProfileCard.module.css";
import data from "./data.json";

const LocalOrganizingCommittee = () => {
  return (
    <PageLayout>
      <PageHeading title="Local Organizing Committee" />

      <div className={cardStyles.grid}>
        {data.map((item, index) => (
          <ProfileCard
            key={`${item.name}-${index}`}
            name={item.name}
            role={item.designation}
            institution={item.institution}
            variant="compact"
          />
        ))}
      </div>
    </PageLayout>
  );
};

export default LocalOrganizingCommittee;
