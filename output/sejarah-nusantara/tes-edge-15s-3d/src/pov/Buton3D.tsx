import React from "react";
import { useCurrentFrame } from "remotion";
import { Chip, Tag } from "../art/Kit";
import type { GlowLight, LightBeat, MoodKey, RayLight } from "../components/Cinema";
import { TexOver } from "../components/Texture";
import { T, mixHex } from "../theme";
import { at, pop, ramp, track, window01 } from "../timing";
import {
  PovFrame,
  affineTo,
  box,
  cylinder,
  daySky,
  feetShadow,
  figure,
  flat,
  k,
  makeCamera,
  quantBlur,
  rectY,
  texTf,
  type Env,
  type Node,
  type ShotBase,
} from "./engine";
import { H, W, camSpace, norm, polyPts, project, v, type CamSpace, type V3 } from "./proj";

// 3D POV test of the Buton narration on the Akal dan Otak engine. Two sets in one world: a study with a wall
// map (around the origin) and the Buton fortress on a coral hill by the sea (around x = 100).

const C = T.c;
export const TOTAL = 476;
const B = {
  eropa: at("Eropa"),
  tiongkok: at("Tiongkok"),
  benteng: at("Benteng"),
  muri: at("MURI"),
  indonesia: at("Indonesia"),
  inilah: at("Inilah"),
  keraton: at("Keraton"),
  baubau: at("Baubau"),
  keliling: at("Kelilingnya"),
  km: at("kilometer"),
  gerbang: at("gerbang"),
  bastion: at("bastion"),
};
const ROOM: Env = { mode: "room", light: norm(v(-0.6, 0.5, 0.3)), warm: C.lampWarm, warmAmt: 0.08 };
const SUN: Env = { mode: "sun", light: norm(v(0.35, 0.6, -0.7)), warm: C.sunLight, fog: { near: 30, span: 90, max: 0.45, color: C.skyLow } };
const FORT_X = 100;
const WALL_Z = 22;

// ======================================================================== study
const MAP = { o: v(-0.2, 1.1, 5.98), w: 2.4, h: 1.3 };
const BUTON_UV = { u: 0.8, v: 0.52 };
const ISLANDS = [
  "M 0.06 0.35 Q 0.12 0.2 0.22 0.42 Q 0.27 0.62 0.23 0.7 Q 0.14 0.62 0.06 0.35 Z",
  "M 0.24 0.78 Q 0.37 0.74 0.5 0.8 Q 0.46 0.86 0.27 0.85 Z",
  "M 0.3 0.25 Q 0.4 0.1 0.5 0.24 Q 0.52 0.5 0.4 0.52 Q 0.3 0.48 0.3 0.25 Z",
  "M 0.6 0.22 Q 0.64 0.13 0.68 0.22 L 0.64 0.38 Q 0.71 0.42 0.74 0.55 L 0.67 0.52 Q 0.62 0.4 0.6 0.22 Z",
  "M 0.84 0.3 Q 0.93 0.2 0.99 0.34 Q 0.97 0.5 0.86 0.48 Z",
];

const studyWorld = (cs: CamSpace, f: number) => {
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];
  const q = (pts: V3[], fill: string, key: string, layers: ("plaster" | "slab" | "wood")[] = ["plaster", "slab"]) => {
    const p = polyPts(cs, pts);
    if (!p) return;
    ground.push(<TexOver key={key} shape={<polygon points={p} fill={fill} stroke={T.outline} strokeWidth={T.strokeEnv} strokeLinejoin="round" />} layers={layers} line={false} tf={texTf(cs, pts)} />);
  };
  const wall = C.studyWall;
  // back wall (z = 6), side walls, floor, ceiling. Window hole in the left wall.
  q([v(-3, 0, 6), v(3, 0, 6), v(3, 3, 6), v(-3, 3, 6)], wall, "back");
  q([v(3, 0, -1), v(3, 0, 6), v(3, 3, 6), v(3, 3, -1)], mixHex(wall, "#000000", 0.12), "right");
  q([v(-3, 0, -1), v(-3, 0, 1.5), v(-3, 3, 1.5), v(-3, 3, -1)], mixHex(wall, "#000000", 0.18), "lw0");
  q([v(-3, 0, 4), v(-3, 0, 6), v(-3, 3, 6), v(-3, 3, 4)], mixHex(wall, "#000000", 0.18), "lw1");
  q([v(-3, 0, 1.5), v(-3, 0, 4), v(-3, 0.9, 4), v(-3, 0.9, 1.5)], mixHex(wall, "#000000", 0.18), "lw2");
  q([v(-3, 2.4, 1.5), v(-3, 2.4, 4), v(-3, 3, 4), v(-3, 3, 1.5)], mixHex(wall, "#000000", 0.18), "lw3");
  const win = polyPts(cs, [v(-3.01, 0.9, 1.5), v(-3.01, 0.9, 4), v(-3.01, 2.4, 4), v(-3.01, 2.4, 1.5)]);
  if (win) ground.unshift(<polygon key="winsky" points={win} fill={C.sunLight} />);
  q(rectY(-3, 3, -1, 6, 3), mixHex(wall, "#000000", 0.3), "ceil");
  q(rectY(-3, 3, -1, 6, 0), C.homeFloor, "floor", ["wood"]);
  // wall map in a wooden frame
  nodes.push(box(cs, { x0: MAP.o.x - 0.08, x1: MAP.o.x + MAP.w + 0.08, y0: MAP.o.y - 0.08, y1: MAP.o.y + MAP.h + 0.08, z0: 5.93, z1: 5.99, color: C.desk, tex: true }, "frame", ROOM));
  const tf = affineTo(cs, v(MAP.o.x, MAP.o.y + MAP.h, 5.92), v(MAP.w, 0, 0), v(0, -MAP.h, 0));
  const glow = ramp(f, B.indonesia + 6, 12);
  if (tf) {
    ground.length;
    nodes.push({
      d: project(cs, v(MAP.o.x + MAP.w / 2, MAP.o.y + MAP.h / 2, 5.9))?.z ?? 99,
      el: (
        <g key="map" transform={tf}>
          <rect x={0} y={0} width={1} height={1} fill={C.mapSea} stroke={T.outline} strokeWidth={0.004} />
          {ISLANDS.map((d, i) => (
            <path key={i} d={d} fill={C.mapLand} stroke={T.outline} strokeWidth={0.004} />
          ))}
          <circle cx={BUTON_UV.u} cy={BUTON_UV.v} r={0.02 + glow * 0.05} fill={T.accent} opacity={glow * 0.55} />
          <ellipse cx={BUTON_UV.u} cy={BUTON_UV.v} rx={0.014} ry={0.02} fill={C.mapLand} stroke={T.outline} strokeWidth={0.003} />
        </g>
      ),
    });
  }
  // desk with a spinning globe by the window
  nodes.push(box(cs, { x0: -2.6, x1: -1.6, y0: 0.72, y1: 0.78, z0: 4.4, z1: 5.2, color: C.desk, tex: true }, "desk", ROOM));
  [
    [-2.55, 4.45],
    [-1.7, 4.45],
    [-2.55, 5.1],
    [-1.7, 5.1],
  ].forEach(([x, z], i) => nodes.push(box(cs, { x0: x, x1: x + 0.06, y0: 0, y1: 0.72, z0: z, z1: z + 0.06, color: C.desk }, `dl${i}`, ROOM)));
  const globe = cylinder(cs, ROOM, v(-2.1, 0, 4.8), 0.22, 0.85, 1.25, C.mapSea, "globe", { seg: 14 });
  if (globe) nodes.push(globe);
  // books on the floor, front left
  [0, 1, 2].forEach((i) => nodes.push(box(cs, { x0: 1.6, x1: 2.2, y0: i * 0.1, y1: (i + 1) * 0.1, z0: 0.4 + i * 0.02, z1: 0.8 + i * 0.02, color: [C.book1, C.book2, C.book3][i], line: 0.6 }, `bk${i}`, ROOM)));
  return { ground, nodes };
};

// ======================================================================== fortress
const BASTIONS = [-9, -3, 3, 9];
const GATES = [-6, 0, 6];

const fortWorld = (cs: CamSpace, f: number) => {
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];
  ground.push(...daySky(cs, f, SUN.light, "fsky"));
  // sea, then the coral hill and grass ridge
  const sea = polyPts(cs, rectY(FORT_X - 400, FORT_X + 400, WALL_Z + 10, WALL_Z + 600, -2));
  if (sea) ground.push(<polygon key="sea" points={sea} fill={C.sea} />);
  for (let r = 0; r < 6; r++) {
    const z = WALL_Z + 14 + r * 12;
    const off = ((f * 0.03 + r * 1.7) % 4) - 2;
    const wv = flat(cs, rectY(FORT_X - 60 + off, FORT_X + 60 + off, z, z + 0.4, -1.98), C.seaLight, `wave${r}`, 0, 0.6);
    if (wv) ground.push(wv);
  }
  const hillW = rectY(FORT_X - 200, FORT_X + 200, -40, WALL_Z + 12, 0);
  const hill = polyPts(cs, hillW);
  if (hill) ground.push(<TexOver key="hill" shape={<polygon points={hill} fill={C.coral} stroke={T.outline} strokeWidth={T.strokeEnv} />} layers={["sand", "patches"]} line={false} tf={texTf(cs, hillW)} />);
  const grassW = rectY(FORT_X - 200, FORT_X + 200, -40, WALL_Z - 6, 0.01);
  const grass = polyPts(cs, grassW);
  if (grass) ground.push(<TexOver key="grass" shape={<polygon points={grass} fill={C.grass} stroke={T.outline} strokeWidth={T.strokeEnv} />} layers={["grass", "patches"]} line={false} tf={texTf(cs, grassW)} />);
  // wall, bastions, gates
  const gatesOn = ramp(f, B.gerbang - 4, 8);
  const bastOn = ramp(f, B.bastion - 4, 8);
  nodes.push(box(cs, { x0: FORT_X - 12, x1: FORT_X + 12, y0: 0, y1: 4, z0: WALL_Z, z1: WALL_Z + 1.2, color: C.stone, tex: true }, "wall", SUN));
  BASTIONS.forEach((bx, i) => {
    const lift = bastOn * Math.max(0, Math.sin((f - B.bastion - i * 5) / 4)) * 0.25;
    nodes.push(box(cs, { x0: FORT_X + bx - 1.2, x1: FORT_X + bx + 1.2, y0: 0, y1: 5.6 + lift, z0: WALL_Z - 1.4, z1: WALL_Z + 1.2, color: bastOn > 0.5 ? mixHex(C.stone, T.accent, 0.25 * bastOn) : C.stone, tex: true }, `bas${i}`, SUN));
    [-0.8, 0, 0.8].forEach((m, j) =>
      nodes.push(box(cs, { x0: FORT_X + bx + m - 0.25, x1: FORT_X + bx + m + 0.25, y0: 5.6 + lift, y1: 6.1 + lift, z0: WALL_Z - 1.4, z1: WALL_Z - 0.9, color: C.stone }, `mer${i}-${j}`, SUN)),
    );
    nodes.push(box(cs, { x0: FORT_X + bx - 0.15, x1: FORT_X + bx + 0.15, y0: 3.9, y1: 4.1, z0: WALL_Z - 2.2, z1: WALL_Z - 1.4, color: T.outline }, `can${i}`, SUN));
  });
  GATES.forEach((gx, i) => {
    const g = flat(cs, [v(FORT_X + gx - 0.9, 0, WALL_Z - 0.02), v(FORT_X + gx + 0.9, 0, WALL_Z - 0.02), v(FORT_X + gx + 0.9, 2.4, WALL_Z - 0.02), v(FORT_X + gx, 3.0, WALL_Z - 0.02), v(FORT_X + gx - 0.9, 2.4, WALL_Z - 0.02)], mixHex(T.panel, T.accent, gatesOn * 0.5), `gate${i}`, 1);
    if (g) nodes.push({ d: (project(cs, v(FORT_X + gx, 1, WALL_Z))?.z ?? 99) - 0.01, el: g });
  });
  // flag on the middle bastion, waving
  const pole = cylinder(cs, SUN, v(FORT_X + 3, 6.1, WALL_Z - 0.2), 0.06, 0, 2.6, T.outline, "pole", { seg: 6 });
  if (pole) nodes.push(pole);
  const wv = Math.sin(f / 6) * 0.25;
  const flag = flat(cs, [v(FORT_X + 3, 8.7, WALL_Z - 0.2), v(FORT_X + 4.4, 8.5 + wv, WALL_Z - 0.2 + wv), v(FORT_X + 3, 8.1, WALL_Z - 0.2)], C.flag, "flag", 1);
  if (flag) nodes.push({ d: (project(cs, v(FORT_X + 3.5, 8.4, WALL_Z))?.z ?? 99) - 0.02, el: flag });
  return { ground, nodes };
};

// ======================================================================== kamu
const REST_R = { x: 84, y: -272 };
const REST_L = { x: -70, y: -300 };
type P2 = { x: number; y: number };
const mix = (a: P2, b: P2, t: number): P2 => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

const kamuAt = (f: number) => {
  if (f < 58) {
    const up = ramp(f, B.eropa - 6, 10) * (1 - ramp(f, B.tiongkok + 24, 12));
    const right = ramp(f, B.tiongkok - 8, 10);
    const aim = mix({ x: -40, y: -760 }, { x: 220, y: -720 }, right);
    const shake = f < 14 ? Math.sin(f / 1.6) * 0.5 : 0;
    return { pos: v(0, 0, 3), face: { x: 0, z: -1 }, walk: 0, handL: REST_L, handR: mix(REST_R, aim, up), look: shake + (-0.6 + 1.2 * right) * up };
  }
  if (f < 200) {
    const z = track(f, [[58, 3], [B.muri + 4, 5.0]], 40);
    const walking = f < B.muri;
    const point = ramp(f, at("berdiri") - 6, 12);
    return { pos: v(0.6, 0, z), face: { x: 0, z: 1 }, walk: walking ? f / 4 : 0, handL: REST_L, handR: mix(REST_R, { x: 120, y: -760 }, point), look: 0 };
  }
  if (f < 300) {
    const present = ramp(f, B.inilah - 6, 14);
    return { pos: v(FORT_X - 2, 0, 12), face: { x: 0, z: 1 }, walk: 0, handL: REST_L, handR: mix(REST_R, { x: 200, y: -700 }, present), look: 0 };
  }
  const stop = B.bastion + 6;
  const x = FORT_X - 9 + Math.min(f - 300, stop - 300) * 0.11;
  const walking = f < stop;
  const proud = ramp(f, stop, 12);
  return { pos: v(x, 0, 15), face: { x: 1, z: 0 }, walk: walking ? f / 4 : 0, handL: mix(REST_L, { x: -60, y: -420 }, proud), handR: mix(REST_R, { x: 60, y: -420 }, proud), look: 0 };
};

// ======================================================================== shots
interface Shot extends ShotBase {
  set: "study" | "fort";
}
const kx = (f: number) => kamuAt(f).pos.x;
const SHOTS: Shot[] = [
  // front medium in the study, snap to EROPA side, whip to TIONGKOK side
  {
    set: "study",
    keys: [
      k(0, v(0.2, 1.45, 0.1), v(0, 1.35, 3), 900),
      k(B.eropa - 2, v(0.15, 1.5, 0.2), v(0, 1.4, 3), 920, "glide"),
      k(B.eropa + 6, v(-0.5, 1.7, 0.7), v(-0.7, 1.9, 3), 1000, "snap", -3),
      k(B.tiongkok - 2, v(-0.5, 1.7, 0.75), v(-0.7, 1.9, 3), 1010, "glide", -3),
      k(B.tiongkok + 6, v(0.6, 1.7, 0.7), v(0.8, 1.9, 3), 1000, "whip", 3),
      k(58, v(0.4, 1.6, 0.4), v(0.4, 1.7, 3), 940, "settle", 0),
    ],
    drift: 3,
    focus: 3,
    dof: 2.2,
    rays: true,
  },
  // high three-quarter behind Kamu as he walks to the wall map
  { set: "study", keys: [k(58, v(-2.0, 2.4, 0.3), v(0.6, 1.4, 5.5), 780), k(150, v(-1.3, 2.1, 2.4), v(0.8, 1.6, 6), 820, "glide", 2)], drift: 2, focus: 4, dof: 2.4, rays: true },
  // close on the map: dolly in to Buton, pin drop
  { set: "study", keys: [k(150, v(1.7, 1.8, 3.4), v(1.7, 1.7, 6), 900), k(B.indonesia + 4, v(1.75, 1.78, 4.3), v(1.75, 1.75, 6), 980, "snap"), k(200, v(1.75, 1.76, 4.6), v(1.75, 1.75, 6), 1020, "glide")], drift: 2, focus: 1.4, dof: 2.0 },
  // fortress: from behind Kamu low, pull back and up to the whole fort
  {
    set: "fort",
    keys: [
      k(200, v(FORT_X - 2.6, 1.3, 10.6), v(FORT_X - 1.6, 1.9, 13.5), 760),
      k(B.inilah + 2, v(FORT_X - 2.6, 1.3, 10.5), v(FORT_X - 1.6, 2.0, 13.5), 760, "glide"),
      k(B.baubau, v(FORT_X - 6, 4.5, 2), v(FORT_X, 4, WALL_Z), 700, "settle"),
      k(300, v(FORT_X - 4.5, 4.0, 3.5), v(FORT_X + 1, 4, WALL_Z), 740, "glide", 2),
    ],
    drift: 4,
    focus: 18,
    dof: 1.6,
    rays: true,
  },
  // track along the wall beside Kamu, then crane up and land wide in gold light
  {
    set: "fort",
    keys: [
      k(300, v(FORT_X - 10.5, 1.5, 10.5), v(FORT_X - 8.5, 2.2, WALL_Z), 760),
      k(B.bastion + 4, v(kx(B.bastion + 4) - 1.4, 1.6, 10.6), v(kx(B.bastion + 4) + 0.6, 2.4, WALL_Z), 760, "linear"),
      k(B.bastion + 30, v(FORT_X, 9, 0), v(FORT_X, 3.4, WALL_Z), 620, "settle"),
      k(TOTAL, v(FORT_X, 9.2, -0.5), v(FORT_X, 3.4, WALL_Z), 610, "glide"),
    ],
    drift: 3,
    focus: 8,
    dof: 1.4,
    rays: true,
  },
];
const STARTS = [0, 58, 150, 200, 300];
const CAM = makeCamera(SHOTS, STARTS, { impacts: [{ at: B.indonesia + 6, amp: 0.6 }] });

export const MOOD: MoodKey[] = [
  { at: 0, mood: "day" },
  { at: B.indonesia, mood: "day" },
  { at: B.indonesia + 8, mood: "aha" },
  { at: 200, mood: "day" },
  { at: B.bastion + 10, mood: "day" },
  { at: B.bastion + 40, mood: "gold" },
];
const BEATS: LightBeat[] = [
  { at: B.tiongkok + 18, kind: "flash", color: "#FFE2E2", length: 10 },
  { at: B.indonesia + 6, kind: "flash", color: "#FFF3C8", length: 12 },
  { at: B.keraton, kind: "sweep", color: "#FFF3C8", length: 20 },
  { at: B.gerbang, kind: "sweep", color: "#FFE7B0", length: 20 },
];

/** Red stamp cross over a chip (screen space). */
const Cross: React.FC<{ x: number; y: number; draw: number; size: number }> = ({ x, y, draw, size }) => {
  if (draw <= 0) return null;
  const line = (p: number, s: number, key: string) => {
    const d = `M ${x - size * s} ${y - size * 0.5} L ${x - size * s + 2 * size * s * p} ${y - size * 0.5 + size * p}`;
    return (
      <g key={key}>
        <path d={d} stroke={T.outline} strokeWidth={32} strokeLinecap="round" />
        <path d={d} stroke={C.cross} strokeWidth={20} strokeLinecap="round" />
      </g>
    );
  };
  return (
    <g>
      {line(Math.min(draw * 2, 1), 1, "a")}
      {draw > 0.5 && line((draw - 0.5) * 2, -1, "b")}
    </g>
  );
};

/** Map pin in screen space dropping onto a projected point. */
const Pin: React.FC<{ x: number; y: number; drop: number; s: number }> = ({ x, y, drop, s }) => {
  if (drop <= 0.001) return null;
  const fall = (1 - Math.min(drop, 1)) * -300;
  return (
    <g transform={`translate(${x} ${y + fall}) scale(${s})`}>
      <path d="M 0 0 L -30 -60 A 36 36 0 1 1 30 -60 Z" fill={C.cross} stroke={T.outline} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={0} cy={-74} r={13} fill={C.bubble} />
    </g>
  );
};

export const ButonScene: React.FC = () => {
  const f = useCurrentFrame();
  const { cam, i, shot } = CAM.cameraAt(f);
  const cs = camSpace(cam);
  const s = SHOTS[i];
  const w = s.set === "study" ? studyWorld(cs, f) : fortWorld(cs, f);
  const env = s.set === "study" ? ROOM : SUN;
  const km = kamuAt(f);
  const shadows = [feetShadow(cs, env, v(km.pos.x, 0, km.pos.z), "kms", 0.6)];
  const kn = figure(cs, km.pos, km.face, { kind: "kamu", costume: "buton-adat", walk: km.walk, handL: km.handL, handR: km.handR, look: km.look }, "kamu");
  if (kn) w.nodes.push(kn);
  // Buton guards at the three gates (buton-prajurit: kampurui, sarung, keris, tombak, shield)
  if (s.set === "fort") {
    GATES.forEach((gx, j) => {
      const pos = v(FORT_X + gx + 1.3, 0, WALL_Z - 1.0);
      const g = figure(cs, pos, { x: 0, z: -1 }, { kind: "crowd", costume: "buton-prajurit", handL: { x: -110, y: -330 }, handR: { x: 100, y: -300 }, bob: Math.sin((f + j * 13) / 22) * 3 }, `guard${j}`);
      if (g) w.nodes.push(g);
      shadows.push(feetShadow(cs, env, pos, `gs${j}`, 0.6));
    });
  }
  w.nodes.sort((a, b) => b.d - a.d);

  const lights: GlowLight[] = [];
  const rays: RayLight[] = [];
  const add = (p: V3, radius: number, color: string, intensity: number) => {
    const qq = project(cs, p);
    if (qq && qq.x > -900 && qq.x < W + 900 && qq.y > -900 && qq.y < H + 900) lights.push({ x: qq.x, y: qq.y, radius: Math.min(1000, (cs.cam.f * radius) / qq.z), color, intensity });
  };
  let raySrc: { x: number; y: number } | null = null;
  if (s.set === "study") {
    add(v(-3, 1.7, 2.75), 2.2, C.sunLight, 0.55);
    add(v(0, 2.9, 3), 1.6, C.lampWarm, 0.3);
    add(v(MAP.o.x + BUTON_UV.u * MAP.w, MAP.o.y + (1 - BUTON_UV.v) * MAP.h, 5.9), 0.5, "#FFD76A", 0.5 * ramp(f, B.indonesia + 6, 10));
    raySrc = project(cs, v(-3, 1.8, 2.75));
  } else {
    add(v(FORT_X + 30, 40, 120), 30, C.sunLight, 0.5);
    add(v(FORT_X, 3, WALL_Z - 2), 6, "#FFE7B0", 0.25 * ramp(f, B.bastion, 20));
    raySrc = project(cs, v(FORT_X + 30, 40, 120));
  }
  if (shot.rays && raySrc) rays.push({ x: raySrc.x, y: raySrc.y, angle: (Math.atan2(H * 0.75 - raySrc.y, W / 2 - raySrc.x) * 180) / Math.PI, length: 2100, spread: 26, count: 6, color: C.sunLight, intensity: 0.3 });

  // screen-space labels, anchored to world points
  const P = (p: V3) => project(cs, p);
  const kh = P(v(km.pos.x, 2.15, km.pos.z));
  const mapPin = P(v(MAP.o.x + BUTON_UV.u * MAP.w, MAP.o.y + (1 - BUTON_UV.v) * MAP.h, 5.9));
  const fortTop = P(v(FORT_X, 7.5, WALL_Z));
  const cross = (o: number) => ramp(f, B.tiongkok + o, 10);
  const overlay = (
    <>
      {f < 58 && (
        <>
          <Chip x={330} y={780} text="EROPA" pop={pop(f, B.eropa - 3)} size={64} fill={C.bubble} color={C.bubbleText} rotate={-4} />
          <Cross x={330} y={810} draw={cross(10)} size={140} />
          <Chip x={760} y={900} text="TIONGKOK" pop={pop(f, B.tiongkok - 3)} size={64} fill={C.bubble} color={C.bubbleText} rotate={3} />
          <Cross x={760} y={930} draw={cross(18)} size={170} />
        </>
      )}
      {f >= 58 && f < 150 && kh && <Tag x={kh.x} y={kh.y - 30} text="KAMU" pop={window01(f, 62, 100, 8)} size={26} />}
      {f >= 58 && f < 200 && <Chip x={540} y={420} text="REKOR MURI" pop={pop(f, B.muri - 4) * (1 - ramp(f, B.indonesia - 4, 8))} size={70} fill={T.accent} color={T.outline} rotate={-3} />}
      {f >= 150 && f < 200 && mapPin && <Pin x={mapPin.x} y={mapPin.y} drop={pop(f, B.indonesia - 2)} s={1.4} />}
      {f >= 150 && f < 200 && mapPin && <Tag x={mapPin.x} y={mapPin.y + 70} text="BUTON" pop={pop(f, B.indonesia + 8)} size={34} />}
      {f >= 200 && f < 300 && fortTop && (
        <>
          <Chip x={fortTop.x} y={Math.max(380, fortTop.y - 60)} text="KERATON BUTON" pop={pop(f, B.keraton - 2)} size={56} rotate={-3} />
          <Chip x={fortTop.x} y={Math.max(380, fortTop.y - 60) + 110} text="BAUBAU · SULTRA" pop={pop(f, B.baubau - 4)} size={40} fill={C.bubble} color={C.bubbleText} rotate={2} />
        </>
      )}
      {f >= 300 && (
        <>
          <Chip x={540} y={400} text="± 2,7 KM KELILING" pop={pop(f, B.km - 2)} size={54} rotate={-3} />
          <Chip x={330} y={530} text="12 GERBANG" pop={pop(f, B.gerbang - 2)} size={50} fill={T.accent2} color={T.outline} rotate={3} />
          <Chip x={760} y={530} text="16 BASTION" pop={pop(f, B.bastion - 2)} size={50} fill={T.accent2} color={T.outline} rotate={-2} />
        </>
      )}
    </>
  );
  return (
    <PovFrame
      nodes={w.nodes}
      ground={[...w.ground, ...shadows]}
      background={s.set === "study" ? C.studyWall : C.skyTop}
      groundBlur={shot.dof > 2 ? quantBlur(shot.dof * 0.4) : 0}
      shot={shot}
      fz={0}
      mb={CAM.motionBlur(f, cam, i)}
      mood={MOOD}
      lights={lights}
      rays={rays}
      beats={BEATS}
      overlay={overlay}
    />
  );
};
