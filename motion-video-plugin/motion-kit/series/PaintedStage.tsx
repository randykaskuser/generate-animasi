import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { ease, ShotKey } from "./Camera";

const useCam = (keys: ShotKey[], depth: number) => {
  const frame = useCurrentFrame();
  const ats = keys.map((key) => key.at);
  const curve = (values: number[]) => ease(frame, ats, values);
  const cx = 540 + (curve(keys.map((key) => key.cx)) - 540) * depth;
  const cy = 960 + (curve(keys.map((key) => key.cy)) - 960) * depth;
  const zoom = 1 + (curve(keys.map((key) => key.zoom)) - 1) * depth;
  return { translate: `${(540 - cx * zoom).toFixed(2)}px ${(960 - cy * zoom).toFixed(2)}px`, scale: `${zoom.toFixed(4)}` };
};

/** One parallax plane holding painted layers. World coordinates match the 1080x1920 stage at zoom 1. */
export const World: React.FC<{ keys: ShotKey[]; depth?: number; blur?: number; children: React.ReactNode }> = ({ keys, depth = 1, blur = 0, children }) => {
  const cam = useCam(keys, depth);
  return <AbsoluteFill style={{ transformOrigin: "0 0", ...cam, filter: blur > 0 ? `blur(${blur.toFixed(1)}px)` : undefined }}>{children}</AbsoluteFill>;
};

/** A painted layer from public/images/layers/. */
export const Paint: React.FC<{ file: string; w: number; style?: React.CSSProperties }> = ({ file, w, style }) => (
  <Img src={staticFile(`images/layers/${file}`)} style={{ display: "block", width: w, ...style }} />
);

/**
 * A full background plate on its own parallax plane. `pad` makes it larger than the frame so the
 * camera never shows an edge; `ratio` is the image's height divided by its width.
 */
export const Backdrop: React.FC<{ file: string; keys: ShotKey[]; depth?: number; pad?: number; dim?: number; ratio?: number }> = ({
  file,
  keys,
  depth = 0.6,
  pad = 1.3,
  dim = 1,
  ratio = 1792 / 1024,
}) => {
  const w = 1080 * pad;
  return (
    <World keys={keys} depth={depth}>
      <div style={{ position: "absolute", left: 540 - w / 2, top: 960 - (w * ratio) / 2, filter: dim < 1 ? `brightness(${dim})` : undefined }}>
        <Paint file={file} w={w} />
      </div>
    </World>
  );
};

/** Slow displacement that makes hair, cloth and water breathe. Mount once per scene, then use filter: url(#id). */
export const Ripple: React.FC<{ id: string; amount: number; x?: number; y?: number }> = ({ id, amount, x = 0.01, y = 0.005 }) => {
  const frame = useCurrentFrame();
  return (
    <svg width={0} height={0} style={{ position: "absolute" }}>
      <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency={`${x + Math.sin(frame * 0.03) * x * 0.2} ${y + Math.cos(frame * 0.025) * y * 0.2}`} numOctaves={2} seed={8} />
        <feDisplacementMap in="SourceGraphic" scale={amount} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
};
