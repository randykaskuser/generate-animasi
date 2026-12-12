import React, { createContext, useContext, useId } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { unprojectPoint, useDepthCamera, type Anchor } from "./DepthStage";

// STORYBOOK TEXTURE: the default surface finish for all three channels (Dec 2026). SVG only and
// deterministic: nothing here depends on the frame, so the texture never boils, and every pattern is in the
// units of the plane it is drawn on, so it sticks to the art while the camera moves.
//
//   <TextureProvider on>                       once at the composition root (holds the shared patterns)
//   <TexOver shape={<rect .../>} layers={["plaster", "slab"]} />
//                                              draws a set piece, its texture layers, paper tooth and a
//                                              hand-drawn offset line on top. Use it for set surfaces only.
//   <Foliage cx cy r fill />                   a tree crown or bush: leaf clumps, bumpy rim, shade below
//   <GrassTuft x y fill />                     big foreground blades: centre vein, tip shading, colour spread
//   <Rough k anchor>                           displacement wobble; costly and stair-steps at 1080p, off
//   <PaperGrain />                             screen-space paper for flat card scenes only (covers faces)
//
// Never wrap captions, badges, cards, Arabic text, faces or the Prophet's medallion: texture is for the set.
// Ink and light are neutral and low alpha, so the same layers work in day, dusk, night and interiors.

export type TexLayer =
  | "plaster" // painted or plastered wall: specks and hairlines
  | "stucco" // rough mud, adobe or old-city wall: dense pits and patches
  | "sand" // desert ground, dirt floors, paths
  | "wood" // planks, beams, rails (grain along x)
  | "woodV" // posts, doors (grain along y)
  | "bark" // tree trunks
  | "grass" // lawn blades, two tile sizes so the repeat never lines up
  | "grass2"
  | "patches" // big soft tone patches for lawns, hills, floors
  | "leaf" // leaf marks for flat green shapes that are not a round crown
  | "stone" // pits for stones, paving, ceramic
  | "fabric" // woven cloth, rugs, mats, cushions, curtains
  | "paper" // fine paper tooth (added to every TexOver automatically)
  | "ball" // volume for round shapes: light towards the sun, dark rim on the far side
  | "slab" // volume for flat shapes: diagonal light to shade
  | "under"; // shade below: foliage, awnings, overhangs

export interface TexCtx {
  on: boolean;
  p: string;
  rough: boolean;
  paper: number;
  line: number;
  ink: string;
}

const Ctx = createContext<TexCtx>({ on: false, p: "", rough: false, paper: 0, line: 0, ink: "#2A1A0C" });
export const useTexture = () => useContext(Ctx);
export const texUrl = (c: TexCtx, layer: TexLayer) => `url(#${c.p}-${layer})`;

/** Deterministic 0..1 noise. */
export const rnd = (i: number, s: number) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const INK = "#2A1A0C";
const LIGHT = "#FFFBEA";
const GREEN_INK = "#10300C";

const Blades: React.FC<{ id: string; w: number; h: number; n: number; seed: number }> = ({ id, w, h, n, seed }) => (
  <pattern id={id} width={w} height={h} patternUnits="userSpaceOnUse">
    {Array.from({ length: n }, (_, i) => {
      const x = rnd(i, seed) * w;
      const y = 20 + rnd(i, seed + 1) * (h - 24);
      const sc = 0.55 + rnd(i, seed + 2) * 0.7;
      const rot = (rnd(i, seed + 3) - 0.5) * 24;
      const light = i % 5 === 0;
      return (
        <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${sc.toFixed(2)})`}>
          <path
            d="M0 0 Q-3 -10 -9 -20 M3 0 Q4 -13 2 -27 M6 0 Q9 -9 15 -15"
            stroke={light ? LIGHT : "#16370F"}
            strokeWidth={2.6 / sc}
            opacity={light ? 0.12 : 0.16 + rnd(i, seed + 4) * 0.1}
            fill="none"
            strokeLinecap="round"
          />
        </g>
      );
    })}
  </pattern>
);

/** One almond leaf pointing along +x, length l. */
const leafPath = (l: number) => `M0 0 Q${l * 0.45} ${-l * 0.3} ${l} 0 Q${l * 0.45} ${l * 0.3} 0 0 Z`;

// Light specks stay faint (0.1): brighter ones read as stars or dust on dark night walls.
const Defs: React.FC<{ p: string }> = ({ p }) => {
  const id = (n: TexLayer) => `${p}-${n}`;
  return (
    <defs>
      <pattern id={id("plaster")} width={150} height={150} patternUnits="userSpaceOnUse">
        {Array.from({ length: 30 }, (_, i) => (
          <ellipse key={i} cx={rnd(i, 1) * 150} cy={rnd(i, 2) * 150} rx={1.4 + rnd(i, 3) * 3} ry={1 + rnd(i, 4) * 2} fill={i % 3 === 0 ? LIGHT : INK} opacity={i % 3 === 0 ? 0.1 : 0.08 + rnd(i, 5) * 0.07} />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <path key={`h${i}`} d={`M${rnd(i, 6) * 150} ${rnd(i, 7) * 150} q8 -2 18 1`} stroke={INK} strokeWidth={1.2} opacity={0.12} fill="none" strokeLinecap="round" />
        ))}
      </pattern>
      <pattern id={id("stucco")} width={180} height={180} patternUnits="userSpaceOnUse">
        {Array.from({ length: 5 }, (_, i) => (
          <ellipse key={`b${i}`} cx={rnd(i, 30) * 180} cy={rnd(i, 31) * 180} rx={26 + rnd(i, 32) * 30} ry={12 + rnd(i, 33) * 14} fill={i % 2 ? LIGHT : INK} opacity={i % 2 ? 0.12 : 0.07} />
        ))}
        {Array.from({ length: 46 }, (_, i) => (
          <circle key={i} cx={rnd(i, 34) * 180} cy={rnd(i, 35) * 180} r={0.9 + rnd(i, 36) * 2.4} fill={i % 4 === 0 ? LIGHT : INK} opacity={i % 4 === 0 ? 0.1 : 0.12 + rnd(i, 37) * 0.1} />
        ))}
        {Array.from({ length: 3 }, (_, i) => (
          <path key={`c${i}`} d={`M${rnd(i, 38) * 180} ${rnd(i, 39) * 180} l9 6 l4 12 l10 4`} stroke={INK} strokeWidth={1.3} opacity={0.14} fill="none" strokeLinejoin="round" />
        ))}
      </pattern>
      <pattern id={id("sand")} width={140} height={90} patternUnits="userSpaceOnUse">
        {Array.from({ length: 40 }, (_, i) => (
          <circle key={i} cx={rnd(i, 40) * 140} cy={rnd(i, 41) * 90} r={0.8 + rnd(i, 42) * 1.8} fill={i % 3 === 0 ? LIGHT : INK} opacity={i % 3 === 0 ? 0.1 : 0.13 + rnd(i, 43) * 0.08} />
        ))}
        {[22, 61].map((y, i) => (
          <path key={`r${i}`} d={`M0 ${y} q35 -5 70 0 t70 0`} stroke={INK} strokeWidth={1.4} opacity={0.08} fill="none" />
        ))}
      </pattern>
      <pattern id={id("wood")} width={320} height={44} patternUnits="userSpaceOnUse">
        {[7, 17, 29, 38].map((y, i) => (
          <path key={i} d={`M0 ${y} Q80 ${y - 3 + i} 160 ${y} T320 ${y}`} stroke={INK} strokeWidth={i % 2 ? 1.3 : 2} opacity={i % 2 ? 0.16 : 0.22} fill="none" />
        ))}
        <path d="M0 22 Q80 20 160 23 T320 22" stroke={LIGHT} strokeWidth={2} opacity={0.22} fill="none" />
        <ellipse cx={212} cy={20} rx={9} ry={4} fill="none" stroke={INK} strokeWidth={1.6} opacity={0.25} />
      </pattern>
      <pattern id={id("woodV")} href={`#${id("wood")}`} patternTransform="rotate(90)" />
      <pattern id={id("bark")} width={60} height={140} patternUnits="userSpaceOnUse">
        {Array.from({ length: 7 }, (_, i) => {
          const x = 4 + rnd(i, 8) * 52;
          const y = rnd(i, 9) * 140;
          return <path key={i} d={`M${x} ${y} q3 22 -1 ${40 + rnd(i, 10) * 30}`} stroke={INK} strokeWidth={2.4} opacity={0.24} fill="none" strokeLinecap="round" />;
        })}
        {Array.from({ length: 3 }, (_, i) => (
          <path key={`l${i}`} d={`M${10 + i * 20} ${rnd(i, 11) * 140} q2 18 0 34`} stroke={LIGHT} strokeWidth={2} opacity={0.2} fill="none" strokeLinecap="round" />
        ))}
      </pattern>
      <Blades id={id("grass")} w={310} h={210} n={14} seed={12} />
      <Blades id={id("grass2")} w={233} h={167} n={9} seed={40} />
      <pattern id={id("patches")} width={1100} height={560} patternUnits="userSpaceOnUse">
        {Array.from({ length: 9 }, (_, i) => (
          <ellipse key={i} cx={rnd(i, 19) * 1100} cy={rnd(i, 20) * 560} rx={110 + rnd(i, 21) * 170} ry={34 + rnd(i, 22) * 50} fill={i % 3 === 0 ? LIGHT : INK} opacity={i % 3 === 0 ? 0.1 : 0.08} />
        ))}
      </pattern>
      {/* scattered single leaves at random angles: no rows, no scales */}
      <pattern id={id("leaf")} width={190} height={170} patternUnits="userSpaceOnUse">
        {Array.from({ length: 16 }, (_, i) => {
          const l = 18 + rnd(i, 23) * 16;
          const dark = i % 3 !== 0;
          return (
            <path
              key={i}
              d={leafPath(l)}
              transform={`translate(${(rnd(i, 24) * 190).toFixed(1)} ${(rnd(i, 25) * 170).toFixed(1)}) rotate(${(rnd(i, 26) * 360).toFixed(0)})`}
              fill={dark ? GREEN_INK : LIGHT}
              opacity={dark ? 0.2 : 0.16}
            />
          );
        })}
      </pattern>
      <pattern id={id("stone")} width={170} height={130} patternUnits="userSpaceOnUse">
        {Array.from({ length: 4 }, (_, i) => (
          <ellipse key={`t${i}`} cx={rnd(i, 28) * 170} cy={rnd(i, 29) * 130} rx={22 + rnd(i, 30) * 26} ry={10 + rnd(i, 31) * 12} fill={i % 2 ? LIGHT : INK} opacity={i % 2 ? 0.12 : 0.07} />
        ))}
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={i} cx={rnd(i, 25) * 170} cy={rnd(i, 26) * 130} r={0.9 + rnd(i, 27) * 2.6} fill={INK} opacity={0.08 + rnd(i, 32) * 0.12} />
        ))}
      </pattern>
      {/* woven cloth: fine warp and weft with a slight slub */}
      <pattern id={id("fabric")} width={12} height={12} patternUnits="userSpaceOnUse">
        <path d="M0 3 H12 M0 9 H12" stroke={INK} strokeWidth={1.6} opacity={0.08} />
        <path d="M3 0 V12 M9 0 V12" stroke={LIGHT} strokeWidth={1.4} opacity={0.08} />
      </pattern>
      {/* paper tooth: static turbulence rendered once into a stitched tile */}
      <filter id={`${p}-toothf`} x={0} y={0} width={256} height={256} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.42" numOctaves={3} seed={4} stitchTiles="stitch" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.16  0 0 0 0 0.1  0 0 0 0 0.05  0.9 0 0 0 -0.36" />
      </filter>
      <pattern id={id("paper")} width={256} height={256} patternUnits="userSpaceOnUse">
        <rect width={256} height={256} filter={`url(#${p}-toothf)`} />
      </pattern>
      <radialGradient id={id("ball")} cx={0.5} cy={0.5} r={0.5} fx={0.64} fy={0.3}>
        <stop offset={0} stopColor={LIGHT} stopOpacity={0.34} />
        <stop offset={0.38} stopColor={LIGHT} stopOpacity={0} />
        <stop offset={0.74} stopColor={INK} stopOpacity={0} />
        <stop offset={0.93} stopColor={INK} stopOpacity={0.2} />
        <stop offset={1} stopColor={INK} stopOpacity={0.34} />
      </radialGradient>
      <linearGradient id={id("slab")} x1={1} y1={0} x2={0} y2={1}>
        <stop offset={0} stopColor={LIGHT} stopOpacity={0.2} />
        <stop offset={0.45} stopColor={LIGHT} stopOpacity={0} />
        <stop offset={0.7} stopColor={INK} stopOpacity={0} />
        <stop offset={1} stopColor={INK} stopOpacity={0.2} />
      </linearGradient>
      <linearGradient id={id("under")} x1={0.3} y1={0} x2={0.1} y2={1}>
        <stop offset={0} stopColor={LIGHT} stopOpacity={0.16} />
        <stop offset={0.35} stopColor={LIGHT} stopOpacity={0} />
        <stop offset={0.55} stopColor={INK} stopOpacity={0} />
        <stop offset={1} stopColor={INK} stopOpacity={0.34} />
      </linearGradient>
      {/* grass blade: shade at the root and towards the tip, light through the middle */}
      <linearGradient id={`${p}-blade`} x1={0} y1={1} x2={0} y2={0}>
        <stop offset={0} stopColor={INK} stopOpacity={0.3} />
        <stop offset={0.3} stopColor={INK} stopOpacity={0} />
        <stop offset={0.62} stopColor={LIGHT} stopOpacity={0.1} />
        <stop offset={0.85} stopColor={INK} stopOpacity={0.08} />
        <stop offset={1} stopColor={INK} stopOpacity={0.26} />
      </linearGradient>
    </defs>
  );
};

/**
 * Holds the shared texture defs. With `on={false}` every texture component renders exactly what it wraps,
 * so the same code gives the untextured "before" version.
 * - `paper`: paper tooth strength on textured surfaces (0 turns it off).
 * - `line`: opacity of the hand-drawn offset line on stroked set pieces (0 turns it off).
 * - `ink`: colour of that line, normally the theme outline.
 */
export const TextureProvider: React.FC<{ on: boolean; rough?: boolean; paper?: number; line?: number; ink?: string; children: React.ReactNode }> = ({
  on,
  rough = false,
  paper = 0.4,
  line = 0.32,
  ink = INK,
  children,
}) => {
  const p = `tex${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <Ctx.Provider value={{ on, p, rough: on && rough, paper: on ? paper : 0, line: on ? line : 0, ink }}>
      {on && (
        <svg width={0} height={0} style={{ position: "absolute" }} aria-hidden>
          <Defs p={p} />
        </svg>
      )}
      {children}
    </Ctx.Provider>
  );
};

type Shape = React.ReactElement<React.SVGProps<SVGElement>>;

/** The hand-drawn line: the shape's outline again, thinner, offset a few units, at low opacity. */
const OffsetLine: React.FC<{ shape: Shape; tx: TexCtx; seed: number }> = ({ shape, tx, seed }) => {
  const stroke = shape.props.stroke;
  if (!stroke || stroke === "none" || tx.line <= 0) return null;
  const sw = Number(shape.props.strokeWidth ?? 4);
  const dx = (1.2 + rnd(seed, 50) * 1.6) * (rnd(seed, 51) > 0.5 ? 1 : -1) * Math.max(1, sw / 4);
  const dy = (0.8 + rnd(seed, 52) * 1.4) * (rnd(seed, 53) > 0.5 ? 1 : -1) * Math.max(1, sw / 4);
  return (
    <g transform={`translate(${dx.toFixed(2)} ${dy.toFixed(2)})`}>
      {React.cloneElement(shape, {
        fill: "none",
        stroke: tx.ink,
        strokeWidth: Math.max(1, sw * 0.42),
        opacity: Number(shape.props.opacity ?? 1) * tx.line,
        strokeLinecap: "round",
      })}
    </g>
  );
};

/**
 * Draws `shape`, then one copy per texture layer with the layer as its fill (no stroke), the paper tooth and
 * the hand-drawn offset line. `paper={false}` or `line={false}` skips those for this shape.
 * `overlay` draws only the texture (not the shape or its line): use it to texture art you cannot edit, such
 * as a shared floor or counter drawn by the original scene, by passing a copy of its outline shape.
 */
export const TexOver: React.FC<{ shape: Shape; layers?: TexLayer[]; opacity?: number; paper?: boolean; line?: boolean; seed?: number; overlay?: boolean; tf?: string }> = ({
  shape,
  layers = [],
  opacity = 1,
  paper = true,
  line = true,
  seed = 0,
  overlay = false,
  tf,
}) => {
  const tx = useTexture();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  if (!tx.on) return overlay ? null : shape;
  const base = Number(shape.props.opacity ?? 1) * opacity;
  const all: TexLayer[] = paper && tx.paper > 0 ? [...layers, "paper"] : layers;
  // `tf` pins the surface layers to the surface (a pattern transform from its world plane); paper tooth stays on screen
  const pinned = (l: TexLayer) => !!tf && l !== "paper";
  const pid = (l: TexLayer) => `${tx.p}-w${uid}-${l}`;
  return (
    <>
      {!overlay && shape}
      {tf && (
        <defs>
          {all.filter(pinned).map((l) => (
            <pattern key={l} id={pid(l)} href={`#${tx.p}-${l}`} patternTransform={tf} />
          ))}
        </defs>
      )}
      {all.map((l) =>
        React.cloneElement(shape, { key: l, fill: pinned(l) ? `url(#${pid(l)})` : texUrl(tx, l), stroke: "none", opacity: base * (l === "paper" ? tx.paper : 1) }),
      )}
      {line && !overlay && <OffsetLine shape={shape} tx={tx} seed={seed} />}
    </>
  );
};

/**
 * A tree crown or bush. Untextured it is the plain circle; textured it gets a bumpy rim of leaves, leaf clumps
 * that are light towards the sun (upper right) and dark below, a shade gradient, paper tooth and an offset line.
 */
export const Foliage: React.FC<{ cx: number; cy: number; r: number; fill: string; stroke?: string; strokeWidth?: number; seed?: number; opacity?: number }> = ({
  cx,
  cy,
  r,
  fill,
  stroke,
  strokeWidth = 4,
  seed = 0,
  opacity = 1,
}) => {
  const tx = useTexture();
  const clip = `${tx.p}-fol-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const base = <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth={strokeWidth} opacity={opacity} />;
  if (!tx.on) return base;
  const rim = Math.max(7, Math.round(r / 11));
  const clumps = Math.max(6, Math.round((r * r) / 900));
  const subs = Math.max(2, Math.round(r / 45));
  const lf = Math.max(12, r * 0.13);
  return (
    <g opacity={opacity}>
      <defs>
        <clipPath id={clip}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>
      {/* rim bumps behind the crown break the perfect circle */}
      {Array.from({ length: rim }, (_, i) => {
        const a = (i / rim) * Math.PI * 2 + rnd(i, seed + 60) * 0.4;
        const br = r * (0.2 + rnd(i, seed + 61) * 0.1);
        return <circle key={`r${i}`} cx={cx + Math.cos(a) * r * 0.9} cy={cy + Math.sin(a) * r * 0.9} r={br} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />;
      })}
      <circle cx={cx} cy={cy} r={r} fill={fill} />
      <g clipPath={`url(#${clip})`}>
        <circle cx={cx} cy={cy} r={r} fill={texUrl(tx, "under")} />
        {/* sub-crowns: a shaded crescent under each, so the crown reads as a pile of leaf clusters */}
        {Array.from({ length: subs }, (_, i) => {
          const a = rnd(i, seed + 66) * Math.PI * 2;
          const d = (0.25 + rnd(i, seed + 67) * 0.5) * r;
          const sr = r * (0.28 + rnd(i, seed + 68) * 0.14);
          const x = cx + Math.cos(a) * d;
          const y = cy + Math.sin(a) * d;
          return (
            <path
              key={`s${i}`}
              d={`M${x - sr} ${y} A${sr} ${sr * 0.9} 0 0 0 ${x + sr * 0.8} ${y + sr * 0.5}`}
              fill="none"
              stroke={GREEN_INK}
              strokeWidth={Math.max(2, strokeWidth * 0.8)}
              strokeLinecap="round"
              opacity={0.2}
            />
          );
        })}
        {Array.from({ length: clumps }, (_, i) => {
          const a = rnd(i, seed + 62) * Math.PI * 2;
          const d = Math.sqrt(rnd(i, seed + 63)) * r * 0.92;
          const x = cx + Math.cos(a) * d;
          const y = cy + Math.sin(a) * d;
          // towards the sun (upper right) the clump is lit, away from it shaded
          const lit = ((x - cx) / r) * 0.6 - ((y - cy) / r) * 0.8;
          const light = lit > 0.15;
          const col = light ? LIGHT : GREEN_INK;
          const op = light ? 0.18 + lit * 0.14 : 0.16 + Math.max(0, -lit) * 0.16;
          const rot = -90 + (rnd(i, seed + 64) - 0.5) * 120;
          const n = 3 + Math.floor(rnd(i, seed + 69) * 3);
          return (
            <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)})`} opacity={op}>
              {Array.from({ length: n }, (_, j) => (
                <path key={j} d={leafPath(lf * (0.75 + rnd(i * 5 + j, seed + 65) * 0.6))} transform={`rotate(${((j - (n - 1) / 2) * 34).toFixed(0)})`} fill={col} />
              ))}
            </g>
          );
        })}
        {tx.paper > 0 && <circle cx={cx} cy={cy} r={r} fill={texUrl(tx, "paper")} opacity={tx.paper} />}
      </g>
      {stroke && tx.line > 0 && (
        <circle cx={cx + 2} cy={cy - 1.5} r={r * 1.02} fill="none" stroke={tx.ink} strokeWidth={Math.max(1, strokeWidth * 0.42)} opacity={tx.line * 0.8} strokeDasharray={`${(r * 0.7).toFixed(0)} ${(r * 0.45).toFixed(0)}`} />
      )}
    </g>
  );
};

/**
 * Big foreground grass: a tuft of separate blades. Each blade gets its own tone, a light centre vein and
 * shading at the root and the tip. `sway` is a per-frame offset for the tips (pass 0 for a still tuft).
 * `depth` is how far the blades run below `y` (foreground tufts usually reach the bottom of the frame).
 */
export const GrassTuft: React.FC<{
  x: number;
  y: number;
  fill: string;
  stroke?: string;
  strokeWidth?: number;
  blades?: number;
  width?: number;
  height?: number;
  depth?: number;
  sway?: number;
  seed?: number;
}> = ({ x, y, fill, stroke, strokeWidth = 4, blades = 5, width = 260, height = 200, depth = 900, sway = 0, seed = 0 }) => {
  const tx = useTexture();
  const list = Array.from({ length: blades }, (_, i) => {
    const u = blades === 1 ? 0.5 : i / (blades - 1);
    // bases bunch together, tips fan out and bend
    const bx = x + (u - 0.5) * width * 0.55 + (rnd(i, seed + 70) - 0.5) * 16;
    const h = height * (0.6 + rnd(i, seed + 71) * 0.45) * (1 - Math.abs(u - 0.5) * 0.45);
    const lean = (u - 0.5) * width * 0.9 + (rnd(i, seed + 72) - 0.5) * 40 + sway;
    const bw = (width / blades) * (1.05 + rnd(i, seed + 73) * 0.35);
    return { bx, h, lean, bw, tone: rnd(i, seed + 74) };
  });
  // draw the shorter blades last so tufts read as layered
  const order = [...list].sort((a, b) => b.h - a.h);
  return (
    <g>
      {order.map((b, i) => {
        const tipX = b.bx + b.lean;
        const tipY = y - b.h;
        const d = `M${b.bx - b.bw / 2} ${y + depth} L${b.bx - b.bw / 2} ${y} Q${b.bx - b.bw * 0.45 + b.lean * 0.15} ${y - b.h * 0.7} ${tipX} ${tipY} Q${b.bx + b.bw * 0.4 + b.lean * 0.2} ${y - b.h * 0.55} ${b.bx + b.bw / 2} ${y} L${b.bx + b.bw / 2} ${y + depth} Z`;
        const blade = <path d={d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />;
        if (!tx.on) return <React.Fragment key={i}>{blade}</React.Fragment>;
        const vein = `M${b.bx} ${y + 30} Q${b.bx + b.lean * 0.12} ${y - b.h * 0.55} ${b.bx + b.lean * 0.72} ${y - b.h * 0.86}`;
        return (
          <g key={i}>
            {blade}
            <path d={d} fill={b.tone > 0.5 ? LIGHT : INK} opacity={0.05 + Math.abs(b.tone - 0.5) * 0.16} />
            <path d={d} fill={`url(#${tx.p}-blade)`} />
            <path d={vein} fill="none" stroke={LIGHT} strokeWidth={Math.max(2, b.bw * 0.07)} strokeLinecap="round" opacity={0.3} />
            {tx.paper > 0 && <path d={d} fill={texUrl(tx, "paper")} opacity={tx.paper} />}
          </g>
        );
      })}
      {tx.on && stroke && tx.line > 0 && (
        <g transform="translate(2.5 -1.5)" opacity={tx.line}>
          {order.map((b, i) => (
            <path
              key={i}
              d={`M${b.bx - b.bw / 2} ${y + 60} L${b.bx - b.bw / 2} ${y} Q${b.bx - b.bw * 0.45 + b.lean * 0.15} ${y - b.h * 0.7} ${b.bx + b.lean} ${y - b.h}`}
              fill="none"
              stroke={tx.ink}
              strokeWidth={Math.max(1, strokeWidth * 0.42)}
              strokeLinecap="round"
            />
          ))}
        </g>
      )}
    </g>
  );
};

/**
 * Displacement wobble for set pieces on one depth plane, clipped to what is on screen. Off unless the
 * provider sets `rough`: at 1080p it stair-steps edges and costs 2 to 2.5x render time. Prefer the offset line.
 */
export const Rough: React.FC<{ k: number; anchor: Anchor; amount?: number; children: React.ReactNode }> = ({ k, anchor, amount = 5, children }) => {
  const tx = useTexture();
  const c = useDepthCamera();
  const { width: W, height: H } = useVideoConfig();
  const id = `${tx.p}-rough-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  if (!tx.rough || amount <= 0) return <>{children}</>;
  const pad = 80;
  const pts = [
    [-pad, -pad],
    [W + pad, -pad],
    [-pad, H + pad],
    [W + pad, H + pad],
  ].map(([sx, sy]) => unprojectPoint(c.cam, sx, sy, k, anchor));
  const xs = pts.map((q) => q[0]);
  const ys = pts.map((q) => q[1]);
  const x0 = Math.min(...xs);
  const y0 = Math.min(...ys);
  return (
    <>
      <defs>
        <filter id={id} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x={x0} y={y0} width={Math.max(...xs) - x0} height={Math.max(...ys) - y0} colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency={0.02} numOctaves={1} seed={11} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={amount} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter={`url(#${id})`}>{children}</g>
    </>
  );
};

/**
 * Screen-space paper (fine tooth, multiply; large mottling, soft light). It covers everything under it,
 * faces included, so use it only on flat card scenes with no characters, mounted below text and badges.
 */
export const PaperGrain: React.FC<{ tooth?: number; mottle?: number }> = ({ tooth = 0.5, mottle = 0.3 }) => {
  const tx = useTexture();
  const { width: W, height: H } = useVideoConfig();
  const id = `${tx.p}-sgrain`;
  if (!tx.on || tx.paper <= 0) return null;
  return (
    <>
      <AbsoluteFill style={{ mixBlendMode: "multiply", opacity: tooth, pointerEvents: "none" }}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute" }}>
          <filter id={`${id}-tooth`} x={0} y={0} width="100%" height="100%" filterUnits="userSpaceOnUse">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves={2} seed={4} stitchTiles="stitch" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.34  0 0 0 0 0.22  1.7 0 0 0 -0.78" />
          </filter>
          <rect width={W} height={H} filter={`url(#${id}-tooth)`} />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ mixBlendMode: "soft-light", opacity: mottle, pointerEvents: "none" }}>
        <svg width={W / 4} height={H / 4} viewBox={`0 0 ${W / 4} ${H / 4}`} style={{ position: "absolute", width: W, height: H }}>
          <filter id={`${id}-mottle`} x={0} y={0} width="100%" height="100%" filterUnits="userSpaceOnUse">
            <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={3} seed={9} />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width={W / 4} height={H / 4} filter={`url(#${id}-mottle)`} />
        </svg>
      </AbsoluteFill>
    </>
  );
};
