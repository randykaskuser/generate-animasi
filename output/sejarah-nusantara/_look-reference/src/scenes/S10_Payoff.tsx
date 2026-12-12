import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, Layer, ShotKey } from "../components/Camera";
import { DRIVER_X, FrontCar, RearCar, WIFE_X } from "../art/Car";
import { Chip, Sparkle, Zzz } from "../art/Props";
import { Road, Sky, TollGate } from "../art/Scenery";
import { pop, sceneClock } from "../timing";
import { CarBackdrop } from "./backdrop";

const at = sceneClock("S10_Payoff");
const light = "gold";
const HORIZON = 640;
const ROAD_KEYS: ShotKey[] = [
  { at: 0, cx: 540, cy: 960, zoom: 1 },
  { at: at(59), cx: 540, cy: 880, zoom: 1.08 },
];
const CAR_KEYS: ShotKey[] = [
  { at: at(58.7), cx: 400, cy: 830, zoom: 1.45 },
  { at: at(60.5), cx: 410, cy: 830, zoom: 1.5 },
  { at: at(61.3), cx: 680, cy: 830, zoom: 1.5 },
  { at: at(63.4), cx: 680, cy: 830, zoom: 1.56 },
];

export const S10_Payoff: React.FC = () => {
  const frame = useCurrentFrame();
  const inside = ease(frame, [at(58.6), at(58.95)], [0, 1]);
  const gate = ease(frame, [at(55.4), at(59)], [0.55, 1.08]);
  const clock = pop(frame, at(55.5));
  const wifeSleep = ease(frame, [at(59.5), at(61.2)], [0, 1]);
  return (
    <AbsoluteFill>
      <Layer keys={ROAD_KEYS} depth={0.3}>
        <Sky light={light} horizon={HORIZON} id="s10-sky" />
      </Layer>
      <Layer keys={ROAD_KEYS}>
        <Road light={light} horizon={HORIZON} frame={frame} />
        <TollGate light={light} x={540} y={HORIZON + 40 * gate} scale={gate} />
        <RearCar light={light} x={380} y={1240} scale={0.98} />
      </Layer>
      <AbsoluteFill style={{ opacity: inside }}>
        <CarBackdrop light={light} keys={CAR_KEYS} id="s10-car-sky" onRoad />
        <Layer keys={CAR_KEYS}>
          <FrontCar
            light={light}
            headlights={1}
            bounce={Math.sin(frame * 0.5) * 2}
            driver={{ tilt: 0 }}
            wife={{ tilt: -26 * wifeSleep, drop: 40 * wifeSleep, headShift: -6 * wifeSleep }}
            cups={[
              { x: 500, level: 0 },
              { x: 580, level: 0 },
            ]}
          />
          <Sparkle light={light} x={DRIVER_X + 112} y={700} scale={pop(frame, at(59.9)) * 0.7} opacity={frame >= at(59.9) ? 1 : 0} />
          <Sparkle light={light} x={DRIVER_X - 120} y={748} scale={pop(frame, at(60.1)) * 0.55} opacity={frame >= at(60.1) ? 1 : 0} />
          <Zzz light={light} x={WIFE_X + 20} y={730} frame={frame} scale={0.95 * ease(frame, [at(60.8), at(61.2)], [0, 1])} grow={ease(frame, [at(60.8), at(61.9)], [0.34, 1])} />
        </Layer>
      </AbsoluteFill>
      <AbsoluteFill>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <Chip light={light} x={540} y={285} text="16:15" size={72} scale={clock} opacity={ease(frame, [at(58.6), at(58.9)], [1, 0])} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
