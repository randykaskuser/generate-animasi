import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, Layer, ShotKey } from "./components/Camera";
import { Card, fadeIn, Fortress, GOLD, Person, pop, Sea, Sky, T } from "./art";

/** Narration seconds -> frame inside a scene that starts at `start` frames. */
const clock = (start: number) => (seconds: number) => Math.round(seconds * 30) - start;

const Cross: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y})`} stroke={T.danger} strokeWidth={22} strokeLinecap="round">
    <path d={`M -150 -90 L ${-150 + 300 * Math.min(p * 2, 1)} ${-90 + 180 * Math.min(p * 2, 1)}`} />
    {p > 0.5 && <path d={`M 150 -90 L ${150 - 300 * (p - 0.5) * 2} ${-90 + 180 * (p - 0.5) * 2}`} />}
  </g>
);

/** S01: "Bukan di Eropa atau Tiongkok." Two places struck out. */
export const S01_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const at = clock(0);
  const keys: ShotKey[] = [
    { at: 0, cx: 540, cy: 980, zoom: 1.15 },
    { at: 60, cx: 540, cy: 960, zoom: 1.0 },
  ];
  return (
    <AbsoluteFill>
      <Layer keys={keys} depth={0.4}>
        <Sky id="s01" top={T.sky} bottom={T.horizon} horizon={1920} />
      </Layer>
      <Layer keys={keys}>
        <Card x={540} y={900} text="EROPA" size={96} scale={pop(frame, at(0.4))} color={T.text} />
        <Cross x={540} y={900} p={ease(frame, [at(0.9), at(1.3)], [0, 1])} />
        <Card x={540} y={1130} text="TIONGKOK" size={96} scale={pop(frame, at(1.15))} color={T.text} />
        <Cross x={540} y={1130} p={ease(frame, [at(1.7), at(2.1)], [0, 1])} />
      </Layer>
    </AbsoluteFill>
  );
};

const ISLANDS = [
  "M 120 700 Q 180 600 300 760 Q 380 880 330 940 Q 240 900 120 700 Z",
  "M 360 990 Q 470 960 600 1000 Q 560 1040 380 1030 Z",
  "M 420 720 Q 520 600 620 700 Q 640 860 500 880 Q 400 850 420 720 Z",
  "M 690 700 Q 730 640 760 700 L 720 800 Q 780 820 800 900 L 740 880 Q 700 820 690 700 Z",
  "M 860 760 Q 980 700 1060 780 Q 1020 880 900 860 Z",
];

/** S02: "Benteng terluas versi rekor MURI justru berdiri di Indonesia." Map, then a push-in to Buton. */
export const S02_Rekor: React.FC = () => {
  const frame = useCurrentFrame();
  const at = clock(75);
  const keys: ShotKey[] = [
    { at: 0, cx: 540, cy: 820, zoom: 1.0 },
    { at: at(4.6), cx: 540, cy: 820, zoom: 1.08 },
    { at: at(5.4), cx: 770, cy: 860, zoom: 1.9 },
  ];
  const pin = pop(frame, at(5.2));
  return (
    <AbsoluteFill>
      <Layer keys={keys} depth={0.5}>
        <Sea y={-1200} frame={frame} />
      </Layer>
      <Layer keys={keys}>
        {ISLANDS.map((d, i) => (
          <path key={i} d={d} fill={T.ground} stroke={T.outline} strokeWidth={T.strokeEnvironment} opacity={fadeIn(frame, i * 3, 12)} />
        ))}
        <g transform={`translate(770 870) scale(${pin})`}>
          <path d="M 0 0 L -26 -50 A 30 30 0 1 1 26 -50 Z" fill={T.danger} stroke={T.outline} strokeWidth={4} />
          <circle cx={0} cy={-62} r={11} fill={T.text} />
        </g>
      </Layer>
      <AbsoluteFill>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <Card x={540} y={420} text="REKOR MURI" sub="BENTENG TERLUAS" scale={pop(frame, at(3.95))} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** S03: "Inilah Benteng Keraton Buton di Kota Baubau." Pull back from the gate to the whole fort. */
export const S03_Benteng: React.FC = () => {
  const frame = useCurrentFrame();
  const at = clock(200);
  const keys: ShotKey[] = [
    { at: 0, cx: 560, cy: 1040, zoom: 2.4 },
    { at: at(7.9), cx: 540, cy: 980, zoom: 1.0 },
  ];
  return (
    <AbsoluteFill>
      <Layer keys={keys} depth={0.3}>
        <Sky id="s03" top={T.sky} bottom={T.horizon} horizon={1100} />
      </Layer>
      <Layer keys={keys} depth={0.6}>
        <Sea y={1100} frame={frame} />
      </Layer>
      <Layer keys={keys}>
        <Fortress x={540} y={1160} s={0.95} />
        <Person x={210} y={1500} s={1.1} arm={ease(frame, [at(7.4), at(7.8)], [0, 70])} />
      </Layer>
      <AbsoluteFill>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <Card x={540} y={420} text="BAUBAU" sub="SULAWESI TENGGARA" size={72} scale={pop(frame, at(8.6))} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** S04: "Kelilingnya hampir tiga kilometer, dengan dua belas gerbang dan enam belas bastion." Numbers become props. */
export const S04_Angka: React.FC = () => {
  const frame = useCurrentFrame();
  const at = clock(300);
  const keys: ShotKey[] = [
    { at: 0, cx: 380, cy: 1000, zoom: 1.5 },
    { at: at(12.4), cx: 700, cy: 1000, zoom: 1.5 },
    { at: at(13.5), cx: 540, cy: 980, zoom: 1.05 },
  ];
  const gold = ease(frame, [at(13.6), at(14.4)], [0, 1]);
  return (
    <AbsoluteFill>
      <Layer keys={keys} depth={0.3}>
        <Sky id="s04" top={T.sky} bottom={T.horizon} horizon={1100} />
        <rect x={-1200} y={-1200} width={3480} height={2300} fill={GOLD.sky} opacity={gold * 0.6} />
      </Layer>
      <Layer keys={keys} depth={0.6}>
        <Sea y={1100} frame={frame} />
      </Layer>
      <Layer keys={keys}>
        <Fortress x={540} y={1160} s={0.95} />
      </Layer>
      <AbsoluteFill>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <Card x={540} y={420} text="± 2,7 KM" sub="KELILING" scale={pop(frame, at(10.9))} />
          <Card x={300} y={680} text="12" sub="GERBANG" size={96} scale={pop(frame, at(12.55))} color={T.accent2} />
          <Card x={780} y={680} text="16" sub="BASTION" size={96} scale={pop(frame, at(13.55))} color={T.accent2} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
