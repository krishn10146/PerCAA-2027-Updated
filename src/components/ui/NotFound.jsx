import { Link } from "react-router-dom";
import PageLayout from "./PageLayout";
import PageHeading from "./PageHeading";

const NotFound = () => {
  return (
    <PageLayout>
      <PageHeading title="Page Not Found" />
      <div className="card-surface" style={{ textAlign: "center" }}>
        <p style={{ textAlign: "center", marginBottom: "20px" }}>
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn btn-primary">
          Return to Homepage
        </Link>
      </div>
    </PageLayout>
  );
};

export default NotFound;
