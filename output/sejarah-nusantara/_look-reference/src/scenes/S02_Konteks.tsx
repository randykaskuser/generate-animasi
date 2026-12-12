import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, Layer, ShotKey } from "../components/Camera";
import { SideCar } from "../art/Car";
import { Chip, Zzz } from "../art/Props";
import { Ground, Hills, LampPost, RoadSign, Sky, Warung } from "../art/Scenery";
import { pop, sceneClock } from "../timing";

const at = sceneClock("S02_Konteks");
const light = "warm";
const HORIZON = 900;
const KEYS: ShotKey[] = [
  { at: 0, cx: 540, cy: 900, zoom: 1.02 },
  { at: at(7.2), cx: 540, cy: 900, zoom: 1.08 },
  { at: at(8.2), cx: 390, cy: 960, zoom: 2.3 },
  { at: at(9.1), cx: 390, cy: 960, zoom: 2.4 },
];

export const S02_Konteks: React.FC = () => {
  const frame = useCurrentFrame();
  const nod = ease(frame, [at(7.7), at(8.1), at(8.3), at(8.6)], [0, 26, 8, 34]);
  const clock = pop(frame, at(3.8));
  const sign = pop(frame, at(6.0));
  return (
    <AbsoluteFill>
      <Layer keys={KEYS} depth={0.4}>
        <Sky light={light} horizon={HORIZON} id="s02-sky" />
        <Hills light={light} horizon={HORIZON} />
      </Layer>
      <Layer keys={KEYS} depth={0.8}>
        <Ground light={light} y={HORIZON} lines />
        <Warung light={light} x={790} y={HORIZON + 30} scale={0.86} />
        <LampPost light={light} x={560} y={HORIZON + 10} scale={1.1} />
      </Layer>
      <Layer keys={KEYS}>
        <RoadSign light={light} x={310} y={585} scale={sign} top="RUMAH" bottom="2 JAM" opacity={frame >= at(6.0) ? 1 : 0} />
        <SideCar light={light} x={400} y={1200} scale={1.18} headDrop={nod} />
        <Zzz light={light} x={440} y={880} frame={frame} scale={0.5} opacity={ease(frame, [at(8.4), at(8.6)], [0, 1])} />
      </Layer>
      <AbsoluteFill>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <Chip light={light} x={540} y={290} text="14:00" size={72} scale={clock} opacity={ease(frame, [at(7.3), at(7.7)], [1, 0])} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
