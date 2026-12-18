import { reduceMotion } from "./env.js";
import { subscribe } from "./ticker.js";

/** Damped spring configs (mass 1). */
export const CONFIG = {
  reveal: { tension: 90, friction: 26 },
  item: { tension: 170, friction: 24 },
  row: { tension: 170, friction: 24 },
  copy: { tension: 150, friction: 24 },
  veil: { tension: 70, friction: 24 },
  clear: { tension: 140, friction: 26 },
  waiting: { tension: 10, friction: 30 },
  ready: { tension: 170, friction: 26 },
};

/** react-spring's damped spring, stepped in 1ms substeps up to a 64ms frame. */
export class Spring {
  constructor(value, config) {
    this.value = value;
    this.velocity = 0;
    this.target = value;
    this.config = config;
  }

  step(dtMs) {
    const dt = Math.min(dtMs, 64);
    const steps = Math.max(1, Math.round(dt));
    const h = dt / steps / 1000;
    const { tension, friction } = this.config;
    for (let i = 0; i < steps; i++) {
      const force = -tension * (this.value - this.target) - friction * this.velocity;
      this.velocity += force * h;
      this.value += this.velocity * h;
    }
    const resting = Math.abs(this.velocity) < 0.01 && Math.abs(this.target - this.value) < 0.001;
    if (resting) {
      this.value = this.target;
      this.velocity = 0;
    }
    return !resting;
  }
}

/**
 * Springs 0 → 1 after `delay` ms, calling `update(value)` every frame.
 * Returns a cancel function. Under reduced motion it jumps straight to 1.
 */
export const animate = (config, delay, update, done) => {
  if (reduceMotion) {
    update(1);
    done?.();
    return () => {};
  }
  const spring = new Spring(0, config);
  spring.target = 1;
  let stop = null;
  const start = () => {
    stop = subscribe((_, dt) => {
      const moving = spring.step(dt);
      update(spring.value);
      if (!moving) {
        stop();
        done?.();
      }
    });
  };
  const timer = delay ? setTimeout(start, delay) : (start(), null);
  return () => {
    if (timer) clearTimeout(timer);
    stop?.();
  };
};
