import { ChamferButton } from "../ui.jsx";
import { HeadingLines, Reveal, SplitText } from "../Reveal.jsx";

export function Membership() {
  return (
    <section className="lime membership" id="membership" aria-labelledby="membership-title">
      <div className="section-body">
        <div>
          <Reveal as="p" kind="fade" className="eyebrow">
            04 / Membership
          </Reveal>
          <HeadingLines
            id="membership-title"
            first="Ask about"
            last="membership"
            dotStyle={{ color: "var(--fg-on-light)" }}
          />
        </div>
        <div className="membership-side">
          {/* To publish prices, add the real plans and terms here. */}
          <SplitText as="p" delay={260} stagger={30} config="copy">
            Plans and pricing are shared directly. Get in touch or visit the gym to hear about the current options.
          </SplitText>
          <Reveal className="membership-actions" delay={480}>
            <ChamferButton variant="dark" href="#join">Ask about membership</ChamferButton>
          </Reveal>
        </div>
      </div>
      <div className="membership-stripe" aria-hidden="true" />
    </section>
  );
}
