import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { ease } from "./Camera";
import type { SeriesTheme } from "./SeriesTheme";

/** Screen-fixed fog, vignette and grain. Mount above the scene layers and below text and captions. */
export const Atmosphere: React.FC<{ theme: SeriesTheme; id: string; fogY?: number; drift?: number; vignette?: number; fog?: number; grain?: number }> = ({
  theme,
  id,
  fogY = 1250,
  drift = 0,
  vignette = 0.85,
  fog = 0.5,
  grain = 0.3,
}) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <radialGradient id={`${id}-v`} cx="50%" cy="46%" r="72%">
        <stop offset="48%" stopColor={theme.panel} stopOpacity={0} />
        <stop offset="100%" stopColor={theme.panel} stopOpacity={vignette} />
      </radialGradient>
      <filter id={`${id}-b`} x="-40%" y="-80%" width="180%" height="260%">
        <feGaussianBlur stdDeviation="46" />
      </filter>
      <filter id={`${id}-g`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" />
        <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.55 -0.12" />
      </filter>
    </defs>
    <g filter={`url(#${id}-b)`} opacity={fog}>
      <ellipse cx={200 + drift} cy={fogY} rx={460} ry={70} fill={theme.horizon} />
      <ellipse cx={880 - drift * 0.7} cy={fogY + 110} rx={520} ry={84} fill={theme.horizon} />
    </g>
    <rect width={1080} height={1920} fill={`url(#${id}-v)`} />
    <rect width={1080} height={1920} filter={`url(#${id}-g)`} opacity={grain} />
  </svg>
);

export const Rain: React.FC<{ theme: SeriesTheme; count?: number }> = ({ theme, count = 110 }) => {
  const frame = useCurrentFrame();
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g stroke={theme.accentSoft} strokeWidth={2.4} opacity={0.3}>
        {Array.from({ length: count }, (_, i) => {
          const x = random(`a${i}`) * 1300 - 100;
          const y = ((random(`b${i}`) * 2000 + frame * (26 + (i % 4) * 9)) % 2000) - 40;
          return <line key={i} x1={x} y1={y} x2={x - 22} y2={y + 74} />;
        })}
      </g>
    </svg>
  );
};

/** Lightning: a short bright flash at each frame in `at`. */
export const Flash: React.FC<{ theme: SeriesTheme; at: number[]; power?: number }> = ({ theme, at, power = 0.2 }) => {
  const frame = useCurrentFrame();
  const opacity = Math.max(...at.map((a) => ease(frame, [a, a + 2, a + 12], [0, power, 0])));
  return <AbsoluteFill style={{ background: theme.accentSoft, opacity }} />;
};

/** Flickering fire or lamp light. */
export const Glow: React.FC<{ theme: SeriesTheme; x: number; y: number; r: number; power?: number }> = ({ theme, x, y, r, power = 0.6 }) => {
  const frame = useCurrentFrame();
  const flick = 0.62 + 0.26 * Math.sin(frame * 0.7) + 0.12 * Math.sin(frame * 1.9);
  return (
    <div
      style={{
        position: "absolute",
        left: x - r,
        top: y - r,
        width: r * 2,
        height: r * 2,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${theme.accent}, transparent 68%)`,
        opacity: flick * power,
        mixBlendMode: "screen",
      }}
    />
  );
};

export const Embers: React.FC<{ theme: SeriesTheme; count?: number; opacity?: number }> = ({ theme, count = 60, opacity = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity, mixBlendMode: "screen" }}>
      {Array.from({ length: count }, (_, i) => {
        const p = (random(`e${i}`) + frame * (0.003 + random(`f${i}`) * 0.006)) % 1;
        const x = random(`g${i}`) * 1080 + Math.sin(p * 9 + i) * 50;
        return <circle key={i} cx={x} cy={1950 - p * 2000} r={2 + random(`h${i}`) * 5} fill={theme.accent} opacity={1 - p} />;
      })}
    </svg>
  );
};

/** Shakes its children. `power` runs 0 to 1. Use only where the story is violent, never on sacred moments. */
export const Shaker: React.FC<{ power: number; amount?: number; children: React.ReactNode }> = ({ power, amount = 24, children }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, translate: `${(Math.sin(frame * 2.1) * amount * power).toFixed(2)}px ${(Math.cos(frame * 2.7) * amount * 1.2 * power).toFixed(2)}px` }}>
      {children}
    </div>
  );
};

/** 0 → 1 → 0 pulse around each frame in `at`, for impacts and flashes. */
export const pulse = (frame: number, at: number[], len = 16) => Math.max(...at.map((a) => ease(frame, [a, a + 3, a + len], [0, 1, 0])));
