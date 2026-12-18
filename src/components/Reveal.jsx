import { useRef } from "react";
import { useReveal } from "../motion/reveal.js";

/** A block that fades or rises in. kind: fade · rise · rise-lg · rule */
export function Reveal({ as: Tag = "div", kind = "rise", delay = 0, config, className, children, ...rest }) {
  const ref = useRef(null);
  useReveal(ref, { kind, delay, config });
  return (
    <Tag ref={ref} className={className} data-reveal={kind} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * Text split into words or letters, each rising in on its own spring.
 * Screen readers get the plain string; the animated spans are hidden from them.
 */
export function SplitText({ as: Tag = "span", kind = "words", delay = 0, stagger, config, className, children }) {
  const ref = useRef(null);
  useReveal(ref, { kind, delay, stagger, config });
  const text = String(children).trim().replace(/\s+/g, " ");
  const units = kind === "words" ? text.split(" ") : [...text];

  return (
    <Tag ref={ref} className={className} data-reveal={kind}>
      <span className="sr-only">{text}</span>
      <span className={`split${kind === "letters" ? " split--letters" : ""}`} aria-hidden="true">
        {units.map((unit, i) => (
          <span className="u" key={i}>
            {unit === " " ? "\u00a0" : unit}
          </span>
        ))}
      </span>
    </Tag>
  );
}

/**
 * The two-line display headline: first line, then last line with its full stop.
 * `delays` = [first line, last line, full stop] in ms.
 */
export function HeadingLines({ as: Tag = "h2", id, className = "display", first, last, delays = [0, 130, 240], stagger, dotStyle }) {
  return (
    <Tag id={id} className={className}>
      <SplitText className="line" delay={delays[0]} stagger={stagger}>
        {first}
      </SplitText>
      <span className="line">
        <SplitText delay={delays[1]} stagger={stagger}>
          {last}
        </SplitText>
        <Reveal as="span" kind="fade" className="dot" delay={delays[2]} style={dotStyle}>
          .
        </Reveal>
      </span>
    </Tag>
  );
}
