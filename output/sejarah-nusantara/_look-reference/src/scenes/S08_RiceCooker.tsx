import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, Layer, ShotKey } from "../components/Camera";
import { Bust } from "../art/People";
import { Cup, RiceCooker, Sleeper, Zzz } from "../art/Props";
import { Sky } from "../art/Scenery";
import { pop, sceneClock } from "../timing";
import { getTheme } from "../theme";

const at = sceneClock("S08_RiceCooker");
const light = "night";
const theme = getTheme(light);
const FLOOR_Y = 1180;
const KEYS: ShotKey[] = [
  { at: 0, cx: 540, cy: 960, zoom: 1 },
  { at: at(50.4), cx: 540, cy: 960, zoom: 1.02 },
];

export const S08_RiceCooker: React.FC = () => {
  const frame = useCurrentFrame();
  const on = ease(frame, [at(42.5), at(42.9)], [0, 1]);
  const awake = ease(frame, [at(46.1), at(46.4)], [0, 1]);
  const meter = ease(frame, [at(47.0), at(47.7), at(48.5), at(49.4)], [1, 0.55, 0.55, 0.16]);
  const meterIn = ease(frame, [at(46.1), at(46.5)], [0, 1]);
  const cup = pop(frame, at(48.3));
  const barX = 150;
  const barWidth = 780;
  return (
    <AbsoluteFill>
      <Layer keys={KEYS}>
        <Sky light={light} horizon={FLOOR_Y} id="s08-sky" />
        <rect x={120} y={520} width={300} height={300} rx={18} fill={theme.sky} stroke={theme.outline} strokeWidth={theme.strokeEnvironment} />
        <circle cx={330} cy={610} r={52} fill={theme.accent} />
        <path d="M270 520 L270 820 M120 670 L420 670" stroke={theme.outline} strokeWidth={theme.strokeEnvironment} />
        <rect x={-200} y={FLOOR_Y} width={1500} height={900} fill={theme.ground} />
        <rect x={-200} y={FLOOR_Y} width={1500} height={10} fill={theme.outline} opacity={0.3} />
        <Sleeper light={light} x={350} y={FLOOR_Y + 44} scale={0.9} breath={Math.sin(frame * 0.09)} opacity={1 - awake} />
        <Zzz light={light} x={230} y={FLOOR_Y - 150} scale={0.8} frame={frame} opacity={ease(frame, [at(44.2), at(44.5)], [0, 1]) * (1 - awake)} />
        <g opacity={awake}>
          <Bust light={light} variant="driver" x={310} y={FLOOR_Y + 30} scale={1.05} />
        </g>
        <RiceCooker light={light} x={800} y={FLOOR_Y + 30} scale={1.1} frame={frame} on={on} done={awake} />
      </Layer>
      <AbsoluteFill style={{ opacity: meterIn }}>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <text x={barX} y={288} fontFamily={theme.fontDisplay} fontWeight={900} fontSize={54} fill={theme.text}>
            KANTUK
          </text>
          <text x={barX + barWidth} y={286} textAnchor="end" fontFamily={theme.fontBody} fontWeight={600} fontSize={26} fill={theme.textSoft}>
            ilustrasi
          </text>
          <rect x={barX} y={310} width={barWidth} height={70} rx={35} fill={theme.panel} stroke={theme.outline} strokeWidth={theme.strokePanel} />
          <rect x={barX + 6} y={316} width={Math.max(0, (barWidth - 12) * meter)} height={58} rx={29} fill={theme.series1} />
          {frame >= at(48.3) ? <Cup light={light} x={barX + 500} y={490} scale={0.9 * cup} level={0.8} /> : null}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
