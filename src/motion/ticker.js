/**
 * One requestAnimationFrame loop for the whole page. A subscriber runs when
 * more than `interval` ms have passed since its last call (0 = every frame).
 * The loop starts on the first subscriber and stops after the last.
 */
const subscribers = new Set();
let rafId = 0;

const loop = (time) => {
  for (const s of [...subscribers]) {
    if (!subscribers.has(s)) continue;
    if (time - s.last > s.interval) {
      const dt = s.last ? time - s.last : 16;
      s.last = time;
      s.fn(time, dt);
    }
  }
  rafId = subscribers.size ? requestAnimationFrame(loop) : 0;
};

export const subscribe = (fn, interval = 0) => {
  const s = { fn, interval, last: 0 };
  subscribers.add(s);
  if (!rafId) rafId = requestAnimationFrame(loop);
  return () => subscribers.delete(s);
};
