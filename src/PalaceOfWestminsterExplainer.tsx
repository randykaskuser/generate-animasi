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
import subtitlesData from "../content/palace-of-westminster/subtitles.json";

export const VIDEO_FPS = subtitlesData.fps; // 30
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.durationFrames; // 2545 frames (84.33s)

// Exact narration pause midpoints locked from content/palace-of-westminster/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 662; // 0..662: Kebangkitan Neo-Gotik di Tepi Sungai Thames (1840–1870)
const SCENE_2_START = 662;
const SCENE_2_DUR = 501; // 662..1163: Fondasi Rakit Beton di Atas Rawa Thames & Rangka Besi Cor
const SCENE_3_START = 1163;
const SCENE_3_DUR = 440; // 1163..1603: Elizabeth Tower 96m — Dibangun dari Dalam Tanpa Perancah Luar
const SCENE_4_START = 1603;
const SCENE_4_DUR = 527; // 1603..2130: Mekanisme Jam Presisi Big Ben & Koin Tembaga Lama
const SCENE_5_START = 2130;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 2130..2545: Restorasi Besar 2017–2022+ & Bus London

// ----------------------------------------------------------------------------
// PROPORTIONAL VICTORIAN / MODERN ENGINEER FIGURE (Stickman scale 0.142..0.152)
// ----------------------------------------------------------------------------
interface WestminsterFigureProps {
  x: number;
  footY?: number;
  scale?: number;
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  accessory?: "hard_hat" | "headband" | "none";
  flipX?: boolean;
  zIndex?: number;
}

const WestminsterFigure: React.FC<WestminsterFigureProps> = ({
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
// AUTHENTIC REAL-LIFE PALACE OF WESTMINSTER & 96m ELIZABETH TOWER (BIG BEN)
// Neo-Gothic Limestone Facade, Pinnacles, Clock Dial & Pointed Spire
// ----------------------------------------------------------------------------
const WestminsterPalaceComplex: React.FC<{
  baseY?: number;
  sunsetMode?: boolean;
}> = ({ baseY = 1365, sunsetMode = false }) => {
  const stoneMain = sunsetMode ? "#fde68a" : "#e7e5e4";
  const stoneDark = sunsetMode ? "#b45309" : "#a8a29e";
  const stoneStroke = "#44403c";
  const roofSlate = sunsetMode ? "#1e293b" : "#334155";

  return (
    <g id="westminsterPalaceArchitecture">
      {/* 1. LONG HORIZONTAL NEO-GOTHIC PALACE WING (Charles Barry & Augustus Pugin) */}
      <g transform={`translate(0, ${baseY})`}>
        {/* Steep Slate Mansard Roof */}
        <polygon points="45,-195 725,-195 695,-248 75,-248" fill={roofSlate} stroke="#0f172a" strokeWidth="3" />
        {/* Main Honey-Limestone Palace Facade */}
        <rect x="45" y="-195" width="680" height="195" fill={stoneMain} stroke={stoneStroke} strokeWidth="3.5" />
        {/* Thames Embankment Stone Terrace Wall */}
        <rect x="35" y="-28" width="700" height="28" fill={stoneDark} stroke={stoneStroke} strokeWidth="3" />

        {/* Vertical Gothic Mullion Bays & Pointed Lancet Windows */}
        {Array.from({ length: 11 }).map((_, i) => {
          const wx = 78 + i * 58;
          return (
            <g key={`gw-${i}`}>
              {/* Upper Floor Gothic Window */}
              <path
                d={`M ${wx} -118 L ${wx} -162 Q ${wx + 12} -178 ${wx + 24} -162 L ${wx + 24} -118 Z`}
                fill={sunsetMode ? "#f59e0b" : "#0284c7"}
                opacity={sunsetMode ? 0.85 : 0.72}
                stroke={stoneStroke}
                strokeWidth="2"
              />
              {/* Lower Floor Gothic Window */}
              <path
                d={`M ${wx} -42 L ${wx} -92 Q ${wx + 12} -106 ${wx + 24} -92 L ${wx + 24} -42 Z`}
                fill={sunsetMode ? "#fbbf24" : "#0369a1"}
                opacity={sunsetMode ? 0.82 : 0.72}
                stroke={stoneStroke}
                strokeWidth="2"
              />
              {/* Delicate Neo-Gothic Roof Pinnacle Spire */}
              <polygon points={`${wx + 12},-232 ${wx + 5},-195 ${wx + 19},-195`} fill={stoneMain} stroke={stoneStroke} strokeWidth="1.8" />
            </g>
          );
        })}

        {/* Central Palace Turret & Gold Finial */}
        <rect x="355" y="-265" width="52" height="70" fill={stoneMain} stroke={stoneStroke} strokeWidth="2.5" />
        <polygon points="381,-335 352,-265 410,-265" fill={roofSlate} stroke="#0f172a" strokeWidth="2.5" />
        <line x1="381" y1="-335" x2="381" y2="-358" stroke="#facc15" strokeWidth="3" />
      </g>

      {/* 2. ICONIC 96-METER ELIZABETH TOWER (BIG BEN) ON RIGHT */}
      <g id="elizabethTowerBigBen" transform={`translate(835, ${baseY})`}>
        {/* Limestone Tower Shaft */}
        <rect x="-54" y="-445" width="108" height="445" fill={stoneMain} stroke={stoneStroke} strokeWidth="3.5" />
        {/* Vertical Gothic Fluting Panels */}
        {[-32, -10, 12, 34].map((fx, i) => (
          <line key={`fl-${i}`} x1={fx} y1="-440" x2={fx} y2="-15" stroke={stoneDark} strokeWidth="2" opacity="0.65" />
        ))}

        {/* Clock Stage Overhang & Iconic Illuminated Clock Dial */}
        <rect x="-66" y="-565" width="132" height="120" fill={stoneMain} stroke={stoneStroke} strokeWidth="3.5" />
        <rect x="-72" y="-572" width="144" height="12" fill={stoneDark} stroke={stoneStroke} strokeWidth="2.5" />
        {/* Golden-Framed White Clock Face */}
        <circle cx="0" cy="-505" r="46" fill="#fefce8" stroke="#b45309" strokeWidth="5" />
        <circle cx="0" cy="-505" r="38" fill="none" stroke="#1e293b" strokeWidth="2" strokeDasharray="3 7" />
        {/* Clock Hands (10:10) */}
        <line x1="0" y1="-505" x2="-16" y2="-524" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="0" y1="-505" x2="22" y2="-528" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="0" cy="-505" r="4" fill="#b45309" />

        {/* Steep Neo-Gothic Belfry Spire Housing the Great Bell (Big Ben) */}
        <polygon points="-62,-572 62,-572 36,-655 -36,-655" fill={roofSlate} stroke="#0f172a" strokeWidth="3" />
        <rect x="-28" y="-685" width="56" height="30" fill="#1e293b" stroke="#facc15" strokeWidth="2" />
        <polygon points="0,-785 -32,-685 32,-685" fill={roofSlate} stroke="#0f172a" strokeWidth="3" />
        {/* Golden Cross & Orb Finial at 96m Peak */}
        <line x1="0" y1="-785" x2="0" y2="-815" stroke="#facc15" strokeWidth="4" />
        <circle cx="0" cy="-792" r="6" fill="#facc15" />
      </g>
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: KEBANGKITAN NEO-GOTIK DI TEPI SUNGAI THAMES (1840–1870) (0..662)
// ----------------------------------------------------------------------------
const Scene1KebangkitanThames: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const architectBadgePop = spring({ frame: Math.max(0, frame - 58), fps, config: { damping: 14, stiffness: 120 } });

  const waveShift = Math.sin(frame * 0.08) * 10;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="londonDaySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="58%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#e0f2fe" />
          </linearGradient>

          <linearGradient id="thamesRiverWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>
        </defs>

        {/* 1. Crisp London Morning Sky */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1370" fill="url(#londonDaySky)" />

        {/* Architect Credit Callout Popping Cleanly AFTER Cover Title Docks (@ frame 58+) */}
        <g transform={`translate(285, 585) scale(${architectBadgePop})`} opacity={architectBadgePop}>
          <rect x="-215" y="-36" width="430" height="72" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            CHARLES BARRY &amp; AUGUSTUS PUGIN
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#bae6fd">
            Dibangun Kembali Pasca Kebakaran Hebat 1834
          </text>
        </g>

        {/* 2. AUTHENTIC PALACE OF WESTMINSTER & BIG BEN */}
        <WestminsterPalaceComplex baseY={1365} />

        {/* 3. River Thames Waters Along Foreground Embankment (Y = 1365..1700) */}
        <rect x="0" y="1365" width={VIDEO_WIDTH} height="335" fill="url(#thamesRiverWater)" />
        {[1405, 1495, 1595].map((wy, i) => (
          <g key={`tw-${i}`} transform={`translate(${i % 2 === 0 ? waveShift : -waveShift}, 0)`} opacity="0.32">
            <line x1="60" y1={wy} x2="260" y2={wy} stroke="#7dd3fc" strokeWidth="4" strokeLinecap="round" />
            <line x1="440" y1={wy + 6} x2="680" y2={wy + 6} stroke="#bae6fd" strokeWidth="4" strokeLinecap="round" />
            <line x1="810" y1={wy - 4} x2="1010" y2={wy - 4} stroke="#7dd3fc" strokeWidth="4" strokeLinecap="round" />
          </g>
        ))}

        {/* Location Pill Safely ABOVE Stickman Heads (@ Y = 1468) */}
        <g transform="translate(540, 1468)">
          <rect x="-325" y="-23" width="650" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            TEPI SUNGAI THAMES, LONDON • IKON NEO-GOTIK (1840–1870)
          </text>
        </g>

        {/* 4. Foreground Thames Embankment Promenade (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="INGGRIS • LONDON"
          title="PALACE OF WESTMINSTER & BIG BEN"
          chips={[
            { label: "Konstruksi", value: "1840 – 1870", color: "#facc15" },
            { label: "Tinggi Menara", value: "96 Meter", color: "#38bdf8" },
            { label: "Gaya", value: "Neo-Gotik", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Victorian Architects & Engineers */}
      <WestminsterFigure x={140} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <WestminsterFigure x={300} footY={1708} scale={0.148} pose="proud" face="confident" accessory="none" />
      <WestminsterFigure x={465} footY={1708} scale={0.145} pose="point_forward" face="confident" accessory="hard_hat" />
      <WestminsterFigure x={640} footY={1708} scale={0.148} pose="proud" face="determined" accessory="none" flipX />
      <WestminsterFigure x={805} footY={1708} scale={0.148} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <WestminsterFigure x={945} footY={1708} scale={0.145} pose="proud" face="confident" accessory="none" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: FONDASI RAKIT BETON DI ATAS RAWA THAMES & RANGKA BESI COR (662..1163)
// ----------------------------------------------------------------------------
const Scene2FondasiRakitBesiCor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="thamesMarshBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        {/* 1. Engineering Cutaway Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1430" fill="url(#thamesMarshBg)" />

        {/* 2. FIREPROOF CAST-IRON ROOF TRUSS ABOVE PALACE WALLS (Y = 740..920) */}
        <g id="castIronRoofTruss" transform="translate(540, 880)">
          <polygon points="-320,0 320,0 245,-115 -245,-115" fill="rgba(51, 65, 85, 0.72)" stroke="#38bdf8" strokeWidth="4" />
          {[-200, -100, 0, 100, 200].map((tx, i) => (
            <g key={`tr-${i}`} stroke="#38bdf8" strokeWidth="4">
              <line x1={tx} y1="0" x2={tx * 0.76} y2="-115" />
              <line x1={tx} y1="0" x2={tx * 0.76 + 50} y2="-115" opacity="0.65" />
            </g>
          ))}
          <rect x="-320" y="0" width="640" height="295" fill="#e7e5e4" stroke="#44403c" strokeWidth="3.5" />
        </g>

        {/* 3. THICK CONCRETE RAFT FOUNDATION FLOATING OVER SOFT THAMES MARSHLAND (Y = 1175..1430) */}
        <rect x="0" y="1235" width={VIDEO_WIDTH} height="195" fill="#451a03" stroke="#291305" strokeWidth="3.5" />
        <text x="540" y="1355" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fde68a">
          TANAH RAWA LUNAK TEPI SUNGAI THAMES
        </text>
        {/* Massive Concrete Raft Slab */}
        <rect x="150" y="1175" width="780" height="72" rx="6" fill="#64748b" stroke="#facc15" strokeWidth="4" />
        <text x="540" y="1218" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
          FONDASI RAKIT BETON TEBAL (CEGAH BANGUNAN AMBLAS)
        </text>

        {/* Top Engineering Callout Cards (@ Y = 565) */}
        <g transform="translate(275, 565)">
          <rect x="-210" y="-42" width="420" height="84" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            🏗️ FONDASI RAKIT BETON TEBAL
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#e2e8f0">
            Menyebar Beban Istana di Atas Rawa Thames
          </text>
        </g>

        <g transform="translate(805, 565)">
          <rect x="-210" y="-42" width="420" height="84" rx="14" fill="rgba(12, 74, 110, 0.94)" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#38bdf8">
            🔥 RANGKA ATAP BESI COR TAHAN API
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#dcfce7">
            Cegah Tragedi Kebakaran 1834 Terulang!
          </text>
        </g>

        {/* 4. Subfloor Bedrock & Bottom Pill Safely ABOVE Stickmen (@ Y = 1480) */}
        <rect x="0" y="1430" width={VIDEO_WIDTH} height="270" fill="#1c1917" stroke="#44403c" strokeWidth="3.5" />
        <g transform="translate(540, 1480)">
          <rect x="-345" y="-23" width="690" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            REKAYASA ERA VIKTORIA • KOKOH DI RAWA &amp; TAHAN KEBAKARAN
          </text>
        </g>

        {/* 5. Foreground Engineering Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="REKAYASA FONDASI & ATAP"
          title="RAKIT BETON & BESI COR"
          chips={[
            { label: "Lahan", value: "Rawa Sungai Thames", color: "#facc15" },
            { label: "Fondasi", value: "Rakit Beton Tebal", color: "#38bdf8" },
            { label: "Atap", value: "Besi Cor Tahan Api", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Engineers */}
      <WestminsterFigure x={165} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <WestminsterFigure x={355} footY={1708} scale={0.148} pose="lunge_action" face="determined" accessory="hard_hat" />
      <WestminsterFigure x={540} footY={1708} scale={0.146} pose="proud" face="confident" accessory="hard_hat" />
      <WestminsterFigure x={735} footY={1708} scale={0.148} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <WestminsterFigure x={915} footY={1708} scale={0.146} pose="proud" face="confident" accessory="none" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: ELIZABETH TOWER 96M — DIBANGUN DARI DALAM TANPA PERANCAH (1163..1603)
// ----------------------------------------------------------------------------
const Scene3MenaraDariDalam: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Animated Internal Crane Hoisting Limestone Block Up Inside Shaft!
  const hoistY = interpolate(frame, [20, 260], [1180, 815], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="towerBuildBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        {/* 1. London Construction Sky Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1430" fill="url(#towerBuildBg)" />

        {/* 2. CUTAWAY ELIZABETH TOWER BUILT FROM INSIDE WITHOUT EXTERNAL SCAFFOLDING! */}
        <g id="internalTowerCutaway" transform="translate(540, 1430)">
          {/* Clean Outer Limestone Walls (Zero External Scaffolding!) */}
          <rect x="-125" y="-680" width="250" height="680" fill="#e7e5e4" stroke="#44403c" strokeWidth="4" />
          {/* Hollow Internal Lift Shaft */}
          <rect x="-78" y="-655" width="156" height="645" fill="#0f172a" stroke="#64748b" strokeWidth="3" />
          {/* Internal Steel Hoist Cable & Rising Limestone Block */}
          <line x1="0" y1="-655" x2="0" y2={hoistY - 1430} stroke="#facc15" strokeWidth="4" />
          <rect x="-38" y={hoistY - 1430} width="76" height="46" rx="4" fill="#d6d3d1" stroke="#facc15" strokeWidth="3" />
        </g>

        {/* Left & Right Callout Cards */}
        <g transform="translate(215, 760)">
          <rect x="-165" y="-48" width="330" height="96" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            🏗️ DEREK INTERNAL DI DALAM
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#e2e8f0">
            Menara Naik Bertahap dari Dalam!
          </text>
        </g>

        <g transform="translate(865, 760)">
          <rect x="-165" y="-48" width="330" height="96" rx="14" fill="rgba(6, 95, 70, 0.94)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="-12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#4ade80">
            ✓ 0 PERANCAH LUAR
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#dcfce7">
            Dinding Rapi &amp; Bebas Angin London
          </text>
        </g>

        {/* 3. Subfloor & Bottom Pill Safely ABOVE Stickmen (@ Y = 1480) */}
        <rect x="0" y="1430" width={VIDEO_WIDTH} height="270" fill="#1c1917" stroke="#44403c" strokeWidth="3.5" />
        <g transform="translate(540, 1480)">
          <rect x="-345" y="-23" width="690" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
            ELIZABETH TOWER (96 M) • TEKNIK KONSTRUKSI INTERNAL UNIK 1859
          </text>
        </g>

        {/* 4. Foreground Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="TEKNIK KONSTRUKSI MENARA"
          title="DIBANGUN DARI DALAM (96 M)"
          chips={[
            { label: "Metode", value: "Derek Internal", color: "#facc15" },
            { label: "Perancah Luar", value: "Tidak Ada (0)", color: "#38bdf8" },
            { label: "Keunggulan", value: "Tahan Angin London", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Engineers */}
      <WestminsterFigure x={165} footY={1708} scale={0.148} pose="lunge_action" face="determined" accessory="hard_hat" />
      <WestminsterFigure x={355} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <WestminsterFigure x={540} footY={1708} scale={0.146} pose="proud" face="confident" accessory="hard_hat" />
      <WestminsterFigure x={735} footY={1708} scale={0.148} pose="lunge_action" face="determined" accessory="hard_hat" flipX />
      <WestminsterFigure x={915} footY={1708} scale={0.146} pose="proud" face="confident" accessory="none" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: MEKANISME JAM PRESISI BIG BEN & KOIN TEMBAGA LAMA (1603..2130)
// ----------------------------------------------------------------------------
const Scene4MekanismeKoinTembaga: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const gearRot = (frame * 3.5) % 360;
  const pendulumSwing = Math.sin(frame * 0.14) * 14;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="clockworkBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>
        </defs>

        {/* 1. Deep Clockwork Chamber Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1430" fill="url(#clockworkBg)" />

        {/* 2. PRECISION BRASS CLOCKWORK GEARS & PENDULUM WITH OLD COPPER PENNIES */}
        <g transform="translate(360, 795)">
          <g transform={`rotate(${gearRot})`}>
            <circle cx="0" cy="0" r="105" fill="none" stroke="#facc15" strokeWidth="14" strokeDasharray="18 12" />
            <circle cx="0" cy="0" r="76" fill="none" stroke="#d97706" strokeWidth="8" />
            <line x1="-76" y1="0" x2="76" y2="0" stroke="#facc15" strokeWidth="8" />
            <line x1="0" y1="-76" x2="0" y2="76" stroke="#facc15" strokeWidth="8" />
          </g>
        </g>

        {/* Swinging Giant Pendulum + Copper Penny Tray */}
        <g transform={`translate(715, 595) rotate(${pendulumSwing})`}>
          <line x1="0" y1="0" x2="0" y2="415" stroke="#cbd5e1" strokeWidth="10" strokeLinecap="round" />
          {/* Copper Penny Calibration Tray */}
          <rect x="-54" y="240" width="108" height="14" rx="4" fill="#94a3b8" stroke="#0f172a" strokeWidth="2.5" />
          {/* Old Copper Pennies Stacked on Pendulum Tray */}
          {[-28, 0, 28].map((cx, i) => (
            <ellipse key={`pn-${i}`} cx={cx} cy="232" rx="14" ry="7" fill="#ea580c" stroke="#7c2d12" strokeWidth="2" />
          ))}
          {/* Heavy Brass Pendulum Bob */}
          <circle cx="0" cy="435" r="56" fill="#d97706" stroke="#78350f" strokeWidth="5" />
          <circle cx="0" cy="435" r="36" fill="#facc15" />
        </g>

        {/* Calibration Callout Card */}
        <g transform="translate(300, 1085)">
          <rect x="-225" y="-52" width="450" height="104" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3.5" />
          <text x="0" y="-14" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="900" fill="#facc15">
            🪙 PENYEIMBANG KOIN TEMBAGA LAMA
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#dcfce7">
            1 Koin = Ubah Akurasi ± 2/5 Detik per Hari!
          </text>
        </g>

        {/* 3. Subfloor & Bottom Pill Safely ABOVE Stickmen (@ Y = 1480) */}
        <rect x="0" y="1430" width={VIDEO_WIDTH} height="270" fill="#1c1917" stroke="#44403c" strokeWidth="3.5" />
        <g transform="translate(540, 1480)">
          <rect x="-345" y="-23" width="690" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            AKURASI LEGENDA BIG BEN • KALIBRASI MEKANIS KUNO HINGGA KINI
          </text>
        </g>

        {/* 4. Foreground Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="MEKANISME JAM PRESISI"
          title="KOIN TEMBAGA PENYETEL BIG BEN"
          chips={[
            { label: "Pendulum", value: "Ayunan Presisi", color: "#facc15" },
            { label: "Penyetel", value: "Koin Tembaga Lama", color: "#38bdf8" },
            { label: "Akurasi", value: "± 2/5 Detik / Hari", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Horologists & Engineers */}
      <WestminsterFigure x={165} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <WestminsterFigure x={355} footY={1708} scale={0.148} pose="proud" face="confident" accessory="none" />
      <WestminsterFigure x={540} footY={1708} scale={0.146} pose="point_forward" face="confident" accessory="hard_hat" />
      <WestminsterFigure x={735} footY={1708} scale={0.148} pose="lunge_action" face="determined" accessory="hard_hat" flipX />
      <WestminsterFigure x={915} footY={1708} scale={0.146} pose="proud" face="confident" accessory="none" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: RESTORASI BESAR (2017–2022+) & BUS MERAH LONDON (2130..2545)
// ----------------------------------------------------------------------------
const Scene5RestorasiLondon: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Iconic Red London Double-Decker Bus Gliding Strictly FORWARD Left -> Right!
  const busX = interpolate(frame, [10, 340], [-380, 1260], { extrapolateRight: "clamp" });
  const wheelRot = (frame * 15) % 360;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="londonSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="38%" stopColor="#9a3412" />
            <stop offset="76%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <linearGradient id="londonBusBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Radiant Golden Sunset Over London */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1365" fill="url(#londonSunsetSky)" />
        <circle cx="540" cy="835" r="145" fill="#fef08a" opacity="0.38" />

        {/* 2. RESTORED PALACE OF WESTMINSTER & BIG BEN */}
        <WestminsterPalaceComplex baseY={1350} sunsetMode />

        {/* 3. WESTMINSTER BRIDGE / EMBANKMENT PLAZA (Y = 1350..1525) */}
        <rect x="0" y="1350" width={VIDEO_WIDTH} height="175" fill="#57534e" stroke="#292524" strokeWidth="3.5" />
        <g transform="translate(540, 1412)">
          <rect x="-345" y="-22" width="690" height="44" rx="22" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            RESTORASI MILIARAN POUNDSTERLING (2017–2022+) • BATU KAPUR &amp; LONCENG
          </text>
        </g>

        {/* 4. LONDON AVENUE WITH ICONIC RED DOUBLE-DECKER BUS (Y = 1525..1700) */}
        <rect x="0" y="1525" width={VIDEO_WIDTH} height="175" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={`lrd-${i}`} x={i * 175 + 25} y="1605" width="90" height="8" rx="3" fill="#facc15" opacity="0.55" />
        ))}

        {/* Forward-Moving Red London Double-Decker Bus Gliding Left -> Right */}
        <g id="londonDoubleDeckerBus" transform={`translate(${busX}, 1465)`}>
          <polygon points="298,100 420,72 420,128 298,116" fill="url(#londonBusBeam)" />
          <rect x="0" y="8" width="302" height="118" rx="14" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3.5" />
          {/* Upper Deck Windows */}
          {[20, 78, 136, 194, 248].map((wx, i) => (
            <rect key={`ub-${i}`} x={wx} y="20" width="42" height="28" rx="4" fill="#fef08a" stroke="#7f1d1d" strokeWidth="2" />
          ))}
          {/* Lower Deck Windows */}
          {[20, 78, 136, 194].map((wx, i) => (
            <rect key={`lb-${i}`} x={wx} y="66" width="42" height="28" rx="4" fill="#fef08a" stroke="#7f1d1d" strokeWidth="2" />
          ))}
          <path d="M 248 66 L 290 66 Q 296 66 296 94 L 248 94 Z" fill="#bae6fd" stroke="#7f1d1d" strokeWidth="2" />
          <circle cx="296" cy="108" r="5.5" fill="#fef08a" />
          <g transform={`translate(70, 128) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="21" fill="#020617" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-12" y1="0" x2="12" y2="0" stroke="#94a3b8" strokeWidth="3" />
          </g>
          <g transform={`translate(232, 128) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="21" fill="#020617" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-12" y1="0" x2="12" y2="0" stroke="#94a3b8" strokeWidth="3" />
          </g>
        </g>

        {/* 5. Foreground Promenade Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="PELESTARIAN IKON DUNIA"
          title="BERDENTANG MELINTASI ABAD"
          chips={[
            { label: "Restorasi", value: "2017 – 2022+", color: "#facc15" },
            { label: "Fokus", value: "Batu Kapur & Lonceng", color: "#38bdf8" },
            { label: "Status", value: "Warisan Dunia UNESCO", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Crowd of Visitors & Conservation Engineers */}
      <WestminsterFigure x={100} footY={1708} scale={0.145} pose="proud" face="confident" accessory="none" />
      <WestminsterFigure x={225} footY={1708} scale={0.148} pose="point_forward" face="confident" accessory="hard_hat" />
      <WestminsterFigure x={355} footY={1708} scale={0.142} pose="proud" face="confident" accessory="none" />
      <WestminsterFigure x={485} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="none" />
      <WestminsterFigure x={620} footY={1708} scale={0.146} pose="proud" face="confident" accessory="hard_hat" flipX />
      <WestminsterFigure x={755} footY={1708} scale={0.15} pose="point_forward" face="confident" accessory="none" flipX />
      <WestminsterFigure x={880} footY={1708} scale={0.144} pose="proud" face="confident" accessory="hard_hat" flipX />
      <WestminsterFigure x={985} footY={1708} scale={0.146} pose="proud" face="confident" accessory="none" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (TimeForge Style / The Architales)
// ----------------------------------------------------------------------------
export const PalaceOfWestminsterExplainer: React.FC = () => {
  return (
    <TimeForgeSceneShell
      narrationFile="audio/palace_of_westminster_narasi.mp3"
      subtitleWords={subtitlesData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="INGGRIS • LONDON"
      badgeTitle="PALACE OF WESTMINSTER"
      bgmVolume={0.15}
      sfxLayer={
        <>
          {/* Scene 1: Neo-Gothic Palace & Big Ben reveal */}
          <SceneSfxCue from={25} sfx="stamp" volume={0.38} />

          {/* Scene 2: Raft concrete foundation & cast-iron roof */}
          <SceneSfxCue from={SCENE_2_START + 25} sfx="stamp" volume={0.4} />

          {/* Scene 3: Internal Elizabeth Tower construction */}
          <SceneSfxCue from={SCENE_3_START + 20} sfx="construction" durationInFrames={145} volume={0.44} />
          <SceneSfxCue from={SCENE_3_START + 190} sfx="stamp" volume={0.38} />

          {/* Scene 4: Big Ben clockwork chime */}
          <SceneSfxCue from={SCENE_4_START + 30} sfx="stamp" volume={0.42} />

          {/* Scene 5: Red London double-decker bus passing Westminster */}
          <VehicleSfxCue from={SCENE_5_START + 30} kind="car_pass" durationInFrames={110} volume={0.42} />
          <SceneSfxCue from={SCENE_5_START + 240} sfx="stamp" volume={0.38} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped cleanly in <Sequence> for exact local frame sync */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1KebangkitanThames />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2FondasiRakitBesiCor />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3MenaraDariDalam />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4MekanismeKoinTembaga />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5RestorasiLondon />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
