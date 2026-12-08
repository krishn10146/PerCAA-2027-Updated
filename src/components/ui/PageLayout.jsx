import ImportantBanner from "../ImportantLink/ImportantLink";
import RightContent from "../RightContent/RightContent";

const PageLayout = ({ hero = null, children }) => {
  return (
    <>
      {hero}
      <ImportantBanner />
      <div className="papaContainer">
        <div className="leftContainer">{children}</div>
        <aside className="rightContainer" aria-label="Conference sidebar">
          <RightContent />
        </aside>
      </div>
    </>
  );
};

export default PageLayout;
