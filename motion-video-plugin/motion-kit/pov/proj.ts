// Pinhole camera for the POV pilot. World units are metres: x along the road, y up, z across the road
// (near sidewalk z < 0, far sidewalk z > 8). Screen is 1080x1920.

export const W = 1080;
export const H = 1920;

export interface V3 {
  x: number;
  y: number;
  z: number;
}
export const v = (x: number, y: number, z: number): V3 => ({ x, y, z });

export interface Cam {
  pos: V3;
  target: V3;
  /** Focal length in px (935 ≈ 60° horizontal on 1080 wide). */
  f: number;
  /** Dutch roll in degrees. */
  roll?: number;
  /** Up hint; set it for shots that look (almost) straight down, so the look-at does not spin. */
  up?: V3;
}

export interface CamSpace {
  cam: Cam;
  r: V3;
  u: V3;
  fwd: V3;
}

export const sub = (a: V3, b: V3) => v(a.x - b.x, a.y - b.y, a.z - b.z);
export const dot = (a: V3, b: V3) => a.x * b.x + a.y * b.y + a.z * b.z;
export const cross = (a: V3, b: V3) => v(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
export const norm = (a: V3) => {
  const l = Math.hypot(a.x, a.y, a.z) || 1;
  return v(a.x / l, a.y / l, a.z / l);
};

export const camSpace = (cam: Cam): CamSpace => {
  const fwd = norm(sub(cam.target, cam.pos));
  const r0 = norm(cross(cam.up ?? v(0, 1, 0), fwd));
  const u0 = cross(fwd, r0);
  const a = ((cam.roll ?? 0) * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  const r = v(r0.x * c + u0.x * s, r0.y * c + u0.y * s, r0.z * c + u0.z * s);
  const u = v(u0.x * c - r0.x * s, u0.y * c - r0.y * s, u0.z * c - r0.z * s);
  return { cam, r, u, fwd };
};

/** World point to camera space (x right, y up, z depth). */
export const toCam = (cs: CamSpace, p: V3): V3 => {
  const d = sub(p, cs.cam.pos);
  return v(dot(d, cs.r), dot(d, cs.u), dot(d, cs.fwd));
};

const NEAR = 0.08;
export const screenOf = (cs: CamSpace, c: V3) => ({ x: W / 2 + (cs.cam.f * c.x) / c.z, y: H / 2 - (cs.cam.f * c.y) / c.z });

/** Projects a world polygon, clipped at the near plane. Returns an SVG points string or null. */
export const polyPts = (cs: CamSpace, pts: V3[]): string | null => {
  const c = pts.map((p) => toCam(cs, p));
  const out: V3[] = [];
  for (let i = 0; i < c.length; i++) {
    const a = c[i];
    const b = c[(i + 1) % c.length];
    const ain = a.z >= NEAR;
    const bin = b.z >= NEAR;
    if (ain) out.push(a);
    if (ain !== bin) {
      const t = (NEAR - a.z) / (b.z - a.z);
      out.push(v(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, NEAR));
    }
  }
  if (out.length < 3) return null;
  return out
    .map((p) => {
      const s = screenOf(cs, p);
      return `${s.x.toFixed(1)},${s.y.toFixed(1)}`;
    })
    .join(" ");
};

export const project = (cs: CamSpace, p: V3) => {
  const c = toCam(cs, p);
  if (c.z < NEAR) return null;
  return { ...screenOf(cs, c), z: c.z };
};

/** Depth of a point along the view axis (for painter sorting). */
export const depthOf = (cs: CamSpace, p: V3) => toCam(cs, p).z;

/** True when a face with outward normal `n` through point `p` faces the camera. */
export const facesCam = (cs: CamSpace, p: V3, n: V3) => dot(n, sub(cs.cam.pos, p)) > 0;

export const lerpV = (a: V3, b: V3, t: number) => v(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t);

export const add = (a: V3, b: V3) => v(a.x + b.x, a.y + b.y, a.z + b.z);
export const scale = (a: V3, k: number) => v(a.x * k, a.y * k, a.z * k);
export const len = (a: V3) => Math.hypot(a.x, a.y, a.z);

/** Convex hull of 2D points (x, z), monotone chain. */
export const hullXZ = (pts: V3[]): V3[] => {
  const p = [...pts].sort((a, b) => a.x - b.x || a.z - b.z);
  if (p.length < 3) return p;
  const cr = (o: V3, a: V3, b: V3) => (a.x - o.x) * (b.z - o.z) - (a.z - o.z) * (b.x - o.x);
  const lo: V3[] = [];
  for (const q of p) {
    while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop();
    lo.push(q);
  }
  const hi: V3[] = [];
  for (const q of [...p].reverse()) {
    while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], q) <= 0) hi.pop();
    hi.push(q);
  }
  return [...lo.slice(0, -1), ...hi.slice(0, -1)];
};

// ---- cast turns ----
export type Facing = { x: number; z: number };
export type ViewName = "front" | "side" | "back";

/** Which drawing a cast shows. `turn` is +1 facing the camera, -1 facing away; |turn| below `sideBelow` is the profile. */
export const viewOf = (turn: number, sideBelow = 0.45): ViewName => (Math.abs(turn) < sideBelow ? "side" : turn > 0 ? "front" : "back");

const angleOf = (turn: number) => (Math.acos(Math.min(1, Math.max(-1, turn))) * 180) / Math.PI;

/**
 * Width of a cast while it turns (a card turn): 1 while its facing is still, down to 0.58 at the angle where the
 * drawing swaps, so the swap happens at its thinnest and both drawings meet at the same width. `prevTurn` is the
 * turn one frame earlier; without it (or when it equals `turn`) the width is exactly 1, so a cast that stands
 * near a swap angle is never drawn narrow. A facing that jumps more than 35 degrees in one frame also keeps width 1.
 */
export const turnSquash = (turn: number, prevTurn: number | null, sideBelow = 0.45): number => {
  if (prevTurn == null) return 1;
  const a = angleOf(turn);
  const speed = Math.abs(a - angleOf(prevTurn));
  // above 35 degrees a frame the facing was switched, not turned: no squash, or it would flash for one frame
  if (speed < 0.5 || speed > 35) return 1;
  const swap = sideBelow > 0 ? angleOf(sideBelow) : 90;
  const dist = Math.min(Math.abs(a - swap), Math.abs(a - (180 - swap)));
  const band = Math.min(45, Math.max(20, speed * 2.5));
  if (dist >= band) return 1;
  const t = dist / band;
  const near = 1 - t * t * (3 - 2 * t);
  return 1 - 0.42 * Math.min(1, speed / 8) * near;
};

/** A facing turned from `from` to `to` by angle (the short way round), p in 0..1. Ease p and spread it over 8+ frames. */
export const faceTurn = (from: Facing, to: Facing, p: number): Facing => {
  if (p <= 0) return from;
  const a0 = Math.atan2(from.z, from.x);
  let d = Math.atan2(to.z, to.x) - a0;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  const a = a0 + d * Math.min(1, p);
  return { x: Math.cos(a), z: Math.sin(a) };
};
