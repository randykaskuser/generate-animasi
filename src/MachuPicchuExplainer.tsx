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
import subtitleData from "../content/machu-picchu/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 325; // 0..325
const SCENE_2_START = 325;
const SCENE_2_DUR = 320; // 325..645
const SCENE_3_START = 645;
const SCENE_3_DUR = 370; // 645..1015
const SCENE_4_START = 1015;
const SCENE_4_DUR = 360; // 1015..1375
const SCENE_5_START = 1375;
const SCENE_5_DUR = 353; // 1375..1728
const SCENE_6_START = 1728;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1728..2061

// ----------------------------------------------------------------------------
// PROPORTIONAL INCA BUILDER FIGURE WRAPPER (Stickman scale 0.135..0.15)
// ----------------------------------------------------------------------------
const IncaFigure: React.FC<{
  x: number;
  footY?: number;
  scale?: number;
  accessory?: "headband" | "hard_hat" | "none";
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  flipX?: boolean;
}> = ({
  x,
  footY = 1710,
  scale = 0.145,
  accessory = "headband",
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
// SHARED ANDEAN MOUNTAIN TWILIGHT & HUAYNA PICCHU BACKDROP (Y >= 1705 FLOOR)
// ----------------------------------------------------------------------------
const AndesMountainBackdrop: React.FC<{
  mistActive?: boolean;
  rainStormActive?: boolean;
}> = ({ mistActive = true, rainStormActive = false }) => {
  const frame = useCurrentFrame();

  return (
    <g>
      <defs>
        <linearGradient id="mpSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050811" />
          <stop offset="50%" stopColor={rainStormActive ? "#1e293b" : "#0f172a"} />
          <stop offset="100%" stopColor={rainStormActive ? "#334155" : "#1e3a5f"} />
        </linearGradient>
        <linearGradient id="mpGranite" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="50%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>

      {/* Sky Canvas */}
      <rect x="0" y="0" width="1080" height="1705" fill="url(#mpSky)" />

      {/* Technical Engineering Grid Overlay */}
      {Array.from({ length: 10 }).map((_, idx) => (
        <line
          key={`mp-vg-${idx}`}
          x1={idx * 108}
          y1="0"
          x2={idx * 108}
          y2="1705"
          stroke="rgba(56, 189, 248, 0.05)"
          strokeWidth="1.5"
        />
      ))}
      {Array.from({ length: 14 }).map((_, idx) => (
        <line
          key={`mp-hg-${idx}`}
          x1="0"
          y1={idx * 120}
          x2="1080"
          y2={idx * 120}
          stroke="rgba(56, 189, 248, 0.05)"
          strokeWidth="1.5"
        />
      ))}

      {/* Distant Iconic Huayna Picchu Peak (Pyramidal Andean Mountain) */}
      <polygon points="540,560 370,1180 710,1180" fill="#0f172a" stroke="#1e293b" strokeWidth="3" />
      <polygon points="540,560 480,1180 710,1180" fill="#1e293b" />
      {/* Flanking Andes Mountain Ridges & Urubamba Gorge Depth */}
      <polygon points="0,780 280,1260 0,1480" fill="#090d16" />
      <polygon points="1080,720 780,1280 1080,1520" fill="#090d16" />

      {/* Winding Urubamba River Far Below at Gorge Base */}
      <path
        d="M 120 1520 Q 320 1480 540 1510 T 960 1490"
        fill="none"
        stroke="#0284c7"
        strokeWidth="14"
        opacity="0.45"
      />

      {/* Rolling Mountain Mist / Cloud Layer Floating Over Ridges */}
      {mistActive && (
        <g opacity="0.42">
          {[-120, 320, 720].map((cx, i) => {
            const shiftX = (cx + ((frame * 0.8 + i * 180) % 1300) - 200);
            return (
              <g key={`mist-${i}`} transform={`translate(${shiftX}, 1040)`}>
                <ellipse cx="0" cy="0" rx="210" ry="46" fill="#e2e8f0" />
                <ellipse cx="140" cy="-14" rx="170" ry="38" fill="#f8fafc" />
              </g>
            );
          })}
        </g>
      )}

      {/* Solid Granite Bedrock Floor (Y = 1705..1920) */}
      <rect x="0" y="1705" width="1080" height="215" fill="#1e293b" />
      <line x1="0" y1="1705" x2="1080" y2="1705" stroke="#facc15" strokeWidth="4" />
      {/* Stone Joint Textures along bottom foundation */}
      {Array.from({ length: 9 }).map((_, idx) => (
        <line
          key={`flr-jnt-${idx}`}
          x1={idx * 125 + 25}
          y1="1705"
          x2={idx * 125 + 25}
          y2="1920"
          stroke="#334155"
          strokeWidth="2.5"
        />
      ))}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: BENTENG DI PUNCAK AWAN ANDES (2.430 M) DI ATAS PATAHAN SESAR GEMPA
// ----------------------------------------------------------------------------
const Scene1MachuPicchuOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <AndesMountainBackdrop mistActive={true} />

        {/* Terraced Citadel Overview on Mountain Saddle (Y = 1220..1705) */}
        <g transform="translate(185, 1180)">
          {/* Tiered Agricultural Terraces */}
          {[0, 1, 2, 3, 4].map((t) => (
            <g key={`terr-${t}`} transform={`translate(0, ${t * 78})`}>
              <rect x="0" y="0" width={710 - t * 45} height="70" fill="#334155" stroke="#0f172a" strokeWidth="3" />
              <rect x="0" y="0" width={710 - t * 45} height="18" fill="#15803d" />
            </g>
          ))}

          {/* Temple of the Sun (Torreón) Curved Ashlar Stone Structure */}
          <path
            d="M 440 40 Q 560 40 560 160 L 410 160 Z"
            fill="#64748b"
            stroke="#1e293b"
            strokeWidth="4"
          />
          <rect x="475" y="80" width="35" height="45" rx="3" fill="#0f172a" />

          {/* Intihuatana Sacred Sun Stone Platform */}
          <rect x="180" y="20" width="140" height="90" fill="#475569" stroke="#1e293b" strokeWidth="3" />
          <polygon points="230,20 270,20 255,-35 245,-35" fill="#94a3b8" stroke="#1e293b" strokeWidth="3" />
        </g>

        {/* Geological Fault Line Indicator Glowing Beneath Mountain */}
        <g transform="translate(540, 1640)">
          <line x1="-380" y1="0" x2="380" y2="0" stroke="#ef4444" strokeWidth="4" strokeDasharray="14 10" />
          <rect x="-190" y="-36" width="380" height="32" rx="8" fill="#1e1b4b" stroke="#ef4444" strokeWidth="2" />
          <text x="0" y="-14" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fca5a5">
            PATAHAN SESAR TEKTONIK AKTIF ANDES
          </text>
        </g>

        {/* Top Info Card in Front */}
        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <TimeForgeTopInfoCard
            category="CITADEL PERADABAN INCA"
            title="MACHU PICCHU (1450 M)"
            chips={[
              { label: "KETINGGIAN", value: "2.430 mdpl Andes", color: "#38bdf8" },
              { label: "ARSITEK / RAJA", value: "Kaisar Pachacuti", color: "#facc15" },
              { label: "KONDISI ALAM", value: "Curam & Gempa Aktif", color: "#f87171" },
            ]}
            popScale={infoPop}
          />
        </g>
      </svg>

      {/* Proportional Inca Emperor & Architect on Citadel Floor */}
      <IncaFigure x={285} footY={1705} scale={0.145} accessory="headband" pose="point_forward" face="confident" />
      <IncaFigure x={795} footY={1705} scale={0.145} accessory="none" pose="proud" face="determined" flipX={true} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: MEMAHAT BALOK GRANIT DENGAN MARTIL BATU SUNGAI TANPA LOGAM BESI
// ----------------------------------------------------------------------------
const Scene2QuarryGraniteCarving: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Hammering hammer impact oscillation
  const strikeProgress = Math.sin(frame * 0.45);
  const sparkVisible = strikeProgress > 0.85;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <AndesMountainBackdrop mistActive={true} />

        {/* Massive Granite Quarry Boulder Being Shaped */}
        <g transform="translate(420, 1260)">
          {/* Raw Rough Rock on Left vs Smooth Carved Block on Right */}
          <polygon
            points="-240,445 -220,180 -70,120 180,120 340,160 380,445"
            fill="#64748b"
            stroke="#1e293b"
            strokeWidth="5"
          />
          {/* Precise Cut Line with Bronze Wedges */}
          <line x1="80" y1="120" x2="80" y2="445" stroke="#facc15" strokeWidth="4" strokeDasharray="12 8" />
          {[160, 230, 300, 370].map((wy, idx) => (
            <polygon
              key={`wedge-${idx}`}
              points={`74,${wy} 86,${wy} 80,${wy + 22}`}
              fill="#d97706"
              stroke="#78350f"
              strokeWidth="2"
            />
          ))}

          {/* Hard River Hammer Stone (Hematite / Andesite Ball) Striking Surface */}
          <ellipse cx="65" cy="180" rx="26" ry="22" fill="#334155" stroke="#0f172a" strokeWidth="3" />
          {sparkVisible && (
            <g transform="translate(80, 180)">
              <line x1="-15" y1="-15" x2="15" y2="15" stroke="#fde047" strokeWidth="3" />
              <line x1="15" y1="-15" x2="-15" y2="15" stroke="#fde047" strokeWidth="3" />
              <circle cx="0" cy="0" r="10" fill="#facc15" />
            </g>
          )}

          {/* Callout Badge: Tanpa Besi Maupun Roda */}
          <rect x="-170" y="30" width="340" height="48" rx="10" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="61" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
            MARTIL BATU SUNGAI &amp; BAJI PERUNGGU
          </text>
        </g>

        <TimeForgeTopInfoCard
          category="REKAYASA TAMBANG INCA"
          title="MEMAHAT GRANIT ALAMI"
          chips={[
            { label: "MATERIAL", value: "Granit Putih Keras", color: "#e2e8f0" },
            { label: "PERKAKAS", value: "Batu Hematit & Perunggu", color: "#facc15" },
            { label: "TANTANGAN", value: "Tanpa Besi & Tanpa Roda", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Inca Stonemasons Actively Working on Boulder */}
      <IncaFigure x={310} footY={1705} scale={0.145} accessory="headband" pose="lunge_action" face="determined" />
      <IncaFigure x={830} footY={1705} scale={0.145} accessory="headband" pose="point_forward" face="confident" flipX={true} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: PRESISI SAMBUNGAN ASHLAR POLIGONAL: SEHELAI PISAU TAK BISA MASUK
// ----------------------------------------------------------------------------
const Scene3AshlarKnifePrecision: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Knife blade sliding downward toward the seam but stopping dead on the surface (blocked!)
  const knifeY = interpolate(frame, [30, 95, 130], [-140, 20, 20], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const knifeBlocked = frame >= 95;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <AndesMountainBackdrop mistActive={false} />

        {/* Giant Close-up Cutaway of Polygonal Ashlar Wall (12-Angled Stone Concept) */}
        <g transform="translate(140, 940)">
          {/* Left Multi-Faceted Polygonal Block */}
          <polygon
            points="0,320 0,0 240,0 290,140 240,320"
            fill="#64748b"
            stroke="#1e293b"
            strokeWidth="5"
          />
          {/* Right Neighbor Block Interlocking with 0 mm Gap */}
          <polygon
            points="290,140 240,0 620,0 620,320 240,320"
            fill="#475569"
            stroke="#1e293b"
            strokeWidth="5"
          />
          {/* Lower Foundation Interlocking Blocks */}
          <rect x="0" y="320" width="380" height="280" fill="#475569" stroke="#1e293b" strokeWidth="5" />
          <rect x="380" y="320" width="420" height="280" fill="#64748b" stroke="#1e293b" strokeWidth="5" />

          {/* Razor-Thin Seam Line Highlighting Zero Mortar */}
          <path
            d="M 240 0 L 290 140 L 240 320"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3.5"
          />

          {/* Test Knife Descending Into Seam */}
          <g transform={`translate(265, ${140 + knifeY})`}>
            {/* Knife Handle */}
            <rect x="-8" y="-140" width="16" height="55" rx="4" fill="#78350f" stroke="#451a03" strokeWidth="2.5" />
            <rect x="-14" y="-85" width="28" height="8" rx="2" fill="#d97706" />
            {/* Steel Knife Blade */}
            <polygon points="-5,-85 5,-85 2,0 -2,0" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
          </g>

          {/* Blocked Inspection Indicator Stamp */}
          {knifeBlocked && (
            <g transform="translate(420, 160)">
              <rect x="-180" y="-36" width="360" height="72" rx="14" fill="#0f172a" stroke="#22c55e" strokeWidth="4" />
              <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
                CELAH 0 MILIMETER ✓
              </text>
              <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#f8fafc">
                Bilah Pisau Tertahan Rapat!
              </text>
            </g>
          )}

          {/* Callout: Tanpa Mortar / Tanpa Semen */}
          <g transform="translate(120, 220)">
            <rect x="0" y="0" width="220" height="42" rx="8" fill="#1e1b4b" stroke="#38bdf8" strokeWidth="2.5" />
            <text x="110" y="27" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
              TEKNIK ASHLAR INCA
            </text>
          </g>
        </g>

        <TimeForgeTopInfoCard
          category="PREPISISI ARSITEKTUR"
          title="INTERLOCKING ASHLAR"
          chips={[
            { label: "PEREKAT", value: "0% Semen (Dry Stone)", color: "#facc15" },
            { label: "TOLERANSI", value: "< 0,5 mm (Super Rapat)", color: "#4ade80" },
            { label: "BENTUK", value: "Batu Poligonal Mengunci", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>

      <IncaFigure x={210} footY={1705} scale={0.145} accessory="headband" pose="point_forward" face="confident" />
      <IncaFigure x={875} footY={1705} scale={0.145} accessory="none" pose="proud" face="determined" flipX={true} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: DANCING STONES — BERGESER HALUS REDAM GEMPA LALU MENGUNCI KEMBALI
// ----------------------------------------------------------------------------
const Scene4DancingStonesSeismic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Earthquake phase: frame 45..240
  const sim = computeSeismicSimulation(frame, 45, 240, 0, 0);
  const isQuaking = frame >= 45 && frame <= 245;

  // Individual blocks shift micro-horizontally in alternating directions ("dancing stones")
  const danceX1 = isQuaking ? Math.sin(frame * 1.6) * 7.5 : 0;
  const danceX2 = isQuaking ? Math.sin(frame * 1.6 + Math.PI) * 7.5 : 0;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <AndesMountainBackdrop mistActive={false} />

        {/* Seismic Fault Wave on Base Foundation */}
        <SeismicFaultWave y={1705} frame={frame} active={isQuaking} dustExpand={sim.dustExpand} />

        {/* Interlocking Ashlar Wall Performing "Dancing Stones" Action */}
        <g transform={`translate(${165 + sim.quakeX}, ${1080 + sim.quakeY})`}>
          {/* Row 1 - Lower Foundation (Anchored) */}
          <rect x="0" y="380" width="370" height="245" fill="#475569" stroke="#1e293b" strokeWidth="5" />
          <rect x="370" y="380" width="380" height="245" fill="#64748b" stroke="#1e293b" strokeWidth="5" />

          {/* Row 2 - Middle Blocks Sliding Micro-Smoothly with Energy Absorption */}
          <g transform={`translate(${danceX1}, 0)`}>
            <polygon points="0,180 340,180 320,380 0,380" fill="#64748b" stroke="#1e293b" strokeWidth="5" />
            {isQuaking && (
              <text x="160" y="295" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
                ← GESER MIKRO →
              </text>
            )}
          </g>
          <g transform={`translate(${danceX2}, 0)`}>
            <polygon points="340,180 750,180 750,380 320,380" fill="#475569" stroke="#1e293b" strokeWidth="5" />
          </g>

          {/* Row 3 - Upper Blocks with Inward 5-Degree Tilt to Channel Gravity */}
          <polygon points="40,0 360,0 340,180 0,180" fill="#475569" stroke="#1e293b" strokeWidth="5" />
          <polygon points="360,0 710,0 750,180 340,180" fill="#64748b" stroke="#1e293b" strokeWidth="5" />

          {/* Seismic Dissipation Energy Vector Arrows */}
          {isQuaking && (
            <g transform="translate(375, -45)">
              <rect x="-195" y="-30" width="390" height="60" rx="12" fill="#ef4444" stroke="#fef08a" strokeWidth="3" />
              <text x="0" y="8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#ffffff">
                DANCING STONES: REDAM GETARAN!
              </text>
            </g>
          )}

          {frame > 245 && (
            <g transform="translate(375, -45)">
              <rect x="-210" y="-30" width="420" height="60" rx="12" fill="#15803d" stroke="#facc15" strokeWidth="3" />
              <text x="0" y="8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#fef08a">
                GEMPA REDA: MENGUNCI KEMBALI 100% ✓
              </text>
            </g>
          )}
        </g>

        <TimeForgeTopInfoCard
          category="SIMULASI KETAHANAN GEMPA"
          title="MEKANISME SEISMIK INCA"
          chips={[
            { label: "FENOMENA", value: "Dancing Stones", color: "#facc15" },
            { label: "DISIPASI ENERGI", value: "Geser Halus Non-Kaku", color: "#38bdf8" },
            { label: "STABILITAS", value: "Gravitasi Self-Locking", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      <IncaFigure
        x={240}
        footY={1705}
        scale={0.145}
        accessory="headband"
        pose={isQuaking ? "shocked" : "proud"}
        face={isQuaking ? "shocked" : "confident"}
      />
      <IncaFigure
        x={840}
        footY={1705}
        scale={0.145}
        accessory="none"
        pose={isQuaking ? "lunge_action" : "proud"}
        face={isQuaking ? "determined" : "confident"}
        flipX={true}
      />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: REKAYASA RATUSAN TERAS BERTINGKAT (ANDENES) & DRAINASE RESAPAN
// ----------------------------------------------------------------------------
const Scene5TerracesAndenesDrainage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Water drainage stream animation moving downward through the filter layers
  const waterFlowY = (frame * 3.5) % 80;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <AndesMountainBackdrop mistActive={false} rainStormActive={true} />

        {/* Rain Streaks from Mountain Clouds */}
        {Array.from({ length: 30 }).map((_, i) => {
          const rx = (i * 38 + ((frame * 6) % 38)) % 1080;
          const ry = ((i * 75 + frame * 24) % 1200) + 200;
          return (
            <line
              key={`rain-${i}`}
              x1={rx}
              y1={ry}
              x2={rx - 8}
              y2={ry + 32}
              stroke="#bae6fd"
              strokeWidth="2.5"
              opacity="0.45"
            />
          );
        })}

        {/* Cross-Section Cutaway of Andenes Terrace Filter Layers (Y = 1040..1705) */}
        <g transform="translate(130, 980)">
          {/* Steep Mountain Slope Retaining Wall */}
          <polygon points="0,725 180,0 230,0 120,725" fill="#475569" stroke="#1e293b" strokeWidth="4" />

          {/* Layer 1 (Top): Rich Agricultural Soil (Topsoil) */}
          <rect x="230" y="0" width="600" height="120" fill="#78350f" stroke="#451a03" strokeWidth="2" />
          <text x="530" y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fde68a">
            LAPISAN 1: TANAH SUBUR HUMUS (PANGAN)
          </text>

          {/* Layer 2: Sand Filtration Buffer */}
          <rect x="210" y="120" width="620" height="140" fill="#d97706" stroke="#b45309" strokeWidth="2" />
          <text x="520" y="198" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#ffffff">
            LAPISAN 2: PASIR PENYARING DERAS AIR
          </text>

          {/* Layer 3: Crushed Gravel Drainage (Kerikil) */}
          <rect x="180" y="260" width="650" height="180" fill="#64748b" stroke="#334155" strokeWidth="2" />
          {/* Gravel texture dots */}
          {Array.from({ length: 24 }).map((_, gi) => (
            <circle
              key={`grv-${gi}`}
              cx={240 + (gi % 8) * 70}
              cy={295 + Math.floor(gi / 8) * 45}
              r="12"
              fill="#94a3b8"
            />
          ))}
          <text x="500" y="358" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#f8fafc">
            LAPISAN 3: BATU KERIKIL DRAINASE
          </text>

          {/* Layer 4: Large Boulders & Underground Canal Outlet */}
          <rect x="120" y="440" width="710" height="285" fill="#334155" stroke="#1e293b" strokeWidth="2" />
          <text x="475" y="550" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#93c5fd">
            LAPISAN 4: BATU BESAR &amp; 129 KANAL DRAINASE
          </text>

          {/* Flowing Water Indicators Through Filter Down to Outlets */}
          {[310, 490, 670].map((wx, idx) => (
            <g key={`flow-${idx}`} transform={`translate(${wx}, ${100 + waterFlowY})`}>
              <line x1="0" y1="0" x2="0" y2="45" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />
              <polygon points="-6,45 6,45 0,60" fill="#38bdf8" />
            </g>
          ))}
        </g>

        <TimeForgeTopInfoCard
          category="REKAYASA HIDROLOGI & LERENG"
          title="TERAS ANDENES & DRAINASE"
          chips={[
            { label: "FUNGSI", value: "Cegah Erosi & Longsor", color: "#4ade80" },
            { label: "CURAH HUJAN", value: "> 2.000 mm / Tahun", color: "#38bdf8" },
            { label: "SISTEM", value: "4 Lapis Filter Bawah Tanah", color: "#facc15" },
          ]}
          popScale={infoPop}
        />
      </svg>

      <IncaFigure x={260} footY={1705} scale={0.145} accessory="headband" pose="point_forward" face="confident" />
      <IncaFigure x={820} footY={1705} scale={0.145} accessory="none" pose="proud" face="determined" flipX={true} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: PELESTARIAN MODERN & RADAR SATELIT: BERTAHAN 500+ TAHUN
// ----------------------------------------------------------------------------
const Scene6ModernPreservationLegacy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Satellite radar scan beam sweeping over Huayna Picchu & Citadel
  const scanSweepX = interpolate(frame, [0, 333], [120, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const satOrbitX = interpolate(frame, [0, 333], [850, 220], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <AndesMountainBackdrop mistActive={true} />

        {/* Global Monitoring Satellite in Low Earth Orbit */}
        <g transform={`translate(${satOrbitX}, 460)`}>
          {/* Satellite Body & Solar Panels */}
          <rect x="-24" y="-18" width="48" height="36" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="2.5" />
          <rect x="-85" y="-12" width="55" height="24" rx="3" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
          <rect x="30" y="-12" width="55" height="24" rx="3" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
          {/* Radar Radar Dish */}
          <ellipse cx="0" cy="24" rx="16" ry="7" fill="#facc15" />

          {/* High-Precision Laser InSAR Monitoring Beam */}
          <polygon
            points={`0,28 -140,980 140,980`}
            fill="rgba(56, 189, 248, 0.18)"
          />
        </g>

        {/* Vertical Scanning Sensor Line on Citadel Slope */}
        <line x1={scanSweepX} y1="650" x2={scanSweepX} y2="1705" stroke="#38bdf8" strokeWidth="3.5" opacity="0.65" />

        {/* Citadel Standing Intact 500+ Years Later */}
        <g transform="translate(240, 1260)">
          <rect x="0" y="0" width="600" height="260" fill="#475569" stroke="#1e293b" strokeWidth="4" />
          <polygon points="120,-80 480,-80 600,0 0,0" fill="#64748b" stroke="#1e293b" strokeWidth="4" />
          <rect x="235" y="60" width="130" height="200" fill="#0f172a" />
          <circle cx="300" cy="20" r="16" fill="#facc15" />
        </g>

        {/* UNESCO World Heritage & Geotechnical Safety Badge */}
        <g transform="translate(540, 1140)">
          <rect x="-225" y="-34" width="450" height="68" rx="14" fill="#0f172a" stroke="#facc15" strokeWidth="3.5" />
          <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#facc15">
            WARISAN DUNIA UNESCO &amp; SATELIT InSAR
          </text>
          <text x="0" y="22" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#4ade80">
            Pergeseran Geologi 0 mm/Tahun Terjaga Utuh ✓
          </text>
        </g>

        <TimeForgeTopInfoCard
          category="KONSERVASI ABADI"
          title="MAHAKARYA 500+ TAHUN"
          chips={[
            { label: "STATUS", value: "Warisan Dunia UNESCO", color: "#facc15" },
            { label: "MONITORING", value: "Radar Satelit & Sensor Laser", color: "#38bdf8" },
            { label: "KETAHANAN", value: "Bukti Jenius Arsitektur Kuno", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      <IncaFigure x={280} footY={1705} scale={0.145} accessory="headband" pose="proud" face="confident" />
      <IncaFigure x={800} footY={1705} scale={0.145} accessory="none" pose="point_forward" face="confident" flipX={true} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const MachuPicchuExplainer: React.FC = () => {
  const words = subtitleData.words as KineticWord[];

  return (
    <TimeForgeSceneShell
      narrationFile="audio/machu_picchu_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="KEAJAIBAN TEKNIK KUNO"
      badgeTitle="MACHU PICCHU (1450 M)"
      bgmVolume={0.16}
      sfxLayer={
        <>
          <SceneSfxCue from={30} durationInFrames={75} sfx="stamp" volume={0.25} />
          <SceneSfxCue from={SCENE_2_START + 25} durationInFrames={120} sfx="construction" volume={0.42} />
          <SceneSfxCue from={SCENE_3_START + 95} durationInFrames={45} sfx="stamp" volume={0.3} />
          <SceneSfxCue from={SCENE_4_START + 45} durationInFrames={195} sfx="earthquake" volume={0.48} />
          <SceneSfxCue from={SCENE_5_START + 20} durationInFrames={230} sfx="rain" volume={0.32} />
          <SceneSfxCue from={SCENE_6_START + 40} durationInFrames={65} sfx="stamp" volume={0.24} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1MachuPicchuOverview />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2QuarryGraniteCarving />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3AshlarKnifePrecision />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4DancingStonesSeismic />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5TerracesAndenesDrainage />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6ModernPreservationLegacy />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
