import { SITE } from "../../data/site.js";
import { Brackets } from "../ui.jsx";
import { Reveal } from "../Reveal.jsx";
import { BlockHead } from "./BlockHead.jsx";

/** Real member quotes only. Renders nothing while `SITE.testimonials` is empty. */
export function Stories() {
  if (!SITE.testimonials.length) return null;

  return (
    <section className="dark" id="stories" aria-labelledby="stories-title">
      <div className="section-body block">
        <BlockHead
          id="stories-title"
          eyebrow="Member stories"
          first="In their"
          last="words"
          intro="What members say about training at D-Fitness."
          mutedIntro
        />
        <ul className="stories-grid">
          {SITE.testimonials.map((story, i) => (
            <Reveal as="li" className="story bracketed" delay={i * 90} key={i}>
              <Brackets />
              <figure>
                <blockquote>“{story.quote}”</blockquote>
                <figcaption>{story.name}</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
