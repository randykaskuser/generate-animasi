import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, Layer, ShotKey } from "../components/Camera";
import { Sky } from "../art/Scenery";
import { sceneClock } from "../timing";
import { getTheme } from "../theme";

const at = sceneClock("S09_Data");
const light = "night";
const theme = getTheme(light);
const BASE_Y = 1130;
const MAX_H = 640;
const KEYS: ShotKey[] = [{ at: 0, cx: 540, cy: 960, zoom: 1 }];

const BARS = [
  { x: 200, label: "Plasebo", value: 100, start: 50.6, color: theme.textSoft },
  { x: 540, label: "Kopi saja", value: 34, start: 53.7, color: theme.accent2 },
  { x: 880, label: "Kopi + tidur", value: 9, start: 52.7, color: theme.series3 },
];

export const S09_Data: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Layer keys={KEYS}>
        <Sky light={light} horizon={1920} id="s09-sky" />
        <text x={540} y={300} textAnchor="middle" fontFamily={theme.fontDisplay} fontWeight={900} fontSize={theme.sizeTitle + 8} fill={theme.text}>
          Insiden keluar lajur
        </text>
        <path d={`M60 ${BASE_Y} H1020`} stroke={theme.textSoft} strokeWidth={6} strokeLinecap="round" />
        {BARS.map((bar) => {
          const grow = ease(frame, [at(bar.start), at(bar.start + 0.45)], [0, 1]);
          const height = (bar.value / 100) * MAX_H * grow;
          return (
            <g key={bar.label} opacity={grow > 0 ? 1 : 0}>
              <rect x={bar.x - 115} y={BASE_Y - height} width={230} height={height} rx={14} fill={bar.color} stroke={theme.outline} strokeWidth={theme.strokePanel} />
              <text x={bar.x} y={BASE_Y - height - 26} textAnchor="middle" fontFamily={theme.fontDisplay} fontWeight={900} fontSize={bar.value === 9 ? 96 : 76} fill={bar.value === 100 ? theme.textSoft : bar.color}>
                {Math.round(bar.value * grow)}%
              </text>
              <text x={bar.x} y={BASE_Y + 56} textAnchor="middle" fontFamily={theme.fontDisplay} fontWeight={900} fontSize={42} fill={theme.text}>
                {bar.label}
              </text>
            </g>
          );
        })}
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
        }}
      >
        Reyner & Horne, 1997 · simulator · 12 orang
      </div>
    </AbsoluteFill>
  );
};
