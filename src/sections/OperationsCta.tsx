import { Link } from "react-router-dom";
import { scrollToSection } from "../hooks/useHashScroll";
import "./OperationsCta.css";

const routes = [
  { title: "Book a consultation", text: "A first conversation about your business and where the pressure is.", topic: "consultation" },
  { title: "Request a proposal", text: "Send drawings, dates or a scope and we will outline how we can support it.", topic: "proposal" },
];

function Arrow() {
  return <svg className="opscta__arrow" viewBox="0 0 48 24" width="40" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M2 12h43M35 3l10 9-10 9" /></svg>;
}

/** Operations call to action: how a company starts working with NCCG. */
export default function OperationsCta() {
  const go = (topic: string) => () => {
    window.dispatchEvent(new CustomEvent("nccg:topic", { detail: topic }));
    scrollToSection("contact");
  };
  return (
    <section className="opscta" aria-labelledby="opscta-heading">
      <div className="opscta__inner">
        <div className="opscta__lead">
          <h2 id="opscta-heading">Bring us the job, the tender or the bottleneck.</h2>
          <span className="opscta__rule" aria-hidden="true" />
          <p>Tell us what your team is carrying. We will come back with what we can take on and how we would work alongside your people.</p>
        </div>
        <ul className="opscta__routes">
          {routes.map(route => (
            <li key={route.topic}>
              <Link className="opscta__route" to="/operations/#contact" onClick={go(route.topic)}>
                <span><strong>{route.title}</strong><span>{route.text}</span></span>
                <Arrow />
              </Link>
            </li>
          ))}
          <li>
            <a className="opscta__route" href="mailto:info@nccg.ca">
              <span><strong>Email the team</strong><span>info@nccg.ca</span></span>
              <Arrow />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
