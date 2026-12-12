import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, Layer, ShotKey } from "../components/Camera";
import { PulseRippleSVG } from "../components/MotionKit";
import { DRIVER_X, FrontCar } from "../art/Car";
import { Chip, Phone, Question, Sparkle } from "../art/Props";
import { pop, sceneClock } from "../timing";
import { getTheme } from "../theme";
import { CarBackdrop } from "./backdrop";

const at = sceneClock("S06_Balik");
const light = "warm";
const theme = getTheme(light);
const KEYS: ShotKey[] = [
  { at: at(30.8), cx: 540, cy: 900, zoom: 1.08 },
  { at: at(33.0), cx: 500, cy: 880, zoom: 1.14 },
  { at: at(37.6), cx: 420, cy: 830, zoom: 1.42 },
];

export const S06_Balik: React.FC = () => {
  const frame = useCurrentFrame();
  const showCar = ease(frame, [at(30.75), at(31.05)], [0, 1]);
  const phoneShake = frame >= at(30.2) && frame < at(31) ? Math.sin(frame * 2.1) * 9 : 0;
  const jump = pop(frame, at(31.0));
  const key = frame >= at(32.1) ? 1 : 0;
  const engine = frame >= at(32.1) && frame < at(33.1) ? Math.sin(frame * 2.4) * 4 : 0;
  const question = pop(frame, at(33.2));
  const fifteen = pop(frame, at(34.1));
  const half = pop(frame, at(35.1));
  const sparkle = pop(frame, at(36.1));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: theme.panel }}>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          {frame >= at(30.2) ? <PulseRippleSVG cx={540} cy={720} color={theme.accent} periodFrames={24} minRadius={240} maxRadius={620} strokeWidth={14} /> : null}
          <Phone light={light} x={540 + phoneShake} y={720} text={frame >= at(30.2) ? "00:00" : "00:01"} alarm={frame >= at(30.2)} scale={1.02} />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: showCar }}>
        <CarBackdrop light={light} keys={KEYS} id="s06-sky" />
        <Layer keys={KEYS}>
          <FrontCar
            light={light}
            bounce={engine}
            headlights={key}
            driver={{ tilt: 0, drop: 140 * (1 - Math.min(1, jump)), headShift: 0 }}
            wife={{ tilt: -14 * Math.min(1, jump), headShift: -14 * Math.min(1, jump) }}
            cups={[
              { x: 500, level: 0 },
              { x: 580, level: 0 },
            ]}
          />
          <Question light={light} x={DRIVER_X + 200} y={720} size={150} scale={question} opacity={frame >= at(33.2) ? 1 : 0} />
          {[
            { dx: -115, dy: -300, offset: 0 },
            { dx: 118, dy: -318, offset: 4 },
            { dx: -150, dy: -190, offset: 7 },
          ].map(({ dx, dy, offset }) => (
            <Sparkle key={dx} light={light} x={DRIVER_X + dx} y={1010 + dy} scale={pop(frame, at(36.1) + offset) * 0.8} opacity={sparkle > 0 ? 1 : 0} />
          ))}
        </Layer>
        <AbsoluteFill>
          <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
            <Chip light={light} x={540} y={285} text="15 MENIT" size={62} scale={fifteen} opacity={frame >= at(34.1) ? 1 : 0} />
            <Chip light={light} x={540} y={395} text="SETENGAH PULAS" size={52} scale={half} opacity={frame >= at(35.1) ? 1 : 0} />
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
