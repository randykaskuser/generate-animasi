import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  DedaunCharacter,
  DedaunForegroundDesk,
  DedaunSceneShell,
  DedaunTopInfoCard,
  SceneSfxCue,
} from "./components/dedaun";
import type { WordCue } from "./components/dedaun/DedaunSubtitle";
import subtitlesData from "../content/ide-saat-mandi-tidur/subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.totalFrames; // 2600 frames (86.67s)

// Exact narration pause midpoints locked from content/ide-saat-mandi-tidur/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 513; // 0..513: Kepala Buntu Seharian di Meja Kerja
const SCENE_2_START = 513;
const SCENE_2_DUR = 457; // 513..970: Efek Mandi — Guyuran Air Hangat & Momen "Aha!"
const SCENE_3_START = 970;
const SCENE_3_DUR = 646; // 970..1616: Peralihan Fokus Eksekutif ke Default Mode Network (DMN)
const SCENE_4_START = 1616;
const SCENE_4_DUR = 524; // 1616..2140: Gelombang Otak Alfa (8-12 Hz) & Dopamin Sebelum Tidur
const SCENE_5_START = 2140;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 2140..2600: Beri Ruang Jeda untuk Pikiran

// ----------------------------------------------------------------------------
// CONSISTENT CHARACTER HEAD MATCHING `DedaunCharacter role="perantau"`
// Used for Shower (Scene 2) & Sleeping in Bed (Scene 4) so it is 100% the SAME person!
// Palette matched directly to DedaunCharacter perantau:
//   Hair: #1e293b / #0f172a, Skin: #f5d0b5, Blush: rgba(244,114,182,0.3)
// ----------------------------------------------------------------------------
const MatchingPerantauHead: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  mood?: "relaxed_eyes_closed" | "eureka_smile";
  rotateDeg?: number;
}> = ({ cx, cy, scale = 1, mood = "eureka_smile", rotateDeg = 0 }) => (
  <g transform={`translate(${cx}, ${cy}) rotate(${rotateDeg}) scale(${scale})`}>
    {/* Neck & Bare Shoulders / Pajama Collar */}
    <rect x="-18" y="42" width="36" height="36" rx="12" fill="#e6b89c" />

    {/* Back Hair Mass (Tousled Dark Hair matching perantau) */}
    <rect x="-68" y="-68" width="136" height="106" rx="44" fill="#1e293b" />

    {/* Round Warm Face */}
    <circle cx="0" cy="0" r="62" fill="#f5d0b5" />

    {/* Signature Bangs matching perantau */}
    <path d="M -52 -46 Q -32 -22 -14 -46 Z" fill="#0f172a" />
    <path d="M 10 -46 Q 28 -26 48 -46 Z" fill="#0f172a" />
    <path d="M -62 -16 Q -56 -58 0 -64 Q 56 -58 62 -16 Q 40 -42 0 -42 Q -40 -42 -62 -16 Z" fill="#1e293b" />

    {/* Soft Rosy Cheeks */}
    <ellipse cx="-34" cy="14" rx="11" ry="6" fill="rgba(244, 114, 182, 0.32)" />
    <ellipse cx="34" cy="14" rx="11" ry="6" fill="rgba(244, 114, 182, 0.32)" />

    {mood === "relaxed_eyes_closed" ? (
      <>
        {/* Calmly Closed Sleeping / Relaxed Eyelids */}
        <path d="M -32 0 Q -22 10 -12 0" fill="none" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
        <path d="M 12 0 Q 22 10 32 0" fill="none" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
        {/* Gentle Peaceful Smile */}
        <path d="M -10 26 Q 0 34 10 26" fill="none" stroke="#881337" strokeWidth="3.5" strokeLinecap="round" />
      </>
    ) : (
      <>
        {/* Bright Happy Eureka Eyes */}
        <path d="M -32 2 Q -22 -8 -12 2" fill="none" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 12 2 Q 22 -8 32 2" fill="none" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
        {/* Joyful Eureka Smile */}
        <path d="M -14 24 Q 0 38 14 24" fill="none" stroke="#881337" strokeWidth="4" strokeLinecap="round" />
      </>
    )}
  </g>
);

// ----------------------------------------------------------------------------
// REUSABLE LIVING LIGHTBULB SPARK (EUREKA IDEA)
// ----------------------------------------------------------------------------
const RadiantIdeaBulb: React.FC<{
  x: number;
  y: number;
  scale?: number;
  pulse?: number;
}> = ({ x, y, scale = 1, pulse = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Warm Radial Aura */}
    <circle cx="0" cy="0" r={95 * pulse} fill="#fef08a" opacity="0.28" />
    <circle cx="0" cy="0" r={62 * pulse} fill="#facc15" opacity="0.38" />
    {/* Radiating Golden Beams */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
      const rad = (deg * Math.PI) / 180;
      return (
        <line
          key={`ray-${deg}`}
          x1={Math.cos(rad) * 58}
          y1={Math.sin(rad) * 58}
          x2={Math.cos(rad) * (84 * pulse)}
          y2={Math.sin(rad) * (84 * pulse)}
          stroke="#facc15"
          strokeWidth="6"
          strokeLinecap="round"
        />
      );
    })}
    {/* Glass Bulb Silhouette */}
    <path
      d="M -32 10 C -44 -20 -26 -50 0 -50 C 26 -50 44 -20 32 10 C 24 26 20 36 18 46 L -18 46 C -20 36 -24 26 -32 10 Z"
      fill="#fef08a"
      stroke="#b45309"
      strokeWidth="4.5"
    />
    {/* Glowing Filament */}
    <path d="M -10 38 L -8 6 L 0 16 L 8 6 L 10 38" fill="none" stroke="#d97706" strokeWidth="3.5" strokeLinejoin="round" />
    {/* Metallic Screw Base */}
    <rect x="-18" y="46" width="36" height="10" rx="3" fill="#64748b" stroke="#1e293b" strokeWidth="3" />
    <rect x="-14" y="56" width="28" height="9" rx="3" fill="#475569" stroke="#1e293b" strokeWidth="3" />
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: KEPALA BUNTU SEHARIAN DI MEJA KERJA (0..513)
// ----------------------------------------------------------------------------
const Scene1KepalaBuntu: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Tangled stress cloud gently pulsing & rotating above his head
  const tangleRot = Math.sin(frame * 0.08) * 6;
  const clockMinuteDeg = (frame * 3.5) % 360;
  const lampFlicker = 0.88 + Math.sin(frame * 0.12) * 0.08;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          {/* Late Dusk Cozy Study Room Wall */}
          <linearGradient id="duskWallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fed7aa" />
          </linearGradient>

          <linearGradient id="duskWindowSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#312e81" />
            <stop offset="55%" stopColor="#7c2d12" />
            <stop offset="100%" stopColor="#fb923c" />
          </linearGradient>

          <linearGradient id="deskLampCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Full-Canvas Study Room Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#duskWallGrad)" />
        {/* Subtle Wall Vertical Panel Accents */}
        {[120, 340, 560, 780, 980].map((wx, i) => (
          <line key={`wl-${i}`} x1={wx} y1="0" x2={wx} y2="1560" stroke="#f59e0b" strokeWidth="2.5" opacity="0.2" />
        ))}

        {/* 2. Dusk Window Showing Hours Passing (X = 680..1010, Y = 450..940) */}
        <g transform="translate(690, 455)">
          <rect x="-10" y="-10" width="330" height="440" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="5" />
          <rect x="8" y="8" width="294" height="404" rx="4" fill="url(#duskWindowSky)" />
          {/* Dusk City & Tree Silhouette */}
          <path d="M 8 330 L 60 285 L 125 320 L 200 265 L 302 315 L 302 412 L 8 412 Z" fill="#1e1b4b" opacity="0.7" />
          {/* Crescent Moon Starting to Appear */}
          <circle cx="240" cy="82" r="26" fill="#fef08a" opacity="0.85" />
          <circle cx="250" cy="76" r="22" fill="#4338ca" />
          {/* Window Mullions */}
          <line x1="155" y1="8" x2="155" y2="412" stroke="#78350f" strokeWidth="6" />
          <line x1="8" y1="210" x2="302" y2="210" stroke="#78350f" strokeWidth="6" />
        </g>

        {/* 3. Wall Clock Ticking Rapidly (Showing Long Hours Spent Stuck) */}
        <g transform="translate(200, 565)">
          <circle cx="0" cy="0" r="72" fill="#ffffff" stroke="#78350f" strokeWidth="8" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={`tk-${deg}`}
              x1={Math.cos((deg * Math.PI) / 180) * 52}
              y1={Math.sin((deg * Math.PI) / 180) * 52}
              x2={Math.cos((deg * Math.PI) / 180) * 60}
              y2={Math.sin((deg * Math.PI) / 180) * 60}
              stroke="#475569"
              strokeWidth="3"
            />
          ))}
          {/* Hour Hand */}
          <line x1="0" y1="0" x2="0" y2="-34" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" transform={`rotate(${155 + frame * 0.25})`} />
          {/* Fast Minute Hand */}
          <line x1="0" y1="0" x2="0" y2="-48" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" transform={`rotate(${clockMinuteDeg})`} />
          <circle cx="0" cy="0" r="6" fill="#1e293b" />
        </g>

        {/* Bookshelf on Left Wall */}
        <g transform="translate(80, 740)">
          <rect x="0" y="90" width="260" height="18" rx="4" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="20" y="18" width="26" height="72" rx="3" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
          <rect x="48" y="28" width="24" height="62" rx="3" fill="#0284c7" stroke="#0c4a6e" strokeWidth="2" />
          <rect x="74" y="12" width="30" height="78" rx="3" fill="#15803d" stroke="#14532d" strokeWidth="2" />
          <rect x="108" y="34" width="24" height="56" rx="3" fill="#d97706" stroke="#78350f" strokeWidth="2" />
          {/* Small Succulent Pot */}
          <polygon points="175,58 225,58 218,90 182,90" fill="#ea580c" stroke="#7c2d12" strokeWidth="2.5" />
          <ellipse cx="200" cy="48" rx="22" ry="16" fill="#16a34a" stroke="#14532d" strokeWidth="2.5" />
        </g>

        {/* 4. Tangled Stuck-Thought Scribbles Floating Above Character's Head */}
        <g transform={`translate(540, 880) rotate(${tangleRot})`}>
          <ellipse cx="0" cy="0" rx="145" ry="72" fill="#e2e8f0" opacity="0.72" />
          <path
            d="M -95 0 C -75 -45 -25 -45 -10 0 C 5 45 55 45 75 0 C 90 -35 45 -50 20 -15 C -5 25 -55 30 -75 -15 C -85 -40 -25 -55 15 -25"
            fill="none"
            stroke="#475569"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <text x="-110" y="-20" fontFamily="Plus Jakarta Sans" fontSize="34" fontWeight="900" fill="#64748b">?</text>
          <text x="95" y="-24" fontFamily="Plus Jakarta Sans" fontSize="30" fontWeight="900" fill="#64748b">?</text>
        </g>

        {/* 5. Hardwood Floor Base (Y = 1560..1920, rich dark tone for crisp DedaunSubtitle legibility) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#5c2d0c" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#451a03" />
        {[1625, 1695, 1770, 1845].map((fy, i) => (
          <line key={`fl-${i}`} x1="0" y1={fy} x2={VIDEO_WIDTH} y2={fy} stroke="#291305" strokeWidth="3" opacity="0.65" />
        ))}

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="KEPALA BUNTU DI MEJA KERJA"
          line1="Seharian Memelototi Layar, Tapi Solusi Tak Kunjung Muncul"
          line2="Fokus Terlalu Keras Justru Mengunci Alur Kreativitas Otak"
          line3="Realita Harian • Ketika Pikiran Terjebak di Mode Tegang"
          popScale={cardPop}
        />
      </svg>

      {/* Character Seated Naturally Behind Foreground Wooden Desk (top = 1045, centered at X = 540) */}
      <div
        style={{
          position: "absolute",
          left: 430,
          top: 1045,
          zIndex: 20,
        }}
      >
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>

      {/* FOREGROUND WORK DESK WITH SLEEK LOW-PROFILE LAPTOP FACING CHARACTER (Natural Occlusion @ tableY = 1435) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={110} width={860} tableY={1435}>
          {/* Desk Lamp on Left Edge Casting Warm Light onto Desk */}
          <g transform="translate(85, -185)">
            <polygon points="36,48 -35,185 115,185" fill="url(#deskLampCone)" opacity={lampFlicker} />
            <path d="M 10 185 L 18 75 L 48 42" fill="none" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
            <path d="M 16 42 L 66 42 L 78 68 L 4 68 Z" fill="#15803d" stroke="#0f172a" strokeWidth="3.5" />
            <rect x="-8" y="176" width="44" height="12" rx="5" fill="#1e293b" />
          </g>

          {/* SLEEK LOW-PROFILE OPEN LAPTOP FACING CHARACTER (Entire face stays 100% visible above screen!) */}
          <g transform="translate(320, -96)">
            {/* Subtle Blue-White Screen Reflection Glow Illuminating Character's Face */}
            <ellipse cx="110" cy="24" rx="125" ry="48" fill="#bae6fd" opacity="0.28" />
            {/* Sleek Aluminum Laptop Lid (Back Side facing Camera, Screen facing Character) */}
            <rect x="0" y="0" width="220" height="90" rx="10" fill="#334155" stroke="#0f172a" strokeWidth="4.5" />
            {/* Minimalist Emblem on Laptop Back Lid */}
            <circle cx="110" cy="44" r="11" fill="#94a3b8" opacity="0.65" />
            {/* Laptop Base Resting Flush on Desk Top */}
            <rect x="-12" y="86" width="244" height="14" rx="5" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
          </g>

          {/* Crumpled Paper Balls & Coffee Mug on Right Side of Desk */}
          <g transform="translate(640, -44)">
            <circle cx="0" cy="30" r="15" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2.5" />
            <path d="M -8 28 L 2 22 L 8 34" fill="none" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="38" cy="34" r="12" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2.5" />
            {/* Warm Coffee Mug */}
            <rect x="85" y="4" width="42" height="40" rx="5" fill="#ffffff" stroke="#475569" strokeWidth="3" />
            <path d="M 127 12 Q 144 22 127 34" fill="none" stroke="#475569" strokeWidth="3.5" />
            <rect x="92" y="16" width="28" height="12" rx="3" fill="#b45309" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: EFEK MANDI — GUYURAN AIR HANGAT & MOMEN "AHA!" (513..970)
// ----------------------------------------------------------------------------
const Scene2EfekMandi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Eureka Lightbulb Pops Brightly mid-scene as warm water relaxes mind
  const bulbPop = spring({ frame: Math.max(0, frame - 65), fps, config: { damping: 11, stiffness: 140 } });
  const bulbPulse = 1 + Math.sin(frame * 0.14) * 0.06;
  const steamRise = (frame * 1.4) % 140;

  // Falling warm water drops cascading smoothly from showerhead
  const showerDrops = Array.from({ length: 28 }, (_, i) => {
    const spread = ((i % 7) - 3) * 28;
    const speed = 22 + (i % 4) * 4;
    const yOffset = ((i * 58 + frame * speed) % 620);
    return {
      x: 540 + spread + (yOffset * spread) / 1400,
      y: 565 + yOffset,
      len: 28 + (i % 3) * 10,
    };
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          {/* Warm Steamy Ceramic Bathroom Wall */}
          <linearGradient id="bathWallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="55%" stopColor="#f0f9ff" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>

          <pattern id="bathTilePattern" width="90" height="90" patternUnits="userSpaceOnUse">
            <rect width="90" height="90" fill="none" stroke="#94a3b8" strokeWidth="2" opacity="0.35" />
          </pattern>

          {/* Frosted Glass Shower Partition */}
          <linearGradient id="frostedGlassGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.94" />
          </linearGradient>
        </defs>

        {/* 1. Full-Canvas Warm Steamy Bathroom Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1660" fill="url(#bathWallGrad)" />
        <rect x="0" y="420" width={VIDEO_WIDTH} height="1240" fill="url(#bathTilePattern)" />

        {/* Frosted Bathroom Skylight Window on Upper Right */}
        <g transform="translate(780, 490)">
          <rect x="0" y="0" width="230" height="190" rx="10" fill="#ffffff" stroke="#64748b" strokeWidth="6" />
          <rect x="14" y="14" width="202" height="162" rx="4" fill="#fef08a" opacity="0.55" />
          <line x1="115" y1="14" x2="115" y2="176" stroke="#94a3b8" strokeWidth="4" />
        </g>

        {/* Wooden Toiletries Wall Shelf on Left (Soap & Shampoo Bottles) */}
        <g transform="translate(65, 920)">
          <rect x="0" y="88" width="215" height="16" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="3" />
          {/* Shampoo Bottle */}
          <rect x="26" y="16" width="42" height="72" rx="10" fill="#0ea5e9" stroke="#0369a1" strokeWidth="3" />
          <rect x="38" y="4" width="18" height="14" rx="3" fill="#f8fafc" stroke="#0369a1" strokeWidth="2" />
          {/* Body Wash Bottle */}
          <rect x="88" y="28" width="40" height="60" rx="8" fill="#10b981" stroke="#047857" strokeWidth="3" />
          <rect x="98" y="16" width="20" height="14" rx="3" fill="#ffffff" stroke="#047857" strokeWidth="2" />
          {/* Soap Bar */}
          <rect x="146" y="64" width="48" height="24" rx="8" fill="#fef08a" stroke="#ca8a04" strokeWidth="2.5" />
        </g>

        {/* Towel Rack & Cozy Rolled Towel on Right Wall */}
        <g transform="translate(810, 960)">
          <rect x="0" y="0" width="190" height="12" rx="6" fill="#94a3b8" stroke="#475569" strokeWidth="3" />
          <rect x="26" y="12" width="138" height="195" rx="10" fill="#fb923c" stroke="#9a3412" strokeWidth="3.5" />
          <line x1="26" y1="168" x2="164" y2="168" stroke="#fed7aa" strokeWidth="6" />
          <line x1="26" y1="182" x2="164" y2="182" stroke="#fed7aa" strokeWidth="4" />
        </g>

        {/* 2. Chrome Rainfall Showerhead Mounted Above Center */}
        <g id="chromeShowerhead" transform="translate(540, 480)">
          <rect x="-10" y="-75" width="20" height="110" fill="#94a3b8" stroke="#475569" strokeWidth="3" />
          <path d="M -85 75 Q 0 25 85 75 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="4" />
          <rect x="-85" y="75" width="170" height="12" rx="5" fill="#64748b" stroke="#334155" strokeWidth="3" />
        </g>

        {/* Animated Falling Warm Water Streams */}
        <g id="warmShowerStreams">
          {showerDrops.map((d, i) => (
            <line
              key={`shw-${i}`}
              x1={d.x}
              y1={d.y}
              x2={d.x}
              y2={d.y + d.len}
              stroke="#38bdf8"
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity="0.65"
            />
          ))}
        </g>

        {/* Soft Rising Warm Steam Wisps */}
        {[340, 460, 620, 740].map((sx, i) => (
          <path
            key={`stm-${i}`}
            d={`M ${sx} ${1260 - ((steamRise + i * 35) % 140)} Q ${sx - 22} ${1190 - ((steamRise + i * 35) % 140)} ${sx + 10} ${1120 - ((steamRise + i * 35) % 140)}`}
            fill="none"
            stroke="#ffffff"
            strokeWidth="10"
            strokeLinecap="round"
            opacity="0.45"
          />
        ))}

        {/* 3. SAME CHARACTER ENJOYING WARM SHOWER (Head & Shoulders Visible Above Frosted Glass) */}
        <g id="characterInShower" transform={`translate(0, ${Math.sin(frame * 0.1) * 4})`}>
          {/* Warm Bare Shoulders tucked behind frosted partition */}
          <rect x="440" y="1195" width="200" height="120" rx="52" fill="#f5d0b5" stroke="#d9a88a" strokeWidth="3" />
          {/* Exact Matching Perantau Head */}
          <MatchingPerantauHead
            cx={540}
            cy={1135}
            scale={1.08}
            mood={frame > 65 ? "eureka_smile" : "relaxed_eyes_closed"}
          />
        </g>

        {/* 4. Frosted Glass & Tiled Half-Height Shower Partition Wall (Natural Modest Occlusion, Y = 1235..1660) */}
        <g id="showerPartition">
          {/* Frosted Glass Upper Band */}
          <rect x="295" y="1235" width="490" height="230" rx="14" fill="url(#frostedGlassGrad)" stroke="#0284c7" strokeWidth="5" />
          {/* Diagonal Glass Specular Glints */}
          <line x1="340" y1="1265" x2="430" y2="1435" stroke="#ffffff" strokeWidth="14" opacity="0.35" strokeLinecap="round" />
          <line x1="465" y1="1265" x2="525" y2="1380" stroke="#ffffff" strokeWidth="8" opacity="0.3" strokeLinecap="round" />
          {/* Ceramic Lower Shower Tub Wall */}
          <rect x="285" y="1465" width="510" height="195" rx="8" fill="#475569" stroke="#1e293b" strokeWidth="5" />
          <rect x="285" y="1465" width="510" height="26" rx="4" fill="#94a3b8" stroke="#1e293b" strokeWidth="3" />
        </g>

        {/* 5. RADIANT EUREKA LIGHTBULB ("AHA!") POPPING ABOVE HIS HEAD */}
        {frame >= 65 && (
          <g transform={`translate(540, 845) scale(${bulbPop})`}>
            <RadiantIdeaBulb x={0} y={0} scale={1.15} pulse={bulbPulse} />
            {/* Crisp AHA! Callout Badge */}
            <g transform="translate(0, -118)">
              <rect x="-118" y="-26" width="236" height="48" rx="24" fill="#0f172a" stroke="#facc15" strokeWidth="3.5" />
              <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#facc15">
                AHA! IDE MUNCUL! ✨
              </text>
            </g>
          </g>
        )}

        {/* 6. Dark Slate Tiled Bathroom Floor Base (Y = 1660..1920, high contrast for subtitle) */}
        <rect x="0" y="1660" width={VIDEO_WIDTH} height="260" fill="#1e293b" />
        <rect x="0" y="1654" width={VIDEO_WIDTH} height="14" fill="#0f172a" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="EFEK MANDI (THE SHOWER EFFECT)"
          line1="Aktivitas Rutin Tanpa Beban Melepaskan Tekanan Pikiran"
          line2="Air Hangat Menenangkan Tubuh, Memicu Momen 'Aha!' Spontan"
          line3="Psikologi Kreativitas • Saat Pikiran Berhenti Dipaksa"
          popScale={cardPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: PERALIHAN KE DEFAULT MODE NETWORK (DMN) (970..1616)
// ----------------------------------------------------------------------------
const Scene3DefaultModeNetwork: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Executive Focus fades down, DMN lights up vividly
  const dmnGlow = interpolate(frame, [30, 120], [0.25, 1], { extrapolateRight: "clamp" });
  const synapseTravel = (frame * 7) % 180;

  // DMN Creative Neural Constellation Nodes (Right & Central Brain)
  const dmnNodes = [
    { x: 525, y: 660, icon: "📖", label: "Bacaan Lama" },
    { x: 675, y: 620, icon: "🎵", label: "Melodi" },
    { x: 755, y: 740, icon: "☕", label: "Obrolan" },
    { x: 645, y: 845, icon: "🌿", label: "Pengalaman" },
    { x: 560, y: 765, icon: "✨", label: "IDE BARU!" },
  ];

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          {/* Deep Twilight Living Room Gradient */}
          <linearGradient id="dmnTwilightBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          <radialGradient id="dmnAuraGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4ade80" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#facc15" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. Full-Canvas Twilight Living Room Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#dmnTwilightBg)" />
        {/* Warm Wainscoting Wooden Wall Paneling in Lower Living Room */}
        <rect x="0" y="1220" width={VIDEO_WIDTH} height="340" fill="#451a03" opacity="0.5" />
        <line x1="0" y1="1220" x2={VIDEO_WIDTH} y2="1220" stroke="#92400e" strokeWidth="6" />

        {/* Cozy Warm Floor Lamp Standing on Right */}
        <g transform="translate(885, 1020)">
          <line x1="0" y1="80" x2="0" y2="540" stroke="#78350f" strokeWidth="10" />
          <ellipse cx="0" cy="540" rx="48" ry="12" fill="#451a03" />
          <path d="M -52 95 L 52 95 L 36 20 L -36 20 Z" fill="#fef08a" stroke="#d97706" strokeWidth="4" />
          <circle cx="0" cy="70" r="95" fill="#fef08a" opacity="0.16" />
        </g>

        {/* 2. ORGANIC ILLUSTRATED HUMAN BRAIN FLOATING IN TWILIGHT THOUGHT-SPACE (Y = 500..1030) */}
        <g id="organicLivingBrain">
          {/* Radiant DMN Aura Behind Right Brain */}
          <ellipse cx="645" cy="745" rx="260" ry="200" fill="url(#dmnAuraGrad)" opacity={dmnGlow} />

          {/* Brain Outer Organic Silhouette (Smooth Lobes — NO PowerPoint Rectangle!) */}
          <path
            d="M 270 760 C 245 660 310 560 420 555 C 470 520 580 515 650 550 C 765 555 835 645 815 760 C 820 845 750 925 650 915 C 600 945 520 940 475 900 C 375 920 265 860 270 760 Z"
            fill="rgba(15, 23, 42, 0.86)"
            stroke="#38bdf8"
            strokeWidth="5"
          />
          {/* Subtle Brain Sulci Contours */}
          <path d="M 480 555 Q 495 730 480 895" fill="none" stroke="#475569" strokeWidth="3.5" strokeDasharray="10 8" />

          {/* LEFT SIDE: DIMMED EXECUTIVE CONTROL NETWORK (Rigid Focused Grid) */}
          <g id="executiveControlDimmed" opacity={1.1 - dmnGlow * 0.65}>
            {[315, 365, 415].map((gx, i) => (
              <line key={`exv-${i}`} x1={gx} y1="625" x2={gx} y2="835" stroke="#f87171" strokeWidth="2.5" opacity="0.55" />
            ))}
            {[655, 725, 795].map((gy, i) => (
              <line key={`exh-${i}`} x1="295" y1={gy} x2="455" y2={gy} stroke="#f87171" strokeWidth="2.5" opacity="0.55" />
            ))}
            <circle cx="365" cy="725" r="24" fill="#7f1d1d" stroke="#ef4444" strokeWidth="3" />
            <text x="365" y="732" textAnchor="middle" fontSize="22">🔒</text>
          </g>

          {/* RIGHT SIDE: RADIANT DEFAULT MODE NETWORK (DMN — Creative Synaptic Connections!) */}
          <g id="defaultModeNetworkActive" opacity={dmnGlow}>
            {/* Curved Synaptic Pathways Linking Scattered Memories */}
            <path d="M 525 660 Q 600 610 675 620" fill="none" stroke="#4ade80" strokeWidth="4.5" />
            <path d="M 675 620 Q 740 670 755 740" fill="none" stroke="#facc15" strokeWidth="4.5" />
            <path d="M 755 740 Q 710 815 645 845" fill="none" stroke="#38bdf8" strokeWidth="4.5" />
            <path d="M 525 660 Q 535 720 560 765" fill="none" stroke="#facc15" strokeWidth="5" />
            <path d="M 675 620 Q 615 695 560 765" fill="none" stroke="#4ade80" strokeWidth="5" />
            <path d="M 645 845 Q 595 815 560 765" fill="none" stroke="#facc15" strokeWidth="5" />
            {/* Animated Traveling Energy Pulse */}
            <path
              d="M 525 660 Q 600 610 675 620 Q 740 670 755 740 Q 710 815 645 845 Q 595 815 560 765"
              fill="none"
              stroke="#ffffff"
              strokeWidth="4"
              strokeDasharray="18 162"
              strokeDashoffset={-synapseTravel}
              strokeLinecap="round"
            />

            {/* Glowing Memory & Idea Nodes */}
            {dmnNodes.map((n, i) => {
              const isCenterIdea = i === 4;
              return (
                <g key={`dmn-${i}`} transform={`translate(${n.x}, ${n.y})`}>
                  <circle
                    cx="0"
                    cy="0"
                    r={isCenterIdea ? 36 : 26}
                    fill={isCenterIdea ? "#facc15" : "#0f172a"}
                    stroke={isCenterIdea ? "#ffffff" : "#4ade80"}
                    strokeWidth={isCenterIdea ? 4 : 3}
                  />
                  <text x="0" y={isCenterIdea ? 10 : 8} textAnchor="middle" fontSize={isCenterIdea ? 30 : 22}>
                    {n.icon}
                  </text>
                </g>
              );
            })}
          </g>
        </g>

        {/* Compact Anatomical Legend Pills Below Brain (Cleanly above character @ Y = 1000) */}
        <g transform="translate(310, 1005)">
          <rect x="-175" y="-26" width="350" height="54" rx="27" fill="rgba(15, 23, 42, 0.92)" stroke="#f87171" strokeWidth="2.5" />
          <text x="0" y="-2" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#fca5a5">
            FOKUS EKSEKUTIF (REDA)
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#94a3b8">
            Mode Kaku &amp; Analitis Beristirahat
          </text>
        </g>

        <g transform="translate(745, 1005)">
          <rect x="-195" y="-26" width="390" height="54" rx="27" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="-2" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            DEFAULT MODE NETWORK (AKTIF ✨)
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#fef08a">
            Merangkai Memori Acak Jadi Ide Brilian
          </text>
        </g>

        {/* 3. Hardwood Living Room Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#291305" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#451a03" />

        {/* Cozy Living Room Sofa Backrest Behind Seated Character */}
        <rect x="265" y="1250" width="550" height="220" rx="26" fill="#92400e" stroke="#451a03" strokeWidth="5" />
        <rect x="295" y="1275" width="490" height="165" rx="18" fill="#b45309" stroke="#78350f" strokeWidth="3" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="DEFAULT MODE NETWORK (DMN)"
          line1="Otak Beralih dari Fokus Eksekutif Kaku ke Jaringan Kreatif"
          line2="DMN Menghubungkan Memori Acak Menjadi Solusi Tak Terduga"
          line3="Neurosains Kognitif • Mesin Kreativitas di Latar Belakang"
          popScale={cardPop}
        />
      </svg>

      {/* Same Character Relaxing on Cozy Living Room Sofa Behind Low Coffee Table (Centered @ X = 540) */}
      <div
        style={{
          position: "absolute",
          left: 430,
          top: 1085,
          zIndex: 20,
        }}
      >
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="idle" hideProps />
      </div>

      {/* Low Living Room Wooden Coffee Table (Natural Occlusion @ tableY = 1445) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={220} width={640} tableY={1445} bodyFill="#78350f" panelFill="#5c2d0c" trimFill="#92400e">
          {/* Steaming Warm Chamomile Tea Cup on Left of Table */}
          <g transform="translate(85, -36)">
            <ellipse cx="26" cy="32" rx="26" ry="7" fill="rgba(0,0,0,0.28)" />
            <path d="M 8 8 L 44 8 L 39 30 L 13 30 Z" fill="#fef3c7" stroke="#78350f" strokeWidth="2.5" />
            <path d="M 44 12 Q 56 18 44 26" fill="none" stroke="#78350f" strokeWidth="3" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: GELOMBANG OTAK ALFA & DOPAMIN SEBELUM TIDUR (1616..2140)
// ----------------------------------------------------------------------------
const Scene4GelombangAlfaDopamin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const breathY = Math.sin(frame * 0.06) * 4;
  const starTwinkle = 0.5 + 0.5 * Math.sin(frame * 0.12);

  // Build smooth live SVG paths for Beta (jagged fast) vs Alpha (calm wide sinusoidal) brainwaves
  const betaPath = Array.from({ length: 65 }, (_, i) => {
    const px = 80 + i * 14.5;
    const py = 565 + Math.sin(i * 1.45 + frame * 0.35) * 24 + Math.cos(i * 2.1) * 10;
    return `${i === 0 ? "M" : "L"} ${px} ${py}`;
  }).join(" ");

  const alphaPath = Array.from({ length: 65 }, (_, i) => {
    const px = 80 + i * 14.5;
    const py = 780 + Math.sin(i * 0.28 - frame * 0.1) * 46;
    return `${i === 0 ? "M" : "L"} ${px} ${py}`;
  }).join(" ");

  // Floating warm amber dopamine particles drifting upward from relaxed sleeper
  const dopamineOrbs = Array.from({ length: 9 }, (_, i) => {
    const rise = ((frame * 1.6 + i * 48) % 340);
    return {
      cx: 260 + i * 70 + Math.sin(frame * 0.06 + i) * 14,
      cy: 1290 - rise,
      r: 12 + (i % 3) * 4,
      op: interpolate(rise, [0, 50, 290, 340], [0, 0.9, 0.85, 0]),
    };
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          {/* Serene Night Bedroom Wall */}
          <linearGradient id="nightBedroomGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>

          <radialGradient id="nightLampGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. Full-Canvas Tranquil Night Bedroom Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1620" fill="url(#nightBedroomGrad)" />

        {/* Bedroom Night Window on Right Showing Crescent Moon & Stars */}
        <g transform="translate(760, 920)">
          <rect x="-8" y="-8" width="256" height="316" rx="8" fill="#451a03" stroke="#1c1917" strokeWidth="5" />
          <rect x="8" y="8" width="224" height="284" rx="4" fill="#0f172a" />
          <circle cx="170" cy="76" r="28" fill="#fef08a" />
          <circle cx="182" cy="70" r="24" fill="#0f172a" />
          {[
            { x: 55, y: 58 },
            { x: 96, y: 112 },
            { x: 45, y: 175 },
            { x: 168, y: 185 },
          ].map((st, idx) => (
            <circle key={`nst-${idx}`} cx={st.x} cy={st.y} r="3.5" fill="#fef08a" opacity={idx % 2 === 0 ? starTwinkle : 1 - starTwinkle * 0.4} />
          ))}
          <line x1="120" y1="8" x2="120" y2="292" stroke="#451a03" strokeWidth="5" />
          <line x1="8" y1="150" x2="232" y2="150" stroke="#451a03" strokeWidth="5" />
        </g>

        {/* 2. LIVE FLOWING BRAINWAVE VISUALIZATION IN NIGHT AIR (No PowerPoint Box!) */}
        {/* Faded Jagged Beta Wave (Stressed Work State) */}
        <g id="betaWaveLayer" opacity="0.55">
          <path d={betaPath} fill="none" stroke="#f87171" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="75" y="476" width="380" height="40" rx="20" fill="rgba(127, 29, 29, 0.85)" stroke="#f87171" strokeWidth="2" />
          <text x="265" y="502" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#fecaca">
            GELOMBANG BETA (14–30 Hz) • TEGANG
          </text>
        </g>

        {/* Radiant Calm Alpha Wave (8-12 Hz Creative Relaxation State) */}
        <g id="alphaWaveLayer">
          {/* Glowing Outer Wave Aura */}
          <path d={alphaPath} fill="none" stroke="#4ade80" strokeWidth="14" strokeLinecap="round" opacity="0.22" />
          {/* Crisp Core Luminous Alpha Wave */}
          <path d={alphaPath} fill="none" stroke="#4ade80" strokeWidth="6" strokeLinecap="round" />
          <rect x="75" y="675" width="445" height="44" rx="22" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="3" />
          <text x="297" y="703" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
            GELOMBANG ALFA (8–12 Hz) • RILEKS &amp; KREATIF ✨
          </text>
        </g>

        {/* 3. RISING WARM AMBER DOPAMINE ORBS ("DOPAMIN RINGAN") */}
        <g id="dopamineOrbsLayer">
          {dopamineOrbs.map((orb, idx) => (
            <g key={`dop-${idx}`} transform={`translate(${orb.cx}, ${orb.cy})`} opacity={orb.op}>
              <circle cx="0" cy="0" r={orb.r * 1.6} fill="#f59e0b" opacity="0.24" />
              <circle cx="0" cy="0" r={orb.r} fill="#fef08a" stroke="#f59e0b" strokeWidth="2.5" />
              <text x="0" y="4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="10" fontWeight="900" fill="#78350f">
                DA
              </text>
            </g>
          ))}
          {/* Compact Dopamine Tag */}
          <g transform="translate(540, 915)">
            <rect x="-185" y="-22" width="370" height="44" rx="22" fill="rgba(15, 23, 42, 0.9)" stroke="#facc15" strokeWidth="2.5" />
            <text x="0" y="5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
              PELEPASAN DOPAMIN RINGAN • RASA NYAMAN
            </text>
          </g>
        </g>

        {/* 4. COZY BEDROOM FURNITURE: NIGHTSTAND, LAMP & WOODEN BED */}
        {/* Nightstand (Nakas) on Left with Warm Bedside Lamp & Idea Notebook */}
        <g transform="translate(55, 1340)">
          <circle cx="75" cy="-45" r="115" fill="url(#nightLampGlow)" />
          {/* Nightstand Cabinet */}
          <rect x="0" y="55" width="150" height="225" rx="8" fill="#78350f" stroke="#291305" strokeWidth="4" />
          <rect x="18" y="80" width="114" height="65" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
          <circle cx="75" cy="112" r="6" fill="#facc15" />
          {/* Warm Amber Bedside Lamp */}
          <rect x="64" y="-12" width="22" height="68" rx="4" fill="#d97706" stroke="#451a03" strokeWidth="3" />
          <path d="M 30 -10 L 120 -10 L 104 -72 L 46 -72 Z" fill="#fef08a" stroke="#b45309" strokeWidth="3.5" />
          {/* Open Notebook & Pen Ready on Nightstand */}
          <rect x="108" y="44" width="36" height="12" rx="2" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
        </g>

        {/* Cozy Wooden Bedframe & Quilted Blanket (X = 225..1010, Y = 1350..1620) */}
        <g id="cozyWoodenBed">
          {/* Wooden Headboard on Left */}
          <rect x="225" y="1290" width="38" height="330" rx="10" fill="#78350f" stroke="#291305" strokeWidth="4.5" />
          {/* Wooden Footboard on Right */}
          <rect x="965" y="1435" width="34" height="185" rx="8" fill="#78350f" stroke="#291305" strokeWidth="4.5" />
          {/* Fluffy White Pillow */}
          <ellipse cx="335" cy="1435" rx="76" ry="34" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3.5" />

          {/* SAME CHARACTER RESTING PEACEFULLY ON PILLOW BEFORE SLEEP */}
          <g transform={`translate(0, ${breathY})`}>
            <MatchingPerantauHead
              cx={345}
              cy={1380}
              scale={0.95}
              mood="relaxed_eyes_closed"
              rotateDeg={18}
            />
          </g>

          {/* Soft Sage-Green Quilted Blanket Tucked Warmly over Body */}
          <path
            d="M 405 1410 Q 590 1370 965 1435 L 965 1545 L 263 1545 L 263 1465 Q 350 1445 405 1410 Z"
            fill="#15803d"
            stroke="#14532d"
            strokeWidth="4.5"
          />
          {/* Turned-down Cream Blanket Fold */}
          <path
            d="M 385 1415 Q 435 1405 465 1445 L 430 1485 Q 395 1455 385 1415 Z"
            fill="#dcfce7"
            stroke="#15803d"
            strokeWidth="3"
          />
          {/* Wooden Bed Side Rail */}
          <rect x="245" y="1535" width="745" height="58" rx="6" fill="#92400e" stroke="#291305" strokeWidth="4.5" />
        </g>

        {/* Radiant Mini Dream Spark Above His Sleeping Head */}
        <RadiantIdeaBulb x={385} y={1140} scale={0.72} pulse={1 + Math.sin(frame * 0.14) * 0.05} />

        {/* 5. Dark Night Bedroom Floor (Y = 1620..1920, ultra-clean contrast for DedaunSubtitle) */}
        <rect x="0" y="1620" width={VIDEO_WIDTH} height="300" fill="#090d16" />
        <rect x="0" y="1614" width={VIDEO_WIDTH} height="12" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="GELOMBANG ALFA & DOPAMIN RINGAN"
          line1="Air Hangat & Hening Sebelum Tidur Memicu Gelombang Otak Alfa"
          line2="Dopamin Ringan Melonggarkan Pikiran Menuju Ruang Imajinasi"
          line3="Kimia Ketenangan • Lahan Paling Subur bagi Solusi Brilian"
          popScale={cardPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: BERI RUANG JEDA — PAGI CERAH PENUH SOLUSI (2140..2600)
// ----------------------------------------------------------------------------
const Scene5BeriRuangJeda: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const bulbPop = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 12, stiffness: 120 } });
  const bulbPulse = 1 + Math.sin(frame * 0.13) * 0.05;
  const leafSway = Math.sin(frame * 0.07) * 5;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          {/* Radiant Golden Morning Study Room */}
          <linearGradient id="morningWallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="55%" stopColor="#fefae0" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>

          <linearGradient id="morningSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="65%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <linearGradient id="sunbeamGrad" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Full-Canvas Sunlit Morning Study Room */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#morningWallGrad)" />

        {/* Open Morning Window with Fresh Sky & Swaying Tropical Leaves (X = 670..1015) */}
        <g transform="translate(675, 460)">
          <rect x="-10" y="-10" width="340" height="450" rx="8" fill="#92400e" stroke="#451a03" strokeWidth="5" />
          <rect x="8" y="8" width="304" height="414" rx="4" fill="url(#morningSkyGrad)" />
          {/* Radiant Morning Sun */}
          <circle cx="240" cy="86" r="42" fill="#fef08a" />
          {/* Swaying Green Tropical Leaves Outside (cleanly framed inside window glass) */}
          <g transform={`translate(95, 355) rotate(${leafSway})`}>
            <ellipse cx="0" cy="-42" rx="64" ry="72" fill="#16a34a" opacity="0.85" />
            <ellipse cx="88" cy="-22" rx="58" ry="60" fill="#22c55e" opacity="0.85" />
          </g>
          {/* Open Window Crossbar */}
          <line x1="160" y1="8" x2="160" y2="422" stroke="#92400e" strokeWidth="6" />
          <line x1="8" y1="215" x2="312" y2="215" stroke="#92400e" strokeWidth="6" />
        </g>

        {/* Diagonal Warm Morning Sunlight Beams Pouring Across the Room */}
        <polygon points="685,470 985,470 460,1560 80,1560" fill="url(#sunbeamGrad)" />

        {/* 2. Glowing Unlocked Solution Lightbulb & Floating Calm Takeaways */}
        <g transform={`translate(345, 760) scale(${bulbPop})`}>
          <RadiantIdeaBulb x={0} y={0} scale={1.15} pulse={bulbPulse} />
        </g>

        {/* Clean Compact Floating Reminder Pills (NOT PowerPoint Boxes!) */}
        <g transform="translate(345, 935)">
          <rect x="-195" y="-24" width="390" height="48" rx="24" fill="rgba(15, 23, 42, 0.9)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
            ✨ JEDA SEJENAK → IDE BRILIAN MENGALIR
          </text>
        </g>

        {/* 3. Warm Hardwood Floor Base (Y = 1560..1920, deep contrast for DedaunSubtitle) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#451a03" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#291305" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="BERI RUANG JEDA UNTUK OTAK"
          line1="Ide Terbaik Lahir Saat Kita Berhenti Memaksanya Muncul"
          line2="Luangkan Waktu Rileks untuk Bernapas & Melamun Tenang"
          line3="Pesan Hangat • Ketenangan adalah Kunci Kejernihan Pikiran"
          popScale={cardPop}
        />
      </svg>

      {/* Same Character Refreshed & Proud Sitting Behind Morning Desk (Natural Occlusion @ top = 1090) */}
      <div
        style={{
          position: "absolute",
          left: 430,
          top: 1090,
          zIndex: 20,
        }}
      >
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      {/* FOREGROUND MORNING DESK WITH IDEA NOTEBOOK, PEN, LAPTOP & TEA (Natural Occlusion @ tableY = 1435) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={110} width={860} tableY={1435}>
          {/* Steaming Morning Jasmine Tea Cup on Left */}
          <g transform="translate(80, -40)">
            <ellipse cx="28" cy="36" rx="28" ry="8" fill="rgba(0,0,0,0.22)" />
            <path d="M 8 8 L 48 8 L 42 34 L 14 34 Z" fill="#ffffff" stroke="#475569" strokeWidth="3" />
            <path d="M 48 13 Q 62 20 48 28" fill="none" stroke="#475569" strokeWidth="3.5" />
            <path d="M 22 -4 Q 16 -18 24 -28" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.7" strokeLinecap="round" />
            <path d="M 34 -2 Q 40 -16 32 -26" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.7" strokeLinecap="round" />
          </g>

          {/* Open Idea Notebook & Pen Right in Front of Character */}
          <g transform="translate(245, -24)">
            <polygon points="0,24 110,10 110,28 0,28" fill="#fef9c3" stroke="#b45309" strokeWidth="3" />
            <polygon points="110,10 220,24 220,28 110,28" fill="#ffffff" stroke="#b45309" strokeWidth="3" />
            {/* Pen Resting beside Notebook */}
            <line x1="235" y1="22" x2="295" y2="8" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" />
          </g>

          {/* Laptop Positioned Neatly to Right Side Facing Character */}
          <g transform="translate(565, -122)">
            <rect x="0" y="0" width="210" height="116" rx="10" fill="#334155" stroke="#0f172a" strokeWidth="4" />
            <circle cx="105" cy="56" r="12" fill="#4ade80" opacity="0.75" />
            <rect x="-12" y="112" width="234" height="14" rx="5" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (Dedaun Style / Negeri Dongeng)
// ----------------------------------------------------------------------------
export const IdeSaatMandiTidurExplainer: React.FC = () => {
  return (
    <DedaunSceneShell
      narrationFile="audio/ide_saat_mandi_tidur_narasi.mp3"
      subtitleWords={subtitlesData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="NEUROSAINS & GELOMBANG OTAK"
      badgeTitle="KENAPA IDE MUNCUL SAAT MANDI?"
      bgmVolume={0.14}
      sfxLayer={
        <>
          {/* Scene 1: Soft notification click at desk */}
          <SceneSfxCue from={25} sfx="stamp" volume={0.32} />

          {/* Scene 2: Warm soothing shower water sound + Eureka ping */}
          <SceneSfxCue from={SCENE_2_START + 10} sfx="rain" durationInFrames={360} volume={0.28} />
          <SceneSfxCue from={SCENE_2_START + 70} sfx="stamp" volume={0.42} />

          {/* Scene 3: DMN creative synapse shift */}
          <SceneSfxCue from={SCENE_3_START + 35} sfx="stamp" volume={0.36} />

          {/* Scene 4: Calm ambient transition before sleep */}
          <SceneSfxCue from={SCENE_4_START + 25} sfx="rain" durationInFrames={180} volume={0.14} />

          {/* Scene 5: Morning breakthrough chime */}
          <SceneSfxCue from={SCENE_5_START + 20} sfx="stamp" volume={0.4} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped in <Sequence> for exact local frame synchronization */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1KepalaBuntu />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2EfekMandi />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3DefaultModeNetwork />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4GelombangAlfaDopamin />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5BeriRuangJeda />
      </Sequence>
    </DedaunSceneShell>
  );
};
