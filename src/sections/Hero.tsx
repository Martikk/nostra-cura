import { CardAction } from "../components/SectionCarousel";
import React, { useRef } from "react";
import { sectionHref } from "../divisions";
import type { DivisionKey } from "../divisions";
import "./Hero.css";

const copy: Record<DivisionKey, { lines: [string, string, string]; tagline: string }> = {
  people: { lines: ["BUILDING BETTER", "LIVES IN", "CONSTRUCTION"], tagline: "Slow Down. See Clearly. Live Better." },
  operations: { lines: ["BUILDING BETTER", "BUSINESSES IN", "CONSTRUCTION"], tagline: "Slow Down. See Clearly. Operate Better." },
};

/** A structural frame elevation, drawn in once as the Operations page opens. */
function FrameDrawing() {
  const d = [
    "M20 420H540",
    "M100 420V80", "M220 420V80", "M340 420V80", "M460 420V80",
    "M100 335H460", "M100 250H460", "M100 165H460", "M100 80H460",
    "M100 420L220 335", "M220 420L100 335", "M340 250L460 165", "M460 250L340 165",
    "M100 46H460", "M100 38V54", "M220 40V52", "M340 40V52", "M460 38V54",
    "M502 80V420", "M494 80H510", "M494 420H510",
  ];
  return (
    <div className="hero__drawing" aria-hidden="true">
      <svg viewBox="0 0 560 440" fill="none">
        {d.map((path, i) => <path d={path} pathLength={1} style={{ "--i": i } as React.CSSProperties} key={path} />)}
        {[100, 220, 340, 460].map((x, i) => (
          <g className="hero__grid-mark" style={{ "--i": i } as React.CSSProperties} key={x}>
            <circle cx={x} cy="16" r="11" />
            <text x={x} y="20.5" textAnchor="middle">{"ABCD"[i]}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function Hero({ division = "people" }: { division?: DivisionKey }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { lines, tagline } = copy[division];
  const operations = division === "operations";

  const onMove = (e: React.MouseEvent) => {
    const el = sectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;   // 0..1
    const y = (e.clientY - r.top) / r.height;   // 0..1
    el.style.setProperty("--mx", String((x - 0.5) * 2)); // -1..1
    el.style.setProperty("--my", String((y - 0.5) * 2)); // -1..1
  };

  return (
    <section id="home" className={"hero hero--" + division} ref={sectionRef} onMouseMove={onMove}>
      <div className="hero__rays" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />
      {operations && <FrameDrawing />}
      <div className="hero__inner">
        {operations ? (
          <h1 className="hero__title">
            {lines.map((line, i) => <span className="hero__line" style={{ "--i": i } as React.CSSProperties} key={line}>{line} </span>)}
          </h1>
        ) : (
          <h1 className="hero__title">
            {lines[0]}<br />{lines[1]}<br />{lines[2]}
          </h1>
        )}
        <div className="hero__actions">
          {operations ? (
            <>
              <CardAction action={{ label: "Book a Consultation", href: sectionHref(division, "contact") }} />
              <CardAction action={{ label: "Explore Services", href: sectionHref(division, "services") }} />
            </>
          ) : (
            <>
              <CardAction action={{ label: "Explore Services", href: sectionHref(division, "services") }} />
              <CardAction action={{ label: "Contact Us", href: sectionHref(division, "contact") }} />
            </>
          )}
        </div>
      </div>
      <div className="hero__tagline" aria-label={tagline}>
        <span className="hero__tagline-line" />
        <span>{tagline}</span>
        <span className="hero__tagline-line" />
      </div>
    </section>
  );
}
