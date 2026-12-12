import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Layer, ShotKey } from "../components/Camera";
import { DRIVER_X, FrontCar, WIFE_X } from "../art/Car";
import { Bubble, Chip, Cup, Zzz } from "../art/Props";
import { pop, sceneClock } from "../timing";
import { getTheme } from "../theme";
import { CarBackdrop } from "./backdrop";

const at = sceneClock("S05_Menit10");
const light = "warm";
const theme = getTheme(light);
const KEYS: ShotKey[] = [
  { at: 0, cx: 380, cy: 800, zoom: 1.75 },
  { at: at(26.5), cx: 380, cy: 790, zoom: 1.85 },
  { at: at(27.1), cx: 690, cy: 790, zoom: 1.55 },
];

export const S05_Menit10: React.FC = () => {
  const frame = useCurrentFrame();
  const fidget = Math.sin(frame * 0.32) * 13;
  const laugh = frame >= at(26.8) ? Math.sin(frame * 1.1) * 9 : 0;
  const bubble = pop(frame, at(27.9));
  const haOpacity = frame >= at(26.9) ? 1 : 0;
  return (
    <AbsoluteFill>
      <CarBackdrop light={light} keys={KEYS} id="s05-sky" />
      <Layer keys={KEYS}>
        <FrontCar
          light={light}
          driver={{ tilt: 18 + fidget, drop: 140, headShift: fidget * 0.6 }}
          wife={{ tilt: laugh, shake: laugh, headShift: 0 }}
          cups={[
            { x: 500, level: 0 },
            { x: 580, level: 0 },
          ]}
        />
        {[-1, 1].map((side) => (
          <path
            key={side}
            d={`M${DRIVER_X + side * 110} ${820} q${side * 26} ${16 * Math.sin(frame * 0.4)} ${side * 8} 44 q${side * -20} 22 ${side * 8} 44`}
            fill="none"
            stroke={theme.text}
            strokeWidth={8}
            strokeLinecap="round"
            opacity={1 - haOpacity}
          />
        ))}
        <Zzz light={light} x={DRIVER_X + 60} y={790} frame={frame} scale={0.5} grow={0.3} opacity={frame % 30 < 20 ? 1 - haOpacity : 0} />
        {haOpacity ? (
          <g>
            <text x={WIFE_X - 210} y={720 + laugh} fontFamily={theme.fontDisplay} fontWeight={900} fontSize={62} fill={theme.accent} stroke={theme.outline} strokeWidth={8} paintOrder="stroke fill" rotate="-8">
              HA
            </text>
            <text x={WIFE_X + 118} y={690 - laugh} fontFamily={theme.fontDisplay} fontWeight={900} fontSize={74} fill={theme.accent} stroke={theme.outline} strokeWidth={8} paintOrder="stroke fill">
              HA
            </text>
          </g>
        ) : null}
        <Bubble light={light} x={WIFE_X - 40} y={470} scale={bubble * 1.25} width={400} height={180} tailX={40} opacity={frame >= at(27.9) ? 1 : 0}>
          <Cup light={light} x={-90} y={50} scale={1} level={0.8} />
          <text x={-4} y={22} textAnchor="middle" fontFamily={theme.fontDisplay} fontWeight={900} fontSize={60} fill={theme.outline}>
            &gt;
          </text>
          <text x={90} y={26} textAnchor="middle" fontFamily={theme.fontDisplay} fontWeight={900} fontSize={70} fill={theme.outline}>
            Zz
          </text>
          <path d="M42 -40 L140 40" stroke={theme.danger} strokeWidth={12} strokeLinecap="round" />
        </Bubble>
      </Layer>
      <AbsoluteFill>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <Chip light={light} x={540} y={290} text="MENIT 10" size={66} scale={pop(frame, at(24.5))} opacity={frame >= at(26.8) ? 0 : 1} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
