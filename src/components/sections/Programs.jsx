import { SITE } from "../../data/site.js";
import { ChequerSeam } from "../ChequerSeam.jsx";
import { Plate } from "../Plate.jsx";
import { Reveal } from "../Reveal.jsx";
import { Arrow, Placeholder } from "../ui.jsx";
import { BlockHead } from "./BlockHead.jsx";

export function Programs() {
  return (
    <section className="light" id="programs" aria-labelledby="programs-title">
      <ChequerSeam carry="--bg-dark" />
      <div className="section-body block">
        <BlockHead
          id="programs-title"
          eyebrow="01 / Programs"
          first="Find your"
          last="training"
          intro="Pick the way you want to train, then ask us which option suits your goals."
        />
        <ul className="programs-grid">
          {SITE.programs.map((program, i) => (
            <Reveal as="li" className="card" delay={i * 90} key={program.title}>
              <Plate src={program.image} alt={program.alt} width={900} height={660} imgProps={{ loading: "lazy" }} />
              <span className="card-index">{String(i + 1).padStart(2, "0")}</span>
              <h3>{program.title}</h3>
              <p>{program.copy}</p>
              <div className="card-foot">
                {program.confirmed ? <span /> : <Placeholder badge>Availability to confirm</Placeholder>}
                <a className="link-arrow" href="#join">
                  Ask <Arrow />
                  <span className="sr-only">about {program.title.toLowerCase()}</span>
                </a>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
