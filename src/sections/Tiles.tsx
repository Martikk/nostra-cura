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
  return (
    <section className="tile-section" id={kind} aria-labelledby={kind + "-title"}>
      <h2 id={kind + "-title"}>{kind === "about" ? "About Us" : "Our Services"}</h2>
      {kind === "about" && <p className="philosophy">{stream.slogan}</p>}
      <div className="tile-grid">
        {stream[kind].map(item => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p className="tile-lead">{item.lead}</p>
            <div className="tile-body">
              {item.text?.split("\n\n").map(text => <p key={text}>{text}</p>)}
              {item.action && <CardAction action={item.action} />}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
