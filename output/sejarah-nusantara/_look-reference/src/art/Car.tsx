import React from "react";
import { getTheme, LightState } from "../theme";
import { Bust, BustProps } from "./People";
import { Cup } from "./Props";

type Pose = Pick<BustProps, "drop" | "tilt" | "headShift" | "shake" | "hand" | "holdCup">;

export interface FrontCarProps {
  light: LightState;
  driver?: Pose;
  wife?: Pose;
  cups?: { x: number; level: number; opacity?: number }[];
  headlights?: number;
  bounce?: number;
  overlay?: React.ReactNode;
}

export const DRIVER_X = 340;
export const WIFE_X = 740;
export const SEAT_Y = 1010;

/** Car seen from the front, filling the frame. The driver sits on the viewer's left, as in Indonesia. */
export const FrontCar: React.FC<FrontCarProps> = ({ light, driver, wife, cups = [], headlights = 0, bounce = 0, overlay }) => {
  const theme = getTheme(light);
  const stroke = { stroke: theme.outline, strokeWidth: theme.strokeEnvironment + 2, strokeLinejoin: "round" as const };
  const body = theme.wall;
  return (
    <g transform={`translate(0 ${bounce})`}>
      <rect x={120} y={1440} width={150} height={120} rx={26} fill={theme.outline} />
      <rect x={810} y={1440} width={150} height={120} rx={26} fill={theme.outline} />
      <path d="M170 560 Q190 470 300 462 L780 462 Q890 470 910 560 L985 1060 L95 1060 Z" fill={body} {...stroke} />
      <path d="M212 556 Q226 510 306 504 L774 504 Q854 510 868 556 L936 1030 L144 1030 Z" fill={theme.panel} {...stroke} />
      <rect x={DRIVER_X - 118} y={660} width={236} height={390} rx={46} fill={theme.roof} />
      <rect x={WIFE_X - 118} y={660} width={236} height={390} rx={46} fill={theme.roof} />
      <Bust light={light} variant="wife" x={WIFE_X} y={SEAT_Y} {...wife} />
      <Bust light={light} variant="driver" x={DRIVER_X} y={SEAT_Y} {...driver} />
      <ellipse cx={DRIVER_X} cy={1004} rx={112} ry={38} fill="none" stroke={theme.outline} strokeWidth={17} />
      <path d={`M144 1016 L936 1016 L948 1076 L132 1076 Z`} fill={theme.roof} {...stroke} />
      {cups.map(({ x, level, opacity = 1 }) => (
        <Cup key={x} light={light} x={x} y={1018} scale={0.92} level={level} opacity={opacity} />
      ))}
      <path d="M240 560 L420 560 L250 960 L170 960 Z" fill={theme.text} opacity={0.07} />
      <path d="M95 1060 L985 1060 Q1040 1090 1040 1200 L1040 1450 Q1040 1490 990 1490 L90 1490 Q40 1490 40 1450 L40 1200 Q40 1090 95 1060 Z" fill={body} {...stroke} />
      <path d="M140 1090 Q540 1140 940 1090" fill="none" stroke={theme.outline} strokeWidth={5} opacity={0.35} />
      <rect x={360} y={1270} width={360} height={120} rx={28} fill={theme.panel} {...stroke} />
      {[1296, 1330, 1364].map((y) => (
        <path key={y} d={`M385 ${y} L695 ${y}`} stroke={theme.roof} strokeWidth={8} />
      ))}
      {[190, 890].map((cx) => (
        <g key={cx}>
          {headlights > 0 ? <circle cx={cx} cy={1290} r={150} fill={theme.accent} opacity={0.35 * headlights} /> : null}
          <ellipse cx={cx} cy={1290} rx={98} ry={62} fill={headlights > 0 ? theme.accent : theme.text} {...stroke} />
        </g>
      ))}
      <rect x={40} y={1432} width={1000} height={58} rx={22} fill={theme.roof} {...stroke} />
      {overlay}
    </g>
  );
};

export interface SideCarProps {
  light: LightState;
  x: number;
  y: number;
  scale?: number;
  body?: string;
  headDrop?: number;
  spin?: number;
  windowDown?: boolean;
}

/** Car seen from the side, facing right. */
export const SideCar: React.FC<SideCarProps> = ({ light, x, y, scale = 1, body, headDrop = 0, spin = 0, windowDown = false }) => {
  const theme = getTheme(light);
  const stroke = { stroke: theme.outline, strokeWidth: theme.strokeEnvironment + 1, strokeLinejoin: "round" as const };
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-170 -196 Q-150 -326 -40 -330 L80 -330 Q130 -326 190 -196 Z" fill={body ?? theme.wall} {...stroke} />
      <path d="M-135 -204 Q-122 -298 -40 -302 L72 -302 Q112 -298 158 -204 Z" fill={windowDown ? theme.horizon : theme.panel} {...stroke} />
      <circle cx={46} cy={-236 + headDrop} r={38} fill={theme.skin} stroke={theme.outline} strokeWidth={theme.strokeCharacter} />
      <path d="M-300 -60 L-300 -150 Q-296 -196 -240 -200 L230 -200 Q300 -190 330 -130 L330 -60 Q330 -46 310 -46 L-284 -46 Q-300 -46 -300 -60 Z" fill={body ?? theme.wall} {...stroke} />
      <rect x={282} y={-146} width={48} height={32} rx={10} fill={theme.accent} {...stroke} />
      {[-170, 180].map((cx) => (
        <g key={cx} transform={`translate(${cx} -46) rotate(${spin})`}>
          <circle r={56} fill={theme.outline} />
          <circle r={24} fill={theme.textSoft} />
          <path d="M0 -24 L0 24" stroke={theme.outline} strokeWidth={6} />
        </g>
      ))}
    </g>
  );
};

/** Car seen from behind, on the road in the payoff. */
export const RearCar: React.FC<{ light: LightState; x: number; y: number; scale?: number; wifeTilt?: number }> = ({ light, x, y, scale = 1, wifeTilt = 0 }) => {
  const theme = getTheme(light);
  const stroke = { stroke: theme.outline, strokeWidth: theme.strokeEnvironment + 1, strokeLinejoin: "round" as const };
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-240} y={-70} width={90} height={70} rx={18} fill={theme.outline} />
      <rect x={150} y={-70} width={90} height={70} rx={18} fill={theme.outline} />
      <path d="M-200 -210 Q-180 -370 -90 -380 L90 -380 Q180 -370 200 -210 Z" fill={theme.wall} {...stroke} />
      <path d="M-164 -222 Q-150 -340 -84 -350 L84 -350 Q150 -340 164 -222 Z" fill={theme.panel} {...stroke} />
      <circle cx={70} cy={-268} r={34} fill={theme.skin} stroke={theme.outline} strokeWidth={theme.strokeCharacter} />
      <g transform={`translate(-70 -250) rotate(${wifeTilt}) translate(0 -20)`}>
        <circle r={36} fill={theme.accent2} stroke={theme.outline} strokeWidth={theme.strokeCharacter} />
      </g>
      <rect x={-270} y={-220} width={540} height={170} rx={38} fill={theme.wall} {...stroke} />
      {[-205, 205].map((cx) => (
        <rect key={cx} x={cx - 44} y={-190} width={88} height={40} rx={12} fill={theme.series1} {...stroke} />
      ))}
      <rect x={-80} y={-130} width={160} height={46} rx={8} fill={theme.text} {...stroke} />
    </g>
  );
};
