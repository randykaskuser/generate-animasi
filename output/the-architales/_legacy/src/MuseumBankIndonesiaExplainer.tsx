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
import subtitlesData from "../content/museum-bank-indonesia/subtitles.json";

export const VIDEO_FPS = subtitlesData.fps; // 30
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.durationFrames; // 2764 frames (91.64s)

// Exact narration pause midpoints locked from content/museum-bank-indonesia/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 700; // 0..700: Fasad Neo-Renaisans De Javasche Bank (1909–1937)
const SCENE_2_START = 700;
const SCENE_2_DUR = 557; // 700..1257: Dinding Bata Berlapis Ganda & Jendela Kaca Patri Tropis
const SCENE_3_START = 1257;
const SCENE_3_DUR = 561; // 1257..1818: Ruang Brankas Bawah Tanah (Kluis) Tahan Api & Air Bah
const SCENE_4_START = 1818;
const SCENE_4_DUR = 520; // 1818..2338: Pemugaran Cagar Budaya & Sistem Iklim Museum BI
const SCENE_5_START = 2338;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 2338..2764: Senja Kota Tua Jakarta & Warisan Abadi

// ----------------------------------------------------------------------------
// PROPORTIONAL ARCHITECT / ENGINEER / VISITOR FIGURE (Stickman scale 0.138..0.152)
// ----------------------------------------------------------------------------
interface BiFigureProps {
  x: number;
  footY?: number;
  scale?: number;
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  accessory?: "hard_hat" | "headband" | "none";
  flipX?: boolean;
  zIndex?: number;
}

const BiFigure: React.FC<BiFigureProps> = ({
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
// AUTHENTIC REAL-LIFE GEDUNG BANK INDONESIA KOTA TUA (EX-DE JAVASCHE BANK)
// Neo-Renaissance Tropical Facade by Eduard Cuypers & Marius Hulswit (1909–1937)
// ----------------------------------------------------------------------------
const DeJavascheBankFacade: React.FC<{
  baseY?: number;
  sunsetMode?: boolean;
  glowOpacity?: number;
}> = ({ baseY = 1365, sunsetMode = false, glowOpacity = 0.85 }) => {
  const wallCream = sunsetMode ? "#fef3c7" : "#fafaf9";
  const stonePlinth = sunsetMode ? "#a8a29e" : "#d6d3d1";
  const roofTerra = sunsetMode ? "#9a3412" : "#b45309";
  const archGlow = sunsetMode ? "#facc15" : "#0284c7";

  return (
    <g id="deJavascheBankArchitecture">
      {/* 1. WARM FACADE FLOODLIGHT CONES IN SUNSET MODE */}
      {sunsetMode && (
        <g opacity={0.35 * glowOpacity}>
          {[220, 410, 540, 670, 860].map((fx, i) => (
            <polygon
              key={`fl-${i}`}
              points={`${fx - 35},${baseY} ${fx + 35},${baseY} ${fx + 95},${baseY - 410} ${fx - 95},${baseY - 410}`}
              fill="#fef08a"
            />
          ))}
        </g>
      )}

      {/* 2. TERRACOTTA HIP ROOF, SIDE DORMERS & CENTRAL NEO-RENAISSANCE CUPOLA */}
      <g transform={`translate(540, ${baseY - 370})`}>
        {/* Main Symmetrical Terracotta Hip Roof */}
        <polygon points="-455,0 455,0 385,-105 -385,-105" fill={roofTerra} stroke="#451a03" strokeWidth="3.5" />
        {/* Roof Tile Horizontal Rib Lines */}
        {[-25, -52, -78].map((ry, i) => (
          <line key={`rt-${i}`} x1={-435 + i * 20} y1={ry} x2={435 - i * 20} y2={ry} stroke="#7c2d12" strokeWidth="2.5" opacity="0.55" />
        ))}
        {/* Ornate Side Dormer Vents */}
        {[-285, 285].map((dx, i) => (
          <g key={`dm-${i}`} transform={`translate(${dx}, -42)`}>
            <rect x="-26" y="-22" width="52" height="44" fill={wallCream} stroke="#57534e" strokeWidth="2.5" />
            <polygon points="-32,-22 0,-46 32,-22" fill={roofTerra} stroke="#451a03" strokeWidth="2.5" />
            <rect x="-12" y="-10" width="24" height="22" rx="12" fill="#1e293b" />
          </g>
        ))}
        {/* Iconic Central Neo-Renaissance Dome Cupola & Finial Spire */}
        <g transform="translate(0, -105)">
          <rect x="-46" y="-34" width="92" height="36" fill={wallCream} stroke="#44403c" strokeWidth="3" />
          <path d="M -52 -34 Q 0 -102 52 -34 Z" fill="#334155" stroke="#0f172a" strokeWidth="3.5" />
          <line x1="0" y1="-84" x2="0" y2="-122" stroke="#facc15" strokeWidth="4" strokeLinecap="round" />
          <circle cx="0" cy="-96" r="7" fill="#facc15" />
        </g>
      </g>

      {/* 3. GRAND TWO-STORY CREAM-WHITE NEO-RENAISSANCE MAIN BODY */}
      <g transform={`translate(540, ${baseY})`}>
        {/* Rusticated Heavy Stone Ground Plinth */}
        <rect x="-440" y="-125" width="880" height="125" fill={stonePlinth} stroke="#44403c" strokeWidth="3.5" />
        {/* Upper Cream-White Stucco Facade */}
        <rect x="-440" y="-370" width="880" height="245" fill={wallCream} stroke="#44403c" strokeWidth="3.5" />
        {/* Classical Cornice Molding & Frieze */}
        <rect x="-452" y="-376" width="904" height="18" rx="3" fill="#e7e5e4" stroke="#44403c" strokeWidth="3" />
        <rect x="-446" y="-242" width="892" height="12" fill="#d6d3d1" stroke="#57534e" strokeWidth="2" />

        {/* Left & Right Wing Arched Colonnade Gallery Windows (Ground + Upper Floors) */}
        {[-375, -285, -195, 195, 285, 375].map((wx, i) => (
          <g key={`wing-${i}`}>
            {/* Upper Floor Arched Stained-Glass / Louver Window */}
            <path
              d={`M ${wx - 26} -268 L ${wx - 26} -324 A 26 26 0 0 1 ${wx + 26} -324 L ${wx + 26} -268 Z`}
              fill={archGlow}
              opacity={sunsetMode ? 0.82 : 0.72}
              stroke="#44403c"
              strokeWidth="3"
            />
            <line x1={wx} y1="-350" x2={wx} y2="-268" stroke="#f8fafc" strokeWidth="2.5" opacity="0.7" />
            {/* Ground Floor Arched Veranda Loggia Opening */}
            <path
              d={`M ${wx - 28} -12 L ${wx - 28} -162 A 28 28 0 0 1 ${wx + 28} -162 L ${wx + 28} -12 Z`}
              fill="#1e293b"
              stroke="#44403c"
              strokeWidth="3"
            />
            <path
              d={`M ${wx - 20} -20 L ${wx - 20} -156 A 20 20 0 0 1 ${wx + 20} -156 L ${wx + 20} -20 Z`}
              fill={sunsetMode ? "#f59e0b" : "#334155"}
              opacity={sunsetMode ? 0.55 : 0.85}
            />
          </g>
        ))}

        {/* 4. CENTRAL PROJECTING GRAND PORTICO, CLASSICAL COLUMNS & PEDIMENT */}
        <g id="centralGrandPortico">
          {/* Central Backing Pavilion */}
          <rect x="-142" y="-385" width="284" height="385" fill={wallCream} stroke="#44403c" strokeWidth="3.5" />
          {/* Grand Triangular Classical Pediment Over Portico */}
          <polygon points="-156,-385 0,-462 156,-385" fill={wallCream} stroke="#44403c" strokeWidth="4" />
          <polygon points="-122,-393 0,-446 122,-393" fill="#e7e5e4" stroke="#78716c" strokeWidth="2" />
          {/* Carved Gold Relief Emblem in Pediment */}
          <circle cx="0" cy="-412" r="14" fill="#facc15" stroke="#92400e" strokeWidth="2.5" />

          {/* Inscribed Heritage Nameplate Banner */}
          <rect x="-132" y="-374" width="264" height="34" rx="4" fill="#1e3a8a" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="-352" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#fef08a" letterSpacing="1">
            {sunsetMode ? "MUSEUM BANK INDONESIA" : "DE JAVASCHE BANK • 1909"}
          </text>

          {/* Grand Stained-Glass Clerestory Arch Window Behind Upper Balcony */}
          <path d="M -56 -242 L -56 -295 A 56 56 0 0 1 56 -295 L 56 -242 Z" fill="#0284c7" stroke="#44403c" strokeWidth="3.5" />
          <path d="M -42 -246 L -42 -292 A 42 42 0 0 1 42 -292 L 42 -246 Z" fill="#facc15" opacity="0.72" />

          {/* Four Fluted Classical Corinthian/Ionic Columns Supporting Portico */}
          {[-112, -58, 58, 112].map((cx, i) => (
            <g key={`col-${i}`}>
              <rect x={cx - 12} y="-332" width="24" height="332" fill="#f5f5f4" stroke="#57534e" strokeWidth="2.5" />
              <rect x={cx - 17} y="-338" width="34" height="12" rx="2" fill="#e7e5e4" stroke="#44403c" strokeWidth="2" />
              <rect x={cx - 17} y="-14" width="34" height="14" rx="2" fill="#d6d3d1" stroke="#44403c" strokeWidth="2" />
            </g>
          ))}

          {/* Carved Stone Balcony Balustrade */}
          <rect x="-134" y="-242" width="268" height="22" fill="#e7e5e4" stroke="#44403c" strokeWidth="3" />
          {/* Grand Arched Teakwood Entrance Doors */}
          <path d="M -38 0 L -38 -135 A 38 38 0 0 1 38 -135 L 38 0 Z" fill="#451a03" stroke="#1c1917" strokeWidth="3.5" />
          <line x1="0" y1="-172" x2="0" y2="0" stroke="#92400e" strokeWidth="3" />
        </g>

        {/* Monumental Entrance Stone Steps */}
        <rect x="-152" y="0" width="304" height="14" fill="#d6d3d1" stroke="#57534e" strokeWidth="2.5" />
        <rect x="-172" y="14" width="344" height="14" fill="#a8a29e" stroke="#57534e" strokeWidth="2.5" />
      </g>

      {/* 5. FLANKING TROPICAL PALMS OF KOTA TUA JAKARTA */}
      {[58, 1022].map((px, i) => (
        <g key={`palm-${i}`} transform={`translate(${px}, ${baseY})`}>
          <rect x="-8" y="-215" width="16" height="215" fill="#78350f" stroke="#451a03" strokeWidth="2.5" />
          <ellipse cx="0" cy="-232" rx="54" ry="32" fill="#15803d" stroke="#14532d" strokeWidth="2.5" />
          <ellipse cx="-26" cy="-210" rx="42" ry="20" fill="#16a34a" />
          <ellipse cx="26" cy="-210" rx="42" ry="20" fill="#22c55e" />
        </g>
      ))}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: FASAD NEO-RENAISANS DE JAVASCHE BANK (1909–1937) (0..700)
// ----------------------------------------------------------------------------
const Scene1FasadKotaTua: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const architectBadgePop = spring({ frame: Math.max(0, frame - 58), fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="jakartaDaySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        {/* 1. Full-Canvas Bright Jakarta Tropical Heritage Sky */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1385" fill="url(#jakartaDaySky)" />

        {/* Architect Credit Callout Popping Cleanly AFTER Cover Title Docks (@ frame 58+) */}
        <g transform={`translate(275, 585) scale(${architectBadgePop})`} opacity={architectBadgePop}>
          <rect x="-215" y="-36" width="430" height="72" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            EDUARD CUYPERS &amp; MARIUS HULSWIT
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#bae6fd">
            Neo-Renaisans Eropa × Adaptasi Iklim Tropis
          </text>
        </g>

        {/* 2. AUTHENTIC DE JAVASCHE BANK FACADE (baseY = 1365) */}
        <DeJavascheBankFacade baseY={1365} />

        {/* 3. Heritage Cobblestone Plaza of Kota Tua Jakarta (Y = 1365..1700) */}
        <rect x="0" y="1365" width={VIDEO_WIDTH} height="335" fill="#d6d3d1" stroke="#78716c" strokeWidth="3" />
        {[1435, 1515, 1595].map((py, i) => (
          <line key={`pl-${i}`} x1="0" y1={py} x2={VIDEO_WIDTH} y2={py} stroke="#a8a29e" strokeWidth="2.5" strokeDasharray="36 24" opacity="0.6" />
        ))}

        {/* Historical Location Pill Safely ABOVE Stickman Heads (@ Y = 1460) */}
        <g transform="translate(540, 1460)">
          <rect x="-310" y="-23" width="620" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            KOTA TUA JAKARTA • EX-DE JAVASCHE BANK (DIBANGUN 1909–1937)
          </text>
        </g>

        {/* 4. Foreground Dark Asphalt Heritage Street Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="INDONESIA • KOTA TUA JAKARTA"
          title="GEDUNG BANK INDONESIA"
          chips={[
            { label: "Konstruksi", value: "1909 – 1937", color: "#facc15" },
            { label: "Arsitek", value: "Cuypers & Hulswit", color: "#38bdf8" },
            { label: "Gaya", value: "Neo-Renaisans Tropis", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Architects & Citizens Surveying the Grand Facade */}
      <BiFigure x={135} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <BiFigure x={295} footY={1708} scale={0.148} pose="proud" face="confident" accessory="none" />
      <BiFigure x={460} footY={1708} scale={0.145} pose="point_forward" face="confident" accessory="hard_hat" />
      <BiFigure x={640} footY={1708} scale={0.148} pose="proud" face="determined" accessory="none" flipX />
      <BiFigure x={805} footY={1708} scale={0.148} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <BiFigure x={950} footY={1708} scale={0.145} pose="proud" face="confident" accessory="none" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: DINDING BATA BERLAPIS GANDA & JENDELA KACA PATRI TROPIS (700..1257)
// ----------------------------------------------------------------------------
const Scene2DindingGandaKacaPatri: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Animated Thermal Convection Arrows Rising Out of Air Cavity + Warm Breeze Exiting High Vent!
  const heatRise = (frame * 3.4) % 210;
  const rayPulse = 0.65 + 0.35 * Math.sin(frame * 0.16);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="thermalExteriorBg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ea580c" />
            <stop offset="40%" stopColor="#f59e0b" />
            <stop offset="42%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>

        {/* 1. Split Thermal-Physics Architectural Cutaway (Hot Outdoor Jakarta vs Cool Interior Hall) */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1430" fill="url(#thermalExteriorBg)" />

        {/* Blazing Tropical Jakarta Sun on Upper Left (35°C) */}
        <g transform="translate(155, 625)">
          <circle cx="0" cy="0" r="92" fill="#fef08a" opacity={0.34 * rayPulse} />
          <circle cx="0" cy="0" r="56" fill="#fde047" stroke="#f97316" strokeWidth="4" />
          <text x="0" y="8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#7c2d12">
            35°C
          </text>
          {/* Solar Heat Arrows Beaming Against Outer Brick Wall */}
          {[785, 920, 1055].map((ry, i) => (
            <g key={`sr-${i}`} opacity={rayPulse}>
              <line x1="-85" y1={ry - 625} x2="145" y2={ry - 625} stroke="#fef08a" strokeWidth="6" strokeLinecap="round" strokeDasharray="14 8" />
              <polygon points={`162,${ry - 625} 138,${ry - 636} 138,${ry - 614}`} fill="#fef08a" />
            </g>
          ))}
        </g>

        {/* 2. DOUBLE BRICK CAVITY WALL SECTION (X = 335..545, Y = 640..1430) */}
        <g id="doubleBrickCavityWall">
          {/* Outer Red Brick Wythe (Absorbs Jakarta Heat) */}
          <rect x="335" y="640" width="66" height="790" fill="#b45309" stroke="#451a03" strokeWidth="3.5" />
          {Array.from({ length: 15 }).map((_, i) => (
            <line key={`ob-${i}`} x1="335" y1={685 + i * 50} x2="401" y2={685 + i * 50} stroke="#7c2d12" strokeWidth="2.5" />
          ))}

          {/* CENTRAL THERMAL INSULATION AIR CAVITY (RONGGA UDARA!) */}
          <rect x="401" y="640" width="76" height="790" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="3" />
          {/* Rising Hot Convection Air Arrows Venting Heat Upward Out of Cavity */}
          {[0, 1, 2].map((idx) => {
            const ay = 1365 - ((heatRise + idx * 220) % 660);
            return (
              <g key={`cv-${idx}`} transform={`translate(439, ${ay})`} opacity={ay > 670 ? 0.92 : 0}>
                <line x1="0" y1="36" x2="0" y2="-24" stroke="#facc15" strokeWidth="6" strokeLinecap="round" />
                <polygon points="0,-40 -12,-18 12,-18" fill="#facc15" />
              </g>
            );
          })}

          {/* Inner Cool Brick Wythe Facing Banking Hall */}
          <rect x="477" y="640" width="66" height="790" fill="#d6d3d1" stroke="#44403c" strokeWidth="3.5" />
          {Array.from({ length: 15 }).map((_, i) => (
            <line key={`ib-${i}`} x1="477" y1={685 + i * 50} x2="543" y2={685 + i * 50} stroke="#a8a29e" strokeWidth="2" />
          ))}

          {/* Steel Wall Ties Bonding Outer & Inner Brick Layers */}
          {[760, 1020, 1280].map((ty, i) => (
            <rect key={`wt-${i}`} x="385" y={ty} width="108" height="10" rx="3" fill="#94a3b8" stroke="#1e293b" strokeWidth="2" />
          ))}
        </g>

        {/* Top Cavity Label Callout (@ Y = 565) */}
        <g transform="translate(440, 565)">
          <rect x="-200" y="-34" width="400" height="68" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            DINDING BATA GANDA + RONGGA UDARA
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#38bdf8">
            Meredam Panas Matahari • Ruang Tetap 25°C!
          </text>
        </g>

        {/* 3. ORNATE HIGH-VENTILATION STAINED-GLASS WINDOW ON RIGHT (X = 635..985) */}
        <g id="stainedGlassVentWindow" transform="translate(810, 1005)">
          {/* Grand Wooden Window Frame */}
          <path d="M -135 280 L -135 -185 A 135 135 0 0 1 135 -185 L 135 280 Z" fill="#451a03" stroke="#facc15" strokeWidth="4" />
          {/* Jewel-Toned Mosaic Stained Glass Arch (Gold, Cobalt, Emerald, Ruby) */}
          <path d="M -118 -180 A 118 118 0 0 1 118 -180 Z" fill="#0284c7" stroke="#fef08a" strokeWidth="3" />
          <path d="M -78 -180 A 78 78 0 0 1 78 -180 Z" fill="#facc15" opacity="0.88" stroke="#fef08a" strokeWidth="2.5" />
          <path d="M -38 -180 A 38 38 0 0 1 38 -180 Z" fill="#dc2626" opacity="0.88" stroke="#fef08a" strokeWidth="2" />
          {/* Radial Leading Lines in Stained Glass */}
          <line x1="0" y1="-298" x2="0" y2="-180" stroke="#fef08a" strokeWidth="3" />
          <line x1="-84" y1="-264" x2="0" y2="-180" stroke="#fef08a" strokeWidth="2.5" />
          <line x1="84" y1="-264" x2="0" y2="-180" stroke="#fef08a" strokeWidth="2.5" />

          {/* Tall Lower Window Panes & Louvered High Ventilation Transoms */}
          <rect x="-118" y="-170" width="236" height="435" fill="#0c4a6e" stroke="#92400e" strokeWidth="3.5" />
          {[-135, -95, -55].map((vy, i) => (
            <line key={`lv-${i}`} x1="-112" y1={vy} x2="112" y2={vy} stroke="#38bdf8" strokeWidth="5" opacity="0.85" />
          ))}
          {/* Colored Stained Glass Mosaic Squares Below Vent */}
          {[-88, -28, 32].map((gx, ci) =>
            [0, 68, 136, 200].map((gy, ri) => (
              <rect
                key={`sg-${ci}-${ri}`}
                x={gx}
                y={gy}
                width="54"
                height="56"
                rx="3"
                fill={(ci + ri) % 3 === 0 ? "#0284c7" : (ci + ri) % 3 === 1 ? "#16a34a" : "#f59e0b"}
                opacity="0.72"
                stroke="#fef08a"
                strokeWidth="2"
              />
            ))
          )}
          {/* Cool Airflow Ribbon Entering Through High Vent */}
          <path d="M -185 -115 Q -110 -145 -30 -105" fill="none" stroke="#4ade80" strokeWidth="6" strokeLinecap="round" strokeDasharray="10 8" />
        </g>

        {/* Stained-Glass Callout Pill Cleanly Above Arch (@ Y = 645) */}
        <g transform="translate(840, 640)">
          <rect x="-185" y="-30" width="370" height="60" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            JENDELA KACA PATRI BERVENTILASI
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#dcfce7">
            Cahaya Alami Lembut • Sirkulasi Silang Tropis
          </text>
        </g>

        {/* 4. Subfloor Masonry Foundation Strip (Y = 1430..1700) — Pill Cleared Above Stickmen! */}
        <rect x="0" y="1430" width={VIDEO_WIDTH} height="270" fill="#1c1917" stroke="#44403c" strokeWidth="3.5" />
        <g transform="translate(540, 1480)">
          <rect x="-345" y="-23" width="690" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
            PENDINGINAN PASIF ALAMI • NYAMAN TANPA AC DI ERA KOLONIAL 1909
          </text>
        </g>

        {/* 5. Foreground Engineering Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="ARSITEKTUR TROPIS CERDAS"
          title="DINDING GANDA & KACA PATRI"
          chips={[
            { label: "Dinding", value: "Bata Ganda Berongga", color: "#facc15" },
            { label: "Jendela", value: "Kaca Patri Ventilasi", color: "#38bdf8" },
            { label: "Efek Ruang", value: "Sejuk Alami ~25°C", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Engineers Measuring Thermal Efficiency */}
      <BiFigure x={165} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <BiFigure x={355} footY={1708} scale={0.148} pose="lunge_action" face="determined" accessory="hard_hat" />
      <BiFigure x={560} footY={1708} scale={0.146} pose="proud" face="confident" accessory="hard_hat" />
      <BiFigure x={765} footY={1708} scale={0.148} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <BiFigure x={925} footY={1708} scale={0.146} pose="proud" face="confident" accessory="none" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: RUANG BRANKAS BAWAH TANAH (KLUIS) TAHAN API & AIR BAH (1257..1818)
// ----------------------------------------------------------------------------
const Scene3KluisBawahTanah: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Animated Heavy Batavia Rain, Rising Floodwater Wave & External Fire Flame Test!
  const floodRise = interpolate(frame, [20, 260], [0, 145], { extrapolateRight: "clamp" });
  const waveShift = Math.sin(frame * 0.18) * 10;
  const fireFlicker = 0.85 + 0.15 * Math.sin(frame * 0.45);
  const wheelAngle = interpolate(frame, [15, 160], [0, 180], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="stormSkyBatavia" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="65%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          <linearGradient id="floodWaterGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#082f49" stopOpacity="0.96" />
          </linearGradient>
        </defs>

        {/* 1. Dramatic Stormy Batavia Sky + Falling Diagonal Rain Streaks */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="920" fill="url(#stormSkyBatavia)" />
        {Array.from({ length: 18 }).map((_, i) => {
          const rx = ((i * 68 + frame * 9) % 1120) - 20;
          const ry = 460 + ((i * 47 + frame * 18) % 460);
          return (
            <line
              key={`rn-${i}`}
              x1={rx}
              y1={ry}
              x2={rx - 14}
              y2={ry + 34}
              stroke="#7dd3fc"
              strokeWidth="2.5"
              opacity="0.48"
            />
          );
        })}

        {/* 2. SUBTERRANEAN SOIL & GROUND FLOOR SLAB (Y = 890..1700) */}
        <rect x="0" y="890" width={VIDEO_WIDTH} height="810" fill="#291305" stroke="#451a03" strokeWidth="3.5" />
        {/* Upper Banking Hall Ground Floor Slab */}
        <rect x="170" y="855" width="740" height="40" fill="#d6d3d1" stroke="#44403c" strokeWidth="3.5" />

        {/* RISING BATAVIA FLOODWATER TESTING LEFT PERIMETER OF VAULT */}
        <g id="bataviaFloodwater">
          <path
            d={`M 0 ${910 - floodRise} Q 85 ${898 - floodRise + waveShift} 170 ${910 - floodRise} L 170 1440 L 0 1440 Z`}
            fill="url(#floodWaterGrad)"
          />
          <rect x="18" y="640" width="215" height="62" rx="12" fill="rgba(12, 74, 110, 0.94)" stroke="#38bdf8" strokeWidth="3" />
          <text x="125" y="666" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#bae6fd">
            🌊 BANJIR BATAVIA
          </text>
          <text x="125" y="688" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12.5" fontWeight="800" fill="#4ade80">
            Tertahan Beton Kedap Air!
          </text>
        </g>

        {/* EXTERNAL FIRE FLAMES TESTING RIGHT PERIMETER OF VAULT */}
        <g id="fireTestRight">
          <g transform={`translate(955, 1175) scale(1, ${fireFlicker})`}>
            <path d="M -45 60 Q -55 -25 -10 -75 Q 15 -25 35 -95 Q 65 -20 55 60 Z" fill="#ea580c" opacity="0.92" />
            <path d="M -25 60 Q -28 -5 0 -48 Q 22 -12 32 60 Z" fill="#facc15" opacity="0.94" />
          </g>
          <rect x="845" y="640" width="215" height="62" rx="12" fill="rgba(127, 29, 29, 0.94)" stroke="#ef4444" strokeWidth="3" />
          <text x="952" y="666" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#fecaca">
            🔥 UJI TAHAN API
          </text>
          <text x="952" y="688" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12.5" fontWeight="800" fill="#facc15">
            Dinding Beton Ekstra Tebal!
          </text>
        </g>

        {/* 3. MASSIVE UNDERGROUND REINFORCED CONCRETE VAULT (KLUIS!) (X = 185..895, Y = 895..1435) */}
        <g id="kluisSubterraneanVault">
          {/* Extra-Thick Steel-Reinforced Waterproof Concrete Casing */}
          <rect x="185" y="895" width="710" height="540" rx="10" fill="#64748b" stroke="#0f172a" strokeWidth="5" />
          {/* Visible Cross-Hatched Steel Rebar Mesh Embedded Inside Thick Concrete Walls */}
          {[205, 225, 855, 875].map((rx, i) => (
            <line key={`rv-${i}`} x1={rx} y1="910" x2={rx} y2="1420" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="10 6" opacity="0.7" />
          ))}
          {[915, 935, 1395, 1415].map((ry, i) => (
            <line key={`rh-${i}`} x1="200" y1={ry} x2="880" y2={ry} stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="10 6" opacity="0.7" />
          ))}

          {/* Dry Golden Illuminated Vault Interior Chamber */}
          <rect x="255" y="965" width="570" height="400" rx="6" fill="#0f172a" stroke="#facc15" strokeWidth="4" />

          {/* GIANT CIRCULAR STEEL BANK VAULT DOOR (Left Side of Kluis) */}
          <g transform="translate(405, 1165)">
            <circle cx="0" cy="0" r="118" fill="#475569" stroke="#cbd5e1" strokeWidth="7" />
            <circle cx="0" cy="0" r="92" fill="#334155" stroke="#94a3b8" strokeWidth="4" />
            {/* Heavy Steel Locking Bolts Around Perimeter */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
              <rect
                key={`bt-${i}`}
                x="-7"
                y="-112"
                width="14"
                height="20"
                rx="3"
                fill="#facc15"
                transform={`rotate(${deg})`}
              />
            ))}
            {/* Rotating Steel Locking Spoke Wheel */}
            <g transform={`rotate(${wheelAngle})`}>
              <circle cx="0" cy="0" r="46" fill="none" stroke="#facc15" strokeWidth="8" />
              <line x1="-46" y1="0" x2="46" y2="0" stroke="#facc15" strokeWidth="6" />
              <line x1="0" y1="-46" x2="0" y2="46" stroke="#facc15" strokeWidth="6" />
              <circle cx="0" cy="0" r="14" fill="#fef08a" stroke="#78350f" strokeWidth="3" />
            </g>
          </g>

          {/* STACKED GLEAMING GOLD BULLION BARS & TREASURE CHEST (Right Side of Kluis) */}
          <g transform="translate(655, 1275)">
            {/* Vault Heavy Steel Shelf */}
            <rect x="-105" y="18" width="220" height="16" rx="3" fill="#475569" stroke="#94a3b8" strokeWidth="2.5" />
            {/* Bottom Row of 4 Gold Bullion Bars */}
            {[-82, -26, 30, 86].map((gx, i) => (
              <polygon
                key={`gb1-${i}`}
                points={`${gx - 22},18 ${gx + 22},18 ${gx + 15},-10 ${gx - 15},-10`}
                fill="#facc15"
                stroke="#92400e"
                strokeWidth="2.5"
              />
            ))}
            {/* Middle Row of 3 Gold Bullion Bars */}
            {[-54, 2, 58].map((gx, i) => (
              <polygon
                key={`gb2-${i}`}
                points={`${gx - 22},-10 ${gx + 22},-10 ${gx + 15},-38 ${gx - 15},-38`}
                fill="#fde047"
                stroke="#92400e"
                strokeWidth="2.5"
              />
            ))}
            {/* Top Row of 2 Gold Bullion Bars */}
            {[-26, 30].map((gx, i) => (
              <polygon
                key={`gb3-${i}`}
                points={`${gx - 22},-38 ${gx + 22},-38 ${gx + 15},-66 ${gx - 15},-66`}
                fill="#fef08a"
                stroke="#92400e"
                strokeWidth="2.5"
              />
            ))}
            <text x="5" y="-92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
              ✓ 100% KERING &amp; AMAN
            </text>
            <text x="5" y="-114" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#fef08a">
              CADANGAN EMAS &amp; KAS NEGARA
            </text>
          </g>
        </g>

        {/* Top Kluis Label Cleanly Above Ground Floor Slab (@ Y = 770) */}
        <g transform="translate(540, 770)">
          <rect x="-255" y="-26" width="510" height="52" rx="26" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            RUANG KLUIS (BRANKAS BAWAH TANAH) • BETON BERTULANG
          </text>
        </g>

        {/* Bottom Vault Explanation Pill Safely ABOVE All Stickman Heads (@ Y = 1480) */}
        <g transform="translate(540, 1480)">
          <rect x="-340" y="-23" width="680" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            DINDING BETON EKSTRA TEBAL + PINTU BAJA = ANTI AIR BAH &amp; ANTI API
          </text>
        </g>

        {/* 4. Foreground Vault Inspection Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="BENTENG KEKAYAAN NEGARA"
          title="BRANKAS BAWAH TANAH (KLUIS)"
          chips={[
            { label: "Struktur", value: "Beton Bertulang Tebal", color: "#facc15" },
            { label: "Ketahanan", value: "Tahan Api & Air Bah", color: "#38bdf8" },
            { label: "Pengaman", value: "Pintu Baja Masif", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Vault Engineers & Security Inspectors */}
      <BiFigure x={165} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <BiFigure x={355} footY={1708} scale={0.148} pose="proud" face="confident" accessory="hard_hat" />
      <BiFigure x={540} footY={1708} scale={0.146} pose="lunge_action" face="determined" accessory="hard_hat" />
      <BiFigure x={735} footY={1708} scale={0.148} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <BiFigure x={915} footY={1708} scale={0.146} pose="proud" face="confident" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: PEMUGARAN CAGAR BUDAYA & SISTEM IKLIM MUSEUM BI (1818..2338)
// ----------------------------------------------------------------------------
const Scene4PemugaranMuseum: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Modern LED Spotlights Warming Up & Climate Control Sensors Pulsing Softly!
  const ledWarmup = interpolate(frame, [20, 140], [0.25, 0.92], { extrapolateRight: "clamp" });
  const sensorPulse = 0.6 + 0.4 * Math.sin(frame * 0.16);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="museumInteriorBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="48%" stopColor="#312e81" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>

          <linearGradient id="ledBeamGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Grand Restored Neo-Renaissance Interior Hall of Museum Bank Indonesia */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1430" fill="url(#museumInteriorBg)" />

        {/* Original Restored White Colonial Arched Ceiling & Classical Pilasters */}
        <path d="M 60 1430 L 60 760 Q 540 530 1020 760 L 1020 1430 Z" fill="#1e293b" stroke="#facc15" strokeWidth="4" />
        {/* Preserved Original Arched Gallery Bays on Back Wall */}
        {[235, 540, 845].map((ax, i) => (
          <g key={`ma-${i}`}>
            <path
              d={`M ${ax - 95} 1430 L ${ax - 95} 965 A 95 95 0 0 1 ${ax + 95} 965 L ${ax + 95} 1430 Z`}
              fill="#0f172a"
              stroke="#d6d3d1"
              strokeWidth="4"
            />
            {/* Warm Architectural Cove Lighting Along Each Historic Arch */}
            <path
              d={`M ${ax - 88} 965 A 88 88 0 0 1 ${ax + 88} 965`}
              fill="none"
              stroke="#facc15"
              strokeWidth="5"
              opacity={ledWarmup}
            />
          </g>
        ))}

        {/* 2. MODERN LED MUSEUM SPOTLIGHT CONES ILLUMINATING NUMISMATIC DISPLAY CASES */}
        {[235, 540, 845].map((sx, i) => (
          <g key={`sp-${i}`}>
            <rect x={sx - 24} y="820" width="48" height="14" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
            <polygon
              points={`${sx - 18},834 ${sx + 18},834 ${sx + 92},1385 ${sx - 92},1385`}
              fill="url(#ledBeamGrad)"
              opacity={ledWarmup}
            />
            {/* Illuminated Glass Museum Display Case (Koleksi Uang Kuno & Numismatik) */}
            <rect x={sx - 78} y="1215" width="156" height="145" rx="8" fill="rgba(56, 189, 248, 0.22)" stroke="#38bdf8" strokeWidth="3.5" />
            <rect x={sx - 86} y="1360" width="172" height="70" fill="#451a03" stroke="#92400e" strokeWidth="3" />
            {/* Gold Coins & Historic Banknote Artifacts Inside Glass Case */}
            <rect x={sx - 48} y="1295" width="96" height="44" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
            <circle cx={sx - 22} cy="1268" r="14" fill="#facc15" stroke="#92400e" strokeWidth="2.5" />
            <circle cx={sx + 22} cy="1268" r="14" fill="#fde047" stroke="#92400e" strokeWidth="2.5" />
          </g>
        ))}

        {/* 3. PRECISION CLIMATE CONTROL & PRESERVATION TELEMETRY CARDS (@ Y = 580) */}
        <g transform="translate(275, 580)">
          <rect x="-210" y="-42" width="420" height="84" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            💡 TATA CAHAYA MUSEUM MODERN
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#fde68a">
            LED Bebas Sinar UV • Tonjolkan Ornamen Asli
          </text>
        </g>

        <g transform="translate(805, 580)">
          <rect x="-210" y="-42" width="420" height="84" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#38bdf8">
            ❄️ KONTROL SUHU &amp; KELEMBAPAN
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80" opacity={0.75 + 0.25 * sensorPulse}>
            22°C • 50% RH (Presisi Jaga Koleksi Kuno)
          </text>
        </g>

        {/* 4. Polished Marble Museum Floor (Y = 1430..1700) — Pill Cleared Above Stickmen! */}
        <rect x="0" y="1430" width={VIDEO_WIDTH} height="270" fill="#1c1917" stroke="#44403c" strokeWidth="3.5" />
        <g transform="translate(540, 1480)">
          <rect x="-350" y="-23" width="700" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            PEMUGARAN CAGAR BUDAYA • 100% STRUKTUR KOLONIAL ASLI TETAP UTUH
          </text>
        </g>

        {/* 5. Foreground Museum Walkway Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="PELESTARIAN CAGAR BUDAYA"
          title="MUSEUM BANK INDONESIA"
          chips={[
            { label: "Pencahayaan", value: "LED Bebas UV", color: "#facc15" },
            { label: "Kontrol Iklim", value: "22°C • 50% RH", color: "#38bdf8" },
            { label: "Konservasi", value: "Struktur Asli Utuh", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Curators, Conservators & Museum Visitors */}
      <BiFigure x={150} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <BiFigure x={335} footY={1708} scale={0.148} pose="proud" face="confident" accessory="none" />
      <BiFigure x={540} footY={1708} scale={0.146} pose="point_forward" face="confident" accessory="none" />
      <BiFigure x={745} footY={1708} scale={0.148} pose="lunge_action" face="determined" accessory="hard_hat" flipX />
      <BiFigure x={925} footY={1708} scale={0.146} pose="proud" face="confident" accessory="none" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: SENJA KOTA TUA JAKARTA & WARISAN SATU ABAD (2338..2764)
// ----------------------------------------------------------------------------
const Scene5SenjaKotaTua: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Classic Jakarta Heritage / TransJakarta Bus Driving Strictly FORWARD Left -> Right!
  const busX = interpolate(frame, [10, 340], [-420, 1280], { extrapolateRight: "clamp" });
  const wheelRot = (frame * 15) % 360;
  const glowPulse = 0.72 + 0.28 * Math.sin(frame * 0.14);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="kotaTuaSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="38%" stopColor="#9a3412" />
            <stop offset="76%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <linearGradient id="biBusBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Radiant Golden Jakarta Sunset Behind Illuminated Museum Bank Indonesia */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1365" fill="url(#kotaTuaSunsetSky)" />
        <circle cx="540" cy="835" r="150" fill="#fef08a" opacity="0.36" />

        {/* 2. FLOODLIT RESTORED MUSEUM BANK INDONESIA */}
        <DeJavascheBankFacade baseY={1350} sunsetMode glowOpacity={glowPulse} />

        {/* Heritage Cobblestone Plaza of Jalan Pintu Besar Utara (Y = 1350..1525) */}
        <rect x="0" y="1350" width={VIDEO_WIDTH} height="175" fill="#78716c" stroke="#44403c" strokeWidth="3" />

        {/* Heritage Banner Pill Cleanly Centered Above Bus & Crowd (@ Y = 1412) */}
        <g transform="translate(540, 1412)">
          <rect x="-320" y="-22" width="640" height="44" rx="22" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            WARISAN ARSITEKTUR TROPIS 115+ TAHUN • KOTA TUA JAKARTA
          </text>
        </g>

        {/* 3. HERITAGE AVENUE ASPHALT WITH FORWARD-MOVING JAKARTA HERITAGE BUS (Y = 1525..1700) */}
        <rect x="0" y="1525" width={VIDEO_WIDTH} height="175" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={`krd-${i}`} x={i * 175 + 25} y="1605" width="90" height="8" rx="3" fill="#facc15" opacity="0.55" />
        ))}

        {/* Forward-Moving Classic Jakarta City Bus Gliding Left -> Right */}
        <g id="jakartaHeritageBus" transform={`translate(${busX}, 1488)`}>
          {/* Forward Headlight Beam */}
          <polygon points="318,76 445,48 445,108 318,92" fill="url(#biBusBeam)" />
          {/* Sleek Cream-Blue City Bus Body Facing Right */}
          <rect x="0" y="8" width="322" height="96" rx="14" fill="#f8fafc" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="0" y="64" width="322" height="22" fill="#0284c7" />
          <rect x="0" y="86" width="322" height="6" fill="#facc15" />
          {/* Warm Illuminated Passenger Windows & Front Windshield on Right */}
          {[22, 82, 142, 202].map((wx, i) => (
            <rect key={`bw-${i}`} x={wx} y="22" width="48" height="32" rx="4" fill="#fef08a" stroke="#1e293b" strokeWidth="2" />
          ))}
          <path d="M 262 22 L 308 22 Q 316 22 316 54 L 262 54 Z" fill="#bae6fd" stroke="#1e293b" strokeWidth="2" />
          <circle cx="316" cy="80" r="6" fill="#fef08a" />
          {/* Clockwise Rotating Wheels */}
          <g transform={`translate(74, 106) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="22" fill="#020617" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke="#94a3b8" strokeWidth="3" />
          </g>
          <g transform={`translate(248, 106) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="22" fill="#020617" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke="#94a3b8" strokeWidth="3" />
          </g>
        </g>

        {/* 4. Foreground Dark Promenade Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="WARISAN EKONOMI NUSANTARA"
          title="LESTARI MELAMPAUI SATU ABAD"
          chips={[
            { label: "Lokasi", value: "Kota Tua Jakarta", color: "#facc15" },
            { label: "Fungsi Kini", value: "Museum Bank Indonesia", color: "#38bdf8" },
            { label: "Usia", value: "115+ Tahun Berdiri", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Crowd of Visitors, Historians & Architects Admiring Kota Tua at Sunset */}
      <BiFigure x={100} footY={1708} scale={0.145} pose="proud" face="confident" accessory="none" />
      <BiFigure x={225} footY={1708} scale={0.148} pose="point_forward" face="confident" accessory="hard_hat" />
      <BiFigure x={355} footY={1708} scale={0.142} pose="proud" face="confident" accessory="none" />
      <BiFigure x={485} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="none" />
      <BiFigure x={620} footY={1708} scale={0.146} pose="proud" face="confident" accessory="hard_hat" flipX />
      <BiFigure x={755} footY={1708} scale={0.15} pose="point_forward" face="confident" accessory="none" flipX />
      <BiFigure x={880} footY={1708} scale={0.144} pose="proud" face="confident" accessory="hard_hat" flipX />
      <BiFigure x={985} footY={1708} scale={0.146} pose="proud" face="confident" accessory="none" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (TimeForge Style / The Architales)
// ----------------------------------------------------------------------------
export const MuseumBankIndonesiaExplainer: React.FC = () => {
  return (
    <TimeForgeSceneShell
      narrationFile="audio/museum_bank_indonesia_narasi.mp3"
      subtitleWords={subtitlesData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="INDONESIA • KOTA TUA JAKARTA"
      badgeTitle="DE JAVASCHE BANK"
      bgmVolume={0.15}
      sfxLayer={
        <>
          {/* Scene 1: Historic Neo-Renaissance facade reveal */}
          <SceneSfxCue from={25} sfx="stamp" volume={0.38} />

          {/* Scene 2: Tropical cavity wall & stained glass thermal reveal */}
          <SceneSfxCue from={SCENE_2_START + 25} sfx="stamp" volume={0.4} />

          {/* Scene 3: Batavia tropical storm rain & floodwater test against Kluis vault */}
          <SceneSfxCue from={SCENE_3_START + 15} sfx="rain" durationInFrames={220} volume={0.46} />
          <SceneSfxCue from={SCENE_3_START + 90} sfx="stamp" volume={0.4} />

          {/* Scene 4: Heritage museum conservation & lighting activation */}
          <SceneSfxCue from={SCENE_4_START + 20} sfx="construction" durationInFrames={130} volume={0.42} />
          <SceneSfxCue from={SCENE_4_START + 165} sfx="stamp" volume={0.38} />

          {/* Scene 5: Jakarta heritage city bus gliding past Museum Bank Indonesia */}
          <VehicleSfxCue from={SCENE_5_START + 30} kind="car_pass" durationInFrames={110} volume={0.42} />
          <SceneSfxCue from={SCENE_5_START + 250} sfx="stamp" volume={0.38} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped cleanly in <Sequence> for exact local frame sync */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1FasadKotaTua />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2DindingGandaKacaPatri />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3KluisBawahTanah />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4PemugaranMuseum />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5SenjaKotaTua />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
