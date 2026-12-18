import { createContext, useContext, useEffect, useLayoutEffect } from "react";
import { clamp01, reduceMotion } from "./env.js";
import { animate, CONFIG } from "./spring.js";

/** True once the loading veil has handed over — reveals wait for it. */
export const RevealContext = createContext(false);

const RISE = { rise: 0.75, "rise-lg": 1.25 };
const UNIT_OFFSET = { words: 0.35, letters: 0.3 };

const prepare = (el, kind) => {
  if (UNIT_OFFSET[kind]) {
    for (const unit of el.querySelectorAll(".u")) {
      unit.style.opacity = "0";
      unit.style.transform = `translateY(${UNIT_OFFSET[kind]}em)`;
    }
  } else if (kind === "rule") {
    el.style.setProperty("--rule", "0");
  }
  if (RISE[kind]) el.style.transform = `translateY(${RISE[kind]}rem)`;
};

const play = (el, { kind, delay, stagger, config }) => {
  const spring = CONFIG[config] || (kind === "letters" ? CONFIG.row : CONFIG.reveal);

  if (UNIT_OFFSET[kind]) {
    const offset = UNIT_OFFSET[kind];
    const step = stagger ?? (kind === "words" ? 110 : 26);
    const cancels = [...el.querySelectorAll(".u")].map((unit, i) =>
      animate(
        spring,
        delay + i * step,
        (v) => {
          unit.style.opacity = clamp01(v);
          unit.style.transform = `translateY(${(1 - v) * offset}em)`;
        },
        () => (unit.style.transform = ""),
      ),
    );
    return () => cancels.forEach((cancel) => cancel());
  }

  if (kind === "rule") {
    return animate(CONFIG.item, delay, (v) => {
      el.style.setProperty("--rule", clamp01(v));
      el.style.opacity = clamp01(v * 1.4);
    });
  }

  const y = RISE[kind] || 0;
  return animate(
    spring,
    delay,
    (v) => {
      el.style.opacity = clamp01(v);
      if (y) el.style.transform = `translateY(${(1 - v) * y}rem)`;
    },
    () => (el.style.transform = ""),
  );
};

/**
 * Plays an element's entrance once it scrolls into view (after the veil).
 * kinds: fade · rise · rise-lg · rule · words · letters
 */
export const useReveal = (ref, { kind, delay = 0, stagger, config }) => {
  const armed = useContext(RevealContext);

  useLayoutEffect(() => {
    if (!reduceMotion && ref.current) prepare(ref.current, kind);
  }, [ref, kind]);

  useEffect(() => {
    const el = ref.current;
    if (reduceMotion || !armed || !el) return;
    let cancel = null;
    // The footer's foot row sits at the very end of the page and can never clear an inset margin.
    const rootMargin = el.closest(".site-footer") ? "0px" : "0% 0% -12% 0%";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        cancel = play(el, { kind, delay, stagger, config });
      },
      { rootMargin },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancel?.();
    };
  }, [ref, armed, kind, delay, stagger, config]);
};
