import { SITE } from "../../data/site.js";
import { ChequerSeam } from "../ChequerSeam.jsx";
import { Plate } from "../Plate.jsx";
import { Reveal } from "../Reveal.jsx";
import { BlockHead } from "./BlockHead.jsx";

export function Approach() {
  return (
    <section className="dark" id="approach" aria-labelledby="approach-title">
      <ChequerSeam carry="--bg-light" />
      <div className="section-body block">
        <BlockHead
          id="approach-title"
          eyebrow="02 / Approach"
          first="Why train"
          last="here"
          intro="No shortcuts. Turn up, train with purpose, and build on it week after week."
          mutedIntro
        />
        <div className="approach-grid">
          <Reveal className="approach-media" kind="rise-lg">
            <Plate
              src={SITE.images.approach.src}
              alt={SITE.images.approach.alt}
              width={1000}
              height={1250}
              outline
              imgProps={{ loading: "lazy" }}
            />
          </Reveal>
          <ol className="principles">
            {SITE.principles.map((principle, i) => (
              <Reveal as="li" kind="rule" className="principle" delay={i * 110} key={principle.title}>
                <span className="principle-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{principle.title}</h3>
                <p>{principle.copy}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
