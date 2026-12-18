import { useEffect, useRef } from "react";
import { clamp01, reduceMotion } from "../motion/env.js";
import { onFrame, requestLayout } from "../motion/scroll.js";

const RECEDE_SCALE = 0.9;
const RECEDE_SHADE = 0.55;

/**
 * The sticky stack: each layer pins to the top and the next one slides over
 * it, the covered layer shrinking to 0.9 and darkening. The last layer covers
 * but is never covered. Pass `<StackLayer>` children.
 */
export function Stack({ id, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const layers = [...ref.current.children];
    const pinned = layers.slice(0, -1).map((layer, i) => ({
      inner: layer.querySelector(":scope > .layer-inner"),
      shade: layer.querySelector(":scope > .layer-shade"),
      next: layers[i + 1],
    }));
    const phone = window.matchMedia("(max-width: 639px)");

    // A layer taller than the screen pins by its foot, so all of it is read before it is covered.
    const fit = () => {
      for (const layer of layers) {
        layer.style.setProperty("--stick", `${Math.min(0, window.innerHeight - layer.offsetHeight)}px`);
      }
    };

    const apply = () => {
      const view = window.innerHeight || 1;
      const shrink = reduceMotion || phone.matches ? 0 : 1 - RECEDE_SCALE;
      for (const { inner, shade, next } of pinned) {
        const p = clamp01(1 - next.getBoundingClientRect().top / view);
        // No transform at rest, so nothing inside is pushed into a new containing block.
        inner.style.transform = p > 0 && shrink > 0 ? `scale(${1 - shrink * p})` : "";
        inner.style.willChange = p > 0 && shrink > 0 ? "transform" : "";
        shade.style.opacity = `${RECEDE_SHADE * p}`;
        inner.style.visibility = p >= 1 ? "hidden" : "visible";
      }
    };

    const resizeObserver = new ResizeObserver(requestLayout);
    layers.forEach((layer) => resizeObserver.observe(layer));
    const off = onFrame((resized) => {
      if (resized) fit();
      apply();
    });
    return () => {
      off();
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div className="stack" id={id} ref={ref}>
      {children}
    </div>
  );
}

export function StackLayer({ last = false, children }) {
  if (last) return <div className="layer">{children}</div>;
  return (
    <div className="layer">
      <div className="layer-inner">{children}</div>
      <div className="layer-shade" aria-hidden="true" />
    </div>
  );
}
