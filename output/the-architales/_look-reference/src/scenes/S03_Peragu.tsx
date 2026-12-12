import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, Layer, ShotKey } from "../components/Camera";
import { FrontCar, WIFE_X } from "../art/Car";
import { Bubble, Cup, EyeIcon, Phone, Question, Zzz } from "../art/Props";
import { pop, sceneClock } from "../timing";
import { getTheme } from "../theme";
import { CarBackdrop } from "./backdrop";

const at = sceneClock("S03_Peragu");
const light = "warm";
const theme = getTheme(light);
const KEYS: ShotKey[] = [
  { at: 0, cx: 540, cy: 900, zoom: 1.12 },
  { at: at(9.2), cx: 700, cy: 800, zoom: 1.5 },
  { at: at(12.6), cx: 700, cy: 790, zoom: 1.6 },
];

export const S03_Peragu: React.FC = () => {
  const frame = useCurrentFrame();
  const turn = ease(frame, [at(8.9), at(9.3)], [0, -12]);
  const question = pop(frame, at(9.3));
  const bubble = pop(frame, at(9.8));
  const snore = frame >= at(11.4);
  const phone = ease(frame, [at(12.7), at(13.2)], [2400, 720]);
  const dim = ease(frame, [at(12.7), at(13.2)], [0, 0.55]);
  return (
    <AbsoluteFill>
      <CarBackdrop light={light} keys={KEYS} id="s03-sky" />
      <Layer keys={KEYS}>
        <FrontCar
          light={light}
          driver={{ tilt: 24, drop: 46, headShift: 16 }}
          wife={{ tilt: turn, headShift: turn }}
          cups={[
            { x: 500, level: 0 },
            { x: 580, level: 0 },
          ]}
        />
        <Question light={light} x={WIFE_X + 150} y={740} scale={question} opacity={frame >= at(9.3) ? 1 : 0} />
        <Bubble light={light} x={WIFE_X - 30} y={410} scale={bubble} width={440} height={200} tailX={30} opacity={frame >= at(9.8) ? 1 : 0}>
          <Cup light={light} x={-110} y={50} scale={0.95} level={0.8} />
          <path d="M-46 0 H22 M6 -16 L24 0 L6 16" fill="none" stroke={theme.outline} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          {snore ? <Zzz light={light} x={60} y={60} scale={0.62} frame={frame} /> : <EyeIcon light={light} x={120} y={0} scale={0.9} />}
        </Bubble>
      </Layer>
      <AbsoluteFill style={{ backgroundColor: theme.panel, opacity: dim }} />
      <AbsoluteFill>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <Phone light={light} x={540} y={phone} text="15:00" scale={1.02} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
