import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { channelAt, rampIn } from "./keyCurve";

/**
 * Cinema kit: a virtual camera with per-move easing, roll, handheld drift, impact shake,
 * depth of field and directional motion blur, plus motivated lighting (world-anchored glows and god rays,
 * dust in the beams, beat flashes and light sweeps) and a per-mood colour grade with vignette and film grain.
 *
 * Everything is driven by `useCurrentFrame()`, so renders are deterministic. Camera keys are a superset of
 * Camera.tsx `ShotKey`, so a spec written for `<Layer>` works unchanged with `<CineLayer>`.
 */

const W = 1080;
const H = 1920;

// ---------------------------------------------------------------- camera

export type MoveEase = "glide" | "snap" | "whip" | "settle" | "linear" | "cut";

export interface CineKey {
  at: number;
  cx: number;
  cy: number;
  zoom: number;
  /** Camera roll in degrees at this key (Dutch angle). Default 0. */
  roll?: number;
  /**
   * Easing of the move that ENDS at this key. Default "glide" (same curve as Camera.tsx). Two glides in a row that
   * keep going the same way do not stop at the key between them; add a hold key to make the camera rest there.
   */
  ease?: MoveEase;
}

// settle lands fast and overshoots by 3%. Its bezier alone starts at 5.6x the average speed in the first frame,
// so the first 15% of the move ramps in from rest; the landing and the overshoot are unchanged.
const settleCurve = Easing.bezier(0.22, 1.3, 0.36, 1);

export const EASES: Record<MoveEase, (t: number) => number> = {
  glide: Easing.bezier(0.33, 0, 0.67, 1),
  snap: Easing.bezier(0.7, 0, 0.2, 1),
  whip: Easing.bezier(0.9, 0, 0.1, 1),
  settle: (t) => settleCurve(rampIn(t, 0.15)),
  linear: (t) => t,
  cut: (t) => (t < 1 ? 0 : 1),
};

interface CamState {
  cx: number;
  cy: number;
  zoom: number;
  roll: number;
}

const sample = (keys: CineKey[], frame: number): CamState => {
  if (keys.length === 0) return { cx: W / 2, cy: H / 2, zoom: 1, roll: 0 };
  const first = keys[0];
  const last = keys[keys.length - 1];
  const pick = (k: CineKey): CamState => ({ cx: k.cx, cy: k.cy, zoom: k.zoom, roll: k.roll ?? 0 });
  if (frame <= first.at) return pick(first);
  if (frame >= last.at) return pick(last);
  // Two glides that meet at a key and keep going the same way pass it at speed (keyCurve.ts); every other move
  // runs on its own ease from rest to rest, exactly as before.
  const at = (value: (k: CineKey) => number) => channelAt(keys, frame, EASES, value);
  return { cx: at((k) => k.cx), cy: at((k) => k.cy), zoom: at((k) => k.zoom), roll: at((k) => k.roll ?? 0) };
};

/** Smooth pseudo-noise from incommensurate sines, in -1..1. */
export const wobble = (f: number, seed: number) =>
  (Math.sin(f * 0.031 + seed) * 0.5 + Math.sin(f * 0.057 + seed * 2.3) * 0.3 + Math.sin(f * 0.113 + seed * 4.1) * 0.2);

export interface CameraOptions {
  /** Parallax depth: 0 = infinitely far (does not move), 1 = the focal plane, >1 = foreground. */
  depth?: number;
  /** Handheld drift amplitude in px (≈ 4 calm, 10 nervous). */
  drift?: number;
  /** Frames where an impact lands: a short decaying shake. */
  impacts?: number[];
  /** Impact shake amplitude in px. */
  impactStrength?: number;
  /** Zoom that keeps growing by itself per frame (see Camera.tsx `creep`). */
  creep?: number;
}

export interface CameraFrame extends CamState {
  /** Screen-space velocity in px/frame (for motion blur). */
  vx: number;
  vy: number;
  transform: string;
}

const solve = (keys: CineKey[], frame: number, o: CameraOptions): CamState => {
  const depth = o.depth ?? 1;
  const s = sample(keys, frame);
  let cx = W / 2 + (s.cx - W / 2) * depth;
  let cy = H / 2 + (s.cy - H / 2) * depth;
  let zoom = (1 + (s.zoom - 1) * depth) * (1 + frame * (o.creep ?? 0) * depth);
  let roll = s.roll;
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
    zoom *= 1 + 0.012 * Math.exp(-t / 3);
  }
  // Rolling a 9:16 frame shows its corners; zoom just enough to keep them covered.
  const r = Math.abs((roll * Math.PI) / 180);
  if (r > 0) zoom *= Math.cos(r) + (H / W) * Math.sin(r) * 0.35;
  return { cx, cy, zoom, roll };
};

const toTransform = ({ cx, cy, zoom, roll }: CamState) =>
  `rotate(${roll.toFixed(3)} ${W / 2} ${H / 2}) translate(${(W / 2 - cx * zoom).toFixed(2)} ${(H / 2 - cy * zoom).toFixed(2)}) scale(${zoom.toFixed(4)})`;

/** Camera state at a frame, with screen velocity. Use it to place things that must stick to the world. */
export const cameraAt = (keys: CineKey[], frame: number, o: CameraOptions = {}): CameraFrame => {
  const now = solve(keys, frame, o);
  const before = solve(keys, frame - 1, o);
  // Screen motion of the frame centre; zoom alone is radial, so it does not smear in one direction.
  const vx = (before.cx - now.cx) * now.zoom;
  const vy = (before.cy - now.cy) * now.zoom;
  return { ...now, vx, vy, transform: toTransform(now) };
};

export interface CineLayerProps extends CameraOptions {
  keys: CineKey[];
  /** Depth that is in focus. Default 1 (the main action plane). */
  focus?: number;
  /** Depth-of-field blur in px per unit of depth away from `focus`. 0 = everything sharp. */
  dof?: number;
  /** Extra blur in px (focus pulls written by hand). */
  blur?: number;
  /** Directional motion blur from camera speed. Default true. */
  motionBlur?: boolean;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

const MOTION_BLUR_GAIN = 0.22;
const MOTION_BLUR_MAX = 26;

/**
 * One parallax plane, drawn as an SVG transform so deep zooms stay sharp.
 * Blur is an SVG Gaussian with separate x/y deviation, so whips smear along the move, not in a round haze.
 */
export const CineLayer: React.FC<CineLayerProps> = ({ keys, focus = 1, dof = 0, blur = 0, motionBlur = true, style, children, ...cam }) => {
  const frame = useCurrentFrame();
  const c = cameraAt(keys, frame, cam);
  const depth = cam.depth ?? 1;
  const base = Math.abs(depth - focus) * dof + blur;
  const mx = motionBlur ? Math.min(MOTION_BLUR_MAX, Math.max(0, Math.abs(c.vx) - 6) * MOTION_BLUR_GAIN) : 0;
  const my = motionBlur ? Math.min(MOTION_BLUR_MAX, Math.max(0, Math.abs(c.vy) - 6) * MOTION_BLUR_GAIN) : 0;
  const sx = base + mx;
  const sy = base + my;
  const id = `cine-blur-${Math.round(depth * 1000)}-${Math.round(focus * 100)}`;
  const blurred = sx > 0.3 || sy > 0.3;
  return (
    <AbsoluteFill style={style}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", overflow: "hidden" }}>
        {blurred && (
          <defs>
            <filter id={id} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
              <feGaussianBlur stdDeviation={`${sx.toFixed(2)} ${sy.toFixed(2)}`} edgeMode="duplicate" />
            </filter>
          </defs>
        )}
        <g filter={blurred ? `url(#${id})` : undefined}>
          <g transform={c.transform}>{children}</g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- lighting

export type MoodId = "day" | "night" | "gold" | "tension" | "aha" | "cold" | "dream" | "malam" | "subuh" | "senja";

export interface Mood {
  contrast: number;
  saturate: number;
  brightness: number;
  /** Shadow tint, blended soft-light over the whole frame. */
  shadow: string;
  shadowAmt: number;
  /** Highlight tint, blended overlay from the top-light direction. */
  highlight: string;
  highlightAmt: number;
  vignette: number;
  vignetteColor: string;
  grain: number;
}

export const MOODS: Record<MoodId, Mood> = {
  day: { contrast: 1.06, saturate: 1.1, brightness: 1.02, shadow: "#2E6C8A", shadowAmt: 0.12, highlight: "#FFE2A8", highlightAmt: 0.22, vignette: 0.28, vignetteColor: "#1B2433", grain: 0.05 },
  night: { contrast: 1.12, saturate: 1.05, brightness: 0.96, shadow: "#1A2E6B", shadowAmt: 0.3, highlight: "#FFC36B", highlightAmt: 0.22, vignette: 0.55, vignetteColor: "#070B1C", grain: 0.07 },
  gold: { contrast: 1.08, saturate: 1.18, brightness: 1.04, shadow: "#7A3B5E", shadowAmt: 0.14, highlight: "#FFB65C", highlightAmt: 0.34, vignette: 0.32, vignetteColor: "#2A140A", grain: 0.05 },
  tension: { contrast: 1.2, saturate: 0.85, brightness: 0.94, shadow: "#3B0F2A", shadowAmt: 0.32, highlight: "#FF6B4A", highlightAmt: 0.16, vignette: 0.72, vignetteColor: "#0A0306", grain: 0.09 },
  aha: { contrast: 1.1, saturate: 1.25, brightness: 1.07, shadow: "#2B5A9E", shadowAmt: 0.1, highlight: "#FFF1B8", highlightAmt: 0.4, vignette: 0.2, vignetteColor: "#1A1A2E", grain: 0.04 },
  cold: { contrast: 1.1, saturate: 0.8, brightness: 0.97, shadow: "#1F5C7A", shadowAmt: 0.3, highlight: "#CFE8FF", highlightAmt: 0.16, vignette: 0.45, vignetteColor: "#06121C", grain: 0.07 },
  dream: { contrast: 0.94, saturate: 1.12, brightness: 1.06, shadow: "#6B4FA8", shadowAmt: 0.22, highlight: "#FFD1F0", highlightAmt: 0.3, vignette: 0.4, vignetteColor: "#1C1230", grain: 0.05 },
  // Muted moods for horror and quiet stories. Low saturation, no warm top light.
  // malam: cold moonlit night, still readable.
  malam: { contrast: 1.08, saturate: 0.8, brightness: 1.08, shadow: "#16384A", shadowAmt: 0.3, highlight: "#9FC3D6", highlightAmt: 0.1, vignette: 0.42, vignetteColor: "#03080D", grain: 0.08 },
  // subuh: first light, grey-blue, no warm sky.
  subuh: { contrast: 1.04, saturate: 0.7, brightness: 0.98, shadow: "#4A6070", shadowAmt: 0.24, highlight: "#C9D6DE", highlightAmt: 0.14, vignette: 0.32, vignetteColor: "#0A1218", grain: 0.07 },
  // senja: late afternoon, a dusty amber, never a postcard sunset.
  senja: { contrast: 1.05, saturate: 0.84, brightness: 0.98, shadow: "#3A2E38", shadowAmt: 0.26, highlight: "#D9B48A", highlightAmt: 0.14, vignette: 0.4, vignetteColor: "#0C0A0C", grain: 0.07 },
};

const hexRgb = (v: string) => {
  const h = v.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const mixColor = (a: string, b: string, t: number) => {
  if (t <= 0) return a;
  if (t >= 1) return b;
  const [x, y] = [hexRgb(a), hexRgb(b)];
  return `#${x.map((c, i) => Math.round(c + (y[i] - c) * t).toString(16).padStart(2, "0")).join("")}`;
};
const mixMood = (a: Mood, b: Mood, t: number): Mood => {
  const n = (k: keyof Mood) => (a[k] as number) + ((b[k] as number) - (a[k] as number)) * t;
  return {
    contrast: n("contrast"),
    saturate: n("saturate"),
    brightness: n("brightness"),
    shadow: mixColor(a.shadow, b.shadow, t),
    shadowAmt: n("shadowAmt"),
    highlight: mixColor(a.highlight, b.highlight, t),
    highlightAmt: n("highlightAmt"),
    vignette: n("vignette"),
    vignetteColor: mixColor(a.vignetteColor, b.vignetteColor, t),
    grain: n("grain"),
  };
};

export interface MoodKey {
  at: number;
  mood: MoodId;
}

/** Mood at a frame. A list of keys cross-fades between moods (eased), e.g. night -> aha -> gold. */
export const moodAt = (mood: MoodId | MoodKey[], frame: number): Mood => {
  if (typeof mood === "string") return MOODS[mood];
  if (mood.length === 0) return MOODS.day;
  if (frame <= mood[0].at) return MOODS[mood[0].mood];
  for (let i = 0; i < mood.length - 1; i += 1) {
    const a = mood[i];
    const b = mood[i + 1];
    if (frame < b.at) {
      const t = interpolate(frame, [a.at, b.at], [0, 1], { easing: Easing.inOut(Easing.cubic) });
      return mixMood(MOODS[a.mood], MOODS[b.mood], t);
    }
  }
  return MOODS[mood[mood.length - 1].mood];
};

export interface GlowLight {
  /** World position (same coordinates as the scene art). */
  x: number;
  y: number;
  radius: number;
  color: string;
  intensity?: number;
  /** 0..1: lamp/candle/TV flicker. */
  flicker?: number;
  /** "glow" adds light (screen). "pool" warms what it falls on (soft-light). Default "glow". */
  kind?: "glow" | "pool";
  /** Frames over which the light turns on: [from, to]. */
  on?: [number, number];
}

export interface RayLight {
  /** World position of the source (window, door, sun). */
  x: number;
  y: number;
  /** Direction in degrees, 0 = right, 90 = straight down. */
  angle: number;
  length: number;
  /** Total cone width in degrees. */
  spread: number;
  count?: number;
  color: string;
  intensity?: number;
  /** Dust motes floating in the beam. Default true. */
  dust?: boolean;
  on?: [number, number];
}

export interface LightBeat {
  at: number;
  /** flash = exposure pop on a reveal; sweep = a light band crosses the frame; pulse = the vignette closes in. */
  kind: "flash" | "sweep" | "pulse";
  color?: string;
  /** Length in frames. */
  length?: number;
}

export interface SceneLighting {
  mood?: MoodId | MoodKey[];
  lights?: GlowLight[];
  rays?: RayLight[];
  beats?: LightBeat[];
}

const onAmount = (frame: number, on?: [number, number]) =>
  on ? interpolate(frame, on, [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }) : 1;

const flickerAt = (frame: number, amount: number, seed: number) =>
  1 - amount * (0.5 + 0.5 * Math.sin(frame * 0.9 + seed)) * (0.5 + 0.5 * Math.sin(frame * 0.37 + seed * 3)) * 0.6;

export const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export const Rays: React.FC<{ ray: RayLight; frame: number; index: number }> = ({ ray, frame, index }) => {
  const count = ray.count ?? 5;
  const strength = (ray.intensity ?? 0.55) * onAmount(frame, ray.on);
  if (strength <= 0.001) return null;
  const gid = `cine-ray-${index}`;
  const rad = (d: number) => (d * Math.PI) / 180;
  const sway = Math.sin(frame / 47 + index) * 1.6;
  const end = { x: ray.x + Math.cos(rad(ray.angle)) * ray.length, y: ray.y + Math.sin(rad(ray.angle)) * ray.length };
  const wedges = Array.from({ length: count }, (_, i) => {
    const share = count === 1 ? 0.5 : i / (count - 1);
    const center = ray.angle - ray.spread / 2 + share * ray.spread + sway * (0.5 + hash(i + index * 7));
    const width = (ray.spread / count) * (0.35 + hash(i * 3.3 + index) * 0.7);
    const len = ray.length * (0.75 + hash(i * 1.9 + index * 2) * 0.35);
    const a0 = rad(center - width / 2);
    const a1 = rad(center + width / 2);
    const shimmer = 0.55 + 0.45 * Math.sin(frame / (19 + i * 3) + i * 1.7 + index);
    return (
      <path
        key={i}
        d={`M${ray.x} ${ray.y} L${ray.x + Math.cos(a0) * len} ${ray.y + Math.sin(a0) * len} L${ray.x + Math.cos(a1) * len} ${ray.y + Math.sin(a1) * len} Z`}
        fill={`url(#${gid})`}
        opacity={shimmer}
      />
    );
  });
  const motes =
    ray.dust === false
      ? null
      : Array.from({ length: 34 }, (_, i) => {
          const along = 0.08 + hash(i * 5.1 + index) * 0.8;
          const side = (hash(i * 9.7 + index) - 0.5) * rad(ray.spread) * 0.8;
          const dir = rad(ray.angle) + side;
          const dist = along * ray.length;
          const floatX = Math.sin(frame / (40 + i) + i) * 18;
          const floatY = -((frame * (0.25 + hash(i) * 0.4) + i * 37) % 120) + 60;
          const tw = 0.35 + 0.65 * Math.abs(Math.sin(frame / (13 + (i % 7)) + i));
          return (
            <circle
              key={i}
              cx={ray.x + Math.cos(dir) * dist + floatX}
              cy={ray.y + Math.sin(dir) * dist + floatY}
              r={1.6 + hash(i * 2.2) * 3}
              fill={ray.color}
              opacity={tw * (1 - along) * 0.9}
            />
          );
        });
  return (
    <g opacity={strength}>
      <defs>
        <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={ray.x} y1={ray.y} x2={end.x} y2={end.y}>
          <stop offset="0" stopColor={ray.color} stopOpacity={0.95} />
          <stop offset="0.45" stopColor={ray.color} stopOpacity={0.35} />
          <stop offset="1" stopColor={ray.color} stopOpacity={0} />
        </linearGradient>
        <filter id={`${gid}-soft`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation={14} />
        </filter>
      </defs>
      <g filter={`url(#${gid}-soft)`}>{wedges}</g>
      {motes}
    </g>
  );
};

export const Glow: React.FC<{ light: GlowLight; frame: number; index: number }> = ({ light, frame, index }) => {
  const k = (light.intensity ?? 0.7) * onAmount(frame, light.on) * flickerAt(frame, light.flicker ?? 0, index * 2.7);
  if (k <= 0.001) return null;
  const gid = `cine-glow-${light.kind ?? "glow"}-${index}`;
  return (
    <g>
      <defs>
        <radialGradient id={gid}>
          <stop offset="0" stopColor={light.color} stopOpacity={1} />
          <stop offset="0.35" stopColor={light.color} stopOpacity={0.45} />
          <stop offset="1" stopColor={light.color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={light.x} cy={light.y} r={light.radius} fill={`url(#${gid})`} opacity={k} />
    </g>
  );
};

/** World-anchored light pass: rendered through the same camera as depth-1 layers, so the light stays on its lamp. */
const WorldLight: React.FC<{ keys: CineKey[]; cam: CameraOptions; blend: "screen" | "soft-light"; children: React.ReactNode }> = ({ keys, cam, blend, children }) => {
  const frame = useCurrentFrame();
  const c = cameraAt(keys, frame, cam);
  return (
    <AbsoluteFill style={{ mixBlendMode: blend, pointerEvents: "none" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", overflow: "hidden" }}>
        <g transform={c.transform}>{children}</g>
      </svg>
    </AbsoluteFill>
  );
};

const beatEnvelope = (frame: number, beat: LightBeat) => {
  const len = beat.length ?? (beat.kind === "sweep" ? 24 : beat.kind === "pulse" ? 36 : 22);
  const t = frame - beat.at;
  if (t < -3 || t > len) return 0;
  if (beat.kind === "flash") return t < 0 ? (t + 3) / 3 : Math.exp(-t / (len / 4));
  if (beat.kind === "pulse") return Math.sin(Math.PI * Math.min(1, Math.max(0, t / len)));
  return Math.min(1, Math.max(0, t / len));
};

export interface CineSceneProps {
  /** The scene's camera keys, so world lights track the set. */
  keys: CineKey[];
  lighting?: SceneLighting;
  /** Same camera options as the scene's depth-1 layer (drift, impacts) so lights do not slide. */
  camera?: CameraOptions;
  children: React.ReactNode;
}

/**
 * Wraps one scene: colour grade (contrast, saturation, split tone), world-anchored glows and god rays,
 * beat flashes/sweeps and a vignette that breathes with the mood. Mount `<FilmGrain>` once at the root.
 */
export const CineScene: React.FC<CineSceneProps> = ({ keys, lighting = {}, camera = {}, children }) => {
  const frame = useCurrentFrame();
  const mood = moodAt(lighting.mood ?? "day", frame);
  const beats = lighting.beats ?? [];
  const flash = Math.max(0, ...beats.filter((b) => b.kind === "flash").map((b) => beatEnvelope(frame, b)));
  const pulse = Math.max(0, ...beats.filter((b) => b.kind === "pulse").map((b) => beatEnvelope(frame, b)));
  const glows = (lighting.lights ?? []).filter((l) => (l.kind ?? "glow") === "glow");
  const pools = (lighting.lights ?? []).filter((l) => l.kind === "pool");
  const vignette = Math.min(0.95, mood.vignette + pulse * 0.3);
  const breathe = 1 + Math.sin(frame / 60) * 0.015;
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          filter: `contrast(${mood.contrast.toFixed(3)}) saturate(${mood.saturate.toFixed(3)}) brightness(${(mood.brightness + flash * 0.18).toFixed(3)})`,
        }}
      >
        {children}
        {pools.length > 0 && (
          <WorldLight keys={keys} cam={camera} blend="soft-light">
            {pools.map((light, i) => (
              <Glow key={i} light={light} frame={frame} index={i + 50} />
            ))}
          </WorldLight>
        )}
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: mood.shadow, opacity: mood.shadowAmt, mixBlendMode: "soft-light" }} />
      <AbsoluteFill
        style={{
          background: `radial-gradient(120% 70% at 50% 0%, ${mood.highlight} 0%, transparent 70%)`,
          opacity: mood.highlightAmt,
          mixBlendMode: "overlay",
        }}
      />
      {(glows.length > 0 || (lighting.rays ?? []).length > 0) && (
        <WorldLight keys={keys} cam={camera} blend="screen">
          {(lighting.rays ?? []).map((ray, i) => (
            <Rays key={`r${i}`} ray={ray} frame={frame} index={i} />
          ))}
          {glows.map((light, i) => (
            <Glow key={`g${i}`} light={light} frame={frame} index={i} />
          ))}
        </WorldLight>
      )}
      {beats
        .filter((b) => b.kind === "sweep")
        .map((b, i) => {
          const p = beatEnvelope(frame, b);
          if (p <= 0 || p >= 1) return null;
          const x = -60 + p * 220;
          return (
            <AbsoluteFill
              key={`s${i}`}
              style={{
                background: `linear-gradient(115deg, transparent ${x - 18}%, ${b.color ?? "#FFF4D6"} ${x}%, transparent ${x + 18}%)`,
                opacity: Math.sin(Math.PI * p) * 0.55,
                mixBlendMode: "screen",
              }}
            />
          );
        })}
      {flash > 0.001 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(60% 45% at 50% 42%, ${beats.find((b) => b.kind === "flash")?.color ?? "#FFF6D8"} 0%, transparent 75%)`,
            opacity: flash * 0.75,
            mixBlendMode: "screen",
          }}
        />
      )}
      <AbsoluteFill
        style={{
          background: `radial-gradient(${(78 / breathe).toFixed(1)}% ${(62 / breathe).toFixed(1)}% at 50% 46%, transparent 45%, ${mood.vignetteColor} 100%)`,
          opacity: vignette,
          mixBlendMode: "multiply",
        }}
      />
    </AbsoluteFill>
  );
};

/** Animated film grain. Mount once at the composition root, above scenes and below captions. */
export const FilmGrain: React.FC<{ amount?: number; mood?: MoodId | MoodKey[] }> = ({ amount, mood }) => {
  const frame = useCurrentFrame();
  const a = amount ?? (mood ? moodAt(mood, frame).grain : 0.06);
  if (a <= 0) return null;
  const seed = Math.floor(frame / 2);
  return (
    <AbsoluteFill style={{ opacity: a * 2.2, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <svg width={W / 2} height={H / 2} viewBox={`0 0 ${W / 2} ${H / 2}`} style={{ position: "absolute", width: W, height: H }}>
        <filter id={`cine-grain-${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width={W / 2} height={H / 2} filter={`url(#cine-grain-${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};
