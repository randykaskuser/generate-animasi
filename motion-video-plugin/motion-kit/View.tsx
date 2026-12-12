import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ShotKey } from "./Camera";

const curve = (frame: number, keys: ShotKey[], pick: (key: ShotKey) => number) =>
  interpolate(frame, keys.map((key) => key.at), keys.map(pick), { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.33, 0, 0.67, 1) });

/** Zoom of the camera at the current frame. */
export const useZoom = (keys: ShotKey[]) => curve(useCurrentFrame(), keys, (key) => key.zoom);

/** A camera drawn as an SVG transform, so deep zooms into the womb stay sharp. */
export const View: React.FC<{ keys: ShotKey[]; children: React.ReactNode }> = ({ keys, children }) => {
  const frame = useCurrentFrame();
  const z = curve(frame, keys, (key) => key.zoom);
  const cx = curve(frame, keys, (key) => key.cx);
  const cy = curve(frame, keys, (key) => key.cy);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <g transform={`translate(${(540 - cx * z).toFixed(2)} ${(960 - cy * z).toFixed(2)}) scale(${z.toFixed(4)})`}>{children}</g>
    </svg>
  );
};
