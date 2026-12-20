import { useState } from "react";
import { CardAction } from "../components/SectionCarousel";
import { divisions, sectionHref, type DivisionKey } from "../divisions";

const members = [{
  name: "Liam Dillon",
  role: "Founder & Consultant",
  image: "https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_440/liam/68ee59cb1509a05d8708757d_main_Liam_ewlmpq.jpg",
  label: "Read Liam’s story",
  href: (division: DivisionKey) => divisions[division].profile,
}];

const recruitment = {
  people: "We’re always looking for dedicated people to grow with us. If you’re passionate about helping people and want to build a better future, let’s connect.",
  operations: "We’re always looking for dedicated people to grow with us. If you have experience in estimating, project management or construction operations and want to help businesses run better, let’s connect.",
};

export default function Team({ division }: { division: DivisionKey }) {
  const [joining, setJoining] = useState(false);
  const [index, setIndex] = useState(0);
  const member = members[index];
  const move = (step: number) => setIndex(i => (i + step + members.length) % members.length);

  return (
    <section id="team" className="nc-section" aria-labelledby="team-title">
      <h2 id="team-title" className="nc-section__title">Our Team</h2>
      <div className="team-stage" id="team-stage" aria-live="polite" aria-atomic="true">
        <div className="team-member" aria-hidden={joining} inert={joining}>
          <img src={member.image} alt={member.name} width="260" height="260" loading="lazy" />
          <div>
            <h3>{member.name}</h3>
            <p>{member.role}</p>
            <CardAction action={{ label: member.label, href: member.href(division) }} />
          </div>
        </div>
        <div className="team-invite" aria-hidden={!joining} inert={!joining}>
          <h3>Join our team</h3>
          <p>{recruitment[division]}</p>
          <CardAction action={{ label: "Contact us", href: sectionHref(division, "contact") }} />
        </div>
      </div>
      {members.length > 1 && !joining && (
        <div className="team-paging">
          <button aria-label="Previous team member" onClick={() => move(-1)}>←</button>
          <button aria-label="Next team member" onClick={() => move(1)}>→</button>
        </div>
      )}
      <button className="team-toggle" aria-controls="team-stage" onClick={() => setJoining(!joining)}>
        {joining ? "← Back to our team" : "Join our team →"}
      </button>
    </section>
  );
}
