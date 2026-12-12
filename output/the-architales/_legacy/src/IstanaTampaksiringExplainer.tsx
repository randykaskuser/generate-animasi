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
  Stickman,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
  computeSeismicSimulation,
  SeismicFaultWave,
  SceneSfxCue,
  VehicleSfxCue,
} from "./components/timeforge";
import type { KineticWord } from "./components/timeforge/KineticSubtitle";
import subtitlesData from "../content/istana-tampaksiring/subtitles.json";

export const VIDEO_FPS = subtitlesData.fps; // 30
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.durationFrames; // 2826 frames (93.71s)

// Exact narration pause midpoints locked from content/istana-tampaksiring/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 619; // 0..619: Sejarah 1957–1963 & Perbukitan Tirta Empul
const SCENE_2_START = 619;
const SCENE_2_DUR = 585; // 619..1204: Filosofi Tri Mandala & Asta Kosala Kosali
const SCENE_3_START = 1204;
const SCENE_3_DUR = 518; // 1204..1722: Batu Padas Vulkanik, Bata Merah Gosok & Kayu Jati Ukir
const SCENE_4_START = 1722;
const SCENE_4_DUR = 486; // 1722..2208: Terasering Lereng Anti-Longsor & Gempa Bumi Bali
const SCENE_5_START = 2208;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 2208..2826: Pelestarian Cagar Budaya & Panggung Diplomasi Dunia

// ----------------------------------------------------------------------------
// PROPORTIONAL HISTORICAL / ENGINEERING FIGURE (Stickman scale 0.13..0.165)
// ----------------------------------------------------------------------------
interface PalaceFigureProps {
  x: number;
  footY?: number;
  scale?: number;
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  accessory?: "hard_hat" | "headband" | "none";
  prop?: "flag" | "none";
  withPeci?: boolean;
  flipX?: boolean;
  zIndex?: number;
}

const PalaceFigure: React.FC<PalaceFigureProps> = ({
  x,
  footY = 1715,
  scale = 0.15,
  pose = "proud",
  face = "confident",
  accessory = "none",
  prop = "none",
  withPeci = false,
  flipX = false,
  zIndex = 40,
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
        zIndex,
      }}
    >
      <Stickman
        scale={scale}
        pose={pose}
        face={face}
        accessory={accessory}
        prop={prop}
        flipX={flipX}
      />
      {withPeci && (
        <svg
          width={w}
          height={h}
          viewBox="0 0 1000 1600"
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            overflow: "visible",
            pointerEvents: "none",
          }}
        >
          {/* Classic Indonesian Black Peci (President Soekarno signature) */}
          <path
            d="M 412 395 L 422 315 Q 500 300 578 315 L 588 395 Q 500 380 412 395 Z"
            fill="#0f172a"
            stroke="#facc15"
            strokeWidth="7"
          />
          <line x1="426" y1="365" x2="574" y2="365" stroke="#334155" strokeWidth="6" />
        </svg>
      )}
    </div>
  );
};

// ----------------------------------------------------------------------------
// REUSABLE REAL-LIFE BALINESE ARCHITECTURAL MODULES
// ----------------------------------------------------------------------------

/** Authentic Balinese Candi Bentar (Split Gate) in Volcanic Batu Padas & Bata Merah */
const BalineseCandiBentar: React.FC<{
  x: number;
  y: number;
  scale?: number;
}> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Left Split Tower */}
    <g>
      <polygon
        points="-120,0 -26,0 -26,-205 -48,-205 -48,-178 -62,-178 -62,-146 -78,-146 -78,-110 -94,-110 -94,-68 -110,-68 -110,-28 -120,-28"
        fill="#b45309"
        stroke="#451a03"
        strokeWidth="3.5"
      />
      {/* Carved Volcanic Batu Padas Horizontal Trim Bands */}
      <rect x="-112" y="-34" width="84" height="12" fill="#78716c" stroke="#292524" strokeWidth="2" />
      <rect x="-94" y="-76" width="66" height="10" fill="#78716c" stroke="#292524" strokeWidth="2" />
      <rect x="-78" y="-118" width="50" height="10" fill="#78716c" stroke="#292524" strokeWidth="2" />
      <rect x="-62" y="-154" width="34" height="8" fill="#a8a29e" stroke="#292524" strokeWidth="1.5" />
      {/* Inner smooth vertical split wall */}
      <line x1="-26" y1="0" x2="-26" y2="-205" stroke="#292524" strokeWidth="4" />
      {/* Top Finial */}
      <polygon points="-44,-205 -26,-205 -26,-230 -36,-220" fill="#78716c" stroke="#292524" strokeWidth="2" />
    </g>

    {/* Right Split Tower (Symmetrical Mirror) */}
    <g>
      <polygon
        points="120,0 26,0 26,-205 48,-205 48,-178 62,-178 62,-146 78,-146 78,-110 94,-110 94,-68 110,-68 110,-28 120,-28"
        fill="#b45309"
        stroke="#451a03"
        strokeWidth="3.5"
      />
      <rect x="28" y="-34" width="84" height="12" fill="#78716c" stroke="#292524" strokeWidth="2" />
      <rect x="28" y="-76" width="66" height="10" fill="#78716c" stroke="#292524" strokeWidth="2" />
      <rect x="28" y="-118" width="50" height="10" fill="#78716c" stroke="#292524" strokeWidth="2" />
      <rect x="28" y="-154" width="34" height="8" fill="#a8a29e" stroke="#292524" strokeWidth="1.5" />
      <line x1="26" y1="0" x2="26" y2="-205" stroke="#292524" strokeWidth="4" />
      <polygon points="44,-205 26,-205 26,-230 36,-220" fill="#78716c" stroke="#292524" strokeWidth="2" />
    </g>

    {/* Ceremonial Volcanic Stone Steps between Gates */}
    <rect x="-34" y="-6" width="68" height="10" fill="#a8a29e" stroke="#44403c" strokeWidth="2" />
    <rect x="-42" y="4" width="84" height="11" fill="#78716c" stroke="#44403c" strokeWidth="2" />
    <rect x="-50" y="15" width="100" height="12" fill="#57534e" stroke="#292524" strokeWidth="2" />
  </g>
);

/** Authentic Istana Tampaksiring Royal Pavilion (Wisma Merdeka / Wisma Yudhistira) */
const BalineseWismaPavilion: React.FC<{
  x: number;
  y: number;
  width?: number;
  scale?: number;
  label?: string;
  accentGold?: boolean;
}> = ({ x, y, width = 340, scale = 1, label, accentGold = true }) => {
  const half = width / 2;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* 1. Raised Batu Padas & Unplastered Red Brick Plinth (Batur) */}
      <rect
        x={-half - 16}
        y="-36"
        width={width + 32}
        height="36"
        rx="3"
        fill="#78716c"
        stroke="#292524"
        strokeWidth="3"
      />
      <rect
        x={-half - 6}
        y="-56"
        width={width + 12}
        height="22"
        fill="#b45309"
        stroke="#451a03"
        strokeWidth="2.5"
      />
      {/* Carved Relief Border */}
      <line
        x1={-half - 10}
        y1="-18"
        x2={half + 10}
        y2="-18"
        stroke="#d6d3d1"
        strokeWidth="2"
        strokeDasharray="10 6"
      />

      {/* 2. Open Shaded Veranda & Cream Stucco Inner Chamber */}
      <rect
        x={-half + 18}
        y="-146"
        width={width - 36}
        height="90"
        fill="#fef3c7"
        stroke="#78350f"
        strokeWidth="3"
      />
      {/* Tall Wooden Louvered Glass Doors & Windows (Jendela Kisi Kayu Jati) */}
      {[-half + 42, -32, 32, half - 76].map((wx, idx) => (
        <g key={`win-${idx}`} transform={`translate(${wx}, -134)`}>
          <rect x="0" y="0" width="38" height="68" rx="3" fill="#451a03" stroke="#92400e" strokeWidth="2.5" />
          <rect x="6" y="6" width="26" height="32" fill="#bae6fd" opacity="0.7" />
          <line x1="19" y1="6" x2="19" y2="62" stroke="#78350f" strokeWidth="2" />
          <line x1="6" y1="46" x2="32" y2="46" stroke="#b45309" strokeWidth="2" />
          <line x1="6" y1="54" x2="32" y2="54" stroke="#b45309" strokeWidth="2" />
        </g>
      ))}

      {/* 3. Carved Teakwood Pillars (Tiang Kayu Jati Ukir + Umpak Batu Padas) */}
      {[-half + 10, -half * 0.45, half * 0.45, half - 10].map((px, i) => (
        <g key={`pil-${i}`}>
          {/* Carved Stone Base (Umpak) */}
          <polygon
            points={`${px - 11},-56 ${px + 11},-56 ${px + 7},-70 ${px - 7},-70`}
            fill="#a8a29e"
            stroke="#292524"
            strokeWidth="2"
          />
          {/* Carved Teak Shaft */}
          <rect
            x={px - 6}
            y="-152"
            width="12"
            height="82"
            fill="#5c2d0c"
            stroke="#291305"
            strokeWidth="2.5"
          />
          {/* Decorative Gilded Balinese Capital Bracket */}
          <polygon
            points={`${px - 14},-152 ${px + 14},-152 ${px + 8},-140 ${px - 8},-140`}
            fill={accentGold ? "#d97706" : "#78350f"}
            stroke="#291305"
            strokeWidth="2"
          />
        </g>
      ))}

      {/* Horizontal Carved Teakwood Eave Fascia */}
      <rect
        x={-half - 24}
        y="-162"
        width={width + 48}
        height="14"
        rx="2"
        fill="#78350f"
        stroke="#291305"
        strokeWidth="2.5"
      />

      {/* 4. Iconic Tiered Balinese Hipped Terracotta Roof (Atap Limasan Bertingkat) */}
      {/* Lower Sweeping Eave Tier */}
      <polygon
        points={`${-half - 34},-162 ${half + 34},-162 ${half - 28},-218 ${-half + 28},-218`}
        fill="#c2410c"
        stroke="#431407"
        strokeWidth="3.5"
      />
      {/* Roof Clay Tile Ribbing */}
      {Array.from({ length: 11 }).map((_, ri) => {
        const rxBottom = -half - 20 + (ri * (width + 40)) / 10;
        const rxTop = -half + 34 + (ri * (width - 68)) / 10;
        return (
          <line
            key={`rib-${ri}`}
            x1={rxBottom}
            y1="-162"
            x2={rxTop}
            y2="-218"
            stroke="#7c2d12"
            strokeWidth="2"
            opacity="0.7"
          />
        );
      })}

      {/* Upper Clerestory Ventilation Gap (Sirkulasi Udara Tropis Bali) */}
      <rect
        x={-half + 34}
        y="-232"
        width={width - 68}
        height="15"
        fill="#451a03"
        stroke="#291305"
        strokeWidth="2"
      />
      {/* Upper Steep Crown Roof */}
      <polygon
        points={`${-half + 16},-230 ${half - 16},-230 ${half * 0.34},-290 ${-half * 0.34},-290`}
        fill="#9a3412"
        stroke="#431407"
        strokeWidth="3.5"
      />
      {/* Balinese Crown Ridge Finials (Murda & Ikut Celedu) */}
      <rect
        x={-half * 0.36}
        y="-296"
        width={width * 0.36}
        height="8"
        rx="3"
        fill="#f59e0b"
        stroke="#451a03"
        strokeWidth="2"
      />
      <polygon points={`${-half * 0.34},-296 ${-half * 0.42},-312 ${-half * 0.28},-296`} fill="#facc15" stroke="#451a03" strokeWidth="1.5" />
      <polygon points={`${half * 0.34},-296 ${half * 0.42},-312 ${half * 0.28},-296`} fill="#facc15" stroke="#451a03" strokeWidth="1.5" />
      <polygon points="0,-318 -8,-296 8,-296" fill="#facc15" stroke="#451a03" strokeWidth="2" />

      {/* Optional Architectural Nameplate */}
      {label && (() => {
        const badgeW = Math.max(224, label.length * 10.5 + 36);
        return (
          <g transform="translate(0, -338)">
            <rect x={-badgeW / 2} y="-18" width={badgeW} height="34" rx="8" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="2.2" />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fontFamily="Plus Jakarta Sans"
              fontSize="13"
              fontWeight="900"
              fill="#facc15"
              letterSpacing="0.8"
            >
              {label}
            </text>
          </g>
        );
      })()}
    </g>
  );
};

/** Balinese Ceremonial Umbrella (Tedung Bali) */
const BalineseTedung: React.FC<{ x: number; y: number; color?: string; scale?: number }> = ({
  x,
  y,
  color = "#facc15",
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <line x1="0" y1="0" x2="0" y2="-135" stroke="#78350f" strokeWidth="5" />
    {/* Lower Tier Canopy */}
    <path d="M -42 -96 Q 0 -122 42 -96 Z" fill={color} stroke="#451a03" strokeWidth="2.5" />
    {/* Gold Fringe */}
    <line x1="-42" y1="-94" x2="42" y2="-94" stroke="#ffffff" strokeWidth="3" strokeDasharray="4 3" />
    {/* Upper Tier Canopy */}
    <path d="M -28 -118 Q 0 -140 28 -118 Z" fill={color} stroke="#451a03" strokeWidth="2.5" />
    <circle cx="0" cy="-140" r="6" fill="#f59e0b" stroke="#451a03" strokeWidth="2" />
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: SEJARAH 1957–1963 & PERBUKITAN TIRTA EMPUL (0..619)
// ----------------------------------------------------------------------------
const Scene1SejarahTirtaEmpul: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const mistDrift = (frame * 0.6) % 240;
  const flagWave = Math.sin(frame * 0.22) * 8;
  const waterStreamPhase = (frame * 6) % 24;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          {/* Balinese Highland Morning Sky */}
          <linearGradient id="baliMorningSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0c4a6e" />
            <stop offset="45%" stopColor="#0284c7" />
            <stop offset="80%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          {/* Sacred Tirta Empul Turquoise Spring Water */}
          <linearGradient id="tirtaWaterGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#0891b2" />
            <stop offset="100%" stopColor="#164e63" />
          </linearGradient>

          {/* Lush Gianyar Highland Hills */}
          <linearGradient id="gianyarHillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#15803d" />
            <stop offset="65%" stopColor="#166534" />
            <stop offset="100%" stopColor="#14532d" />
          </linearGradient>
        </defs>

        {/* 1. Highland Sky & Distant Gunung Agung Silhouette */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1350" fill="url(#baliMorningSky)" />

        {/* Distant Sacred Volcano Gunung Agung */}
        <polygon
          points="160,820 540,420 940,820"
          fill="#1e3a5f"
          opacity="0.45"
        />
        <polygon
          points="-40,840 240,560 520,840"
          fill="#1e40af"
          opacity="0.28"
        />
        {/* Soft Tropical Mountain Mist */}
        <ellipse cx={260 + mistDrift * 0.4} cy="620" rx="280" ry="42" fill="#ffffff" opacity="0.32" />
        <ellipse cx={820 - mistDrift * 0.35} cy="560" rx="260" ry="38" fill="#ffffff" opacity="0.28" />

        {/* 2. Twin Lush Gianyar Hills Supporting Istana Tampaksiring (Seamless Continuous Contour) */}
        <path
          d="M -40 1280 L -40 880 Q 160 800 390 830 Q 470 860 540 990 Q 610 860 700 830 Q 920 800 1120 880 L 1120 1280 Z"
          fill="url(#gianyarHillGrad)"
          stroke="#14532d"
          strokeWidth="3"
        />

        {/* Jembatan Persahabatan (Friendship Bridge connecting the two hills across the ravine) */}
        <g id="jembatanPersahabatan">
          {/* Stone Arch Span */}
          <path
            d="M 415 848 L 665 848 L 665 882 Q 540 838 415 882 Z"
            fill="#d6d3d1"
            stroke="#44403c"
            strokeWidth="3"
          />
          {/* Bridge Handrail */}
          <rect x="415" y="832" width="250" height="16" fill="#b45309" stroke="#451a03" strokeWidth="2" />
          {[435, 470, 505, 540, 575, 610, 645].map((bx, i) => (
            <line key={`br-${i}`} x1={bx} y1="832" x2={bx} y2="848" stroke="#fef3c7" strokeWidth="2.5" />
          ))}
        </g>

        {/* Istana Tampaksiring Main Pavilions on the Twin Hill Crests */}
        <BalineseWismaPavilion x={245} y={850} width={310} scale={0.78} label="WISMA MERDEKA" />
        <BalineseWismaPavilion x={835} y={850} width={310} scale={0.78} label="WISMA YUDHISTIRA" />

        {/* Indonesian Flagpole on Central Courtyard (Merah Putih Waving) */}
        <g transform="translate(540, 832)">
          <line x1="0" y1="0" x2="0" y2="-165" stroke="#e2e8f0" strokeWidth="5" />
          <circle cx="0" cy="-168" r="7" fill="#facc15" />
          <path
            d={`M 3 -162 Q 40 ${-168 + flagWave} 82 ${-160 - flagWave * 0.5} L 82 ${-134 - flagWave * 0.5} Q 40 ${-142 + flagWave} 3 -136 Z`}
            fill="#dc2626"
          />
          <path
            d={`M 3 -136 Q 40 ${-142 + flagWave} 82 ${-134 - flagWave * 0.5} L 82 ${-110 - flagWave * 0.5} Q 40 ${-118 + flagWave} 3 -112 Z`}
            fill="#ffffff"
          />
        </g>

        {/* Tropical Frangipani & Palm Foliage Clusters framing hillside */}
        {[70, 395, 685, 1010].map((tx, idx) => (
          <g key={`tree-${idx}`} transform={`translate(${tx}, ${885 + (idx % 2) * 35})`}>
            <rect x="-7" y="0" width="14" height="62" fill="#78350f" />
            <circle cx="0" cy="-12" r="38" fill="#16a34a" stroke="#14532d" strokeWidth="2.5" />
            <circle cx="-24" cy="4" r="26" fill="#22c55e" />
            <circle cx="24" cy="4" r="26" fill="#15803d" />
          </g>
        ))}

        {/* 3. SACRED SPRING VALLEY: PURA TIRTA EMPUL (Y = 1220..1700) */}
        {/* Volcanic Stone Temple Compound Wall Separating Hill & Sacred Spring */}
        <rect x="0" y="1225" width={VIDEO_WIDTH} height="70" fill="#78716c" stroke="#292524" strokeWidth="3.5" />
        {/* Brick Trim along Tirta Empul Pool Wall */}
        <rect x="0" y="1225" width={VIDEO_WIDTH} height="16" fill="#b45309" stroke="#451a03" strokeWidth="2" />

        {/* Candi Bentar Entrance Gate on Left & Balinese Tedung Umbrellas */}
        <BalineseCandiBentar x={165} y={1285} scale={0.7} />
        <BalineseTedung x={925} y={1285} color="#facc15" scale={0.85} />
        <BalineseTedung x={985} y={1285} color="#ffffff" scale={0.75} />

        {/* Sacred Spring Pool (Kolam Petirtaan Tirta Empul) */}
        <rect x="0" y="1295" width={VIDEO_WIDTH} height="405" fill="url(#tirtaWaterGrad)" />

        {/* 7 Carved Volcanic Stone Water Spouts (Pancoran Suci Tirta Empul) */}
        {[240, 340, 440, 540, 640, 740, 840].map((sx, idx) => (
          <g key={`spout-${idx}`} transform={`translate(${sx}, 1272)`}>
            {/* Carved Stone Spout Niche */}
            <rect x="-18" y="-20" width="36" height="44" rx="4" fill="#57534e" stroke="#292524" strokeWidth="2.5" />
            <circle cx="0" cy="12" r="9" fill="#292524" />
            {/* Animated Pouring Spring Water Jet */}
            <path
              d="M -5 14 Q 0 60 0 112"
              fill="none"
              stroke="#e0f2fe"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M -2 14 Q 0 60 0 112"
              fill="none"
              stroke="#ffffff"
              strokeWidth="3"
              strokeDasharray="10 14"
              strokeDashoffset={-waterStreamPhase}
            />
            {/* Splash Foam & Ripples in Pool */}
            <ellipse
              cx="0"
              cy="118"
              rx={18 + ((frame + idx * 7) % 18)}
              ry={6 + ((frame + idx * 7) % 6)}
              fill="none"
              stroke="#e0f2fe"
              strokeWidth="2.5"
              opacity={0.75 - ((frame + idx * 7) % 18) / 24}
            />
          </g>
        ))}

        {/* Sacred Pool Label Badge (Cleanly below subtitle zone @ Y = 1435) */}
        <g transform="translate(540, 1445)">
          <rect x="-215" y="-22" width="430" height="44" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#38bdf8" letterSpacing="1">
            MATA AIR SUCI PURA TIRTA EMPUL (GIANYAR)
          </text>
        </g>

        {/* 4. Foreground Balinese Volcanic Stone Observation Terrace (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#292524" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="24" fill="#a8a29e" stroke="#1c1917" strokeWidth="3" />
        {/* Carved Stone Balustrade Pattern */}
        {Array.from({ length: 12 }).map((_, i) => (
          <rect
            key={`bal-${i}`}
            x={i * 92 + 12}
            y="1726"
            width="68"
            height="18"
            rx="3"
            fill="#44403c"
            stroke="#57534e"
            strokeWidth="2"
          />
        ))}

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="ISTANA MERDEKA PERTAMA • BALI"
          title="ISTANA TAMPAKSIRING (1957–1963)"
          chips={[
            { label: "Pemrakarsa & Arsitek", value: "Soekarno & R.M. Soedarsono", color: "#facc15" },
            { label: "Lokasi Sakral", value: "Bukit Tirta Empul, Gianyar", color: "#38bdf8" },
            { label: "Status Sejarah", value: "Istana Pertama Pasca-1945", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* President Soekarno (with Black Peci), Architect R.M. Soedarsono & Site Team */}
      <PalaceFigure x={210} footY={1712} scale={0.16} pose="point_forward" face="confident" withPeci />
      <PalaceFigure x={355} footY={1712} scale={0.155} pose="proud" face="determined" accessory="none" />
      <PalaceFigure x={495} footY={1712} scale={0.145} pose="proud" face="confident" accessory="hard_hat" />
      <PalaceFigure x={650} footY={1712} scale={0.145} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <PalaceFigure x={785} footY={1712} scale={0.15} pose="lunge_action" face="determined" accessory="headband" flipX />
      <PalaceFigure x={915} footY={1712} scale={0.155} pose="proud" face="confident" accessory="headband" flipX />
      {/* Background surveyors standing on solid volcanic stone wall beside Candi Bentar & Tedung */}
      <PalaceFigure x={58} footY={1292} scale={0.125} pose="proud" face="confident" accessory="hard_hat" zIndex={30} />
      <PalaceFigure x={865} footY={1292} scale={0.125} pose="point_forward" face="confident" accessory="hard_hat" flipX zIndex={30} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: FILOSOFI TRI MANDALA & ASTA KOSALA KOSALI (619..1204)
// ----------------------------------------------------------------------------
const Scene2TriMandala: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Animated golden architectural alignment line revealing the 3 sacred zones
  const axisProgress = interpolate(frame, [20, 140], [0, 1], { extrapolateRight: "clamp" });
  const penjorSway = Math.sin(frame * 0.08) * 5;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="mandalaSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e3a5f" />
            <stop offset="100%" stopColor="#0c4a6e" />
          </linearGradient>

          <linearGradient id="terraceLawn" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#15803d" />
            <stop offset="100%" stopColor="#166534" />
          </linearGradient>
        </defs>

        {/* 1. Architectural Blueprint Night-Dawn Sky */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#mandalaSky)" />

        {/* Subtle Sacred Cosmological Grid (Asta Kosala Kosali Proportion Grid) */}
        {Array.from({ length: 12 }).map((_, gx) => (
          <line
            key={`gx-${gx}`}
            x1={gx * 98}
            y1="400"
            x2={gx * 98}
            y2="1700"
            stroke="#38bdf8"
            strokeWidth="1"
            opacity="0.14"
          />
        ))}
        {Array.from({ length: 13 }).map((_, gy) => (
          <line
            key={`gy-${gy}`}
            x1="0"
            y1={420 + gy * 100}
            x2={VIDEO_WIDTH}
            y2={420 + gy * 100}
            stroke="#38bdf8"
            strokeWidth="1"
            opacity="0.14"
          />
        ))}

        {/* Kaja Axis Arrow (Gunung Agung Sacred Direction @ Top-Right) */}
        <g transform="translate(875, 455)">
          <circle cx="0" cy="0" r="46" fill="rgba(15, 23, 42, 0.85)" stroke="#facc15" strokeWidth="3" />
          <polygon points="0,-32 -10,-6 10,-6" fill="#facc15" />
          <polygon points="0,32 -8,8 8,8" fill="#64748b" />
          <text x="0" y="-54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#facc15">
            ARAH KAJA (GUNUNG)
          </text>
        </g>

        {/* 2. THREE ASCENDING TERRACED HILLSIDE ZONES (TRI MANDALA) */}
        {/* LEVEL 3 (TOP): UTAMA MANDALA — Sacred Summit (Wisma Merdeka & Yudhistira) */}
        <g id="utamaMandala">
          {/* Top Terraced Hilltop Platform */}
          <path
            d="M 260 855 L 1080 855 L 1080 990 L 220 990 Z"
            fill="url(#terraceLawn)"
            stroke="#14532d"
            strokeWidth="3.5"
          />
          {/* Volcanic Stone Retaining Wall */}
          <rect x="240" y="855" width="840" height="44" fill="#78716c" stroke="#292524" strokeWidth="3" />
          <rect x="240" y="855" width="840" height="12" fill="#b45309" />

          {/* Wisma Merdeka & Wisma Yudhistira on Utama Mandala */}
          <BalineseWismaPavilion x={495} y={855} width={295} scale={0.76} />
          <BalineseWismaPavilion x={865} y={855} width={270} scale={0.72} />

          {/* Connecting Bridge */}
          <path d="M 615 842 L 758 842 L 758 862 Q 686 838 615 862 Z" fill="#d6d3d1" stroke="#44403c" strokeWidth="2.5" />

          {/* Zone Badge: UTAMA MANDALA (Y = 500, clear of TopInfoCard & subtitle) */}
          <g transform="translate(210, 505)">
            <rect x="-155" y="-32" width="310" height="68" rx="12" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="3" />
            <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
              3. UTAMA MANDALA (PUNCAK)
            </text>
            <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#e2e8f0">
              Wisma Merdeka &amp; Wisma Yudhistira
            </text>
          </g>
        </g>

        {/* LEVEL 2 (MIDDLE): MADYA MANDALA — Reception Court, Candi Bentar & Wantilan */}
        <g id="madyaMandala">
          <path
            d="M 100 1265 L 1080 1265 L 1080 1420 L 60 1420 Z"
            fill="#166534"
            stroke="#14532d"
            strokeWidth="3.5"
          />
          <rect x="100" y="1265" width="980" height="46" fill="#78716c" stroke="#292524" strokeWidth="3" />
          <rect x="100" y="1265" width="980" height="12" fill="#b45309" />

          {/* Grand Balinese Candi Bentar Gate */}
          <BalineseCandiBentar x={335} y={1265} scale={0.95} />

          {/* Traditional Balinese Bale Wantilan (Meeting Hall) on Right */}
          <BalineseWismaPavilion x={780} y={1265} width={280} scale={0.72} accentGold={false} />

          {/* Ceremonial Stone Stairway ascending from Madya to Utama Mandala */}
          <polygon points="480,1265 565,1265 620,895 545,895" fill="#a8a29e" stroke="#44403c" strokeWidth="3" />
          {[940, 990, 1040, 1090, 1140, 1190, 1235].map((sy, idx) => (
            <line key={`stp-${idx}`} x1={542 - idx * 9} y1={sy} x2={615 - idx * 8} y2={sy} stroke="#44403c" strokeWidth="2.5" />
          ))}

          {/* Swaying Balinese Penjor Bamboo Decorations */}
          <g transform={`translate(175, 1265) rotate(${penjorSway * 0.4})`}>
            <path d="M 0 0 Q -25 -150 38 -250 Q 65 -265 82 -232" fill="none" stroke="#eab308" strokeWidth="7" strokeLinecap="round" />
            <circle cx="82" cy="-230" r="10" fill="#fef08a" />
          </g>

          {/* Zone Badge: MADYA MANDALA (Positioned cleanly at Y = 965, ABOVE subtitle 1090..1185) */}
          <g transform="translate(230, 965)">
            <rect x="-175" y="-32" width="350" height="68" rx="12" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="3" />
            <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
              2. MADYA MANDALA (TENGAH)
            </text>
            <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#e2e8f0">
              Candi Bentar, Wantilan &amp; Tangga Bukit
            </text>
          </g>
        </g>

        {/* LEVEL 1 (BASE): NISTA MANDALA — Outer Entrance Plaza & Gardens */}
        <g id="nistaMandala">
          <rect x="0" y="1690" width={VIDEO_WIDTH} height="230" fill="#1c1917" />
          <rect x="0" y="1685" width={VIDEO_WIDTH} height="26" fill="#a8a29e" stroke="#292524" strokeWidth="3" />
          {/* Lush Tropical Garden Shrubs along Base Wall */}
          {[95, 270, 560, 820, 985].map((gx, i) => (
            <ellipse key={`sh-${i}`} cx={gx} cy="1685" rx="58" ry="26" fill="#15803d" stroke="#14532d" strokeWidth="2.5" />
          ))}

          {/* Zone Badge: NISTA MANDALA (Positioned cleanly at Y = 1385, BELOW subtitle) */}
          <g transform="translate(540, 1385)">
            <rect x="-240" y="-30" width="480" height="64" rx="12" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="3" />
            <text x="0" y="-5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
              1. NISTA MANDALA (ZONA LUAR &amp; PENYAMBUTAN)
            </text>
            <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#e2e8f0">
              Taman Terbuka, Gerbang Utama &amp; Kontur Kaki Bukit
            </text>
          </g>
        </g>

        {/* Animated Sacred Golden Axis Line (Asta Kosala Kosali Hierarchy Flow) */}
        <path
          d={`M 160 1660 L ${160 + 700 * axisProgress} ${1660 - 1100 * axisProgress}`}
          fill="none"
          stroke="#facc15"
          strokeWidth="5"
          strokeDasharray="16 10"
          opacity="0.7"
        />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="ARSITEKTUR & TATA RUANG BALI"
          title="TRI MANDALA & ASTA KOSALA KOSALI"
          chips={[
            { label: "Konsep Zona", value: "Nista • Madya • Utama", color: "#4ade80" },
            { label: "Proporsi Sakral", value: "Asta Kosala Kosali Bali", color: "#facc15" },
            { label: "Harmoni Kontur", value: "Berjenjang Ikuti Bukit", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Architects & Cultural Advisors on the 3 Terraced Levels */}
      {/* Base Nista Mandala */}
      <PalaceFigure x={190} footY={1705} scale={0.155} pose="point_forward" face="confident" accessory="none" />
      <PalaceFigure x={335} footY={1705} scale={0.15} pose="proud" face="determined" accessory="hard_hat" />
      <PalaceFigure x={720} footY={1705} scale={0.15} pose="proud" face="confident" accessory="headband" flipX />
      <PalaceFigure x={880} footY={1705} scale={0.155} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      {/* Midground Madya Mandala (cleanly flanking Candi Bentar & Wantilan, away from center subtitle) */}
      <PalaceFigure x={205} footY={1285} scale={0.135} pose="proud" face="confident" accessory="headband" zIndex={30} />
      <PalaceFigure x={955} footY={1285} scale={0.135} pose="point_forward" face="confident" accessory="hard_hat" flipX zIndex={30} />
      {/* Upper Utama Mandala */}
      <PalaceFigure x={685} footY={868} scale={0.125} pose="proud" face="confident" withPeci zIndex={25} />
      <PalaceFigure x={360} footY={868} scale={0.125} pose="point_forward" face="determined" accessory="none" zIndex={25} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: MATERIAL LOKAL: BATU PADAS, BATA MERAH GOSOK & KAYU JATI (1204..1722)
// ----------------------------------------------------------------------------
const Scene3MaterialLokal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Active timber pulley crane lowering/lifting a carved teakwood roof beam
  const beamLiftY = interpolate(Math.sin(frame * 0.055), [-1, 1], [670, 775]);
  // Chisel stone spark/dust cycle on left batu padas carvers
  const dustPulse = (frame * 5) % 45;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="workshopSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="50%" stopColor="#334155" />
            <stop offset="100%" stopColor="#7c2d12" />
          </linearGradient>

          {/* Rubbed Terracotta Brick Pattern (Bata Merah Gosok Tanpa Plester) */}
          <pattern id="bataGosokPattern" width="60" height="28" patternUnits="userSpaceOnUse">
            <rect width="60" height="28" fill="#b45309" />
            <rect x="1" y="1" width="58" height="12" fill="#c2410c" stroke="#7c2d12" strokeWidth="1.5" />
            <rect x="-29" y="15" width="58" height="12" fill="#ea580c" stroke="#7c2d12" strokeWidth="1.5" />
            <rect x="31" y="15" width="58" height="12" fill="#c2410c" stroke="#7c2d12" strokeWidth="1.5" />
          </pattern>

          {/* Volcanic Batu Padas Carved Relief Pattern */}
          <pattern id="batuPadasPattern" width="70" height="44" patternUnits="userSpaceOnUse">
            <rect width="70" height="44" fill="#78716c" />
            <rect x="2" y="2" width="66" height="40" fill="#8c857e" stroke="#44403c" strokeWidth="2" />
            <path d="M 10 22 Q 22 10 35 22 T 60 22" fill="none" stroke="#57534e" strokeWidth="2.5" />
          </pattern>
        </defs>

        {/* 1. Warm Sunset Construction Sky */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#workshopSky)" />

        {/* Distant Balinese Tropical Forest Silhouette */}
        <path
          d="M 0 1320 Q 140 1200 280 1270 Q 440 1160 620 1250 Q 820 1180 1080 1270 L 1080 1720 L 0 1720 Z"
          fill="#14532d"
          opacity="0.55"
        />

        {/* 2. ACTIVE CONSTRUCTION CUTAWAY OF WISMA MERDEKA FACADE (X = 75..985, Y = 580..1700) */}
        {/* LEFT SECTION: BATU PADAS VULKANIK BALI (Carved Plinth & Candi Bentar Wall) */}
        <g id="batuPadasSection">
          <rect x="75" y="960" width="270" height="740" fill="url(#batuPadasPattern)" stroke="#292524" strokeWidth="4.5" />
          {/* Carved Balinese Lotus & Kala Stone Pediment */}
          <polygon points="60,960 360,960 335,905 85,905" fill="#a8a29e" stroke="#292524" strokeWidth="3.5" />
          <circle cx="210" cy="932" r="18" fill="#57534e" stroke="#d6d3d1" strokeWidth="2.5" />
          {/* Flying Stone Carving Dust */}
          {[0, 1, 2, 3, 4].map((d) => (
            <circle
              key={`sdust-${d}`}
              cx={150 + d * 24}
              cy={1380 - ((dustPulse + d * 12) % 45)}
              r={4 + (d % 2) * 2}
              fill="#e7e5e4"
              opacity={0.75 - ((dustPulse + d * 12) % 45) / 60}
            />
          ))}
        </g>

        {/* CENTER SECTION: BATA MERAH GOSOK TANPA PLESTER (Tight Interlocking Terracotta) */}
        <g id="bataMerahSection">
          <rect x="345" y="1020" width="320" height="680" fill="url(#bataGosokPattern)" stroke="#451a03" strokeWidth="4.5" />
          {/* Stepped Balinese Brick Molding Cap */}
          <rect x="335" y="990" width="340" height="32" fill="#9a3412" stroke="#431407" strokeWidth="3" />
          {/* Recessed Carved Niche Window */}
          <rect x="435" y="1220" width="140" height="190" rx="6" fill="#291305" stroke="#f59e0b" strokeWidth="4" />
          <line x1="505" y1="1220" x2="505" y2="1410" stroke="#b45309" strokeWidth="4" />
          <line x1="435" y1="1315" x2="575" y2="1315" stroke="#b45309" strokeWidth="4" />
        </g>

        {/* RIGHT SECTION: STRUKTUR KAYU JATI UKIR (Carved Teak Columns & Roof Joinery) */}
        <g id="kayuJatiSection">
          {/* Raised Stone Podium Base */}
          <rect x="665" y="1480" width="335" height="220" fill="#78716c" stroke="#292524" strokeWidth="4" />
          {/* Tall Carved Teakwood Saka Pillars with Umpak Stone Bases */}
          {[715, 835, 955].map((kx, idx) => (
            <g key={`jati-${idx}`}>
              {/* Umpak Volcanic Base */}
              <polygon
                points={`${kx - 26},1480 ${kx + 26},1480 ${kx + 18},1442 ${kx - 18},1442`}
                fill="#a8a29e"
                stroke="#292524"
                strokeWidth="3"
              />
              {/* Carved Teakwood Column */}
              <rect x={kx - 16} y="920" width="32" height="522" fill="#5c2d0c" stroke="#291305" strokeWidth="3.5" />
              {/* Gold Carved Balinese Motif Rings */}
              <rect x={kx - 20} y="965" width="40" height="18" rx="3" fill="#d97706" stroke="#451a03" strokeWidth="2" />
              <rect x={kx - 20} y="1395" width="40" height="18" rx="3" fill="#d97706" stroke="#451a03" strokeWidth="2" />
              {/* Carved Bracket (Tumpang Sari) */}
              <polygon
                points={`${kx - 36},920 ${kx + 36},920 ${kx + 22},955 ${kx - 22},955`}
                fill="#78350f"
                stroke="#f59e0b"
                strokeWidth="2.5"
              />
            </g>
          ))}
          {/* Teakwood Roof Ring Beam */}
          <rect x="650" y="895" width="365" height="28" rx="3" fill="#78350f" stroke="#291305" strokeWidth="3.5" />
          {/* Partial Terracotta Roof Framing Being Assembled */}
          <polygon points="640,895 1020,895 940,775 720,775" fill="#9a3412" stroke="#431407" strokeWidth="4" opacity="0.88" />
        </g>

        {/* 3. GROUND-ANCHORED TIMBER PULLEY HOIST CRANE LIFTING CARVED TEAK BEAM */}
        <g id="timberHoistCrane">
          {/* Sturdy Wooden Mast firmly grounded on Y = 1700 */}
          <rect x="615" y="545" width="22" height="1155" fill="#451a03" stroke="#1c1917" strokeWidth="3" />
          {/* Diagonal Support Brace firmly anchored */}
          <line x1="626" y1="620" x2="885" y2="575" stroke="#78350f" strokeWidth="14" strokeLinecap="round" />
          <line x1="626" y1="710" x2="735" y2="600" stroke="#92400e" strokeWidth="10" />
          {/* Pulley Wheel & Rope */}
          <circle cx="850" cy="582" r="16" fill="#facc15" stroke="#451a03" strokeWidth="3" />
          <line x1="850" y1="598" x2="850" y2={beamLiftY} stroke="#e2e8f0" strokeWidth="4" />
          {/* Suspended Carved Teakwood Beam */}
          <g transform={`translate(760, ${beamLiftY})`}>
            <rect x="0" y="0" width="180" height="32" rx="4" fill="#5c2d0c" stroke="#facc15" strokeWidth="3" />
            <line x1="16" y1="16" x2="164" y2="16" stroke="#d97706" strokeWidth="3" strokeDasharray="12 6" />
          </g>
        </g>

        {/* 4. ARCHITECTURAL MATERIAL CALLOUT LABELS (Cleanly at Y = 465..520 & Y = 1320, ZERO subtitle collision) */}
        <g transform="translate(210, 470)">
          <rect x="-150" y="-30" width="300" height="62" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#a8a29e" strokeWidth="2.5" />
          <text x="0" y="-5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#e7e5e4">
            1. BATU PADAS VULKANIK
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#94a3b8">
            Ukir Paras Bali • Pondasi &amp; Gapura
          </text>
        </g>

        <g transform="translate(455, 835)">
          <rect x="-150" y="-30" width="300" height="62" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#fb923c" strokeWidth="2.5" />
          <text x="0" y="-5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#fb923c">
            2. BATA MERAH GOSOK
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#fed7aa">
            Tanpa Plester • Sambungan Presisi
          </text>
        </g>

        <g transform="translate(860, 470)">
          <rect x="-155" y="-30" width="310" height="62" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="-5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            3. KAYU JATI UKIR HALUS
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#fef08a">
            Saka &amp; Rangka Wisma Merdeka
          </text>
        </g>

        {/* 5. Construction Ground Base (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#1c1917" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#78716c" stroke="#0f172a" strokeWidth="2.5" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="MATERIAL LOKAL & KRIYA NUSANTARA"
          title="BATU PADAS, BATA GOSOK & KAYU JATI"
          chips={[
            { label: "Dinding & Gapura", value: "Batu Padas Vulkanik Bali", color: "#e7e5e4" },
            { label: "Teknik Pasang Bata", value: "Bata Gosok Tanpa Plester", color: "#fb923c" },
            { label: "Struktur Utama", value: "Kayu Jati Ukir Wisma", color: "#facc15" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Active Team of 9 Balinese Artisans, Masons & Carpenters (Proportional scale 0.135..0.16) */}
      <PalaceFigure x={125} footY={1712} scale={0.155} pose="lunge_action" face="determined" accessory="headband" />
      <PalaceFigure x={245} footY={1712} scale={0.15} pose="point_forward" face="confident" accessory="hard_hat" />
      <PalaceFigure x={385} footY={1712} scale={0.15} pose="lunge_action" face="determined" accessory="hard_hat" />
      <PalaceFigure x={515} footY={1712} scale={0.155} pose="proud" face="confident" accessory="headband" />
      <PalaceFigure x={655} footY={1712} scale={0.15} pose="point_forward" face="determined" accessory="hard_hat" flipX />
      <PalaceFigure x={790} footY={1712} scale={0.155} pose="lunge_action" face="determined" accessory="hard_hat" flipX />
      <PalaceFigure x={930} footY={1712} scale={0.155} pose="proud" face="confident" accessory="headband" flipX />
      {/* Masons working on elevated podium ledge */}
      <PalaceFigure x={765} footY={1492} scale={0.13} pose="lunge_action" face="determined" accessory="hard_hat" zIndex={30} />
      <PalaceFigure x={900} footY={1492} scale={0.13} pose="point_forward" face="confident" accessory="headband" flipX zIndex={30} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: TERASERING LERENG ANTI-LONGSOR & GEMPA BUMI BALI (1722..2208)
// ----------------------------------------------------------------------------
const Scene4TeraseringGempa: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // REAL SEISMIC PHYSICS SIMULATION (Taj Mahal pattern via computeSeismicSimulation)
  // Triggers Bali volcanic tremor at local frame 60..340
  const seismic = computeSeismicSimulation(frame, 60, 340, 0, 10);
  // Elastic teakwood pavilion absorbs tremor with small damped harmonic sway (NO collapse!)
  const elasticSwayDeg = seismic.active
    ? Math.sin((frame - 60) * 0.42) * 2.2 * (1 - seismic.progress * 0.55)
    : 0;
  // Unreinforced wild slope loose rocks sliding down on far-left edge (demonstrating why terracing matters)
  const slideOffset = seismic.active ? seismic.progress * 115 : 0;
  // Sub-surface drainage rainwater flow animation
  const drainFlow = (frame * 5) % 40;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="seismicSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          <linearGradient id="volcanicHillEarth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="45%" stopColor="#292524" />
            <stop offset="100%" stopColor="#0c0a09" />
          </linearGradient>
        </defs>

        {/* 1. Dramatic Engineering Sky */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#seismicSky)" />

        {/* Scene Group Receiving Authentic Ground Tremor */}
        <g transform={`translate(${seismic.quakeX}, ${seismic.quakeY})`}>
          {/* 2. Steep Gianyar Volcanic Hillside Cross-Section (Y = 820..1700) */}
          <path
            d="M 0 1320 Q 115 1190 215 1090 L 345 1090 L 345 960 L 495 960 L 495 835 L 1080 835 L 1080 1700 L 0 1700 Z"
            fill="url(#volcanicHillEarth)"
            stroke="#57534e"
            strokeWidth="4"
          />

          {/* Geological Subsurface Layers (Tanah Vulkanik & Batuan Dasar Andesit) */}
          <path
            d="M 0 1440 Q 320 1390 640 1430 T 1080 1410"
            fill="none"
            stroke="#78716c"
            strokeWidth="3"
            strokeDasharray="12 8"
            opacity="0.55"
          />
          <path
            d="M 0 1560 Q 360 1525 720 1575 T 1080 1545"
            fill="none"
            stroke="#ef4444"
            strokeWidth="3"
            strokeDasharray="10 6"
            opacity="0.45"
          />

          {/* 3. MULTI-TIERED VOLCANIC STONE RETAINING TERRACES (TERASERING BATU PADAS) */}
          {/* Tier 1 Retaining Wall (Upper) */}
          <g id="terraceWall1">
            <polygon points="480,835 545,835 545,980 462,980" fill="#a8a29e" stroke="#292524" strokeWidth="3.5" />
            {/* Deep Bedrock Anchor Bolts */}
            <line x1="545" y1="880" x2="645" y2="905" stroke="#facc15" strokeWidth="4" strokeDasharray="8 4" />
            <line x1="545" y1="935" x2="645" y2="960" stroke="#facc15" strokeWidth="4" strokeDasharray="8 4" />
          </g>

          {/* Tier 2 Retaining Wall (Middle) */}
          <g id="terraceWall2">
            <polygon points="330,960 398,960 398,1115 312,1115" fill="#a8a29e" stroke="#292524" strokeWidth="3.5" />
            <line x1="398" y1="1015" x2="505" y2="1040" stroke="#facc15" strokeWidth="4" strokeDasharray="8 4" />
            <line x1="398" y1="1070" x2="505" y2="1095" stroke="#facc15" strokeWidth="4" strokeDasharray="8 4" />
          </g>

          {/* Tier 3 Retaining Wall (Lower) */}
          <g id="terraceWall3">
            <polygon points="195,1090 265,1090 265,1260 175,1260" fill="#a8a29e" stroke="#292524" strokeWidth="3.5" />
            <line x1="265" y1="1150" x2="375" y2="1175" stroke="#facc15" strokeWidth="4" strokeDasharray="8 4" />
            <line x1="265" y1="1215" x2="375" y2="1240" stroke="#facc15" strokeWidth="4" strokeDasharray="8 4" />
          </g>

          {/* Subsurface Stone Drainage Pipe & Flowing Rainwater Runoff (Anti-Longsor!) */}
          <path
            d="M 880 905 L 545 945 L 398 1085 L 265 1235 L 155 1265"
            fill="none"
            stroke="#0284c7"
            strokeWidth="14"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M 880 905 L 545 945 L 398 1085 L 265 1235 L 155 1265"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="6"
            strokeDasharray="16 24"
            strokeDashoffset={drainFlow}
            strokeLinecap="round"
          />

          {/* Unreinforced Wild Slope Loose Stones (Left Edge Contrast during Quake) */}
          <g transform={`translate(${-slideOffset * 0.6}, ${slideOffset})`}>
            <circle cx="95" cy="1265" r="14" fill="#78716c" stroke="#292524" strokeWidth="2.5" />
            <circle cx="132" cy="1295" r="11" fill="#57534e" stroke="#292524" strokeWidth="2" />
            <circle cx="72" cy="1308" r="9" fill="#a8a29e" stroke="#292524" strokeWidth="2" />
          </g>

          {/* 4. ELASTIC TEAKWOOD PAVILION ATOP TERRACED HILL (Flexible Earthquake Damping!) */}
          <g transform={`rotate(${elasticSwayDeg}, 785, 835)`}>
            <BalineseWismaPavilion x={785} y={835} width={350} scale={0.86} label="KAYU JATI ELASTIS (TAHAN GEMPA)" />
            {/* Green Structural Damping Absorption Arcs when Quake Hits */}
            {seismic.active && (
              <g opacity="0.85">
                <path d="M 615 740 Q 595 790 615 835" fill="none" stroke="#4ade80" strokeWidth="5" strokeLinecap="round" />
                <path d="M 955 740 Q 975 790 955 835" fill="none" stroke="#4ade80" strokeWidth="5" strokeLinecap="round" />
              </g>
            )}
          </g>
        </g>

        {/* 5. REAL SEISMIC FAULT WAVE & DUST PUFFS AT BASE BEDROCK (Y = 1555) */}
        <SeismicFaultWave
          y={1555}
          frame={frame}
          active={seismic.active}
          dustExpand={seismic.dustExpand}
          dustPositionsX={[210, 540, 860]}
        />

        {/* Engineering Status & Geotechnical Badges (Safely above/below Y = 1090..1185 subtitle!) */}
        <g transform="translate(240, 485)">
          <rect x="-185" y="-32" width="370" height="68" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke={seismic.active ? "#ef4444" : "#38bdf8"} strokeWidth="3" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill={seismic.active ? "#f87171" : "#38bdf8"}>
            {seismic.active ? "SIMULASI GEMPA BUMI BALI AKTIF!" : "PERKUATAN LERENG GIANYAR"}
          </text>
          <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#4ade80">
            Status Istana: 100% STABIL &amp; TEREDAM
          </text>
        </g>

        <g transform="translate(755, 1345)">
          <rect x="-250" y="-32" width="500" height="68" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
            TERASERING BATU PADAS + DRAINASE DALAM
          </text>
          <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#fef08a">
            Mengalirkan Air Hujan &amp; Menahan Beban Lereng Curam
          </text>
        </g>

        {/* 6. Base Geological Inspection Road (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#0f172a" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="18 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="REKAYASA GEOTEKNIK & SEISMIK"
          title="TERASERING ANTI-LONGSOR & GEMPA BALI"
          chips={[
            { label: "Penahan Lereng", value: "Terasering Batu Padas", color: "#facc15" },
            { label: "Kontrol Air Tanah", value: "Drainase Bawah Lereng", color: "#38bdf8" },
            { label: "Peredam Gempa", value: "Rangka Kayu Jati Elastis", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Geotechnical & Seismic Engineers Monitoring Slope Stability */}
      <PalaceFigure x={165} footY={1712} scale={0.15} pose={seismic.active ? "shocked" : "point_forward"} face={seismic.active ? "shocked" : "determined"} accessory="hard_hat" />
      <PalaceFigure x={315} footY={1712} scale={0.15} pose="point_forward" face="determined" accessory="hard_hat" />
      <PalaceFigure x={475} footY={1712} scale={0.145} pose="proud" face="confident" accessory="hard_hat" />
      <PalaceFigure x={645} footY={1712} scale={0.15} pose="lunge_action" face="determined" accessory="hard_hat" flipX />
      <PalaceFigure x={805} footY={1712} scale={0.15} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <PalaceFigure x={935} footY={1712} scale={0.155} pose="proud" face="confident" accessory="hard_hat" flipX />
      {/* Inspector standing on upper terrace checking retaining wall */}
      <PalaceFigure x={595} footY={848} scale={0.125} pose="proud" face="confident" accessory="hard_hat" zIndex={30} />
      <PalaceFigure x={445} footY={972} scale={0.125} pose="point_forward" face="determined" accessory="hard_hat" zIndex={30} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: PELESTARIAN CAGAR BUDAYA & PANGGUNG DIPLOMASI (2208..2826)
// ----------------------------------------------------------------------------
const Scene5PelestarianDiplomasi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Presidential Diplomatic Sedan moving FORWARD from Left to Right!
  const carX = interpolate(frame, [20, 420], [-360, 1280], { extrapolateRight: "clamp" });
  const wheelRot = (frame * 15) % 360; // Positive clockwise rotation = rolling forward right
  const flagWave = Math.sin(frame * 0.24) * 9;
  const sparklePulse = 0.45 + 0.55 * Math.abs(Math.sin(frame * 0.14));

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          {/* Radiant Golden-Hour Bali Sky */}
          <linearGradient id="goldenBaliSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="35%" stopColor="#9a3412" />
            <stop offset="72%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <linearGradient id="headlightCone" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Golden Sunset Sky & Radiant Sun Glow */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1320" fill="url(#goldenBaliSky)" />
        <circle cx="540" cy="760" r="155" fill="#fef08a" opacity="0.32" />

        {/* Distant Gunung Agung & Highland Ridges */}
        <polygon points="100,1040 540,560 980,1040" fill="#431407" opacity="0.45" />

        {/* 2. Lush Manicured Royal Palace Grounds & Retaining Stone Walls (Y = 920..1695) */}
        <path
          d="M 0 1050 Q 260 990 540 1015 Q 820 990 1080 1050 L 1080 1695 L 0 1695 Z"
          fill="#15803d"
        />
        {/* Upper Palace Terrace Platform */}
        <rect x="0" y="1025" width={VIDEO_WIDTH} height="34" fill="#a8a29e" stroke="#292524" strokeWidth="3" />
        <rect x="0" y="1025" width={VIDEO_WIDTH} height="10" fill="#b45309" />

        {/* 3. PRESERVED ISTANA TAMPAKSIRING GRAND PANORAMA */}
        <BalineseWismaPavilion x={245} y={1025} width={320} scale={0.82} label="WISMA MERDEKA" />
        <BalineseWismaPavilion x={835} y={1025} width={320} scale={0.82} label="WISMA YUDHISTIRA" />

        {/* Jembatan Persahabatan & Candi Bentar Centerpiece */}
        <path d="M 415 1010 L 665 1010 L 665 1038 Q 540 1002 415 1038 Z" fill="#d6d3d1" stroke="#44403c" strokeWidth="2.5" />
        <BalineseCandiBentar x={540} y={1495} scale={1.08} />
        <BalineseTedung x={345} y={1495} color="#facc15" scale={0.9} />
        <BalineseTedung x={735} y={1495} color="#facc15" scale={0.9} />

        {/* Conservation Sparkle Glints on Cleaned Batu Padas & Varnished Kayu Jati */}
        {[
          { cx: 485, cy: 1350 },
          { cx: 595, cy: 1380 },
          { cx: 245, cy: 900 },
          { cx: 835, cy: 900 },
        ].map((sp, i) => (
          <g key={`sp-${i}`} transform={`translate(${sp.cx}, ${sp.cy})`} opacity={sparklePulse}>
            <line x1="-12" y1="0" x2="12" y2="0" stroke="#fef08a" strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="-12" x2="0" y2="12" stroke="#fef08a" strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}

        {/* Tall Ceremonial Flagpole with Sang Saka Merah Putih */}
        <g transform="translate(540, 1008)">
          <line x1="0" y1="0" x2="0" y2="-215" stroke="#f8fafc" strokeWidth="6" />
          <circle cx="0" cy="-219" r="8" fill="#facc15" />
          <path
            d={`M 3 -212 Q 46 ${-220 + flagWave} 96 ${-210 - flagWave * 0.5} L 96 ${-182 - flagWave * 0.5} Q 46 ${-192 + flagWave} 3 -184 Z`}
            fill="#dc2626"
          />
          <path
            d={`M 3 -184 Q 46 ${-192 + flagWave} 96 ${-182 - flagWave * 0.5} L 96 ${-154 - flagWave * 0.5} Q 46 ${-164 + flagWave} 3 -156 Z`}
            fill="#ffffff"
          />
        </g>

        {/* Stone Ceremonial Forecourt Walkway (Y = 1495..1695) */}
        <rect x="0" y="1495" width={VIDEO_WIDTH} height="200" fill="#d6d3d1" stroke="#57534e" strokeWidth="3" />
        {/* Red Diplomatic Welcome Carpet through Candi Bentar */}
        <polygon points="485,1495 595,1495 625,1695 455,1695" fill="#b91c1c" stroke="#facc15" strokeWidth="3" />

        {/* Conservation Checklist Plaque (Cleanly below subtitle @ Y = 1270) */}
        <g transform="translate(195, 1270)">
          <rect x="-155" y="-28" width="310" height="58" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="2.5" />
          <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#4ade80">
            RAWAT BATU PADAS &amp; LUMUT
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#e2e8f0">
            Pembersihan Berkala Iklim Tropis
          </text>
        </g>

        <g transform="translate(885, 1270)">
          <rect x="-155" y="-28" width="310" height="58" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#facc15">
            PELAPISAN KAYU JATI &amp; LERENG
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#e2e8f0">
            Cagar Budaya Kepresidenan RI
          </text>
        </g>

        {/* 4. FOREGROUND ASPHALT ROAD & BLACK-WHITE BALINESE CURB (Y = 1695..1920) */}
        <rect x="0" y="1695" width={VIDEO_WIDTH} height="225" fill="#1e293b" />
        {/* Black & White Striped Sidewalk Curb (Kanstin Belang Hitam-Putih) */}
        {Array.from({ length: 18 }).map((_, ci) => (
          <rect
            key={`curb-${ci}`}
            x={ci * 60}
            y="1690"
            width="60"
            height="16"
            fill={ci % 2 === 0 ? "#f8fafc" : "#0f172a"}
            stroke="#334155"
            strokeWidth="1.5"
          />
        ))}
        {/* Road Lane Dashes */}
        {Array.from({ length: 7 }).map((_, ri) => (
          <rect key={`lane-${ri}`} x={ri * 175 + 25} y="1815" width="95" height="12" rx="4" fill="#facc15" opacity="0.85" />
        ))}

        {/* 5. PRESIDENTIAL DIPLOMATIC SEDAN GLIDING FORWARD LEFT -> RIGHT */}
        <g id="presidentialSedan" transform={`translate(${carX}, 1720)`}>
          {/* Ground Shadow */}
          <ellipse cx="155" cy="96" rx="155" ry="14" fill="rgba(0,0,0,0.5)" />
          {/* Forward Headlight Beam (Right side = front of car) */}
          <polygon points="300,52 465,24 465,92 300,70" fill="url(#headlightCone)" />

          {/* Sleek Black Diplomatic Sedan Body (Facing Right) */}
          <path
            d="M 12 72 L 18 44 L 78 38 L 122 10 L 222 10 L 266 38 L 304 46 L 308 76 L 12 76 Z"
            fill="#0f172a"
            stroke="#94a3b8"
            strokeWidth="3"
          />
          {/* Tinted Windows */}
          <polygon points="88,38 126,16 172,16 172,38" fill="#38bdf8" opacity="0.65" />
          <polygon points="180,16 218,16 254,38 180,38" fill="#38bdf8" opacity="0.65" />
          {/* Gold Presidential Trim Line */}
          <line x1="20" y1="56" x2="296" y2="56" stroke="#facc15" strokeWidth="3" />
          {/* Front Headlight & Rear Taillight */}
          <rect x="294" y="48" width="14" height="12" rx="3" fill="#fef08a" />
          <rect x="12" y="48" width="10" height="12" rx="2" fill="#ef4444" />
          {/* Miniature Indonesian Flag on Right Front Hood Fender */}
          <line x1="280" y1="42" x2="280" y2="16" stroke="#e2e8f0" strokeWidth="2.5" />
          <rect x="281" y="16" width="18" height="7" fill="#dc2626" />
          <rect x="281" y="23" width="18" height="7" fill="#ffffff" />

          {/* Rear & Front Wheels Rotating Clockwise Forward */}
          <g transform={`translate(76, 76) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="24" fill="#020617" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-16" y1="0" x2="16" y2="0" stroke="#94a3b8" strokeWidth="3" />
            <line x1="0" y1="-16" x2="0" y2="16" stroke="#94a3b8" strokeWidth="3" />
          </g>
          <g transform={`translate(242, 76) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="24" fill="#020617" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-16" y1="0" x2="16" y2="0" stroke="#94a3b8" strokeWidth="3" />
            <line x1="0" y1="-16" x2="0" y2="16" stroke="#94a3b8" strokeWidth="3" />
          </g>
        </g>

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="PELESTARIAN & DIPLOMASI MERDEKA"
          title="CAGAR BUDAYA KEPRESIDENAN ABADI"
          chips={[
            { label: "Konservasi Batu", value: "Bersih Lumut Batu Padas", color: "#4ade80" },
            { label: "Konservasi Kayu", value: "Lapisan Pelindung Jati", color: "#facc15" },
            { label: "Warisan 6+ Dekade", value: "Panggung Diplomasi Dunia", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Heritage Conservators & Honor Guards Welcoming Guests */}
      <PalaceFigure x={135} footY={1690} scale={0.15} pose="proud" face="confident" accessory="headband" />
      <PalaceFigure x={265} footY={1690} scale={0.15} pose="point_forward" face="confident" accessory="none" />
      <PalaceFigure x={395} footY={1690} scale={0.155} pose="proud" face="confident" prop="flag" />
      <PalaceFigure x={685} footY={1690} scale={0.155} pose="proud" face="confident" prop="flag" flipX />
      <PalaceFigure x={815} footY={1690} scale={0.15} pose="point_forward" face="confident" accessory="none" flipX />
      <PalaceFigure x={945} footY={1690} scale={0.15} pose="proud" face="confident" accessory="headband" flipX />
      {/* Conservationists tending the Batu Padas Candi Bentar & Wisma */}
      <PalaceFigure x={425} footY={1505} scale={0.13} pose="lunge_action" face="determined" accessory="hard_hat" zIndex={30} />
      <PalaceFigure x={655} footY={1505} scale={0.13} pose="point_forward" face="confident" accessory="hard_hat" flipX zIndex={30} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (TimeForge Style / The Architales)
// ----------------------------------------------------------------------------
export const IstanaTampaksiringExplainer: React.FC = () => {
  return (
    <TimeForgeSceneShell
      narrationFile="audio/istana_tampaksiring_narasi.mp3"
      subtitleWords={subtitlesData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="INDONESIA • ARSITEKTUR BALI"
      badgeTitle="ISTANA TAMPAKSIRING"
      bgmVolume={0.15}
      sfxLayer={
        <>
          {/* Scene 1: Ceremonial reveal cue */}
          <SceneSfxCue from={30} sfx="stamp" volume={0.38} />

          {/* Scene 2: Tri Mandala blueprint alignment cue */}
          <SceneSfxCue from={SCENE_2_START + 25} sfx="stamp" volume={0.42} />

          {/* Scene 3: Active Balinese stonework & teak carpentry construction */}
          <SceneSfxCue from={SCENE_3_START + 20} sfx="construction" durationInFrames={140} volume={0.48} />
          <SceneSfxCue from={SCENE_3_START + 240} sfx="construction" durationInFrames={120} volume={0.42} />

          {/* Scene 4: Real Bali volcanic earthquake simulation rumble */}
          <SceneSfxCue from={SCENE_4_START + 60} sfx="earthquake" durationInFrames={160} volume={0.58} />

          {/* Scene 5: Presidential diplomatic sedan gliding past Candi Bentar */}
          <VehicleSfxCue from={SCENE_5_START + 35} kind="car_pass" durationInFrames={110} volume={0.42} />
          <SceneSfxCue from={SCENE_5_START + 300} sfx="stamp" volume={0.36} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped in <Sequence> so local frame starts cleanly at 0 per scene */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1SejarahTirtaEmpul />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2TriMandala />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3MaterialLokal />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4TeraseringGempa />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5PelestarianDiplomasi />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
