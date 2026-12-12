import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import type { ShotKey } from "./Camera";

const W = 1080;
const H = 1920;

const curve = (frame: number, keys: ShotKey[], pick: (key: ShotKey) => number) =>
  interpolate(
    frame,
    keys.map((key) => key.at),
    keys.map(pick),
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.33, 0, 0.67, 1) }
  );

/**
 * One parallax plane of the virtual camera, drawn as an SVG transform (motion-kit View.tsx) so zooms past 3×
 * on the radio stay sharp. `depth` scales pan and zoom the same way as motion-kit Camera.tsx `Layer`.
 */
export const Plane: React.FC<{ keys: ShotKey[]; depth?: number; children: React.ReactNode }> = ({ keys, depth = 1, children }) => {
  const frame = useCurrentFrame();
  const cx = W / 2 + (curve(frame, keys, (k) => k.cx) - W / 2) * depth;
  const cy = H / 2 + (curve(frame, keys, (k) => k.cy) - H / 2) * depth;
  const z = 1 + (curve(frame, keys, (k) => k.zoom) - 1) * depth;
  return (
    <AbsoluteFill>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", overflow: "hidden" }}>
        <g transform={`translate(${(W / 2 - cx * z).toFixed(2)} ${(H / 2 - cy * z).toFixed(2)}) scale(${z.toFixed(4)})`}>{children}</g>
      </svg>
    </AbsoluteFill>
  );
};
