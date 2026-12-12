import React from "react";
import { AbsoluteFill } from "remotion";
import { CineScene, EASES, wobble, type GlowLight, type LightBeat, type MoodKey, type MoveEase, type RayLight } from "../components/Cinema";
import { channelAt } from "../components/keyCurve";
import { TexOver, TextureProvider } from "../components/Texture";
import { T, frostFilter, mixHex } from "./host";
import { H, W, add, camSpace, cross, depthOf, dot, facesCam, hullXZ, len, lerpV, norm, polyPts, project, scale, sub, toCam, turnSquash, v, viewOf, type Cam, type CamSpace, type Facing, type V3 } from "./proj";

// The shared 3D POV engine: shot keys and the camera (follow, whip-in, handheld drift, impact shake), lit boxes,
// flat polygons, cast and contact shadows, billboard figures, and the frame renderer (depth of field grouped in
// painter order, directional motion blur, frost that kamu escapes, mood grade, world lights and beats).
const C = T.c;

// ======================================================================== light environment
/** "sun": Lambert against a direction, warm lit / cool shade, distance fog. "room": lit from lamps above, no fog. */
export interface Env {
  mode: "sun" | "room";
  /** Key light direction (towards the light). Also drives cast shadows. */
  light: V3;
  fog?: { near: number; span: number; max: number; color: string };
  /** Warm tint of the lit side and of room light. */
  warm?: string;
  /** Strength of the warm tint in room mode (rescue stairwell: 0.06). */
  warmAmt?: number;
}
export const fogOf = (env: Env, cs: CamSpace, p: V3) => (env.fog ? Math.max(0, Math.min(env.fog.max, (depthOf(cs, p) - env.fog.near) / env.fog.span)) : 0);
/** Stroke thins with distance (no black hatching on far facades). */
export const strokeAt = (cs: CamSpace, d: number, base = T.strokeEnv) => Math.max(0.7, Math.min(base * 1.25, (0.11 * cs.cam.f) / Math.max(0.5, d)));
export const lightFace = (col: string, n: V3, env: Env) => {
  const nn = norm(n);
  if (env.mode === "room") {
    const l = Math.max(0, nn.y) * 0.5 + 0.5 + Math.abs(nn.x) * 0.05;
    return mixHex(mixHex(col, C.shadeCool, (1 - l) * 0.45), env.warm ?? C.lampWarm, env.warmAmt ?? 0.06);
  }
  const l = Math.max(0, dot(nn, env.light));
  return l > 0.02 ? mixHex(col, env.warm ?? C.sunLight, l * 0.32) : mixHex(mixHex(col, C.shadeCool, 0.34), T.outline, 0.06);
};

// ======================================================================== shots and camera
export interface Key {
  at: number;
  pos: V3;
  target: V3;
  f: number;
  roll?: number;
  ease?: MoveEase;
}
export interface ShotBase {
  keys: Key[];
  drift: number;
  /** Subject distance in metres (depth of field focus). */
  focus: number;
  /** Depth-of-field strength in px. */
  dof: number;
  up?: V3;
  /** Whip-in from a swung-away target at the start of the shot. */
  whipIn?: { from: V3; frames: number };
  rays?: boolean;
}
export const k = (at: number, pos: V3, target: V3, f: number, ease: MoveEase = "linear", roll = 0): Key => ({ at, pos, target, f, ease, roll });

/**
 * Camera between keys. A move runs on the ease of the key it ends at (default "linear"). Two "glide" moves in a
 * row that keep going the same way pass the key between them at speed (keyCurve.ts), per channel; every other
 * move is the same eased lerp as before. Add a hold key where the camera must rest between two glides.
 */
export const sampleKeys = (keys: Key[], f: number): Cam => {
  const pick = (q: Key): Cam => ({ pos: q.pos, target: q.target, f: q.f, roll: q.roll ?? 0 });
  if (f <= keys[0].at) return pick(keys[0]);
  const last = keys[keys.length - 1];
  if (f >= last.at) return pick(last);
  const eased = keys.map((q) => ({ ...q, ease: q.ease ?? "linear" }));
  const at = (value: (q: Key) => number) => channelAt(eased, f, EASES, value);
  return {
    pos: v(at((q) => q.pos.x), at((q) => q.pos.y), at((q) => q.pos.z)),
    target: v(at((q) => q.target.x), at((q) => q.target.y), at((q) => q.target.z)),
    f: at((q) => q.f),
    roll: at((q) => q.roll ?? 0),
  };
};

export interface Impact {
  at: number;
  /** Shake amplitude multiplier (rescue tower hit: 1). */
  amp?: number;
}
/**
 * A shot list with cut frames. `follow` lifts the whole shot by a height (the stairwell follow); `impacts` add a
 * short decaying shake. Motion blur never smears across a cut.
 */
export const makeCamera = <S extends ShotBase>(shots: S[], starts: number[], o: { impacts?: Impact[]; follow?: (f: number, s: S) => number | null } = {}) => {
  const shotIndex = (f: number) => {
    let i = 0;
    while (i + 1 < starts.length && starts[i + 1] <= f) i++;
    return i;
  };
  const cameraAt = (f: number) => {
    const i = shotIndex(f);
    const s = shots[i];
    let cam = sampleKeys(s.keys, f);
    const ky = o.follow?.(f, s);
    if (ky != null) cam = { ...cam, pos: v(cam.pos.x, cam.pos.y + ky, cam.pos.z), target: v(cam.target.x, cam.target.y + ky, cam.target.z) };
    if (s.whipIn) {
      const p = EASES.whip(Math.min(1, (f - starts[i]) / s.whipIn.frames));
      cam = { ...cam, target: lerpV(s.whipIn.from, cam.target, p) };
    }
    const base = camSpace({ ...cam, up: s.up });
    const dist = len(sub(cam.target, cam.pos));
    const dx = (wobble(f, 1.7) * s.drift * dist) / cam.f;
    const dy = (wobble(f, 5.3) * s.drift * 0.8 * dist) / cam.f;
    let target = add(cam.target, add(scale(base.r, dx), scale(base.u, dy)));
    let roll = (cam.roll ?? 0) + wobble(f, 9.1) * s.drift * 0.04;
    for (const im of o.impacts ?? []) {
      const t = f - im.at;
      if (t < 0 || t > 18) continue;
      const a = im.amp ?? 1;
      const amp = 0.5 * Math.exp(-t / 4.5) * dist * 0.05 * a;
      target = add(target, add(scale(base.r, Math.sin(t * 2.1) * amp), scale(base.u, Math.cos(t * 2.7) * amp * 0.7)));
      roll += Math.sin(t * 1.7) * 2.2 * Math.exp(-t / 4.5) * a;
    }
    return { cam: { ...cam, target, roll, up: s.up } as Cam, i, shot: s };
  };
  /** Screen velocity of the aim point under last frame's camera. */
  const motionBlur = (f: number, cam: Cam, i: number) => {
    let mx = 0;
    let my = 0;
    if (f > 0 && shotIndex(f - 1) === i) {
      const prev = camSpace(cameraAt(f - 1).cam);
      const pc = toCam(prev, cam.target);
      if (pc.z > 0.1) {
        mx = Math.min(26, Math.max(0, Math.abs((prev.cam.f * pc.x) / pc.z) - 6) * 0.22);
        my = Math.min(26, Math.max(0, Math.abs((prev.cam.f * pc.y) / pc.z) - 6) * 0.22);
      }
    }
    return { mx, my };
  };
  return { shotIndex, cameraAt, motionBlur };
};

// ======================================================================== geometry
export type Node = { d: number; el: React.ReactNode; kamu?: boolean };
export const quad = (o: V3, U: V3, V: V3, u0: number, u1: number, v0: number, v1: number): V3[] => {
  const p = (a: number, b: number) => v(o.x + U.x * a + V.x * b, o.y + U.y * a + V.y * b, o.z + U.z * a + V.z * b);
  return [p(u0, v0), p(u1, v0), p(u1, v1), p(u0, v1)];
};

/**
 * Day sky that belongs to the world: a gradient pinned to the horizon (deep blue overhead, haze at the horizon),
 * a sun glow where the key light comes from, and drifting cumulus on a far ring around the camera. Push it into
 * `ground` before anything else; walls with window holes then show it through the window.
 */
export const daySky = (cs: CamSpace, f: number, sun: V3, key = "dsky", tint = 0) => {
  const out: React.ReactNode[] = [];
  const cp = cs.cam.pos;
  const hf = norm(v(cs.fwd.x, 0, cs.fwd.z));
  const hz = project(cs, add(cp, scale(hf, 4000)));
  const up = project(cs, add(cp, add(scale(hf, 4000), v(0, 2600, 0))));
  const top = C.skyDeep ?? mixHex(C.skyTop, "#2F6FB0", 0.35);
  const mid = C.skyTop;
  const haze = mixHex(C.skyLow, "#FFFFFF", 0.25);
  const tone = (c: string) => (tint > 0 ? mixHex(c, C.freeze, tint) : c);
  const g = `${key}-g`;
  const x1 = hz ? hz.x : W / 2;
  const y1 = hz ? hz.y : H;
  const x2 = up ? up.x : W / 2;
  const y2 = up ? up.y : y1 - 1800;
  out.push(
    <g key={key}>
      <defs>
        <linearGradient id={g} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
          <stop offset="0" stopColor={tone(haze)} />
          <stop offset="0.12" stopColor={tone(mixHex(haze, mid, 0.45))} />
          <stop offset="0.45" stopColor={tone(mid)} />
          <stop offset="1" stopColor={tone(top)} />
        </linearGradient>
        <radialGradient id={`${key}-sun`}>
          <stop offset="0" stopColor="#FFF8E2" stopOpacity={0.95} />
          <stop offset="0.25" stopColor={C.sunLight} stopOpacity={0.55} />
          <stop offset="1" stopColor={C.sunLight} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={`url(#${g})`} />
    </g>,
  );
  const sp = project(cs, add(cp, scale(norm(sun), 3000)));
  if (sp && sp.x > -900 && sp.x < W + 900 && sp.y > -900 && sp.y < H + 900) out.push(<circle key={`${key}-s`} cx={sp.x} cy={sp.y} r={520} fill={`url(#${key}-sun)`} />);
  // cumulus: puffs on a flat base, lit on top, a soft blue-grey belly
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + ((i * 7) % 5) * 0.09 + f * 0.00012;
    const dist = 900;
    const h = 70 + ((i * 37) % 9) * 22;
    const c = v(cp.x + Math.cos(a) * dist, cp.y + h, cp.z + Math.sin(a) * dist);
    const q = project(cs, c);
    if (!q) continue;
    const R = (cs.cam.f * (38 + ((i * 13) % 5) * 9)) / q.z;
    if (q.x < -R * 3 || q.x > W + R * 3 || q.y < -R * 2 || q.y > H + R) continue;
    const puffs = 4 + (i % 3);
    const belly = mixHex(C.skyTop, "#FFFFFF", 0.55);
    const lit = mixHex("#FFFFFF", C.sunLight, 0.18);
    const cid = `${key}-c${i}`;
    out.push(
      <g key={cid} opacity={0.92}>
        <clipPath id={cid}>
          <rect x={q.x - R * 4} y={q.y - R * 3} width={R * 8} height={R * 3.05} />
        </clipPath>
        <g clipPath={`url(#${cid})`}>
          {Array.from({ length: puffs }, (_, j) => {
            const t = j / (puffs - 1) - 0.5;
            const r = R * (0.55 + 0.45 * Math.cos(t * 2.4)) * (0.8 + ((i + j) % 3) * 0.12);
            return <circle key={j} cx={q.x + t * R * 2.6} cy={q.y - r * 0.35} r={r} fill={tone(belly)} stroke={mixHex(T.outline, C.skyTop, 0.6)} strokeWidth={Math.max(1, R * 0.03)} />;
          })}
          {Array.from({ length: puffs }, (_, j) => {
            const t = j / (puffs - 1) - 0.5;
            const r = R * (0.55 + 0.45 * Math.cos(t * 2.4)) * (0.8 + ((i + j) % 3) * 0.12);
            return <circle key={`l${j}`} cx={q.x + t * R * 2.6 + r * 0.12} cy={q.y - r * 0.5} r={r * 0.82} fill={tone(lit)} />;
          })}
        </g>
      </g>,
    );
  }
  return out;
};

/** Metres per texture pattern pixel. */
export const TEX_M = 1 / 210;
/**
 * Pattern transform that pins a texture to the plane of `pts` (first edge = pattern x), linearised where the view
 * axis meets the surface. Pattern coordinates come from the world plane, so the grain moves with the surface.
 */
export const texTf = (cs: CamSpace, pts: V3[]): string | undefined => {
  if (pts.length < 3) return undefined;
  const O = pts[0];
  const U0 = sub(pts[1], O);
  const V0 = sub(pts[pts.length - 1], O);
  if (len(U0) < 1e-6 || len(V0) < 1e-6) return undefined;
  const u = norm(U0);
  const n = norm(cross(U0, V0));
  const w = cross(n, u);
  const st = pts.map((p) => [dot(sub(p, O), u), dot(sub(p, O), w)]);
  const sMin = Math.min(...st.map((q) => q[0]));
  const sMax = Math.max(...st.map((q) => q[0]));
  const tMin = Math.min(...st.map((q) => q[1]));
  const tMax = Math.max(...st.map((q) => q[1]));
  let s = (sMin + sMax) / 2;
  let t = (tMin + tMax) / 2;
  const den = dot(cs.fwd, n);
  if (Math.abs(den) > 1e-4) {
    const k = dot(sub(O, cs.cam.pos), n) / den;
    if (k > 0) {
      const d = sub(add(cs.cam.pos, scale(cs.fwd, k)), O);
      s = dot(d, u);
      t = dot(d, w);
    }
  }
  s = Math.min(sMax, Math.max(sMin, s));
  t = Math.min(tMax, Math.max(tMin, t));
  const A = add(O, add(scale(u, s), scale(w, t)));
  const e = 0.05;
  const p0 = project(cs, A);
  const pu = project(cs, add(A, scale(u, e)));
  const pv = project(cs, add(A, scale(w, e)));
  if (!p0 || !pu || !pv) return undefined;
  const k = TEX_M / e;
  const a = (pu.x - p0.x) * k;
  const b = (pu.y - p0.y) * k;
  const c = (pv.x - p0.x) * k;
  const d = (pv.y - p0.y) * k;
  const ps = s / TEX_M;
  const pt = t / TEX_M;
  return `matrix(${a.toFixed(4)} ${b.toFixed(4)} ${c.toFixed(4)} ${d.toFixed(4)} ${(p0.x - a * ps - c * pt).toFixed(1)} ${(p0.y - b * ps - d * pt).toFixed(1)})`;
};

export interface BoxSpec {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  z0: number;
  z1: number;
  color: string;
  win?: { rows: number; cols: number; color: string };
  xf?: (p: V3) => V3;
  tex?: boolean;
  opacity?: number;
  /** Self-lit (lamps, screens, neon): skip shading. */
  glow?: boolean;
  /** Face stroke multiplier. */
  line?: number;
}
export const corners = (b: BoxSpec) => {
  const X = b.xf ?? ((p: V3) => p);
  const out: V3[] = [];
  for (const x of [b.x0, b.x1]) for (const y of [b.y0, b.y1]) for (const z of [b.z0, b.z1]) out.push(X(v(x, y, z)));
  return out;
};
export const box = (cs: CamSpace, b: BoxSpec, key: string, env: Env): Node => {
  const X = b.xf ?? ((p: V3) => p);
  const { x0, x1, y0, y1, z0, z1 } = b;
  const raw = [
    { name: "pz", o: v(x0, y0, z1), U: v(x1 - x0, 0, 0), V: v(0, y1 - y0, 0), n: v(0, 0, 1) },
    { name: "nz", o: v(x1, y0, z0), U: v(x0 - x1, 0, 0), V: v(0, y1 - y0, 0), n: v(0, 0, -1) },
    { name: "px", o: v(x1, y0, z1), U: v(0, 0, z0 - z1), V: v(0, y1 - y0, 0), n: v(1, 0, 0) },
    { name: "nx", o: v(x0, y0, z0), U: v(0, 0, z1 - z0), V: v(0, y1 - y0, 0), n: v(-1, 0, 0) },
    { name: "top", o: v(x0, y1, z0), U: v(x1 - x0, 0, 0), V: v(0, 0, z1 - z0), n: v(0, 1, 0) },
    { name: "bot", o: v(x0, y0, z1), U: v(x1 - x0, 0, 0), V: v(0, 0, z0 - z1), n: v(0, -1, 0) },
  ];
  const center = X(v((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2));
  const d = depthOf(cs, center);
  const fog = fogOf(env, cs, center);
  const sw = strokeAt(cs, d) * (b.line ?? 1);
  const out: React.ReactNode[] = [];
  for (const r of raw) {
    const o = X(r.o);
    const U = sub(X(add(r.o, r.U)), o);
    const V = sub(X(add(r.o, r.V)), o);
    const n = sub(X(add(r.o, r.n)), o);
    const mid = add(o, scale(add(U, V), 0.5));
    if (!facesCam(cs, mid, n)) continue;
    const world = quad(o, U, V, 0, 1, 0, 1);
    const pts = polyPts(cs, world);
    if (!pts) continue;
    const lit = b.glow ? b.color : lightFace(b.color, n, env);
    const fill = env.fog ? mixHex(lit, env.fog.color, fog) : lit;
    const shape = <polygon points={pts} fill={fill} stroke={T.outline} strokeWidth={sw} strokeLinejoin="round" />;
    out.push(b.tex && sw > 1.6 ? <TexOver key={r.name} seed={key.length + r.name.length} shape={shape} layers={["plaster", "slab"]} tf={texTf(cs, world)} /> : <g key={r.name}>{shape}</g>);
    if (b.win && r.name !== "top" && r.name !== "bot") {
      const { rows, cols, color } = b.win;
      const litW = dot(norm(n), env.light) > 0.02;
      const wc0 = litW ? mixHex(color, C.sunLight, 0.35) : mixHex(color, C.shadeCool, 0.3);
      const wc = env.fog ? mixHex(wc0, env.fog.color, fog) : wc0;
      for (let i = 0; i < rows; i++)
        for (let j = 0; j < cols; j++) {
          const u0 = (j + 0.22) / cols;
          const v0 = 0.06 + (i * 0.9) / rows;
          const wp = polyPts(cs, quad(o, U, V, u0, u0 + 0.56 / cols, v0, v0 + 0.5 / rows));
          if (wp) out.push(<polygon key={`${r.name}${i}-${j}`} points={wp} fill={(i * 7 + j * 3) % 9 === 0 ? mixHex(wc, "#FFFFFF", 0.5) : wc} stroke={T.outline} strokeWidth={sw * 0.5} />);
        }
    }
  }
  return { d, el: <g key={key} opacity={b.opacity ?? 1}>{out}</g> };
};
export const flat = (cs: CamSpace, pts: V3[], fill: string, key: string, stroke = 0, opacity = 1) => {
  const p = polyPts(cs, pts);
  return p ? <polygon key={key} points={p} fill={fill} stroke={stroke ? T.outline : "none"} strokeWidth={stroke} strokeLinejoin="round" opacity={opacity} /> : null;
};
export const rectY = (x0: number, x1: number, z0: number, z1: number, y = 0) => [v(x0, y, z0), v(x1, y, z0), v(x1, y, z1), v(x0, y, z1)];
/** A flat polygon as a sortable node (decals, screens, signs standing in the room). */
export const flatNode = (cs: CamSpace, pts: V3[], fill: string, key: string, stroke = 0, opacity = 1): Node | null => {
  const el = flat(cs, pts, fill, key, stroke, opacity);
  if (!el) return null;
  const c = pts.reduce((a, p) => add(a, scale(p, 1 / pts.length)), v(0, 0, 0));
  return { d: depthOf(cs, c), el };
};
/** Cast shadow of any convex solid on a floor at `gy`, along the key light. */
export const castShadow = (cs: CamSpace, env: Env, pts: V3[], key: string, gy = 0, opacity = 0.26) => {
  const L = env.light;
  const onGround = pts.map((p) => (p.y - gy <= 0.01 ? v(p.x, gy + 0.02, p.z) : v(p.x - (L.x * (p.y - gy)) / L.y, gy + 0.02, p.z - (L.z * (p.y - gy)) / L.y)));
  return flat(cs, hullXZ(onGround).map((p) => v(p.x, gy + 0.02, p.z)), C.groundShadow, key, 0, opacity);
};

// ---- people ----
/**
 * How a cast drawing should show itself to this camera. `turn` is +1 facing the camera, -1 facing away, 0 in
 * profile; `flip` is true when its facing direction runs toward screen left (art is drawn facing right).
 */
export interface CastView {
  x: number;
  y: number;
  scale: number;
  flip: boolean;
  back: boolean;
  turn: number;
  view: "front" | "side" | "back";
}
export interface CastSpec {
  /** Real height in metres of the drawing's `units` (feet at y = 0, top at y = -units). */
  heightM: number;
  units: number;
  draw: (v: CastView) => React.ReactNode;
  /** |turn| below this shows the profile view (default 0.45). */
  sideBelow?: number;
}
/**
 * Any channel's cast as a billboard in the world: GWI's faceless figures, Cerita's children and animals, or any
 * per-video drawing. The drawing gets the view to show (front, side or back) and its screen flip, so casts with
 * only a profile still turn the right way, and casts with front and back art show them.
 *
 * Pass `was`, the cast's facing one frame earlier (`lanaAt(f - 1).face`), for a card turn: while the facing
 * changes, the figure narrows toward the angle where the drawing swaps, so the swap is not a one-frame pop.
 * Without `was`, or while the facing is still, nothing changes. Turn a facing with `faceTurn` over 8+ frames.
 */
export const actor = (cs: CamSpace, pos: V3, face: Facing, cast: CastSpec, key: string, ghost = 1, was?: Facing): Node | null => {
  const foot = project(cs, pos);
  if (!foot) return null;
  const head = project(cs, v(pos.x, pos.y + cast.heightM, pos.z));
  const sd = (cs.cam.f * cast.heightM) / foot.z / cast.units;
  if (sd < 0.004 || foot.y < -600 || foot.y > H + 1600 || foot.x < -900 || foot.x > W + 900) return null;
  let s = sd;
  let ang = 0;
  if (head) {
    const dx = head.x - foot.x;
    const dy = head.y - foot.y;
    s = Math.max(sd * 0.45, Math.hypot(dx, dy) / cast.units);
    ang = (Math.atan2(dx, -dy) * 180) / Math.PI;
  }
  const toC = norm(v(cs.cam.pos.x - pos.x, 0, cs.cam.pos.z - pos.z));
  const fl = Math.hypot(face.x, face.z) || 1;
  const turn = (face.x * toC.x + face.z * toC.z) / fl;
  const ahead = project(cs, v(pos.x + (face.x / fl) * 0.5, pos.y, pos.z + (face.z / fl) * 0.5));
  const flip = !!ahead && ahead.x < foot.x - 0.5;
  const side = cast.sideBelow ?? 0.45;
  const view = viewOf(turn, side);
  const wl = was ? Math.hypot(was.x, was.z) || 1 : 1;
  const width = turnSquash(turn, was ? (was.x * toC.x + was.z * toC.z) / wl : null, side);
  const lean = Math.abs(ang) > 0.5 ? `rotate(${ang.toFixed(2)} ${foot.x.toFixed(1)} ${foot.y.toFixed(1)})` : undefined;
  // the squash sits inside the lean, about the foot, so the figure narrows along its own width
  const squash = width < 1 ? `translate(${foot.x.toFixed(1)} 0) scale(${width.toFixed(3)} 1) translate(${(-foot.x).toFixed(1)} 0)` : undefined;
  return {
    d: foot.z,
    el: (
      <g key={key} opacity={ghost} transform={lean && squash ? `${lean} ${squash}` : lean ?? squash}>
        {cast.draw({ x: foot.x, y: foot.y, scale: s, flip, back: turn < 0, turn, view })}
      </g>
    ),
  };
};

/** Contact shadow plus a short cast shadow along the key light, on the floor under a figure. */
export const feetShadow = (cs: CamSpace, env: Env, p: V3, key: string, castLen = 1.5) => {
  const ring = (cx: number, cz: number, rx: number, rz: number, rot: number) =>
    Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      const lx = Math.cos(a) * rx;
      const lz = Math.sin(a) * rz;
      return v(cx + lx * Math.cos(rot) - lz * Math.sin(rot), p.y + 0.02, cz + lx * Math.sin(rot) + lz * Math.cos(rot));
    });
  const sx = -env.light.x / env.light.y;
  const sz = -env.light.z / env.light.y;
  const L = castLen * Math.hypot(sx, sz);
  const rot = Math.atan2(sz, sx);
  return (
    <g key={key}>
      {L > 0.05 && flat(cs, ring(p.x + Math.cos(rot) * L * 0.5, p.z + Math.sin(rot) * L * 0.5, L * 0.5, 0.22, rot), C.groundShadow, `${key}c`, 0, 0.22)}
      {flat(cs, ring(p.x, p.z, 0.36, 0.26, 0), C.groundShadow, `${key}o`, 0, 0.38)}
    </g>
  );
};

// ======================================================================== frame renderer
// Depth-of-field blur comes in 0.5 px steps up to 15 px, so a blur that changes over a move does not jump
// (nodes with the same step still share one filtered group).
export const BLUR_STEP = 0.5;
export const BLUR_LEVELS = Array.from({ length: 31 }, (_, i) => i * BLUR_STEP);
export const quantBlur = (b: number) => Math.min(15, Math.max(0, Math.round(b / BLUR_STEP) * BLUR_STEP));

export interface PovFrameProps {
  /** Sorted far -> near. */
  nodes: Node[];
  ground: React.ReactNode[];
  /** Background fill (colour or url(#pov-sky)). */
  background: string;
  groundBlur: number;
  shot: { dof: number; focus: number };
  fz: number;
  mb: { mx: number; my: number };
  mood: MoodKey[];
  lights: GlowLight[];
  rays: RayLight[];
  beats: LightBeat[];
  /** Screen-space overlay above the grade (rings, tags, chips). */
  overlay?: React.ReactNode;
  /** Extra <defs> (gradients for this set). */
  defs?: React.ReactNode;
}
export const PovFrame: React.FC<PovFrameProps> = ({ nodes, ground, background, groundBlur, shot, fz, mb: { mx, my }, mood, lights, rays, beats, overlay, defs }) => {
  // depth of field: consecutive nodes (painter order) with the same blur and frost share one group
  const runs: { blur: number; kamu: boolean; els: React.ReactNode[] }[] = [];
  for (const n of nodes) {
    const raw = n.d >= 1e5 ? shot.dof : shot.dof * Math.abs(1 - shot.focus / Math.max(0.3, n.d)) * (n.d < shot.focus ? 1.6 : 1);
    const blur = quantBlur(Math.min(15, raw));
    const kamu = !!n.kamu && fz > 0.01;
    const last = runs[runs.length - 1];
    if (last && last.blur === blur && last.kamu === kamu) last.els.push(n.el);
    else runs.push({ blur, kamu, els: [n.el] });
  }
  const frost = frostFilter(fz);
  const mbOn = mx > 0.3 || my > 0.3;
  return (
    <TextureProvider on ink={T.outline}>
      <CineScene keys={[]} lighting={{ mood, lights, rays, beats }}>
        <AbsoluteFill>
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute" }}>
            <defs>
              <linearGradient id="pov-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={C.skyTop} />
                <stop offset="1" stopColor={C.skyLow} />
              </linearGradient>
              <filter id="pov-soft" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation={18} />
              </filter>
              {BLUR_LEVELS.filter((b) => b > 0).map((b) => (
                <filter key={b} id={`pov-dof-${b}`} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
                  <feGaussianBlur stdDeviation={b} edgeMode="duplicate" />
                </filter>
              ))}
              {mbOn && (
                <filter id="pov-mb" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
                  <feGaussianBlur stdDeviation={`${mx.toFixed(2)} ${my.toFixed(2)}`} edgeMode="duplicate" />
                </filter>
              )}
              {defs}
            </defs>
            <g filter={mbOn ? "url(#pov-mb)" : undefined}>
              <g style={frost ? { filter: frost } : undefined}>
                <rect width={W} height={H} fill={background} />
                <g filter={groundBlur ? `url(#pov-dof-${groundBlur})` : undefined}>{ground}</g>
              </g>
              {runs.map((r, ri) => (
                <g key={ri} style={r.kamu || !frost ? undefined : { filter: frost }}>
                  <g filter={r.blur > 0 ? `url(#pov-dof-${r.blur})` : undefined}>{r.els}</g>
                </g>
              ))}
            </g>
          </svg>
        </AbsoluteFill>
        {fz > 0.001 && <AbsoluteFill style={{ background: `radial-gradient(90% 70% at 50% 45%, transparent 40%, ${C.freeze} 140%)`, opacity: 0.55 * fz, mixBlendMode: "screen" }} />}
      </CineScene>
      {overlay && (
        <AbsoluteFill>
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute" }}>
            {overlay}
          </svg>
        </AbsoluteFill>
      )}
    </TextureProvider>
  );
};

/** The freeze ring around kamu's head. */
export const Ring: React.FC<{ p: number; x: number; y: number }> = ({ p, x, y }) => {
  if (p <= 0 || p >= 1) return null;
  const r = 40 + p * 2100;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={C.freeze} strokeWidth={30 * (1 - p) + 4} opacity={0.75 * (1 - p)} />
      <circle cx={x} cy={y} r={r * 0.82} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.5 * (1 - p)} />
    </g>
  );
};

// ======================================================================== round things and clocks
/** World clock that stops inside freeze windows. */
export const frozenClock = (windows: [number, number][]) => (f: number) => f - windows.reduce((s, [a, b]) => s + Math.max(0, Math.min(f, b) - a), 0);
export const ringPts = (c: V3, r: number, seg = 16, a0 = 0) => Array.from({ length: seg }, (_, i) => v(c.x + Math.cos(a0 + (i / seg) * Math.PI * 2) * r, c.y, c.z + Math.sin(a0 + (i / seg) * Math.PI * 2) * r));
const hull2 = (pts: { x: number; y: number }[]) => {
  const p = [...pts].sort((a, b) => a.x - b.x || a.y - b.y);
  const cr = (o: { x: number; y: number }, a: { x: number; y: number }, b: { x: number; y: number }) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lo: typeof p = [];
  for (const q of p) {
    while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop();
    lo.push(q);
  }
  const up: typeof p = [];
  for (let i = p.length - 1; i >= 0; i--) {
    const q = p[i];
    while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop();
    up.push(q);
  }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
};
/** Upright cylinder (chip stacks, stools, the roulette wheel, a rim): side as a screen hull, top or bottom cap. */
export const cylinder = (cs: CamSpace, env: Env, c: V3, r: number, y0: number, y1: number, color: string, key: string, o: { top?: string; seg?: number; line?: number; glow?: boolean } = {}): Node | null => {
  const seg = o.seg ?? 16;
  const bot = ringPts(v(c.x, y0, c.z), r, seg);
  const top = ringPts(v(c.x, y1, c.z), r, seg);
  const pb = bot.map((p) => project(cs, p));
  const pt = top.map((p) => project(cs, p));
  if (pb.some((p) => !p) || pt.some((p) => !p)) return null;
  const d = depthOf(cs, v(c.x, (y0 + y1) / 2, c.z));
  const sw = strokeAt(cs, d) * (o.line ?? 1);
  const side = hull2([...pb, ...pt] as { x: number; y: number }[]);
  const toCam = norm(v(cs.cam.pos.x - c.x, 0, cs.cam.pos.z - c.z));
  const sideFill = o.glow ? color : lightFace(color, toCam, env);
  const above = cs.cam.pos.y > y1;
  const cap = above ? top : cs.cam.pos.y < y0 ? bot : null;
  const capCol = o.top ?? color;
  return {
    d,
    el: (
      <g key={key}>
        <polygon points={side.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")} fill={sideFill} stroke={T.outline} strokeWidth={sw} strokeLinejoin="round" />
        {cap && flat(cs, cap, o.glow ? capCol : lightFace(capCol, v(0, above ? 1 : -1, 0), env), `${key}c`, sw)}
      </g>
    ),
  };
};
/** Rotate points about a horizontal axis through `base` so the top tips `deg` toward the horizontal direction d. */
export const tipXf = (base: V3, deg: number, dx: number, dz: number) => {
  const a = (deg * Math.PI) / 180;
  const ca = Math.cos(a);
  const sa = Math.sin(a);
  const l = Math.hypot(dx, dz) || 1;
  const ux = dx / l;
  const uz = dz / l;
  return (p: V3) => {
    const rx = p.x - base.x;
    const ry = p.y - base.y;
    const rz = p.z - base.z;
    const al = rx * ux + rz * uz;
    const px = rx - al * ux;
    const pz = rz - al * uz;
    const al2 = al * ca + ry * sa;
    const y2 = -al * sa + ry * ca;
    return v(base.x + px + ux * al2, base.y + y2, base.z + pz + uz * al2);
  };
};

/** SVG matrix mapping unit coords (u right, v down) onto the projected world quad o + U*u + V*v (affine approx). */
export const affineTo = (cs: CamSpace, o: V3, U: V3, V: V3) => {
  const p0 = project(cs, o);
  const p1 = project(cs, add(o, U));
  const p3 = project(cs, add(o, V));
  if (!p0 || !p1 || !p3) return null;
  return `matrix(${(p1.x - p0.x).toFixed(3)} ${(p1.y - p0.y).toFixed(3)} ${(p3.x - p0.x).toFixed(3)} ${(p3.y - p0.y).toFixed(3)} ${p0.x.toFixed(2)} ${p0.y.toFixed(2)})`;
};
/** A 2D sprite (drawn standing on y = 0, `units` tall) as a billboard between its projected base and top. */
export const sprite = (cs: CamSpace, base: V3, heightM: number, units: number, key: string, draw: React.ReactNode): Node | null => {
  const a = project(cs, base);
  const b = project(cs, v(base.x, base.y + heightM, base.z));
  if (!a || !b) return null;
  const s = Math.hypot(b.x - a.x, b.y - a.y) / units;
  const ang = (Math.atan2(b.x - a.x, -(b.y - a.y)) * 180) / Math.PI;
  return { d: a.z, el: <g key={key} transform={`translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${s.toFixed(4)})`}>{draw}</g> };
};
