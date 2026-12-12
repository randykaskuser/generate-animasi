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
} from "./components/timeforge/TimeForgeTemplates";
import type { KineticWord } from "./components/timeforge/KineticSubtitle";
import subtitleData from "../content/keraton-yogyakarta/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 319; // 0..319
const SCENE_2_START = 319;
const SCENE_2_DUR = 429; // 319..748
const SCENE_3_START = 748;
const SCENE_3_DUR = 303; // 748..1051
const SCENE_4_START = 1051;
const SCENE_4_DUR = 398; // 1051..1449
const SCENE_5_START = 1449;
const SCENE_5_DUR = 325; // 1449..1774
const SCENE_6_START = 1774;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1774..2159

// ----------------------------------------------------------------------------
// PROPORTIONAL HUMAN FIGURE WRAPPER (1000x1600 Stickman -> scale 0.135..0.15)
// ----------------------------------------------------------------------------
const JogjaFigure: React.FC<{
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
// SHARED YOGYAKARTA MERAPI TWILIGHT & FINE-SAND COURTYARD FLOOR (Y >= 1705)
// ----------------------------------------------------------------------------
const JogjaTwilightBackdrop: React.FC<{
  showMerapi?: boolean;
  rainActive?: boolean;
}> = ({ showMerapi = true, rainActive = false }) => {
  const frame = useCurrentFrame();

  return (
    <g>
      <defs>
        <linearGradient id="kySky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090d16" />
          <stop offset="55%" stopColor={rainActive ? "#1e293b" : "#1c1917"} />
          <stop offset="100%" stopColor={rainActive ? "#334155" : "#431407"} />
        </linearGradient>
        <linearGradient id="kyTeak" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="50%" stopColor="#92400e" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="1080" height="1705" fill="url(#kySky)" />

      {/* Architectural Gridlines */}
      {Array.from({ length: 10 }).map((_, idx) => (
        <line
          key={`kyvg-${idx}`}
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
          key={`kyhg-${idx}`}
          x1="0"
          y1={idx * 120}
          x2="1080"
          y2={idx * 120}
          stroke="rgba(250, 204, 21, 0.05)"
          strokeWidth="1.5"
        />
      ))}

      {/* Distant Mount Merapi Silhouette & Sacred Alun-Alun Banyan Trees */}
      {showMerapi && (
        <g>
          <polygon points="335,1705 510,1175 570,1175 745,1705" fill="rgba(30, 41, 59, 0.55)" />
          <circle cx="95" cy="1475" r="88" fill="#14532d" opacity="0.72" />
          <circle cx="985" cy="1475" r="88" fill="#14532d" opacity="0.72" />
        </g>
      )}

      {/* Compact Keraton Fine-Sand & Subsurface Soil Courtyard Floor (Y = 1705..1920) */}
      <rect x="0" y="1705" width="1080" height="215" fill="#292524" />
      <rect x="0" y="1705" width="1080" height="28" fill="#b45309" opacity="0.45" />
      <line x1="0" y1="1705" x2="1080" y2="1705" stroke="#facc15" strokeWidth="3" />

      {/* Rain Streaks During Drainage Scene */}
      {rainActive &&
        Array.from({ length: 28 }, (_, i) => {
          const rx = (i * 193 + 35) % 1080;
          const ry = ((i * 251 + frame * 26) % 1650) + 120;
          return (
            <line
              key={`kyr-${i}`}
              x1={rx}
              y1={ry}
              x2={rx - 10}
              y2={ry + 36}
              stroke="#bae6fd"
              strokeWidth="2.2"
              opacity="0.45"
            />
          );
        })}
    </g>
  );
};

// ----------------------------------------------------------------------------
// REAL-LIFE BANGSAL KENCONO PENDOPO (MATARAM JOGLO ROOF + GOLD SOKOGURU + UMPAK)
// ----------------------------------------------------------------------------
const BangsalKenconoPendopo: React.FC<{
  cx?: number;
  baseY?: number;
  scale?: number;
  flexX?: number;
  flexDeg?: number;
  goldGlow?: number;
}> = ({
  cx = 540,
  baseY = 1705,
  scale = 1,
  flexX = 0,
  flexDeg = 0,
  goldGlow = 0.85,
}) => (
  <g transform={`translate(${cx}, ${baseY}) scale(${scale})`}>
    {/* Stepped Royal Stone Terrace Base (Batur) */}
    <rect x="-415" y="-58" width="830" height="58" fill="#475569" stroke="#0f172a" strokeWidth="3.5" />
    <rect x="-385" y="-102" width="770" height="44" fill="#64748b" stroke="#0f172a" strokeWidth="3" />

    {/* Carved Black Andesite Umpak Plinths Anchored to Terrace */}
    {[-310, -145, 145, 310].map((px, i) => (
      <polygon
        key={`ump-${i}`}
        points={`${px - 22},-102 ${px + 22},-102 ${px + 14},-142 ${px - 14},-142`}
        fill="#1e293b"
        stroke="#0f172a"
        strokeWidth="3"
      />
    ))}

    {/* Flexible Knock-Down Jati Timber Superstructure Pivoting Smoothly Over Umpak */}
    <g transform={`translate(${flexX}, -142) rotate(${flexDeg}, 0, 0)`}>
      {/* Four Main Carved Sokoguru Teak Columns + Outer Veranda Pillars (Green-Gold Keraton Palette!) */}
      {[-310, 310].map((px, i) => (
        <rect
          key={`op-${i}`}
          x={px - 11}
          y="-245"
          width="22"
          height="245"
          fill="#15803d"
          stroke="#facc15"
          strokeWidth="2.5"
        />
      ))}
      {[-145, 145].map((px, i) => (
        <g key={`sg-${i}`}>
          <rect x={px - 16} y="-365" width="32" height="365" fill="#166534" stroke="#facc15" strokeWidth="3" />
          {/* Gilded Prada Emas Ornamental Bands */}
          <rect x={px - 18} y="-65" width="36" height="32" fill="#eab308" opacity={goldGlow} />
          <rect x={px - 18} y="-335" width="36" height="32" fill="#eab308" opacity={goldGlow} />
        </g>
      ))}

      {/* Stepped Inverted-Pyramid Timber Tumpang Sari Beam Stack */}
      {[0, 1, 2].map((lvl) => (
        <rect
          key={`ts-${lvl}`}
          x={-165 + lvl * 28}
          y={-390 - lvl * 24}
          width={330 - lvl * 56}
          height="22"
          fill="#78350f"
          stroke="#facc15"
          strokeWidth="2.5"
          opacity={goldGlow}
        />
      ))}

      {/* Outer Broad Penanggap Joglo Eaves Roof */}
      <polygon
        points="-435,-245 435,-245 275,-375 -275,-375"
        fill="#9a3412"
        stroke="#431407"
        strokeWidth="4"
      />
      <line x1="-435" y1="-245" x2="435" y2="-245" stroke="#facc15" strokeWidth="5" />

      {/* Steep Crown Brunjung Joglo Roof & Royal Finial */}
      <polygon
        points="-245,-375 245,-375 45,-625 -45,-625"
        fill="#c2410c"
        stroke="#431407"
        strokeWidth="4"
      />
      <rect x="-52" y="-642" width="104" height="18" rx="4" fill="#facc15" stroke="#78350f" strokeWidth="2.5" />
      <circle cx="-46" cy="-646" r="8" fill="#fde047" />
      <circle cx="46" cy="-646" r="8" fill="#fde047" />
    </g>
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: KEAGUNGAN KERATON NGAYOGYAKARTA & BANGSAL KENCONO
// ----------------------------------------------------------------------------
const Scene1IconicKeraton: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed card pop-in until frame 58 so CoverBadge frames 0..57 remain clear sky
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <JogjaTwilightBackdrop />
        <BangsalKenconoPendopo cx={540} baseY={1705} scale={0.98} />

        {/* Architectural Label Over Pendopo Roof */}
        <g transform="translate(540, 825)">
          <rect x="-195" y="-32" width="390" height="58" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#facc15">
            PENDOPO AGUNG BANGSAL KENCONO
          </text>
        </g>
      </svg>

      {/* Proportional Court Guardians & Cultural Historians */}
      <JogjaFigure x={165} scale={0.14} accessory="turban" pose="point_forward" />
      <JogjaFigure x={915} scale={0.14} accessory="none" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <TimeForgeTopInfoCard
            category="ARSITEKTUR KERATON JAWA"
            title="KERATON NGAYOGYAKARTA (1755)"
            chips={[
              { label: "DIBANGUN", value: "Tahun 1755 M (Yogyakarta)" },
              { label: "PENDIRI / ARSITEK", value: "Sri Sultan HB I", color: "#facc15" },
              { label: "PUSAT ISTANA", value: "Pendopo Bangsal Kencono", color: "#4ade80" },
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
// SCENE 2: SEJARAH 1755 & SUMBU FILOSOFIS IMAJINER YOGYAKARTA
// ----------------------------------------------------------------------------
const Scene2PhilosophicalAxis1755: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const axisProg = interpolate(frame, [20, 225], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const nodes = [
    { y: 585, label: "1. GUNUNG MERAPI (UTARA)", col: "#fb923c" },
    { y: 845, label: "2. TUGU GOLONG-GILIG", col: "#facc15" },
    { y: 1125, label: "3. KERATON YOGYAKARTA (1755)", col: "#4ade80" },
    { y: 1415, label: "4. PANTAI PARANGTRITIS (SELATAN)", col: "#38bdf8" },
  ];

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <JogjaTwilightBackdrop showMerapi={false} />

        {/* Straight North-to-South Imaginary Philosophical Axis Line */}
        <line
          x1="540"
          y1="575"
          x2="540"
          y2={575 + 840 * axisProg}
          stroke="#facc15"
          strokeWidth="6"
          strokeDasharray="14 10"
        />

        {/* Landmarks Along the Philosophical Axis */}
        {nodes.map((nd, idx) => {
          const threshold = idx / 3.4;
          if (axisProg < threshold) return null;
          return (
            <g key={`ax-${idx}`} transform={`translate(540, ${nd.y})`}>
              <circle cx="0" cy="0" r="22" fill={nd.col} stroke="#0f172a" strokeWidth="4" />
              <rect x="38" y="-28" width="380" height="56" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke={nd.col} strokeWidth="3" />
              <text x="228" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill={nd.col}>
                {nd.label}
              </text>
            </g>
          );
        })}

        {/* Miniature Merapi Cone at Top Node & Parangtritis Wave at Bottom */}
        <polygon points="415,615 465,545 515,615" fill="#78350f" stroke="#fb923c" strokeWidth="2.5" />
        <path d="M 380 1445 Q 430 1420 480 1445" fill="none" stroke="#38bdf8" strokeWidth="6" />
      </svg>

      <JogjaFigure x={175} scale={0.15} accessory="turban" pose="point_forward" />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TATA RUANG KOSMOLOGI JAWA"
          title="GARIS SUMBU FILOSOFIS IMAJINER (1755)"
          chips={[
            { label: "ARSITEK RAJA", value: "Sri Sultan Hamengkubuwono I" },
            { label: "TITIK SUMBU", value: "Merapi–Tugu–Keraton–Laut", color: "#facc15" },
            { label: "MAKNA", value: "Harmoni Alam & Manusia", color: "#4ade80" },
          ]}
          accentColor="#facc15"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: STRUKTUR KAYU JATI BERTINGKAT (TUMPANG SARI) & SOKOGURU
// ----------------------------------------------------------------------------
const Scene3TumpangSariStructure: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const loadFlow = -(frame * 3.8) % 60;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <JogjaTwilightBackdrop />

        {/* Enlarged Structural Cutaway of Stepped Tumpang Sari Teak Roof Beams */}
        <g transform="translate(540, 1465)">
          {/* 4 Iconic Sokoguru Teak Columns Carrying Gold-Trimmed Tumpang Sari */}
          {[-245, 245].map((px, i) => (
            <g key={`skg-${i}`}>
              <rect x={px - 22} y="-520" width="44" height="520" fill="url(#kyTeak)" stroke="#facc15" strokeWidth="3.5" />
              <line
                x1={px}
                y1="-510"
                x2={px}
                y2="0"
                stroke="#4ade80"
                strokeWidth="5"
                strokeDasharray="14 10"
                strokeDashoffset={loadFlow}
              />
            </g>
          ))}

          {/* Multi-Tier Inverted Pyramid Tumpang Sari Timber Ring Beams */}
          {[0, 1, 2, 3, 4].map((tier) => (
            <rect
              key={`tr-${tier}`}
              x={-295 + tier * 42}
              y={-560 - tier * 38}
              width={590 - tier * 84}
              height="32"
              rx="4"
              fill={tier % 2 === 0 ? "#92400e" : "#15803d"}
              stroke="#facc15"
              strokeWidth="3"
            />
          ))}

          {/* Pitched Joglo Apex Crown */}
          <polygon points="-135,-755 135,-755 0,-895" fill="#b45309" stroke="#facc15" strokeWidth="4" />

          <rect x="-220" y="-325" width="440" height="72" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3.5" />
          <text x="0" y="-294" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
            TUMPANG SARI BERTINGKAT KAYU JATI
          </text>
          <text x="0" y="-268" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#ffffff">
            Mengunci Beban Atap Seimbang Ke 4 Tiang Sokoguru ✓
          </text>
        </g>
      </svg>

      <JogjaFigure x={125} scale={0.14} accessory="headband" pose="point_forward" />
      <JogjaFigure x={955} scale={0.14} accessory="headband" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="REKAYASA ATAP JOGLO JAWA"
          title="TUMPANG SARI & 4 TIANG SOKOGURU"
          chips={[
            { label: "MATERIAL RANGKA", value: "Kayu Jati Pilihan", color: "#fb923c" },
            { label: "KUNCI KESTABILAN", value: "Balok Tumpang Sari", color: "#facc15" },
            { label: "TIANG UTAMA", value: "4 Sokoguru Berukir", color: "#4ade80" },
          ]}
          accentColor="#facc15"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: SAMBUNGAN PASAK KAYU KNOCK-DOWN TANPA PAKU & KETAHANAN GEMPA
// ----------------------------------------------------------------------------
const Scene4KnockDownSeismicDamping: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const waveActive = frame >= 120 && frame < 345;
  const flexX = waveActive ? Math.sin((frame - 120) * 0.45) * 14 : 0;
  const flexDeg = waveActive ? Math.sin((frame - 120) * 0.45) * 2.2 : 0;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <JogjaTwilightBackdrop />

        {/* Upper Live Knock-Down Wooden Peg Joint Zoom Above Pendopo */}
        <g transform="translate(540, 745)">
          <rect x="-265" y="-125" width="530" height="175" rx="16" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="3.5" />
          <text x="0" y="-92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
            SAMBUNGAN PASAK KAYU (KNOCK-DOWN) — 0% PAKU LOGAM
          </text>
          {/* Interlocking Wooden Beam + Peg Pin */}
          <rect x="-185" y="-42" width="370" height="44" rx="4" fill="#92400e" stroke="#fde047" strokeWidth="3" />
          <rect x="-18" y="-65" width="36" height="88" rx="4" fill="#eab308" stroke="#451a03" strokeWidth="3" />
          <text x="0" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#cbd5e1">
            Pasak Kayu Bergerak Lentur Serap Energi Gempa ✓
          </text>
        </g>

        {/* Bangsal Kencono Flexing Safely Over Seismic Fault Wave! */}
        <BangsalKenconoPendopo
          cx={540}
          baseY={1705}
          scale={0.86}
          flexX={flexX}
          flexDeg={flexDeg}
        />

        <SeismicFaultWave y={1712} frame={frame} active={waveActive} dustExpand={0} />
      </svg>

      <JogjaFigure x={125} scale={0.14} accessory="hard_hat" pose="point_forward" />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TEKNIK ANTI GEMPA TRADISIONAL"
          title="PASAK KAYU KNOCK-DOWN LENTUR"
          chips={[
            { label: "PENGUNCI BALOK", value: "Pasak Kayu Tanpa Paku" },
            { label: "MEKANISME", value: "Sistem Bongkar Pasang", color: "#38bdf8" },
            { label: "SAAT GEMPA BESAR", value: "Bergoyang Lentur Tak Patah", color: "#4ade80" },
          ]}
          accentColor="#4ade80"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: SISTEM DRAINASE TRADISIONAL & PASIR PENGENDALI BANJIR HUJAN
// ----------------------------------------------------------------------------
const Scene5DrainageSystem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const drainDash = -(frame * 5) % 60;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <JogjaTwilightBackdrop rainActive={true} />
        <BangsalKenconoPendopo cx={540} baseY={1705} scale={0.9} />

        {/* Subsurface Brick Drainage Channels & Permeable Courtyard Sand Filtering Rainwater */}
        <g transform="translate(0, 1712)">
          <rect x="65" y="25" width="950" height="44" rx="10" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="3" />
          <line
            x1="85"
            y1="47"
            x2="995"
            y2="47"
            stroke="#7dd3fc"
            strokeWidth="8"
            strokeDasharray="20 14"
            strokeDashoffset={drainDash}
          />
          <text x="540" y="96" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#38bdf8">
            SALURAN DRAINASE BAWAH TANAH &amp; PASIR RESAPAN AIR: BEBAS BANJIR ✓
          </text>
        </g>
      </svg>

      <JogjaFigure x={125} scale={0.14} accessory="hard_hat" pose="proud" />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TATA AIR LINGKUNGAN ISTANA"
          title="DRAINASE TRADISIONAL ANTI BANJIR"
          chips={[
            { label: "HALAMAN KERATON", value: "Lapisan Pasir Halus Resap", color: "#fb923c" },
            { label: "SALURAN BATU", value: "Gorong-Gorong Bawah Tanah", color: "#38bdf8" },
            { label: "KONDISI HUJAN", value: "Pelataran Cepat Kering", color: "#4ade80" },
          ]}
          accentColor="#38bdf8"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: PEMUGARAN UKIRAN EMAS PRADA & STRUKTUR KAYU JATI BERKALA
// ----------------------------------------------------------------------------
const Scene6PradaAndWoodConservation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const pradaShine = 0.65 + Math.sin(frame * 0.16) * 0.35;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <JogjaTwilightBackdrop />
        <BangsalKenconoPendopo cx={540} baseY={1705} scale={0.94} goldGlow={pradaShine} />

        <rect x="270" y="815" width="540" height="68" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3.5" />
        <text x="540" y="846" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
          ✓ PEMUGARAN UKIRAN EMAS PRADA &amp; KAYU JATI BERKALA
        </text>
        <text x="540" y="871" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#ffffff">
          Merawat Warisan Arsitektur Kesultanan Ngayogyakarta
        </text>
      </svg>

      <JogjaFigure x={135} scale={0.145} accessory="hard_hat" pose="point_forward" />
      <JogjaFigure x={945} scale={0.145} accessory="hard_hat" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="PELESTARIAN CAGAR BUDAYA"
          title="PERAWATAN UKIRAN EMAS & KAYU JATI"
          chips={[
            { label: "ORNAMEN KHAS", value: "Pemugaran Ukiran Prada Emas", color: "#facc15" },
            { label: "KAYU BERUSIA 270+", value: "Cek Keawetan Sokoguru Jati", color: "#fb923c" },
            { label: "WARISAN DUNIA", value: "Sumbu Filosofis UNESCO", color: "#4ade80" },
          ]}
          accentColor="#facc15"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN COMPOSITION
// ----------------------------------------------------------------------------
export const KeratonYogyakartaExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={25} durationInFrames={60} sfx="stamp" volume={0.48} />
      <SceneSfxCue from={355} durationInFrames={55} sfx="stamp" volume={0.44} />
      <SceneSfxCue from={785} durationInFrames={120} sfx="construction" volume={0.4} />
      <SceneSfxCue from={1175} durationInFrames={170} sfx="earthquake" volume={0.45} />
      <SceneSfxCue from={1465} durationInFrames={240} sfx="rain" volume={0.22} />
      <SceneSfxCue from={1825} durationInFrames={120} sfx="construction" volume={0.36} />
      <SceneSfxCue from={1985} durationInFrames={60} sfx="stamp" volume={0.48} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/keraton_yogya_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="ARSITEKTUR KERATON"
      badgeTitle="KERATON YOGYAKARTA (1755)"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1IconicKeraton />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2PhilosophicalAxis1755 />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3TumpangSariStructure />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4KnockDownSeismicDamping />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5DrainageSystem />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6PradaAndWoodConservation />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
