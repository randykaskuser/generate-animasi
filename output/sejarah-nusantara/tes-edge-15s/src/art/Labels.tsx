import React from "react";
import type { Theme } from "../theme";

export const GROUND_Y = 1180;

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

