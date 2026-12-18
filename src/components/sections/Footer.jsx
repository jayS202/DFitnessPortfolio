import { useEffect, useRef } from "react";
import { SITE } from "../../data/site.js";
import { clamp01, reduceMotion } from "../../motion/env.js";
import { onFrame } from "../../motion/scroll.js";
import { ContourCanvas } from "../ContourCanvas.jsx";
import { SafeImg } from "../Plate.jsx";
import { HeadingLines, Reveal, SplitText } from "../Reveal.jsx";
import { ChamferButton, SocialLinks, Wordmark } from "../ui.jsx";

const YEAR = new Date().getFullYear();

export function Footer() {
  const footerRef = useRef(null);
  const figureRef = useRef(null);

  // The figure rides back into place as the page is scrolled to its very end.
  useEffect(() => {
    if (reduceMotion) return;
    return onFrame(() => {
      const rect = footerRef.current.getBoundingClientRect();
      const p = clamp01((window.innerHeight - rect.top) / Math.max(1, rect.height));
      figureRef.current.style.transform = `translateY(${(1 - p) * 60}px)`;
    });
  }, []);

  return (
    <footer className="site-footer" aria-labelledby="footer-title" ref={footerRef}>
      <div className="footer-panel">
        <ContourCanvas token="--contour-dark" />
      </div>
      <div className="footer-figure" aria-hidden="true" ref={figureRef}>
        <SafeImg src={SITE.images.footer.src} width={1000} height={1250} loading="lazy" alt="" />
      </div>
      <div className="footer-body">
        <div className="footer-top">
          <Reveal as={Wordmark} kind="fade" delay={120} />
          <HeadingLines id="footer-title" first="Keep showing" last="up" />
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <ul>
            {SITE.nav.map((item, i) => (
              <li key={item.href + item.label}>
                <a href={item.href}>
                  <SplitText kind="letters" delay={260 + i * 80} stagger={22} config="row">
                    {item.label}
                  </SplitText>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer-foot">
          <Reveal delay={640}>
            <p className="copy">
              © {YEAR} D-Fitness, {SITE.city}, Karnataka. All rights reserved.
            </p>
            <p className="credit muted">{SITE.images.credit}</p>
          </Reveal>
          <Reveal as={ChamferButton} variant="ghost" href="#join" delay={720}>
            Join now
          </Reveal>
          <Reveal className="socials" delay={800}>
            <SocialLinks socials={SITE.socials} />
          </Reveal>
        </div>
      </div>
    </footer>
  );
}
