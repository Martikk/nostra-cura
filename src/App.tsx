import Seo from "./components/Seo";
import { operationsWork } from "./content/operations";
import Tiles from "./sections/Tiles";
import { Navigate, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Hero from "./sections/Hero";
import Team from "./sections/Team";
import YourStories from "./sections/YourStories";
import Contact from "./sections/Contact";
import Footer from "./components/layout/Footer";
import LiamStory from "./pages/LiamStory";
import Entrance from "./pages/Entrance";
import { useHashScroll } from "./hooks/useHashScroll";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";
import type { DivisionKey } from "./divisions";

/** One scrolling page per division, built from the shared sections. */
function DivisionHome({ division }: { division: DivisionKey }) {
  return (
    <>
      <main id="main-content">
        <Hero division={division} />
        <Tiles division={division} kind="about" />
        <Tiles division={division} kind="services" />
        <Team division={division} />
        {division === "people" ? <YourStories /> : (
          <section className="work" id="work">
            <h2>Our Work</h2>
            <p>{operationsWork}</p>
            <a className="nc-action" href="#contact">Contact Us</a>
          </section>
        )}
        <Contact division={division} />
      </main>
      <Footer social={false} />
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

        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
