import React from "react";
import { getTheme, LightState } from "../theme";
import { Cup } from "./Props";

export interface BustProps {
  light: LightState;
  variant: "driver" | "wife";
  x: number;
  y: number;
  scale?: number;
  drop?: number;
  tilt?: number;
  headShift?: number;
  shake?: number;
  /** Raised hand position relative to the bust, or null to keep it below the dashboard. */
  hand?: { x: number; y: number } | null;
  holdCup?: boolean;
}

const SHOULDER_Y = -92;
const HEAD_Y = -214;
const HEAD_R = 72;

/** Faceless seated person from the waist up. The head stays blank, by preset rule. */
export const Bust: React.FC<BustProps> = ({
  light,
  variant,
  x,
  y,
  scale = 1,
  drop = 0,
  tilt = 0,
  headShift = 0,
  shake = 0,
  hand = null,
  holdCup = false,
}) => {
  const theme = getTheme(light);
  const isWife = variant === "wife";
  const shirt = isWife ? theme.accent2 : theme.roof;
  return (
    <g transform={`translate(${x} ${y + drop + shake}) scale(${scale})`}>
      {hand ? (
        <g>
          <path
            d={`M108 ${SHOULDER_Y + 16} Q${hand.x + 60} ${(hand.y + SHOULDER_Y) / 2 + 40} ${hand.x} ${hand.y}`}
            fill="none"
            stroke={theme.outline}
            strokeWidth={30}
            strokeLinecap="round"
          />
          <path
            d={`M108 ${SHOULDER_Y + 16} Q${hand.x + 60} ${(hand.y + SHOULDER_Y) / 2 + 40} ${hand.x} ${hand.y}`}
            fill="none"
            stroke={shirt}
            strokeWidth={21}
            strokeLinecap="round"
          />
        </g>
      ) : null}
      <path
        d={`M-128 40 L-128 ${SHOULDER_Y + 24} Q-124 ${SHOULDER_Y - 8} -46 ${SHOULDER_Y - 14} L46 ${SHOULDER_Y - 14} Q124 ${SHOULDER_Y - 8} 128 ${SHOULDER_Y + 24} L128 40 Z`}
        fill={shirt}
        stroke={theme.outline}
        strokeWidth={theme.strokeCharacter}
        strokeLinejoin="round"
      />
      {isWife ? null : (
        <path d={`M-34 ${SHOULDER_Y - 13} L0 ${SHOULDER_Y + 26} L34 ${SHOULDER_Y - 13} Z`} fill={theme.accent} stroke={theme.outline} strokeWidth={3} strokeLinejoin="round" />
      )}
      <g transform={`translate(${headShift} ${HEAD_Y + 60}) rotate(${tilt}) translate(0 -60)`}>
        {isWife ? (
          <path
            d={`M-${HEAD_R + 16} 8 Q-${HEAD_R + 14} -${HEAD_R + 22} 0 -${HEAD_R + 22} Q${HEAD_R + 14} -${HEAD_R + 22} ${HEAD_R + 16} 8 Q${HEAD_R + 34} ${HEAD_R + 40} 60 ${HEAD_R + 54} L-60 ${HEAD_R + 54} Q-${HEAD_R + 34} ${HEAD_R + 40} -${HEAD_R + 16} 8 Z`}
            fill={theme.accent2}
            stroke={theme.outline}
            strokeWidth={theme.strokeCharacter}
            strokeLinejoin="round"
          />
        ) : null}
        <circle cx={0} cy={0} r={HEAD_R - (isWife ? 8 : 0)} fill={theme.skin} stroke={theme.outline} strokeWidth={theme.strokeCharacter} />
      </g>
      {hand ? (
        <g>
          <circle cx={hand.x} cy={hand.y} r={21} fill={theme.skin} stroke={theme.outline} strokeWidth={theme.strokeCharacter} />
          {holdCup ? <Cup light={light} x={hand.x} y={hand.y - 8} scale={0.82} level={0.55} /> : null}
        </g>
      ) : null}
    </g>
  );
};

export interface PersonProps {
  light: LightState;
  x: number;
  y: number;
  scale?: number;
  flip?: number;
  armA?: number;
  armB?: number;
  headTilt?: number;
}

const HIP_Y = -190;
const TORSO_SHOULDER_Y = -322;
const PERSON_HEAD_Y = -398;
const LEG_LENGTH = 190;
const ARM_LENGTH = 142;

/** Faceless standing rig, used for the warung keeper. */
export const Person: React.FC<PersonProps> = ({ light, x, y, scale = 1, flip = 1, armA = 0, armB = 0, headTilt = 0 }) => {
  const theme = getTheme(light);
  const limb = { stroke: theme.outline, strokeWidth: 15, strokeLinecap: "round" as const, fill: "none" };
  const leg = (offset: number) => (
    <g transform={`translate(${offset} ${HIP_Y})`}>
      <path d={`M0 0 L0 ${LEG_LENGTH} L34 ${LEG_LENGTH}`} {...limb} strokeLinejoin="round" />
    </g>
  );
  const arm = (angle: number) => (
    <g transform={`translate(0 ${TORSO_SHOULDER_Y}) rotate(${-angle})`}>
      <path d={`M0 0 L0 ${ARM_LENGTH}`} {...limb} />
      <circle cx={0} cy={ARM_LENGTH} r={13} fill={theme.skin} stroke={theme.outline} strokeWidth={theme.strokeCharacter} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * flip} ${scale})`}>
      {leg(-16)}
      {leg(16)}
      {arm(armB)}
      <path
        d="M-40 -336 Q0 -356 40 -336 L60 -66 Q0 -50 -60 -66 Z"
        fill={theme.series1}
        stroke={theme.outline}
        strokeWidth={theme.strokeCharacter}
        strokeLinejoin="round"
      />
      <path d="M-38 -190 Q0 -180 38 -190 L46 -70 Q0 -60 -46 -70 Z" fill={theme.wall} stroke={theme.outline} strokeWidth={3} strokeLinejoin="round" />
      {arm(armA)}
      <g transform={`translate(0 ${PERSON_HEAD_Y + 44}) rotate(${headTilt}) translate(0 -44)`}>
        <circle cx={0} cy={0} r={50} fill={theme.skin} stroke={theme.outline} strokeWidth={theme.strokeCharacter} />
        <path d="M-50 -8 Q-46 -56 0 -56 Q46 -56 50 -8 Z" fill={theme.roof} stroke={theme.outline} strokeWidth={theme.strokeCharacter} strokeLinejoin="round" />
        <path d="M40 -12 L88 -8" stroke={theme.outline} strokeWidth={11} strokeLinecap="round" />
      </g>
    </g>
  );
};
