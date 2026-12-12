import React from "react";
import { Easing, interpolate, spring } from "remotion";
import { getTheme } from "./theme";

export const T = getTheme("warm");
export const NIGHT = getTheme("night");
export const GOLD = getTheme("gold");

/** Spring pop for props that land on a beat. */
export const pop = (frame: number, at: number, fps = 30) =>
  spring({ frame: frame - at, fps, config: { damping: 12, stiffness: 160, mass: 0.6 } });

export const fadeIn = (frame: number, at: number, len = 10) =>
  interpolate(frame, [at, at + len], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.67, 1),
  });

export const Sky: React.FC<{ id: string; top: string; bottom: string; horizon: number }> = ({ id, top, bottom, horizon }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={top} />
        <stop offset="1" stopColor={bottom} />
      </linearGradient>
    </defs>
    <rect x={-1200} y={-1200} width={3480} height={horizon + 1200} fill={`url(#${id})`} />
  </>
);

export const Sea: React.FC<{ y: number; frame: number; color?: string }> = ({ y, frame, color = T.accent2 }) => (
  <g>
    <rect x={-1200} y={y} width={3480} height={2400} fill={T.sky} />
    {[0, 1, 2, 3].map((row) => (
      <path
        key={row}
        d={Array.from({ length: 14 }, (_, i) => {
          const x = -1200 + i * 260 + ((frame * (1.2 + row * 0.4)) % 260);
          return `M ${x} ${y + 60 + row * 90} q 40 -18 80 0`;
        }).join(" ")}
        stroke={color}
        strokeWidth={6}
        fill="none"
        strokeLinecap="round"
        opacity={0.55}
      />
    ))}
  </g>
);

/** Faceless cutout figure (channel rule: no faces), period clothing carries identity. */
export const Person: React.FC<{ x: number; y: number; s?: number; cloth?: string; hat?: boolean; arm?: number; lean?: number }> = ({
  x,
  y,
  s = 1,
  cloth = T.structure,
  hat = true,
  arm = 0,
  lean = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean})`} stroke={T.outline} strokeWidth={T.strokeCharacter} strokeLinejoin="round">
    <ellipse cx={0} cy={6} rx={70} ry={14} fill={T.outline} opacity={0.18} stroke="none" />
    <path d="M -40 0 L -30 -150 L 30 -150 L 40 0 Z" fill={cloth} />
    <rect x={-46} y={-118} width={92} height={18} fill={T.accent} />
    <path d={`M 28 -140 L ${60 + arm * 0.4} ${-90 - arm}`} stroke={T.outline} strokeWidth={22} strokeLinecap="round" />
    <path d={`M 28 -140 L ${60 + arm * 0.4} ${-90 - arm}`} stroke={T.skin} strokeWidth={14} strokeLinecap="round" />
    <path d="M -28 -140 L -50 -80" stroke={T.outline} strokeWidth={22} strokeLinecap="round" />
    <path d="M -28 -140 L -50 -80" stroke={T.skin} strokeWidth={14} strokeLinecap="round" />
    <circle cx={0} cy={-196} r={46} fill={T.skin} />
    {hat && <path d="M -42 -214 Q 0 -262 42 -214 Z" fill={T.panel} />}
  </g>
);

/** Fortress wall on a coral hill: stone blocks, bastions with cannons, one gate. */
export const Fortress: React.FC<{ x: number; y: number; s?: number; build?: number }> = ({ x, y, s = 1, build = 1 }) => {
  const stone = T.wall;
  const bastions = [-360, -120, 120, 360];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={T.outline} strokeWidth={T.strokeEnvironment} strokeLinejoin="round">
      <path d="M -700 140 Q -420 -40 0 -30 Q 420 -40 700 140 L 700 900 L -700 900 Z" fill={T.ground} />
      <g transform={`translate(0 ${(1 - build) * 220})`} opacity={build}>
        <rect x={-460} y={-170} width={920} height={160} fill={stone} />
        {Array.from({ length: 4 }, (_, r) => (
          <path key={r} d={`M -460 ${-130 + r * 40} H 460`} stroke={T.floor} strokeWidth={3} />
        ))}
        {bastions.map((bx) => (
          <g key={bx}>
            <path d={`M ${bx - 60} -10 L ${bx - 70} -230 L ${bx + 70} -230 L ${bx + 60} -10 Z`} fill={stone} />
            {[-50, -10, 30].map((mx) => (
              <rect key={mx} x={bx + mx} y={-262} width={26} height={32} fill={stone} />
            ))}
            <rect x={bx - 12} y={-200} width={64} height={18} rx={9} fill={T.panel} />
          </g>
        ))}
        <path d="M -50 -10 L -50 -100 Q 0 -150 50 -100 L 50 -10 Z" fill={T.roof} />
        <path d="M 240 -230 L 240 -330" stroke={T.outline} strokeWidth={6} />
        <path d="M 240 -330 L 310 -310 L 240 -290 Z" fill={T.danger} />
      </g>
    </g>
  );
};

/** A rounded info card, never textured (channel texture rule). */
export const Card: React.FC<{ x: number; y: number; text: string; sub?: string; scale?: number; size?: number; color?: string }> = ({
  x,
  y,
  text,
  sub,
  scale = 1,
  size = 84,
  color = T.accent,
}) => {
  const w = Math.max(text.length * size * 0.62, (sub?.length ?? 0) * 26) + 90;
  const h = sub ? size + 90 : size + 50;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={T.panelRadius} fill={T.panel} stroke={color} strokeWidth={6} />
      <text x={0} y={sub ? -h / 2 + size + 16 : size * 0.36} textAnchor="middle" fontFamily={T.fontDisplay} fontWeight={900} fontSize={size} fill={color}>
        {text}
      </text>
      {sub && (
        <text x={0} y={h / 2 - 26} textAnchor="middle" fontFamily={T.fontDisplay} fontWeight={900} fontSize={40} fill={T.text}>
          {sub}
        </text>
      )}
    </g>
  );
};
