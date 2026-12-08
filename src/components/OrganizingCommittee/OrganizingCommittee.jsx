import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import ProfileCard from "../ui/ProfileCard";
import cardStyles from "../ui/ProfileCard.module.css";
import data from "./data.json";

const COMMITTEE_SECTIONS = [
  { key: "ChiefPatron", title: "Chief Patron" },
  { key: "GeneralChair", title: "General Chair" },
  { key: "GeneralCoChair", title: "General Co-Chair" },
  { key: "OrganizingChair", title: "Organizing Chair" },
  { key: "Convenor", title: "Convenor" },
  { key: "CoConvenor", title: "Co-Convenor" },
  { key: "TrackChair", title: "Track Chair" },
  {
    key: "PublicityChair",
    title: "Publicity Chair / News Coverage / Media Partner",
  },
  { key: "WebTeam", title: "Web Team" },
  { key: "WebTeamStudents", title: "Student Coordinators" },
];

const OrganizingCommittee = () => {
  return (
    <PageLayout>
      <PageHeading title="Organizing Committee" />

      {COMMITTEE_SECTIONS.map((section) => {
        const members = data[section.key] || [];
        return (
          <section key={section.key}>
            <h2 className="section-heading">{section.title}</h2>
            <div className={cardStyles.grid}>
              {members.map((item, index) => (
                <ProfileCard
                  key={`${section.key}-${item.name}-${index}`}
                  name={item.name}
                  role={item.title}
                  institution={item.institution}
                  location={item.location}
                  details={item.details}
                  img={item.img}
                />
              ))}
            </div>
          </section>
        );
      })}
    </PageLayout>
  );
};

export default OrganizingCommittee;
