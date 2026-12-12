/**
 * Scene transitions for the motion kit, built on `@remotion/transitions` (`<TransitionSeries>`).
 *
 * Three presentations that replace the plain fade, and one overlay:
 *   whip       both scenes slide the same way with motion blur along the move (change of place or person)
 *   iris       the next scene opens from a point, with a soft coloured rim (reveal, focus on one object)
 *   match-zoom the camera pushes into a point both scenes share, swaps there and pulls back (match cut on one object)
 *   LightLeak  warm light crosses the cut without shortening the timeline (time passing, payoff)
 *
 * Everything is driven by the frame: no CSS transition, no @keyframes. Length and easing come from the
 * style tokens (`motion.transition.overlapFrames`, `motion.easing.steady`), colours from tokens or props.
 *
 *   const t = kitTransition("whip", tokens, { direction: "left" });
 *   <TransitionSeries>
 *     <TransitionSeries.Sequence durationInFrames={a}>...</TransitionSeries.Sequence>
 *     <TransitionSeries.Transition presentation={t.presentation} timing={t.timing} />
 *     <TransitionSeries.Sequence durationInFrames={b}>...</TransitionSeries.Sequence>
 *   </TransitionSeries>
 *
 * A transition plays both scenes at once, so the series is shorter than the sum of its scenes by the
 * transition length: use `seriesFrames()` for the composition length. An overlay does not shorten it.
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import type { TransitionPresentation, TransitionPresentationComponentProps, TransitionTiming } from "@remotion/transitions";
import { clamp01, easingFromToken, LeakLight, tokenText as text, transitionFrames } from "./ShotCuts";
import type { LeakLightProps, Tokens } from "./ShotCuts";

export { easingFromToken, transitionFrames };
export type { Tokens };

export type KitTransitionId = "whip" | "iris" | "match-zoom";

/**
 * Used only when a token is missing or unreadable. `motion.easing.whip` is an optional token that no
 * style-library file defines yet, so the whip curve below is what runs today.
 */
const FALLBACK = {
  steady: [0.33, 0, 0.67, 1] as const,
  /** Same curve as the `kinetic-whip` object motion in motion-catalog.json. */
  whip: [0.16, 1, 0.3, 1] as const,
};

/** Composition length of a TransitionSeries: scenes minus the transitions between them. */
export const seriesFrames = (sceneFrames: number[], transitions: number[] = []): number =>
  sceneFrames.reduce((sum, n) => sum + n, 0) - transitions.reduce((sum, n) => sum + n, 0);

// ---------------------------------------------------------------- whip

export type WhipDirection = "left" | "right" | "up" | "down";
export type WhipProps = {
  /** Where the picture travels. "left" = the old scene leaves to the left, the new one arrives from the right. */
  direction?: WhipDirection;
  /** Peak motion blur in px, reached mid-move. 0 turns it off. */
  blur?: number;
};

const WhipPresentation: React.FC<TransitionPresentationComponentProps<WhipProps>> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const id = React.useId().replace(/:/g, "");
  const { direction = "left", blur = 46 } = passedProps;
  const horizontal = direction === "left" || direction === "right";
  const sign = direction === "left" || direction === "up" ? -1 : 1;
  const offset = (presentationDirection === "exiting" ? presentationProgress : presentationProgress - 1) * sign * 100;
  // The blur follows the speed of the move: none at rest, most in the middle.
  const amount = blur * Math.sin(Math.PI * clamp01(presentationProgress));
  const filterId = `kit-whip-${id}`;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {amount > 0.3 ? (
        <svg width={0} height={0} style={{ position: "absolute" }}>
          <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation={horizontal ? `${amount.toFixed(2)} 0` : `0 ${amount.toFixed(2)}`} />
          </filter>
        </svg>
      ) : null}
      <AbsoluteFill
        style={{
          translate: horizontal ? `${offset.toFixed(3)}% 0` : `0 ${offset.toFixed(3)}%`,
          filter: amount > 0.3 ? `url(#${filterId})` : undefined,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const whip = (props: WhipProps = {}): TransitionPresentation<WhipProps> => ({ component: WhipPresentation, props });

// ---------------------------------------------------------------- iris

export type IrisProps = {
  /** Centre of the opening, as a share of the frame: [0.5, 0.5] is the middle. */
  origin?: [number, number];
  /** Colour of the glowing rim. Default: none. `kitTransition` fills it from `color.accent.secondary`. */
  rim?: string;
  /** Rim thickness in px. */
  rimWidth?: number;
};

const IrisPresentation: React.FC<TransitionPresentationComponentProps<IrisProps>> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const { width, height } = useVideoConfig();
  if (presentationDirection === "exiting") return <AbsoluteFill>{children}</AbsoluteFill>;
  const { origin = [0.5, 0.5], rim = "", rimWidth = 14 } = passedProps;
  const cx = origin[0] * width;
  const cy = origin[1] * height;
  // Far enough to uncover the corner furthest from the origin.
  const reach = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy)) + rimWidth;
  const radius = reach * clamp01(presentationProgress);
  const rimOpacity = Math.sin(Math.PI * clamp01(presentationProgress));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `circle(${radius.toFixed(2)}px at ${cx.toFixed(2)}px ${cy.toFixed(2)}px)` }}>{children}</AbsoluteFill>
      {rim !== "" && rimOpacity > 0.01 ? (
        <AbsoluteFill
          style={{
            opacity: rimOpacity,
            mixBlendMode: "screen",
            background: `radial-gradient(circle at ${cx.toFixed(2)}px ${cy.toFixed(2)}px, transparent ${Math.max(0, radius - rimWidth * 3).toFixed(2)}px, ${rim} ${radius.toFixed(2)}px, transparent ${(radius + rimWidth).toFixed(2)}px)`,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

export const iris = (props: IrisProps = {}): TransitionPresentation<IrisProps> => ({ component: IrisPresentation, props });

// ---------------------------------------------------------------- match zoom

export type MatchZoomProps = {
  /** The point both scenes share (the matched object), as a share of the frame. */
  origin?: [number, number];
  /** How far the old scene is pushed in before it is gone. The new scene starts enlarged by the same factor and pulls back. */
  zoom?: number;
  /** Blur at the swap in px, which hides the moment the pictures change. */
  blur?: number;
};

const MatchZoomPresentation: React.FC<TransitionPresentationComponentProps<MatchZoomProps>> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const { origin = [0.5, 0.5], zoom = 1.8, blur = 10 } = passedProps;
  const p = clamp01(presentationProgress);
  const exiting = presentationDirection === "exiting";
  // Push into the shared point, swap while both pictures are enlarged, pull back out. Neither scene is ever
  // smaller than the frame, so no edge shows, and the old scene stays solid under the new one during the swap.
  const scale = exiting ? interpolate(p, [0, 1], [1, zoom]) : interpolate(p, [0, 1], [zoom, 1]);
  const opacity = exiting ? 1 : interpolate(p, [0.35, 0.65], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const soft = blur * Math.sin(Math.PI * p);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          scale: scale.toFixed(4),
          transformOrigin: `${(origin[0] * 100).toFixed(2)}% ${(origin[1] * 100).toFixed(2)}%`,
          opacity,
          filter: soft > 0.3 ? `blur(${soft.toFixed(2)}px)` : undefined,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const matchZoom = (props: MatchZoomProps = {}): TransitionPresentation<MatchZoomProps> => ({ component: MatchZoomPresentation, props });

// ---------------------------------------------------------------- token-driven entry point

export interface KitTransitionOptions extends WhipProps, IrisProps, MatchZoomProps {
  /** Overrides the token length for this one cut. */
  frames?: number;
}

export interface KitTransition {
  // The three presentations take different props; TransitionSeries only needs the pair to match.
  presentation: TransitionPresentation<Record<string, unknown>>;
  timing: TransitionTiming;
  /** Frames to subtract from the composition length for this cut. */
  frames: number;
}

/**
 * A transition by id, timed and coloured by the project's style tokens.
 * `tokens` is the resolved token map (`.motion/style-tokens.json`).
 */
export const kitTransition = (id: KitTransitionId, tokens: Tokens = {}, options: KitTransitionOptions = {}): KitTransition => {
  const { frames: framesOption, direction, blur, origin, rim, rimWidth, zoom } = options;
  const frames = framesOption ?? transitionFrames(tokens);
  const steady = easingFromToken(tokens["motion.easing.steady"]);
  const build = (presentation: unknown, easing: (t: number) => number): KitTransition => ({
    presentation: presentation as TransitionPresentation<Record<string, unknown>>,
    timing: linearTiming({ durationInFrames: frames, easing }),
    frames,
  });
  if (id === "whip") return build(whip({ direction, blur }), easingFromToken(tokens["motion.easing.whip"], FALLBACK.whip));
  if (id === "iris") return build(iris({ origin, rim: rim ?? text(tokens, "color.accent.secondary", ""), rimWidth }), steady);
  return build(matchZoom({ origin, zoom, blur }), steady);
};

// ---------------------------------------------------------------- light leak overlay

export type LightLeakProps = Omit<LeakLightProps, "t">;

/**
 * Warm light that crosses the cut. Put it in `<TransitionSeries.Overlay durationInFrames={...}>`,
 * or over any scene inside a `<Sequence>`. It rises for the first half of its sequence and fades for the second.
 */
export const LightLeak: React.FC<LightLeakProps> = (props) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return <LeakLight t={frame / Math.max(1, durationInFrames - 1)} {...props} />;
};

// ---------------------------------------------------------------- from production-spec.json

/** `scene.transition` in production-spec.json. `type` is a kit id, "fade", or anything older specs used. */
export interface SpecTransition {
  type?: string;
  durationInFrames?: number;
  /** iris and match-zoom: the shared point, as a share of the frame. */
  origin?: [number, number];
  /** whip: where the picture travels. */
  direction?: WhipDirection;
  /** light-leak: changes the shape of the light. */
  seed?: number;
}

export type BuiltTransition =
  | ({ kind: "transition" } & KitTransition)
  | { kind: "overlay"; frames: number; element: React.ReactElement };

/**
 * Builds the cut a spec asks for, so Root.tsx never names a transition itself:
 *
 *   const cut = specTransition(scene.transition, tokens);
 *   cut?.kind === "transition" -> <TransitionSeries.Transition presentation={cut.presentation} timing={cut.timing} />
 *   cut?.kind === "overlay"    -> <TransitionSeries.Overlay durationInFrames={cut.frames}>{cut.element}</TransitionSeries.Overlay>
 *
 * Returns null for a type the kit does not build ("cut", "none", "continuous-camera", ...): the project
 * handles those as before. An overlay does not shorten the timeline; a transition shortens it by `frames`.
 */
export const specTransition = (transition: SpecTransition | undefined, tokens: Tokens = {}): BuiltTransition | null => {
  if (!transition?.type) return null;
  // A light leak rises and fades around the cut, so it runs three times the overlap unless the spec says otherwise.
  const frames = transition.durationInFrames ?? transitionFrames(tokens) * (transition.type === "light-leak" ? 3 : 1);
  const { origin, direction, seed } = transition;
  if (transition.type === "whip" || transition.type === "iris" || transition.type === "match-zoom") {
    return { kind: "transition", ...kitTransition(transition.type, tokens, { frames, origin, direction }) };
  }
  if (transition.type === "fade") {
    return {
      kind: "transition",
      presentation: fade() as unknown as TransitionPresentation<Record<string, unknown>>,
      timing: linearTiming({ durationInFrames: frames, easing: easingFromToken(tokens["motion.easing.steady"]) }),
      frames,
    };
  }
  if (transition.type === "light-leak") return { kind: "overlay", frames, element: <LightLeak tokens={tokens} seed={seed} /> };
  return null;
};

/** Frames a list of spec transitions takes off the timeline (overlays and unbuilt types take none). */
export const specOverlapFrames = (transitions: (SpecTransition | undefined)[], tokens: Tokens = {}): number =>
  transitions.reduce((sum, t) => {
    const built = specTransition(t, tokens);
    return sum + (built?.kind === "transition" ? built.frames : 0);
  }, 0);
