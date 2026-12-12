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
  SceneSfxCue,
  VehicleSfxCue,
} from "./components/timeforge";
import type { KineticWord } from "./components/timeforge/KineticSubtitle";
import subtitlesData from "../content/candi-muaro-jambi/subtitles.json";

export const VIDEO_FPS = subtitlesData.fps; // 30
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.durationFrames; // 2528 frames (83.76s)

// Exact narration pause midpoints locked from content/candi-muaro-jambi/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 633; // 0..633: Kompleks Percandian Terluas di Asia Tenggara (3.981 Ha)
const SCENE_2_START = 633;
const SCENE_2_DUR = 528; // 633..1161: Arsitektur Bata Merah Raksasa (Bukan Batu Andesit)
const SCENE_3_START = 1161;
const SCENE_3_DUR = 493; // 1161..1654: Teknik Gosok Bata dengan Air & Abu Sekam
const SCENE_4_START = 1654;
const SCENE_4_DUR = 514; // 1654..2168: Sistem Kanal & Parit Kuno Pengendali Banjir Batanghari
const SCENE_5_START = 2168;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 2168..2528: Pemugaran & Penataan Kawasan Modern

// ----------------------------------------------------------------------------
// PROPORTIONAL ARCHAEOLOGIST / ENGINEER FIGURE (Stickman scale 0.142..0.152)
// ----------------------------------------------------------------------------
interface MuaroJambiFigureProps {
  x: number;
  footY?: number;
  scale?: number;
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  accessory?: "hard_hat" | "headband" | "none";
  flipX?: boolean;
  zIndex?: number;
}

const MuaroJambiFigure: React.FC<MuaroJambiFigureProps> = ({
  x,
  footY = 1708,
  scale = 0.146,
  pose = "proud",
  face = "confident",
  accessory = "hard_hat",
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
        prop="none"
        flipX={flipX}
      />
    </div>
  );
};

// ----------------------------------------------------------------------------
// AUTHENTIC REAL-LIFE CANDI TINGGI / CANDI GUMPUNG RED-BRICK ARCHITECTURE
// Stepped Terracotta Brick Terraces, Recessed Moldings & Central Stone Stairs
// ----------------------------------------------------------------------------
const CandiMuaroJambiTemple: React.FC<{
  x?: number;
  baseY?: number;
  scale?: number;
  sunsetMode?: boolean;
}> = ({ x = 540, baseY = 1365, scale = 1, sunsetMode = false }) => {
  const brickMain = sunsetMode ? "#b45309" : "#c2410c";
  const brickDark = sunsetMode ? "#7c2d12" : "#9a3412";
  const brickLight = sunsetMode ? "#d97706" : "#ea580c";
  const brickStroke = "#431407";

  return (
    <g transform={`translate(${x}, ${baseY}) scale(${scale})`}>
      {/* 1. PERIMETER RED-BRICK ENCLOSURE WALL (PAGAR KELILING) */}
      <rect x="-350" y="-56" width="700" height="56" fill={brickDark} stroke={brickStroke} strokeWidth="3" />
      {[-40, -20].map((wy, i) => (
        <line key={`ew-${i}`} x1="-350" y1={wy} x2="350" y2={wy} stroke={brickStroke} strokeWidth="1.5" opacity="0.55" />
      ))}

      {/* 2. LOWER STEPPED TERRACE BASE (BUMI / FOOTING) */}
      <rect x="-265" y="-128" width="530" height="72" fill={brickMain} stroke={brickStroke} strokeWidth="3" />
      <rect x="-278" y="-138" width="556" height="14" rx="2" fill={brickLight} stroke={brickStroke} strokeWidth="2.5" />
      {/* Horizontal Terracotta Brick Course Lines */}
      {[-110, -90, -70].map((by, i) => (
        <line key={`b1-${i}`} x1="-265" y1={by} x2="265" y2={by} stroke={brickStroke} strokeWidth="1.5" opacity="0.45" />
      ))}

      {/* 3. MIDDLE RECESSED TERRACE BODY (BADAN CANDI) */}
      <rect x="-185" y="-235" width="370" height="97" fill={brickMain} stroke={brickStroke} strokeWidth="3" />
      <rect x="-198" y="-248" width="396" height="16" rx="2" fill={brickLight} stroke={brickStroke} strokeWidth="2.5" />
      {/* Decorative Recessed Brick Pilasters */}
      {[-145, -95, 95, 145].map((px, i) => (
        <rect key={`pil-${i}`} x={px - 10} y="-225" width="20" height="78" fill={brickDark} stroke={brickStroke} strokeWidth="2" />
      ))}

      {/* 4. UPPER STEPPED PYRAMIDAL CROWN & STUPA PINNACLE (ATAP CANDI TINGGI) */}
      <rect x="-125" y="-318" width="250" height="70" fill={brickDark} stroke={brickStroke} strokeWidth="3" />
      <rect x="-86" y="-375" width="172" height="57" fill={brickMain} stroke={brickStroke} strokeWidth="3" />
      <rect x="-52" y="-420" width="104" height="45" fill={brickLight} stroke={brickStroke} strokeWidth="3" />
      {/* Miniature Corner Stupa Pinnacles (Ratna) */}
      {[-108, 108].map((sx, i) => (
        <polygon key={`st-${i}`} points={`${sx},-355 ${sx - 12},-318 ${sx + 12},-318`} fill={brickLight} stroke={brickStroke} strokeWidth="2" />
      ))}
      <polygon points="0,-475 -22,-420 22,-420" fill={brickLight} stroke={brickStroke} strokeWidth="3" />

      {/* 5. CENTRAL MONUMENTAL STAIRCASE WITH MAKARA BALUSTRADES */}
      <rect x="-58" y="-128" width="116" height="128" fill={brickDark} stroke={brickStroke} strokeWidth="3" />
      {[0, 1, 2, 3, 4, 5, 6].map((si) => (
        <rect
          key={`cs-${si}`}
          x={-36}
          y={-16 - si * 16}
          width="72"
          height="14"
          fill="#d6d3d1"
          stroke="#44403c"
          strokeWidth="1.8"
        />
      ))}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: KOMPLEKS PERCANDIAN TERLUAS DI ASIA TENGGARA (3.981 HA) (0..633)
// ----------------------------------------------------------------------------
const Scene1KompleksTerluas: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const eraBadgePop = spring({ frame: Math.max(0, frame - 58), fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="jambiMorningSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="58%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        {/* 1. Full-Canvas Sumatra Tropical Sky & Lush Jungle Horizon */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1370" fill="url(#jambiMorningSky)" />

        {/* Lush Tropical Sumatra Forest Canopy Silhouette */}
        <path
          d="M 0 1365 L 0 1135 Q 140 1055 290 1125 Q 450 1045 620 1120 Q 790 1050 950 1120 Q 1020 1085 1080 1135 L 1080 1365 Z"
          fill="#14532d"
          opacity="0.85"
        />

        {/* Historical Era Callout Popping Cleanly AFTER Cover Title Docks (@ frame 58+) */}
        <g transform={`translate(285, 585) scale(${eraBadgePop})`} opacity={eraBadgePop}>
          <rect x="-215" y="-36" width="430" height="72" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            SRIWIJAYA &amp; MELAYU KUNO • ABAD 7–12 M
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#bae6fd">
            Kompleks Candi Terluas di Asia Tenggara (3.981 Ha)
          </text>
        </g>

        {/* 2. AUTHENTIC CANDI MUARO JAMBI TEMPLES (Candi Gumpung Left + Candi Tinggi Center) */}
        <CandiMuaroJambiTemple x={200} baseY={1345} scale={0.55} />
        <CandiMuaroJambiTemple x={580} baseY={1365} scale={1.0} />

        {/* 3. Sacred Grass & Laterite Courtyard Plaza (Y = 1365..1700) */}
        <rect x="0" y="1365" width={VIDEO_WIDTH} height="335" fill="#365314" stroke="#1a2e05" strokeWidth="3" />
        <rect x="0" y="1365" width={VIDEO_WIDTH} height="32" fill="#65a30d" opacity="0.45" />

        {/* Location Pill Safely ABOVE Stickman Heads (@ Y = 1468) */}
        <g transform="translate(540, 1468)">
          <rect x="-335" y="-23" width="670" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            TEPI SUNGAI BATANGHARI • PUSAT PERADABAN &amp; PENDIDIKAN KUNO
          </text>
        </g>

        {/* 4. Foreground Heritage Walkway (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="INDONESIA • MUARO JAMBI"
          title="CANDI MUARO JAMBI"
          chips={[
            { label: "Luas Kawasan", value: "± 3.981 Hektare", color: "#facc15" },
            { label: "Era", value: "Abad ke-7 – 12 M", color: "#38bdf8" },
            { label: "Kerajaan", value: "Sriwijaya & Melayu Kuno", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Archaeologists & Heritage Surveyors */}
      <MuaroJambiFigure x={140} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <MuaroJambiFigure x={300} footY={1708} scale={0.148} pose="proud" face="confident" accessory="none" />
      <MuaroJambiFigure x={465} footY={1708} scale={0.145} pose="point_forward" face="confident" accessory="hard_hat" />
      <MuaroJambiFigure x={640} footY={1708} scale={0.148} pose="proud" face="determined" accessory="none" flipX />
      <MuaroJambiFigure x={805} footY={1708} scale={0.148} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <MuaroJambiFigure x={945} footY={1708} scale={0.145} pose="proud" face="confident" accessory="none" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: KEUNIKAN BATA MERAH RAKSASA (BUKAN BATU ANDESIT) (633..1161)
// ----------------------------------------------------------------------------
const Scene2BataMerahSumatra: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="brickCompareBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>
        </defs>

        {/* 1. Architectural Material Comparison Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1430" fill="url(#brickCompareBg)" />

        {/* 2. MAGNIFIED GIANT RED TERRACOTTA BRICK (SUMATRA) VS ANDESITE STONE (JAWA) */}
        {/* LEFT: GIANT RED BRICK BLOCK OF MUARO JAMBI (X = 275, Y = 815) */}
        <g transform="translate(275, 815)">
          <polygon points="-145,-55 95,-55 145,-95 -95,-95" fill="#ea580c" stroke="#431407" strokeWidth="3.5" />
          <rect x="-145" y="-55" width="240" height="110" fill="#c2410c" stroke="#431407" strokeWidth="3.5" />
          <polygon points="95,-55 145,-95 145,15 95,55" fill="#9a3412" stroke="#431407" strokeWidth="3.5" />
          <text x="-25" y="-12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fef08a">
            BATA MERAH RAKSASA
          </text>
          <text x="-25" y="16" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#fed7aa">
            Identitas Candi Sumatra ✓
          </text>
          {/* Callout Badge Above Brick */}
          <rect x="-165" y="-195" width="330" height="68" rx="14" fill="rgba(154, 52, 18, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-166" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            MUARO JAMBI (SUMATRA)
          </text>
          <text x="0" y="-142" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#fef08a">
            100% Bata Merah Terakota Hangat
          </text>
        </g>

        {/* RIGHT: VOLCANIC ANDESITE STONE BLOCK (JAWA) (X = 805, Y = 815) */}
        <g transform="translate(805, 815)">
          <polygon points="-125,-55 85,-55 130,-90 -80,-90" fill="#78716c" stroke="#1c1917" strokeWidth="3.5" />
          <rect x="-125" y="-55" width="210" height="110" fill="#57534e" stroke="#1c1917" strokeWidth="3.5" />
          <polygon points="85,-55 130,-90 130,20 85,55" fill="#44403c" stroke="#1c1917" strokeWidth="3.5" />
          <text x="-20" y="-12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#e7e5e4">
            BATU ANDESIT
          </text>
          <text x="-20" y="16" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#a8a29e">
            Umum di Candi Jawa
          </text>
          {/* Callout Badge Above Andesite */}
          <rect x="-155" y="-195" width="310" height="68" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#94a3b8" strokeWidth="2.5" />
          <text x="0" y="-166" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#cbd5e1">
            CANDI DI JAWA
          </text>
          <text x="0" y="-142" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#94a3b8">
            Batu Vulkanik Gelap
          </text>
        </g>

        {/* 3. CANDI TINGGI SILHOUETTE STANDING ON GROUND BELOW COMPARISON */}
        <CandiMuaroJambiTemple x={540} baseY={1430} scale={0.78} />

        {/* 4. Subfloor Foundation & Bottom Pill Safely ABOVE Stickmen (@ Y = 1480) */}
        <rect x="0" y="1430" width={VIDEO_WIDTH} height="270" fill="#1c1917" stroke="#44403c" strokeWidth="3.5" />
        <g transform="translate(540, 1480)">
          <rect x="-350" y="-23" width="700" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            CANDI TINGGI &amp; CANDI GUMPUNG • WARNA TERAKOTA MEGAH DI RIMBA TROPIS
          </text>
        </g>

        {/* 5. Foreground Engineering Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="KEUNIKAN MATERIAL SUMATRA"
          title="ARSITEKTUR BATA MERAH RAKSASA"
          chips={[
            { label: "Material", value: "Bata Merah Besar", color: "#facc15" },
            { label: "Bukan", value: "Batu Andesit Jawa", color: "#38bdf8" },
            { label: "Ikon", value: "Candi Tinggi & Gumpung", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Archaeologists Inspecting Brick Dimensions */}
      <MuaroJambiFigure x={165} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <MuaroJambiFigure x={355} footY={1708} scale={0.148} pose="lunge_action" face="determined" accessory="hard_hat" />
      <MuaroJambiFigure x={540} footY={1708} scale={0.146} pose="proud" face="confident" accessory="hard_hat" />
      <MuaroJambiFigure x={735} footY={1708} scale={0.148} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <MuaroJambiFigure x={915} footY={1708} scale={0.146} pose="proud" face="confident" accessory="none" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: TEKNIK GOSOK BATA DENGAN AIR & ABU SEKAM (0 SEMEN) (1161..1654)
// ----------------------------------------------------------------------------
const Scene3TeknikGosokBata: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Animated Back-and-Forth Brick Rubbing Motion + Precision Suction Lock!
  const rubX = frame < 180 ? Math.sin(frame * 0.28) * 26 : 0;
  const locked = frame >= 180;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="brickCraftBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#291305" />
          </linearGradient>
        </defs>

        {/* 1. Deep Atmospheric Ancient Masonry Craft Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1430" fill="url(#brickCraftBg)" />

        {/* 2. CIRCULAR MAGNIFYING LOUPE: TEKNIK GOSOK BATA + AIR + ABU SEKAM (Center-Left @ 345, 835) */}
        <g id="brickRubbingLoupe" transform="translate(345, 835)">
          <circle cx="0" cy="0" r="195" fill="#0f172a" stroke="#facc15" strokeWidth="6" />

          {/* Bottom Stationary Red Brick */}
          <rect x="-125" y="18" width="250" height="72" rx="4" fill="#c2410c" stroke="#431407" strokeWidth="4" />

          {/* Thin Film of Water + Rice Husk Ash (Air & Abu Sekam) Between Bricks */}
          <rect x="-120" y="6" width="240" height="12" fill="#38bdf8" opacity="0.72" />
          {[-85, -40, 5, 50, 95].map((ax, i) => (
            <circle key={`ash-${i}`} cx={ax} cy="12" r="3.5" fill="#cbd5e1" />
          ))}

          {/* Top Rubbing Red Brick Sliding Smoothly Into Precision Suction Lock */}
          <g transform={`translate(${rubX}, 0)`}>
            <rect x="-125" y="-66" width="250" height="72" rx="4" fill="#ea580c" stroke="#431407" strokeWidth="4" />
            <text x="0" y="-24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
              {locked ? "✓ MELEKAT PRESISI!" : "↔ DIGOSOK HALUS"}
            </text>
          </g>

          {/* Caption Pill Below Loupe */}
          <rect x="-215" y="212" width="430" height="68" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="238" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            AIR + ABU SEKAM (0 SEMEN MODERN)
          </text>
          <text x="0" y="264" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#bae6fd">
            Gaya Hisap Alami • Bertahan 1.000+ Tahun!
          </text>
        </g>

        {/* 3. RIGHT CALLOUT CARDS EXPLAINING ZERO-CEMENT BOND */}
        <g transform="translate(805, 650)">
          <rect x="-200" y="-52" width="400" height="104" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-14" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="900" fill="#facc15">
            💧 1. DIBASAHI AIR &amp; ABU SEKAM
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#e2e8f0">
            Menjadi pasta alami pengisi pori mikro bata
          </text>
        </g>

        <g transform="translate(805, 815)">
          <rect x="-200" y="-52" width="400" height="104" rx="16" fill="rgba(6, 95, 70, 0.94)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="-14" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="900" fill="#4ade80">
            🧱 2. GAYA HISAP PRESISI
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#dcfce7">
            Menempel rapat tanpa celah sedikit pun!
          </text>
        </g>

        {/* 4. Subfloor & Bottom Pill Safely ABOVE All Stickman Heads (@ Y = 1480) */}
        <rect x="0" y="1430" width={VIDEO_WIDTH} height="270" fill="#1c1917" stroke="#44403c" strokeWidth="3.5" />
        <g transform="translate(540, 1480)">
          <rect x="-345" y="-23" width="690" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            TEKNIK GOSOK BATA KUNO • KOKOH &amp; PRESISI TANPA SEMEN MODERN
          </text>
        </g>

        {/* 5. Foreground Masonry Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="TEKNIK KONSTRUKSI KUNO"
          title="GOSOK BATA TANPA SEMEN"
          chips={[
            { label: "Metode", value: "Gosok Bata + Air", color: "#facc15" },
            { label: "Perekat", value: "Abu Sekam Alami", color: "#38bdf8" },
            { label: "Ketahanan", value: "> 1.000 Tahun Kokoh", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Ancient Builders & Conservationists */}
      <MuaroJambiFigure x={165} footY={1708} scale={0.148} pose="lunge_action" face="determined" accessory="headband" />
      <MuaroJambiFigure x={355} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <MuaroJambiFigure x={540} footY={1708} scale={0.146} pose="proud" face="confident" accessory="headband" />
      <MuaroJambiFigure x={735} footY={1708} scale={0.148} pose="lunge_action" face="determined" accessory="hard_hat" flipX />
      <MuaroJambiFigure x={915} footY={1708} scale={0.146} pose="proud" face="confident" accessory="headband" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: SISTEM KANAL & PARIT KUNO PENGENDALI BANJIR BATANGHARI (1654..2168)
// ----------------------------------------------------------------------------
const Scene4KanalBatanghari: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Ancient Wooden Sriwijaya Canal Boat Paddling Strictly FORWARD Left -> Right!
  const boatX = interpolate(frame, [15, 380], [-240, 1240], { extrapolateRight: "clamp" });
  const waterWave = Math.sin(frame * 0.14) * 6;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="riverCanalSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e3a5f" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>

          <linearGradient id="batanghariWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>
        </defs>

        {/* 1. Tropical Monsoon Sky Over Batanghari Floodplain */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1140" fill="url(#riverCanalSky)" />

        {/* Raised Temple Island Mound Safely Above Floodwater (Center) */}
        <polygon points="240,1135 840,1135 900,1310 180,1310" fill="#365314" stroke="#1a2e05" strokeWidth="3.5" />
        <CandiMuaroJambiTemple x={540} baseY={1135} scale={0.72} />

        {/* 2. ANCIENT HYDRAULIC CANAL & FLOOD-CONTROL MOAT (Y = 1235..1485) */}
        <rect x="0" y="1235" width={VIDEO_WIDTH} height="250" fill="url(#batanghariWater)" />
        <line x1="0" y1="1235" x2={VIDEO_WIDTH} y2="1235" stroke="#7dd3fc" strokeWidth="5" />

        {/* Animated Canal Current Flow Arrows */}
        {[1305, 1385].map((cy, i) => (
          <g key={`cw-${i}`} transform={`translate(${i % 2 === 0 ? waterWave : -waterWave}, 0)`} opacity="0.65">
            <line x1="90" y1={cy} x2="960" y2={cy} stroke="#7dd3fc" strokeWidth="4.5" strokeDasharray="24 14" strokeLinecap="round" />
            <polygon points={`980,${cy} 955,${cy - 9} 955,${cy + 9}`} fill="#7dd3fc" />
          </g>
        ))}

        {/* Forward-Moving Ancient Wooden Canal Boat Gliding Left -> Right */}
        <g id="ancientCanalBoat" transform={`translate(${boatX}, 1212)`}>
          <path d="M 10 28 L 195 28 L 170 52 L 32 52 Z" fill="#78350f" stroke="#291305" strokeWidth="3" />
          <rect x="55" y="14" width="68" height="14" rx="4" fill="#d97706" stroke="#451a03" strokeWidth="2" />
          <circle cx="145" cy="14" r="10" fill="#f8fafc" stroke="#1e293b" strokeWidth="2" />
        </g>

        {/* 3. TOP DUAL-FUNCTION CALLOUT CARDS (@ Y = 565) */}
        <g transform="translate(275, 565)">
          <rect x="-210" y="-42" width="420" height="84" rx="14" fill="rgba(12, 74, 110, 0.94)" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#38bdf8">
            🌊 PENGENDALI BANJIR BATANGHARI
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#dcfce7">
            Menampung &amp; Mengalirkan Luapan Air Musiman
          </text>
        </g>

        <g transform="translate(805, 565)">
          <rect x="-210" y="-42" width="420" height="84" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            🛶 JALUR TRANSPORTASI PERAHU KUNO
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#fef08a">
            Menghubungkan Antar Candi di Kawasan 3.981 Ha
          </text>
        </g>

        {/* 4. Canal Embankment & Bottom Pill Safely ABOVE Stickmen (@ Y = 1490) */}
        <rect x="0" y="1440" width={VIDEO_WIDTH} height="260" fill="#1c1917" stroke="#44403c" strokeWidth="3.5" />
        <g transform="translate(540, 1485)">
          <rect x="-345" y="-23" width="690" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            SISTEM HIDROLIKA KUNO • KANAL, PARIT &amp; KOLAM BUATAN KELILING CANDI
          </text>
        </g>

        {/* 5. Foreground Canal Observation Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="REKAYASA HIDROLIKA KUNO"
          title="KANAL & PARIT ANTI-BANJIR"
          chips={[
            { label: "Jaringan", value: "Kanal, Parit & Kolam", color: "#38bdf8" },
            { label: "Fungsi 1", value: "Kendali Luapan Sungai", color: "#facc15" },
            { label: "Fungsi 2", value: "Jalur Perahu Kuno", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Hydrologists & Archaeologists */}
      <MuaroJambiFigure x={165} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <MuaroJambiFigure x={355} footY={1708} scale={0.148} pose="proud" face="confident" accessory="headband" />
      <MuaroJambiFigure x={540} footY={1708} scale={0.146} pose="point_forward" face="confident" accessory="hard_hat" />
      <MuaroJambiFigure x={735} footY={1708} scale={0.148} pose="lunge_action" face="determined" accessory="hard_hat" flipX />
      <MuaroJambiFigure x={915} footY={1708} scale={0.146} pose="proud" face="confident" accessory="headband" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: PEMUGARAN CAGAR BUDAYA & PENATAAN KAWASAN MODERN (2168..2528)
// ----------------------------------------------------------------------------
const Scene5PelestarianModern: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Eco-Friendly Heritage Park Electric Shuttle Gliding Strictly FORWARD Left -> Right!
  const shuttleX = interpolate(frame, [10, 320], [-360, 1260], { extrapolateRight: "clamp" });
  const wheelRot = (frame * 15) % 360;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="jambiSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="38%" stopColor="#9a3412" />
            <stop offset="76%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <linearGradient id="jambiShuttleBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Radiant Golden Sunset Over Restored Candi Muaro Jambi */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1365" fill="url(#jambiSunsetSky)" />
        <circle cx="540" cy="835" r="145" fill="#fef08a" opacity="0.38" />

        {/* 2. RESTORED CANDI TINGGI & CANDI GUMPUNG IN GOLDEN SUNSET */}
        <CandiMuaroJambiTemple x={200} baseY={1345} scale={0.55} sunsetMode />
        <CandiMuaroJambiTemple x={580} baseY={1355} scale={1.0} sunsetMode />

        {/* 3. MANICURED HERITAGE PARK LAWN & CONSERVATION BANNER (Y = 1355..1525) */}
        <rect x="0" y="1355" width={VIDEO_WIDTH} height="170" fill="#365314" stroke="#1a2e05" strokeWidth="3.5" />
        <g transform="translate(540, 1432)">
          <rect x="-350" y="-22" width="700" height="44" rx="22" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            PEMUGARAN CAGAR BUDAYA &amp; PENATAAN KAWASAN TERPADU MODERN
          </text>
        </g>

        {/* 4. HERITAGE PARK ACCESS ROAD WITH ELECTRIC SHUTTLE BUS (Y = 1525..1700) */}
        <rect x="0" y="1525" width={VIDEO_WIDTH} height="175" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={`jrd-${i}`} x={i * 175 + 25} y="1605" width="90" height="8" rx="3" fill="#facc15" opacity="0.55" />
        ))}

        {/* Forward-Moving Eco Heritage Shuttle Bus Gliding Left -> Right */}
        <g id="muaroJambiShuttle" transform={`translate(${shuttleX}, 1492)`}>
          <polygon points="298,74 420,46 420,104 298,90" fill="url(#jambiShuttleBeam)" />
          <rect x="0" y="10" width="302" height="90" rx="14" fill="#fef3c7" stroke="#78350f" strokeWidth="3.5" />
          <rect x="0" y="64" width="302" height="20" fill="#15803d" />
          <rect x="0" y="84" width="302" height="6" fill="#facc15" />
          {[22, 80, 138, 196].map((wx, i) => (
            <rect key={`jsw-${i}`} x={wx} y="22" width="46" height="32" rx="4" fill="#fef08a" stroke="#451a03" strokeWidth="2" />
          ))}
          <path d="M 252 22 L 290 22 Q 296 22 296 54 L 252 54 Z" fill="#bae6fd" stroke="#451a03" strokeWidth="2" />
          <circle cx="296" cy="76" r="5.5" fill="#fef08a" />
          <g transform={`translate(70, 102) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="21" fill="#020617" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-12" y1="0" x2="12" y2="0" stroke="#94a3b8" strokeWidth="3" />
          </g>
          <g transform={`translate(232, 102) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="21" fill="#020617" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-12" y1="0" x2="12" y2="0" stroke="#94a3b8" strokeWidth="3" />
          </g>
        </g>

        {/* 5. Foreground Heritage Promenade Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="PELESTARIAN WARISAN DUNIA"
          title="LESTARI LINTAS GENERASI"
          chips={[
            { label: "Pemugaran", value: "Bata Merah Autentik", color: "#facc15" },
            { label: "Kawasan", value: "Taman Cagar Terpadu", color: "#38bdf8" },
            { label: "Status", value: "Kebanggaan Indonesia", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Crowd of Visitors, Historians & Conservation Engineers */}
      <MuaroJambiFigure x={100} footY={1708} scale={0.145} pose="proud" face="confident" accessory="none" />
      <MuaroJambiFigure x={225} footY={1708} scale={0.148} pose="point_forward" face="confident" accessory="hard_hat" />
      <MuaroJambiFigure x={355} footY={1708} scale={0.142} pose="proud" face="confident" accessory="none" />
      <MuaroJambiFigure x={485} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="none" />
      <MuaroJambiFigure x={620} footY={1708} scale={0.146} pose="proud" face="confident" accessory="hard_hat" flipX />
      <MuaroJambiFigure x={755} footY={1708} scale={0.15} pose="point_forward" face="confident" accessory="none" flipX />
      <MuaroJambiFigure x={880} footY={1708} scale={0.144} pose="proud" face="confident" accessory="hard_hat" flipX />
      <MuaroJambiFigure x={985} footY={1708} scale={0.146} pose="proud" face="confident" accessory="none" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (TimeForge Style / The Architales)
// ----------------------------------------------------------------------------
export const CandiMuaroJambiExplainer: React.FC = () => {
  return (
    <TimeForgeSceneShell
      narrationFile="audio/candi_muaro_jambi_narasi.mp3"
      subtitleWords={subtitlesData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="INDONESIA • MUARO JAMBI"
      badgeTitle="CANDI MUARO JAMBI"
      bgmVolume={0.15}
      sfxLayer={
        <>
          {/* Scene 1: Grand temple complex reveal */}
          <SceneSfxCue from={25} sfx="stamp" volume={0.38} />

          {/* Scene 2: Red brick vs andesite comparison */}
          <SceneSfxCue from={SCENE_2_START + 25} sfx="stamp" volume={0.4} />

          {/* Scene 3: Brick rubbing masonry craft */}
          <SceneSfxCue from={SCENE_3_START + 20} sfx="construction" durationInFrames={145} volume={0.44} />
          <SceneSfxCue from={SCENE_3_START + 185} sfx="stamp" volume={0.38} />

          {/* Scene 4: Ancient canal & riverboat pass */}
          <VehicleSfxCue from={SCENE_4_START + 40} kind="car_pass" durationInFrames={105} volume={0.36} />
          <SceneSfxCue from={SCENE_4_START + 180} sfx="stamp" volume={0.38} />

          {/* Scene 5: Eco heritage shuttle passing restored Candi Muaro Jambi */}
          <VehicleSfxCue from={SCENE_5_START + 30} kind="car_pass" durationInFrames={110} volume={0.42} />
          <SceneSfxCue from={SCENE_5_START + 230} sfx="stamp" volume={0.38} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped cleanly in <Sequence> for exact local frame sync */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1KompleksTerluas />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2BataMerahSumatra />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3TeknikGosokBata />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4KanalBatanghari />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5PelestarianModern />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
