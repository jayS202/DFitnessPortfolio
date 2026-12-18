import { useEffect, useRef } from "react";
import { SITE } from "../../data/site.js";
import { finePointer, reduceMotion } from "../../motion/env.js";
import { subscribe } from "../../motion/ticker.js";
import { ContourCanvas } from "../ContourCanvas.jsx";
import { Plate } from "../Plate.jsx";
import { HeadingLines, Reveal, SplitText } from "../Reveal.jsx";
import { Arrow, Brackets, ChamferButton, ExternalLabel, Placeholder, SocialLinks } from "../ui.jsx";

/** The photo plate leans gently toward the cursor (fine pointers only). */
const usePointerLean = (ref) => {
  useEffect(() => {
    if (!finePointer || reduceMotion) return;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    const onMove = (e) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    const stop = subscribe(() => {
      if (window.scrollY > window.innerHeight * 1.15) return;
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      ref.current.style.transform = `translate3d(${current.x * -10}px, ${current.y * -8}px, 0)`;
    });
    return () => {
      window.removeEventListener("pointermove", onMove);
      stop();
    };
  }, [ref]);
};

export function Hero({ heroImgRef }) {
  const plateRef = useRef(null);
  usePointerLean(plateRef);
  const { contact, images } = SITE;

  return (
    <section className="hero dark" data-hero aria-labelledby="hero-title">
      <ContourCanvas token="--contour-dark" />
      <div className="hero-ghost" aria-hidden="true">D-Fitness</div>

      <div className="section-body">
        <div className="hero-copy">
          <Reveal as="p" kind="fade" className="eyebrow">
            Gym · {SITE.city}, Karnataka
          </Reveal>
          <HeadingLines as="h1" id="hero-title" first="Train with" last="intent" delays={[180, 290, 520]} />
          <SplitText as="p" className="hero-lead" delay={600} stagger={22} config="copy">
            D-Fitness is a gym in Hassan for people who want to train with purpose. Come in, see the floor, and find
            the way of training that fits you.
          </SplitText>
          <Reveal className="hero-actions" delay={900}>
            <ChamferButton variant="solid" href="#join">Join now</ChamferButton>
            <a className="link-arrow" href="#programs">
              Explore programs <Arrow />
            </a>
          </Reveal>
        </div>

        <Reveal className="hero-media" kind="rise-lg" delay={420}>
          <Plate
            ref={plateRef}
            src={images.hero.src}
            alt={images.hero.alt}
            width={1200}
            height={1500}
            outline
            imgRef={heroImgRef}
            imgProps={{ fetchPriority: "high" }}
          />
          <Reveal className="hero-panel bracketed" delay={1100}>
            <Brackets />
            <p className="panel-eyebrow">Find us</p>
            <dl className="panel-list">
              <dt>{SITE.city}</dt>
              <dd>{SITE.region}</dd>
              <dd>{contact.hours ?? <Placeholder>opening hours</Placeholder>}</dd>
            </dl>
            <a
              className="link-arrow"
              style={{ marginTop: "1rem", color: "var(--accent)", fontSize: ".8125rem" }}
              href={contact.mapUrl}
              target="_blank"
              rel="noopener"
            >
              {contact.mapIsSearch ? "Search on Maps" : "Open in Maps"} <Arrow />
              <ExternalLabel />
            </a>
          </Reveal>
        </Reveal>
      </div>

      <Reveal className="hero-foot" delay={1500}>
        <a className="scroll-cue" href="#programs">
          <i aria-hidden="true" />
          Scroll to explore
        </a>
        <span className="meta">Est. Hassan · KA · IN</span>
        <div className="socials">
          <SocialLinks socials={SITE.socials.slice(0, 1)} />
        </div>
      </Reveal>
    </section>
  );
}
