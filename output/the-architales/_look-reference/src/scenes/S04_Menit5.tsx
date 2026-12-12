import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, Layer, ShotKey } from "../components/Camera";
import { FrontCar, SideCar } from "../art/Car";
import { Person } from "../art/People";
import { Chip, Notes, Zzz } from "../art/Props";
import { Ground, Hills, Sky, Warung } from "../art/Scenery";
import { pop, sceneClock } from "../timing";
import { getTheme } from "../theme";
import { CarBackdrop } from "./backdrop";

const at = sceneClock("S04_Menit5");
const light = "warm";
const theme = getTheme(light);
const HORIZON = 800;
const CAR_KEYS: ShotKey[] = [
  { at: 0, cx: 540, cy: 900, zoom: 1.1 },
  { at: at(17.8), cx: 420, cy: 860, zoom: 1.32 },
];
const WIDE_KEYS: ShotKey[] = [
  { at: at(17.5), cx: 500, cy: 900, zoom: 1.05 },
  { at: at(21.2), cx: 560, cy: 900, zoom: 1.1 },
  { at: at(24.6), cx: 620, cy: 900, zoom: 1.16 },
];

export const S04_Menit5: React.FC = () => {
  const frame = useCurrentFrame();
  const recline = ease(frame, [at(15.9), at(16.6)], [0, 1]);
  const wide = ease(frame, [at(17.6), at(18.1)], [0, 1]);
  const leave = ease(frame, [at(21.2), at(22.3)], [0, 1]);
  const carX = 330 + leave * leave * 1500;
  const point = ease(frame, [at(22.2), at(22.5)], [-8, 92]);
  const timerText = frame >= at(17.0) ? "MENIT 5" : "15:00";
  return (
    <AbsoluteFill>
      <CarBackdrop light={light} keys={CAR_KEYS} id="s04-sky" />
      <Layer keys={CAR_KEYS}>
        <FrontCar
          light={light}
          driver={{ tilt: 24 + recline * 6, drop: 46 + recline * 96, headShift: 16 }}
          wife={{ tilt: -10, headShift: -10 }}
          cups={[
            { x: 500, level: 0 },
            { x: 580, level: 0 },
          ]}
        />
        <Zzz light={light} x={420} y={760 + (1 - recline) * 40} frame={frame} scale={0.9} opacity={recline} />
      </Layer>
      <AbsoluteFill style={{ opacity: wide }}>
        <Layer keys={WIDE_KEYS} depth={0.4}>
          <Sky light={light} horizon={HORIZON} id="s04-wide-sky" />
          <Hills light={light} horizon={HORIZON} />
        </Layer>
        <Layer keys={WIDE_KEYS}>
          <Ground light={light} y={HORIZON} lines />
          <Warung light={light} x={840} y={HORIZON + 40} scale={0.76} />
          <SideCar light={light} x={150} y={930} scale={0.56} headDrop={26} />
          <Zzz light={light} x={170} y={700} frame={frame} scale={0.5} />
          <SideCar light={light} x={carX} y={1170} scale={1.02} body={theme.accent2} spin={leave * 900} windowDown />
          <Notes light={light} x={carX + 60} y={880} scale={1.15} frame={frame} opacity={ease(frame, [at(19.7), at(20.1)], [0, 1])} />
          <Person light={light} x={790} y={1130} scale={0.9} flip={1} armA={point} armB={-6} headTilt={frame >= at(22.2) ? 8 : 0} />
        </Layer>
      </AbsoluteFill>
      <AbsoluteFill>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <Chip light={light} x={540} y={290} text={timerText} size={66} scale={frame >= at(17.0) ? pop(frame, at(17.0)) : 1} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
