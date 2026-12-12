import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, Layer, ShotKey } from "../components/Camera";
import { FrontCar } from "../art/Car";
import { Zzz } from "../art/Props";
import { sceneClock, pop } from "../timing";
import { CarBackdrop } from "./backdrop";

const at = sceneClock("S01_Hook");
const light = "warm";
const KEYS: ShotKey[] = [
  { at: 0, cx: 420, cy: 830, zoom: 1.75 },
  { at: at(1.9), cx: 420, cy: 830, zoom: 1.85 },
  { at: at(3.5), cx: 540, cy: 900, zoom: 1.12 },
];

const HAND_DOWN = { x: 150, y: 120 };
const HAND_MOUTH = { x: 82, y: -190 };

export const S01_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const firstUp = ease(frame, [0, at(0.5), at(0.85)], [1, 1, 0]);
  const secondUp = ease(frame, [at(0.95), at(1.15), at(1.6), at(1.9)], [0, 1, 1, 0]);
  const up = Math.max(firstUp, secondUp);
  const hand = up > 0.02 ? { x: HAND_DOWN.x + (HAND_MOUTH.x - HAND_DOWN.x) * up, y: HAND_DOWN.y + (HAND_MOUTH.y - HAND_DOWN.y) * up } : null;
  const fall = ease(frame, [at(2.1), at(2.7)], [0, 1]);
  return (
    <AbsoluteFill>
      <CarBackdrop light={light} keys={KEYS} id="s01-sky" />
      <Layer keys={KEYS}>
        <FrontCar
          light={light}
          driver={{ hand, holdCup: true, tilt: fall * 24, drop: fall * 46, headShift: fall * 16 }}
          wife={{ tilt: -6 * fall, headShift: -8 * fall }}
          cups={[
            { x: 500, level: 0, opacity: frame >= at(0.85) ? 1 : 0 },
            { x: 580, level: frame >= at(1.9) ? 0 : 0.8, opacity: 1 },
          ].filter((_, i) => i === 0 || frame < at(0.95) || frame >= at(1.9))}
        />
        <Zzz light={light} x={430} y={640} frame={frame} scale={pop(frame, at(2.6))} opacity={frame >= at(2.6) ? 1 : 0} />
      </Layer>
    </AbsoluteFill>
  );
};
