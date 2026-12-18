import { useEffect, useRef, useState } from "react";
import { clamp01, reduceMotion } from "../motion/env.js";
import { animate, CONFIG, Spring } from "../motion/spring.js";
import { subscribe } from "../motion/ticker.js";

const CLEAR_MS = 430;
const PAUSE_MS = 240;
const LIFT_TIMEOUT_MS = 3000;
const READY_TIMEOUT_MS = 4500;

/**
 * The loading veil. Progress creeps toward 0.7 while fonts and the hero
 * photograph load, completes on ready, clears its content, then lifts and
 * calls `onHandover` — the moment the page's entrance begins.
 */
export function Loader({ heroImgRef, onHandover }) {
  const [gone, setGone] = useState(reduceMotion);
  const veilRef = useRef(null);
  const fillRef = useRef(null);
  const meterRef = useRef(null);
  const contentRef = useRef(null);
  const nameRef = useRef(null);
  const handoverRef = useRef(onHandover);

  useEffect(() => {
    handoverRef.current = onHandover;
  }, [onHandover]);

  useEffect(() => {
    if (reduceMotion) {
      handoverRef.current();
      return;
    }
    const veil = veilRef.current;
    const cleanups = [];
    let cancelled = false;

    const progress = new Spring(0, CONFIG.waiting);
    progress.target = 0.7;
    const stopProgress = subscribe((_, dt) => {
      progress.step(dt);
      const p = clamp01(progress.value);
      fillRef.current.style.clipPath = `inset(0 0 ${(1 - p) * 100}% 0)`;
      meterRef.current.style.transform = `scaleX(${p})`;
    });
    cleanups.push(stopProgress);
    cleanups.push(
      animate(CONFIG.copy, 260, (v) => {
        nameRef.current.style.opacity = clamp01(v);
        nameRef.current.style.transform = `translateY(${(1 - v) * 0.6}rem)`;
      }),
    );

    const img = heroImgRef.current;
    const imageReady = img?.decode ? img.decode().catch(() => {}) : Promise.resolve();
    const timeout = new Promise((resolve) => setTimeout(resolve, READY_TIMEOUT_MS));

    Promise.race([Promise.all([document.fonts.ready, imageReady]), timeout]).then(() => {
      if (cancelled) return;
      progress.config = CONFIG.ready;
      progress.target = 1;
      veil.style.pointerEvents = "none";
      veil.setAttribute("aria-label", "Loaded");
      cleanups.push(
        animate(CONFIG.clear, 0, (v) => {
          contentRef.current.style.opacity = 1 - clamp01(v);
          contentRef.current.style.transform = `translateY(${-v * 0.75}rem)`;
          meterRef.current.parentElement.style.opacity = 1 - clamp01(v);
        }),
      );
      const timer = setTimeout(() => {
        stopProgress();
        handoverRef.current();
        cleanups.push(animate(CONFIG.veil, 0, (v) => (veil.style.opacity = 1 - clamp01(v))));
        // Removed on its rendered opacity, never on a timer — the timeout only covers a background tab.
        const started = performance.now();
        const stopWatch = subscribe(() => {
          if (Number(getComputedStyle(veil).opacity) <= 0.004 || performance.now() - started > LIFT_TIMEOUT_MS) {
            stopWatch();
            setGone(true);
          }
        });
        cleanups.push(stopWatch);
      }, CLEAR_MS + PAUSE_MS);
      cleanups.push(() => clearTimeout(timer));
    });

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
    };
  }, [heroImgRef]);

  if (gone) return null;

  return (
    <div className="veil" role="status" aria-label="Loading D-Fitness" ref={veilRef}>
      <div className="veil-content" ref={contentRef}>
        <div className="veil-mark" aria-hidden="true">
          <span className="ghost">D</span>
          <span className="fill" ref={fillRef}>D</span>
        </div>
        <p className="veil-name" ref={nameRef}>D-Fitness</p>
      </div>
      <div className="veil-meter">
        <span ref={meterRef} />
      </div>
    </div>
  );
}
