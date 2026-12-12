/**
 * One camera channel (cx, cy, zoom, roll, lens) through its keys. Copy this file next to Cinema.tsx.
 *
 * `eases[i]` is the ease of the move that ENDS at key i (default "glide"). Every move runs on its own ease from
 * rest to rest, with one exception: where two glides meet at a key and the channel keeps going the same way, the
 * channel passes that key at speed instead of stopping. The speed there is the monotone (Fritsch-Carlson) tangent,
 * so the channel never overshoots a key. A channel that holds or turns back at the key still rests there, and so
 * does any key next to a snap, whip, settle, linear or cut move. Those cases return exactly what a plain eased
 * lerp returns.
 *
 * To make the camera rest at a key between two glides, add a hold: a second key with the same values a few frames
 * later.
 */

export type EaseFn = (t: number) => number;

const isGlide = (eases: (string | undefined)[], to: number) => (eases[to] ?? "glide") === "glide";

/** Speed (value per frame) at key j, or 0 where the channel rests. */
const tangent = (ats: number[], vals: number[], eases: (string | undefined)[], j: number) => {
  if (j <= 0 || j >= ats.length - 1) return 0;
  if (!isGlide(eases, j) || !isGlide(eases, j + 1)) return 0;
  const h1 = ats[j] - ats[j - 1];
  const h2 = ats[j + 1] - ats[j];
  if (h1 < 1e-6 || h2 < 1e-6) return 0;
  const d1 = (vals[j] - vals[j - 1]) / h1;
  const d2 = (vals[j + 1] - vals[j]) / h2;
  if (d1 * d2 <= 0) return 0;
  const w1 = 2 * h2 + h1;
  const w2 = h2 + 2 * h1;
  return (w1 + w2) / (w1 / d1 + w2 / d2);
};

/** Value of the channel at `frame` (fractional frames are fine). `fns` maps ease names to curves (Cinema.tsx EASES). */
export const curveAt = (ats: number[], vals: number[], eases: (string | undefined)[], frame: number, fns: Record<string, EaseFn>): number => {
  const n = ats.length;
  if (n === 0) return 0;
  if (frame <= ats[0]) return vals[0];
  if (frame >= ats[n - 1]) return vals[n - 1];
  let i = 0;
  while (i < n - 2 && frame >= ats[i + 1]) i += 1;
  const h = Math.max(1e-6, ats[i + 1] - ats[i]);
  const t = Math.min(1, Math.max(0, (frame - ats[i]) / h));
  const a = vals[i];
  const b = vals[i + 1];
  const ease = eases[i + 1] ?? "glide";
  const m0 = ease === "glide" ? tangent(ats, vals, eases, i) : 0;
  const m1 = ease === "glide" ? tangent(ats, vals, eases, i + 1) : 0;
  if (m0 === 0 && m1 === 0) return a + (b - a) * fns[ease](t);
  const t2 = t * t;
  const t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * a + (t3 - 2 * t2 + t) * h * m0 + (3 * t2 - 2 * t3) * b + (t3 - t2) * h * m1;
};

/** `curveAt` for several channels of one key list. `log: true` runs a channel in log space (zoom, lens). */
export const channelAt = <K extends { at: number; ease?: string }>(keys: K[], frame: number, fns: Record<string, EaseFn>, value: (key: K) => number, log = false): number => {
  const ats = keys.map((key) => key.at);
  const eases = keys.map((key) => key.ease);
  const vals = keys.map((key) => (log ? Math.log(value(key)) : value(key)));
  const out = curveAt(ats, vals, eases, frame, fns);
  return log ? Math.exp(out) : out;
};

/**
 * Time remap that starts a move from rest: the first `a` of the move accelerates (speed 0 at t = 0), then time
 * runs evenly. Wrap an ease that starts at full speed, e.g. `(t) => curve(rampIn(t, 0.15))`.
 */
export const rampIn = (t: number, a: number): number => {
  if (a <= 0) return t;
  const g = t < a ? (t * t) / (2 * a) : t - a / 2;
  return g / (1 - a / 2);
};
