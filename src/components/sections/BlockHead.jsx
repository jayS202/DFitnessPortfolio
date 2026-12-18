import { HeadingLines, Reveal, SplitText } from "../Reveal.jsx";

/** Eyebrow + two-line headline on the left, a short uppercase intro on the right. */
export function BlockHead({ id, eyebrow, first, last, intro, mutedIntro = false }) {
  return (
    <div className="block-head">
      <div>
        <Reveal as="p" kind="fade" className="eyebrow">
          {eyebrow}
        </Reveal>
        <HeadingLines id={id} first={first} last={last} />
      </div>
      <SplitText as="p" className={`intro${mutedIntro ? " muted" : ""}`} delay={260} stagger={30} config="copy">
        {intro}
      </SplitText>
    </div>
  );
}
