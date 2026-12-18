/**
 * Scroll and resize, coalesced into one callback per animation frame.
 * Listeners receive `resized` — true when the viewport or layout changed and
 * anything measured should be re-measured.
 */
const listeners = new Set();
let queued = false;
let resized = true;

const run = () => {
  queued = false;
  const wasResized = resized;
  resized = false;
  for (const fn of listeners) fn(wasResized);
};

const queue = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(run);
};

export const requestLayout = () => {
  resized = true;
  queue();
};

if (typeof window !== "undefined") {
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", requestLayout);
  window.addEventListener("load", requestLayout);
  document.fonts?.ready.then(requestLayout);
}

export const onFrame = (fn) => {
  listeners.add(fn);
  requestLayout();
  return () => listeners.delete(fn);
};
