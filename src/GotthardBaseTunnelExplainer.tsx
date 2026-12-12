import React from "react";
import {
  AbsoluteFill,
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
import subtitlesData from "../content/gotthard-base-tunnel/subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.durationFrames; // 2418 frames (80.10s)

// Narration pause midpoints locked from subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 550; // 0..550: Rekor Terowongan Alpen 57,1 Km & Kedalaman 2.450 M
const SCENE_2_START = 550;
const SCENE_2_DUR = 493; // 550..1043: 4 Mesin Bor TBM Raksasa & Patahan Piora Syncline
const SCENE_3_START = 1043;
const SCENE_3_DUR = 520; // 1043..1563: Panas Geotermal 46°C & Ventilasi Poros 800 Meter
const SCENE_4_START = 1563;
const SCENE_4_DUR = 357; // 1563..1920: Dua Tabung Paralel, 178 Lorong Silang & Stasiun Evakuasi
const SCENE_5_START = 1920;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 1920..2418: Kereta Cepat 250 Km/Jam & Ribuan Sensor Serat Optik

// ----------------------------------------------------------------------------
// PROPORTIONAL ENGINEER FIGURE (Stickman scale 0.135..0.165, real-world proportion)
// ----------------------------------------------------------------------------
interface EngineerFigureProps {
  x: number;
  footY?: number;
  scale?: number;
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked" | "shivering_cry";
  accessory?: "hard_hat" | "headband" | "none";
  flipX?: boolean;
  zIndex?: number;
}

const EngineerFigure: React.FC<EngineerFigureProps> = ({
  x,
  footY = 1710,
  scale = 0.155,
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
// SCENE 1: REKOR TEROWONGAN ALPEN 57,1 KM & KEDALAMAN 2.450 M (0..550)
// ----------------------------------------------------------------------------
const Scene1RekorAlpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Scan line animation moving along mountain cross section
  const scanX = interpolate(frame, [0, 550], [100, 980], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          {/* Alpine Azure Sky */}
          <linearGradient id="alpineSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="45%" stopColor="#38bdf8" />
            <stop offset="80%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#f0f9ff" />
          </linearGradient>

          {/* Deep Mountain Bedrock Strata Gradient */}
          <linearGradient id="alpsRockStrata" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="30%" stopColor="#1e293b" />
            <stop offset="70%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>

          {/* Glowing Tunnel Laser Alignment */}
          <linearGradient id="tunnelGlowGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>

        {/* 1. Backdrop: Alpine Sky & Clouds (Y = 0..860) */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="880" fill="url(#alpineSky)" />

        {/* Snow Clouds drifting over Alps */}
        <ellipse cx="240" cy="460" rx="220" ry="60" fill="#ffffff" opacity="0.65" />
        <ellipse cx="820" cy="480" rx="260" ry="70" fill="#ffffff" opacity="0.55" />

        {/* 2. Majestic Snow-Capped Alps Mountain Peaks (Y = 440..880) */}
        {/* Background Mountain Peaks */}
        <polygon points="120,720 380,480 640,740" fill="#64748b" opacity="0.7" />
        <polygon points="380,480 430,530 380,550 330,530" fill="#f8fafc" />
        <polygon points="520,760 780,450 1040,760" fill="#475569" opacity="0.8" />
        <polygon points="780,450 840,510 780,535 720,510" fill="#f8fafc" />

        {/* Forefront Massif: Piz Vatgira & Gotthard Pass Ridge (Summit 3,100 m) */}
        <polygon
          points="0,860 180,680 340,620 540,520 740,640 920,600 1080,840 1080,880 0,880"
          fill="#334155"
          stroke="#1e293b"
          strokeWidth="3"
        />
        {/* Glacier Ice and Snow Caps on Main Ridge */}
        <polygon points="540,520 580,580 540,610 490,570" fill="#ffffff" stroke="#e0f2fe" strokeWidth="2" />
        <polygon points="340,620 375,665 340,685 305,660" fill="#ffffff" stroke="#e0f2fe" strokeWidth="2" />
        <polygon points="920,600 955,645 920,670 885,640" fill="#ffffff" stroke="#e0f2fe" strokeWidth="2" />

        {/* Summit Elevation Indicator Badge */}
        <g transform="translate(540, 480)">
          <rect x="-110" y="-18" width="220" height="36" rx="6" fill="rgba(15, 23, 42, 0.9)" stroke="#facc15" strokeWidth="2" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#facc15">
            PUNCAK ALPEN 3.100 M
          </text>
        </g>

        {/* 3. Massive Bedrock Cross-Section (Y = 860..1640) */}
        <rect x="0" y="860" width={VIDEO_WIDTH} height="780" fill="url(#alpsRockStrata)" stroke="#1e293b" strokeWidth="4" />

        {/* Geological Layer Strata Lines (Granit, Gneis, Sekis Mika) */}
        {[960, 1080, 1200, 1320, 1440, 1560].map((gy, i) => (
          <path
            key={`strata-${i}`}
            d={`M 0 ${gy} Q 280 ${gy - 30 + (i % 3) * 20} 540 ${gy + 15} T 1080 ${gy - 10}`}
            fill="none"
            stroke="#1e293b"
            strokeWidth="3.5"
            strokeDasharray={i % 2 === 0 ? "none" : "12 6"}
          />
        ))}

        {/* Depth Dimension Line (Panah Kedalaman 2.450 Meter di Bawah Puncak) */}
        <g id="depthDimensionLine" transform="translate(540, 0)">
          <line x1="0" y1="520" x2="0" y2="1390" stroke="#facc15" strokeWidth="3" strokeDasharray="8 6" />
          {/* Top Arrowhead */}
          <polygon points="0,520 -8,536 8,536" fill="#facc15" />
          {/* Bottom Arrowhead at Tunnel Line */}
          <polygon points="0,1390 -8,1374 8,1374" fill="#facc15" />
          {/* Depth Callout Plaque */}
          <rect x="-140" y="810" width="280" height="54" rx="10" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="835" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#94a3b8">
            KEDALAMAN EKSTREM
          </text>
          <text x="0" y="854" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
            2.450 Meter di Bawah Puncak
          </text>
        </g>

        {/* 4. Gotthard Base Tunnel Horizontal Alignment (Y = 1390) */}
        {/* Main Base Tunnel Bore Line across 57,1 Km */}
        <rect x="60" y="1375" width="960" height="30" rx="15" fill="#020617" stroke="#38bdf8" strokeWidth="4" />
        <rect x="65" y="1382" width="950" height="16" rx="8" fill="url(#tunnelGlowGrad)" opacity="0.9" />

        {/* Real-time Tracking Pulse / Scanner */}
        <circle cx={scanX} cy="1390" r="14" fill="#facc15" stroke="#ffffff" strokeWidth="3" />
        <line x1={scanX} y1="860" x2={scanX} y2="1640" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />

        {/* North Portal: Erstfeld (Kiri) */}
        <g transform="translate(60, 1390)">
          <polygon points="0,-40 50,-40 50,40 0,40" fill="#1e293b" stroke="#38bdf8" strokeWidth="3" />
          <rect x="-10" y="-75" width="130" height="30" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="55" y="-55" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#38bdf8">
            ERSTFELD (UTARA)
          </text>
        </g>

        {/* South Portal: Bodio (Kanan) */}
        <g transform="translate(970, 1390)">
          <polygon points="50,-40 0,-40 0,40 50,40" fill="#1e293b" stroke="#38bdf8" strokeWidth="3" />
          <rect x="-70" y="-75" width="120" height="30" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="-10" y="-55" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#38bdf8">
            BODIO (SELATAN)
          </text>
        </g>

        {/* Tunnel Length Banner Badge */}
        <g transform="translate(540, 1435)">
          <rect x="-190" y="0" width="380" height="42" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="27" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#38bdf8" letterSpacing="1.5">
            PANJANG TUNNEL: 57,1 KILOMETER
          </text>
        </g>

        {/* 5. Surface Survey & Observation Platform (Y = 1640..1920) */}
        <rect x="0" y="1640" width={VIDEO_WIDTH} height="280" fill="#1e293b" />
        {/* Reinforced Safety Concrete Barrier */}
        <rect x="0" y="1630" width={VIDEO_WIDTH} height="22" fill="#475569" stroke="#0f172a" strokeWidth="2" />
        {/* Yellow Diagonal Safety Stripes on Portal Verge */}
        {Array.from({ length: 18 }).map((_, i) => (
          <polygon
            key={`strp-${i}`}
            points={`${i * 60},1630 ${i * 60 + 25},1630 ${i * 60 + 10},1652 ${i * 60 - 15},1652`}
            fill="#facc15"
          />
        ))}

        {/* Top Educational Information Card */}
        <TimeForgeTopInfoCard
          category="REKOR INFRASTRUKTUR DUNIA"
          title="GOTTHARD BASE TUNNEL 57,1 KM"
          chips={[
            { label: "Panjang Terowongan", value: "57,1 Km (Rekor Terpanjang)", color: "#facc15" },
            { label: "Kedalaman Maksimal", value: "2.450 M di Bawah Alpen", color: "#38bdf8" },
            { label: "Waktu Konstruksi", value: "17 Tahun (1999–2016)", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Geotechnical Engineers & Surveyors Standing on Portal Observation Ledge */}
      <EngineerFigure x={180} footY={1650} scale={0.16} pose="point_forward" face="confident" accessory="hard_hat" />
      <EngineerFigure x={300} footY={1650} scale={0.155} pose="proud" face="confident" accessory="hard_hat" />
      <EngineerFigure x={420} footY={1650} scale={0.15} pose="lunge_action" face="determined" accessory="hard_hat" />
      <EngineerFigure x={760} footY={1650} scale={0.155} pose="proud" face="confident" accessory="hard_hat" flipX />
      <EngineerFigure x={890} footY={1650} scale={0.16} pose="point_forward" face="determined" accessory="hard_hat" flipX />
      {/* Background surveyors on upper ledge */}
      <EngineerFigure x={240} footY={1530} scale={0.13} pose="proud" face="confident" accessory="hard_hat" />
      <EngineerFigure x={830} footY={1530} scale={0.13} pose="point_forward" face="confident" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: 4 MESIN BOR TBM RAKSASA & PATAHAN PIORA SYNCLINE (550..1043)
// ----------------------------------------------------------------------------
const Scene2MesinTbmPiora: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Rotating TBM Cutterhead (Continuous rotation @ 30 FPS)
  const cutterRotation = (frame * 3.5) % 360;
  // Rock chips flying from cutterhead contact point
  const chipCycle = (frame * 15) % 180;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          {/* Underground Excavation Chamber Gradient */}
          <linearGradient id="tbmCavernBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="40%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>

          {/* Fault Zone Piora Water Pressure Glow */}
          <radialGradient id="pioraFaultGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#0369a1" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#082f49" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Deep Tunneling Cavern Interior */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#tbmCavernBg)" />

        {/* Granite Rock Face Ahead of Tunnel (Sisi Kanan X = 760..1080) */}
        <rect x="760" y="440" width="320" height="1200" fill="#334155" stroke="#1e293b" strokeWidth="4" />
        {/* Fractured Granite Texture */}
        {[520, 640, 780, 920, 1060, 1200, 1340, 1480].map((ry, i) => (
          <path
            key={`rck-${i}`}
            d={`M 760 ${ry} L 840 ${ry - 20} L 920 ${ry + 30} L 1020 ${ry - 10} L 1080 ${ry + 20}`}
            fill="none"
            stroke="#1e293b"
            strokeWidth="3"
          />
        ))}

        {/* DANGEROUS FAULT ZONE: PIORA SYNCLINE (Gula Marmer Berair Tekanan 100 Bar) */}
        <g id="pioraSynclineFault" transform="translate(860, 660)">
          {/* Pressure Aura */}
          <circle cx="0" cy="0" r="130" fill="url(#pioraFaultGlow)" />
          {/* Deep Fault Crevasse / Crack */}
          <path
            d="M -40 -150 Q -10 -70 -30 0 Q -50 70 -20 150"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* High-Pressure Water Jetting out of Fault */}
          <path
            d="M -30 0 Q -80 -20 -150 -10 Q -90 10 -30 0"
            fill="#bae6fd"
            opacity="0.75"
          />
          {/* Danger Warning Sign Plaque */}
          <rect x="-110" y="-120" width="220" height="48" rx="8" fill="#7f1d1d" stroke="#ef4444" strokeWidth="3" />
          <text x="0" y="-98" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#fecaca">
            ZONA PATAHAN BERTEKANAN
          </text>
          <text x="0" y="-82" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#facc15">
            PIORA SYNCLINE 100 BAR
          </text>
        </g>

        {/* 1. TUNNEL BORING MACHINE (TBM "HEIDI / SISSI") - 400 Meter Length */}
        {/* TBM Main Shield & Backup Gantry */}
        <g id="tbmMachineBody">
          {/* Precast Concrete Segment Lining Rings Installed behind TBM */}
          {[60, 140, 220, 300, 380].map((sx, i) => (
            <g key={`seg-${i}`}>
              <rect x={sx} y="590" width="70" height="500" fill="#475569" stroke="#64748b" strokeWidth="3" />
              <line x1={sx + 35} y1="590" x2={sx + 35} y2="1090" stroke="#334155" strokeWidth="2" strokeDasharray="14 10" />
            </g>
          ))}

          {/* TBM Backup Support Train Chassis (Gantry Trailer) */}
          <rect x="180" y="700" width="360" height="280" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="4" />
          {/* Mechanical Hydraulic Thrust Cylinders (Daya Dorong Ribuan Ton) */}
          {[720, 780, 840, 900].map((hy, idx) => (
            <g key={`hyd-${idx}`}>
              <rect x="520" y={hy} width="120" height="24" rx="4" fill="#64748b" stroke="#0f172a" strokeWidth="2.5" />
              <rect x="620" y={hy + 3} width="60" height="18" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
            </g>
          ))}

          {/* TBM Front Main Bearing & Protective Shield (X = 640..760) */}
          <rect x="640" y="590" width="130" height="500" rx="8" fill="#d97706" stroke="#92400e" strokeWidth="4" />
          <text
            x="690"
            y="840"
            textAnchor="middle"
            transform="rotate(-90 690 840)"
            fontFamily="Plus Jakarta Sans"
            fontSize="24"
            fontWeight="900"
            fill="#0f172a"
            letterSpacing="5"
          >
            TBM SISSI • 400 M
          </text>

          {/* Muck Conveyor Belt carrying crushed Alps rock fragments (28,2 Juta Ton) */}
          <rect x="80" y="1260" width="580" height="34" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="2" />
          {/* Moving rock rubble on conveyor */}
          {Array.from({ length: 16 }).map((_, i) => (
            <circle
              key={`muck-${i}`}
              cx={90 + ((i * 36 + frame * 8) % 560)}
              cy={1270 + (i % 3) * 4}
              r={7 + (i % 3) * 2}
              fill="#94a3b8"
            />
          ))}

          {/* 2. ROTATING CIRCULAR CUTTERHEAD (Diameter ~9.5 Meter) */}
          <g transform="translate(770, 840)">
            {/* Massive Circular Cutting Wheel Outer Rim */}
            <circle cx="0" cy="0" r="250" fill="#b45309" stroke="#78350f" strokeWidth="7" />
            {/* Rotating Cutter Spokes & Disc Cutters */}
            <g transform={`rotate(${cutterRotation})`}>
              {/* Radial Heavy Steel Spokes */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line
                  key={`spk-${deg}`}
                  x1="0"
                  y1="0"
                  x2={Math.cos((deg * Math.PI) / 180) * 245}
                  y2={Math.sin((deg * Math.PI) / 180) * 245}
                  stroke="#78350f"
                  strokeWidth="13"
                />
              ))}
              {/* Heavy Tungsten Carbide Disc Cutters (Pemotong Batuan Granit) */}
              {[50, 100, 150, 195, 235].map((rad, ri) => (
                <g key={`ring-${ri}`}>
                  {Array.from({ length: 6 + ri * 2 }).map((_, di) => {
                    const dang = (di / (6 + ri * 2)) * Math.PI * 2;
                    return (
                      <circle
                        key={`disc-${ri}-${di}`}
                        cx={Math.cos(dang) * rad}
                        cy={Math.sin(dang) * rad}
                        r="9.5"
                        fill="#f8fafc"
                        stroke="#0f172a"
                        strokeWidth="3"
                      />
                    );
                  })}
                </g>
              ))}
              {/* Center Pivot Cutter Boss */}
              <circle cx="0" cy="0" r="46" fill="#facc15" stroke="#92400e" strokeWidth="5" />
            </g>
          </g>

          {/* Rock Crushing Impact Sparks & Flying Dust Particles */}
          <g transform="translate(770, 840)">
            {Array.from({ length: 14 }).map((_, i) => {
              const spkY = -180 + i * 28;
              const spkX = 20 + ((chipCycle + i * 18) % 80);
              return (
                <circle key={`spk-${i}`} cx={spkX} cy={spkY} r={3 + (i % 3) * 2} fill="#fef08a" opacity="0.8" />
              );
            })}
          </g>
        </g>

        {/* 3. Excavation Chamber Invert Floor (Y = 1640..1920) */}
        <rect x="0" y="1640" width={VIDEO_WIDTH} height="280" fill="#0f172a" stroke="#334155" strokeWidth="3" />
        {/* Railway tracks for segment supply wagons */}
        <line x1="0" y1="1680" x2={VIDEO_WIDTH} y2="1680" stroke="#cbd5e1" strokeWidth="8" />
        <line x1="0" y1="1720" x2={VIDEO_WIDTH} y2="1720" stroke="#cbd5e1" strokeWidth="8" />
        {/* Track sleepers */}
        {Array.from({ length: 18 }).map((_, i) => (
          <rect key={`slp-${i}`} x={i * 60 + 10} y="1670" width="30" height="60" fill="#78350f" />
        ))}

        {/* Top Educational Information Card */}
        <TimeForgeTopInfoCard
          category="REKAYASA PENGEBORAN EKSTREM"
          title="4 TBM 400 M & PATAHAN PIORA"
          chips={[
            { label: "Mesin Utama", value: "4 TBM Raksasa Panjang 400 M", color: "#facc15" },
            { label: "Batuan Digali", value: "28,2 Juta Ton (13x Piramida)", color: "#38bdf8" },
            { label: "Bahaya Patahan", value: "Piora Syncline 100 Bar Air", color: "#ef4444" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* TBM Operators & Mining Engineers in High-Vis Safety Gear */}
      <EngineerFigure x={160} footY={1650} scale={0.165} pose="point_forward" face="determined" accessory="hard_hat" />
      <EngineerFigure x={290} footY={1650} scale={0.155} pose="lunge_action" face="determined" accessory="hard_hat" />
      <EngineerFigure x={420} footY={1650} scale={0.155} pose="proud" face="confident" accessory="hard_hat" />
      <EngineerFigure x={550} footY={1650} scale={0.15} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <EngineerFigure x={680} footY={1650} scale={0.16} pose="proud" face="determined" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: PANAS GEOTERMAL 46°C & VENTILASI POROS 800 METER (1043..1563)
// ----------------------------------------------------------------------------
const Scene3PanasGeotermalVentilasi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Cold airflow pulse streaming down the 800m vertical shaft
  const airPulse = (frame * 16) % 360;
  // Water mist cooling spray
  const mistCycle = Math.sin(frame * 0.2) * 5;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          {/* Deep Geothermal Heat Radiance Gradient */}
          <linearGradient id="geothermalHeatBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="35%" stopColor="#7c2d12" />
            <stop offset="70%" stopColor="#991b1b" />
            <stop offset="100%" stopColor="#450a0a" />
          </linearGradient>

          {/* Cooling Airflow Blue Gradient */}
          <linearGradient id="coolingAirGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>

        {/* Deep Hot Earth Cavern Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#geothermalHeatBg)" />

        {/* 1. Geothermal Heat Waves Emitting from Mountain Bedrock (46°C) */}
        <g id="geothermalHeatWaves" opacity="0.45">
          {[520, 680, 840, 1000, 1160, 1320, 1480].map((wy, idx) => (
            <path
              key={`hw-${idx}`}
              d={`M 0 ${wy} Q 270 ${wy - 25 + Math.sin(frame * 0.1 + idx) * 15} 540 ${wy} T 1080 ${wy}`}
              fill="none"
              stroke="#f97316"
              strokeWidth="5"
            />
          ))}
        </g>

        {/* 2. GIGANTIC 800-METER VERTICAL VENTILATION SHAFT (SEDRUN SHAFT) */}
        {/* Shaft Chute dropping vertically through mountain bedrock (X = 490..590) */}
        <rect x="490" y="440" width="100" height="880" fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
        {/* Internal Steel Elevator & Chilled Air Ductwork */}
        <line x1="540" y1="440" x2="540" y2="1320" stroke="#0284c7" strokeWidth="3" strokeDasharray="10 8" />
        {/* Moving High-Volume Chilled Air Stream Particles */}
        {Array.from({ length: 12 }).map((_, i) => {
          const cyPos = 460 + ((airPulse + i * 75) % 840);
          return (
            <g key={`air-${i}`} transform={`translate(540, ${cyPos})`}>
              <circle cx="0" cy="0" r="12" fill="#bae6fd" opacity="0.8" />
              <polygon points="0,18 -8,4 8,4" fill="#38bdf8" />
            </g>
          );
        })}

        {/* Shaft Depth Callout Plaque on Left */}
        <g transform="translate(140, 720)">
          <rect x="0" y="0" width="310" height="85" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <text x="25" y="34" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#94a3b8">
            Poros Ventilasi Vertikal Sedrun
          </text>
          <text x="25" y="66" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#38bdf8">
            Kedalaman 800 Meter
          </text>
        </g>

        {/* 3. Industrial High-Pressure Cold Water Spray & Chiller Ducts (Y = 1260..1440) */}
        <g id="coolingPlantPipes" transform="translate(0, 1260)">
          {/* Main Flexible Cooling Air Duct (Diameter 2.5 Meter) */}
          <rect x="60" y="0" width="960" height="60" rx="12" fill="#0284c7" stroke="#38bdf8" strokeWidth="4" />
          {/* Flexible Duct Corrugations */}
          {Array.from({ length: 32 }).map((_, i) => (
            <line key={`duct-${i}`} x1={80 + i * 30} y1="0" x2={80 + i * 30} y2="60" stroke="#bae6fd" strokeWidth="2.5" />
          ))}

          {/* High-Pressure Cold Mist Spray Nozzles */}
          {[180, 360, 720, 900].map((nx, i) => (
            <g key={`noz-${i}`} transform={`translate(${nx}, 60)`}>
              <rect x="-8" y="0" width="16" height="20" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2" />
              {/* Expanding Blue/White Water Cooling Mist */}
              <polygon
                points={`-35,${90 + mistCycle} 35,${90 + mistCycle} 0,20`}
                fill="rgba(56, 189, 248, 0.45)"
              />
              <circle cx="0" cy={70} r={18 + (i % 2) * 6} fill="#bae6fd" opacity="0.5" filter="blur(4px)" />
            </g>
          ))}
        </g>

        {/* 4. THERMAL TELEMETRY COMPARISON DISPLAY (46°C Batuan vs 28°C Udara Kerja) */}
        <g id="thermalTelemetryDisplay" transform="translate(620, 670)">
          <rect x="0" y="0" width="400" height="185" rx="14" fill="rgba(15, 23, 42, 0.95)" stroke="#facc15" strokeWidth="3.5" />
          <text x="25" y="36" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
            TELEMETRI SUHU BAWAH GUNUNG
          </text>
          <line x1="20" y1="50" x2="380" y2="50" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />

          {/* Metric 1: Untreated Rock Temp (Red Alert 46°C) */}
          <g transform="translate(25, 68)">
            <text x="0" y="18" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#f87171">
              Suhu Batuan Alami
            </text>
            <text x="0" y="54" fontFamily="Plus Jakarta Sans" fontSize="32" fontWeight="900" fill="#ef4444">
              46°C
            </text>
            <text x="0" y="78" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#fca5a5">
              (Panas Geotermal)
            </text>
          </g>

          {/* Metric 2: Cooled Safe Working Temp (Green 28°C) */}
          <g transform="translate(205, 68)">
            <text x="0" y="18" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#4ade80">
              Suhu Kerja Didinginkan
            </text>
            <text x="0" y="54" fontFamily="Plus Jakarta Sans" fontSize="32" fontWeight="900" fill="#22c55e">
              28°C
            </text>
            <text x="0" y="78" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#86efac">
              (Batas Aman Kerja)
            </text>
          </g>
        </g>

        {/* 5. Tunnel Invert Platform Floor (Y = 1640..1920) */}
        <rect x="0" y="1640" width={VIDEO_WIDTH} height="280" fill="#1e293b" stroke="#334155" strokeWidth="3" />
        <line x1="0" y1="1650" x2={VIDEO_WIDTH} y2="1650" stroke="#facc15" strokeWidth="6" strokeDasharray="16 12" />

        {/* Top Educational Information Card */}
        <TimeForgeTopInfoCard
          category="TERMODINAMIKA & VENTILASI"
          title="PANAS GEOTERMAL 46°C & PENDINGIN"
          chips={[
            { label: "Suhu Batuan Alami", value: "46°C Panas Bumi Alami", color: "#ef4444" },
            { label: "Suhu Kerja Aman", value: "Didinginkan ke 28°C", color: "#22c55e" },
            { label: "Sistem Ventilasi", value: "Poros Sedrun 800 Meter", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Ventilation Engineers Monitoring Cooling Telemetry & Water Lines */}
      <EngineerFigure x={180} footY={1650} scale={0.165} pose="proud" face="confident" accessory="hard_hat" />
      <EngineerFigure x={320} footY={1650} scale={0.155} pose="point_forward" face="determined" accessory="hard_hat" />
      <EngineerFigure x={450} footY={1650} scale={0.15} pose="lunge_action" face="determined" accessory="hard_hat" />
      <EngineerFigure x={760} footY={1650} scale={0.155} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <EngineerFigure x={890} footY={1650} scale={0.16} pose="proud" face="confident" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: DUA TABUNG PARALEL, 178 LORONG SILANG & EVAKUASI (1563..1920)
// ----------------------------------------------------------------------------
const Scene4DuaTabungParalel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Emergency LED strobe signal in cross passage
  const strobe = Math.sin(frame * 0.3) > 0 ? 1 : 0.3;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          {/* Twin Tunnel Perspective Background */}
          <linearGradient id="twinTubeBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b132b" />
            <stop offset="50%" stopColor="#1c2541" />
            <stop offset="100%" stopColor="#0b132b" />
          </linearGradient>

          {/* Blast Door Green Emergency Glow */}
          <linearGradient id="greenDoorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#15803d" />
            <stop offset="100%" stopColor="#14532d" />
          </linearGradient>
        </defs>

        {/* Deep Tunnel Concrete Interior Canvas */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#twinTubeBg)" />

        {/* 1. ARCHITECTURAL CROSS-SECTION: TWIN SINGLE-TRACK TUBES (40 M APART) */}
        {/* Left Tube: WEST TUBE (Tabung Rel Barat) */}
        <g id="westTunnelTube" transform="translate(60, 480)">
          {/* Circular Concrete Lining Tunnel Wall */}
          <rect x="0" y="0" width="380" height="960" rx="30" fill="#1e293b" stroke="#64748b" strokeWidth="5" />
          <text x="190" y="55" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#38bdf8">
            TABUNG BARAT (57,1 KM)
          </text>
          {/* Overhead Catenary Power Wire (15 kV 16.7 Hz) */}
          <line x1="190" y1="75" x2="190" y2="280" stroke="#facc15" strokeWidth="3" />
          <circle cx="190" cy="280" r="8" fill="#facc15" />
          {/* Railway Track Bed & Rail */}
          <rect x="50" y="860" width="280" height="30" fill="#0f172a" />
          <line x1="80" y1="860" x2="80" y2="920" stroke="#cbd5e1" strokeWidth="8" />
          <line x1="300" y1="860" x2="300" y2="920" stroke="#cbd5e1" strokeWidth="8" />
          {/* Perspective Tunnel Depth Rings */}
          {[180, 360, 540, 720].map((dy, idx) => (
            <ellipse key={`ring-w-${idx}`} cx="190" cy={dy} rx="140" ry="60" fill="none" stroke="#334155" strokeWidth="2.5" />
          ))}
        </g>

        {/* Right Tube: EAST TUBE (Tabung Rel Timur) */}
        <g id="eastTunnelTube" transform="translate(640, 480)">
          <rect x="0" y="0" width="380" height="960" rx="30" fill="#1e293b" stroke="#64748b" strokeWidth="5" />
          <text x="190" y="55" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#38bdf8">
            TABUNG TIMUR (57,1 KM)
          </text>
          <line x1="190" y1="75" x2="190" y2="280" stroke="#facc15" strokeWidth="3" />
          <circle cx="190" cy="280" r="8" fill="#facc15" />
          <rect x="50" y="860" width="280" height="30" fill="#0f172a" />
          <line x1="80" y1="860" x2="80" y2="920" stroke="#cbd5e1" strokeWidth="8" />
          <line x1="300" y1="860" x2="300" y2="920" stroke="#cbd5e1" strokeWidth="8" />
          {[180, 360, 540, 720].map((dy, idx) => (
            <ellipse key={`ring-e-${idx}`} cx="190" cy={dy} rx="140" ry="60" fill="none" stroke="#334155" strokeWidth="2.5" />
          ))}
        </g>

        {/* Central Cross-Passage Specification Badge */}
        <g transform="translate(540, 490)">
          <rect x="-170" y="0" width="340" height="72" rx="10" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="28" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#94a3b8">
            JARAK ANTAR LORONG DARURAT
          </text>
          <text x="0" y="55" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#facc15">
            Setiap 325 M (178 Lorong)
          </text>
        </g>

        {/* 2. EMERGENCY CROSS-PASSAGE CORRIDORS (DIHUBUNGKAN TIAP 325 METER) */}
        {/* Upper Horizontal Connector Passage bridging the 40-meter gap (Y = 620..840) */}
        <g id="crossPassageCorridorUpper" transform="translate(440, 620)">
          {/* Sealed Pressurized Corridor Body */}
          <rect x="0" y="0" width="200" height="220" rx="14" fill="#0f172a" stroke="#22c55e" strokeWidth="4" />

          {/* Airtight Fireproof Blast Doors at Each Entrance */}
          <rect x="0" y="30" width="25" height="160" fill="url(#greenDoorGrad)" stroke="#4ade80" strokeWidth="2.5" />
          <rect x="175" y="30" width="25" height="160" fill="url(#greenDoorGrad)" stroke="#4ade80" strokeWidth="2.5" />

          {/* Illuminated Green Running-Man Emergency Exit Sign */}
          <rect x="40" y="18" width="120" height="38" rx="6" fill="#15803d" stroke="#86efac" strokeWidth="2.5" opacity={strobe} />
          <text x="100" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#ffffff">
            EXIT → 325 M
          </text>

          {/* Overpressure Air Ventilation Arrow (Udara Bersih Tekanan Positif Anti-Asap) */}
          <path d="M 60 110 L 140 110 M 120 90 L 140 110 L 120 130" stroke="#4ade80" strokeWidth="4" strokeLinecap="round" />
          <text x="100" y="155" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="800" fill="#86efac">
            UDARA POSITIF
          </text>
          <text x="100" y="175" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="10" fontWeight="800" fill="#94a3b8">
            ANTI-ASAP KEBAKARAN
          </text>
        </g>

        {/* Lower Horizontal Connector Passage (Y = 1260..1440) */}
        <g id="crossPassageCorridorLower" transform="translate(440, 1260)">
          <rect x="0" y="0" width="200" height="170" rx="14" fill="#0f172a" stroke="#22c55e" strokeWidth="3.5" />
          <rect x="0" y="20" width="25" height="130" fill="url(#greenDoorGrad)" stroke="#4ade80" strokeWidth="2.5" />
          <rect x="175" y="20" width="25" height="130" fill="url(#greenDoorGrad)" stroke="#4ade80" strokeWidth="2.5" />
          <rect x="45" y="16" width="110" height="32" rx="5" fill="#15803d" stroke="#86efac" strokeWidth="2" opacity={strobe} />
          <text x="100" y="37" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#ffffff">
            PINTU EVAKUASI
          </text>
          <path d="M 60 90 L 140 90 M 120 75 L 140 90 L 120 105" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" />
          <text x="100" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="10" fontWeight="800" fill="#86efac">
            JALUR AMAN KE TABUNG SEBELAH
          </text>
        </g>

        {/* 3. Multifunction Station Cavern Platform (Y = 1640..1920) */}
        <rect x="0" y="1640" width={VIDEO_WIDTH} height="280" fill="#1e293b" stroke="#334155" strokeWidth="3" />
        <line x1="0" y1="1650" x2={VIDEO_WIDTH} y2="1650" stroke="#4ade80" strokeWidth="5" />

        {/* Top Educational Information Card */}
        <TimeForgeTopInfoCard
          category="SISTEM KESELAMATAN MODERN"
          title="DUA TABUNG PARALEL & 178 LORONG"
          chips={[
            { label: "Konfigurasi Rel", value: "2 Tabung Tunggal Paralel", color: "#38bdf8" },
            { label: "Lorong Evakuasi", value: "Tiap 325 M (178 Lorong)", color: "#facc15" },
            { label: "Stasiun Bawah Tanah", value: "MFS Sedrun & Faido", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Safety Engineers & Emergency Responders Inspecting Cross Passage */}
      <EngineerFigure x={180} footY={1650} scale={0.16} pose="proud" face="confident" accessory="hard_hat" />
      <EngineerFigure x={340} footY={1650} scale={0.155} pose="point_forward" face="confident" accessory="hard_hat" />
      <EngineerFigure x={540} footY={1650} scale={0.165} pose="proud" face="confident" accessory="hard_hat" />
      <EngineerFigure x={740} footY={1650} scale={0.155} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <EngineerFigure x={900} footY={1650} scale={0.16} pose="proud" face="confident" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: KERETA CEPAT 250 KM/JAM & SENSOR REL SERAT OPTIK (1920..2418)
// ----------------------------------------------------------------------------
const Scene5KeretaCepatSensor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // High-Speed Train Speeding forward with dramatic motion blur
  const trainProgress = interpolate(frame, [0, 498], [-400, 1400], { extrapolateRight: "clamp" });
  // Fiber optic pulsing wave along the track
  const fiberPulse = ((frame * 24) % (VIDEO_WIDTH + 200)) - 100;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          {/* High-Speed Operational Tunnel Gradient */}
          <linearGradient id="speedTunnelBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="50%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>

          {/* Optical Fiber Sensor Neon Glow */}
          <linearGradient id="fiberGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>

          {/* Train Headlight Beam */}
          <linearGradient id="headlightBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Operational Concrete Tube Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#speedTunnelBg)" />

        {/* Illuminated Concrete Tunnel Vault with Recessed LED Strip Lights */}
        <path
          d="M 60 1640 C 60 520 1020 520 1020 1640 Z"
          fill="#1e293b"
          stroke="#475569"
          strokeWidth="6"
        />
        {/* Overhead Catenary Power Wire (Kabel Listrik Aliran Atas) */}
        <line x1="540" y1="480" x2="540" y2="780" stroke="#facc15" strokeWidth="4" />
        <line x1="120" y1="780" x2="960" y2="780" stroke="#facc15" strokeWidth="3" />

        {/* Perspective Tunnel Lighting Strips flashing along vault */}
        {[560, 700, 840, 980, 1120, 1260].map((ly, i) => (
          <ellipse key={`tls-${i}`} cx="540" cy={ly} rx={180 + i * 45} ry={30 + i * 8} fill="none" stroke="#f8fafc" strokeWidth="2.5" opacity="0.35" />
        ))}

        {/* 1. HIGH-SPEED BULLET TRAIN (SWISS SBB GIRUNO / EUROCITY 250 KM/H) */}
        <g id="swissHighSpeedTrain" transform={`translate(${trainProgress}, 1260)`}>
          {/* Headlight Forward Beam (Cahaya Sorot Menembus Kegelapan) */}
          <polygon points="340,110 900,-30 900,250 340,150" fill="url(#headlightBeam)" />

          {/* Aerodynamic Aerofoil Locomotive Nose (Hidung Aerodinamis Putih & Merah Swiss) */}
          <path
            d="M -380 60 L 160 60 Q 300 80 360 140 L 360 210 L -380 210 Z"
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth="4"
          />
          {/* Swiss SBB Iconic Red Accent Stripes */}
          <path
            d="M -380 145 L 220 145 Q 320 155 350 185 L 350 205 L -380 205 Z"
            fill="#dc2626"
          />
          {/* Cockpit Windshield (Kaca Kokpit Masinis Kereta Cepat) */}
          <polygon points="170,80 280,105 270,140 160,140" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          {/* Passenger Windows */}
          {[-340, -250, -160, -70, 20].map((wx, i) => (
            <rect key={`pwin-${i}`} x={wx} y="95" width="60" height="35" rx="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          ))}

          {/* High-Intensity Dual LED Headlights */}
          <circle cx="340" cy="125" r="14" fill="#ffffff" stroke="#facc15" strokeWidth="3" />
          <circle cx="340" cy="170" r="14" fill="#ffffff" stroke="#facc15" strokeWidth="3" />

          {/* Aerodynamic Speed Lines / Motion Blur */}
          {[-200, -100, 0, 100].map((lx, idx) => (
            <line
              key={`spd-${idx}`}
              x1={lx}
              y1={45 + (idx % 3) * 30}
              x2={lx - 160}
              y2={45 + (idx % 3) * 30}
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.6"
            />
          ))}
        </g>

        {/* 2. BALLASTLESS SLAB TRACK WITH OPTICAL FIBER SENSORS (FEST FAHRBAHN) */}
        <g id="slabTrackSensors" transform="translate(0, 1420)">
          {/* Concrete Track Bed Slab */}
          <rect x="0" y="0" width={VIDEO_WIDTH} height="220" fill="#1e293b" stroke="#334155" strokeWidth="4" />
          {/* Steel Rails */}
          <line x1="0" y1="50" x2={VIDEO_WIDTH} y2="50" stroke="#cbd5e1" strokeWidth="12" />
          <line x1="0" y1="130" x2={VIDEO_WIDTH} y2="130" stroke="#cbd5e1" strokeWidth="12" />

          {/* Glowing Optical Fiber Sensor Lines running parallel along the track */}
          <line x1="0" y1="88" x2={VIDEO_WIDTH} y2="88" stroke="url(#fiberGlow)" strokeWidth="6" />
          {/* Traveling Data Pulse */}
          <circle cx={fiberPulse} cy="88" r="11" fill="#38bdf8" opacity="0.9" />
          {/* Fiber Optic Sensor Diagnostic Nodes */}
          {Array.from({ length: 9 }).map((_, i) => {
            const nx = i * 130 + 30;
            return (
              <g key={`fnode-${i}`} transform={`translate(${nx}, 88)`}>
                <circle cx="0" cy="0" r="10" fill="#06b6d4" stroke="#ffffff" strokeWidth="2.5" />
                <circle cx="0" cy="0" r="18" fill="#38bdf8" opacity="0.35" />
              </g>
            );
          })}
        </g>

        {/* 3. DIAGNOSTIC CONTROL MONITOR: VIBRATION & TRACK INTEGRITY */}
        <g id="vibrationMonitorPlaque" transform="translate(140, 500)">
          <rect x="0" y="0" width="800" height="240" rx="14" fill="rgba(15, 23, 42, 0.95)" stroke="#06b6d4" strokeWidth="3.5" />
          <text x="35" y="40" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#06b6d4" letterSpacing="1">
            MONITORING GETARAN REL SERAT OPTIK REAL-TIME
          </text>
          <text x="765" y="40" textAnchor="end" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#22c55e">
            STATUS: 100% PRESISI
          </text>
          <line x1="30" y1="56" x2="770" y2="56" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />

          {/* Smooth Steady Waveform (Zero Derailment Risk) */}
          <path
            d={Array.from({ length: 50 }).map((_, i) => {
              const px = 40 + i * 14.5;
              const py = 110 + Math.sin(frame * 0.4 + i * 0.5) * 14;
              return `${i === 0 ? "M" : "L"} ${px} ${py}`;
            }).join(" ")}
            fill="none"
            stroke="#06b6d4"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Route Performance Metrics */}
          <g transform="translate(40, 150)">
            <rect x="0" y="0" width="220" height="65" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
            <text x="18" y="26" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#94a3b8">
              Kecepatan Operasional
            </text>
            <text x="18" y="52" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#facc15">
              200–250 Km/Jam
            </text>
          </g>

          <g transform="translate(280, 150)">
            <rect x="0" y="0" width="220" height="65" rx="8" fill="#0f172a" stroke="#22c55e" strokeWidth="2" />
            <text x="18" y="26" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#94a3b8">
              Zurich → Milan
            </text>
            <text x="18" y="52" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#4ade80">
              Kurang dari 3 Jam
            </text>
          </g>

          <g transform="translate(520, 150)">
            <rect x="0" y="0" width="200" height="65" rx="8" fill="#0f172a" stroke="#a855f7" strokeWidth="2" />
            <text x="18" y="26" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#94a3b8">
              Sensor Terpasang
            </text>
            <text x="18" y="52" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#d8b4fe">
              Ribuan Titik Optik
            </text>
          </g>
        </g>

        {/* 4. Wayside Maintenance Pathway (Y = 1640..1920) */}
        <rect x="0" y="1640" width={VIDEO_WIDTH} height="280" fill="#0f172a" stroke="#334155" strokeWidth="3" />
        <rect x="0" y="1630" width={VIDEO_WIDTH} height="20" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />

        {/* Top Educational Information Card */}
        <TimeForgeTopInfoCard
          category="OPERASIONAL & PERAWATAN"
          title="KERETA CEPAT 250 KM/JAM & SENSOR REL"
          chips={[
            { label: "Kecepatan Operasi", value: "200–250 Km/Jam Maksimal", color: "#facc15" },
            { label: "Efisiensi Rute", value: "Zurich–Milan < 3 Jam", color: "#4ade80" },
            { label: "Pemeliharaan Rel", value: "Ribuan Sensor Serat Optik", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Railway Operations & Maintenance Engineering Crew */}
      <EngineerFigure x={180} footY={1650} scale={0.165} pose="point_forward" face="confident" accessory="hard_hat" />
      <EngineerFigure x={320} footY={1650} scale={0.155} pose="proud" face="confident" accessory="hard_hat" />
      <EngineerFigure x={460} footY={1650} scale={0.15} pose="lunge_action" face="determined" accessory="hard_hat" />
      <EngineerFigure x={760} footY={1650} scale={0.155} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <EngineerFigure x={890} footY={1650} scale={0.16} pose="proud" face="confident" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ============================================================================
// MASTER COMPOSITION: GOTTHARD BASE TUNNEL EXPLAINER (GAYA TIMEFORGE)
// ============================================================================
export const GotthardBaseTunnelExplainer: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <TimeForgeSceneShell
      narrationFile="audio/gotthard_base_narasi.mp3"
      subtitleWords={subtitlesData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="SWISS • TEKNIK SIPIL"
      badgeTitle="GOTTHARD BASE TUNNEL"
      bgmVolume={0.14}
      sfxLayer={
        <>
          {/* Scene 2: Heavy TBM Rock Cutting & Drilling Hammering */}
          <SceneSfxCue from={550} durationInFrames={493} sfx="construction" volume={0.35} />
          {/* Scene 3: Cold Mist Spray / High-Volume Water Cooling Sounds */}
          <SceneSfxCue from={1043} durationInFrames={520} sfx="rain" volume={0.25} />
          {/* Scene 5: High-Speed Train Roar Pass */}
          <VehicleSfxCue from={1920} durationInFrames={498} kind="car_pass" volume={0.42} />
        </>
      }
    >
      {frame >= SCENE_1_START && frame < SCENE_1_START + SCENE_1_DUR && <Scene1RekorAlpen />}
      {frame >= SCENE_2_START && frame < SCENE_2_START + SCENE_2_DUR && <Scene2MesinTbmPiora />}
      {frame >= SCENE_3_START && frame < SCENE_3_START + SCENE_3_DUR && <Scene3PanasGeotermalVentilasi />}
      {frame >= SCENE_4_START && frame < SCENE_4_START + SCENE_4_DUR && <Scene4DuaTabungParalel />}
      {frame >= SCENE_5_START && frame < SCENE_5_START + SCENE_5_DUR && <Scene5KeretaCepatSensor />}
    </TimeForgeSceneShell>
  );
};

export default GotthardBaseTunnelExplainer;
