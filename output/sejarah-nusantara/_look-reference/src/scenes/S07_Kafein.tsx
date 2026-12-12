import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, Layer, ShotKey } from "../components/Camera";
import { Cup } from "../art/Props";
import { Sky } from "../art/Scenery";
import { pop, sceneClock } from "../timing";
import { getTheme } from "../theme";

const at = sceneClock("S07_Kafein");
const light = "night";
const theme = getTheme(light);
const KEYS: ShotKey[] = [
  { at: 0, cx: 540, cy: 1000, zoom: 0.45 },
  { at: at(38.0), cx: 540, cy: 1000, zoom: 1 },
  { at: at(42.6), cx: 540, cy: 1000, zoom: 1.03 },
];

const AXIS_X0 = 250;
const AXIS_X1 = 830;
const AXIS_Y0 = 1000;
const AXIS_Y1 = 580;
const MINUTES_MAX = 60;

const levelAt = (minute: number) => {
  const t = Math.min(minute / 40, 1);
  const rise = t * t * (3 - 2 * t);
  const fall = minute > 40 ? ((minute - 40) / 20) * 0.08 : 0;
  return rise - fall;
};

const curvePath = (toMinute: number) => {
  const points: string[] = [];
  for (let m = 0; m <= toMinute; m += 1) {
    const x = AXIS_X0 + (m / MINUTES_MAX) * (AXIS_X1 - AXIS_X0);
    const y = AXIS_Y0 - levelAt(m) * (AXIS_Y0 - AXIS_Y1);
    points.push(`${m === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(" ");
};

export const S07_Kafein: React.FC = () => {
  const frame = useCurrentFrame();
  const minute = ease(frame, [at(38.2), at(41.4)], [0, 60]);
  const peak = pop(frame, at(41.2));
  const peakX = AXIS_X0 + (40 / MINUTES_MAX) * (AXIS_X1 - AXIS_X0);
  const labels = [0, 20, 40, 60];
  return (
    <AbsoluteFill>
      <Layer keys={[{ at: 0, cx: 540, cy: 960, zoom: 1 }]}>
        <Sky light={light} horizon={1920} id="s07-sky" />
      </Layer>
      <Layer keys={KEYS}>
        <circle cx={540} cy={760} r={470} fill={theme.skin} stroke={theme.outline} strokeWidth={8} />
        <circle cx={540} cy={760} r={436} fill={theme.panel} />
        <text x={540} y={420} textAnchor="middle" fontFamily={theme.fontDisplay} fontWeight={900} fontSize={theme.sizeTitle} fill={theme.text}>
          Kadar kafein
        </text>
        <path d={`M${AXIS_X0} ${AXIS_Y1} L${AXIS_X0} ${AXIS_Y0} L${AXIS_X1} ${AXIS_Y0}`} fill="none" stroke={theme.textSoft} strokeWidth={6} strokeLinecap="round" />
        {labels.map((label) => (
          <text
            key={label}
            x={AXIS_X0 + (label / MINUTES_MAX) * (AXIS_X1 - AXIS_X0)}
            y={AXIS_Y0 + 52}
            textAnchor="middle"
            fontFamily={theme.fontDisplay}
            fontWeight={900}
            fontSize={38}
            fill={label === 40 ? theme.accent : theme.textSoft}
          >
            {label}
          </text>
        ))}
        <path d={curvePath(minute)} fill="none" stroke={theme.accent2} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
        <Cup light={light} x={AXIS_X0 + 56} y={AXIS_Y0 - 12} scale={0.72 * pop(frame, at(37.9))} level={0.8} />
        {frame >= at(41.2) ? (
          <g transform={`translate(${peakX} ${AXIS_Y1}) scale(${peak})`}>
            <path d={`M0 12 L0 ${AXIS_Y0 - AXIS_Y1}`} stroke={theme.accent} strokeWidth={5} strokeDasharray="14 12" />
            <circle r={20} fill={theme.accent} stroke={theme.outline} strokeWidth={5} />
          </g>
        ) : null}
        {frame >= at(41.2) ? (
          <text
            x={peakX}
            y={AXIS_Y1 - 34}
            textAnchor="middle"
            fontFamily={theme.fontDisplay}
            fontWeight={900}
            fontSize={46}
            fill={theme.accent}
            opacity={Math.min(peak, 1)}
          >
            ± 40 menit
          </text>
        ) : null}
        <text x={540} y={1096} textAnchor="middle" fontFamily={theme.fontBody} fontWeight={600} fontSize={24} fill={theme.textSoft}>
          Bentuk kurva: ilustrasi
        </text>
      </Layer>
      <div
        style={{
          position: "absolute",
          top: 1250,
          left: 40,
          right: 40,
          textAlign: "center",
          fontFamily: theme.fontBody,
          fontWeight: 600,
          fontSize: 26,
          color: theme.textSoft,
          opacity: ease(frame, [at(38.4), at(38.9)], [0, 1]),
        }}
      >
        Liguori dkk., 1997
      </div>
    </AbsoluteFill>
  );
};
