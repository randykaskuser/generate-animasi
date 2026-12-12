import React from "react";
import type { Theme } from "../theme";

export const GROUND_Y = 1180;

export interface PersonProps {
  t: Theme;
  x: number;
  y?: number;
  scale?: number;
  shirt: string;
  legs?: string;
  hair?: "short" | "bun";
  /** Walk phase in radians; 0 = standing still. */
  walk?: number;
  /** Arm angles in degrees from hanging down; positive swings forward (toward +x when facing right). */
  armL?: number;
  armR?: number;
  /** Head tilt in degrees. */
  turn?: number;
  /** Whole-body lean in degrees, pivoting at the feet. */
  lean?: number;
  facing?: 1 | -1;
  sit?: boolean;
  /** Vertical bob in px (positive = up). */
  bob?: number;
  children?: React.ReactNode;
}

const Limb: React.FC<{ t: Theme; color: string; d: string; width?: number }> = ({ t, color, d, width = 30 }) => (
  <>
    <path d={d} fill="none" stroke={t.outline} strokeWidth={width + t.strokeCharacter * 2} strokeLinecap="round" />
    <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" />
  </>
);

/** Faceless cutout figure standing (feet at x, y) or sitting on a seat at y - 150. Same proportions as the channel's seated rig. */
export const Person: React.FC<PersonProps> = ({
  t,
  x,
  y = GROUND_Y,
  scale = 1,
  shirt,
  legs,
  hair = "short",
  walk = 0,
  armL = 0,
  armR = 0,
  turn = 0,
  lean = 0,
  facing = 1,
  sit = false,
  bob = 0,
  children,
}) => {
  const leg = legs ?? t.trousers;
  const swing = walk ? Math.sin(walk) * 22 : 0;
  const lift = walk ? Math.abs(Math.sin(walk)) * 8 : 0;
  const hipY = sit ? -150 : -250;
  const torsoTop = hipY - 262;
  const headY = torsoTop - 50;
  const shoulderY = torsoTop + 40;
  const arm = (side: -1 | 1, angle: number) => {
    const sx = side * 58;
    const rad = (angle * Math.PI) / 180;
    const ex = sx + Math.sin(rad) * 190;
    const ey = shoulderY + Math.cos(rad) * 190;
    const mx = sx + side * 18 + Math.sin(rad) * 95;
    const my = shoulderY + Math.cos(rad) * 95;
    return `M${sx} ${shoulderY} Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  };
  const shoe = (dx: number) => (
    <path d="M-24 -20 C-24 -30 20 -30 30 -10 L34 0 L-28 0 Z" transform={`translate(${dx} 0)`} fill={t.shoe} stroke={t.outline} strokeWidth={3} />
  );
  return (
    <g transform={`translate(${x} ${y - lift - bob}) scale(${scale * facing} ${scale}) rotate(${lean})`}>
      {sit ? (
        <>
          <Limb t={t} color={leg} width={40} d={`M-30 ${hipY} L80 ${hipY} L80 -20`} />
          <Limb t={t} color={leg} width={40} d={`M10 ${hipY} L110 ${hipY} L110 -20`} />
          <g transform="translate(86 0)">{shoe(0)}</g>
          <g transform="translate(116 0)">{shoe(0)}</g>
        </>
      ) : (
        <>
          <g transform={`rotate(${swing} -30 ${hipY})`}>
            <rect x={-50} y={hipY - 10} width={40} height={-hipY - 10} rx={16} fill={leg} stroke={t.outline} strokeWidth={t.strokeCharacter} />
            <g transform="translate(-30 0)">{shoe(0)}</g>
          </g>
          <g transform={`rotate(${-swing} 30 ${hipY})`}>
            <rect x={10} y={hipY - 10} width={40} height={-hipY - 10} rx={16} fill={leg} stroke={t.outline} strokeWidth={t.strokeCharacter} />
            <g transform="translate(30 0)">{shoe(0)}</g>
          </g>
        </>
      )}
      <Limb t={t} color={shirt} d={arm(-1, armL - swing * 0.8)} />
      <rect x={-66} y={torsoTop} width={132} height={262 + 12} rx={42} fill={shirt} stroke={t.outline} strokeWidth={t.strokeCharacter} />
      <g transform={`translate(${turn * 0.6} ${headY}) rotate(${turn})`}>
        <circle r={56} fill={t.skin} stroke={t.outline} strokeWidth={t.strokeCharacter} />
        {hair === "short" ? (
          <path d="M-54 -14 C-50 -62 50 -62 54 -14 C34 -30 -34 -30 -54 -14 Z" fill={t.hair} stroke={t.outline} strokeWidth={t.strokeCharacter} />
        ) : (
          <>
            <path d="M-56 -6 C-56 -66 56 -66 56 -6 C34 -26 -34 -26 -56 -6 Z" fill={t.hair} stroke={t.outline} strokeWidth={t.strokeCharacter} />
            <circle cx={-30} cy={-56} r={22} fill={t.hair} stroke={t.outline} strokeWidth={t.strokeCharacter} />
          </>
        )}
      </g>
      <Limb t={t} color={shirt} d={arm(1, armR + swing * 0.8)} />
      {children}
    </g>
  );
};

/** Hand position at the end of an arm, in the figure's local coordinates (before scale/facing). */
export const handAt = (side: -1 | 1, angle: number, sit = false) => {
  const shoulderY = (sit ? -150 : -250) - 262 + 40;
  const rad = (angle * Math.PI) / 180;
  return { x: side * 58 + Math.sin(rad) * 190, y: shoulderY + Math.cos(rad) * 190 };
};

/** Rounded label chip, for signs on objects (BEBAS, GRATIS, titles). */
export const Label: React.FC<{ t: Theme; x: number; y: number; text: string; pop?: number; fill?: string; color?: string; size?: number; rotate?: number }> = ({
  t,
  x,
  y,
  text,
  pop = 1,
  fill,
  color,
  size = 40,
  rotate = 0,
}) => {
  if (pop <= 0.001) return null;
  const width = text.length * size * 0.62 + size * 1.2;
  const height = size * 1.7;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${pop})`}>
      <rect x={-width / 2} y={-height / 2} width={width} height={height} rx={height / 2} fill={fill ?? t.panel} stroke={t.outline} strokeWidth={t.strokeCharacter} />
      <text y={size * 0.36} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={size} fill={color ?? t.text}>
        {text}
      </text>
    </g>
  );
};

