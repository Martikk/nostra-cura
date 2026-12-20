import { useState, type KeyboardEvent } from "react";
import { CardAction } from "../components/SectionCarousel";
import { peopleAbout } from "../content/peopleAbout";
import { peopleServices } from "../content/peopleServices";
import { operationsAbout, operationsServices } from "../content/operations";
import type { DivisionKey } from "../divisions";

const content = {
  people: { about: peopleAbout, services: peopleServices, slogan: "Slow Down. See Clearly. Live Better." },
  operations: { about: operationsAbout, services: operationsServices, slogan: "Slow Down. See Clearly. Perform Better." },
};

export default function Tiles({ division, kind }: { division: DivisionKey; kind: "about" | "services" }) {
  const stream = content[division];
  const items = stream[kind];
  const labels = division === "operations" && kind === "services" ? ["Projects", "Estimating", "Operations"] : null;
  const [active, setActive] = useState(0);
  function move(event: KeyboardEvent<HTMLButtonElement>) {
    const last = items.length - 1;
    const targets: Record<string, number> = {
      ArrowDown: (active + 1) % items.length,
      ArrowUp: (active + last) % items.length,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    document.getElementById(kind + "-tab-" + next)?.focus();
  }

  return (
    <section className="tile-section" id={kind} aria-labelledby={kind + "-title"}>
      <h2 id={kind + "-title"}>{kind === "about" ? "About Us" : "Our Services"}</h2>
      {kind === "about" && <p className="philosophy">{stream.slogan}</p>}
      <div className="selection">
        <div role="tablist" aria-orientation="vertical" aria-labelledby={kind + "-title"}>
          {items.map((item, i) => (
            <button key={item.title} type="button" role="tab"
              id={kind + "-tab-" + i} aria-controls={kind + "-panel-" + i}
              aria-selected={i === active} tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)} onKeyDown={move}>
              {labels?.[i] ?? item.title}
            </button>
          ))}
        </div>
        {items.map((item, i) => (
          <article key={item.title} id={kind + "-panel-" + i} role="tabpanel"
            aria-labelledby={kind + "-tab-" + i} aria-hidden={i !== active} inert={i !== active} tabIndex={i === active ? 0 : -1}>
            <h3>{item.title}</h3>
            <p className="tile-lead">{item.lead}</p>
            {item.text?.split("\n\n").map(text => <p key={text}>{text}</p>)}
            {item.action && <CardAction action={item.action} />}
          </article>
        ))}
      </div>
    </section>
  );
}
