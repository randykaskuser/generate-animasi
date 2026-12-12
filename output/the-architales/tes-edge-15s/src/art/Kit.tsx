// Faceless person rig, the one source for 3D POV and 2D stage videos. Copy it to src/art/Kit.tsx.
// One drawing (Body) with two front doors: Person reads the project's global theme T (3D POV), Figure takes the theme as its `t` prop (2D stage).
// Add per-video props in the project copy; bring rig fixes back here.
import React from "react";
import { Easing, interpolate } from "remotion";
import * as themeModule from "../theme";
import { costumeOf, type Costume } from "./costumes";

/** The global theme of a 3D POV project (`export const T` in src/theme.ts). Person, Tag and Bear read it. */
export interface GlobalTheme {
  outline: string;
  skin: string;
  stroke: number;
  panel: string;
  text: string;
  font: string;
  c: Record<string, string>;
}
/** The theme a 2D stage project passes as `t` (the result of its getTheme()). `freeze` is only needed for `frost`. */
export interface FigureTheme {
  outline: string;
  skin: string;
  strokeCharacter: number;
  masShirt: string;
  masCollar: string;
  wifeShirt: string;
  wifeHijab: string;
  trousers: string;
  skirt: string;
  shoe: string;
  panel: string;
  text: string;
  bubble: string;
  bubbleText: string;
  fontDisplay: string;
  freeze?: string;
}
// A 2D stage theme has no `T` export, so it is read off the module object: undefined there, and only the
// 3D exports (Person, Tag, Bear, Chip and Mark without `t`) touch it.
const themeExports = themeModule as unknown as { T: GlobalTheme };
const T = themeExports.T;

export interface Pt {
  x: number;
  y: number;
}

/** Figure geometry in local units (feet at y = 0, before scale). */
export const RIG = { hip: -250, torsoTop: -512, shoulder: -472, head: -566, headR: 58, upper: 112, fore: 108 };
export const REST_L: Pt = { x: -84, y: -272 };
export const REST_R: Pt = { x: 84, y: -272 };

/** Local hand target for a world point, for a figure standing at (fx, fy) with `scale`. */
export const toLocal = (world: Pt, fx: number, fy: number, scale: number): Pt => ({ x: (world.x - fx) / scale, y: (world.y - fy) / scale });

export const mixPt = (a: Pt, b: Pt, t: number): Pt => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

/** Eased 0..1 ramp over `len` frames starting at `from` (the same curve as `ramp` in a project's timing.ts). */
const ramp = (frame: number, from: number, len = 18) =>
  interpolate(frame, [from, from + len], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.33, 0, 0.67, 1) });

/** Hand position along eased keys [[frame, pt], ...]. */
export const pose = (f: number, keys: [number, Pt][], len = 10): Pt => {
  let p = keys[0][1];
  for (const [k, target] of keys.slice(1)) {
    if (f <= k - len) break;
    p = mixPt(p, target, ramp(f, k - len, len));
  }
  return p;
};

/** Two-bone arm: shoulder, elbow (bent outward) and hand, reaching for `target` in local units. */
const solveArm = (side: -1 | 1, target: Pt) => {
  const s = { x: side * 60, y: RIG.shoulder + 10 };
  const dx = target.x - s.x;
  const dy = target.y - s.y;
  const reach = RIG.upper + RIG.fore - 2;
  const d = Math.max(30, Math.min(reach, Math.hypot(dx, dy)));
  const a = Math.atan2(dy, dx);
  const cosA = (RIG.upper ** 2 + d ** 2 - RIG.fore ** 2) / (2 * RIG.upper * d);
  const A = Math.acos(Math.max(-1, Math.min(1, cosA)));
  const e1 = { x: s.x + Math.cos(a + A) * RIG.upper, y: s.y + Math.sin(a + A) * RIG.upper };
  const e2 = { x: s.x + Math.cos(a - A) * RIG.upper, y: s.y + Math.sin(a - A) * RIG.upper };
  const elbow = side * e1.x > side * e2.x ? e1 : e2;
  const hand = { x: s.x + Math.cos(a) * d, y: s.y + Math.sin(a) * d };
  return { s, elbow, hand };
};

const Limb: React.FC<{ outline: string; stroke: number; color: string; d: string; width: number }> = ({ outline, stroke, color, d, width }) => (
  <>
    <path d={d} fill="none" stroke={outline} strokeWidth={width + stroke * 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
  </>
);

const frostMix = (col: string, f: number, freeze?: string) => {
  if (!f || !freeze) return col;
  const a = col.replace("#", "");
  const b = freeze.replace("#", "");
  const ch = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16);
  return `#${[0, 2, 4].map((i) => Math.round(ch(a, i) + (ch(b, i) - ch(a, i)) * f * 0.55).toString(16).padStart(2, "0")).join("")}`;
};

/** Pose props shared by Person (3D POV) and Figure (2D stage). */
export interface PoseProps {
  x: number;
  y: number;
  scale: number;
  /** Head tilt in degrees (positive = toward screen right). */
  tilt?: number;
  /** Head shift -1..1, a look to the side. */
  look?: number;
  /** Whole-body lean in degrees, pivoting at the feet. */
  lean?: number;
  /** Hop height in local px. */
  bob?: number;
  /** Walk phase; the legs swing with it. */
  walk?: number;
  /** 0 standing .. 1 seated (thighs forward, shins down). */
  sit?: number;
  /** false hides legs and shoes (someone under a blanket). */
  legs?: boolean;
  handL?: Pt;
  handR?: Pt;
  /** Raised index finger 0..1 on each hand. */
  fingerL?: number;
  fingerR?: number;
  /** Things held in each hand, drawn at the hand in local units. */
  holdL?: React.ReactNode;
  holdR?: React.ReactNode;
  /** Something pinned on the chest (a badge), drawn above the torso. */
  pin?: React.ReactNode;
  /** Draw the right arm behind the body (hidden phone). */
  behindR?: boolean;
  /** Mirror (faces left). */
  flip?: boolean;
  /** Overall tint toward the freeze colour, 0..1 (frozen people turn pale blue). */
  frost?: number;
  opacity?: number;
  /** Period or regional costume (id from art/costumes.ts or a Costume). Same look in 2D and 3D. */
  costume?: string | Costume;
}

/** Resolved colours and parts of one figure; Person and Figure each build it from their own theme. */
interface Look {
  outline: string;
  stroke: number;
  skin: string;
  shirt: string;
  trousers: string;
  shoe: string;
  skirt: string;
  /** Long skirt instead of trouser legs (while standing). */
  skirted: boolean;
  /** V collar on the chest. */
  collar?: string;
  /** Hair cap on the round head. */
  hair?: string;
  /** Hijab: replaces the round head. */
  hijab?: string;
  /** Doctor's coat: front seam plus a stethoscope in this colour. */
  scope?: string;
  /** Trouser legs sit this many units further out from the hip pivot. */
  legOut: number;
  costume?: Costume;
}

/** Costume colours override the figure's own: shirt, trousers, collar; a head cloth replaces hair. */
const dress = (k: Look, c?: Costume): Look =>
  c ? { ...k, costume: c, shirt: c.shirt, trousers: c.trousers, collar: c.collar ?? undefined, hair: c.head ? undefined : k.hair, skirted: false, legOut: k.legOut } : k;

const Tombak: React.FC<{ outline: string }> = ({ outline }) => (
  <g>
    <line x1={0} y1={180} x2={0} y2={-430} stroke={outline} strokeWidth={16} strokeLinecap="round" />
    <line x1={0} y1={180} x2={0} y2={-430} stroke="#8A5A2E" strokeWidth={9} strokeLinecap="round" />
    <path d="M0 -500 L18 -430 L0 -412 L-18 -430 Z" fill="#C9CED6" stroke={outline} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-10} y={-418} width={20} height={14} fill="#B8333C" stroke={outline} strokeWidth={3} />
  </g>
);

/** Kampurui: a woven head cloth wrapped like a destar, with a folded peak; `back` hides the face side. */
const Kampurui: React.FC<{ c: NonNullable<Costume["head"]>; outline: string; stroke: number }> = ({ c, outline, stroke }) => (
  <g>
    <path d={`M-62 -6 Q-66 -66 0 -72 Q66 -66 62 -6 Q32 -22 0 -22 Q-32 -22 -62 -6 Z`} fill={c.color} stroke={outline} strokeWidth={stroke} strokeLinejoin="round" />
    <path d="M-58 -16 Q0 -34 58 -16" fill="none" stroke={c.accent} strokeWidth={7} />
    <path d="M-50 -40 Q0 -56 50 -40" fill="none" stroke={c.accent} strokeWidth={4} opacity={0.8} />
    <path d="M22 -66 L48 -102 L54 -58 Z" fill={c.color} stroke={outline} strokeWidth={stroke} strokeLinejoin="round" />
    <path d="M30 -70 L46 -92" stroke={c.accent} strokeWidth={4} />
  </g>
);

/** The one drawing. Faceless flat figure (channel cutout grammar): plain round head, no facial marks; emotion by pose only. */
const Body: React.FC<PoseProps & { k: Look }> = ({
  k,
  x,
  y,
  scale,
  tilt = 0,
  look = 0,
  lean = 0,
  bob = 0,
  walk = 0,
  sit = 0,
  legs = true,
  handL = REST_L,
  handR = REST_R,
  fingerL = 0,
  fingerR = 0,
  holdL,
  holdR,
  pin,
  behindR = false,
  flip,
  opacity,
}) => {
  const swing = Math.sin(walk) * 16 * (1 - sit);
  const arm = (side: -1 | 1, target: Pt, finger: number, hold: React.ReactNode) => {
    const { s, elbow, hand } = solveArm(side, target);
    return (
      <g>
        <Limb outline={k.outline} stroke={k.stroke} color={k.shirt} width={32} d={`M${s.x} ${s.y} L${elbow.x.toFixed(1)} ${elbow.y.toFixed(1)} L${hand.x.toFixed(1)} ${hand.y.toFixed(1)}`} />
        {hold ? <g transform={`translate(${hand.x.toFixed(1)} ${hand.y.toFixed(1)})`}>{hold}</g> : null}
        {finger > 0.01 && <rect x={hand.x - 7} y={hand.y - 18 - 26 * finger} width={14} height={26 * finger + 12} rx={7} fill={k.skin} stroke={k.outline} strokeWidth={k.stroke} />}
        <circle cx={hand.x} cy={hand.y} r={18} fill={k.skin} stroke={k.outline} strokeWidth={k.stroke} />
      </g>
    );
  };
  const shoe = (dx: number, dy = 0) => <path d={`M${dx - 26} ${dy - 2} C${dx - 26} ${dy - 26} ${dx + 22} ${dy - 28} ${dx + 30} ${dy - 8} L${dx + 32} ${dy + 2} L${dx - 28} ${dy + 2} Z`} fill={k.shoe} stroke={k.outline} strokeWidth={3} />;
  const headCx = look * 12;
  // Seated: hips drop to chair height, thighs point forward (toward screen right before flip).
  const hipDrop = sit * 118;
  const leg = (side: number) => {
    const hx = side * 28;
    if (sit > 0.01) {
      const knee = { x: hx + 110 * sit, y: RIG.hip + hipDrop + 6 };
      return (
        <g key={side}>
          <Limb outline={k.outline} stroke={k.stroke} color={k.trousers} width={40} d={`M${hx} ${RIG.hip + hipDrop - 8} L${knee.x} ${knee.y} L${knee.x + 4} -14`} />
          {shoe(knee.x + 14)}
        </g>
      );
    }
    return (
      <g key={side} transform={`rotate(${side < 0 ? swing : -swing} ${hx} ${RIG.hip})`}>
        <rect x={hx - 21 + side * k.legOut} y={RIG.hip - 12} width={42} height={-RIG.hip + 2} rx={16} fill={k.trousers} stroke={k.outline} strokeWidth={k.stroke} />
        {shoe(hx + side * 2)}
      </g>
    );
  };
  return (
    <g opacity={opacity} transform={`translate(${x} ${y - bob * scale}) scale(${flip === undefined ? scale : `${flip ? -scale : scale} ${scale}`}) rotate(${lean})`}>
      {!legs ? null : k.skirted && sit < 0.01 ? (
        <>
          {shoe(-26)}
          {shoe(26)}
          <path d={`M-62 ${RIG.hip - 18} L62 ${RIG.hip - 18} L92 -20 Q0 -6 -92 -20 Z`} fill={k.skirt} stroke={k.outline} strokeWidth={k.stroke} strokeLinejoin="round" />
        </>
      ) : (
        <>
          {leg(-1)}
          {leg(1)}
        </>
      )}
      {k.costume?.sarung && legs && sit < 0.01 && (
        <g>
          <path
            d={`M-70 ${RIG.hip - 16} L70 ${RIG.hip - 16} L${78 + Math.abs(swing) * 0.6} ${k.costume.sarung.length === "lutut" ? -120 : -60} L${-78 - Math.abs(swing) * 0.6} ${k.costume.sarung.length === "lutut" ? -120 : -60} Z`}
            fill={k.costume.sarung.color}
            stroke={k.outline}
            strokeWidth={k.stroke}
            strokeLinejoin="round"
          />
          {[0.25, 0.5, 0.75].map((u) => {
            const yy = RIG.hip - 16 + u * ((k.costume!.sarung!.length === "lutut" ? -120 : -60) - RIG.hip + 16);
            return <line key={u} x1={-72 - u * 6} y1={yy} x2={72 + u * 6} y2={yy} stroke={k.costume!.sarung!.stripe} strokeWidth={u === 0.5 ? 9 : 5} />;
          })}
          <line x1={34} y1={RIG.hip - 14} x2={46} y2={k.costume.sarung.length === "lutut" ? -122 : -62} stroke={k.outline} strokeWidth={3} opacity={0.6} />
        </g>
      )}
      <g transform={`translate(0 ${hipDrop})`}>
        {behindR && arm(1, handR, fingerR, holdR)}
        <rect x={-66} y={RIG.torsoTop} width={132} height={-RIG.torsoTop + RIG.hip + 16} rx={44} fill={k.shirt} stroke={k.outline} strokeWidth={k.stroke} />
        {k.collar && <path d={`M-30 ${RIG.torsoTop + 2} L0 ${RIG.torsoTop + 40} L30 ${RIG.torsoTop + 2} Z`} fill={k.collar} stroke={k.outline} strokeWidth={3} strokeLinejoin="round" />}
        {k.costume?.sash && <rect x={-68} y={RIG.hip - 6} width={136} height={30} rx={10} fill={k.costume.sash} stroke={k.outline} strokeWidth={3} />}
        {k.costume?.keris && (
          <g transform={`translate(-30 ${RIG.hip + 6}) rotate(-28)`}>
            <path d="M-8 -8 Q-16 -40 0 -54 Q14 -40 8 -8 Z" fill="#6B3E1F" stroke={k.outline} strokeWidth={3} strokeLinejoin="round" />
            <rect x={-12} y={-10} width={24} height={50} rx={8} fill="#8A5A2E" stroke={k.outline} strokeWidth={3} />
          </g>
        )}
        {k.scope && (
          <>
            <line x1={0} y1={RIG.torsoTop + 10} x2={0} y2={RIG.hip + 10} stroke={k.outline} strokeWidth={3} />
            <path d={`M-26 ${RIG.torsoTop + 30} q 26 60 52 0`} fill="none" stroke={k.scope} strokeWidth={6} />
          </>
        )}
        {pin}
        <g transform={`translate(${headCx} ${RIG.head + 52}) rotate(${tilt}) translate(0 -52)`}>
          {k.hijab ? (
            <>
              <path d="M-74 6 Q-72 -84 0 -84 Q72 -84 74 6 Q88 64 64 78 L-64 78 Q-88 64 -74 6 Z" fill={k.hijab} stroke={k.outline} strokeWidth={k.stroke} strokeLinejoin="round" />
              <circle cx={0} cy={4} r={47} fill={k.skin} stroke={k.outline} strokeWidth={k.stroke} />
            </>
          ) : (
            <>
              <circle r={RIG.headR} fill={k.skin} stroke={k.outline} strokeWidth={k.stroke} />
              {k.costume?.head?.kind === "kampurui" && <Kampurui c={k.costume.head} outline={k.outline} stroke={k.stroke} />}
              {k.hair && <path d={`M${-RIG.headR + 4} -10 Q -50 -70 0 -62 Q 50 -70 ${RIG.headR - 4} -10 Q 40 -40 0 -44 Q -40 -40 ${-RIG.headR + 4} -10 Z`} fill={k.hair} stroke={k.outline} strokeWidth={3} />}
            </>
          )}
        </g>
        {arm(
          -1,
          handL,
          fingerL,
          holdL ??
            (k.costume?.shield ? (
              <g>
                <ellipse rx={78} ry={96} fill={k.costume.shield.color} stroke={k.outline} strokeWidth={k.stroke} />
                <ellipse rx={54} ry={68} fill="none" stroke={k.costume.shield.rim} strokeWidth={8} />
                <circle r={12} fill={k.costume.shield.rim} stroke={k.outline} strokeWidth={3} />
              </g>
            ) : undefined),
        )}
        {!behindR && arm(1, handR, fingerR, holdR ?? (k.costume?.tombak ? <Tombak outline={k.outline} /> : undefined))}
      </g>
    </g>
  );
};

export type Kind = "kamu" | "istri" | "dokter" | "crowd";

export interface PersonProps extends PoseProps {
  kind: Kind;
  /** Shirt colour for crowd figures. */
  shirt?: string;
  /** Crowd figure in a skirt (long dress) instead of trousers. */
  dress?: boolean;
}

/** 3D POV videos: the figure in the colours of the global theme T (T.c.*). */
export const Person: React.FC<PersonProps> = ({ kind, shirt: shirtIn, dress: dressed, frost = 0, flip = false, opacity = 1, costume, ...p }) => {
  const C = T.c;
  const fr = (col: string) => frostMix(col, frost, C.freeze);
  const wife = kind === "istri";
  const k: Look = {
    outline: T.outline,
    stroke: T.stroke,
    skin: fr(T.skin),
    shirt: fr(kind === "kamu" ? C.kamuJacket : kind === "istri" ? C.wifeShirt : kind === "dokter" ? C.doctorCoat : shirtIn ?? C.crowdA),
    trousers: fr(C.trousers),
    shoe: fr(C.shoe),
    skirt: fr(wife ? C.skirt : shirtIn ?? C.skirt),
    skirted: wife || !!dressed,
    collar: kind === "kamu" ? fr(C.kamuCollar) : undefined,
    hair: kind === "kamu" ? fr(C.shoe) : undefined,
    hijab: wife ? fr(C.wifeHijab) : undefined,
    scope: kind === "dokter" ? fr(C.monitor) : undefined,
    legOut: 0,
  };
  return <Body {...p} k={dress(k, costumeOf(costume))} flip={flip} opacity={opacity} />;
};

export interface FigureProps extends PoseProps {
  t: FigureTheme;
  kind: "mas" | "wife";
}

/** 2D stage videos: the channel's couple (front view at eye level) in the colours of the theme passed as `t`. */
export const Figure: React.FC<FigureProps> = ({ t, kind, frost = 0, costume, ...p }) => {
  const fr = (col: string) => frostMix(col, frost, t.freeze);
  const wife = kind === "wife";
  const k: Look = {
    outline: t.outline,
    stroke: t.strokeCharacter,
    skin: fr(t.skin),
    shirt: fr(wife ? t.wifeShirt : t.masShirt),
    trousers: fr(t.trousers),
    shoe: fr(t.shoe),
    skirt: fr(t.skirt),
    skirted: wife,
    collar: wife ? undefined : fr(t.masCollar),
    hijab: wife ? fr(t.wifeHijab) : undefined,
    legOut: 1,
  };
  return <Body {...p} k={dress(k, costumeOf(costume))} />;
};

interface ChipBase {
  x: number;
  y: number;
  pop?: number;
  size?: number;
  fill?: string;
  color?: string;
  rotate?: number;
}
/** 3D POV: one line of `text`, colours from the global theme. */
export type ChipProps = ChipBase & { text: string };
/** 2D stage: one or two short `lines`, colours from `t`. */
export type StageChipProps = ChipBase & { t: FigureTheme; lines: string[] };

/** Rounded chip with short text (on-screen labels written fresh for this video). Pass `text`, or `t` and `lines`. */
export const Chip: React.FC<ChipProps | StageChipProps> = (props) => {
  if ("t" in props) {
    const { t, x, y, lines, pop = 1, size = 30, fill, color, rotate = 0 } = props;
    if (pop <= 0.001) return null;
    const longest = Math.max(...lines.map((l) => l.length));
    const w = longest * size * 0.62 + size * 1.1;
    const h = lines.length * size * 1.12 + size * 0.7;
    return (
      <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${pop})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={Math.min(h / 2, size)} fill={fill ?? t.panel} stroke={t.outline} strokeWidth={t.strokeCharacter} />
        {lines.map((line, i) => (
          <text key={i} y={-h / 2 + size * 0.35 + size * 1.12 * (i + 0.5) + size * 0.36} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={size} fill={color ?? t.text}>
            {line}
          </text>
        ))}
      </g>
    );
  }
  const { x, y, text, pop = 1, size = 34, fill, color, rotate = 0 } = props;
  if (pop <= 0.001) return null;
  const w = text.length * size * 0.64 + size * 1.2;
  const h = size * 1.7;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${pop})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill ?? T.panel} stroke={T.outline} strokeWidth={T.stroke} />
      <text y={size * 0.36} textAnchor="middle" fontFamily={T.font} fontWeight={900} fontSize={size} fill={color ?? T.text}>
        {text}
      </text>
    </g>
  );
};

/** Name tag that floats above a figure (world coordinates, moves with the camera). 3D POV (global theme). */
export const Tag: React.FC<{ x: number; y: number; text: string; pop?: number; size?: number }> = ({ x, y, text, pop = 1, size = 28 }) => (
  <Chip x={x} y={y} text={text} pop={pop} size={size} fill={T.c.bubble} color={T.c.bubbleText} />
);

/** Small round bubble with one symbol ("!", "?", "♥"). Colours from `t` when given (2D stage), else the global theme. */
export const Mark: React.FC<{ t?: FigureTheme; x: number; y: number; pop: number; text: string; fill?: string }> = ({ t, x, y, pop, text, fill }) =>
  pop <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${pop})`}>
      <circle r={40} fill={fill ?? (t ? t.bubble : T.c.bubble)} stroke={t ? t.outline : T.outline} strokeWidth={5} />
      <text y={19} textAnchor="middle" fontFamily={t ? t.fontDisplay : T.font} fontWeight={900} fontSize={54} fill={t ? t.bubbleText : T.c.bubbleText}>
        {text}
      </text>
    </g>
  );

/** Text with a dark outline, for numbers on props (2D stage, theme as `t`). */
export const Outlined: React.FC<{ t: FigureTheme; x: number; y: number; size: number; text: string; color?: string; anchor?: "start" | "middle" | "end" }> = ({ t, x, y, size, text, color, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={t.fontDisplay} fontWeight={900} fontSize={size} fill={color ?? t.text} stroke={t.outline} strokeWidth={size * 0.16} paintOrder="stroke fill" strokeLinejoin="round">
    {text}
  </text>
);

/** Giant teddy bear (the prize). 3D POV (global theme). */
export const Bear: React.FC<{ x: number; y: number; s: number; tilt?: number }> = ({ x, y, s, tilt = 0 }) => {
  const C = T.c;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`}>
      <ellipse cx={0} cy={-90} rx={90} ry={100} fill={C.bear} stroke={T.outline} strokeWidth={5} />
      <ellipse cx={0} cy={-70} rx={52} ry={60} fill={C.bearLight} />
      {[-1, 1].map((d) => (
        <g key={d}>
          <ellipse cx={d * 70} cy={-10} rx={36} ry={28} fill={C.bear} stroke={T.outline} strokeWidth={5} />
          <ellipse cx={d * 90} cy={-120} rx={26} ry={44} fill={C.bear} stroke={T.outline} strokeWidth={5} transform={`rotate(${d * -30} ${d * 90} -120)`} />
          <circle cx={d * 52} cy={-262} r={26} fill={C.bear} stroke={T.outline} strokeWidth={5} />
        </g>
      ))}
      <circle cx={0} cy={-215} r={68} fill={C.bear} stroke={T.outline} strokeWidth={5} />
      <ellipse cx={0} cy={-195} rx={30} ry={22} fill={C.bearLight} />
      <circle cx={0} cy={-205} r={8} fill={T.outline} />
      <path d="M-34 -160 q34 26 68 0 l-10 26 q-24 -12 -48 0 Z" fill={C.wifeHijab} stroke={T.outline} strokeWidth={4} />
    </g>
  );
};
