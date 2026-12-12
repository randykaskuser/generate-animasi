// The camera curve the kit renders, in plain JavaScript so the gate can replay a spec's cameraKeys.
// Mirrors motion-kit/cinema/keyCurve.ts (curveAt, rampIn) and the EASES of motion-kit/cinema/Cinema.tsx;
// tests/camera-curve.test.mjs fails if either side changes without the other.

/** CSS-style cubic bezier easing through (0,0), (x1,y1), (x2,y2), (1,1). */
export const bezier = (x1, y1, x2, y2) => {
  const coord = (t, a, b) => ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t;
  const slope = (t, a, b) => 3 * (1 - 3 * b + 3 * a) * t * t + 2 * (3 * b - 6 * a) * t + 3 * a;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i += 1) {
      const d = slope(t, x1, x2);
      if (Math.abs(d) < 1e-7) break;
      t -= (coord(t, x1, x2) - x) / d;
    }
    if (!(t >= 0 && t <= 1) || Math.abs(coord(t, x1, x2) - x) > 1e-6) {
      let lo = 0;
      let hi = 1;
      for (let i = 0; i < 40; i += 1) {
        t = (lo + hi) / 2;
        if (coord(t, x1, x2) < x) lo = t;
        else hi = t;
      }
    }
    return coord(t, y1, y2);
  };
};

export const rampIn = (t, a) => {
  if (a <= 0) return t;
  const g = t < a ? (t * t) / (2 * a) : t - a / 2;
  return g / (1 - a / 2);
};

const settleCurve = bezier(0.22, 1.3, 0.36, 1);
export const EASES = {
  glide: bezier(0.33, 0, 0.67, 1),
  snap: bezier(0.7, 0, 0.2, 1),
  whip: bezier(0.9, 0, 0.1, 1),
  settle: (t) => settleCurve(rampIn(t, 0.15)),
  linear: (t) => t,
  cut: (t) => (t < 1 ? 0 : 1),
};

const isGlide = (eases, to) => (eases[to] ?? "glide") === "glide";

const tangent = (ats, vals, eases, j) => {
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

/** Value of one camera channel at `frame`; `eases[i]` is the ease of the move that ends at key i. */
export const curveAt = (ats, vals, eases, frame, fns = EASES) => {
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
  if (m0 === 0 && m1 === 0) return a + (b - a) * (fns[ease] ?? fns.glide)(t);
  const t2 = t * t;
  const t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * a + (t3 - 2 * t2 + t) * h * m0 + (3 * t2 - 2 * t3) * b + (t3 - t2) * h * m1;
};

/** Camera at a frame from spec keys ({ at, cx, cy, zoom, ease? }); zoom runs in log space as on the depth stage. */
export const cameraAt = (keys, frame) => {
  const ats = keys.map((key) => key.at);
  const eases = keys.map((key) => key.ease);
  const at = (value) => curveAt(ats, keys.map(value), eases, frame);
  return { cx: at((key) => key.cx), cy: at((key) => key.cy), zoom: Math.exp(at((key) => Math.log(key.zoom))) };
};

// ---- 3D POV camera (motion-kit/pov/engine.tsx sampleKeys): a key without an ease is "linear" there.
export const POV_DEFAULT_EASE = "linear";
const DEFAULT_F = 935;

/** 3D camera at a frame from spec keys ({ at, pos: [x, y, z], target: [x, y, z], f?, roll?, ease? }). */
export const povCameraAt = (keys, frame) => {
  const ats = keys.map((key) => key.at);
  const eases = keys.map((key) => key.ease ?? POV_DEFAULT_EASE);
  const at = (value) => curveAt(ats, keys.map(value), eases, frame);
  return {
    pos: [0, 1, 2].map((axis) => at((key) => key.pos[axis])),
    target: [0, 1, 2].map((axis) => at((key) => key.target[axis])),
    f: at((key) => key.f ?? DEFAULT_F),
  };
};

const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit3 = (a) => {
  const l = Math.hypot(...a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

/**
 * What the picture does between two 3D cameras one frame apart, in screen px:
 * `shift` is the larger of how far the view direction turns (an orbit or a pan) and how far the new aim point
 * sits from the old frame centre (a truck); `zoom` is the log change in subject size (a dolly or a lens change).
 */
export const povFrameMotion = (before, now) => {
  const fwd0 = unit3(sub3(before.target, before.pos));
  const fwd1 = unit3(sub3(now.target, now.pos));
  const turn = Math.acos(Math.min(1, Math.max(-1, dot3(fwd0, fwd1)))) * now.f;
  let right = cross3([0, 1, 0], fwd0);
  if (Math.hypot(...right) < 1e-6) right = [1, 0, 0];
  right = unit3(right);
  const up = cross3(fwd0, right);
  const p = sub3(now.target, before.pos);
  const z = dot3(p, fwd0);
  const aim = z > 0.05 ? (Math.hypot(dot3(p, right), dot3(p, up)) * before.f) / z : 0;
  const size = (cam) => cam.f / Math.max(0.01, Math.hypot(...sub3(cam.target, cam.pos)));
  return { shift: Math.max(turn, aim), zoom: Math.abs(Math.log(size(now) / size(before))) };
};
