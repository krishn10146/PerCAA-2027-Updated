import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";

const Publication = () => {
  return (
    <PageLayout showSidebar={false}>
      <PageHeading title="Publication" />
      <div className="card-surface">
        <p>To be announced.</p>
      </div>
    </PageLayout>
  );
};

export default Publication;
