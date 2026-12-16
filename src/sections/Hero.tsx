import { CardAction } from "../components/SectionCarousel";
import React, { useRef } from "react";
import { sectionHref } from "../divisions";
import type { DivisionKey } from "../divisions";
import "./Hero.css";

const copy: Record<DivisionKey, { lines: [string, string, string]; tagline: string }> = {
  people: { lines: ["BUILDING BETTER", "LIVES IN", "CONSTRUCTION"], tagline: "Slow Down. See Clearly. Live Better." },
  operations: { lines: ["BUILDING BETTER", "BUSINESSES IN", "CONSTRUCTION"], tagline: "Slow Down. See Clearly. Operate Better." },
};

export default function Hero({ division = "people" }: { division?: DivisionKey }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { lines, tagline } = copy[division];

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
      <div className="hero__inner">
        <h1 className="hero__title">
          {lines[0]}<br />{lines[1]}<br />{lines[2]}
        </h1>
        <div className="hero__actions">
          <CardAction action={{ label: "Explore Services", href: sectionHref(division, "services") }} />
          <CardAction action={{ label: "Contact Us", href: sectionHref(division, "contact") }} />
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
