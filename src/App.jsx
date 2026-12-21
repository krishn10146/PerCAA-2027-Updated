import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import TopComp from "./components/topComp/TopComp";
import Footer from "./components/Footer/Footer";
import NotFound from "./components/ui/NotFound";
import Home from "./components/HomeContent/Home";
import Announcement from "./components/Announcement/Announcement";
import Archive from "./components/Archive/Archive";
import Information from "./components/Information/Information";
import CallForPapers from "./components/CallForPapers/CallForPapers";
import AuthorGuidelines from "./components/AuthorGuidelines/AuthorGuidelines";
import ImportantDates from "./components/ImportantDates/ImportantDates";
import OrganizingCommittee from "./components/OrganizingCommittee/OrganizingCommittee";
import TechnicalCommittee from "./components/TechnicalCommittee/TechnicalCommittee";
import LocalOrganizingCommittee from "./components/LocalOrganizingCommittee/LocalOrganizingCommittee";
import Registration from "./components/Registration/Registration";
import Speakers from "./components/Speakers/Speakers";
import PerCAA_2020 from "./components/PerCAA-2020/PerCAA-2020";
import PerCAA_2024 from "./components/PerCAA-2024/PerCAA-2024";
import PerCAA_2026 from "./components/PerCAA-2026/PerCAA-2026";
import Venue from "./components/Venue/Venue";
import LocalAttractions from "./components/LocalAttractions/LocalAttractions";
import Publication from "./components/Publication/Publication";
import Contact from "./components/Contact/Contact";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <TopComp isHome={pathname === "/"} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/announcement" element={<Announcement />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/information" element={<Information />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/local-attractions" element={<LocalAttractions />} />
          <Route path="/venue" element={<Venue />} />
          <Route path="/speakers" element={<Speakers />} />
          <Route path="/callForPaper" element={<CallForPapers />} />
          <Route path="/author-guidelines" element={<AuthorGuidelines />} />
          <Route path="/important-dates" element={<ImportantDates />} />
          <Route path="/technical-committee" element={<TechnicalCommittee />} />
          <Route
            path="/local-organizing-comittee"
            element={<LocalOrganizingCommittee />}
          />
          <Route path="/organizing-committee" element={<OrganizingCommittee />} />
          <Route path="/publication" element={<Publication />} />
          <Route path="/PerCAA-2020" element={<PerCAA_2020 />} />
          <Route path="/PerCAA-2024" element={<PerCAA_2024 />} />
          <Route path="/PerCAA-2026" element={<PerCAA_2026 />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
