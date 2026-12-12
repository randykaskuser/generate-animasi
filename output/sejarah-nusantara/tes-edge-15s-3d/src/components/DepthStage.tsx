import React, { createContext, useContext, useId } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { EASES, MoveEase, hash, wobble } from "./Cinema";

/**
 * Depth stage (all channels): one perspective camera shared by N art planes, so every camera move gives parallax.
 *
 * Keys are a superset of Cinema.tsx `CineKey` (`at` in frames, `cx`/`cy`/`zoom` framing the focal plane, `roll`,
 * `ease`), plus one optional field, `lens`:
 * - `zoom` is how big the focal plane (depth 1, where the actors stand) is on screen, exactly as in CineLayer.
 * - `lens` is the focal length (default the stage `lens`, 1). The camera distance follows from both:
 *   dolly = 1 - lens / zoom. So a key that only changes `zoom` is a physical dolly (the camera moves; near planes
 *   grow faster than far ones), and a key that changes `lens` at the same `zoom` is a dolly zoom (subject fixed,
 *   background swells when lens grows, foreground shrinks).
 *
 * A plane at depth `k` (1 = focal plane, 6 = six times as far, 0.6 = foreground) is drawn in its own coordinates,
 * authored as seen from the camera parked at the plane's `anchor` with zoom = lens. Its screen scale is
 * lens * k / (k - dolly) and it pans 1/k as far as the camera. A plane the camera has passed fades out.
 *
 * Everything is derived from `useCurrentFrame()` in `<DepthStage>`, so renders are deterministic.
 */

const W = 1080;
const H = 1920;

export interface DepthKey {
  at: number;
  cx: number;
  cy: number;
  zoom: number;
  roll?: number;
  ease?: MoveEase;
  /** Focal length. Changing it at constant zoom is a dolly zoom. Default: the stage lens. */
  lens?: number;
}

export interface DepthCam {
  cx: number;
  cy: number;
  zoom: number;
  lens: number;
  roll: number;
  /** Camera travel towards the focal plane, in focal-distance units (negative = pulled back). */
  dolly: number;
}

export interface Anchor {
  x: number;
  y: number;
}

export interface DepthCameraOptions {
  lens?: number;
  /** Handheld drift in px (4 calm, 10 nervous). */
  drift?: number;
  /** Frames where an impact lands: a short decaying shake. */
  impacts?: number[];
  impactStrength?: number;
}

const logLerp = (a: number, b: number, p: number) => Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * p);

const sample = (keys: DepthKey[], frame: number, lens0: number) => {
  const pick = (k: DepthKey) => ({ cx: k.cx, cy: k.cy, zoom: k.zoom, lens: k.lens ?? lens0, roll: k.roll ?? 0 });
  if (keys.length === 0) return { cx: W / 2, cy: H / 2, zoom: 1, lens: lens0, roll: 0 };
  if (frame <= keys[0].at) return pick(keys[0]);
  const last = keys[keys.length - 1];
  if (frame >= last.at) return pick(last);
  let i = 0;
  while (i < keys.length - 2 && frame >= keys[i + 1].at) i += 1;
  const a = pick(keys[i]);
  const b = pick(keys[i + 1]);
  const span = Math.max(1e-6, keys[i + 1].at - keys[i].at);
  const p = EASES[keys[i + 1].ease ?? "glide"](Math.min(1, Math.max(0, (frame - keys[i].at) / span)));
  const lerp = (x: number, y: number) => x + (y - x) * p;
  return { cx: lerp(a.cx, b.cx), cy: lerp(a.cy, b.cy), zoom: logLerp(a.zoom, b.zoom, p), lens: logLerp(a.lens, b.lens, p), roll: lerp(a.roll, b.roll) };
};

/** Camera at a frame (fractional frames are fine). */
export const depthCameraAt = (keys: DepthKey[], frame: number, o: DepthCameraOptions = {}): DepthCam => {
  const s = sample(keys, frame, o.lens ?? 1);
  let { cx, cy, zoom, roll } = s;
  const drift = o.drift ?? 0;
  if (drift > 0) {
    cx += (wobble(frame, 1.7) * drift) / zoom;
    cy += (wobble(frame, 5.3) * drift * 0.8) / zoom;
    roll += wobble(frame, 9.1) * drift * 0.04;
  }
  for (const at of o.impacts ?? []) {
    const t = frame - at;
    if (t < 0 || t > 18) continue;
    const amp = (o.impactStrength ?? 22) * Math.exp(-t / 4.5);
    cx += (Math.sin(t * 2.1) * amp) / zoom;
    cy += (Math.cos(t * 2.7) * amp * 0.7) / zoom;
    roll += Math.sin(t * 1.7) * amp * 0.03;
  }
  const r = Math.abs((roll * Math.PI) / 180);
  const cover = r > 0 ? Math.cos(r) + (H / W) * Math.sin(r) * 0.35 : 1;
  return { cx, cy, zoom: zoom * cover, lens: s.lens * cover, roll, dolly: 1 - s.lens / zoom };
};

/** Camera-to-plane distance below which a plane is hidden (the camera has passed it). */
const NEAR = 0.06;

export interface PlaneView {
  /** Screen scale of the plane. */
  s: number;
  /** Plane point at the screen centre. */
  cx: number;
  cy: number;
  /** Camera-to-plane distance (focal plane at rest = 1). */
  dist: number;
}

export const planeView = (cam: DepthCam, k: number, anchor: Anchor): PlaneView => {
  const dist = k - cam.dolly;
  const s = dist > NEAR ? (cam.lens * k) / dist : (cam.lens * k) / NEAR;
  return { s, cx: anchor.x + (cam.cx - anchor.x) / k, cy: anchor.y + (cam.cy - anchor.y) / k, dist };
};

const rot = (x: number, y: number, deg: number): [number, number] => {
  if (!deg) return [x, y];
  const a = (deg * Math.PI) / 180;
  const dx = x - W / 2;
  const dy = y - H / 2;
  return [W / 2 + dx * Math.cos(a) - dy * Math.sin(a), H / 2 + dx * Math.sin(a) + dy * Math.cos(a)];
};

/** Plane point -> screen point. Use for labels and sparkles drawn over the stage. */
export const projectPoint = (cam: DepthCam, x: number, y: number, k = 1, anchor: Anchor = { x: 0, y: 0 }): [number, number] => {
  const v = planeView(cam, k, anchor);
  return rot(W / 2 + (x - v.cx) * v.s, H / 2 + (y - v.cy) * v.s, cam.roll);
};

/** Screen point -> plane point. */
export const unprojectPoint = (cam: DepthCam, sx: number, sy: number, k = 1, anchor: Anchor = { x: 0, y: 0 }): [number, number] => {
  const [x, y] = rot(sx, sy, -cam.roll);
  const v = planeView(cam, k, anchor);
  return [v.cx + (x - W / 2) / v.s, v.cy + (y - H / 2) / v.s];
};

/** A point on one plane, expressed on another plane so it lines up on screen this frame (hand-offs between depths). */
export const reproject = (cam: DepthCam, x: number, y: number, from: { k: number; anchor: Anchor }, to: { k: number; anchor: Anchor }): [number, number] => {
  const [sx, sy] = projectPoint(cam, x, y, from.k, from.anchor);
  return unprojectPoint(cam, sx, sy, to.k, to.anchor);
};

const planeTransform = (cam: DepthCam, v: PlaneView) =>
  `rotate(${cam.roll.toFixed(3)} ${W / 2} ${H / 2}) translate(${(W / 2 - v.cx * v.s).toFixed(2)} ${(H / 2 - v.cy * v.s).toFixed(2)}) scale(${v.s.toFixed(4)})`;

interface StageCtx {
  cam: DepthCam;
  prev: DepthCam;
  anchor: Anchor;
  focus: number;
  dof: number;
  motionBlur: boolean;
  frame: number;
}
const Ctx = createContext<StageCtx | null>(null);

/** Current stage camera, for overlays inside a `<DepthStage>`. */
export const useDepthCamera = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useDepthCamera must be used inside <DepthStage>");
  return c;
};

export interface DepthStageProps extends DepthCameraOptions {
  keys: DepthKey[];
  /** Default anchor for planes: where the planes line up as authored. Put it near the middle of the set. */
  anchor: Anchor;
  /** Depth in focus (default 1). */
  focus?: number;
  /** Depth-of-field blur in px per doubling of distance from `focus`. 0 = all sharp. */
  dof?: number;
  /** Directional blur from each plane's own screen speed. Default true. */
  motionBlur?: boolean;
  /** Overrides the computed camera (e.g. a camera solved once at the composition root). */
  cam?: DepthCam;
  children: React.ReactNode;
}

export const DepthStage: React.FC<DepthStageProps> = ({ keys, anchor, focus = 1, dof = 0, motionBlur = true, cam: given, children, ...o }) => {
  const frame = useCurrentFrame();
  const cam = given ?? depthCameraAt(keys, frame, o);
  const prev = depthCameraAt(keys, frame - 1, o);
  return (
    <Ctx.Provider value={{ cam, prev, anchor, focus, dof, motionBlur, frame }}>
      <AbsoluteFill style={{ overflow: "hidden" }}>{children}</AbsoluteFill>
    </Ctx.Provider>
  );
};

const MB_GAIN = 0.2;
const MB_MAX = 24;

export interface DepthPlaneProps {
  /** Depth: 1 focal plane, >1 behind it, <1 in front of it. */
  k: number;
  anchor?: Anchor;
  opacity?: number;
  /** Extra blur in px. */
  blur?: number;
  /** Fades the plane out as the camera nears it: [hidden at, full at] camera distance. Default [0.08, 0.3]. */
  nearFade?: [number, number];
  style?: React.CSSProperties;
  children: React.ReactNode;
}

/** One art plane. Draw its content in plane coordinates (SVG). */
export const DepthPlane: React.FC<DepthPlaneProps> = ({ k, anchor, opacity = 1, blur = 0, nearFade = [0.08, 0.3], style, children }) => {
  const c = useDepthCamera();
  const id = useId().replace(/:/g, "");
  const a = anchor ?? c.anchor;
  const v = planeView(c.cam, k, a);
  const near = interpolate(v.dist, nearFade, [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const op = opacity * near;
  if (op <= 0.002) return null;
  // screen speed of the plane point now at the screen centre
  const [px, py] = projectPoint(c.prev, v.cx, v.cy, k, a);
  const vx = W / 2 - px;
  const vy = H / 2 - py;
  const base = c.dof * Math.abs(Math.log2(k / c.focus)) + blur;
  const mx = c.motionBlur ? Math.min(MB_MAX, Math.max(0, Math.abs(vx) - 6) * MB_GAIN) : 0;
  const my = c.motionBlur ? Math.min(MB_MAX, Math.max(0, Math.abs(vy) - 6) * MB_GAIN) : 0;
  const sx = base + mx;
  const sy = base + my;
  const blurred = sx > 0.3 || sy > 0.3;
  return (
    <AbsoluteFill style={{ opacity: op, ...style }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", overflow: "hidden" }}>
        {blurred && (
          <defs>
            <filter id={`dp-${id}`} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
              <feGaussianBlur stdDeviation={`${sx.toFixed(2)} ${sy.toFixed(2)}`} edgeMode="duplicate" />
            </filter>
          </defs>
        )}
        <g filter={blurred ? `url(#dp-${id})` : undefined}>
          <g transform={planeTransform(c.cam, v)}>{children}</g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- named moves (about 2 s each, land them on a beat)

type Frame = { cx: number; cy: number; zoom: number; roll?: number };

/** Pull back to reveal: physical dolly out from a close framing to a wide one (near planes rush out of frame). */
export const pullBack = (at: number, dur: number, from: Frame, to: Frame, ease: MoveEase = "settle"): DepthKey[] => [
  { at, ...from, ease: "linear" },
  { at: at + dur, ...to, ease },
];

/** Push in: physical dolly towards a subject. */
export const pushIn = (at: number, dur: number, from: Frame, to: Frame, ease: MoveEase = "glide"): DepthKey[] => pullBack(at, dur, from, to, ease);

/**
 * Dolly zoom: the focal plane keeps its size while the camera pulls back and the lens lengthens, so the
 * background swells (lensTo > lensFrom) or recedes (lensTo < lensFrom). Needs far art visible behind the subject.
 */
export const dollyZoom = (at: number, dur: number, f: Frame, lensFrom = 1, lensTo = 2.2, ease: MoveEase = "glide"): DepthKey[] => [
  { at, ...f, lens: lensFrom, ease: "linear" },
  { at: at + dur, ...f, lens: lensTo, ease },
];

/** Crane: the camera rises (or drops) from one height to another, with an optional push. */
export const crane = (at: number, dur: number, from: Frame, to: Frame, ease: MoveEase = "glide"): DepthKey[] => pullBack(at, dur, from, to, ease);

/** Land: a fast move that overshoots into the final framing. Pair it with a `<LandBloom at={landAt}>`. */
export const land = (at: number, dur: number, to: Frame, ease: MoveEase = "settle"): DepthKey[] => [{ at: at + dur, ...to, ease }];

// ---------------------------------------------------------------- light beats

/** White bloom with a star glint, for the frame a move lands. Screen space, mount above the stage. */
export const LandBloom: React.FC<{ at: number; length?: number; x?: number; y?: number; color?: string; strength?: number }> = ({ at, length = 24, x = W / 2, y = H * 0.42, color = "#FFF7E0", strength = 1 }) => {
  const frame = useCurrentFrame();
  const t = (frame - at) / length;
  if (t < -0.25 || t > 1) return null;
  const up = interpolate(t, [-0.25, 0], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const down = interpolate(t, [0, 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const k = Math.min(up, down) ** 1.4 * strength;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen" }}>
      <AbsoluteFill style={{ background: `radial-gradient(70% 50% at ${(x / W) * 100}% ${(y / H) * 100}%, ${color} 0%, transparent 70%)`, opacity: k * 0.9 }} />
      <AbsoluteFill style={{ background: color, opacity: k * 0.35 }} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g transform={`translate(${x} ${y}) rotate(${t * 20})`} opacity={k}>
          {[0, 45, 90, 135].map((r, i) => (
            <ellipse key={r} rx={i % 2 ? 260 : 560} ry={i % 2 ? 5 : 9} fill={color} transform={`rotate(${r})`} />
          ))}
          <circle r={70} fill={color} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- ambient life (draw inside a plane, plane coordinates)

/** Lamp/candle/screen flicker multiplier around 1 (amount 0..1). */
export const flicker = (frame: number, seed = 0, amount = 0.3) =>
  1 - amount * 0.5 * (1 + Math.sin(frame * 0.9 + seed)) * 0.5 * (1 + Math.sin(frame * 0.37 + seed * 3));

/** Window lights that blink on and off slowly. Returns 0..1. */
export const twinkle = (frame: number, i: number, rate = 1) => 0.55 + 0.45 * Math.sin(frame / (23 / rate) + hash(i) * 40) * Math.sin(frame / (61 / rate) + i);

/** Birds crossing a band of the sky, looping. */
export const Birds: React.FC<{ x: number; y: number; w: number; h: number; count?: number; size?: number; color?: string; speed?: number; seed?: number }> = ({ x, y, w, h, count = 5, size = 14, color = "#2A2238", speed = 1.6, seed = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const r = hash(i * 3.1 + seed);
        const travel = w + 200;
        const bx = x - 100 + ((frame * speed * (0.7 + r * 0.6) + r * travel) % travel);
        const by = y + hash(i * 7.7 + seed) * h + Math.sin(frame / 20 + i) * 10;
        const flap = Math.sin(frame * 0.45 + i * 1.3);
        const s = size * (0.7 + hash(i * 1.9 + seed) * 0.6);
        return <path key={i} d={`M ${-s} ${-flap * s * 0.5} Q ${-s / 2} ${-s * 0.55 * flap - 2} 0 0 Q ${s / 2} ${-s * 0.55 * flap - 2} ${s} ${-flap * s * 0.5}`} transform={`translate(${bx} ${by})`} fill="none" stroke={color} strokeWidth={size / 5} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** Floating dust motes in a box. */
export const Motes: React.FC<{ x: number; y: number; w: number; h: number; count?: number; color?: string; size?: number; seed?: number; opacity?: number }> = ({ x, y, w, h, count = 30, color = "#FFF1C8", size = 4, seed = 0, opacity = 0.8 }) => {
  const frame = useCurrentFrame();
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }, (_, i) => {
        const r = hash(i * 5.3 + seed);
        const mx = x + ((hash(i * 2.9 + seed) * w + Math.sin(frame / (50 + i * 3) + i) * 40) % w + w) % w;
        const my = y + ((r * h - frame * (0.2 + r * 0.4)) % h + h) % h;
        return <circle key={i} cx={mx} cy={my} r={size * (0.4 + hash(i * 8.1) * 0.8)} fill={color} opacity={0.3 + 0.7 * Math.abs(Math.sin(frame / (17 + (i % 9)) + i))} />;
      })}
    </g>
  );
};

/** Rotates its children around a pivot, like palm fronds or a hanging lamp in a breeze. */
export const Sway: React.FC<{ x: number; y: number; amp?: number; period?: number; seed?: number; children: React.ReactNode }> = ({ x, y, amp = 3, period = 90, seed = 0, children }) => {
  const frame = useCurrentFrame();
  const a = amp * (Math.sin((frame / period) * Math.PI * 2 + seed) * 0.7 + Math.sin((frame / period) * Math.PI * 4.3 + seed * 2) * 0.3);
  return <g transform={`rotate(${a.toFixed(3)} ${x} ${y})`}>{children}</g>;
};

/** Small flame with its own glow. */
export const Flame: React.FC<{ x: number; y: number; size?: number; color?: string; glow?: number; seed?: number }> = ({ x, y, size = 16, color = "#FFD27A", glow = 1, seed = 0 }) => {
  const frame = useCurrentFrame();
  const f = flicker(frame, seed, 0.35);
  const lean = Math.sin(frame / 5 + seed) * 3;
  const id = `flame-${Math.round(x)}-${Math.round(y)}`;
  return (
    <g>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={0.7} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y - size} r={size * 9 * f} fill={`url(#${id})`} opacity={glow} />
      <path d={`M ${x - size * 0.55} ${y} Q ${x - size * 0.6} ${y - size} ${x + lean} ${y - size * 2.2 * f} Q ${x + size * 0.6} ${y - size} ${x + size * 0.55} ${y} Z`} fill={color} />
      <path d={`M ${x - size * 0.25} ${y} Q ${x - size * 0.25} ${y - size * 0.6} ${x + lean * 0.5} ${y - size * 1.2 * f} Q ${x + size * 0.25} ${y - size * 0.6} ${x + size * 0.25} ${y} Z`} fill="#FFF8E6" />
    </g>
  );
};
