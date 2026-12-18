import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { divisions } from "../divisions";
import { operationsImages } from "../content/operations";
import "./Entrance.css";

const peopleImage = (width: number) =>
  `https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_${width}/v1766885184/liam/hero_2_m5kicm.png`;

function Arrow() {
  return (
    <svg className="entrance__arrow" viewBox="0 0 48 24" width="48" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12h43M35 3l10 9-10 9" />
    </svg>
  );
}

/** The entrance: one firm, two equally weighted ways in. */
export default function Entrance() {
  const navigate = useNavigate();
  const { hash, search } = useLocation();

  // A legacy People anchor reached without a page load (index.html handles fresh loads).
  useEffect(() => {
    if (/^#(home|about|services|team|stories|contact)$/.test(hash)) navigate(`/people/${search}${hash}`, { replace: true });
  }, [hash, search, navigate]);

  return (
    <main id="main-content" className="entrance">
      <header className="entrance__header">
        <h1 className="entrance__brand">
          <img src="/images/nccg-logo-header-440.webp" alt="NCCG — Nostra Cura Consulting Group" width={440} height={147} />
        </h1>
      </header>

      <nav className="entrance__choices" aria-label="Choose a service">
        <Link className="entrance__panel" to={divisions.people.base} >
          <img
            className="entrance__image entrance__image--people"
            src={peopleImage(1200)}
            srcSet={`${peopleImage(700)} 700w, ${peopleImage(1200)} 1200w, ${peopleImage(1600)} 1600w`}
            sizes="(max-width: 720px) 100vw, 50vw"
            alt="" width={1200} height={800} fetchPriority="high" decoding="async"
          />
          <span className="entrance__label">People <br />Consulting</span>
          <Arrow />
        </Link>

        <Link className="entrance__panel" to={divisions.operations.base} >
          <img
            className="entrance__image entrance__image--operations"
            src={operationsImages.landing}
            alt="" width={1122} height={1402} fetchPriority="high" decoding="async"
          />
          <span className="entrance__label">Operations <br />Consulting</span>
          <Arrow />
        </Link>
      </nav>
    </main>
  );
}
