import React from "react";

export interface NameTagProps {
  x: number;
  y: number;
  text: string;
  /** Font size in world units; the tag scales with the camera layer it is drawn in. */
  size: number;
  opacity: number;
  /** Small pointer under the tag, aimed at the stand-in. */
  pointer?: boolean;
  fontFamily: string;
  panelColor: string;
  accentColor: string;
  textColor: string;
}

/**
 * A name tag in SVG world coordinates, drawn inside a camera `Layer`, so it moves with the scene.
 * Use it for every figure that is not drawn or is only a stand-in (light for angels, a lamp for a prophet,
 * a faceless crowd), from the figure's first appearance. Keep it clear of captions, cards and the docked badge.
 */
export const NameTag: React.FC<NameTagProps> = ({
  x,
  y,
  text,
  size,
  opacity,
  pointer = true,
  fontFamily,
  panelColor,
  accentColor,
  textColor,
}) => {
  if (opacity <= 0) return null;
  const width = text.length * size * 0.56 + size * 1.4;
  const height = size * 1.7;
  return (
    <g opacity={opacity}>
      {pointer ? (
        <path
          d={`M ${x - size * 0.4} ${y} L ${x} ${y + size * 0.6} L ${x + size * 0.4} ${y} Z`}
          fill={panelColor}
          stroke={accentColor}
          strokeWidth={size * 0.08}
        />
      ) : null}
      <rect x={x - width / 2} y={y - height} width={width} height={height} rx={height / 2} fill={panelColor} stroke={accentColor} strokeWidth={size * 0.1} />
      <text x={x} y={y - height / 2} textAnchor="middle" dominantBaseline="central" fontFamily={fontFamily} fontWeight={900} fontSize={size} fill={textColor}>
        {text}
      </text>
    </g>
  );
};
