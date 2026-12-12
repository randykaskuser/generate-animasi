import { Easing, interpolate, spring } from "remotion";
import words from "../public/audio/narration-words.json";

export const FPS = 30;

const norm = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Absolute frame where the nth spoken `word` starts (or ends), from the measured word times. */
export const at = (word: string, nth = 1, edge: "start" | "end" = "start") => {
  const hits = (words as { text: string; start: number; end: number }[]).filter((w) => norm(w.text) === norm(word));
  const hit = hits[nth - 1];
  if (!hit) throw new Error(`Word "${word}" #${nth} is not in narration-words.json`);
  return Math.round((edge === "start" ? hit.start : hit.end) * FPS);
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Spring pop 0..~1 from `start`. */
export const pop = (frame: number, start: number) =>
  frame < start ? 0 : spring({ frame: frame - start, fps: FPS, config: { damping: 11, stiffness: 150, mass: 0.7 } });

/** Eased 0..1 ramp over `len` frames starting at `from`. */
export const ramp = (frame: number, from: number, len = 18) =>
  interpolate(frame, [from, from + len], [0, 1], { ...clamp, easing: Easing.bezier(0.33, 0, 0.67, 1) });

/** 1 between `on` and `off`, with short eased edges. */
export const window01 = (frame: number, on: number, off: number, edge = 8) => ramp(frame, on, edge) * (1 - ramp(frame, off, edge));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Value along eased keyframes [[frame, value], ...]. */
export const track = (frame: number, keys: [number, number][], len = 12) => {
  let value = keys[0][1];
  for (const [k, target] of keys.slice(1)) {
    if (frame <= k - len) break;
    value = lerp(value, target, ramp(frame, k - len, len));
  }
  return value;
};

/** Hop height: a half sine between `start` and `start + len`. */
export const hop = (f: number, start: number, len = 14, h = 26) => (f >= start && f <= start + len ? Math.sin((Math.PI * (f - start)) / len) * h : 0);
