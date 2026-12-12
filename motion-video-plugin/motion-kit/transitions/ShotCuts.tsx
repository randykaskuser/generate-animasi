/**
 * Kit transitions on a hard cut, for pictures that are drawn one frame at a time: the 3D POV engine
 * (`motion-kit/pov/`), where shots cut inside one composition, and any 2D scene that cuts between shots.
 *
 * `<TransitionSeries>` (Transitions.tsx) plays two scenes at once. A 3D story cannot: at any frame only one
 * shot exists. So a shot cut is a screen-space move around the cut frame, half before it and half after:
 *
 *   whip       the picture leaves one way with motion blur, the next shot arrives from the other side
 *   iris       the picture closes to a point, the next shot opens from the same point
 *   match-zoom the picture pushes into a point, the next shot pulls back out of it
 *   light-leak warm light crosses the cut
 *
 * Nothing is added to or taken from the timeline, so narration and sound keep their frames.
 *
 *   <ShotCuts cuts={specShotCuts(shots, fps)} frame={storyFrame} tokens={tokens} matte="#0A141C">
 *     <PovFrame ... />
 *   </ShotCuts>
 *
 * This file needs only `remotion`. Everything is driven by the frame; no CSS transition, no @keyframes.
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export type Tokens = Record<string, unknown>;
export type ShotCutType = "whip" | "iris" | "match-zoom" | "light-leak";
export type CutDirection = "left" | "right" | "up" | "down";

/** Used only when a token is missing or unreadable. */
const FALLBACK = {
  overlapFrames: 15,
  steady: [0.33, 0, 0.67, 1] as const,
  leak: ["#FFD9A0", "#FF8A4C"] as [string, string],
  matte: "#000000",
};

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
export const tokenText = (tokens: Tokens, key: string, fallback: string) => (typeof tokens[key] === "string" && tokens[key] !== "" ? (tokens[key] as string) : fallback);

/** Frames a transition lasts: the `motion.transition.overlapFrames` token. */
export const transitionFrames = (tokens: Tokens): number => {
  const n = Number(tokens["motion.transition.overlapFrames"]);
  return Number.isFinite(n) && n >= 1 ? Math.round(n) : FALLBACK.overlapFrames;
};

/** Reads an easing token written as "Easing.bezier(a, b, c, d)". Anything else gives the fallback curve. */
export const easingFromToken = (value: unknown, fallback: readonly [number, number, number, number] = FALLBACK.steady) => {
  const match = typeof value === "string" ? value.match(/bezier\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)/) : null;
  const [a, b, c, d] = match ? match.slice(1, 5).map(Number) : fallback;
  return Easing.bezier(a, b, c, d);
};

// ---------------------------------------------------------------- light leak drawing

const rand = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export interface LeakLightProps {
  /** 0 at the start of the leak, 1 at its end. It rises for the first half and fades for the second. */
  t: number;
  /** Two colours: the wide soft glow and the hot core. Defaults to `color.accent.secondary` and `color.status.warning`. */
  colors?: [string, string];
  tokens?: Tokens;
  /** Changes where the light enters and how it drifts. */
  seed?: number;
  /** Peak strength, 0 to 1. */
  intensity?: number;
}

/** The light itself, at progress `t`. `LightLeak` (Transitions.tsx) and `ShotCuts` both draw this. */
export const LeakLight: React.FC<LeakLightProps> = ({ t: raw, colors, tokens = {}, seed = 0, intensity = 0.85 }) => {
  const { width, height } = useVideoConfig();
  const t = clamp01(raw);
  const strength = intensity * Math.sin(Math.PI * t) ** 1.4;
  if (strength <= 0.002) return null;
  const [glow, core] = colors ?? [tokenText(tokens, "color.accent.secondary", FALLBACK.leak[0]), tokenText(tokens, "color.status.warning", FALLBACK.leak[1])];
  const fromLeft = rand(seed + 1) > 0.5;
  const size = Math.max(width, height);
  const blobs = [0, 1, 2].map((i) => {
    const lane = rand(seed * 7 + i * 13 + 2);
    const start = fromLeft ? -0.35 : 1.35;
    const end = fromLeft ? 0.75 + 0.5 * rand(seed + i + 5) : 0.25 - 0.5 * rand(seed + i + 5);
    const x = interpolate(t, [0, 1], [start, end], { easing: Easing.inOut(Easing.sin) }) * width;
    const y = (0.12 + 0.76 * lane + 0.05 * Math.sin(t * Math.PI * 2 + i * 2.1)) * height;
    const r = size * (0.55 - i * 0.13);
    return { x, y, r, color: i === 2 ? core : glow, alpha: i === 2 ? 0.9 : 0.6 };
  });
  return (
    <AbsoluteFill style={{ mixBlendMode: "screen", opacity: strength, pointerEvents: "none" }}>
      {blobs.map((b, i) => (
        <AbsoluteFill
          key={i}
          style={{
            opacity: b.alpha,
            background: `radial-gradient(${(b.r * 1.35).toFixed(1)}px ${(b.r * 0.42).toFixed(1)}px at ${b.x.toFixed(1)}px ${b.y.toFixed(1)}px, ${b.color} 0%, transparent 100%)`,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- shot cuts

export interface ShotCut {
  /** Frame of the hard cut: the first frame of the next shot, on the clock passed as `frame`. */
  at: number;
  type: ShotCutType;
  /** Whole length in frames, half before the cut and half after. Default: the overlap token (three times it for light-leak). */
  frames?: number;
  /** iris and match-zoom: the point the picture closes on, as a share of the frame. */
  origin?: [number, number];
  /** whip: where the picture travels. */
  direction?: CutDirection;
  /** light-leak: changes the shape of the light. */
  seed?: number;
}

/** A shot as production-spec.json writes it for `pov-3d`: `start` in seconds, `transition` = the cut out of it. */
export interface SpecShot {
  start: number;
  transition?: { type?: string; durationInFrames?: number; origin?: [number, number]; direction?: CutDirection; seed?: number };
}

const KNOWN: ShotCutType[] = ["whip", "iris", "match-zoom", "light-leak"];

/** The shot cuts a spec asks for. A shot's `transition` plays on the cut into the next shot. */
export const specShotCuts = (shots: SpecShot[], fps: number): ShotCut[] =>
  shots.flatMap((shot, i) => {
    const t = shot.transition;
    const next = shots[i + 1];
    if (!t?.type || !next || !KNOWN.includes(t.type as ShotCutType)) return [];
    return [{ at: Math.round(next.start * fps), type: t.type as ShotCutType, frames: t.durationInFrames, origin: t.origin, direction: t.direction, seed: t.seed }];
  });

export const shotCutFrames = (cut: ShotCut, tokens: Tokens = {}): number => cut.frames ?? transitionFrames(tokens) * (cut.type === "light-leak" ? 3 : 1);

/** The cut that covers a frame, with `side` (-1 before the cut, 1 after) and `p` (0 far from the cut, 1 at it). */
export const shotCutAt = (cuts: ShotCut[], frame: number, tokens: Tokens = {}) => {
  for (const cut of cuts) {
    const half = shotCutFrames(cut, tokens) / 2;
    const d = frame - cut.at;
    if (d >= -half && d < half) {
      const before = d < 0;
      // The frame just before the cut and the first frame after it are equally deep in the move.
      const p = before ? clamp01((d + half + 1) / (half + 1)) : clamp01(1 - (d + 1) / (half + 1));
      return { cut, side: before ? (-1 as const) : (1 as const), p, t: clamp01((d + half) / (half * 2)) };
    }
  }
  return null;
};

export interface ShotCutsProps {
  cuts: ShotCut[];
  /** The clock the cuts are written on (story frames). Default: the composition frame. */
  frame?: number;
  tokens?: Tokens;
  /** Colour behind the picture while it is away (whip) or closed (iris). Default: `color.background.primary`. */
  matte?: string;
  /** iris rim colour. Default: the `color.accent.secondary` token, and no rim when there is no token. Empty string = no rim. */
  rim?: string;
  /** Peak motion blur of a whip, px. */
  whipBlur?: number;
  /** How far match-zoom pushes in. */
  zoom?: number;
  children: React.ReactNode;
}

/** Wraps a picture that hard-cuts between shots and plays the kit transition around each listed cut. */
export const ShotCuts: React.FC<ShotCutsProps> = ({ cuts, frame: frameProp, tokens = {}, matte, rim, whipBlur = 46, zoom = 1.8, children }) => {
  const own = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const id = React.useId().replace(/:/g, "");
  const hit = shotCutAt(cuts, frameProp ?? own, tokens);
  const steady = easingFromToken(tokens["motion.easing.steady"]);
  const back = matte ?? tokenText(tokens, "color.background.primary", FALLBACK.matte);

  // One tree in and out of a cut, so the picture inside never remounts at the edge of a transition:
  // <matte><picture style>{children}</picture>{defs}{over}</matte>
  let picture: React.CSSProperties = {};
  let defs: React.ReactNode = null;
  let over: React.ReactNode = null;

  if (hit?.cut.type === "light-leak") {
    over = <LeakLight t={hit.t} tokens={tokens} seed={hit.cut.seed} />;
  } else if (hit?.cut.type === "whip") {
    const direction = hit.cut.direction ?? "left";
    const horizontal = direction === "left" || direction === "right";
    const sign = direction === "left" || direction === "up" ? -1 : 1;
    // Speeds up into the cut, slows down out of it: the picture is fastest and most blurred at the cut itself.
    const away = Easing.in(Easing.cubic)(hit.p);
    const offset = (hit.side < 0 ? away : -away) * sign * 100;
    const amount = whipBlur * hit.p;
    const filterId = `kit-shotwhip-${id}`;
    if (amount > 0.3) {
      defs = (
        <svg width={0} height={0} style={{ position: "absolute" }}>
          <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation={horizontal ? `${amount.toFixed(2)} 0` : `0 ${amount.toFixed(2)}`} />
          </filter>
        </svg>
      );
    }
    picture = { translate: horizontal ? `${offset.toFixed(3)}% 0` : `0 ${offset.toFixed(3)}%`, filter: amount > 0.3 ? `url(#${filterId})` : undefined };
  } else if (hit) {
    const origin = hit.cut.origin ?? [0.5, 0.5];
    const cx = origin[0] * width;
    const cy = origin[1] * height;
    if (hit.cut.type === "iris") {
      // No token and no prop means no rim: a stray yellow ring does not belong in a dark story.
      const rimColor = rim ?? tokenText(tokens, "color.accent.secondary", "");
      const rimWidth = 14;
      const reach = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy)) + rimWidth;
      const radius = reach * (1 - steady(hit.p));
      const rimOpacity = Math.sin(Math.PI * clamp01(hit.p)) * 0.9;
      picture = { clipPath: `circle(${radius.toFixed(2)}px at ${cx.toFixed(2)}px ${cy.toFixed(2)}px)` };
      if (rimColor !== "" && rimOpacity > 0.01) {
        over = (
          <AbsoluteFill
            style={{
              opacity: rimOpacity,
              mixBlendMode: "screen",
              background: `radial-gradient(circle at ${cx.toFixed(2)}px ${cy.toFixed(2)}px, transparent ${Math.max(0, radius - rimWidth * 3).toFixed(2)}px, ${rimColor} ${radius.toFixed(2)}px, transparent ${(radius + rimWidth).toFixed(2)}px)`,
            }}
          />
        );
      }
    } else {
      // match-zoom: both shots are enlarged about the shared point at the cut, so the object holds its place.
      const soft = 10 * hit.p;
      picture = {
        scale: (1 + (zoom - 1) * steady(hit.p)).toFixed(4),
        transformOrigin: `${(origin[0] * 100).toFixed(2)}% ${(origin[1] * 100).toFixed(2)}%`,
        filter: soft > 0.3 ? `blur(${soft.toFixed(2)}px)` : undefined,
      };
    }
  }

  return (
    <AbsoluteFill style={{ background: hit ? back : undefined, overflow: "hidden" }}>
      <AbsoluteFill style={picture}>{children}</AbsoluteFill>
      {defs}
      {over}
    </AbsoluteFill>
  );
};
