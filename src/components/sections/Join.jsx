import { useEffect, useRef } from "react";
import { SITE } from "../../data/site.js";
import { clamp01, reduceMotion } from "../../motion/env.js";
import { onFrame } from "../../motion/scroll.js";
import { ChequerSeam } from "../ChequerSeam.jsx";
import { Reveal } from "../Reveal.jsx";
import { Brackets, ChamferButton, Placeholder } from "../ui.jsx";
import { BlockHead } from "./BlockHead.jsx";

/** One contact row: the real value (as a link where it can be one) or a placeholder. */
function ContactValue({ type, value }) {
  if (!value) {
    const labels = { street: "street address", hours: "opening hours", phone: "phone number", whatsapp: "WhatsApp number", email: "email address" };
    return <Placeholder>{labels[type]}</Placeholder>;
  }
  if (type === "phone") return <a href={`tel:${value.replace(/[^\d+]/g, "")}`}>{value}</a>;
  if (type === "whatsapp") {
    return (
      <a href={`https://wa.me/${value.replace(/\D/g, "")}`} target="_blank" rel="noopener">
        Message on WhatsApp<span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  if (type === "email") return <a href={`mailto:${value}`}>{value}</a>;
  return <span>{value}</span>;
}

/** The thread down the steps fills with scroll; its marker turns five times on the way. */
const useRail = (railRef) => {
  useEffect(() => {
    const rail = railRef.current;
    const progress = rail.querySelector(".rail-progress");
    const mark = rail.querySelector(".rail-mark");
    return onFrame(() => {
      const rect = rail.getBoundingClientRect();
      const p = clamp01((window.innerHeight * 0.6 - rect.top) / Math.max(1, rect.height));
      const run = p * rect.height;
      progress.style.height = `${run}px`;
      mark.style.transform = `translateY(${run}px) rotate(${reduceMotion ? 45 : p * 1800}deg)`;
    });
  }, [railRef]);
};

export function Join() {
  const railRef = useRef(null);
  useRail(railRef);
  const { contact } = SITE;

  return (
    <section className="dark" id="join" aria-labelledby="join-title">
      <ChequerSeam carry="--accent" accent="--bg-light" />
      <div className="section-body block">
        <BlockHead
          id="join-title"
          eyebrow="05 / Join"
          first="Start"
          last="today"
          intro="Four steps from first message to first session."
          mutedIntro
        />
        <div className="join-grid">
          <div className="steps">
            <div className="rail" aria-hidden="true" ref={railRef}>
              <span className="rail-track" />
              <span className="rail-progress" />
              <span className="rail-mark" />
            </div>
            <ol>
              {SITE.steps.map((step, i) => (
                <Reveal as="li" className="step" key={step.title}>
                  <span className="step-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </Reveal>
              ))}
            </ol>
          </div>

          <Reveal as="aside" kind="rise-lg" delay={200} className="contact-panel bracketed" aria-label="Contact details">
            <Brackets />
            <p className="panel-eyebrow">Contact D-Fitness</p>
            <dl className="contact-list">
              <div>
                <dt>Address</dt>
                <dd>
                  <ContactValue type="street" value={contact.street} />
                  <span>{SITE.city}, {SITE.region}</span>
                </dd>
              </div>
              {["hours", "phone", "whatsapp", "email"].map((type) => (
                <div key={type}>
                  <dt>{type === "whatsapp" ? "WhatsApp" : type[0].toUpperCase() + type.slice(1)}</dt>
                  <dd>
                    <ContactValue type={type} value={contact[type]} />
                  </dd>
                </div>
              ))}
            </dl>
            <ChamferButton variant="solid" href={contact.mapUrl} external>
              {contact.mapIsSearch ? "Search on Google Maps" : "Open in Google Maps"}
            </ChamferButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
