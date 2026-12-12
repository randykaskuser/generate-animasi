// src/pov/host.tsx: what motion-kit/pov/engine.tsx needs from the project. Copy this file and fill it from the
// project's theme. No pov-3d pilot exists in this channel yet; the first approved one becomes the example.
//
// A project whose theme already has these names:
//   export { T, mixHex } from "../theme";
//   export { frostFilter } from "../art/Stage";

export const mixHex = (a: string, b: string, t: number) => {
  const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  if (!a.startsWith("#") || !b.startsWith("#") || t <= 0) return a;
  if (t >= 1) return b;
  const [ca, cb] = [hex(a), hex(b)];
  return `#${ca.map((c, i) => Math.round(c + (cb[i] - c) * t).toString(16).padStart(2, "0")).join("")}`;
};
/** Grade for frozen time (fz 0..1); return undefined when not frozen. */
export const frostFilter = (fz: number) =>
  fz > 0.001 ? `saturate(${(1 - 0.72 * fz).toFixed(3)}) brightness(${(1 + 0.06 * fz).toFixed(3)}) hue-rotate(${(-12 * fz).toFixed(1)}deg)` : undefined;
export const T = {
  /** Ink for every outline. */
  outline: "#292522",
  /** Character and set stroke widths in px. */
  stroke: 5,
  strokeEnv: 4,
  c: {
    skyTop: "#5E9FD0",
    /** Optional: overhead sky; default mixes skyTop with deep blue. */
    skyDeep: "#3C78B4",
    skyLow: "#F6E6C4",
    sunLight: "#FFE2A8",
    shadeCool: "#2E4A6B",
    lampWarm: "#FFC86B",
    groundShadow: "#1E2A3A",
    freeze: "#9FD4FF",
  } as Record<string, string>,
};
