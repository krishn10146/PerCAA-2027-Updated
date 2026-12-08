import { FiDownload, FiExternalLink } from "react-icons/fi";
import PageLayout from "../ui/PageLayout";
import PageHeading from "../ui/PageHeading";
import styles from "./AuthorGuidelines.module.css";

const AuthorGuidelines = () => {
  return (
    <PageLayout>
      <PageHeading title="Author Guidelines" />

      <div className="card-surface">
        <div className={styles.actionsBar}>
          <a
            href="/docs/Author_Guidelines1.doc"
            download="Paper Format"
            className="btn btn-primary"
          >
            <FiDownload aria-hidden="true" />
            Download Paper Format (.doc)
          </a>
          <a
            href="/docs/Author_Guidelines1.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            <FiExternalLink aria-hidden="true" />
            Open Guidelines PDF
          </a>
        </div>

        <div className={styles.pdfFrameWrap}>
          <iframe
            className={styles.pdfPreview}
            src="/docs/Author_Guidelines1.pdf"
            title="PerCAA Author Guidelines PDF Preview"
          />
        </div>
      </div>
    </PageLayout>
  );
};

export default AuthorGuidelines;
