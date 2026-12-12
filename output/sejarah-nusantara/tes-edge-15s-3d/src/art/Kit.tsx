import React from "react";
import { T } from "../theme";
import { ramp } from "../timing";

export interface Pt {
  x: number;
  y: number;
}

/** Figure geometry in local units (feet at y = 0, before scale). */
export const RIG = { hip: -250, torsoTop: -512, shoulder: -472, head: -566, headR: 58, upper: 112, fore: 108 };
export const REST_L: Pt = { x: -84, y: -272 };
export const REST_R: Pt = { x: 84, y: -272 };
export const mixPt = (a: Pt, b: Pt, t: number): Pt => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

/** Hand position along eased keys [[frame, pt], ...]. */
export const pose = (f: number, keys: [number, Pt][], len = 10): Pt => {
  let p = keys[0][1];
  for (const [k, target] of keys.slice(1)) {
    if (f <= k - len) break;
    p = mixPt(p, target, ramp(f, k - len, len));
  }
  return p;
};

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

const Limb: React.FC<{ color: string; d: string; width: number }> = ({ color, d, width }) => (
  <>
    <path d={d} fill="none" stroke={T.outline} strokeWidth={width + T.stroke * 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
  </>
);

export type Kind = "kamu" | "istri" | "dokter" | "crowd";

export interface PersonProps {
  kind: Kind;
  x: number;
  y: number;
  scale: number;
  /** Shirt colour for crowd figures. */
  shirt?: string;
  /** Crowd figure in a skirt (long dress) instead of trousers. */
  dress?: boolean;
  tilt?: number;
  look?: number;
  lean?: number;
  bob?: number;
  walk?: number;
  /** 0 standing .. 1 seated (thighs forward, shins down). */
  sit?: number;
  /** false hides legs and shoes (someone under a blanket). */
  legs?: boolean;
  handL?: Pt;
  handR?: Pt;
  holdL?: React.ReactNode;
  holdR?: React.ReactNode;
  /** Draw the right arm behind the body. */
  behindR?: boolean;
  /** Mirror (faces left). */
  flip?: boolean;
  /** Overall tint toward the freeze colour, 0..1 (frozen people turn pale blue). */
  frost?: number;
  opacity?: number;
}

const frostMix = (col: string, f: number) => {
  if (!f) return col;
  const a = col.replace("#", "");
  const b = T.c.freeze.replace("#", "");
  const ch = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16);
  return `#${[0, 2, 4].map((i) => Math.round(ch(a, i) + (ch(b, i) - ch(a, i)) * f * 0.55).toString(16).padStart(2, "0")).join("")}`;
};

/** Faceless flat figure (channel cutout grammar): plain round head, no facial marks; emotion by pose only. */
export const Person: React.FC<PersonProps> = ({
  kind,
  x,
  y,
  scale,
  shirt: shirtIn,
  dress,
  tilt = 0,
  look = 0,
  lean = 0,
  bob = 0,
  walk = 0,
  sit = 0,
  legs = true,
  handL = REST_L,
  handR = REST_R,
  holdL,
  holdR,
  behindR = false,
  flip = false,
  frost = 0,
  opacity = 1,
}) => {
  const C = T.c;
  const fr = (col: string) => frostMix(col, frost);
  const wife = kind === "istri";
  const skirt = wife || dress;
  const shirt = fr(kind === "kamu" ? C.kamuJacket : kind === "istri" ? C.wifeShirt : kind === "dokter" ? C.doctorCoat : shirtIn ?? C.crowdA);
  const skin = fr(T.skin);
  const swing = Math.sin(walk) * 16 * (1 - sit);
  const arm = (side: -1 | 1, target: Pt, hold: React.ReactNode) => {
    const { s, elbow, hand } = solveArm(side, target);
    return (
      <g>
        <Limb color={shirt} width={32} d={`M${s.x} ${s.y} L${elbow.x.toFixed(1)} ${elbow.y.toFixed(1)} L${hand.x.toFixed(1)} ${hand.y.toFixed(1)}`} />
        {hold ? <g transform={`translate(${hand.x.toFixed(1)} ${hand.y.toFixed(1)})`}>{hold}</g> : null}
        <circle cx={hand.x} cy={hand.y} r={18} fill={skin} stroke={T.outline} strokeWidth={T.stroke} />
      </g>
    );
  };
  const shoe = (dx: number, dy = 0) => <path d={`M${dx - 26} ${dy - 2} C${dx - 26} ${dy - 26} ${dx + 22} ${dy - 28} ${dx + 30} ${dy - 8} L${dx + 32} ${dy + 2} L${dx - 28} ${dy + 2} Z`} fill={fr(C.shoe)} stroke={T.outline} strokeWidth={3} />;
  const headCx = look * 12;
  // Seated: hips drop to chair height, thighs point forward (toward screen right before flip).
  const hipDrop = sit * 118;
  const leg = (side: number) => {
    const hx = side * 28;
    if (sit > 0.01) {
      const knee = { x: hx + 110 * sit, y: RIG.hip + hipDrop + 6 };
      return (
        <g key={side}>
          <Limb color={fr(C.trousers)} width={40} d={`M${hx} ${RIG.hip + hipDrop - 8} L${knee.x} ${knee.y} L${knee.x + 4} -14`} />
          {shoe(knee.x + 14)}
        </g>
      );
    }
    return (
      <g key={side} transform={`rotate(${side < 0 ? swing : -swing} ${hx} ${RIG.hip})`}>
        <rect x={hx - 21} y={RIG.hip - 12} width={42} height={-RIG.hip + 2} rx={16} fill={fr(C.trousers)} stroke={T.outline} strokeWidth={T.stroke} />
        {shoe(hx + side * 2)}
      </g>
    );
  };
  return (
    <g opacity={opacity} transform={`translate(${x} ${y - bob * scale}) scale(${flip ? -scale : scale} ${scale}) rotate(${lean})`}>
      {!legs ? null : skirt && sit < 0.01 ? (
        <>
          {shoe(-26)}
          {shoe(26)}
          <path d={`M-62 ${RIG.hip - 18} L62 ${RIG.hip - 18} L92 -20 Q0 -6 -92 -20 Z`} fill={fr(wife ? C.skirt : shirtIn ?? C.skirt)} stroke={T.outline} strokeWidth={T.stroke} strokeLinejoin="round" />
        </>
      ) : (
        <>
          {leg(-1)}
          {leg(1)}
        </>
      )}
      <g transform={`translate(0 ${hipDrop})`}>
        {behindR && arm(1, handR, holdR)}
        <rect x={-66} y={RIG.torsoTop} width={132} height={-RIG.torsoTop + RIG.hip + 16} rx={44} fill={shirt} stroke={T.outline} strokeWidth={T.stroke} />
        {kind === "kamu" && <path d={`M-30 ${RIG.torsoTop + 2} L0 ${RIG.torsoTop + 40} L30 ${RIG.torsoTop + 2} Z`} fill={fr(C.kamuCollar)} stroke={T.outline} strokeWidth={3} strokeLinejoin="round" />}
        {kind === "dokter" && (
          <>
            <line x1={0} y1={RIG.torsoTop + 10} x2={0} y2={RIG.hip + 10} stroke={T.outline} strokeWidth={3} />
            <path d={`M-26 ${RIG.torsoTop + 30} q 26 60 52 0`} fill="none" stroke={fr(C.monitor)} strokeWidth={6} />
          </>
        )}
        <g transform={`translate(${headCx} ${RIG.head + 52}) rotate(${tilt}) translate(0 -52)`}>
          {wife ? (
            <>
              <path d="M-74 6 Q-72 -84 0 -84 Q72 -84 74 6 Q88 64 64 78 L-64 78 Q-88 64 -74 6 Z" fill={fr(C.wifeHijab)} stroke={T.outline} strokeWidth={T.stroke} strokeLinejoin="round" />
              <circle cx={0} cy={4} r={47} fill={skin} stroke={T.outline} strokeWidth={T.stroke} />
            </>
          ) : (
            <>
              <circle r={RIG.headR} fill={skin} stroke={T.outline} strokeWidth={T.stroke} />
              {kind === "kamu" && <path d={`M${-RIG.headR + 4} -10 Q -50 -70 0 -62 Q 50 -70 ${RIG.headR - 4} -10 Q 40 -40 0 -44 Q -40 -40 ${-RIG.headR + 4} -10 Z`} fill={fr(C.shoe)} stroke={T.outline} strokeWidth={3} />}
            </>
          )}
        </g>
        {arm(-1, handL, holdL)}
        {!behindR && arm(1, handR, holdR)}
      </g>
    </g>
  );
};

/** Rounded chip with short text (on-screen labels written fresh for this video). */
export const Chip: React.FC<{ x: number; y: number; text: string; pop?: number; size?: number; fill?: string; color?: string; rotate?: number }> = ({ x, y, text, pop = 1, size = 34, fill, color, rotate = 0 }) => {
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

/** Name tag that floats above a figure (world coordinates, moves with the camera). */
export const Tag: React.FC<{ x: number; y: number; text: string; pop?: number; size?: number }> = ({ x, y, text, pop = 1, size = 28 }) => (
  <Chip x={x} y={y} text={text} pop={pop} size={size} fill={T.c.bubble} color={T.c.bubbleText} />
);

/** Small round bubble with one symbol ("!", "?", "♥"). */
export const Mark: React.FC<{ x: number; y: number; pop: number; text: string; fill?: string }> = ({ x, y, pop, text, fill }) =>
  pop <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${pop})`}>
      <circle r={40} fill={fill ?? T.c.bubble} stroke={T.outline} strokeWidth={5} />
      <text y={19} textAnchor="middle" fontFamily={T.font} fontWeight={900} fontSize={54} fill={T.c.bubbleText}>
        {text}
      </text>
    </g>
  );

/** Giant teddy bear (the prize). */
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
