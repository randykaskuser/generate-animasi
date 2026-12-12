import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Stickman } from "./components/timeforge/Stickman";
import {
  SceneSfxCue,
  SeismicFaultWave,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
  computeSeismicSimulation,
} from "./components/timeforge/TimeForgeTemplates";
import type { KineticWord } from "./components/timeforge/KineticSubtitle";
import subtitleData from "../content/benteng-marlborough/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 361; // 0..361
const SCENE_2_START = 361;
const SCENE_2_DUR = 401; // 361..762
const SCENE_3_START = 762;
const SCENE_3_DUR = 329; // 762..1091
const SCENE_4_START = 1091;
const SCENE_4_DUR = 358; // 1091..1449
const SCENE_5_START = 1449;
const SCENE_5_DUR = 364; // 1449..1813
const SCENE_6_START = 1813;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1813..2150

// ----------------------------------------------------------------------------
// SHARED BENGKULU INDIAN OCEAN SKYLINE & COMPACT STONE TERRACE (Y >= 1710)
// ----------------------------------------------------------------------------
const BengkuluOceanBackdrop: React.FC<{ stormy?: boolean }> = ({
  stormy = false,
}) => {
  const frame = useCurrentFrame();
  const waveShift = (frame * 1.8) % 120;

  return (
    <g>
      <defs>
        <linearGradient id="bmSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080d18" />
          <stop offset="55%" stopColor={stormy ? "#1e1b2e" : "#0f172a"} />
          <stop offset="100%" stopColor={stormy ? "#334155" : "#1e3a5f"} />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="1080" height="1710" fill="url(#bmSky)" />
      {/* Subtle Historical Map Grid */}
      {Array.from({ length: 10 }).map((_, idx) => (
        <line
          key={`bm-vg-${idx}`}
          x1={idx * 108}
          y1="0"
          x2={idx * 108}
          y2="1710"
          stroke="rgba(250, 204, 21, 0.05)"
          strokeWidth="1.5"
        />
      ))}
      {Array.from({ length: 14 }).map((_, idx) => (
        <line
          key={`bm-hg-${idx}`}
          x1="0"
          y1={idx * 120}
          x2="1080"
          y2={idx * 120}
          stroke="rgba(250, 204, 21, 0.05)"
          strokeWidth="1.5"
        />
      ))}

      {/* Vast Samudra Hindia Horizon Water */}
      <rect x="0" y="1290" width="1080" height="420" fill="#0369a1" opacity="0.78" />
      {[1340, 1410, 1490, 1580].map((wy, idx) => (
        <path
          key={`wave-${idx}`}
          d={`M ${-120 + waveShift} ${wy} Q ${60 + waveShift} ${wy - 14} ${240 + waveShift} ${wy} T ${600 + waveShift} ${wy} T ${960 + waveShift} ${wy} T ${1320 + waveShift} ${wy}`}
          fill="none"
          stroke="#bae6fd"
          strokeWidth="3.5"
          opacity={0.55 - idx * 0.1}
        />
      ))}

      {/* Compact Coastal Rampart Floor Terrace (Y = 1710..1920, 210px height) */}
      <rect x="0" y="1710" width="1080" height="210" fill="#1e293b" stroke="#475569" strokeWidth="4" />
      <rect x="0" y="1710" width="1080" height="14" fill="#cbd5e1" opacity="0.32" />
      {Array.from({ length: 9 }).map((_, idx) => (
        <line key={`bm-fl-${idx}`} x1={idx * 120} y1="1724" x2={idx * 120} y2="1920" stroke="#334155" strokeWidth="3" />
      ))}
    </g>
  );
};

// Proportional Stickman Helper (scale <= 0.16, feet planted at Y = 1715)
const FortFigure: React.FC<{
  x: number;
  footY?: number;
  scale?: number;
  accessory?: "colonial_hat" | "hard_hat" | "headband" | "turban" | "none";
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  flipX?: boolean;
}> = ({
  x,
  footY = 1715,
  scale = 0.15,
  accessory = "colonial_hat",
  pose = "proud",
  face = "confident",
  flipX = false,
}) => {
  const h = 1600 * scale;
  const w = 1000 * scale;
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: footY - h,
        pointerEvents: "none",
      }}
    >
      <Stickman
        scale={scale}
        accessory={accessory}
        pose={pose}
        face={face}
        prop="none"
        flipX={flipX}
      />
    </div>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: 1714–1719 — BENTENG EIC DI BUKIT BUATAN MENGHADAP SAMUDRA HINDIA
// ----------------------------------------------------------------------------
const Scene1HilltopFortOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delay pop-in so frames 0..57 behind CoverBadge remain 100% clear
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const bannerWave = Math.sin(frame * 0.14) * 5;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BengkuluOceanBackdrop />

        {/* Artificial Earthen Hill Mound (Bukit Buatan) Rising Above Indian Ocean Shore */}
        <polygon
          points="20,1710 155,1275 925,1275 1060,1710"
          fill="#15803d"
          stroke="#14532d"
          strokeWidth="4.5"
        />
        <polygon
          points="155,1275 925,1275 885,1345 195,1345"
          fill="#166534"
        />

        {/* Iconic Benteng Marlborough Colonial Barrack & Thick Rampart Walls (keeps peak below CoverBadge!) */}
        {/* Thick Outer Coral-Brick Bastion Rampart */}
        <polygon points="185,1280 895,1280 865,1125 215,1125" fill="#e2e8f0" stroke="#334155" strokeWidth="4.5" />
        {/* Corner Angular Bastion Wings */}
        <polygon points="135,1280 215,1280 215,1115 160,1155" fill="#cbd5e1" stroke="#334155" strokeWidth="4" />
        <polygon points="945,1280 865,1280 865,1115 920,1155" fill="#cbd5e1" stroke="#334155" strokeWidth="4" />

        {/* Red-Brick Arched Central Barrack Portal & Pitched Terracotta Roofs */}
        <rect x="305" y="965" width="470" height="165" fill="#f8fafc" stroke="#475569" strokeWidth="4" />
        <polygon points="275,965 540,865 805,965" fill="#9a3412" stroke="#451a03" strokeWidth="4.5" />
        {[385, 540, 695].map((ax, idx) => (
          <path
            key={idx}
            d={`M ${ax - 32} 1130 L ${ax - 32} 1045 Q ${ax} 1005 ${ax + 32} 1045 L ${ax + 32} 1130 Z`}
            fill="#0f172a"
            stroke="#b45309"
            strokeWidth="3.5"
          />
        ))}

        {/* Coastal Artillery Cannons pointing out toward Indian Ocean */}
        {[265, 815].map((cx, idx) => (
          <g key={`can-${idx}`} transform={`translate(${cx}, 1110)`}>
            <rect x="-18" y="0" width="36" height="16" rx="3" fill="#78350f" />
            <rect x="-12" y="-12" width="44" height="14" rx="4" fill="#0f172a" />
          </g>
        ))}

        {/* Flagpole on Watchtower */}
        <line x1="540" y1="785" x2="540" y2="868" stroke="#cbd5e1" strokeWidth="5" />
        <path
          d={`M 543 790 Q 576 ${786 + bannerWave} 610 792 L 610 822 Q 576 ${816 + bannerWave} 543 822 Z`}
          fill="#dc2626"
        />

        {/* Label Callout on Artificial Mound */}
        <rect x="370" y="1395" width="340" height="44" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="2.5" />
        <text x="540" y="1423" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
          BUKIT BUATAN • BENGKULU
        </text>
      </svg>

      {/* British EIC Officers surveying Samudra Hindia Coastline */}
      <FortFigure x={225} scale={0.15} accessory="colonial_hat" pose="point_forward" face="determined" />
      <FortFigure x={855} scale={0.15} accessory="colonial_hat" pose="proud" face="confident" flipX />

      {/* Z-TOP Info Card (pops smoothly after frame 58) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g opacity={interpolate(frame, [56, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <TimeForgeTopInfoCard
            category="BENTENG SEJARAH NUSANTARA"
            title="BENTENG MARLBOROUGH (1714–1719)"
            chips={[
              { label: "PEMBANGUN", value: "Inggris (EIC)" },
              { label: "POSISI", value: "Bukit Buatan Pesisir", color: "#4ade80" },
              { label: "MENGHADAP", value: "Samudra Hindia", color: "#38bdf8" },
            ]}
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: DENAH UNIK MENYERUPAI KURA-KURA (4 BASTION KAKI + RAVELIN KEPALA)
// ----------------------------------------------------------------------------
const Scene2TurtlePlanGeometry: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const reveal = interpolate(frame, [15, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BengkuluOceanBackdrop />

        {/* Coastal Topography Horizon where Turtle Plan sits natively */}
        <path d="M 0 1120 Q 540 1040 1080 1120 L 1080 1710 L 0 1710 Z" fill="#14532d" opacity="0.58" />

        {/* ICONIC TOP-DOWN TURTLE PLAN (DENAH KURA-KURA) Embedded Over Coast */}
        <g transform="translate(540, 1085)">
          {/* Outer Moat Ring */}
          <ellipse cx="0" cy="40" rx="340" ry="370" fill="rgba(2, 132, 199, 0.25)" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="12 8" />

          {/* 4 Arrow-Head Corner Bastions (4 Kaki Kura-Kura!) */}
          <g opacity={reveal}>
            {/* Top-Left Bastion Leg */}
            <polygon points="-135,-125 -245,-205 -205,-65" fill="#cbd5e1" stroke="#facc15" strokeWidth="4" />
            {/* Top-Right Bastion Leg */}
            <polygon points="135,-125 245,-205 205,-65" fill="#cbd5e1" stroke="#facc15" strokeWidth="4" />
            {/* Bottom-Left Bastion Leg */}
            <polygon points="-135,125 -245,205 -205,65" fill="#cbd5e1" stroke="#facc15" strokeWidth="4" />
            {/* Bottom-Right Bastion Leg */}
            <polygon points="135,125 245,205 205,65" fill="#cbd5e1" stroke="#facc15" strokeWidth="4" />
          </g>

          {/* Main Square Keep & Courtyard (Tempurung Kura-Kura) */}
          <rect x="-145" y="-135" width="290" height="270" rx="8" fill="#e2e8f0" stroke="#0f172a" strokeWidth="5" />
          <rect x="-85" y="-75" width="170" height="150" fill="#1e293b" stroke="#94a3b8" strokeWidth="3.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef08a">
            TEMPURUNG (INDUK)
          </text>

          {/* Detached Triangular Ravelin Gatehouse at Front (Kepala Kura-Kura!) */}
          <line x1="0" y1="135" x2="0" y2="210" stroke="#92400e" strokeWidth="22" />
          <polygon points="-95,210 95,210 0,340" fill="#f8fafc" stroke="#4ade80" strokeWidth="4.5" />
          <text x="0" y="268" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#0f172a">
            KEPALA (RAVELIN)
          </text>

          {/* Architectural Callouts */}
          <rect x="-345" y="-265" width="215" height="42" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="2.5" />
          <text x="-237" y="-238" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            4 BASTION SUDUT (KAKI)
          </text>
        </g>
      </svg>

      {/* Proportional Military Cartographers */}
      <FortFigure x={165} scale={0.15} accessory="colonial_hat" pose="point_forward" face="confident" />
      <FortFigure x={915} scale={0.15} accessory="hard_hat" pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="GEOMETRI BENTENG UNIK"
          title="DENAH MENYERUPAI KURA-KURA"
          chips={[
            { label: "4 BASTION SUDUT", value: "Membentuk Kaki" },
            { label: "BADAN UTAMA", value: "Tempurung Pertahanan", color: "#facc15" },
            { label: "GERBANG SEGITIGA", value: "Kepala (Ravelin)", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: KONSTRUKSI DINDING BATU KARANG & BATA MERAH SETEBAL 1,8 METER
// ----------------------------------------------------------------------------
const Scene3CoralBrickWall18m: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const cannonX = interpolate(frame % 110, [0, 75, 110], [50, 295, 240]);
  const hitGlow = frame % 110 >= 72 && frame % 110 <= 92 ? 1 : 0;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BengkuluOceanBackdrop />

        {/* Massive Masonry Wall Cutaway (Coral Stone Core + Red Bricks + White Lime Plaster) */}
        <g transform="translate(540, 825)">
          {/* Outer White Colonial Stucco Skin */}
          <rect x="-220" y="0" width="440" height="885" fill="#f8fafc" stroke="#334155" strokeWidth="5" />
          {/* Exposed 1.8M Interior Cross-Section showing Coral Stone + Red Brick Composite! */}
          <rect x="-175" y="135" width="350" height="655" fill="#9a3412" stroke="#451a03" strokeWidth="4" />
          {/* Coral Stone Aggregates embedded inside Red-Brick Mortar */}
          {Array.from({ length: 10 }).map((_, rIdx) => (
            <g key={`row-${rIdx}`}>
              <line x1="-175" y1={135 + rIdx * 65} x2="175" y2={135 + rIdx * 65} stroke="#7c2d12" strokeWidth="4" />
              <circle cx={rIdx % 2 === 0 ? -95 : 85} cy={168 + rIdx * 65} r="22" fill="#e7e5e4" stroke="#78716c" strokeWidth="3" />
              <circle cx={rIdx % 2 === 0 ? 45 : -35} cy={168 + rIdx * 65} r="18" fill="#d6d3d1" stroke="#78716c" strokeWidth="2.5" />
            </g>
          ))}

          {/* 1.8 Meter Thickness Caliper Brace */}
          <line x1="-220" y1="-48" x2="220" y2="-48" stroke="#facc15" strokeWidth="5" />
          <line x1="-220" y1="-72" x2="-220" y2="-24" stroke="#facc15" strokeWidth="5" />
          <line x1="220" y1="-72" x2="220" y2="-24" stroke="#facc15" strokeWidth="5" />
          <rect x="-140" y="-108" width="280" height="46" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-79" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#facc15">
            KETEBALAN: 1,8 METER
          </text>

          {/* Material Labels */}
          <rect x="245" y="295" width="245" height="72" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="367" y="324" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
            BATU KARANG + BATA MERAH
          </text>
          <text x="367" y="349" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#e2e8f0">
            PEREKAT ADUKAN KAPUR
          </text>
        </g>

        {/* Cannonball Deflecting Off Thick 1.8M Bastion Wall */}
        <circle cx={cannonX} cy="1165" r="18" fill="#0f172a" stroke="#94a3b8" strokeWidth="3" />
        {hitGlow > 0 && (
          <circle cx="315" cy="1165" r="36" fill="none" stroke="#facc15" strokeWidth="5" />
        )}
      </svg>

      {/* Masonry & Artillery Engineers */}
      <FortFigure x={145} scale={0.15} accessory="colonial_hat" pose="point_forward" face="determined" />
      <FortFigure x={925} scale={0.15} accessory="hard_hat" pose="proud" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="KONSTRUKSI DINDING TEBAL"
          title="BATU KARANG & BATA 1,8 METER"
          chips={[
            { label: "BAHAN UTAMA", value: "Batu Karang & Bata Merah" },
            { label: "TEBAL DINDING", value: "Hingga 1,8 Meter", color: "#facc15" },
            { label: "DAYA TAHAN", value: "Anti Meriam & Badai", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: PARIT PERTAHANAN DALAM & JEMBATAN KAYU TARIK (DRAWBRIDGE)
// ----------------------------------------------------------------------------
const Scene4MoatAndDrawbridge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Drawbridge raises from horizontal (0 deg) up to 70 deg vertical to seal the fort gate!
  const liftDeg = interpolate(frame, [45, 215], [0, 68], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BengkuluOceanBackdrop />

        {/* Left Side: Triangular Front Ravelin Approach */}
        <rect x="0" y="1310" width="355" height="400" fill="#cbd5e1" stroke="#334155" strokeWidth="4.5" />
        <rect x="0" y="1290" width="365" height="26" fill="#475569" stroke="#0f172a" strokeWidth="3" />
        <text x="175" y="1270" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
          GERBANG DEPAN (RAVELIN)
        </text>

        {/* Center Deep Inner Defensive Moat (Parit Pertahanan Dalam) */}
        <rect x="355" y="1410" width="330" height="300" fill="#0369a1" stroke="#0f172a" strokeWidth="4" />
        <rect x="405" y="1520" width="230" height="42" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="520" y="1547" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
          PARIT PERTAHANAN DALAM
        </text>

        {/* Right Side: Main Citadel Gatehouse with Heavy Winch & Drawbridge Hinge at (685, 1310) */}
        <rect x="685" y="965" width="395" height="745" fill="#f8fafc" stroke="#334155" strokeWidth="4.5" />
        <polygon points="665,965 882,840 1090,965" fill="#9a3412" stroke="#451a03" strokeWidth="4.5" />
        <path d="M 685 1310 L 685 1095 Q 765 1035 845 1095 L 845 1310 Z" fill="#0f172a" stroke="#b45309" strokeWidth="4" />

        {/* Lifting Wooden Drawbridge Plank & Iron Chains Rotating Cleanly Around Hinge (685, 1310) */}
        <g transform={`translate(685, 1310) rotate(${liftDeg})`}>
          <rect x="-335" y="-16" width="335" height="22" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="4" />
          {/* Iron Lifting Chain */}
          <line x1="-295" y1="-16" x2="0" y2="-195" stroke="#cbd5e1" strokeWidth="5" strokeDasharray="8 6" />
        </g>

        <rect x="380" y="990" width="275" height="46" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
        <text x="517" y="1019" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
          JEMBATAN KAYU TARIK ↑
        </text>
      </svg>

      {/* Fort Guards operating Drawbridge Chains */}
      <FortFigure x={155} scale={0.15} accessory="headband" pose="lunge_action" face="determined" />
      <FortFigure x={895} scale={0.15} accessory="colonial_hat" pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="SISTEM PERTAHANAN DALAM"
          title="PARIT & JEMBATAN KAYU TARIK"
          chips={[
            { label: "PEMISAH BADAN", value: "Parit Pertahanan Dalam" },
            { label: "AKSES TUNGGAL", value: "Drawbridge Rantai Besi", color: "#facc15" },
            { label: "SAAT DARURAT", value: "Diangkat Putus Musuh", color: "#ef4444" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: LORONG-LORONG PELARIAN BAWAH TANAH MENUJU BIBIR PANTAI
// ----------------------------------------------------------------------------
const Scene5UndergroundEscapeTunnels: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const torchGlow = 0.75 + Math.sin(frame * 0.25) * 0.22;
  const routeDash = -(frame * 4);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BengkuluOceanBackdrop />

        {/* Above-ground Silhouette of Fort Marlborough Barracks */}
        <rect x="465" y="795" width="490" height="225" fill="#e2e8f0" stroke="#334155" strokeWidth="4" />
        <polygon points="440,795 710,705 980,795" fill="#9a3412" stroke="#451a03" strokeWidth="4" />

        {/* Subterranean Cutaway Underneath Hill Mound down to Beach Escape Exit */}
        <rect x="0" y="1020" width="1080" height="690" fill="#1c1917" stroke="#57534e" strokeWidth="4" />

        {/* Secret Vaulted Red-Brick Underground Escape Tunnel descending toward Left Beach */}
        <path
          d="M 800 1020 L 800 1290 L 315 1290 L 145 1475 L 145 1620 L 365 1620 L 395 1445 L 925 1445 L 925 1020 Z"
          fill="#292524"
          stroke="#b45309"
          strokeWidth="8"
        />

        {/* Repeating Red-Brick Vault Arches along Secret Corridor */}
        {[440, 580, 720, 860].map((ax, idx) => (
          <path
            key={idx}
            d={`M ${ax - 28} 1445 L ${ax - 28} 1345 Q ${ax} 1300 ${ax + 28} 1345 L ${ax + 28} 1445 Z`}
            fill="#1c1917"
            stroke="#9a3412"
            strokeWidth="3.5"
          />
        ))}

        {/* Flickering Subterranean Torches */}
        {[240, 440, 640, 840].map((tx, idx) => (
          <g key={`tr-${idx}`}>
            <circle cx={tx} cy="1335" r="34" fill="rgba(251, 146, 60, 0.35)" opacity={torchGlow} />
            <circle cx={tx} cy="1335" r="9" fill="#fde047" />
          </g>
        ))}

        {/* Illuminated Secret Escape Path Arrows */}
        <path
          d="M 860 1095 L 860 1370 L 345 1370 L 210 1545 L 40 1545"
          fill="none"
          stroke="#facc15"
          strokeWidth="5"
          strokeDasharray="18 20"
          strokeDashoffset={routeDash}
        />

        <rect x="35" y="1210" width="235" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="152" y="1238" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
          ← KELUAR KE BIBIR PANTAI
        </text>
      </svg>

      {/* Proportional British Soldiers / Guides moving along Subterranean Exit */}
      <FortFigure x={235} scale={0.14} accessory="colonial_hat" pose="point_forward" face="determined" flipX />
      <FortFigure x={775} scale={0.14} accessory="colonial_hat" pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="JALUR EVAKUASI RAHASIA"
          title="LORONG PELARIAN BAWAH TANAH"
          chips={[
            { label: "STRUKTUR", value: "Lengkung Bata Merah" },
            { label: "FUNGSI KHUSUS", value: "Rute Darurat Pengepungan", color: "#facc15" },
            { label: "MUARA AKHIR", value: "Bibir Pantai Bengkulu", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: ABRASI PANTAI, GEMPA SUMATERA & PEMUGARAN CAGAR BUDAYA
// ----------------------------------------------------------------------------
const Scene6AbrasionQuakeAndPreservation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Phase 1 (0..150): Seismic Tremor + Crashing Coastal Waves + Wing Watchtower Tilting Outward
  // Phase 2 (150..337): Indonesian Cultural Heritage Conservation & Seawall Stabilization!
  const sim = computeSeismicSimulation(frame, 12, 125, 0, 50);
  const preserveBlend = interpolate(frame, [150, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const activeTilt = sim.effectiveTiltDeg * (1 - preserveBlend);
  const quakeActive = sim.active && preserveBlend < 0.4;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BengkuluOceanBackdrop stormy={quakeActive} />

        {/* Earthquake Shake Wrapper around Marlborough Rampart Wing */}
        <g transform={`translate(${sim.quakeX * (1 - preserveBlend)}, ${sim.quakeY * (1 - preserveBlend)})`}>
          {/* Restored Fort Marlborough Central Facade */}
          <rect
            x="220"
            y="995"
            width="640"
            height="715"
            fill={preserveBlend > 0.5 ? "#f8fafc" : "#cbd5e1"}
            stroke="#334155"
            strokeWidth="5"
          />
          <polygon points="195,995 540,835 885,995" fill="#9a3412" stroke="#451a03" strokeWidth="4.5" />
          <path d="M 440 1710 L 440 1295 Q 540 1165 640 1295 L 640 1710 Z" fill="#0f172a" stroke="#b45309" strokeWidth="5" />

          {/* Masonry Cracks Appearing During Earthquake & Sealed During Restoration */}
          {preserveBlend < 0.9 && (
            <g opacity={(1 - preserveBlend) * interpolate(frame, [12, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
              <path d="M 310 1075 L 350 1175 L 320 1265" fill="none" stroke="#ef4444" strokeWidth="5" />
              <path d="M 770 1095 L 735 1205 L 775 1295" fill="none" stroke="#ef4444" strokeWidth="5" />
            </g>
          )}

          {/* Flanking Wing Turrets Tilting Outward Under Quake, Stabilized After Restoration */}
          <g transform={`rotate(${-activeTilt}, 215, 1295)`}>
            <rect x="145" y="1045" width="75" height="250" fill="#e2e8f0" stroke="#334155" strokeWidth="4" />
            <polygon points="135,1045 182,970 230,1045" fill="#9a3412" stroke="#451a03" strokeWidth="3.5" />
          </g>
          <g transform={`rotate(${activeTilt}, 865, 1295)`}>
            <rect x="860" y="1045" width="75" height="250" fill="#e2e8f0" stroke="#334155" strokeWidth="4" />
            <polygon points="850,1045 898,970 945,1045" fill="#9a3412" stroke="#451a03" strokeWidth="3.5" />
          </g>

          {/* Heritage Conservation Scaffolding & Coastal Abrasion Protection Revetment (Phase 2) */}
          {preserveBlend > 0.1 && (
            <g opacity={preserveBlend}>
              {[270, 385, 695, 810].map((sx, idx) => (
                <line key={idx} x1={sx} y1="1035" x2={sx} y2="1710" stroke="#f59e0b" strokeWidth="5" />
              ))}
              {[1210, 1410, 1590].map((sy, idx) => (
                <g key={idx}>
                  <line x1="250" y1={sy} x2="405" y2={sy} stroke="#fbbf24" strokeWidth="4.5" />
                  <line x1="675" y1={sy} x2="830" y2={sy} stroke="#fbbf24" strokeWidth="4.5" />
                </g>
              ))}
              <rect x="330" y="750" width="420" height="44" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3" />
              <text x="540" y="778" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
                PEMUGARAN &amp; PROTEKSI ABRASI PANTAI
              </text>
            </g>
          )}
        </g>

        {/* Seismic Fault Wave & Impact Dust Puffs */}
        <SeismicFaultWave
          y={1705}
          frame={frame}
          active={quakeActive}
          dustExpand={sim.dustExpand}
          dustPositionsX={[155, 925]}
        />
      </svg>

      {/* Indonesian Heritage Conservation Team on Fortress Terrace */}
      <FortFigure
        x={155}
        scale={0.15}
        accessory="hard_hat"
        pose={quakeActive ? "shocked" : "point_forward"}
        face={quakeActive ? "shocked" : "confident"}
      />
      <FortFigure
        x={925}
        scale={0.15}
        accessory="hard_hat"
        pose={quakeActive ? "shocked" : "proud"}
        face={quakeActive ? "shocked" : "determined"}
        flipX
      />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="PELESTARIAN CAGAR BUDAYA"
          title="TAHAN ABRASI & GEMPA SUMATERA"
          chips={[
            { label: "ANCAMAN PESISIR", value: "Abrasi & Gempa Bumi", color: "#ef4444" },
            { label: "UPAYA NEGARA", value: "Pemugaran Pemerintah RI", color: "#facc15" },
            { label: "WARISAN", value: "Ikon Sejarah Bengkulu", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN COMPOSITION
// ----------------------------------------------------------------------------
export const BentengMarlboroughExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={15} sfx="stamp" durationInFrames={60} volume={0.48} />
      <SceneSfxCue from={1125} sfx="construction" durationInFrames={115} volume={0.46} />
      <SceneSfxCue from={1825} sfx="earthquake" durationInFrames={115} volume={0.58} />
      <SceneSfxCue from={1975} sfx="construction" durationInFrames={100} volume={0.42} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/marlborough_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="BENTENG SEJARAH NUSANTARA"
      badgeTitle="BENTENG MARLBOROUGH"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1HilltopFortOverview />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2TurtlePlanGeometry />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3CoralBrickWall18m />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4MoatAndDrawbridge />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5UndergroundEscapeTunnels />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6AbrasionQuakeAndPreservation />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
