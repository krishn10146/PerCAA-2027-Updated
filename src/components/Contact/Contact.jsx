import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import ProfileCard from "../ui/ProfileCard";
import cardStyles from "../ui/ProfileCard.module.css";

const CONTACTS = [
  {
    name: "Dr. Nikita Jain",
    role: "Organizing Chair",
    phone: "+91 9413069023",
    img: "/oc/Nikita Jain.jpeg",
  },
  {
    name: "Dr. Abhishek Sharma",
    role: "Convenor",
    phone: "+91 9897257571",
    img: "/oc/Abhishek_Sharma.jpg",
  },
  {
    name: "Dr. Sonam Gour",
    role: "Convenor",
    phone: "+91 9509885411",
    img: "/oc/Sonam Gour.jpeg",
  },
];

const Contact = () => {
  return (
    <PageLayout>
      <PageHeading title="Contact Details" />

      <h2 className="section-heading">
        Correspondence / Query
      </h2>

      <div className={cardStyles.gridWide}>
        {CONTACTS.map((person) => (
          <ProfileCard
            key={person.name}
            name={person.name}
            role={person.role}
            phone={person.phone}
            img={person.img}
            variant="circular"
          />
        ))}
      </div>
    </PageLayout>
  );
};

export default Contact;
