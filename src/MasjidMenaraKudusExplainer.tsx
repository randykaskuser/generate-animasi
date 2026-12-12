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
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
} from "./components/timeforge/TimeForgeTemplates";
import type { KineticWord } from "./components/timeforge/KineticSubtitle";
import subtitleData from "../content/menara-kudus/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 391; // 0..391
const SCENE_2_START = 391;
const SCENE_2_DUR = 483; // 391..874
const SCENE_3_START = 874;
const SCENE_3_DUR = 346; // 874..1220
const SCENE_4_START = 1220;
const SCENE_4_DUR = 367; // 1220..1587
const SCENE_5_START = 1587;
const SCENE_5_DUR = 368; // 1587..1955
const SCENE_6_START = 1955;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1955..2357

// ----------------------------------------------------------------------------
// PROPORTIONAL HUMAN FIGURE WRAPPER (1000x1600 Stickman -> scale 0.13..0.16)
// ----------------------------------------------------------------------------
const KudusFigure: React.FC<{
  x: number;
  footY?: number;
  scale?: number;
  accessory?: "turban" | "headband" | "hard_hat" | "none";
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  flipX?: boolean;
}> = ({
  x,
  footY = 1710,
  scale = 0.145,
  accessory = "none",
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
// SHARED KUDUS TWILIGHT ARCHITECTURAL BACKDROP & COURTYARD FLOOR (Y >= 1705)
// ----------------------------------------------------------------------------
const KudusHeritageBackdrop: React.FC<{ duskWarmth?: number }> = ({
  duskWarmth = 0.5,
}) => (
  <g>
    <defs>
      <linearGradient id="mkSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#090d16" />
        <stop offset="55%" stopColor={duskWarmth > 0.6 ? "#271a18" : "#151c2c"} />
        <stop offset="100%" stopColor={duskWarmth > 0.6 ? "#451a03" : "#292524"} />
      </linearGradient>
      <linearGradient id="terracottaBrick" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#9a3412" />
        <stop offset="48%" stopColor="#c2410c" />
        <stop offset="100%" stopColor="#7c2d12" />
      </linearGradient>
      <linearGradient id="terracottaLight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ea580c" />
        <stop offset="100%" stopColor="#9a3412" />
      </linearGradient>
    </defs>

    {/* Twilight Sky */}
    <rect x="0" y="0" width="1080" height="1705" fill="url(#mkSky)" />

    {/* Blueprint Structural Grid */}
    {Array.from({ length: 10 }).map((_, idx) => (
      <line
        key={`mkvg-${idx}`}
        x1={idx * 108}
        y1="0"
        x2={idx * 108}
        y2="1705"
        stroke="rgba(251, 146, 60, 0.05)"
        strokeWidth="1.5"
      />
    ))}
    {Array.from({ length: 14 }).map((_, idx) => (
      <line
        key={`mkhg-${idx}`}
        x1="0"
        y1={idx * 120}
        x2="1080"
        y2={idx * 120}
        stroke="rgba(251, 146, 60, 0.05)"
        strokeWidth="1.5"
      />
    ))}

    {/* Distant Mount Muria Silhouette */}
    <path
      d="M 0 1320 Q 190 1185 380 1275 T 760 1235 T 1080 1300 L 1080 1705 L 0 1705 Z"
      fill="rgba(15, 23, 42, 0.65)"
    />

    {/* Tropical Courtyard Banyan & Coconut Silhouettes */}
    <g opacity="0.55">
      <rect x="64" y="1390" width="18" height="315" fill="#1c1917" />
      <circle cx="72" cy="1340" r="82" fill="#14532d" />
      <circle cx="32" cy="1370" r="56" fill="#166534" />
      <rect x="995" y="1405" width="18" height="300" fill="#1c1917" />
      <circle cx="1004" cy="1360" r="78" fill="#14532d" />
    </g>

    {/* Compact Red Brick Perimeter Wall & Stone Courtyard Floor (Y = 1705..1920) */}
    <rect x="0" y="1685" width="1080" height="20" fill="#9a3412" />
    <rect x="0" y="1705" width="1080" height="215" fill="#1c1917" />
    {Array.from({ length: 12 }, (_, i) => (
      <line
        key={`tile-${i}`}
        x1={i * 95}
        y1="1705"
        x2={i * 95 - 30}
        y2="1920"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="2"
      />
    ))}
    <line x1="0" y1="1705" x2="1080" y2="1705" stroke="#fb923c" strokeWidth="3" />
  </g>
);

// ----------------------------------------------------------------------------
// REALISTIC ICONIC MENARA KUDUS (18 METER TERRACOTTA CANDI-MOSQUE TOWER)
// Positioned neatly from bottom footY (1705) up to mustaka finial (~510)
// ----------------------------------------------------------------------------
const MenaraKudusTower: React.FC<{
  cx?: number;
  baseY?: number;
  scale?: number;
  highlightZone?: "none" | "kaki" | "badan" | "puncak" | "all";
  cutawayTop?: boolean;
}> = ({
  cx = 540,
  baseY = 1705,
  scale = 1,
  highlightZone = "none",
  cutawayTop = false,
}) => {
  const frame = useCurrentFrame();
  const pulse = 0.72 + Math.sin(frame * 0.14) * 0.28;

  // Embedded Chinese Ming-style blue-white ceramic plate medallions on tower shaft
  const plates = [
    { x: -78, y: -575 },
    { x: 0, y: -595 },
    { x: 78, y: -575 },
    { x: -72, y: -695 },
    { x: 72, y: -695 },
    { x: -64, y: -815 },
    { x: 0, y: -835 },
    { x: 64, y: -815 },
  ];

  return (
    <g transform={`translate(${cx}, ${baseY}) scale(${scale})`}>
      {/* 1. KAKI MENARA (Stepped Majapahit Brick Plinth + Narrow Steep Stairway) */}
      <g
        stroke={highlightZone === "kaki" || highlightZone === "all" ? "#facc15" : "#431407"}
        strokeWidth={highlightZone === "kaki" ? 4.5 : 3}
      >
        {/* Lowest Wide Plinth */}
        <rect x="-215" y="-65" width="430" height="65" fill="url(#terracottaBrick)" />
        {/* Middle Stepped Terrace */}
        <rect x="-185" y="-155" width="370" height="90" fill="url(#terracottaBrick)" />
        {/* Upper Plinth Lotus Moulding */}
        <rect x="-155" y="-265" width="310" height="110" fill="url(#terracottaLight)" />
        {/* Horizontal Majapahit Terracotta Belt Cornices */}
        <rect x="-195" y="-170" width="390" height="18" fill="#ea580c" />
        <rect x="-165" y="-282" width="330" height="20" fill="#ea580c" />
        {/* Corner Antefix Ornaments */}
        {[-175, 175].map((ax, idx) => (
          <polygon
            key={`ant-${idx}`}
            points={`${ax - 18},-170 ${ax},-210 ${ax + 18},-170`}
            fill="#c2410c"
          />
        ))}
        {/* Carved Pilasters on Kaki */}
        {[-120, -68, 68, 120].map((px, idx) => (
          <rect key={`kp-${idx}`} x={px - 10} y="-248" width="20" height="72" fill="#7c2d12" />
        ))}
        {/* Narrow Steep Central Stone Staircase & Portal */}
        <polygon points="-46,0 -34,-265 34,-265 46,0" fill="#475569" />
        {Array.from({ length: 12 }, (_, s) => (
          <line
            key={`st-${s}`}
            x1={-42 + s * 0.8}
            y1={-15 - s * 20}
            x2={42 - s * 0.8}
            y2={-15 - s * 20}
            stroke="#94a3b8"
            strokeWidth="3"
          />
        ))}
        <rect x="-26" y="-345" width="52" height="82" rx="4" fill="#1c1917" stroke="#ea580c" strokeWidth="3" />
      </g>

      {/* 2. BADAN MENARA (Tapering Terracotta Shaft + Carved Niches + Porcelain Plates) */}
      <g
        stroke={highlightZone === "badan" || highlightZone === "all" ? "#facc15" : "#431407"}
        strokeWidth={highlightZone === "badan" ? 4.5 : 3}
      >
        <polygon points="-132,-282 132,-282 108,-915 -108,-915" fill="url(#terracottaBrick)" />
        {/* Sculpted Horizontal Terracotta Tiers */}
        {[-385, -495, -635, -755, -875].map((ty, idx) => {
          const halfW = 128 - idx * 4.5;
          return (
            <rect
              key={`tier-${idx}`}
              x={-halfW}
              y={ty}
              width={halfW * 2}
              height="16"
              fill="#ea580c"
            />
          );
        })}

        {/* Brick Masonry Relief Vertical Pilasters */}
        {[-88, -44, 44, 88].map((px, idx) => (
          <rect
            key={`pil-${idx}`}
            x={px - 8}
            y="-870"
            width="16"
            height="575"
            fill="rgba(67, 20, 7, 0.35)"
            stroke="none"
          />
        ))}

        {/* Deep Sacred Brick Niche (Relung Tengah) */}
        <rect x="-30" y="-565" width="60" height="105" rx="4" fill="#431407" />
        <polygon points="-36,-565 0,-608 36,-565" fill="#ea580c" />

        {/* Embedded Blue-and-White Antique Porcelain Plates */}
        {plates.map((p, idx) => (
          <g key={`plate-${idx}`} transform={`translate(${p.x}, ${p.y})`}>
            <circle cx="0" cy="0" r="18" fill="#f8fafc" stroke="#1e3a8a" strokeWidth="2.5" />
            <circle cx="0" cy="0" r="11" fill="none" stroke="#2563eb" strokeWidth="2" />
            <circle cx="0" cy="0" r="4" fill="#1d4ed8" />
          </g>
        ))}
      </g>

      {/* 3. LOTENG BEDUG (4 Carved Jati Columns + Suspended Bedug Drum) & ATAP TAJUG */}
      <g
        stroke={highlightZone === "puncak" || highlightZone === "all" ? "#facc15" : "#431407"}
        strokeWidth={highlightZone === "puncak" ? 4.5 : 3}
      >
        {/* Corbeled Upper Gallery Balcony Platform */}
        <polygon points="-130,-915 130,-915 142,-955 -142,-955" fill="#ea580c" />
        <rect x="-136" y="-985" width="272" height="32" fill="#78350f" />

        {/* 4 Sokoguru Jati Timber Columns Holding Tajug Roof */}
        {[-106, -42, 42, 106].map((jx, idx) => (
          <rect key={`jt-${idx}`} x={jx - 8} y="-1082" width="16" height="102" fill="#451a03" />
        ))}

        {/* Warm Lantern & Suspended Bedug Drum Inside Upper Loft */}
        <rect
          x="-98"
          y="-1080"
          width="196"
          height="95"
          fill={cutawayTop ? "rgba(254, 240, 138, 0.28)" : "rgba(251, 191, 36, 0.22)"}
          stroke="none"
        />
        <line x1="-28" y1="-1078" x2="-28" y2="-1040" stroke="#facc15" strokeWidth="3" />
        <line x1="28" y1="-1078" x2="28" y2="-1040" stroke="#facc15" strokeWidth="3" />
        <ellipse cx="0" cy="-1026" rx="44" ry="18" fill="#7c2d12" stroke="#f59e0b" strokeWidth="2.5" />
        <ellipse cx="40" cy="-1026" rx="8" ry="16" fill="#fef3c7" stroke="#7c2d12" strokeWidth="2" />

        {/* Two-Tier Javanese Tajug Shingle Pyramid Roof */}
        <polygon points="-164,-1082 164,-1082 115,-1145 -115,-1145" fill="#78350f" />
        <polygon points="-124,-1138 124,-1138 0,-1215" fill="#9a3412" />
        {/* Roof Mustaka Crown Finial */}
        <rect x="-10" y="-1235" width="20" height="22" fill="#eab308" />
        <polygon points="-14,-1235 14,-1235 0,-1268" fill="#facc15" />
      </g>

      {/* Highlight Glow Outline when Zone Focused */}
      {highlightZone !== "none" && (
        <ellipse
          cx="0"
          cy={
            highlightZone === "kaki"
              ? -145
              : highlightZone === "badan"
              ? -610
              : -1085
          }
          rx={highlightZone === "kaki" ? 235 : 175}
          ry={highlightZone === "badan" ? 310 : 120}
          fill="none"
          stroke="#facc15"
          strokeWidth="4"
          strokeDasharray="12 8"
          opacity={pulse}
        />
      )}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: IKON MENARA BATA MERAH 18 METER & AKULTURASI JAWA-ISLAM
// ----------------------------------------------------------------------------
const Scene1IconicMenara: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed pop-in so CoverBadge frames 0..57 remain clear twilight sky
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const rulerProg = interpolate(frame, [62, 195], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const towerHeightPx = 1140 * rulerProg;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <KudusHeritageBackdrop duskWarmth={0.7} />

        {/* Left Mosque Hall with Javanese 3-Tier Atap Tumpang Silhouette */}
        <g transform="translate(215, 1705)" opacity="0.92">
          <rect x="-175" y="-165" width="350" height="165" fill="#292524" stroke="#9a3412" strokeWidth="3" />
          <polygon points="-205,-165 205,-165 155,-230 -155,-230" fill="#7c2d12" stroke="#431407" strokeWidth="3" />
          <polygon points="-162,-225 162,-225 105,-288 -105,-288" fill="#9a3412" stroke="#431407" strokeWidth="3" />
          <polygon points="-112,-283 112,-283 0,-355" fill="#c2410c" stroke="#431407" strokeWidth="3" />
          <circle cx="0" cy="-366" r="10" fill="#facc15" />
        </g>

        {/* Right Majapahit Candi Bentar Split Brick Gate Silhouette */}
        <g transform="translate(865, 1705)" opacity="0.92">
          <polygon points="-115,0 -35,0 -35,-245 -90,-245" fill="url(#terracottaBrick)" stroke="#431407" strokeWidth="3" />
          <polygon points="35,0 115,0 90,-245 35,-245" fill="url(#terracottaBrick)" stroke="#431407" strokeWidth="3" />
          <polygon points="-98,-245 -35,-245 -65,-315" fill="#ea580c" stroke="#431407" strokeWidth="3" />
          <polygon points="35,-245 98,-245 65,-315" fill="#ea580c" stroke="#431407" strokeWidth="3" />
        </g>

        {/* Hero 18-Meter Menara Kudus Centered */}
        <MenaraKudusTower cx={540} baseY={1705} scale={0.95} />

        {/* Live 18-Meter Engineering Height Dimension Ruler */}
        <g opacity={rulerProg > 0.05 ? 1 : 0}>
          <line
            x1="808"
            y1={1705}
            x2="808"
            y2={1705 - towerHeightPx}
            stroke="#facc15"
            strokeWidth="4"
            strokeDasharray="10 6"
          />
          <line x1="788" y1="1705" x2="828" y2="1705" stroke="#facc15" strokeWidth="4" />
          <line
            x1="788"
            y1={1705 - towerHeightPx}
            x2="828"
            y2={1705 - towerHeightPx}
            stroke="#facc15"
            strokeWidth="4"
          />
          <rect x="838" y={1705 - towerHeightPx / 2 - 34} width="185" height="68" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="930" y={1705 - towerHeightPx / 2 - 4} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#94a3b8">
            TINGGI MENARA
          </text>
          <text x="930" y={1705 - towerHeightPx / 2 + 22} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#facc15">
            {(18 * rulerProg).toFixed(1)} METER
          </text>
        </g>
      </svg>

      {/* Proportional Pilgrims & Historians in Courtyard */}
      <KudusFigure x={165} scale={0.14} accessory="turban" pose="proud" />
      <KudusFigure x={295} scale={0.135} accessory="none" pose="point_forward" />
      <KudusFigure x={775} scale={0.14} accessory="none" pose="proud" flipX />

      {/* Z-TOP Info Card (Hidden until Frame 58 Behind CoverBadge) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <TimeForgeTopInfoCard
            category="CAGAR BUDAYA NUSANTARA"
            title="MASJID MENARA KUDUS (1549 M)"
            chips={[
              { label: "LOKASI", value: "Kudus, Jawa Tengah" },
              { label: "TINGGI MENARA", value: "18 Meter Bata Merah", color: "#fb923c" },
              { label: "AKULTURASI", value: "Islam & Jawa-Hindu", color: "#4ade80" },
            ]}
            accentColor="#fb923c"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: SEJARAH 1549 M / 956 H — SUNAN KUDUS & BATU PERTAMA BAITUL MAQDIS
// ----------------------------------------------------------------------------
const Scene2HistoryBaitulMaqdis: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const stoneDrop = interpolate(frame, [30, 130], [-210, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const routeDraw = interpolate(frame, [160, 290], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const blueprintFade = interpolate(frame, [280, 420], [0, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <KudusHeritageBackdrop duskWarmth={0.85} />

        {/* Architectural Route Arc Linking Baitul Maqdis -> Kudus Directly in Open Sky */}
        <g transform="translate(90, 495)">
          <rect x="170" y="-12" width="560" height="44" rx="14" fill="rgba(15, 23, 42, 0.88)" stroke="#ea580c" strokeWidth="2.5" />
          <text x="450" y="16" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fde047">
            JEJAK BATU PERTAMA (956 H / 1549 M)
          </text>

          {/* Dashed Curved Maritime Arc Across Twilight Sky */}
          <path
            d="M 145 145 Q 450 55 755 145"
            fill="none"
            stroke="#fb923c"
            strokeWidth="5"
            strokeDasharray="10 8"
            pathLength={1}
            strokeDashoffset={1 - routeDraw}
          />
          <circle cx="145" cy="145" r="15" fill="#facc15" stroke="#431407" strokeWidth="3" />
          <rect x="45" y="168" width="200" height="54" rx="12" fill="rgba(15, 23, 42, 0.9)" stroke="#facc15" strokeWidth="2" />
          <text x="145" y="191" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#ffffff">
            BAITUL MAQDIS
          </text>
          <text x="145" y="212" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="700" fill="#cbd5e1">
            Batu Prasasti Asli
          </text>

          <circle cx="755" cy="145" r="15" fill="#4ade80" stroke="#431407" strokeWidth="3" />
          <rect x="645" y="168" width="220" height="54" rx="12" fill="rgba(15, 23, 42, 0.9)" stroke="#4ade80" strokeWidth="2" />
          <text x="755" y="191" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#ffffff">
            KUDUS, JAWA TENGAH
          </text>
          <text x="755" y="212" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="700" fill="#facc15">
            Didirikan Sunan Kudus
          </text>
        </g>

        {/* Future Menara Ghost Blueprint Wireframe Rising Above Foundation */}
        <g opacity={blueprintFade}>
          <polygon points="410,1640 670,1640 620,960 460,960" fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="10 8" />
          <polygon points="420,960 660,960 540,810" fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="10 8" />
        </g>

        {/* Stepped Masonry Foundation Trench & Glowing Baitul Maqdis Foundation Stone */}
        <rect x="330" y="1645" width="420" height="60" fill="#44403c" stroke="#ea580c" strokeWidth="3" />
        <g transform={`translate(540, ${1595 + stoneDrop})`}>
          <rect x="-105" y="-42" width="210" height="84" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="4" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#78350f">
            BATU BAITUL MAQDIS
          </text>
          <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#dc2626">
            956 H / 1549 M
          </text>
        </g>
      </svg>

      {/* Sunan Kudus (Ja'far Shadiq) & Javanese Craftsmen Around Foundation */}
      <KudusFigure x={245} scale={0.16} accessory="turban" pose="point_forward" />
      <KudusFigure x={805} scale={0.15} accessory="headband" pose="proud" flipX />
      <KudusFigure x={930} scale={0.145} accessory="none" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="SEJARAH PENDIRIAN"
          title="SUNAN KUDUS • JA'FAR SHADIQ"
          chips={[
            { label: "TAHUN BERDIRI", value: "1549 M (956 Hijriah)", color: "#facc15" },
            { label: "BATU PERTAMA", value: "Dari Baitul Maqdis" },
            { label: "SPIRIT DAKWAH", value: "Akulturasi Majapahit", color: "#4ade80" },
          ]}
          accentColor="#facc15"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: ANATOMI 3 TINGKAT MENARA, PIRING KERAMIK & LOTENG BEDUG TAJUG
// ----------------------------------------------------------------------------
const Scene3TowerAnatomy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const activeZone: "kaki" | "badan" | "puncak" =
    frame < 120 ? "kaki" : frame < 235 ? "badan" : "puncak";

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <KudusHeritageBackdrop duskWarmth={0.55} />

        <MenaraKudusTower
          cx={655}
          baseY={1705}
          scale={0.94}
          highlightZone={activeZone}
          cutawayTop={activeZone === "puncak"}
        />

        {/* Sequential Left-Side Blueprint Callouts Aligned to Each Architectural Tier */}
        {/* Zone 3: Puncak Tajug & Bedug */}
        <g transform="translate(48, 560)" opacity={activeZone === "puncak" ? 1 : 0.45}>
          <rect x="0" y="0" width="380" height="145" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth={activeZone === "puncak" ? 4 : 2} />
          <text x="20" y="34" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            ③ LOTENG BEDUG &amp; ATAP TAJUG
          </text>
          <text x="20" y="68" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#ffffff">
            • Ditopang 4 tiang kayu jati
          </text>
          <text x="20" y="96" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#cbd5e1">
            • Menyimpan bedug penanda waktu
          </text>
          <text x="20" y="124" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#cbd5e1">
            • Atap limas sirap khas Jawa
          </text>
          <line x1="380" y1="72" x2="475" y2="95" stroke="#facc15" strokeWidth="3" />
        </g>

        {/* Zone 2: Badan Menara & Piring Porselen */}
        <g transform="translate(48, 965)" opacity={activeZone === "badan" ? 1 : 0.45}>
          <rect x="0" y="0" width="380" height="165" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth={activeZone === "badan" ? 4 : 2} />
          <text x="20" y="34" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
            ② BADAN BATA &amp; KERAMIK KUNO
          </text>
          <text x="20" y="68" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#ffffff">
            • Terakota merah bermotif pilaster
          </text>
          <text x="20" y="96" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#cbd5e1">
            • Hiasan 32 piring porselen antik
          </text>
          <text x="20" y="124" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#cbd5e1">
            • Relung suci di tengah fasad
          </text>
          <line x1="380" y1="82" x2="495" y2="115" stroke="#38bdf8" strokeWidth="3" />
        </g>

        {/* Zone 1: Kaki Berundak Ala Candi */}
        <g transform="translate(48, 1380)" opacity={activeZone === "kaki" ? 1 : 0.45}>
          <rect x="0" y="0" width="380" height="145" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#fb923c" strokeWidth={activeZone === "kaki" ? 4 : 2} />
          <text x="20" y="34" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fb923c">
            ① KAKI BERUNDAK ALA CANDI
          </text>
          <text x="20" y="68" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#ffffff">
            • Pondasi berjenjang gaya Majapahit
          </text>
          <text x="20" y="96" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#cbd5e1">
            • Tangga batu sempit menuju menara
          </text>
          <text x="20" y="124" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#cbd5e1">
            • Pelipit padma &amp; ukiran terakota
          </text>
          <line x1="380" y1="72" x2="435" y2="105" stroke="#fb923c" strokeWidth="3" />
        </g>
      </svg>

      <KudusFigure x={145} scale={0.145} accessory="none" pose="point_forward" />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="ANATOMI ARSITEKTUR"
          title="3 BAGIAN MENARA KUDUS (18 M)"
          chips={[
            { label: "BAGIAN KAKI", value: "Berundak Ala Candi", color: "#fb923c" },
            { label: "BAGIAN BADAN", value: "32 Piring Porselen", color: "#38bdf8" },
            { label: "PUNCAK LOTENG", value: "Atap Tajug 4 Tiang Jati", color: "#facc15" },
          ]}
          accentColor="#38bdf8"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: TEKNIK KONSTRUKSI UNIK — SISTEM GOSOK (KOSOD) TANPA SEMEN
// ----------------------------------------------------------------------------
const Scene4KosodTechnique: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Phase 1 (0..185): Brick-on-brick horizontal rubbing with water!
  // Phase 2 (185..367): Bricks lock airtight with zero mortar gap (0 mm)
  const lockPhase = interpolate(frame, [185, 235], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rubShiftX = (1 - lockPhase) * Math.sin(frame * 0.42) * 38;
  const upperBrickY = interpolate(lockPhase, [0, 1], [-18, 0]);
  const waterDropY = ((frame * 5) % 90) * (1 - lockPhase);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <KudusHeritageBackdrop duskWarmth={0.75} />

        {/* Live Mason Terracotta Wall Built Using Kosod Method Below */}
        <g transform="translate(210, 1345)">
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4].map((col) => {
              const bx = col * 130 + (row % 2 === 0 ? 0 : 32);
              const by = 290 - row * 52;
              return (
                <rect
                  key={`kb-${row}-${col}`}
                  x={bx}
                  y={by}
                  width="128"
                  height="50"
                  fill={col % 2 === 0 ? "#c2410c" : "#9a3412"}
                  stroke="#431407"
                  strokeWidth="2.5"
                />
              );
            }),
          )}
        </g>

        {/* Bamboo & Teak Construction Scaffolding Around Terracotta Wall */}
        <g opacity="0.72">
          <rect x="175" y="1020" width="16" height="685" fill="#78350f" />
          <rect x="890" y="1020" width="16" height="685" fill="#78350f" />
          <rect x="160" y="1330" width="760" height="14" fill="#92400e" />
        </g>

        {/* Open-Sky Engineering Zoom: Kosod Brick Grinding & Molecular Clay Bond */}
        <g transform="translate(540, 865)">
          <rect x="-295" y="-345" width="590" height="82" rx="16" fill="rgba(15, 23, 42, 0.9)" stroke="#fb923c" strokeWidth="3" />
          <text x="0" y="-310" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#facc15">
            TEKNIK KOSOD: BATA DIGOSOK TANPA SEMEN
          </text>
          <text x="0" y="-280" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="700" fill="#cbd5e1">
            Pori bata diratakan + dibasahi air → sari tanah liat merekat permanen
          </text>

          {/* Animated Water Droplets Applied Between Bricks */}
          {lockPhase < 0.95 && (
            <g opacity={1 - lockPhase}>
              {[-130, 0, 130].map((wx, idx) => (
                <g key={`wd-${idx}`} transform={`translate(${wx}, ${-150 + waterDropY})`}>
                  <path d="M 0 -14 Q 10 0 0 12 Q -10 0 0 -14 Z" fill="#38bdf8" />
                </g>
              ))}
              <rect x="-325" y="-235" width="215" height="44" rx="10" fill="#0369a1" stroke="#38bdf8" strokeWidth="2.5" />
              <text x="-217" y="-207" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#e0f2fe">
                💧 Bantuan Air Bersih
              </text>
            </g>
          )}

          {/* Upper Rubbing Brick */}
          <g transform={`translate(${rubShiftX}, ${upperBrickY})`}>
            <rect x="-245" y="-125" width="490" height="122" rx="8" fill="#ea580c" stroke="#fed7aa" strokeWidth="4" />
            <text x="0" y="-56" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#ffffff">
              BATA MERAH TERAKOTA ATAS
            </text>
            {/* Bidirectional Rubbing Arrows */}
            {lockPhase < 0.8 && (
              <g opacity={1 - lockPhase}>
                <path d="M -310 -65 L -265 -65" stroke="#facc15" strokeWidth="5" />
                <polygon points="-325,-65 -302,-78 -302,-52" fill="#facc15" />
                <path d="M 265 -65 L 310 -65" stroke="#facc15" strokeWidth="5" />
                <polygon points="325,-65 302,-78 302,-52" fill="#facc15" />
              </g>
            )}
          </g>

          {/* Glowing Natural Clay Slurry Interface Line */}
          <rect
            x="-255"
            y="-4"
            width="510"
            height={lockPhase > 0.7 ? "8" : "12"}
            rx="4"
            fill={lockPhase > 0.7 ? "#4ade80" : "#38bdf8"}
          />

          {/* Stationary Lower Brick */}
          <rect x="-245" y="6" width="490" height="122" rx="8" fill="#9a3412" stroke="#fdba74" strokeWidth="4" />
          <text x="0" y="75" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#ffffff">
            BATA MERAH TERAKOTA BAWAH
          </text>

          {/* Comparison Badges Below Bricks */}
          <g transform="translate(-220, 215)">
            <rect x="-195" y="-42" width="390" height="108" rx="14" fill="rgba(30, 41, 59, 0.9)" stroke="#4ade80" strokeWidth="3" />
            <text x="0" y="-12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
              ✓ HASIL TEKNIK KOSOD
            </text>
            <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#ffffff">
              Celah 0 mm • Tanpa Semen Kapur
            </text>
            <text x="0" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#94a3b8">
              Tahan air hujan &amp; getaran 500 tahun
            </text>
          </g>

          <g transform="translate(220, 215)">
            <rect x="-195" y="-42" width="390" height="108" rx="14" fill="rgba(30, 41, 59, 0.9)" stroke="#f59e0b" strokeWidth="3" />
            <text x="0" y="-12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
              ★ RAHASIA PEREKAT ALAMI
            </text>
            <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#ffffff">
              Gesekan Mengeluarkan Sari Liat
            </text>
            <text x="0" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#94a3b8">
              Mengikat kristal lempung sekuat batu
            </text>
          </g>
        </g>
      </svg>

      {/* Proportional Brick Masons at Scaffolding Base */}
      <KudusFigure x={135} scale={0.145} accessory="headband" pose="lunge_action" />
      <KudusFigure x={940} scale={0.145} accessory="none" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TEKNIK KONSTRUKSI TRADISIONAL"
          title="SISTEM GOSOK (KOSOD) TANPA SEMEN"
          chips={[
            { label: "BAHAN PEREKAT", value: "Tanpa Semen / Kapur" },
            { label: "METODE", value: "Gosok Bata + Air", color: "#38bdf8" },
            { label: "KETAHANAN", value: "Kokoh Hampir 5 Abad", color: "#4ade80" },
          ]}
          accentColor="#fb923c"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: STRUKTUR ATAP TUMPANG BERSUSUN & GERBANG PADURAKSA MAJAPAHIT
// ----------------------------------------------------------------------------
const Scene5AtapTumpangAndPaduraksa: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const breezeDash = -(frame * 3.5) % 80;
  const subtleSwayDeg = Math.sin(frame * 0.16) * 1.1;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <KudusHeritageBackdrop duskWarmth={0.65} />

        {/* Cross-Section Structural Diagram of Masjid Utama Atap Tumpang Tiga (Left-Center) */}
        <g transform={`translate(390, 1705) rotate(${subtleSwayDeg * 0.35})`}>
          {/* Stone Umpak Flexible Base Plinths Under Teak Pillars */}
          {[-220, -90, 90, 220].map((px, idx) => (
            <g key={`col-${idx}`}>
              <polygon points={`${px - 22},0 ${px + 22},0 ${px + 14},-34 ${px - 14},-34`} fill="#64748b" stroke="#0f172a" strokeWidth="2.5" />
              {/* Solid Javanese Teakwood Columns (Sokoguru) */}
              <rect
                x={px - 11}
                y={Math.abs(px) < 120 ? -520 : -340}
                width="22"
                height={Math.abs(px) < 120 ? 486 : 306}
                fill="#78350f"
                stroke="#451a03"
                strokeWidth="2.5"
              />
            </g>
          ))}

          {/* Timber Cross Beams (Blandar & Tumpang Sari) */}
          <rect x="-250" y="-352" width="500" height="22" fill="#451a03" stroke="#9a3412" strokeWidth="2" />
          <rect x="-125" y="-532" width="250" height="24" fill="#451a03" stroke="#9a3412" strokeWidth="2" />

          {/* Atap Tumpang Tier 1 (Bottom Broad Pyramid) */}
          <polygon points="-320,-335 320,-335 235,-445 -235,-445" fill="#9a3412" stroke="#431407" strokeWidth="4" />
          {/* Atap Tumpang Tier 2 (Middle Overlapping Roof) */}
          <polygon points="-255,-455 255,-455 165,-565 -165,-565" fill="#c2410c" stroke="#431407" strokeWidth="4" />
          {/* Atap Tumpang Tier 3 (Top Crown Tajug) */}
          <polygon points="-185,-575 185,-575 0,-715" fill="#ea580c" stroke="#431407" strokeWidth="4" />
          {/* Golden Mustaka Finial */}
          <circle cx="0" cy="-732" r="14" fill="#facc15" />
          <polygon points="-8,-745 8,-745 0,-775" fill="#fde047" />

          {/* Tropical Cooling Cross-Ventilation Airflow Arrows Through Tier Gaps */}
          {[-450, -570].map((ay, idx) => (
            <g key={`air-${idx}`}>
              <path
                d={`M -290 ${ay + 40} Q 0 ${ay - 18} 290 ${ay + 40}`}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="4"
                strokeDasharray="16 14"
                strokeDashoffset={breezeDash}
              />
            </g>
          ))}

          <rect x="-175" y="-265" width="350" height="72" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="-235" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
            SOKOGURU JATI &amp; ATAP TUMPANG TIGA
          </text>
          <text x="0" y="-208" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#ffffff">
            Lentur Redam Getaran + Ventilasi Alami Sejuk
          </text>
        </g>

        {/* Right Sculpted Majapahit Paduraksa Archway Gate */}
        <g transform="translate(885, 1705)">
          <rect x="-135" y="-420" width="270" height="420" fill="url(#terracottaBrick)" stroke="#431407" strokeWidth="4" />
          <polygon points="-155,-420 155,-420 110,-525 -110,-525" fill="#c2410c" stroke="#431407" strokeWidth="4" />
          <polygon points="-120,-525 120,-525 0,-645" fill="#ea580c" stroke="#431407" strokeWidth="4" />
          {/* Tall Stepped Corbel Arch Opening */}
          <path d="M -52 0 L -52 -230 L -26 -285 L 0 -318 L 26 -285 L 52 -230 L 52 0 Z" fill="#0f172a" stroke="#fde047" strokeWidth="3" />
          <rect x="-120" y="25" width="240" height="40" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#fb923c" strokeWidth="2.5" />
          <text x="0" y="51" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fde047">
            GERBANG PADURAKSA KUNO
          </text>
        </g>
      </svg>

      <KudusFigure x={125} scale={0.14} accessory="turban" pose="proud" />
      <KudusFigure x={720} scale={0.14} accessory="none" pose="point_forward" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="STRUKTUR MASJID UTAMA"
          title="ATAP TUMPANG & GERBANG PADURAKSA"
          chips={[
            { label: "ATAP MASJID", value: "Tumpang Bersusun 3", color: "#fb923c" },
            { label: "PENYANGGA", value: "Tiang Kayu Jati + Umpak" },
            { label: "KEUNGGULAN", value: "Sejuk & Lentur Getaran", color: "#38bdf8" },
          ]}
          accentColor="#38bdf8"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: PEMUGARAN CAGAR BUDAYA, STABILITAS TANAH & UKIRAN BATA KUNO
// ----------------------------------------------------------------------------
const Scene6HeritageConservation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const scanY = interpolate((frame % 150) / 150, [0, 1], [620, 1590]);
  const radarPulse = 0.65 + Math.sin(frame * 0.2) * 0.35;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <KudusHeritageBackdrop duskWarmth={0.8} />

        {/* Subsurface Geotechnical Soil Monitoring Strip Directly Below Courtyard Floor */}
        <g transform="translate(0, 1712)">
          <rect x="330" y="18" width="420" height="72" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="3" />
          <line x1="365" y1="0" x2="365" y2="55" stroke="#38bdf8" strokeWidth="4" />
          <circle cx="365" cy="55" r="8" fill="#4ade80" opacity={radarPulse} />
          <line x1="715" y1="0" x2="715" y2="55" stroke="#38bdf8" strokeWidth="4" />
          <circle cx="715" cy="55" r="8" fill="#4ade80" opacity={radarPulse} />
          <text x="540" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
            SENSOR STABILITAS TANAH PONDASI: AMAN (0.1 MM)
          </text>
          <text x="540" y="72" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="700" fill="#cbd5e1">
            Pemantauan Pergerakan Tanah &amp; Drainase Hujan Bawah Permukaan
          </text>
        </g>

        {/* Menara Kudus Preserved Under Heritage Floodlights */}
        <MenaraKudusTower cx={540} baseY={1705} scale={0.94} highlightZone="all" />

        {/* Sweeping Conservation Laser Scan Line Across Brick Reliefs */}
        <line x1="335" y1={scanY} x2="745" y2={scanY} stroke="#38bdf8" strokeWidth="4" opacity="0.8" />

        {/* Conservation Checkpoints Flanking Menara */}
        <g transform="translate(48, 680)">
          <rect x="0" y="0" width="315" height="140" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3" />
          <text x="18" y="34" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
            ✓ KONTROL KELEMBAPAN
          </text>
          <text x="18" y="66" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="700" fill="#ffffff">
            Cegah lumut &amp; pelapukan
          </text>
          <text x="18" y="92" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="700" fill="#cbd5e1">
            bata terakota usia 475+ thn
          </text>
          <text x="18" y="118" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#4ade80">
            Status: Terakota Terlindungi
          </text>
        </g>

        <g transform="translate(718, 920)">
          <rect x="0" y="0" width="315" height="140" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="18" y="34" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            ✓ UKIRAN BATA KUNO
          </text>
          <text x="18" y="66" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="700" fill="#ffffff">
            Konservasi relief Majapahit
          </text>
          <text x="18" y="92" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="700" fill="#cbd5e1">
            &amp; 32 piring porselen asli
          </text>
          <text x="18" y="118" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#fde047">
            Cagar Budaya Nasional RI
          </text>
        </g>
      </svg>

      {/* Modern Indonesian Heritage Conservation Engineers */}
      <KudusFigure x={165} scale={0.145} accessory="hard_hat" pose="point_forward" />
      <KudusFigure x={915} scale={0.145} accessory="hard_hat" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="PEMUGARAN CAGAR BUDAYA"
          title="PELESTARIAN WARISAN ABAD KE-16"
          chips={[
            { label: "STABILITAS TANAH", value: "Pemantauan Pondasi Aktif", color: "#4ade80" },
            { label: "KONSERVASI BATA", value: "Jaga Kelembapan Terakota", color: "#38bdf8" },
            { label: "WARISAN BANGSA", value: "Ukiran Kuno Tetap Lestari", color: "#facc15" },
          ]}
          accentColor="#4ade80"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN COMPOSITION
// ----------------------------------------------------------------------------
export const MasjidMenaraKudusExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={25} durationInFrames={65} sfx="stamp" volume={0.45} />
      <SceneSfxCue from={435} durationInFrames={60} sfx="stamp" volume={0.5} />
      <SceneSfxCue from={920} durationInFrames={85} sfx="construction" volume={0.35} />
      <SceneSfxCue from={1245} durationInFrames={130} sfx="construction" volume={0.48} />
      <SceneSfxCue from={1435} durationInFrames={55} sfx="stamp" volume={0.45} />
      <SceneSfxCue from={1645} durationInFrames={95} sfx="construction" volume={0.32} />
      <SceneSfxCue from={2020} durationInFrames={65} sfx="stamp" volume={0.48} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/menara_kudus_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="ARSITEKTUR NUSANTARA"
      badgeTitle="MASJID MENARA KUDUS"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1IconicMenara />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2HistoryBaitulMaqdis />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3TowerAnatomy />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4KosodTechnique />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5AtapTumpangAndPaduraksa />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6HeritageConservation />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
