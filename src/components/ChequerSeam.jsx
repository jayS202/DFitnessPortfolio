import { useEffect, useRef } from "react";
import { clamp01, readToken } from "../motion/env.js";
import { onFrame } from "../motion/scroll.js";

const CELL = 24;
const SOLID_UNTIL = 0.16;
const LIFT = 2;
const ACCENT_SHARE = 0.06;

// Deterministic per-cell hash — stable across resizes.
const hash = (x, y) => {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};

/**
 * The seam between two blocks: the previous block's colour (`carry`) runs into
 * the top of this one as solid rows, breaks into a chequerboard and burns off
 * as the block rises to the top of the screen.
 */
export function ChequerSeam({ carry, accent = "--accent" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    let last = -1;
    return onFrame((resized) => {
      const rect = canvas.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = clamp01((vh - rect.top) / vh);
      if (!resized && Math.abs(progress - last) < 0.002) return;
      last = progress;

      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      const w = Math.round(width * ratio);
      const h = Math.round(height * ratio);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const ctx = canvas.getContext("2d");
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const surface = readToken(carry);
      const highlight = readToken(accent);
      const columns = Math.ceil(width / CELL);
      const rows = Math.ceil(height / CELL);
      const lift = progress * LIFT;
      for (let y = 0; y < rows; y++) {
        const depth = y / Math.max(1, rows - 1) + lift;
        if (depth > 1) break;
        const solid = depth <= SOLID_UNTIL;
        const fade = clamp01(1 - (depth - SOLID_UNTIL) / (1 - SOLID_UNTIL));
        if (!solid && fade <= 0) break;
        for (let x = 0; x < columns; x++) {
          if (!solid) {
            if ((x + y) % 2 !== 0) continue;
            if (hash(x, y) > fade) continue;
          }
          ctx.fillStyle = !solid && hash(x + 101, y + 57) < ACCENT_SHARE ? highlight : surface;
          ctx.fillRect(x * CELL, y * CELL, CELL, CELL);
        }
      }
    });
  }, [carry, accent]);

  return <canvas ref={ref} className="seam" aria-hidden="true" />;
}
