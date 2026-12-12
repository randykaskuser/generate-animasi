import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

export interface ShotKey {
  at: number;
  cx: number;
  cy: number;
  zoom: number;
}

export interface LayerProps {
  keys: ShotKey[];
  depth?: number;
  blur?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

const STAGE_WIDTH = 1080;
const STAGE_HEIGHT = 1920;
const CREEP_PER_FRAME = 0.0005;

/** One parallax plane of the virtual camera. Each key says where the camera looks at a frame. */
export const Layer: React.FC<LayerProps> = ({ keys, depth = 1, blur = 0, style, children }) => {
  const frame = useCurrentFrame();
  const ats = keys.map((key) => key.at);
  const curve = (values: number[]) =>
    interpolate(frame, ats, values, {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.33, 0, 0.67, 1),
    });
  const cx = STAGE_WIDTH / 2 + (curve(keys.map((key) => key.cx)) - STAGE_WIDTH / 2) * depth;
  const cy = STAGE_HEIGHT / 2 + (curve(keys.map((key) => key.cy)) - STAGE_HEIGHT / 2) * depth;
  const zoom = (1 + (curve(keys.map((key) => key.zoom)) - 1) * depth) * (1 + frame * CREEP_PER_FRAME * depth);

  return (
    <AbsoluteFill
      style={{
        transformOrigin: "0 0",
        translate: `${(STAGE_WIDTH / 2 - cx * zoom).toFixed(2)}px ${(STAGE_HEIGHT / 2 - cy * zoom).toFixed(2)}px`,
        scale: `${zoom.toFixed(4)}`,
        filter: blur > 0 ? `blur(${blur.toFixed(1)}px)` : undefined,
        ...style,
      }}
    >
      <svg
        viewBox={`0 0 ${STAGE_WIDTH} ${STAGE_HEIGHT}`}
        width={STAGE_WIDTH}
        height={STAGE_HEIGHT}
        style={{ overflow: "visible", position: "absolute" }}
      >
        {children}
      </svg>
    </AbsoluteFill>
  );
};

export const ease = (frame: number, input: number[], output: number[]) =>
  interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.67, 1),
  });
