import { CardAction } from "../components/SectionCarousel";
import { sectionHref, type DivisionKey } from "../divisions";
import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/manrope";

export default function Hero({ division }: { division: DivisionKey }) {
  const people = division === "people";
  const services = { label: "Explore services", href: sectionHref(division, "services") };
  const contact = { label: people ? "Contact us" : "Request a consultation", href: sectionHref(division, "contact") };
  return (
    <section id="home" className={"cover cover--" + division}>
      <div>
        <h1>Building Better {people ? "Lives" : "Businesses"} in Construction</h1>
        <p>{people
          ? "Helping individuals and teams navigate decisions, responsibilities and pressure with confidence."
          : "Helping construction businesses manage workloads, improve operations and enhance performance."}</p>
        <div className="cover-actions">
          <CardAction action={contact} />
          <CardAction action={services} secondary direction="down" />
        </div>
      </div>
    </section>
  );
}
