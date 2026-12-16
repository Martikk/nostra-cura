import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import { Link } from "react-router-dom";
import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/manrope";
import { scrollToSection } from "../hooks/useHashScroll";
import { setIntent } from "../lib/intent";
import type { Intent, Service } from "../lib/intent";
import { operationsImages } from "../content/operations";
import "./Operations.css";

/** A link to the contact form that carries what the visitor asked for. */
function ContactLink({ intent, className, children }: { intent: Intent; className: string; children: React.ReactNode }) {
  return (
    <Link className={className} to="/operations/#contact" onClick={() => { setIntent(intent); scrollToSection("contact"); }}>
      {children}
    </Link>
  );
}

function Arrow() {
  return <svg className="o-arrow" viewBox="0 0 32 16" width="28" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M1 8h29M23 1.5 30 8l-7 6.5" /></svg>;
}

export function OpsHero() {
  return (
    <section id="home" className="o-hero">
      <picture>
        <source media="(max-width: 700px)" srcSet={operationsImages.heroMobile} />
        <img className="o-hero__photo" src={operationsImages.hero} alt="" width={1672} height={941} fetchPriority="high" decoding="async" />
      </picture>
      {/* One line, drawn once, along the steel column in the photograph. */}
      <svg className="o-hero__trace" viewBox="0 0 1672 941" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <path d="M975 181 1226 649H1408L1513 406" pathLength={1} />
      </svg>
      <div className="o-hero__inner">
        <h1>Building better businesses in construction.</h1>
        <p>We help construction companies manage projects, prepare competitive estimates and improve day-to-day operations.</p>
        <div className="o-hero__actions">
          <ContactLink className="o-btn" intent={{ topic: "consultation" }}>Request a consultation</ContactLink>
          <Link className="o-textlink" to="/operations/#services" onClick={() => scrollToSection("services")}>
            Explore services
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M8 2v11M3 8.5 8 13l5-4.5" /></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

const services: { key: Service; short: string; title: string; accent: string; text: string; tasks: string[] }[] = [
  {
    key: "project-management", short: "Project Management", title: "Project Management Support",
    accent: "Keep your projects on track.",
    text: "We support your project managers with coordination, cost tracking and closeout, for a single phase or for the length of the job.",
    tasks: ["Project coordination", "Cost tracking", "Project closeout"],
  },
  {
    key: "estimating", short: "Estimating", title: "Estimating Support",
    accent: "Prepare competitive bids with confidence.",
    text: "When bids stack up, we help with quantity takeoffs, scope checks and tender preparation, so your numbers are complete before they go out.",
    tasks: ["Quantity takeoffs", "Scope reviews", "Tender preparation"],
  },
  {
    key: "operations", short: "Operations", title: "Operations Support",
    accent: "Improve how your business runs.",
    text: "We map the handoffs between estimating, the office and the site, agree who owns each one and set up simple routines that keep them working.",
    tasks: ["Handoff mapping", "Clear ownership", "Working routines"],
  },
];

/** All three services stay visible: a list beside one panel on wide screens, an accordion on phones. */
export function OpsServices() {
  const [open, setOpen] = useState<number | null>(0);
  // Keyboard changes are immediate; pointer changes are shown moving.
  const [instant, setInstant] = useState(false);
  const anchor = useRef(0);
  const wide = () => window.matchMedia("(min-width: 861px)").matches;
  useEffect(() => () => cancelAnimationFrame(anchor.current), []);

  /** While sections above it close, keep the heading the visitor tapped where they tapped it. */
  const holdInPlace = (tab: HTMLElement) => {
    cancelAnimationFrame(anchor.current);
    const top = tab.getBoundingClientRect().top;
    const started = performance.now();
    const follow = (now: number) => {
      const drift = tab.getBoundingClientRect().top - top;
      if (Math.abs(drift) >= 1) window.scrollTo({ top: window.scrollY + drift, behavior: "instant" });
      if (now - started < 320) anchor.current = requestAnimationFrame(follow);
    };
    anchor.current = requestAnimationFrame(follow);
  };

  const choose = (i: number) => (e: MouseEvent<HTMLButtonElement>) => {
    setInstant(e.detail === 0);
    if (wide()) { setOpen(i); return; }
    if (open !== null && open < i) holdInPlace(e.currentTarget);
    setOpen(open === i ? null : i);
  };
  const onKey = (i: number) => (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowDown" ? 1 : services.length - 1)) % services.length;
    document.getElementById(`osvc-tab-${next}`)?.focus();
    if (wide()) { setInstant(true); setOpen(next); }
  };
  return (
    <section id="services" className="o-section o-services" aria-labelledby="osvc-heading">
      <div className="o-wrap">
        <h2 id="osvc-heading">Our services</h2>
        <p className="o-lede">Practical support for your construction business.</p>
        <div className="o-svc" data-instant={instant}>
          {services.map((service, i) => (
            <div className="o-svc__item" key={service.key}>
              <h3 className="o-svc__heading">
                <button id={`osvc-tab-${i}`} type="button" className="o-svc__tab" aria-expanded={open === i} aria-controls={`osvc-panel-${i}`}
                  onClick={choose(i)} onKeyDown={onKey(i)}>
                  <span>{service.short}</span>
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m3 6 5 5 5-5" /></svg>
                </button>
              </h3>
              <div id={`osvc-panel-${i}`} className="o-svc__panel" role="region" aria-labelledby={`osvc-tab-${i}`} data-open={open === i}>
                <div className="o-svc__body">
                  <p className="o-svc__title">{service.title}</p>
                  <p className="o-svc__accent">{service.accent}</p>
                  <p>{service.text}</p>
                  <ul>{service.tasks.map(task => <li key={task}>{task}</li>)}</ul>
                  <ContactLink className="o-btn o-btn--navy" intent={{ topic: "proposal", service: service.key }}>Request a proposal<Arrow /></ContactLink>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OpsAbout() {
  return (
    <section id="about" className="o-section o-about" aria-labelledby="oabout-heading">
      <div className="o-wrap o-about__grid">
        <img className="o-about__photo" src={operationsImages.about} alt="" width={1672} height={941} loading="lazy" decoding="async" />
        <div>
          <h2 id="oabout-heading">Clear operations make better construction businesses.</h2>
          <p className="o-lede">Nostra Cura Consulting Group Inc. works alongside owners, estimators and project teams, with your existing people and systems, where the pressure is highest.</p>
          <dl className="o-about__list">
            <div><dt>Our vision</dt><dd>Better construction businesses, built on clear operations.</dd></div>
            <div><dt>Our mission</dt><dd>Helping construction businesses slow down, see clearly and operate better.</dd></div>
            <div><dt>What we do</dt><dd>Project management, estimating and operations support, sized to what a job or a business needs.</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}

const steps = [
  { title: "Understand", text: "We listen to your challenges and review your current approach." },
  { title: "Plan", text: "We define the scope, priorities and support you need." },
  { title: "Deliver", text: "We work alongside your team to put practical solutions into action." },
];

export function OpsApproach() {
  // The line joining the three steps is drawn once, when the steps are first seen.
  const list = useRef<HTMLOListElement>(null);
  const [line, setLine] = useState<"shown" | "waiting" | "drawn">("shown");
  useEffect(() => {
    const el = list.current;
    if (!el || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setLine("waiting");
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setLine("drawn");
      io.disconnect();
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="o-section o-approach" aria-labelledby="oapproach-heading">
      <div className="o-wrap">
        <h2 id="oapproach-heading">Our approach</h2>
        <ol className="o-steps" ref={list} data-line={line}>
          {steps.map((step, i) => (
            <li key={step.title}>
              <span className="o-steps__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="o-approach__tagline">Slow Down. See Clearly. Operate Better.</p>
      </div>
    </section>
  );
}

export function OpsTeam() {
  return (
    <section id="team" className="o-section o-team" aria-labelledby="oteam-heading">
      <div className="o-wrap o-team__grid">
        <img className="o-team__portrait" src="https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_840/liam/68ee59cb1509a05d8708757d_main_Liam_ewlmpq.jpg"
          alt="Liam Dillon" width={420} height={630} loading="lazy" decoding="async" />
        <div>
          <h2 id="oteam-heading">Our team</h2>
          <p className="o-team__name">Liam Dillon</p>
          <p className="o-team__role">Founder &amp; Consultant</p>
          <p className="o-lede">Liam has spent over 15 years in the construction industry, starting in the trades and moving into project management and leadership.</p>
          <ul className="o-team__facts">
            <li><strong>15+ years</strong> in construction</li>
            <li><strong>Red Seal endorsed</strong> Refrigeration Mechanic</li>
            <li><strong>PMP certified</strong> Project Manager</li>
          </ul>
          <Link className="o-textlink o-textlink--navy" to="/operations/liam/">Liam’s Operations profile<Arrow /></Link>
          <p className="o-team__join">Experienced in estimating, project management or construction operations? <ContactLink className="o-inline" intent={{ topic: "question" }}>Talk to us about joining the team</ContactLink>.</p>
        </div>
      </div>
    </section>
  );
}
