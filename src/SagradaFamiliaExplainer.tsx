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
import subtitleData from "../content/sagrada-familia/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 359; // 0..359
const SCENE_2_START = 359;
const SCENE_2_DUR = 352; // 359..711
const SCENE_3_START = 711;
const SCENE_3_DUR = 370; // 711..1081
const SCENE_4_START = 1081;
const SCENE_4_DUR = 406; // 1081..1487
const SCENE_5_START = 1487;
const SCENE_5_DUR = 318; // 1487..1805
const SCENE_6_START = 1805;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1805..2189

// ----------------------------------------------------------------------------
// PROPORTIONAL HUMAN FIGURE WRAPPER (1000x1600 Stickman -> scale 0.135..0.15)
// ----------------------------------------------------------------------------
const GaudiFigure: React.FC<{
  x: number;
  footY?: number;
  scale?: number;
  accessory?: "hard_hat" | "none";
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
// SHARED BARCELONA EIXAMPLE TWILIGHT SKYLINE & COMPACT PLAZA FLOOR (Y >= 1705)
// ----------------------------------------------------------------------------
const BarcelonaBackdrop: React.FC<{ warmAmber?: boolean }> = ({
  warmAmber = true,
}) => (
  <g>
    <defs>
      <linearGradient id="sfSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#090d16" />
        <stop offset="55%" stopColor={warmAmber ? "#1e1b3a" : "#0f172a"} />
        <stop offset="100%" stopColor={warmAmber ? "#7c2d12" : "#1e293b"} />
      </linearGradient>
      <linearGradient id="sfSandstone" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#b45309" />
        <stop offset="50%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#92400e" />
      </linearGradient>
    </defs>

    <rect x="0" y="0" width="1080" height="1705" fill="url(#sfSky)" />

    {/* Engineering Elevation Grid */}
    {Array.from({ length: 10 }).map((_, idx) => (
      <line
        key={`sfvg-${idx}`}
        x1={idx * 108}
        y1="0"
        x2={idx * 108}
        y2="1705"
        stroke="rgba(250, 204, 21, 0.05)"
        strokeWidth="1.5"
      />
    ))}
    {Array.from({ length: 14 }).map((_, idx) => (
      <line
        key={`sfhg-${idx}`}
        x1="0"
        y1={idx * 120}
        x2="1080"
        y2={idx * 120}
        stroke="rgba(250, 204, 21, 0.05)"
        strokeWidth="1.5"
      />
    ))}

    {/* Distant Barcelona City Rooftops & Montjuïc Ridge */}
    <path d="M 0 1545 Q 195 1455 415 1545 T 1080 1515 L 1080 1705 L 0 1705 Z" fill="rgba(15, 23, 42, 0.72)" />

    {/* Compact Eixample Plaza Stone Floor (Y = 1705..1920) */}
    <rect x="0" y="1705" width="1080" height="215" fill="#1c1917" />
    {Array.from({ length: 12 }, (_, i) => (
      <line
        key={`sft-${i}`}
        x1={i * 95}
        y1="1705"
        x2={i * 95 - 30}
        y2="1920"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="2"
      />
    ))}
    <line x1="0" y1="1705" x2="1080" y2="1705" stroke="#facc15" strokeWidth="3" />
  </g>
);

// ----------------------------------------------------------------------------
// REAL-LIFE SAGRADA FAMILIA SILHOUETTE (TAPERED PARABOLIC TOWERS + PINNACLES)
// ----------------------------------------------------------------------------
const SagradaFamiliaMonument: React.FC<{
  cx?: number;
  baseY?: number;
  scale?: number;
  capstoneDropY?: number;
  showCrane?: boolean;
}> = ({
  cx = 540,
  baseY = 1705,
  scale = 1,
  capstoneDropY = 0,
  showCrane = false,
}) => (
  <g transform={`translate(${cx}, ${baseY}) scale(${scale})`}>
    {/* Sculpted Facade Base Portal & Arches */}
    <rect x="-320" y="-335" width="640" height="335" fill="url(#sfSandstone)" stroke="#451a03" strokeWidth="4" />
    {[-195, -65, 65, 195].map((px, i) => (
      <polygon
        key={`gab-${i}`}
        points={`${px - 42},-335 ${px},-415 ${px + 42},-335`}
        fill="#d97706"
        stroke="#451a03"
        strokeWidth="3"
      />
    ))}
    <path d="M -38 0 L -38 -155 L 0 -225 L 38 -155 L 38 0 Z" fill="#0f172a" stroke="#facc15" strokeWidth="3" />

    {/* Four Signature Front Bell Spires (Parabolic Tapered Honeycomb Silhouette) */}
    {[
      { x: -245, h: 745, w: 34 },
      { x: -145, h: 835, w: 36 },
      { x: 145, h: 835, w: 36 },
      { x: 245, h: 745, w: 34 },
    ].map((sp, idx) => (
      <g key={`sp-${idx}`} transform={`translate(${sp.x}, -335)`}>
        <polygon
          points={`${-sp.w},0 ${sp.w},0 ${sp.w * 0.48},${-sp.h + 335} ${-sp.w * 0.48},${-sp.h + 335}`}
          fill="url(#sfSandstone)"
          stroke="#451a03"
          strokeWidth="3"
        />
        {/* Vertical Honeycomb Bell Perforations */}
        {Array.from({ length: 6 }, (_, r) => (
          <circle key={`hb-${idx}-${r}`} cx="0" cy={-60 - r * 58} r="5.5" fill="#1c1917" />
        ))}
        {/* Golden Trencadís Ceramic Pinnacle */}
        <circle cx="0" cy={-sp.h + 322} r="14" fill="#facc15" stroke="#78350f" strokeWidth="2.5" />
      </g>
    ))}

    {/* Two Tall Flanking Evangelist Towers */}
    {[-78, 78].map((ex, i) => (
      <g key={`ev-${i}`} transform={`translate(${ex}, -335)`}>
        <polygon points="-32,0 32,0 20,-625 -20,-625" fill="#d97706" stroke="#451a03" strokeWidth="3" />
        <polygon points="-24,-625 24,-625 0,-685" fill="#fef08a" stroke="#78350f" strokeWidth="2.5" />
      </g>
    ))}

    {/* Central Tallest Tower of Jesus Christ (172.5 Meters) */}
    <g transform="translate(0, -335)">
      <polygon points="-58,0 58,0 36,-725 -36,-725" fill="#ea580c" stroke="#451a03" strokeWidth="4" />
      {/* Hoistable Prestressed Pinnacle & Geometric Cross */}
      <g transform={`translate(0, ${capstoneDropY})`}>
        <polygon points="-40,-725 40,-725 18,-805 -18,-805" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
        <line x1="0" y1="-805" x2="0" y2="-875" stroke="#facc15" strokeWidth="8" strokeLinecap="round" />
        <line x1="-22" y1="-845" x2="22" y2="-845" stroke="#facc15" strokeWidth="8" strokeLinecap="round" />
      </g>
    </g>

    {/* Optional Modern Tower Crane Beside Spire */}
    {showCrane && (
      <g>
        <rect x="335" y="-1165" width="22" height="1165" fill="#facc15" stroke="#451a03" strokeWidth="3" />
        <line x1="-45" y1="-1165" x2="435" y2="-1165" stroke="#facc15" strokeWidth="14" />
        <line x1="0" y1="-1165" x2="0" y2={-1195 + capstoneDropY} stroke="#38bdf8" strokeWidth="4" strokeDasharray="8 6" />
      </g>
    )}
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: IKON > 140 TAHUN KONSTRUKSI MENUJU PUNCAK 172,5 METER
// ----------------------------------------------------------------------------
const Scene1IconicSagrada: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delay pop-in until frame 58 so CoverBadge frames 0..57 remain clear sky
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const rulerProg = interpolate(frame, [62, 185], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heightPx = 1145 * rulerProg;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BarcelonaBackdrop />
        <SagradaFamiliaMonument cx={505} baseY={1705} scale={0.94} showCrane={true} />

        {/* Live 172.5-Meter Height Dimension Calliper */}
        <g opacity={rulerProg > 0.05 ? 1 : 0}>
          <line
            x1="815"
            y1="1705"
            x2="815"
            y2={1705 - heightPx}
            stroke="#facc15"
            strokeWidth="4"
            strokeDasharray="10 6"
          />
          <line x1="795" y1="1705" x2="835" y2="1705" stroke="#facc15" strokeWidth="4" />
          <line x1="795" y1={1705 - heightPx} x2="835" y2={1705 - heightPx} stroke="#facc15" strokeWidth="4" />
          <rect x="755" y={1705 - heightPx / 2 - 42} width="265" height="84" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="887" y={1705 - heightPx / 2 - 8} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#94a3b8">
            MENARA UTAMA • BARCELONA
          </text>
          <text x="887" y={1705 - heightPx / 2 + 24} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#facc15">
            {(172.5 * rulerProg).toFixed(1)} METER
          </text>
        </g>
      </svg>

      <GaudiFigure x={135} scale={0.14} pose="point_forward" />
      <GaudiFigure x={925} scale={0.14} pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <TimeForgeTopInfoCard
            category="MAHA KARYA BARCELONA"
            title="SAGRADA FAMÍLIA (1882–KINI)"
            chips={[
              { label: "DIBANGUN SEJAK", value: "1882 (> 140 Tahun)" },
              { label: "ARSITEK LEGENDARIS", value: "Antoni Gaudí", color: "#fb923c" },
              { label: "PUNCAK MENARA", value: "172,5 Meter", color: "#facc15" },
            ]}
            accentColor="#facc15"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: SEJARAH MULAI 1882 & INSPIRASI ORGANIK ANTONI GAUDI
// ----------------------------------------------------------------------------
const Scene2GaudiHistory1882: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const eraProg = interpolate(frame, [25, 255], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BarcelonaBackdrop />

        {/* Rising Early 1882 Stone Masonry Base */}
        <g transform="translate(540, 1705)">
          <rect x="-320" y="-365" width="640" height="365" fill="url(#sfSandstone)" stroke="#451a03" strokeWidth="4" />
          <path d="M -42 0 L -42 -195 L 0 -265 L 42 -195 L 42 0 Z" fill="#0f172a" stroke="#facc15" strokeWidth="3.5" />
          <rect x="-245" y="-565" width="76" height="200" fill="#d97706" stroke="#451a03" strokeWidth="3" />
          <rect x="169" y="-565" width="76" height="200" fill="#d97706" stroke="#451a03" strokeWidth="3" />
        </g>

        {/* Timeline Span Plaque */}
        <g transform="translate(115, 555)">
          <rect x="0" y="0" width="850" height="175" rx="18" fill="rgba(15, 23, 42, 0.92)" stroke="#fb923c" strokeWidth="3.5" />
          <text x="425" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
            PROYEK &gt; 140 TAHUN ARSITEK VISIONER ANTONI GAUDÍ
          </text>
          <rect x="65" y="74" width="720" height="22" rx="11" fill="#1e293b" />
          <rect x="65" y="74" width={720 * eraProg} height="22" rx="11" fill="#facc15" />
          <text x="65" y="136" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#38bdf8">
            1882 M • Awal Konstruksi Tradisional
          </text>
          <text x="785" y="136" textAnchor="end" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
            Abad ke-21 • Menara Utama Rampung
          </text>
        </g>
      </svg>

      <GaudiFigure x={165} scale={0.15} pose="point_forward" />
      <GaudiFigure x={915} scale={0.145} pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="SEJARAH & FILOSOFI ALAM"
          title="1882 — WARISAN VISIONER ANTONI GAUDÍ"
          chips={[
            { label: "TAHUN MULAI", value: "Tahun 1882 di Barcelona" },
            { label: "KONSEP UTAMA", value: "Geometri Organik Alam", color: "#fb923c" },
            { label: "DURASI PROYEK", value: "Lebih dari 140 Tahun", color: "#4ade80" },
          ]}
          accentColor="#fb923c"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: KOLOM POHON BERCABANG (HIPERBOLOID & PARABOLOID) TANPA FLYING BUTTRESS
// ----------------------------------------------------------------------------
const Scene3TreeColumnsNoButtress: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const flowDash = -(frame * 4) % 60;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BarcelonaBackdrop />

        {/* Live Branching Tree-Canopy Columns (Hyperboloid & Paraboloid Inclined Load Flow) */}
        <g transform="translate(540, 1705)">
          {/* High Luminous Hyperboloid Roof Skylight Canopy */}
          <path d="M -395 -965 Q 0 -1085 395 -965" fill="none" stroke="#facc15" strokeWidth="18" />
          <path d="M -395 -965 Q 0 -1085 395 -965" fill="none" stroke="#fef08a" strokeWidth="6" />

          {/* Two Symmetrical Inclined Branching Tree Stone Columns */}
          {[-1, 1].map((side) => (
            <g key={`tr-${side}`}>
              {/* Inclined Main Tree Trunk Column */}
              <polygon
                points={`${side * 225},0 ${side * 165},0 ${side * 115},-625 ${side * 165},-625`}
                fill="url(#sfSandstone)"
                stroke="#451a03"
                strokeWidth="3.5"
              />
              {/* Four Upward Paraboloid Branches Supporting High Canopy */}
              {[85, 165, 255, 345].map((bx, j) => (
                <g key={`br-${side}-${j}`}>
                  <line
                    x1={side * 140}
                    y1="-625"
                    x2={side * bx}
                    y2="-965"
                    stroke="#f59e0b"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />
                  <line
                    x1={side * bx}
                    y1="-965"
                    x2={side * 140}
                    y2="-625"
                    stroke="#38bdf8"
                    strokeWidth="4"
                    strokeDasharray="12 10"
                    strokeDashoffset={flowDash}
                  />
                </g>
              ))}
              {/* Downward Axial Force Stream Straight Along Inclined Trunk */}
              <line
                x1={side * 140}
                y1="-625"
                x2={side * 195}
                y2="0"
                stroke="#4ade80"
                strokeWidth="5"
                strokeDasharray="14 10"
                strokeDashoffset={flowDash}
              />
            </g>
          ))}

          {/* Clear Center Nave + Zero External Flying Buttresses Comparison Badge */}
          <rect x="-245" y="-525" width="490" height="84" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
          <text x="0" y="-491" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
            ✓ KOLOM POHON MIRING TANPA FLYING BUTTRESS
          </text>
          <text x="0" y="-462" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="700" fill="#e2e8f0">
            Geometri Hiperboloid &amp; Paraboloid Menyalurkan Beban Alami
          </text>
        </g>
      </svg>

      <GaudiFigure x={135} scale={0.14} pose="point_forward" />
      <GaudiFigure x={945} scale={0.14} pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TEROBOSAN STRUKTUR ORGANIK"
          title="POHON BERCABANG TANPA FLYING BUTTRESS"
          chips={[
            { label: "BENTUK KOLOM", value: "Miring Bercabang Pohon", color: "#fb923c" },
            { label: "MATEMATIKA", value: "Hiperboloid & Paraboloid", color: "#38bdf8" },
            { label: "KEUNGGULAN", value: "Nol Penopang Dinding Luar", color: "#4ade80" },
          ]}
          accentColor="#4ade80"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: MODEL RANTAI TERBALIK MENGHITUNG GRAVITASI PRA-KOMPUTER
// ----------------------------------------------------------------------------
const Scene4InvertedChainGravity: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const swayChain = Math.sin(frame * 0.14) * 6;
  const mirrorFlipProg = interpolate(frame, [95, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BarcelonaBackdrop warmAmber={false} />

        {/* Gaudí's Inverted Hanging Chain Gravity Lab Directly in Open Workshop */}
        <g transform="translate(540, 1085)">
          {/* Upper Ceiling Beam With Weighted Hanging Catenary Chains */}
          <rect x="-360" y="-445" width="720" height="22" rx="6" fill="#78350f" stroke="#facc15" strokeWidth="3" />
          <path
            d={`M -300 -423 Q 0 ${-75 + swayChain} 300 -423`}
            fill="none"
            stroke="#facc15"
            strokeWidth="6"
            strokeDasharray="10 6"
          />
          <path
            d={`M -185 -423 Q 0 ${-195 + swayChain * 0.6} 185 -423`}
            fill="none"
            stroke="#fb923c"
            strokeWidth="5"
            strokeDasharray="8 5"
          />

          {/* Tiny Gravity Sandbag Weights Hanging on Chains */}
          {[-145, 0, 145].map((wx, i) => (
            <g key={`bag-${i}`} transform={`translate(${wx}, ${i === 1 ? -245 : -310})`}>
              <line x1="0" y1="-25" x2="0" y2="12" stroke="#cbd5e1" strokeWidth="2.5" />
              <ellipse cx="0" cy="22" rx="12" ry="16" fill="#eab308" stroke="#78350f" strokeWidth="2.5" />
            </g>
          ))}

          {/* Mirror Horizon Plane Reflecting Chain Shapes Upward Into Anti-Collapse Arches! */}
          <line x1="-410" y1="0" x2="410" y2="0" stroke="#38bdf8" strokeWidth="5" />
          <rect x="-145" y="-22" width="290" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
            CERMIN REFLEKSI TERBALIK ↕
          </text>

          {/* Inverted Stone Arch Structure Derived Purely from Gravity Mirror */}
          <g opacity={mirrorFlipProg}>
            <path d="M -300 415 Q 0 65 300 415" fill="none" stroke="#4ade80" strokeWidth="14" />
            <path d="M -185 415 Q 0 185 185 415" fill="none" stroke="#facc15" strokeWidth="10" />
            <text x="0" y="455" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
              ✓ LENGKUNGAN KOMPRESI MURNI PRA-KOMPUTER
            </text>
          </g>
        </g>
      </svg>

      <GaudiFigure x={125} scale={0.14} pose="point_forward" />
      <GaudiFigure x={955} scale={0.14} pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="KALKULUS GRAVITASI PRA-KOMPUTER"
          title="MODEL RANTAI TERBALIK ANTONI GAUDÍ"
          chips={[
            { label: "ALAT HITUNG", value: "Rantai & Kantong Beban" },
            { label: "METODE", value: "Cermin Dibalik Ke Atas", color: "#38bdf8" },
            { label: "HASIL FISIKA", value: "Lengkung Anti Runtuh", color: "#4ade80" },
          ]}
          accentColor="#38bdf8"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: PEMINDAIAN LASER 3D & MESIN PEMOTONG BATU CNC MODERN
// ----------------------------------------------------------------------------
const Scene5LaserAndCNC: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const cncMoveX = Math.sin(frame * 0.22) * 85;
  const laserSweep = interpolate((frame % 90) / 90, [0, 1], [-185, 185]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BarcelonaBackdrop warmAmber={false} />

        {/* Live 21st-Century 3D Laser & CNC Robotic Stone Fabrication Bay */}
        <g transform="translate(540, 1265)">
          {/* Large Sandstone Block Being Precision-Milled by Robotic CNC Arm */}
          <rect x="-245" y="135" width="490" height="190" rx="8" fill="url(#sfSandstone)" stroke="#fde047" strokeWidth="4" />
          <text x="0" y="245" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#ffffff">
            BLOK BATU HIPERBOLOID PRESISI CNC
          </text>

          {/* Moving Overhead CNC Gantry & Diamond Milling Spindle */}
          <rect x="-345" y="-345" width="690" height="32" rx="6" fill="#334155" stroke="#38bdf8" strokeWidth="3.5" />
          <g transform={`translate(${cncMoveX}, -313)`}>
            <rect x="-28" y="0" width="56" height="365" fill="#475569" stroke="#94a3b8" strokeWidth="3" />
            <polygon points="-14,365 14,365 0,445" fill="#facc15" />
            <circle cx="0" cy="445" r="18" fill="#fef08a" opacity={0.45 + Math.abs(Math.sin(frame * 0.6)) * 0.55} />
          </g>

          {/* Sweeping 3D Laser Scanning Beam Verifying Sub-Millimeter Geometry */}
          <line x1={laserSweep} y1="-265" x2={laserSweep} y2="325" stroke="#38bdf8" strokeWidth="4" />
          <rect x="-215" y="-455" width="430" height="62" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3.5" />
          <text x="0" y="-418" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#38bdf8">
            ✓ LASER 3D + PEMOTONG BATU CNC SUB-MILIMETER
          </text>
        </g>
      </svg>

      <GaudiFigure x={125} scale={0.145} accessory="hard_hat" pose="point_forward" />
      <GaudiFigure x={955} scale={0.145} accessory="hard_hat" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TEKNOLOGI ABAD KE-21"
          title="LASER 3D & MESIN PEMOTONG BATU CNC"
          chips={[
            { label: "PEMETAAN DIGITAL", value: "Pemindaian Laser 3D", color: "#38bdf8" },
            { label: "MANUFAKTUR BATU", value: "Mesin Pemotong CNC", color: "#facc15" },
            { label: "PERCEPATAN", value: "Presisi Ribuan Blok", color: "#4ade80" },
          ]}
          accentColor="#38bdf8"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: BETON PRATEGANG & PENUNTASAN MENARA UTAMA 172,5 METER
// ----------------------------------------------------------------------------
const Scene6PrestressedCompletion172m: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const capstoneDrop = interpolate(frame, [25, 195], [-165, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BarcelonaBackdrop />

        <SagradaFamiliaMonument
          cx={540}
          baseY={1705}
          scale={0.93}
          capstoneDropY={capstoneDrop}
          showCrane={true}
        />

        <rect x="275" y="1575" width="530" height="62" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
        <text x="540" y="1613" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
          ✓ MODUL BETON PRATEGANG TUNTASKAN PUNCAK 172,5 METER
        </text>
      </svg>

      <GaudiFigure x={135} scale={0.145} accessory="hard_hat" pose="proud" />
      <GaudiFigure x={945} scale={0.145} accessory="hard_hat" pose="point_forward" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="PENYELESAIAN MENARA TERTINGGI"
          title="BETON PRATEGANG & PUNCAK 172,5 METER"
          chips={[
            { label: "MODUL ATAS", value: "Panel Batu & Beton Prategang", color: "#38bdf8" },
            { label: "TINGGI AKHIR", value: "172,5 Meter (Yesus Kristus)", color: "#facc15" },
            { label: "MAHAKARYA", value: "Visi Abadi Antoni Gaudí", color: "#4ade80" },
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
export const SagradaFamiliaExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={25} durationInFrames={60} sfx="stamp" volume={0.48} />
      <SceneSfxCue from={385} durationInFrames={130} sfx="construction" volume={0.4} />
      <SceneSfxCue from={745} durationInFrames={55} sfx="stamp" volume={0.44} />
      <SceneSfxCue from={1115} durationInFrames={55} sfx="stamp" volume={0.42} />
      <SceneSfxCue from={1520} durationInFrames={160} sfx="construction" volume={0.46} />
      <SceneSfxCue from={1845} durationInFrames={140} sfx="construction" volume={0.42} />
      <SceneSfxCue from={2020} durationInFrames={60} sfx="stamp" volume={0.5} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/sagrada_familia_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="ARSITEKTUR ORGANIK"
      badgeTitle="SAGRADA FAMÍLIA (1882)"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1IconicSagrada />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2GaudiHistory1882 />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3TreeColumnsNoButtress />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4InvertedChainGravity />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5LaserAndCNC />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6PrestressedCompletion172m />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
