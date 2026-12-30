import Seo from "./components/Seo";
import { CardAction } from "./components/SectionCarousel";
import Tiles from "./sections/Tiles";
import { Navigate, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Hero from "./sections/Hero";
import Team from "./sections/Team";
import Contact from "./sections/Contact";
import Footer from "./components/layout/Footer";
import LiamStory from "./pages/LiamStory";
import Workbooks from "./pages/Workbooks";
import Entrance from "./pages/Entrance";
import { useHashScroll } from "./hooks/useHashScroll";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";
import { sectionHref, type DivisionKey } from "./divisions";

/** One scrolling page per division, built from the shared sections. */
function DivisionHome({ division }: { division: DivisionKey }) {
  const people = division === "people";
  return (
    <>
      <main id="main-content" className={"division-home division-home--" + division}>
        <Hero division={division} />
        <Tiles division={division} kind="about" />
        <Tiles division={division} kind="services" />
        <Team division={division} />
        <section className="work" id={people ? "stories" : "work"}>
          <h2>{people ? "Your Stories" : "Our Work"}</h2>
          <p>{people
            ? "We share the experiences of individuals and teams we work with, with their permission. Contact us to learn more about how we can support you."
            : "We share examples of our work with businesses, with their permission. Contact us to discuss how we can support your business."}</p>
          <CardAction action={{ label: "Contact Us", href: sectionHref(division, "contact") }} />
        </section>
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
        <Route path="/people" element={<DivisionHome key={pathname} division="people" />} />
        <Route path="/operations" element={<DivisionHome key={pathname} division="operations" />} />

        {/* Biographies */}
        <Route path="/liam" element={<LiamStory />} />
        <Route path="/operations/liam" element={<Navigate replace to="/liam/?from=operations" />} />

        <Route path="/workbooks" element={<Workbooks />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
