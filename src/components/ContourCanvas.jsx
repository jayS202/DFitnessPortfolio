import { useEffect, useRef } from "react";
import { readToken, reduceMotion } from "../motion/env.js";
import { subscribe } from "../motion/ticker.js";

const LINE_SCALE = 3.8;
const LINE_COUNT = 2.5;
const WAVE_AMOUNT = 0.37;
const WAVE_SPEED = 1.66;
const LINE_OPACITY = 0.85;
const CELLS = 96;
const FRAME_MS = 24;

const field = (x, y, t) => {
  let f = Math.sin(x * 1.0 + t * 0.6) * 0.5;
  f += Math.sin(y * 0.85 - t * 0.45) * 0.45;
  f += Math.sin((x + y) * 0.65 + t * 0.35) * 0.35;
  f += Math.sin((x - y) * 0.95 - t * 0.55) * 0.25;
  return f * 0.5 + 0.5;
};

/** Contours of a rolling four-sine field, traced by marching squares. */
const draw = (canvas, seconds, colour) => {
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

  const t = seconds * WAVE_SPEED;
  const cols = width >= height ? CELLS : Math.max(8, Math.round((CELLS * width) / height));
  const rows = Math.max(8, Math.round((cols * height) / width));
  const stepX = width / cols;
  const stepY = height / rows;
  const aspect = width / height;
  const values = new Float32Array((cols + 1) * (rows + 1));
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= cols; i++) {
      const nx = ((i / cols) * 2 - 1) * aspect * LINE_SCALE;
      const ny = ((j / rows) * 2 - 1) * LINE_SCALE;
      const qx = nx + Math.sin(ny * 0.8 + t * 0.7) * WAVE_AMOUNT;
      const qy = ny + Math.cos(nx * 0.7 - t * 0.6) * WAVE_AMOUNT;
      values[j * (cols + 1) + i] = field(qx, qy, t) * LINE_COUNT;
    }
  }

  ctx.strokeStyle = colour;
  ctx.lineWidth = 1;
  ctx.globalAlpha = LINE_OPACITY;
  ctx.beginPath();
  const seg = (p, q) => {
    ctx.moveTo(p[0], p[1]);
    ctx.lineTo(q[0], q[1]);
  };
  for (let level = 0.5; level < LINE_COUNT; level += 1) {
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const a = values[j * (cols + 1) + i];
        const b = values[j * (cols + 1) + i + 1];
        const c = values[(j + 1) * (cols + 1) + i + 1];
        const d = values[(j + 1) * (cols + 1) + i];
        const index = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0);
        if (index === 0 || index === 15) continue;
        const x0 = i * stepX;
        const y0 = j * stepY;
        const top = [x0 + stepX * ((level - a) / (b - a)), y0];
        const right = [x0 + stepX, y0 + stepY * ((level - b) / (c - b))];
        const bottom = [x0 + stepX * ((level - d) / (c - d)), y0 + stepY];
        const left = [x0, y0 + stepY * ((level - a) / (d - a))];
        switch (index) {
          case 1: case 14: seg(left, bottom); break;
          case 2: case 13: seg(bottom, right); break;
          case 3: case 12: seg(left, right); break;
          case 4: case 11: seg(top, right); break;
          case 6: case 9: seg(top, bottom); break;
          case 7: case 8: seg(left, top); break;
          case 5: seg(left, top); seg(bottom, right); break;
          case 10: seg(left, bottom); seg(top, right); break;
        }
      }
    }
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
};

/** Animated contour backdrop. Only draws while on screen (plus ten frames). */
export function ContourCanvas({ token }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const colour = readToken(token);
    const startedAt = performance.now();
    const redraw = (now = performance.now()) => draw(canvas, (now - startedAt) / 1000, colour);
    redraw(startedAt);
    const onResize = () => redraw();
    window.addEventListener("resize", onResize);
    if (reduceMotion) return () => window.removeEventListener("resize", onResize);

    let stop = null;
    let visible = false;
    let linger = 0;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible || stop) return;
      linger = 0;
      stop = subscribe((now) => {
        redraw(now);
        if (!visible && ++linger > 10) {
          stop();
          stop = null;
        }
      }, FRAME_MS);
    });
    io.observe(canvas);
    return () => {
      io.disconnect();
      stop?.();
      window.removeEventListener("resize", onResize);
    };
  }, [token]);

  return <canvas ref={ref} className="contour" aria-hidden="true" />;
}
