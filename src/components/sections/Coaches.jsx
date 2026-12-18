import { SITE } from "../../data/site.js";
import { ChequerSeam } from "../ChequerSeam.jsx";
import { SafeImg } from "../Plate.jsx";
import { Reveal } from "../Reveal.jsx";
import { Placeholder } from "../ui.jsx";
import { BlockHead } from "./BlockHead.jsx";

export function Coaches() {
  const hasProfiles = SITE.coaches.some((coach) => coach.name);

  return (
    <section className="light" id="coaches" aria-labelledby="coaches-title">
      <ChequerSeam carry="--bg-dark" />
      <div className="section-body block">
        <BlockHead
          id="coaches-title"
          eyebrow="03 / Coaches"
          first="Meet the"
          last="coaches"
          intro={hasProfiles ? "The people on the floor with you." : "Coach profiles are coming soon. Ask at the gym to meet the team."}
        />
        <ul className="coach-grid">
          {SITE.coaches.map((coach, i) => (
            <Reveal as="li" className="coach" delay={i * 90} key={i}>
              {coach.image ? (
                <div className="coach-photo has-img">
                  <SafeImg src={coach.image} alt={coach.alt} loading="lazy" />
                </div>
              ) : (
                <div className="coach-photo" aria-hidden="true">
                  <svg viewBox="0 0 48 48">
                    <circle cx="24" cy="17" r="9" />
                    <path d="M7 46c0-10 7.6-17 17-17s17 7 17 17" />
                  </svg>
                </div>
              )}
              <h3>{coach.name ?? <Placeholder>Coach name</Placeholder>}</h3>
              <p>{coach.role ?? <Placeholder>Role or speciality</Placeholder>}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
