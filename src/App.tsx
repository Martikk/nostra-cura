import Seo from "./components/Seo";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import Team from "./sections/Team";
import YourStories from "./sections/YourStories";
import { OpsHero, OpsServices, OpsAbout, OpsApproach, OpsTeam } from "./sections/OperationsSections";
import Contact from "./sections/Contact";
import OpsContact from "./sections/OpsContact";
import Footer from "./components/layout/Footer";
import LiamStory from "./pages/LiamStory";
import OperationsLiam from "./pages/OperationsLiam";
import Entrance from "./pages/Entrance";
import { useHashScroll } from "./hooks/useHashScroll";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";
import type { DivisionKey } from "./divisions";

/** One scrolling page per division, built from the shared sections. */
function DivisionHome({ division }: { division: DivisionKey }) {
  // Operations has its own page rhythm: services first, then who we are and how we work.
  if (division === "operations") return (
    <div className="ops">
      <main id="main-content">
        <OpsHero />
        <OpsServices />
        <OpsAbout />
        <OpsApproach />
        <OpsTeam />
        <OpsContact />
      </main>
      <Footer social={false} />
    </div>
  );
  return (
    <>
      <main id="main-content">
        <Hero division={division} />
        <About division={division} />
        <Services division={division} />
        <Team division={division} />
        <YourStories />
        <Contact division={division} />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  // смещение под высоту навигации (подбери под свой header)
  useHashScroll();
  const { pathname } = useLocation();
  const isEntrance = pathname === "/";

  return (
    <>
      <Seo />
      <a className="skip-link" href="#main-content">Skip to content</a>
      {/* The entrance carries only the logo and the two choices. */}
      {!isEntrance && <Navbar />}

      <Routes>
        <Route path="/" element={<Entrance />} />
        <Route path="/people" element={<DivisionHome division="people" />} />
        <Route path="/operations" element={<DivisionHome division="operations" />} />

        {/* Biographies */}
        <Route path="/liam" element={<LiamStory />} />
        <Route path="/operations/liam" element={<OperationsLiam />} />

        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
