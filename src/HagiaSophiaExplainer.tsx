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
import subtitleData from "../content/hagia-sophia/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 332; // 0..332
const SCENE_2_START = 332;
const SCENE_2_DUR = 440; // 332..772
const SCENE_3_START = 772;
const SCENE_3_DUR = 426; // 772..1198
const SCENE_4_START = 1198;
const SCENE_4_DUR = 322; // 1198..1520
const SCENE_5_START = 1520;
const SCENE_5_DUR = 389; // 1520..1909
const SCENE_6_START = 1909;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1909..2273

// ----------------------------------------------------------------------------
// PROPORTIONAL HUMAN FIGURE WRAPPER (1000x1600 Stickman -> scale 0.135..0.155)
// ----------------------------------------------------------------------------
const HagiaFigure: React.FC<{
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
// SHARED ISTANBUL BOSPORUS SKYLINE BACKDROP & COMPACT MARBLE FLOOR (Y >= 1705)
// ----------------------------------------------------------------------------
const IstanbulBosporusBackdrop: React.FC<{ sunsetWarmth?: number }> = ({
  sunsetWarmth = 0.6,
}) => (
  <g>
    <defs>
      <linearGradient id="hsSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#090d16" />
        <stop offset="55%" stopColor={sunsetWarmth > 0.6 ? "#22182b" : "#111827"} />
        <stop offset="100%" stopColor={sunsetWarmth > 0.6 ? "#7c2d12" : "#1e293b"} />
      </linearGradient>
      <linearGradient id="hsDomeLead" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#64748b" />
        <stop offset="55%" stopColor="#475569" />
        <stop offset="100%" stopColor="#334155" />
      </linearGradient>
      <linearGradient id="hsWallOchre" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ea580c" />
        <stop offset="50%" stopColor="#c2410c" />
        <stop offset="100%" stopColor="#9a3412" />
      </linearGradient>
    </defs>

    {/* Istanbul Twilight Sky */}
    <rect x="0" y="0" width="1080" height="1705" fill="url(#hsSky)" />

    {/* Engineering Blueprint Elevation Grid */}
    {Array.from({ length: 10 }).map((_, idx) => (
      <line
        key={`hsvg-${idx}`}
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
        key={`hshg-${idx}`}
        x1="0"
        y1={idx * 120}
        x2="1080"
        y2={idx * 120}
        stroke="rgba(250, 204, 21, 0.05)"
        strokeWidth="1.5"
      />
    ))}

    {/* Distant Bosporus Strait Horizon Shimmer */}
    <rect x="0" y="1595" width="1080" height="110" fill="#0c4a6e" opacity="0.45" />
    <path d="M 0 1635 Q 270 1622 540 1635 T 1080 1635" fill="none" stroke="#38bdf8" strokeWidth="2.5" opacity="0.4" />

    {/* Distant Mediterranean Cypress Silhouettes */}
    {[72, 118, 962, 1012].map((cx, i) => (
      <ellipse
        key={`cyp-${i}`}
        cx={cx}
        cy="1555"
        rx="22"
        ry="145"
        fill="#14532d"
        opacity="0.72"
      />
    ))}

    {/* Compact Imperial Stone Courtyard Floor (Y = 1705..1920) */}
    <rect x="0" y="1705" width="1080" height="215" fill="#1e293b" />
    {Array.from({ length: 12 }, (_, i) => (
      <line
        key={`marb-${i}`}
        x1={i * 95}
        y1="1705"
        x2={i * 95 - 35}
        y2="1920"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="2"
      />
    ))}
    <line x1="0" y1="1705" x2="1080" y2="1705" stroke="#facc15" strokeWidth="3" />
  </g>
);

// ----------------------------------------------------------------------------
// REAL-LIFE HAGIA SOPHIA VECTOR SILHOUETTE (SALMON-OCHRE STRIPES + DOME + 4 MINARETS)
// ----------------------------------------------------------------------------
const HagiaSophiaMonument: React.FC<{
  cx?: number;
  baseY?: number;
  scale?: number;
  showMinarets?: boolean;
  minaretGrow?: number;
  buttressProgress?: number;
  showSensors?: boolean;
  tensionRingGlow?: boolean;
}> = ({
  cx = 540,
  baseY = 1705,
  scale = 1,
  showMinarets = true,
  minaretGrow = 1,
  buttressProgress = 1,
  showSensors = false,
  tensionRingGlow = false,
}) => {
  const frame = useCurrentFrame();
  const sensorPulse = 0.6 + Math.sin(frame * 0.22) * 0.4;

  return (
    <g transform={`translate(${cx}, ${baseY}) scale(${scale})`}>
      {/* Distant Back Pair of Ottoman Minarets */}
      {showMinarets && minaretGrow > 0.05 && (
        <g transform={`scale(1, ${minaretGrow})`} opacity="0.82">
          {[-345, 345].map((mx, i) => (
            <g key={`bmin-${i}`} transform={`translate(${mx}, 0)`}>
              <rect x="-22" y="-310" width="44" height="310" fill="#fed7aa" stroke="#7c2d12" strokeWidth="2.5" />
              <rect x="-15" y="-930" width="30" height="620" fill="#fef3c7" stroke="#78350f" strokeWidth="2.5" />
              {[-660, -785].map((sy, j) => (
                <rect key={`bs-${j}`} x="-21" y={sy} width="42" height="12" rx="3" fill="#b45309" />
              ))}
              <polygon points="-16,-930 16,-930 0,-1055" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
              <line x1="0" y1="-1055" x2="0" y2="-1085" stroke="#facc15" strokeWidth="3" />
            </g>
          ))}
        </g>
      )}

      {/* Main Salmon-Ochre Striped Byzantine Imperial Hall */}
      <g>
        <rect x="-320" y="-360" width="640" height="360" fill="url(#hsWallOchre)" stroke="#431407" strokeWidth="4" />
        {/* Alternating Cream & Salmon Horizontal Courses */}
        {[-65, -145, -225, -305].map((hy, i) => (
          <rect key={`stripe-${i}`} x="-318" y={hy} width="636" height="22" fill="#fed7aa" opacity="0.34" />
        ))}

        {/* Flanking Cascading Semi-Domes (Setengah Kubah Pendamping) */}
        <path d="M -295 -360 A 135 125 0 0 1 -40 -360 Z" fill="url(#hsDomeLead)" stroke="#1e293b" strokeWidth="4" />
        <path d="M 40 -360 A 135 125 0 0 1 295 -360 Z" fill="url(#hsDomeLead)" stroke="#1e293b" strokeWidth="4" />

        {/* Grand Central Square Pier Tambour & Arched Clerestory Tympanum */}
        <rect x="-215" y="-610" width="430" height="250" fill="#c2410c" stroke="#431407" strokeWidth="4" />
        {/* Signature Tympanum Arched Window Grid */}
        {[-150, -90, -30, 30, 90, 150].map((wx, i) => (
          <path
            key={`tymp-${i}`}
            d={`M ${wx - 16} -420 L ${wx - 16} -495 A 16 16 0 0 1 ${wx + 16} -495 L ${wx + 16} -420 Z`}
            fill="#fef08a"
            opacity="0.72"
            stroke="#431407"
            strokeWidth="2.5"
          />
        ))}

        {/* Circular Clerestory Drum with Windows */}
        <rect x="-195" y="-685" width="390" height="75" fill="#d97706" stroke="#431407" strokeWidth="4" />
        {[-165, -124, -82, -41, 0, 41, 82, 124, 165].map((dx, i) => (
          <rect
            key={`drw-${i}`}
            x={dx - 9}
            y="-672"
            width="18"
            height="48"
            rx="9"
            fill="#fef08a"
            opacity="0.82"
            stroke="#431407"
            strokeWidth="2"
          />
        ))}

        {/* Iconic Ribbed Central Lead-Grey Dome (31m Diameter) */}
        <path d="M -205 -685 A 205 180 0 0 1 205 -685 Z" fill="url(#hsDomeLead)" stroke="#1e293b" strokeWidth="4" />
        {[-110, -55, 0, 55, 110].map((rx, i) => (
          <path
            key={`rib-${i}`}
            d={`M ${rx} -685 Q ${rx * 0.4} -845 0 -865`}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="2.5"
            opacity="0.55"
          />
        ))}
        {/* Golden Crescent Finial (Alem) */}
        <line x1="0" y1="-865" x2="0" y2="-918" stroke="#facc15" strokeWidth="5" />
        <circle cx="0" cy="-928" r="14" fill="none" stroke="#facc15" strokeWidth="4.5" />

        {/* Entrance Facade Triple Imperial Doors */}
        {[-95, 0, 95].map((dx, i) => (
          <path
            key={`door-${i}`}
            d={`M ${dx - 24} 0 L ${dx - 24} -115 A 24 24 0 0 1 ${dx + 24} -115 L ${dx + 24} 0 Z`}
            fill="#1e293b"
            stroke="#fde047"
            strokeWidth="3"
          />
        ))}
      </g>

      {/* Massive Stepped Exterior Stone Buttresses (Penopang Mimar Sinan) */}
      {buttressProgress > 0.05 && (
        <g transform={`scale(${buttressProgress}, ${buttressProgress})`}>
          {/* Left Sloped Buttresses */}
          <polygon points="-385,0 -320,0 -320,-420 -355,-420 -385,-140" fill="#b45309" stroke="#431407" strokeWidth="3.5" />
          <polygon points="-255,0 -215,0 -215,-560 -245,-560" fill="#d97706" stroke="#431407" strokeWidth="3" />
          {/* Right Sloped Buttresses */}
          <polygon points="320,0 385,0 385,-140 355,-420 320,-420" fill="#b45309" stroke="#431407" strokeWidth="3.5" />
          <polygon points="215,0 255,0 245,-560 215,-560" fill="#d97706" stroke="#431407" strokeWidth="3" />
        </g>
      )}

      {/* Foreground Flanking Slender Ottoman Minarets */}
      {showMinarets && minaretGrow > 0.05 && (
        <g transform={`scale(1, ${minaretGrow})`}>
          {[-425, 425].map((mx, i) => (
            <g key={`fmin-${i}`} transform={`translate(${mx}, 0)`}>
              {/* Stone Base Pedestal */}
              <rect x="-32" y="-325" width="64" height="325" fill="#ea580c" stroke="#431407" strokeWidth="3" />
              {/* Cream Cylindrical Shaft */}
              <rect x="-19" y="-1025" width="38" height="700" fill="#fffbeb" stroke="#78350f" strokeWidth="3" />
              {/* Three Carved Serefe Balconies */}
              {[-595, -745, -895].map((sy, j) => (
                <rect key={`srf-${j}`} x="-28" y={sy} width="56" height="14" rx="4" fill="#d97706" stroke="#431407" strokeWidth="2.5" />
              ))}
              {/* Tall Lead-Grey Conical Spire */}
              <polygon points="-21,-1025 21,-1025 0,-1165" fill="#475569" stroke="#1e293b" strokeWidth="3" />
              <line x1="0" y1="-1165" x2="0" y2="-1202" stroke="#facc15" strokeWidth="4" />
              <circle cx="0" cy="-1208" r="8" fill="#facc15" />
            </g>
          ))}
        </g>
      )}

      {/* Optional Modern Steel Tension Ring Around Dome Base */}
      {tensionRingGlow && (
        <ellipse
          cx="0"
          cy="-685"
          rx="208"
          ry="18"
          fill="none"
          stroke="#4ade80"
          strokeWidth="6"
          opacity={sensorPulse}
        />
      )}

      {/* Optional Real-Time Seismic Telemetry Accelerometers */}
      {showSensors && (
        <g>
          {[
            [0, -865],
            [-195, -685],
            [195, -685],
            [-425, -1015],
            [425, -1015],
            [-215, -360],
            [215, -360],
          ].map(([sx, sy], idx) => (
            <g key={`sen-${idx}`} transform={`translate(${sx}, ${sy})`}>
              <circle cx="0" cy="0" r="18" fill="rgba(56, 189, 248, 0.25)" opacity={sensorPulse} />
              <circle cx="0" cy="0" r="8" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: IKON KUBAH 31 METER & EMPAT MENARA DI ISTANBUL
// ----------------------------------------------------------------------------
const Scene1IconicHagiaSophia: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delay card pop-in until frame 58 so CoverBadge frames 0..57 stay clean sky
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const domeCalliper = interpolate(frame, [62, 185], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <IstanbulBosporusBackdrop sunsetWarmth={0.85} />
        <HagiaSophiaMonument cx={540} baseY={1705} scale={0.93} showMinarets={true} />

        {/* Live 31-Meter Dome Diameter Span Calliper Over Central Dome */}
        <g opacity={domeCalliper}>
          <line x1={540 - 190 * domeCalliper} y1="955" x2={540 + 190 * domeCalliper} y2="955" stroke="#facc15" strokeWidth="4" strokeDasharray="10 6" />
          <line x1={540 - 190 * domeCalliper} y1="935" x2={540 - 190 * domeCalliper} y2="975" stroke="#facc15" strokeWidth="4" />
          <line x1={540 + 190 * domeCalliper} y1="935" x2={540 + 190 * domeCalliper} y2="975" stroke="#facc15" strokeWidth="4" />
          <rect x="395" y="880" width="290" height="58" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="540" y="916" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#facc15">
            DIAMETER KUBAH: {(31 * domeCalliper).toFixed(1)} M
          </text>
        </g>
      </svg>

      {/* Proportional Visitors in Foreground Courtyard */}
      <HagiaFigure x={165} scale={0.135} accessory="none" pose="proud" />
      <HagiaFigure x={910} scale={0.135} accessory="turban" pose="point_forward" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <TimeForgeTopInfoCard
            category="MAHA KARYA DUNIA"
            title="HAGIA SOPHIA (ISTANBUL, TURKI)"
            chips={[
              { label: "DIBANGUN", value: "532–537 M (5 Tahun)" },
              { label: "DIAMETER KUBAH", value: "31 Meter Raksasa", color: "#facc15" },
              { label: "USIA KARYA", value: "Hampir 1.500 Tahun", color: "#4ade80" },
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
// SCENE 2: 532–537 M — JUSTINIANUS I, ANTHEMIUS & ISIDORUS DALAM 5 TAHUN
// ----------------------------------------------------------------------------
const Scene2TwoScientistsFiveYears: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const yearProg = interpolate(frame, [40, 260], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const currentYear = Math.round(532 + yearProg * 5);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <IstanbulBosporusBackdrop sunsetWarmth={0.6} />

        {/* Rising Byzantine Brick & Stone Structure Without Minarets + Timber Scaffolding */}
        <g transform="translate(540, 1705) scale(0.88)">
          <HagiaSophiaMonument
            cx={0}
            baseY={0}
            scale={1}
            showMinarets={false}
            buttressProgress={0.45}
          />
          {/* Timber Construction Cranes */}
          <rect x="-365" y="-560" width="16" height="560" fill="#78350f" />
          <line x1="-365" y1="-545" x2="-155" y2="-685" stroke="#92400e" strokeWidth="12" />
          <line x1="-155" y1="-685" x2="-155" y2="-480" stroke="#facc15" strokeWidth="4" />
        </g>

        {/* Open-Sky Engineering Speed Gauge (532 M -> 537 M in Only 5 Years!) */}
        <g transform="translate(115, 515)">
          <rect x="0" y="0" width="850" height="175" rx="18" fill="rgba(15, 23, 42, 0.9)" stroke="#38bdf8" strokeWidth="3.5" />
          <text x="425" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#38bdf8">
            REKOR KECEPATAN KONSTRUKSI KAISAR JUSTINIANUS I: {currentYear} M
          </text>
          <rect x="65" y="72" width="720" height="24" rx="12" fill="#1e293b" />
          <rect x="65" y="72" width={720 * yearProg} height="24" rx="12" fill="#facc15" />
          <text x="65" y="135" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#cbd5e1">
            532 M • Anthemius (Ahli Fisika)
          </text>
          <text x="785" y="135" textAnchor="end" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#4ade80">
            537 M • Isidorus (Matematikawan)
          </text>
        </g>
      </svg>

      {/* Two Mathematician-Physicist Master Builders Discussing Dome Geometry */}
      <HagiaFigure x={225} scale={0.15} accessory="none" pose="point_forward" />
      <HagiaFigure x={855} scale={0.15} accessory="none" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="SEJARAH PEMBANGUNAN"
          title="DUA ILMUWAN FISIKA & MATEMATIKA"
          chips={[
            { label: "KAISAR PENDUKUNG", value: "Justinianus I (532 M)" },
            { label: "PERANCANG UTAMA", value: "Anthemius & Isidorus", color: "#38bdf8" },
            { label: "WAKTU RAMPUNG", value: "Hanya 5 Tahun (537 M)", color: "#4ade80" },
          ]}
          accentColor="#38bdf8"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: TEROBOSAN ARSITEKTUR PENDENTIVE — KUBAH BUNDAR DI ATAS PERSEGI
// ----------------------------------------------------------------------------
const Scene3PendentiveMechanics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const domeDrop = interpolate(frame, [35, 145], [-160, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const forceFlow = -(frame * 4.5) % 60;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <IstanbulBosporusBackdrop sunsetWarmth={0.45} />

        {/* Live 3D Isometric Architectural Cutaway Directly in Open Canvas */}
        <g transform="translate(540, 1345)">
          {/* 1. Bottom Square Room Floor Grid (Ruang Bawah Persegi) */}
          <polygon
            points="0,245 -320,95 0,-55 320,95"
            fill="rgba(56, 189, 248, 0.14)"
            stroke="#38bdf8"
            strokeWidth="4"
          />
          <text x="0" y="135" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#38bdf8">
            RUANG BAWAH PERSEGI EMPAT (31 × 31 M)
          </text>

          {/* 4 Towering Stone Corner Piers (4 Pilar Utama Penyalur Beban) */}
          {[
            { x: -305, y: 95, tag: "PILAR 1" },
            { x: 305, y: 95, tag: "PILAR 2" },
            { x: 0, y: 245, tag: "PILAR DEPAN" },
          ].map((p, idx) => (
            <g key={`pier-${idx}`}>
              <rect x={p.x - 28} y={p.y - 365} width="56" height="365" fill="#9a3412" stroke="#fed7aa" strokeWidth="3.5" />
              {/* Animated Downward Load Force Line Inside Each Main Pier */}
              <line
                x1={p.x}
                y1={p.y - 350}
                x2={p.x}
                y2={p.y - 10}
                stroke="#facc15"
                strokeWidth="5"
                strokeDasharray="16 14"
                strokeDashoffset={forceFlow}
              />
            </g>
          ))}

          {/* 2. Four Curved Spherical Triangle Pendentives Transitioning Square -> Circle */}
          <path
            d="M -305 -270 Q -150 -385 -195 -420 L -305 -270 Z"
            fill="#f59e0b"
            opacity="0.88"
            stroke="#fef08a"
            strokeWidth="4"
          />
          <path
            d="M 305 -270 Q 150 -385 195 -420 L 305 -270 Z"
            fill="#f59e0b"
            opacity="0.88"
            stroke="#fef08a"
            strokeWidth="4"
          />
          {/* Front Curved Pendentive Triangular Shells */}
          <path
            d="M -305 -270 Q -145 -315 0 -270 Q -105 -395 -195 -420 Z"
            fill="#fb923c"
            opacity="0.92"
            stroke="#fef08a"
            strokeWidth="4"
          />
          <path
            d="M 305 -270 Q 145 -315 0 -270 Q 105 -395 195 -420 Z"
            fill="#fb923c"
            opacity="0.92"
            stroke="#fef08a"
            strokeWidth="4"
          />

          {/* 3. Circular Dome Settling Perfectly Onto Pendentive Ring */}
          <g transform={`translate(0, ${domeDrop})`}>
            <ellipse cx="0" cy="-420" rx="205" ry="44" fill="rgba(250, 204, 21, 0.25)" stroke="#facc15" strokeWidth="5" />
            <path d="M -205 -420 A 205 205 0 0 1 205 -420 Z" fill="rgba(100, 116, 139, 0.85)" stroke="#facc15" strokeWidth="4.5" />
            <text x="0" y="-505" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#fef08a">
              KUBAH BUNDAR 31 M
            </text>
          </g>

          {/* Compact Callout Labels */}
          <rect x="-460" y="-365" width="235" height="66" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#fb923c" strokeWidth="3" />
          <text x="-342" y="-338" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fb923c">
            4 SEGITIGA PENDENTIVE
          </text>
          <text x="-342" y="-314" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="700" fill="#ffffff">
            Penyalur Beban ke Sudut
          </text>

          <rect x="225" y="-365" width="235" height="66" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="342" y="-338" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            TANPA TIANG TENGAH
          </text>
          <text x="342" y="-314" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="700" fill="#ffffff">
            Gaya Turun ke 4 Pilar Utama
          </text>
        </g>
      </svg>

      <HagiaFigure x={135} scale={0.14} accessory="none" pose="point_forward" />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TEROBOSAN STRUKTUR"
          title="TEKNIK PENDENTIVE BERSKALA RAKSASA"
          chips={[
            { label: "GEOMETRI KUBAH", value: "Bundar di Atas Persegi", color: "#facc15" },
            { label: "ELEMEN TRANSISI", value: "4 Segitiga Lengkung", color: "#fb923c" },
            { label: "PENYALUR BEBAN", value: "4 Pilar Utama di Sudut", color: "#38bdf8" },
          ]}
          accentColor="#fb923c"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: MATERIAL BATA BERPORI RINGAN DARI PULAU RHODES
// ----------------------------------------------------------------------------
const Scene4RhodesPorousBricks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const sinkY = interpolate(frame, [20, 120], [55, 195], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const floatBob = Math.sin(frame * 0.14) * 6;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <IstanbulBosporusBackdrop sunsetWarmth={0.65} />

        {/* Dome Rib Sample Built From Pale Lightweight Rhodes Bricks */}
        <g transform="translate(540, 865)">
          <path d="M -320 0 A 320 265 0 0 1 320 0" fill="none" stroke="#fef3c7" strokeWidth="36" strokeDasharray="38 14" />
          <path d="M -320 0 A 320 265 0 0 1 320 0" fill="none" stroke="#d97706" strokeWidth="10" strokeDasharray="38 14" opacity="0.45" />
          <rect x="-200" y="-120" width="400" height="72" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="-89" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
            LENGKUNG KUBAH BATA PULAU RHODES
          </text>
          <text x="0" y="-64" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#ffffff">
            Bobot jauh lebih ringan + adukan tebal peredam getaran
          </text>
        </g>

        {/* Live Water Buoyancy Lab Vessels Directly on Courtyard Floor */}
        {/* Left Vessel: Ordinary Heavy Dense Brick Sinks */}
        <g transform="translate(290, 1295)">
          <rect x="-145" y="0" width="290" height="275" rx="12" fill="rgba(14, 165, 233, 0.18)" stroke="#94a3b8" strokeWidth="4" />
          <rect x="-141" y="55" width="282" height="216" fill="rgba(56, 189, 248, 0.25)" />
          {/* Heavy Brick Sunk at Bottom */}
          <g transform={`translate(0, ${sinkY})`}>
            <rect x="-65" y="0" width="130" height="58" rx="6" fill="#991b1b" stroke="#450a0a" strokeWidth="3" />
            <text x="0" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#ffffff">
              BATA BIASA (BERAT)
            </text>
          </g>
          <rect x="-135" y="290" width="270" height="56" rx="12" fill="rgba(15, 23, 42, 0.92)" stroke="#ef4444" strokeWidth="3" />
          <text x="0" y="324" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#f87171">
            ✗ TENGGELAM • BERISIKO AMBRUK
          </text>
        </g>

        {/* Right Vessel: Pale Porous Light Brick from Island of Rhodes Floats */}
        <g transform="translate(790, 1295)">
          <rect x="-145" y="0" width="290" height="275" rx="12" fill="rgba(14, 165, 233, 0.18)" stroke="#4ade80" strokeWidth="4" />
          <rect x="-141" y="55" width="282" height="216" fill="rgba(56, 189, 248, 0.25)" />
          {/* Porous Rhodes Brick Floating Near Water Surface */}
          <g transform={`translate(0, ${38 + floatBob})`}>
            <rect x="-65" y="0" width="130" height="58" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
            {[-42, -18, 12, 38, -28, 25].map((px, i) => (
              <circle key={`pr-${i}`} cx={px} cy={i % 2 === 0 ? 18 : 42} r="4.5" fill="#92400e" opacity="0.55" />
            ))}
            <text x="0" y="35" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#78350f">
              BATA RHODES
            </text>
          </g>
          <rect x="-135" y="290" width="270" height="56" rx="12" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="324" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
            ✓ MENGAPUNG • RINGAN BERPORI
          </text>
        </g>
      </svg>

      <HagiaFigure x={115} scale={0.14} accessory="none" pose="point_forward" />
      <HagiaFigure x={975} scale={0.14} accessory="none" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="INOVASI MATERIAL RINGAN"
          title="BATU BATA BERPORI PULAU RHODES"
          chips={[
            { label: "ASAL MATERIAL", value: "Lempung Pulau Rhodes" },
            { label: "SIFAT FISIK", value: "Berpori & Mengapung", color: "#38bdf8" },
            { label: "ADUKAN MORTAR", value: "Tebal Penyerap Getaran", color: "#4ade80" },
          ]}
          accentColor="#38bdf8"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: ERA UTSMANIYAH (PASCA 1453) — 4 MINARET & PENOPANG MIMAR SINAN
// ----------------------------------------------------------------------------
const Scene5OttomanReinforcement: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const buttressGrow = interpolate(frame, [25, 130], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const minaretGrow = interpolate(frame, [120, 250], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <IstanbulBosporusBackdrop sunsetWarmth={0.9} />

        <HagiaSophiaMonument
          cx={540}
          baseY={1705}
          scale={0.91}
          showMinarets={true}
          minaretGrow={minaretGrow}
          buttressProgress={buttressGrow}
        />

        {/* Animated Structural Equilibrium Arrows Countering Lateral Outward Push */}
        <g transform="translate(540, 1465)">
          <path d="M -415 0 L -325 0" stroke="#4ade80" strokeWidth="7" />
          <polygon points="-320,0 -346,-16 -346,16" fill="#4ade80" />
          <path d="M 415 0 L 325 0" stroke="#4ade80" strokeWidth="7" />
          <polygon points="320,0 346,-16 346,16" fill="#4ade80" />
        </g>
      </svg>

      <HagiaFigure x={125} scale={0.145} accessory="turban" pose="point_forward" />
      <HagiaFigure x={955} scale={0.145} accessory="none" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TRANSFORMASI ERA UTSMANIYAH"
          title="4 MINARET & PENOPANG MIMAR SINAN"
          chips={[
            { label: "ERA PERKUATAN", value: "Kesultanan Utsmaniyah 1453" },
            { label: "PENOPANG BARU", value: "Dinding Buttress Raksasa", color: "#fb923c" },
            { label: "PENAMBAHAN IKON", value: "4 Menara Minaret Simetris", color: "#facc15" },
          ]}
          accentColor="#facc15"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: KONSERVASI TAHAN GEMPA MODERN DI JALUR SESAR ISTANBUL
// ----------------------------------------------------------------------------
const Scene6ModernSeismicConservation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const waveActive = frame >= 30 && frame < 245;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <IstanbulBosporusBackdrop sunsetWarmth={0.5} />

        {/* Hagia Sophia Standing Steadily Above Active Seismic Test Wave */}
        <HagiaSophiaMonument
          cx={540}
          baseY={1705}
          scale={0.91}
          showMinarets={true}
          buttressProgress={1}
          showSensors={true}
          tensionRingGlow={true}
        />

        {/* Built-in TimeForge Seismic Fault Wave Along Foundation */}
        <SeismicFaultWave y={1712} frame={frame} active={waveActive} dustExpand={0} />

        {/* Compact Conservation Diagnostics Badges */}
        <rect x="315" y="1595" width="450" height="62" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
        <text x="540" y="1632" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
          ✓ CINCIN TARIK &amp; SENSOR SESAR ANATOLIA AKTIF
        </text>
      </svg>

      {/* Modern Turkish Structural Conservation Engineers */}
      <HagiaFigure x={150} scale={0.145} accessory="hard_hat" pose="point_forward" />
      <HagiaFigure x={930} scale={0.145} accessory="hard_hat" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="KONSERVASI TAHAN GEMPA MODERN"
          title="PERLINDUNGAN DI ZONA SESAR AKTIF"
          chips={[
            { label: "PERKUATAN KUBAH", value: "Cincin Tarik Elastis", color: "#4ade80" },
            { label: "PEMANTAUAN", value: "Sensor Getaran 24/7", color: "#38bdf8" },
            { label: "STATUS DUNIA", value: "Warisan UNESCO Kokoh", color: "#facc15" },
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
export const HagiaSophiaExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={25} durationInFrames={60} sfx="stamp" volume={0.48} />
      <SceneSfxCue from={360} durationInFrames={120} sfx="construction" volume={0.42} />
      <SceneSfxCue from={805} durationInFrames={110} sfx="construction" volume={0.38} />
      <SceneSfxCue from={925} durationInFrames={55} sfx="stamp" volume={0.46} />
      <SceneSfxCue from={1240} durationInFrames={80} sfx="stamp" volume={0.42} />
      <SceneSfxCue from={1555} durationInFrames={130} sfx="construction" volume={0.44} />
      <SceneSfxCue from={1940} durationInFrames={140} sfx="earthquake" volume={0.38} />
      <SceneSfxCue from={2130} durationInFrames={60} sfx="stamp" volume={0.48} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/hagia_sophia_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="ARSITEKTUR PERADABAN"
      badgeTitle="HAGIA SOPHIA (537 M)"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1IconicHagiaSophia />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2TwoScientistsFiveYears />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3PendentiveMechanics />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4RhodesPorousBricks />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5OttomanReinforcement />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6ModernSeismicConservation />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
