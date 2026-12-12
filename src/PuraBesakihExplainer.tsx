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
import subtitlesData from "../content/pura-besakih/subtitles.json";

export const VIDEO_FPS = subtitlesData.fps; // 30
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.durationFrames; // 2555 frames (84.67s)

// Exact narration pause midpoints locked from content/pura-besakih/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 613; // 0..613: Pura Agung Besakih di Lereng Gunung Agung (Abad ke-8–10 M)
const SCENE_2_START = 613;
const SCENE_2_DUR = 529; // 613..1142: Tata Ruang Berundak Batu Padas & Batu Kali Mengikuti Lereng
const SCENE_3_START = 1142;
const SCENE_3_DUR = 525; // 1142..1667: Konstruksi Meru Bertingkat Ganjil — Kayu Keras, Pasak & Tali Ijuk
const SCENE_4_START = 1667;
const SCENE_4_DUR = 496; // 1667..2163: Simulasi Getaran Vulkanik Gunung Agung & Gempa Bumi Bali
const SCENE_5_START = 2163;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 2163..2555: Penataan Kawasan & Talud Lereng Modern

// ----------------------------------------------------------------------------
// PROPORTIONAL BALINESE ARTISAN / ENGINEER FIGURE (Stickman scale 0.138..0.152)
// ----------------------------------------------------------------------------
interface BesakihFigureProps {
  x: number;
  footY?: number;
  scale?: number;
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  accessory?: "hard_hat" | "headband" | "none";
  flipX?: boolean;
  zIndex?: number;
}

const BesakihFigure: React.FC<BesakihFigureProps> = ({
  x,
  footY = 1708,
  scale = 0.146,
  pose = "proud",
  face = "confident",
  accessory = "headband",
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
// AUTHENTIC BALINESE ODD-TIERED IJUK MERU TOWER (Tumpang 7, 9, or 11)
// ----------------------------------------------------------------------------
const BalineseMeru: React.FC<{
  x: number;
  baseY: number;
  tiers?: number;
  scale?: number;
  sunsetMode?: boolean;
}> = ({ x, baseY, tiers = 11, scale = 1, sunsetMode = false }) => {
  const tierStep = 21;
  const maxHalfW = 76;
  const minHalfW = 16;
  const roofStartY = -74;

  return (
    <g transform={`translate(${x}, ${baseY}) scale(${scale})`}>
      {/* Carved Volcanic Stone Bebaturan Base */}
      <rect x="-54" y="-32" width="108" height="32" rx="3" fill="#57534e" stroke="#1c1917" strokeWidth="3" />
      <rect x="-44" y="-44" width="88" height="14" rx="2" fill="#78716c" stroke="#1c1917" strokeWidth="2.5" />
      {/* Sacred Hardwood Timber Chamber & Red-Gold Balinese Door */}
      <rect x="-34" y="-76" width="68" height="34" fill="#78350f" stroke="#291305" strokeWidth="2.5" />
      <rect x="-12" y="-70" width="24" height="26" rx="2" fill="#b91c1c" stroke="#facc15" strokeWidth="2" />

      {/* Odd-Numbered Black Sugar-Palm Fiber (Ijuk) Tiered Roofs */}
      {Array.from({ length: tiers }).map((_, idx) => {
        const ratio = idx / Math.max(1, tiers - 1);
        const hw = maxHalfW - ratio * (maxHalfW - minHalfW);
        const yBot = roofStartY - idx * tierStep;
        const yTop = yBot - 24;
        return (
          <g key={`mt-${idx}`}>
            <polygon
              points={`${-hw},${yBot} ${hw},${yBot} ${hw * 0.62},${yTop} ${-hw * 0.62},${yTop}`}
              fill={sunsetMode ? "#292524" : "#1c1917"}
              stroke={sunsetMode ? "#f59e0b" : "#44403c"}
              strokeWidth="2.2"
            />
            {/* Delicate Gold Balinese Roof Eave Trim on Lower Tiers */}
            {idx % 2 === 0 && (
              <line x1={-hw + 4} y1={yBot - 2} x2={hw - 4} y2={yBot - 2} stroke="#facc15" strokeWidth="1.6" opacity="0.7" />
            )}
          </g>
        );
      })}

      {/* Golden Murda Crown Finial Atop Odd-Tiered Meru */}
      <polygon
        points={`0,${roofStartY - tiers * tierStep - 32} -10,${roofStartY - tiers * tierStep - 4} 10,${roofStartY - tiers * tierStep - 4}`}
        fill="#facc15"
        stroke="#92400e"
        strokeWidth="2"
      />
    </g>
  );
};

// ----------------------------------------------------------------------------
// AUTHENTIC REAL-LIFE PURA AGUNG BESAKIH COMPLEX + MOUNT AGUNG BACKDROP
// Towering Gunung Agung + Stepped Candi Bentar Split Gate + Odd-Tiered Merus
// ----------------------------------------------------------------------------
const PuraBesakihComplex: React.FC<{
  baseY?: number;
  sunsetMode?: boolean;
}> = ({ baseY = 1365, sunsetMode = false }) => (
  <g id="puraBesakihComplex">
    {/* 1. TOWERING VOLCANIC CONE OF GUNUNG AGUNG (3.031 M) IN BACKGROUND */}
    <polygon
      points="-40,1365 540,685 1120,1365"
      fill={sunsetMode ? "#451a03" : "#1e3a5f"}
      opacity={sunsetMode ? 0.85 : 0.72}
    />
    <polygon
      points="120,1365 540,735 960,1365"
      fill={sunsetMode ? "#7c2d12" : "#334155"}
      opacity="0.65"
    />
    {/* Soft Sacred Mountain Mist Drifting Across Lower Slopes */}
    <ellipse cx="285" cy="1055" rx="220" ry="26" fill={sunsetMode ? "#fde68a" : "#e0f2fe"} opacity="0.28" />
    <ellipse cx="795" cy="1025" rx="210" ry="24" fill={sunsetMode ? "#fde68a" : "#e0f2fe"} opacity="0.24" />

    {/* 2. UPPER SACRED TERRACES WITH MULTIPLE ODD-TIERED MERU PAGODAS */}
    <rect x="85" y={baseY - 195} width="910" height="75" fill="#44403c" stroke="#1c1917" strokeWidth="3" />
    <BalineseMeru x={245} baseY={baseY - 195} tiers={7} scale={0.78} sunsetMode={sunsetMode} />
    <BalineseMeru x={540} baseY={baseY - 195} tiers={11} scale={0.94} sunsetMode={sunsetMode} />
    <BalineseMeru x={835} baseY={baseY - 195} tiers={9} scale={0.84} sunsetMode={sunsetMode} />

    {/* 3. LOWER VOLCANIC-STONE RETAINING TERRACE WALL & CEREMONIAL STAIRS */}
    <rect x="40" y={baseY - 122} width="1000" height="122" fill="#57534e" stroke="#1c1917" strokeWidth="3.5" />
    {/* Carved Volcanic Stone Courtyard Parapet Wall */}
    {Array.from({ length: 16 }).map((_, i) => (
      <rect key={`pw-${i}`} x={50 + i * 62} y={baseY - 134} width="48" height="16" rx="2" fill="#78716c" stroke="#292524" strokeWidth="2" />
    ))}

    {/* 4. ICONIC BALINESE CANDI BENTAR (SPLIT VOLCANIC STONE GATEWAY) AT CENTER */}
    <g id="candiBentarBesakih" transform={`translate(540, ${baseY})`}>
      {/* Left Half of Split Candi Bentar (Flat Inner Edge, Stepped Outer Edge) */}
      <polygon
        points="-195,0 -52,0 -52,-255 -88,-255 -88,-215 -112,-215 -112,-175 -136,-175 -136,-132 -162,-132 -162,-84 -195,-84"
        fill="#44403c"
        stroke="#1c1917"
        strokeWidth="3.5"
      />
      {/* Right Half of Split Candi Bentar (Mirror Symmetrical!) */}
      <polygon
        points="195,0 52,0 52,-255 88,-255 88,-215 112,-215 112,-175 136,-175 136,-132 162,-132 162,-84 195,-84"
        fill="#44403c"
        stroke="#1c1917"
        strokeWidth="3.5"
      />
      {/* Delicate Gold Balinese Relief Accents on Candi Bentar Tiers */}
      {[-60, -110, -160, -210].map((cy, i) => (
        <g key={`cb-${i}`} stroke="#facc15" strokeWidth="2" opacity="0.65">
          <line x1={-155 + i * 22} y1={cy} x2="-58" y2={cy} />
          <line x1="58" y1={cy} x2={155 - i * 22} y2={cy} />
        </g>
      ))}
      {/* Ascending Central Stone Ceremonial Staircase Between Split Gate */}
      {[0, 1, 2, 3, 4, 5, 6].map((si) => (
        <rect
          key={`st-${si}`}
          x={-48 + si * 2}
          y={-14 - si * 16}
          width={96 - si * 4}
          height="14"
          fill="#a8a29e"
          stroke="#44403c"
          strokeWidth="2"
        />
      ))}
    </g>

    {/* 5. SACRED BALINESE TEDUNG UMBRELLAS & RED-GOLD UMBUL-UMBUL BANNERS */}
    {[295, 785].map((ux, i) => (
      <g key={`td-${i}`} transform={`translate(${ux}, ${baseY})`}>
        <line x1="0" y1="0" x2="0" y2="-165" stroke="#78350f" strokeWidth="5" />
        <path d="M -38 -155 Q 0 -185 38 -155 Z" fill="#fef08a" stroke="#b45309" strokeWidth="2.5" />
        <line x1="-38" y1="-155" x2="38" y2="-155" stroke="#dc2626" strokeWidth="4" />
      </g>
    ))}
    {[115, 965].map((bx, i) => (
      <g key={`um-${i}`} transform={`translate(${bx}, ${baseY})`}>
        <path d="M 0 0 Q 12 -120 4 -245" fill="none" stroke="#78350f" strokeWidth="5" />
        <path d="M 4 -240 Q 34 -180 18 -75 Q 6 -120 4 -240 Z" fill="#dc2626" stroke="#facc15" strokeWidth="2" />
      </g>
    ))}
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: PURA AGUNG BESAKIH DI LERENG GUNUNG AGUNG (1.000 M DPL) (0..613)
// ----------------------------------------------------------------------------
const Scene1SejarahWarmadewa: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const eraBadgePop = spring({ frame: Math.max(0, frame - 58), fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="baliMorningSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        {/* 1. Crisp Sacred Mountain Morning Sky of Karangasem, Bali */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1370" fill="url(#baliMorningSky)" />

        {/* Historical Era Callout Popping Cleanly AFTER Cover Title Docks (@ frame 58+) */}
        <g transform={`translate(285, 585) scale(${eraBadgePop})`} opacity={eraBadgePop}>
          <rect x="-215" y="-36" width="430" height="72" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            DINASTI WARMADEWA • ABAD KE-8–10 M
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#bae6fd">
            Kompleks Pura Terbesar di Lereng Gunung Agung
          </text>
        </g>

        {/* 2. AUTHENTIC PURA AGUNG BESAKIH + GUNUNG AGUNG BACKDROP */}
        <PuraBesakihComplex baseY={1365} />

        {/* 3. Volcanic Stone Courtyard Plaza (Y = 1365..1700) */}
        <rect x="0" y="1365" width={VIDEO_WIDTH} height="335" fill="#d6d3d1" stroke="#78716c" strokeWidth="3" />

        {/* Sacred Location Pill Safely ABOVE Stickman Heads (@ Y = 1468) */}
        <g transform="translate(540, 1468)">
          <rect x="-335" y="-23" width="670" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            PURA PENATARAN AGUNG BESAKIH • KETINGGIAN ±1.000 M DPL, BALI
          </text>
        </g>

        {/* 4. Foreground Heritage Stone Walkway (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="BALI • MOTHER TEMPLE"
          title="PURA AGUNG BESAKIH"
          chips={[
            { label: "Sejarah", value: "Abad ke-8 – 10 M", color: "#facc15" },
            { label: "Lokasi", value: "Lereng Gunung Agung", color: "#38bdf8" },
            { label: "Elevasi", value: "± 1.000 Meter DPL", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Balinese Undagi Builders & Heritage Engineers */}
      <BesakihFigure x={140} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="headband" />
      <BesakihFigure x={300} footY={1708} scale={0.148} pose="proud" face="confident" accessory="headband" />
      <BesakihFigure x={465} footY={1708} scale={0.145} pose="point_forward" face="confident" accessory="hard_hat" />
      <BesakihFigure x={640} footY={1708} scale={0.148} pose="proud" face="determined" accessory="headband" flipX />
      <BesakihFigure x={805} footY={1708} scale={0.148} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <BesakihFigure x={945} footY={1708} scale={0.145} pose="proud" face="confident" accessory="headband" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: TATA RUANG BERUNDAK MENGIKUTI KONTUR ALAMI LERENG (613..1142)
// ----------------------------------------------------------------------------
const Scene2TataRuangBerundak: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Animated Mountain Stormwater Drainage Flowing Cleanly Down Stepped Stone Terraces!
  const waterFlow = (frame * 3.5) % 160;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="terraceSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e3a5f" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>

          <linearGradient id="volcanicSlopeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5c2d0c" />
            <stop offset="55%" stopColor="#291305" />
            <stop offset="100%" stopColor="#1c1917" />
          </linearGradient>
        </defs>

        {/* 1. Mountain Slope Engineering Cutaway Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1430" fill="url(#terraceSkyGrad)" />

        {/* Natural Rising Volcanic Slope Profile of Gunung Agung (Left -> Right Rising!) */}
        <polygon points="0,1360 1080,820 1080,1700 0,1700" fill="url(#volcanicSlopeGrad)" stroke="#44403c" strokeWidth="3.5" />

        {/* 2. THREE ASCENDING STEPPED TERRACES (BATU PADAS & BATU KALI RETAINING WALLS!) */}
        {/* TERRACE 1 (LOWER — NISTA MANDALA) */}
        <g id="terraceNista">
          <rect x="30" y="1215" width="320" height="145" fill="#78716c" stroke="#1c1917" strokeWidth="3.5" />
          {/* Interlocking River Stone & Padas Courses */}
          {[1255, 1295, 1335].map((sy, i) => (
            <line key={`n1-${i}`} x1="30" y1={sy} x2="350" y2={sy} stroke="#44403c" strokeWidth="2.5" strokeDasharray="34 14" />
          ))}
          {/* Entrance Candi Bentar Miniature on Lower Terrace */}
          <rect x="135" y="1145" width="24" height="70" fill="#44403c" stroke="#1c1917" strokeWidth="2.5" />
          <rect x="188" y="1145" width="24" height="70" fill="#44403c" stroke="#1c1917" strokeWidth="2.5" />
          <rect x="45" y="1065" width="255" height="54" rx="12" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="172" y="1090" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#38bdf8">
            1. NISTA MANDALA
          </text>
          <text x="172" y="1110" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#e2e8f0">
            Teras Bawah • Gerbang Masuk
          </text>
        </g>

        {/* TERRACE 2 (MIDDLE — MADYA MANDALA) */}
        <g id="terraceMadya">
          <rect x="350" y="1055" width="340" height="255" fill="#78716c" stroke="#1c1917" strokeWidth="3.5" />
          {[1095, 1140, 1185, 1230, 1275].map((sy, i) => (
            <line key={`m2-${i}`} x1="350" y1={sy} x2="690" y2={sy} stroke="#44403c" strokeWidth="2.5" strokeDasharray="34 14" />
          ))}
          <BalineseMeru x={520} baseY={1055} tiers={7} scale={0.55} />
          <rect x="370" y="835" width="275" height="54" rx="12" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="2.5" />
          <text x="507" y="860" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#facc15">
            2. MADYA MANDALA
          </text>
          <text x="507" y="880" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#fef08a">
            Teras Tengah • Batu Padas &amp; Kali
          </text>
        </g>

        {/* TERRACE 3 (UPPER — UTAMA MANDALA / PURA PENATARAN AGUNG) */}
        <g id="terraceUtama">
          <rect x="690" y="895" width="360" height="365" fill="#78716c" stroke="#1c1917" strokeWidth="3.5" />
          {[935, 980, 1025, 1070, 1115, 1160, 1205].map((sy, i) => (
            <line key={`u3-${i}`} x1="690" y1={sy} x2="1050" y2={sy} stroke="#44403c" strokeWidth="2.5" strokeDasharray="34 14" />
          ))}
          <BalineseMeru x={875} baseY={895} tiers={11} scale={0.68} />
          <rect x="720" y="555" width="305" height="58" rx="12" fill="rgba(6, 95, 70, 0.94)" stroke="#4ade80" strokeWidth="3" />
          <text x="872" y="582" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            3. UTAMA MANDALA (PUNCAK)
          </text>
          <text x="872" y="604" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12.5" fontWeight="800" fill="#dcfce7">
            Pelataran Suci Mengikuti Lereng Agung
          </text>
        </g>

        {/* ANIMATED NATURAL DRAINAGE CHANNELS FLOWING SAFELY DOWNSLOPE (ANTI-LANDSLIDE!) */}
        <g id="mountainDrainage">
          <path
            d="M 1010 925 L 710 925 L 700 1085 L 370 1085 L 360 1245 L 55 1245"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="6"
            strokeDasharray="16 14"
            strokeDashoffset={waterFlow}
            strokeLinecap="round"
          />
          <rect x="75" y="570" width="420" height="78" rx="14" fill="rgba(12, 74, 110, 0.94)" stroke="#38bdf8" strokeWidth="3" />
          <text x="285" y="600" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#38bdf8">
            💧 DRAINASE TERAS BERUNDAK ANTI-LONGSOR
          </text>
          <text x="285" y="626" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#dcfce7">
            Air Hujan Gunung Dialirkan Bertahap Tanpa Erosi!
          </text>
        </g>

        {/* Bottom Explanation Pill Safely ABOVE All Stickman Heads (@ Y = 1480) */}
        <g transform="translate(540, 1480)">
          <rect x="-355" y="-23" width="710" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            TATA RUANG BERUNDAK • MENGIKUTI KONTUR ALAMI TANPA MERUSAK GUNUNG
          </text>
        </g>

        {/* 3. Foreground Geotechnical Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="REKAYASA KONTUR LERENG"
          title="TERAS BERUNDAK BATU PADAS"
          chips={[
            { label: "Material", value: "Batu Padas & Batu Kali", color: "#facc15" },
            { label: "Konsep", value: "Tri Mandala Berundak", color: "#38bdf8" },
            { label: "Keamanan", value: "Drainase Anti-Longsor", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Balinese Undagi & Geotechnical Engineers */}
      <BesakihFigure x={165} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="headband" />
      <BesakihFigure x={355} footY={1708} scale={0.148} pose="lunge_action" face="determined" accessory="hard_hat" />
      <BesakihFigure x={540} footY={1708} scale={0.146} pose="proud" face="confident" accessory="headband" />
      <BesakihFigure x={735} footY={1708} scale={0.148} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <BesakihFigure x={915} footY={1708} scale={0.146} pose="proud" face="confident" accessory="headband" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: KONSTRUKSI MERU BERTINGKAT GANJIL — PASAK & TALI IJUK (1142..1667)
// ----------------------------------------------------------------------------
const Scene3KonstruksiMeru: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Animated Peg Insertion & Ijuk Rope Binding Glow!
  const pegSlideY = interpolate(frame, [20, 120], [-52, 0], { extrapolateRight: "clamp" });
  const ropePulse = 0.65 + 0.35 * Math.sin(frame * 0.18);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="meruCraftBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#291305" />
          </linearGradient>
        </defs>

        {/* 1. Deep Atmospheric Timber-Craft Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1430" fill="url(#meruCraftBg)" />

        {/* 2. MAGNIFIED 11-TIER BALINESE MERU WITH EXPOSED HARDWOOD CORE (Right-Center @ X = 735) */}
        <g id="magnifiedMeruCutaway" transform="translate(735, 1365)">
          {/* Carved Volcanic Stone Bebaturan Pedestal */}
          <rect x="-125" y="-76" width="250" height="76" rx="4" fill="#57534e" stroke="#1c1917" strokeWidth="4" />
          <rect x="-102" y="-98" width="204" height="24" rx="3" fill="#78716c" stroke="#1c1917" strokeWidth="3" />

          {/* Exposed Hardwood Saka Pillars & Crossbeams Inside Meru */}
          <rect x="-56" y="-560" width="20" height="465" fill="#92400e" stroke="#451a03" strokeWidth="3" />
          <rect x="36" y="-560" width="20" height="465" fill="#92400e" stroke="#451a03" strokeWidth="3" />
          {[-175, -275, -375, -475].map((by, i) => (
            <g key={`mb-${i}`}>
              <rect x="-78" y={by} width="156" height="16" rx="3" fill="#b45309" stroke="#facc15" strokeWidth="2.2" />
              <circle cx="-46" cy={by + 8} r="6.5" fill="#facc15" />
              <circle cx="46" cy={by + 8} r="6.5" fill="#facc15" />
            </g>
          ))}

          {/* 11 Odd-Numbered Black Sugar-Palm Fiber (Ijuk) Roofs Framing the Timber Core */}
          {Array.from({ length: 11 }).map((_, idx) => {
            const ratio = idx / 10;
            const hw = 185 - ratio * 135;
            const yBot = -125 - idx * 48;
            const yTop = yBot - 40;
            return (
              <polygon
                key={`cm-${idx}`}
                points={`${-hw},${yBot} ${hw},${yBot} ${hw * 0.65},${yTop} ${-hw * 0.65},${yTop}`}
                fill="#1c1917"
                stroke="#57534e"
                strokeWidth="2.5"
                opacity="0.82"
              />
            );
          })}
          {/* Golden Murda Crown Finial */}
          <polygon points="0,-688 -18,-645 18,-645" fill="#facc15" stroke="#92400e" strokeWidth="3" />
        </g>

        {/* Meru Spec Badge Upper Right (@ Y = 565) */}
        <g transform="translate(765, 565)">
          <rect x="-220" y="-36" width="440" height="72" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            MERU TUMPANG GANJIL (3, 5, 7, 9, 11)
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#4ade80">
            Atap Ijuk Hitam Tebal • Tahan Hujan Tropis!
          </text>
        </g>

        {/* 3. CIRCULAR MAGNIFYING LOUPE: PASAK KAYU & LILITAN TALI IJUK (Left @ 255, 815) */}
        <g id="pasakIjukLoupe" transform="translate(260, 820)">
          <circle cx="0" cy="0" r="158" fill="#0f172a" stroke="#facc15" strokeWidth="5.5" />
          {/* Vertical Hardwood Column */}
          <rect x="-34" y="-115" width="68" height="230" fill="#78350f" stroke="#291305" strokeWidth="3.5" />
          {/* Horizontal Hardwood Crossbeam Interlocking Through Column */}
          <rect x="-120" y="-28" width="240" height="56" fill="#b45309" stroke="#291305" strokeWidth="3.5" />
          {/* Animated Tapered Golden Hardwood Locking Peg (Pasak Kayu) */}
          <polygon
            points={`-10,${-70 + pegSlideY} 10,${-70 + pegSlideY} 7,${74 + pegSlideY} -7,${74 + pegSlideY}`}
            fill="#facc15"
            stroke="#451a03"
            strokeWidth="3"
          />
          {/* Crossed Black Sugar-Palm Fiber Rope Bindings (Tali Ijuk Fleksibel!) */}
          <g stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" opacity={ropePulse}>
            <line x1="-58" y1="-44" x2="58" y2="44" />
            <line x1="-46" y1="-54" x2="68" y2="34" />
            <line x1="58" y1="-44" x2="-58" y2="44" />
            <line x1="46" y1="-54" x2="-68" y2="34" />
          </g>
          {/* Loupe Explanation Caption Cleanly Below Circle */}
          <rect x="-185" y="172" width="370" height="68" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="198" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            PASAK KAYU + TALI IJUK (0 PAKU BESI)
          </text>
          <text x="0" y="224" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#bae6fd">
            Sambungan Fleksibel Penyerap Energi Getaran!
          </text>
        </g>

        {/* 4. Volcanic Stone Floor & Bottom Pill Safely ABOVE All Stickman Heads (@ Y = 1480) */}
        <rect x="0" y="1430" width={VIDEO_WIDTH} height="270" fill="#1c1917" stroke="#44403c" strokeWidth="3.5" />
        <g transform="translate(540, 1480)">
          <rect x="-350" y="-23" width="700" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            KAYU KERAS PILIHAN + PASAK &amp; IJUK = RINGAN, KUAT &amp; TAHAN LAMA
          </text>
        </g>

        {/* 5. Foreground Carpentry Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="ARSITEKTUR KAYU TRADISIONAL"
          title="KONSTRUKSI MENARA MERU"
          chips={[
            { label: "Atap Suci", value: "Ijuk Bertingkat Ganjil", color: "#facc15" },
            { label: "Sambungan", value: "Pasak & Tali Ijuk", color: "#38bdf8" },
            { label: "Keunggulan", value: "Lentur Tanpa Paku", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Balinese Undagi Master Carpenters */}
      <BesakihFigure x={165} footY={1708} scale={0.148} pose="lunge_action" face="determined" accessory="headband" />
      <BesakihFigure x={355} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="headband" />
      <BesakihFigure x={540} footY={1708} scale={0.146} pose="proud" face="confident" accessory="hard_hat" />
      <BesakihFigure x={735} footY={1708} scale={0.148} pose="lunge_action" face="determined" accessory="headband" flipX />
      <BesakihFigure x={915} footY={1708} scale={0.146} pose="proud" face="confident" accessory="headband" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: SIMULASI GETARAN VULKANIK GUNUNG AGUNG & GEMPA BALI (1667..2163)
// ----------------------------------------------------------------------------
const Scene4SimulasiGempaVulkanik: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // REAL SEISMIC & VOLCANIC TREMOR SIMULATION (Rule #7: computeSeismicSimulation + SeismicFaultWave!)
  const seismic = computeSeismicSimulation(frame, 55, 360, 0, 10.5);
  const elasticSwayDeg = seismic.active
    ? Math.sin((frame - 55) * 0.42) * 2.8 * (1 - seismic.progress * 0.45)
    : 0;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="volcanicQuakeSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#311022" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>
        </defs>

        {/* 1. Dramatic Volcanic Tremor Sky & Towering Gunung Agung Silhouette */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1430" fill="url(#volcanicQuakeSky)" />
        <polygon points="-60,1430 540,680 1140,1430" fill="#1c1917" opacity="0.72" />
        {/* Gentle Volcanic Crater Mist Rising Above Gunung Agung */}
        <ellipse cx="540" cy="655" rx="95" ry="26" fill="#f97316" opacity={seismic.active ? 0.34 : 0.14} />

        {/* Subsurface Volcanic Bedrock Strata (Y = 1430..1700) */}
        <rect x="0" y="1430" width={VIDEO_WIDTH} height="270" fill="#1c1917" stroke="#44403c" strokeWidth="3.5" />

        {/* 2. ELASTIC 11-TIER MERU RESPONDING GRACEFULLY TO VOLCANIC & TECTONIC QUAKES! */}
        <g transform={`translate(${seismic.quakeX}, ${seismic.quakeY})`}>
          {/* Stone Bebaturan Plinth Seated on Volcanic Terrace */}
          <rect x="385" y="1370" width="310" height="60" rx="4" fill="#57534e" stroke="#1c1917" strokeWidth="4" />

          {/* Flexible Pasak & Tali Ijuk Meru Tower Swaying Smoothly Without Snapping! */}
          <g transform={`rotate(${elasticSwayDeg}, 540, 1370)`}>
            <BalineseMeru x={540} baseY={1370} tiers={11} scale={1.75} />
            {/* Emerald Elastic Damping Arcs Highlighting Energy Absorption */}
            {seismic.active && (
              <g opacity="0.92">
                <path d="M 340 940 Q 305 1085 340 1230" fill="none" stroke="#4ade80" strokeWidth="7" strokeLinecap="round" />
                <path d="M 740 940 Q 775 1085 740 1230" fill="none" stroke="#4ade80" strokeWidth="7" strokeLinecap="round" />
              </g>
            )}
          </g>
        </g>

        {/* 3. TOP SEISMIC TELEMETRY CARDS (@ Y = 565) */}
        <g transform="translate(275, 565)">
          <rect x="-210" y="-42" width="420" height="84" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            PEREDAM PASAK &amp; TALI IJUK
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#38bdf8">
            Sway Lentur • Serap Energi Gelombang Gempa
          </text>
        </g>

        <g transform="translate(805, 565)">
          <rect x="-210" y="-42" width="420" height="84" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke={seismic.active ? "#ef4444" : "#4ade80"} strokeWidth="3.5" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill={seismic.active ? "#f87171" : "#4ade80"}>
            {seismic.active ? "🌋 GETARAN VULKANIK & GEMPA BALI!" : "STRUKTUR MERU STABIL"}
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#4ade80">
            Bergoyang Elastis • 100% UTUH TANPA PATAH!
          </text>
        </g>

        {/* 4. REAL SEISMIC FAULT SHOCKWAVE & DUST PUFFS AT BEDROCK (Y = 1575) */}
        <SeismicFaultWave
          y={1575}
          frame={frame}
          active={seismic.active}
          dustExpand={seismic.dustExpand}
          dustPositionsX={[225, 540, 855]}
        />

        {/* Bottom Explanation Pill Safely ABOVE All Stickman Heads (@ Y = 1480) */}
        <g transform="translate(540, 1480)">
          <rect x="-345" y="-23" width="690" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
            KEARIFAN LOKAL ANTI-GEMPA • TEGAK MELINTASI BERABAD-ABAD
          </text>
        </g>

        {/* 5. Foreground Observation Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="KETAHANAN VULKANIK & SEISMIK"
          title="MERU LENTUR TAHAN GEMPA"
          chips={[
            { label: "Ancaman", value: "Getaran Gunung Agung", color: "#ef4444" },
            { label: "Peredam", value: "Pasak & Tali Ijuk", color: "#facc15" },
            { label: "Hasil", value: "Lentur & Tetap Utuh", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Engineers & Undagi Monitoring Seismic Stability */}
      <BesakihFigure x={150} footY={1708} scale={0.148} pose={seismic.active ? "shocked" : "point_forward"} face={seismic.active ? "shocked" : "determined"} accessory="hard_hat" />
      <BesakihFigure x={335} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="headband" />
      <BesakihFigure x={540} footY={1708} scale={0.146} pose="proud" face="confident" accessory="headband" />
      <BesakihFigure x={745} footY={1708} scale={0.148} pose="lunge_action" face="determined" accessory="hard_hat" flipX />
      <BesakihFigure x={925} footY={1708} scale={0.146} pose={seismic.active ? "shocked" : "proud"} face={seismic.active ? "shocked" : "confident"} accessory="headband" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: PENATAAN KAWASAN, TALUD MODERN & SENJA AGUNG BALI (2163..2555)
// ----------------------------------------------------------------------------
const Scene5PelestarianTalud: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Eco-Friendly Bali Besakih Electric Shuttle Bus Gliding Strictly FORWARD Left -> Right!
  const shuttleX = interpolate(frame, [10, 330], [-380, 1260], { extrapolateRight: "clamp" });
  const wheelRot = (frame * 15) % 360;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="besakihSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="38%" stopColor="#9a3412" />
            <stop offset="76%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <linearGradient id="shuttleBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Radiant Golden Balinese Mountain Sunset Over Gunung Agung */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1365" fill="url(#besakihSunsetSky)" />
        <circle cx="540" cy="835" r="145" fill="#fef08a" opacity="0.38" />

        {/* 2. PRESERVED PURA AGUNG BESAKIH AT GOLDEN SUNSET */}
        <PuraBesakihComplex baseY={1350} sunsetMode />

        {/* 3. REINFORCED MODERN STONE-CLAD SLOPE RETAINING WALL (TALUD MODERN) (Y = 1350..1525) */}
        <rect x="0" y="1350" width={VIDEO_WIDTH} height="175" fill="#57534e" stroke="#292524" strokeWidth="3.5" />
        {/* Modern Concrete-Core Retaining Wall Clad in Authentic Volcanic Stone */}
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={`tl-${i}`} x={i * 90 + 6} y="1364" width="78" height="32" rx="3" fill="#78716c" stroke="#292524" strokeWidth="2" />
        ))}

        {/* Preservation Banner Pill Cleanly Above Access Road & Crowd (@ Y = 1435) */}
        <g transform="translate(540, 1435)">
          <rect x="-350" y="-22" width="700" height="44" rx="22" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            PENGUATAN TALUD MODERN &amp; PENATAAN KAWASAN • PURA UTAMA 100% UTUH
          </text>
        </g>

        {/* 4. ORGANIZED HERITAGE ACCESS AVENUE WITH BALI ELECTRIC SHUTTLE BUS (Y = 1525..1700) */}
        <rect x="0" y="1525" width={VIDEO_WIDTH} height="175" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={`brd-${i}`} x={i * 175 + 25} y="1605" width="90" height="8" rx="3" fill="#facc15" opacity="0.55" />
        ))}

        {/* Forward-Moving Bali Heritage Electric Shuttle Bus Gliding Left -> Right */}
        <g id="baliElectricShuttle" transform={`translate(${shuttleX}, 1492)`}>
          <polygon points="298,74 420,46 420,104 298,90" fill="url(#shuttleBeam)" />
          <rect x="0" y="10" width="302" height="90" rx="14" fill="#fef3c7" stroke="#78350f" strokeWidth="3.5" />
          <rect x="0" y="64" width="302" height="20" fill="#15803d" />
          <rect x="0" y="84" width="302" height="6" fill="#facc15" />
          {[22, 80, 138, 196].map((wx, i) => (
            <rect key={`sw-${i}`} x={wx} y="22" width="46" height="32" rx="4" fill="#fef08a" stroke="#451a03" strokeWidth="2" />
          ))}
          <path d="M 252 22 L 290 22 Q 296 22 296 54 L 252 54 Z" fill="#bae6fd" stroke="#451a03" strokeWidth="2" />
          <circle cx="296" cy="76" r="5.5" fill="#fef08a" />
          {/* Clockwise Rotating Wheels */}
          <g transform={`translate(70, 102) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="21" fill="#020617" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-12" y1="0" x2="12" y2="0" stroke="#94a3b8" strokeWidth="3" />
          </g>
          <g transform={`translate(232, 102) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="21" fill="#020617" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-12" y1="0" x2="12" y2="0" stroke="#94a3b8" strokeWidth="3" />
          </g>
        </g>

        {/* 5. Foreground Dark Promenade Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="PELESTARIAN WARISAN BALI"
          title="LESTARI LINTAS GENERASI"
          chips={[
            { label: "Penguatan", value: "Talud Lereng Modern", color: "#facc15" },
            { label: "Penataan", value: "Kawasan Terpadu", color: "#38bdf8" },
            { label: "Pura Utama", value: "100% Autentik & Utuh", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Crowd of Balinese Elders, Visitors & Conservation Engineers */}
      <BesakihFigure x={100} footY={1708} scale={0.145} pose="proud" face="confident" accessory="headband" />
      <BesakihFigure x={225} footY={1708} scale={0.148} pose="point_forward" face="confident" accessory="hard_hat" />
      <BesakihFigure x={355} footY={1708} scale={0.142} pose="proud" face="confident" accessory="headband" />
      <BesakihFigure x={485} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="none" />
      <BesakihFigure x={620} footY={1708} scale={0.146} pose="proud" face="confident" accessory="hard_hat" flipX />
      <BesakihFigure x={755} footY={1708} scale={0.15} pose="point_forward" face="confident" accessory="headband" flipX />
      <BesakihFigure x={880} footY={1708} scale={0.144} pose="proud" face="confident" accessory="none" flipX />
      <BesakihFigure x={985} footY={1708} scale={0.146} pose="proud" face="confident" accessory="headband" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (TimeForge Style / The Architales)
// ----------------------------------------------------------------------------
export const PuraBesakihExplainer: React.FC = () => {
  return (
    <TimeForgeSceneShell
      narrationFile="audio/pura_besakih_narasi.mp3"
      subtitleWords={subtitlesData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="INDONESIA • KARANGASEM, BALI"
      badgeTitle="PURA BESAKIH"
      bgmVolume={0.15}
      sfxLayer={
        <>
          {/* Scene 1: Sacred Besakih complex reveal */}
          <SceneSfxCue from={25} sfx="stamp" volume={0.38} />

          {/* Scene 2: Stepped terrace drainage highlight */}
          <SceneSfxCue from={SCENE_2_START + 25} sfx="stamp" volume={0.4} />

          {/* Scene 3: Traditional timber pegging & ijuk thatching craft */}
          <SceneSfxCue from={SCENE_3_START + 20} sfx="construction" durationInFrames={145} volume={0.46} />
          <SceneSfxCue from={SCENE_3_START + 230} sfx="stamp" volume={0.38} />

          {/* Scene 4: Mount Agung volcanic tremor & tectonic earthquake simulation */}
          <SceneSfxCue from={SCENE_4_START + 55} sfx="earthquake" durationInFrames={170} volume={0.58} />

          {/* Scene 5: Bali electric heritage shuttle gliding past Besakih */}
          <VehicleSfxCue from={SCENE_5_START + 30} kind="car_pass" durationInFrames={110} volume={0.42} />
          <SceneSfxCue from={SCENE_5_START + 240} sfx="stamp" volume={0.38} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped cleanly in <Sequence> for exact local frame sync */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1SejarahWarmadewa />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2TataRuangBerundak />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3KonstruksiMeru />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4SimulasiGempaVulkanik />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5PelestarianTalud />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
