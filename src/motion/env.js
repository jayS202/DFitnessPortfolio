export const reduceMotion =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const finePointer =
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export const clamp01 = (v) => Math.min(1, Math.max(0, v));

// Resolves a token through a probe's computed colour, so var() chains are always substituted.
const tokenCache = new Map();
export const readToken = (name) => {
  if (tokenCache.has(name)) return tokenCache.get(name);
  const probe = document.createElement("span");
  probe.style.cssText = `position:absolute;visibility:hidden;color:var(${name})`;
  document.body.appendChild(probe);
  const value = getComputedStyle(probe).color;
  probe.remove();
  tokenCache.set(name, value);
  return value;
};
