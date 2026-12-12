import React from "react";
import { CineScene, type LightBeat, type MoodKey, type GlowLight, type RayLight } from "../components/Cinema";
import { Birds, DepthPlane, DepthStage, Sway, type Anchor, type DepthKey } from "../components/DepthStage";
import { Foliage, GrassTuft, TexOver } from "../components/Texture";
import type { Theme } from "../theme";
import { GROUND_Y } from "./Labels";

export const textProps = (t: Theme, size: number, fill: string) => ({
  textAnchor: "middle" as const,
  fontFamily: t.fontDisplay,
  fontWeight: 900,
  fontSize: size,
  fill,
});

// ------------------------------------------------------------------ stage: one depth camera + cinema lighting per scene

export interface StageProps {
  keys: DepthKey[];
  anchor: Anchor;
  mood: MoodKey[];
  lights?: GlowLight[];
  rays?: RayLight[];
  beats?: LightBeat[];
  drift?: number;
  impacts?: number[];
  planes: { k: number; blur?: number; node: React.ReactNode }[];
}

/** Akal dan Otak stage: CineScene grade, motivated lights and beats around a DepthStage of N art planes. */
export const Stage: React.FC<StageProps> = ({ keys, anchor, mood, lights = [], rays = [], beats = [], drift = 3, impacts = [], planes }) => (
  <CineScene keys={keys} lighting={{ mood, lights, rays, beats }} camera={{ drift, impacts }}>
    <DepthStage keys={keys} anchor={anchor} drift={drift} impacts={impacts} impactStrength={14} dof={1.1}>
      {planes.map((p, i) => (
        <DepthPlane key={i} k={p.k} blur={p.blur}>
          {p.node}
        </DepthPlane>
      ))}
    </DepthStage>
  </CineScene>
);

// ------------------------------------------------------------------ props

/** Big title card that springs up (Akal dan Otak TitleCard). */
export const TitleCard: React.FC<{ t: Theme; x: number; y: number; lines: string[]; pop: number; size?: number; fill?: string; rotate?: number }> = ({
  t,
  x,
  y,
  lines,
  pop,
  size = 80,
  fill,
  rotate = -3,
}) => {
  if (pop <= 0.001) return null;
  const w = Math.max(...lines.map((l) => l.length)) * size * 0.64 + 110;
  const h = lines.length * size * 1.1 + 64;
  return (
    <g transform={`translate(${x} ${y}) scale(${pop}) rotate(${rotate})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill={fill ?? t.accent} stroke={t.outline} strokeWidth={6} />
      {lines.map((l, i) => (
        <text key={l} y={-h / 2 + 32 + size * 0.9 + i * size * 1.1} {...textProps(t, size, t.outline)}>
          {l}
        </text>
      ))}
    </g>
  );
};

/** Red stamp cross drawn over a label: `draw` 0..1. */
export const Cross: React.FC<{ t: Theme; x: number; y: number; draw: number; size?: number }> = ({ t, x, y, draw, size = 120 }) => {
  if (draw <= 0) return null;
  const a = Math.min(draw * 2, 1);
  const b = Math.max(draw * 2 - 1, 0);
  const stroke = (p: number, s: number, key: number) => {
    const d = `M ${-size * s} ${-size * 0.6} L ${-size * s + 2 * size * s * p} ${-size * 0.6 + 1.2 * size * p}`;
    return (
      <g key={key}>
        <path d={d} stroke={t.outline} strokeWidth={34} strokeLinecap="round" />
        <path d={d} stroke={t.cross} strokeWidth={22} strokeLinecap="round" />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      {stroke(a, -1, 0)}
      {b > 0 && stroke(b, 1, 1)}
    </g>
  );
};

/** Map pin that drops in from above (`drop` spring 0..~1.1). */
export const Pin: React.FC<{ t: Theme; x: number; y: number; drop: number }> = ({ t, x, y, drop }) => {
  if (drop <= 0.001) return null;
  const fall = (1 - Math.min(drop, 1)) * -260;
  const squash = drop > 1 ? 1 - (drop - 1) * 2 : 1;
  return (
    <g transform={`translate(${x} ${y + fall}) scale(${1 / squash} ${squash})`}>
      <path d="M 0 0 L -30 -60 A 36 36 0 1 1 30 -60 Z" fill={t.cross} stroke={t.outline} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={0} cy={-74} r={13} fill={t.bubble} />
    </g>
  );
};

const ISLANDS = [
  "M -300 -120 Q -250 -200 -150 -70 Q -90 30 -130 70 Q -210 40 -300 -120 Z",
  "M -110 110 Q 0 85 120 120 Q 90 150 -90 145 Z",
  "M -60 -160 Q 30 -250 110 -170 Q 130 -40 10 -30 Q -80 -50 -60 -160 Z",
  "M 160 -170 Q 200 -220 230 -170 L 195 -90 Q 250 -70 270 0 L 215 -15 Q 170 -70 160 -170 Z",
  "M 320 -120 Q 420 -170 500 -100 Q 470 -10 350 -20 Z",
];
/** Buton, south-east of Sulawesi, in map-board coordinates. */
export const BUTON = { x: 342, y: 30 };

/** Wall map of the archipelago in a wooden frame, centred on (x, y). `glow` lights Buton. */
export const MapBoard: React.FC<{ t: Theme; x: number; y: number; glow?: number }> = ({ t, x, y, glow = 0 }) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <TexOver shape={<rect x={-380} y={-280} width={960} height={520} rx={18} fill={t.desk} stroke={t.outline} strokeWidth={t.strokeEnvironment} />} layers={["wood"]} />
    <rect x={-350} y={-250} width={900} height={460} rx={8} fill={t.mapSea} stroke={t.outline} strokeWidth={3} />
    {[-150, 0, 150].map((gy) => (
      <line key={gy} x1={-350} y1={gy} x2={550} y2={gy} stroke={t.bubble} strokeWidth={2} opacity={0.35} />
    ))}
    {ISLANDS.map((d, i) => (
      <path key={i} d={d} transform="translate(80 0)" fill={t.mapLand} stroke={t.outline} strokeWidth={4} />
    ))}
    <circle cx={BUTON.x} cy={BUTON.y} r={18 + glow * 40} fill={t.accent} opacity={glow * 0.5} />
    <ellipse cx={BUTON.x} cy={BUTON.y} rx={14} ry={9} fill={t.mapLand} stroke={t.outline} strokeWidth={3} />
  </g>
);

// ------------------------------------------------------------------ study set (planes)

export const STUDY_ANCHOR = { x: 700, y: 900 };

/** Far: the bright street seen through the window. */
export const StudyOutside: React.FC<{ t: Theme }> = ({ t }) => (
  <g>
    <rect x={-1400} y={-1200} width={4400} height={3600} fill={t.windowSky} />
    <circle cx={260} cy={360} r={80} fill="#FFF3C4" />
    <Foliage cx={0} cy={560} r={120} fill={t.grass} stroke={t.outline} strokeWidth={4} seed={3} />
    <Birds x={-200} y={260} w={600} h={160} count={3} size={12} color={t.outline} />
  </g>
);

/** Back wall with the window hole and the wall map. */
export const StudyWall: React.FC<{ t: Theme; children?: React.ReactNode }> = ({ t, children }) => (
  <g>
    <TexOver
      shape={<path d={`M -1400 -1200 H 3000 V ${GROUND_Y} H -1400 Z M -60 300 V 660 H 240 V 300 Z`} fillRule="evenodd" fill={t.roomWall} stroke={t.outline} strokeWidth={0} />}
      layers={["plaster", "slab"]}
    />
    <rect x={-60} y={300} width={300} height={360} fill="none" stroke={t.outline} strokeWidth={t.strokeEnvironment} />
    <path d="M 90 300 V 660 M -60 480 H 240" stroke={t.windowFrame} strokeWidth={14} />
    {children}
  </g>
);

/** Floor, desk with a spinning globe (focal plane extras go in `children`). */
export const StudyFloor: React.FC<{ t: Theme; frame: number; children?: React.ReactNode }> = ({ t, frame, children }) => (
  <g>
    <TexOver shape={<rect x={-1400} y={GROUND_Y} width={4400} height={1400} fill={t.roomFloor} />} layers={["wood", "slab"]} />
    <rect x={-1400} y={GROUND_Y} width={4400} height={14} fill={t.outline} opacity={0.3} />
    <g transform={`translate(240 ${GROUND_Y})`}>
      <TexOver shape={<rect x={-150} y={-300} width={300} height={34} rx={8} fill={t.desk} stroke={t.outline} strokeWidth={t.strokeEnvironment} />} layers={["wood"]} />
      <rect x={-130} y={-266} width={26} height={266} fill={t.desk} stroke={t.outline} strokeWidth={3} />
      <rect x={104} y={-266} width={26} height={266} fill={t.desk} stroke={t.outline} strokeWidth={3} />
      <g transform={`translate(0 -380) rotate(${Math.sin(frame / 30) * 6})`}>
        <circle r={70} fill={t.mapSea} stroke={t.outline} strokeWidth={4} />
        <path d={`M ${-40 + (frame % 140) * 0.6 - 30} -30 q 40 -30 70 10 q -20 40 -60 30 Z`} fill={t.mapLand} stroke={t.outline} strokeWidth={3} />
      </g>
      <rect x={-10} y={-312} width={20} height={12} fill={t.outline} />
    </g>
    {children}
  </g>
);

/** Foreground: a pot plant and a stack of books, out of focus, at the bottom corners. */
export const StudyFront: React.FC<{ t: Theme }> = ({ t }) => (
  <g>
    <Sway x={-60} y={GROUND_Y + 380} amp={3} period={70}>
      <Foliage cx={-60} cy={GROUND_Y + 200} r={150} fill={t.grass} stroke={t.outline} strokeWidth={5} seed={9} />
    </Sway>
    <rect x={-150} y={GROUND_Y + 300} width={180} height={200} rx={20} fill={t.structure} stroke={t.outline} strokeWidth={5} />
    {[0, 1, 2].map((i) => (
      <TexOver key={i} shape={<rect x={1260 - i * 10} y={GROUND_Y + 380 - i * 60} width={320} height={56} rx={8} fill={[t.accent2, t.shirtA, t.accent][i]} stroke={t.outline} strokeWidth={5} />} layers={["fabric"]} />
    ))}
  </g>
);

// ------------------------------------------------------------------ coast set (planes)

export const COAST_ANCHOR = { x: 800, y: 900 };

export const CoastSky: React.FC<{ t: Theme }> = ({ t }) => (
  <g>
    <rect x={-3000} y={-2000} width={8000} height={3200} fill={t.sky} />
    <rect x={-3000} y={620} width={8000} height={600} fill={t.horizon} opacity={0.65} />
    <circle cx={1500} cy={380} r={110} fill="#FFF3C4" />
    <Birds x={-200} y={220} w={1800} h={260} count={6} size={14} color={t.outline} />
  </g>
);

export const CoastSea: React.FC<{ t: Theme; frame: number }> = ({ t, frame }) => (
  <g>
    <rect x={-3000} y={860} width={8000} height={1600} fill={t.sea} />
    {[0, 1, 2, 3, 4].map((row) => (
      <path
        key={row}
        d={Array.from({ length: 40 }, (_, i) => {
          const x = -3000 + i * 220 - ((frame * (0.8 + row * 0.35)) % 220);
          return `M ${x} ${900 + row * 80} q 36 -16 72 0`;
        }).join(" ")}
        stroke={t.seaLight}
        strokeWidth={6}
        fill="none"
        strokeLinecap="round"
      />
    ))}
    <path d="M 1700 880 Q 1900 780 2200 880 Z" fill={t.coral} stroke={t.outline} strokeWidth={4} opacity={0.8} />
  </g>
);

/** Fortress wall from x0 to x1 (top at y) on a coral hill. `gates` and `bastions` light up 0..1. */
export const FortHill: React.FC<{ t: Theme; frame: number; x0: number; x1: number; y: number; gates?: number; bastions?: number }> = ({
  t,
  frame,
  x0,
  x1,
  y,
  gates = 0,
  bastions = 0,
}) => {
  const n = 4;
  const bx = Array.from({ length: n }, (_, i) => x0 + 80 + ((x1 - x0 - 160) * i) / (n - 1));
  const gx = bx.slice(0, -1).map((b, i) => (b + bx[i + 1]) / 2);
  const bob = (i: number) => bastions * Math.max(0, Math.sin((frame - i * 5) / 4)) * 14;
  return (
    <g strokeLinejoin="round">
      <TexOver shape={<path d={`M -2000 ${y + 300} Q 1000 ${y + 140} 4000 ${y + 300} L 4000 2600 L -2000 2600 Z`} fill={t.coral} stroke={t.outline} strokeWidth={t.strokeEnvironment} />} layers={["sand", "patches"]} />
      <TexOver shape={<rect x={x0} y={y} width={x1 - x0} height={260} fill={t.stone} stroke={t.outline} strokeWidth={t.strokeEnvironment} />} layers={["stone", "slab"]} />
      {[1, 2, 3, 4, 5].map((r) => (
        <path key={r} d={`M ${x0} ${y + r * 44} H ${x1}`} stroke={t.stoneDark} strokeWidth={4} />
      ))}
      {gx.map((g) => (
        <g key={g}>
          <circle cx={g} cy={y + 170} r={100} fill={t.accent} opacity={gates * 0.45} />
          <path d={`M ${g - 60} ${y + 260} V ${y + 150} Q ${g} ${y + 80} ${g + 60} ${y + 150} V ${y + 260} Z`} fill={t.panel} stroke={t.outline} strokeWidth={t.strokeEnvironment} />
        </g>
      ))}
      {bx.map((b, i) => (
        <g key={b} transform={`translate(${b} ${y - bob(i)})`}>
          <circle cx={0} cy={-40} r={90} fill={t.accent} opacity={bastions * 0.35} />
          <TexOver shape={<path d="M -100 260 L -110 -120 L 110 -120 L 100 260 Z" fill={t.stone} stroke={t.outline} strokeWidth={t.strokeEnvironment} />} layers={["stone", "ball"]} />
          {[-80, -20, 40].map((m) => (
            <rect key={m} x={m} y={-170} width={40} height={50} fill={t.stone} stroke={t.outline} strokeWidth={4} />
          ))}
          <rect x={-20} y={-70} width={110} height={28} rx={14} fill={t.panel} stroke={t.outline} strokeWidth={4} />
        </g>
      ))}
      <g transform={`translate(${(x0 + x1) / 2} ${y - 120})`}>
        <path d="M 0 0 V -260" stroke={t.outline} strokeWidth={10} />
        <path d={`M 0 -260 Q 60 ${-270 + Math.sin(frame / 6) * 14} 120 -250 Q 60 ${-220 + Math.sin(frame / 6 + 1) * 14} 0 -200 Z`} fill={t.flag} stroke={t.outline} strokeWidth={5} />
      </g>
    </g>
  );
};

/** The grassy ridge Kamu stands on (focal plane); actors go in `children`. */
export const Ridge: React.FC<{ t: Theme; children?: React.ReactNode }> = ({ t, children }) => (
  <g>
    <TexOver shape={<path d={`M -2000 ${GROUND_Y + 20} Q 600 ${GROUND_Y - 60} 4000 ${GROUND_Y + 20} L 4000 2800 L -2000 2800 Z`} fill={t.grass} stroke={t.outline} strokeWidth={t.strokeEnvironment} />} layers={["grass", "patches"]} />
    {children}
  </g>
);

/** Foreground grass tufts swaying at the bottom. */
export const FrontGrass: React.FC<{ t: Theme; from: number; to: number }> = ({ t, from, to }) => (
  <g>
    {Array.from({ length: Math.ceil((to - from) / 260) }, (_, i) => (
      <GrassTuft key={i} x={from + i * 260} y={GROUND_Y + 520 + (i % 2) * 40} fill={t.grass} stroke={t.outline} sway={1} />
    ))}
  </g>
);
