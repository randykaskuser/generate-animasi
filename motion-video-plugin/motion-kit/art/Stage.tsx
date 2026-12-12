// Stage helpers used with art/Kit.tsx (frost grade, set stage). Copy to src/art/Stage.tsx.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CineScene, type LightBeat, type MoodKey } from "../components/Cinema";
import { DepthStage, depthCameraAt, projectPoint, type Anchor, type DepthKey } from "../components/DepthStage";
import { T } from "../theme";

/** Shared freeze grade for every plane except KAMU's own: frost-blue, low saturation. */
export const frostFilter = (fz: number) => (fz > 0.001 ? `saturate(${(1 - 0.72 * fz).toFixed(3)}) brightness(${(1 + 0.06 * fz).toFixed(3)}) hue-rotate(${(-12 * fz).toFixed(1)}deg)` : undefined);
export const frostStyle = (fz: number): React.CSSProperties | undefined => (fz > 0.001 ? { filter: frostFilter(fz) } : undefined);

export interface SetStageProps {
  /** Absolute-frame start of this Sequence; keys are in absolute frames. */
  start: number;
  keys: DepthKey[];
  anchor: Anchor;
  mood: MoodKey[];
  beats?: LightBeat[];
  impacts?: number[];
  drift?: number;
  dof?: number;
  /** Freeze amount 0..1 at an absolute frame. */
  freeze?: (abs: number) => number;
  /** Where the freeze ring starts (focal-plane point, k = 1) and when (absolute frames). */
  rings?: { at: number; x: number; y: number; reverse?: boolean; len?: number; stopAt?: number }[];
  render: (abs: number, fz: number) => React.ReactNode;
}

/** Freeze ring: a pale ring spreading from KAMU across the screen (screen space, above the stage). */
const Ring: React.FC<{ p: number; x: number; y: number }> = ({ p, x, y }) => {
  if (p <= 0 || p >= 1) return null;
  const r = 40 + p * 2100;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={1080} height={1920}>
        <circle cx={x} cy={y} r={r} fill="none" stroke={T.c.freeze} strokeWidth={30 * (1 - p) + 4} opacity={0.75 * (1 - p)} />
        <circle cx={x} cy={y} r={r * 0.82} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.5 * (1 - p)} />
      </svg>
    </AbsoluteFill>
  );
};

/** One set through its own depth camera. Scene-local frame is converted to absolute so poses never jump on a cut. */
export const SetStage: React.FC<SetStageProps> = ({ start, keys, anchor, mood, beats = [], impacts = [], drift = 2, dof = 1, freeze, rings = [], render }) => {
  const local = useCurrentFrame();
  const abs = local + start;
  const absKeys = keys.map((k) => ({ ...k, at: k.at - start }));
  const opt = { drift, impacts: impacts.map((i) => i - start), impactStrength: 14 };
  const cam = depthCameraAt(absKeys, local, opt);
  const fz = freeze ? freeze(abs) : 0;
  return (
    <>
      <CineScene keys={[]} lighting={{ mood: mood.map((m) => ({ ...m, at: m.at - start })), beats: beats.map((b) => ({ ...b, at: b.at - start })) }}>
        <DepthStage keys={absKeys} anchor={anchor} cam={cam} {...opt} dof={dof}>
          {render(abs, fz)}
        </DepthStage>
        {fz > 0.001 && (
          <AbsoluteFill style={{ background: `radial-gradient(90% 70% at 50% 45%, transparent 40%, ${T.c.freeze} 140%)`, opacity: 0.55 * fz, mixBlendMode: "screen", pointerEvents: "none" }} />
        )}
      </CineScene>
      {rings.map((r, i) => {
        const grow = (x: number) => interpolate(x, [r.at, r.at + (r.len ?? 26)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        // stopAt: the ring is caught and shrinks back to nothing (her hand lowers his).
        const p = r.stopAt !== undefined && abs > r.stopAt ? Math.max(0.001, grow(r.stopAt) * (1 - Math.min(1, (abs - r.stopAt) / 16))) : grow(abs);
        if (r.stopAt !== undefined && abs > r.stopAt + 16) return null;
        const [sx, sy] = projectPoint(cam, r.x, r.y, 1, anchor);
        return <Ring key={i} p={r.reverse ? 1 - p : p} x={sx} y={sy} />;
      })}
    </>
  );
};
