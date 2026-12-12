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
import subtitlesData from "../content/jembatan-barelang/subtitles.json";

export const VIDEO_FPS = subtitlesData.fps; // 30
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.durationFrames; // 2488 frames (82.45s)

// Exact narration pause midpoints locked from content/jembatan-barelang/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 577; // 0..577: Ikon 6 Jembatan Barelang (Batam-Rempang-Galang, 1992-1998)
const SCENE_2_START = 577;
const SCENE_2_DUR = 525; // 577..1102: Menara Pilon "H" 118 M & Struktur Kabel Pancang 350 M
const SCENE_3_START = 1102;
const SCENE_3_DUR = 472; // 1102..1574: Fondasi Bawah Laut Cofferdam di Arus Kuat Selat Riau
const SCENE_4_START = 1574;
const SCENE_4_DUR = 488; // 1574..2062: Metode Kantilever Berimbang & Kapal Kargo 38 Meter
const SCENE_5_START = 2062;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 2062..2488: Sensor Kabel Real-Time & Anti-Korosi Air Laut

// ----------------------------------------------------------------------------
// PROPORTIONAL MARINE CIVIL ENGINEER (Stickman scale 0.13..0.155, strictly < 0.5)
// ----------------------------------------------------------------------------
interface MarineEngineerProps {
  x: number;
  footY?: number;
  scale?: number;
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  accessory?: "hard_hat" | "headband" | "none";
  prop?: "flag" | "none";
  flipX?: boolean;
  zIndex?: number;
}

const MarineEngineer: React.FC<MarineEngineerProps> = ({
  x,
  footY = 1712,
  scale = 0.15,
  pose = "proud",
  face = "confident",
  accessory = "hard_hat",
  prop = "none",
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
        prop={prop}
        flipX={flipX}
      />
    </div>
  );
};

// ----------------------------------------------------------------------------
// REUSABLE REAL-LIFE BARELANG I ARCHITECTURE COMPONENTS
// ----------------------------------------------------------------------------

/** Authentic Barelang I Concrete "H" Pylon Tower (118 Meter Real-Life Silhouette) */
const BarelangHPylon: React.FC<{
  cx: number;
  waterY: number;
  deckY: number;
  topY: number;
  legSpread?: number;
  pierWidth?: number;
  showAntiCorrosionGlow?: boolean;
}> = ({
  cx,
  waterY,
  deckY,
  topY,
  legSpread = 32,
  pierWidth = 18,
  showAntiCorrosionGlow = false,
}) => {
  const upperBeamY = topY + (deckY - topY) * 0.24;
  const lowerBeamY = deckY + 26;
  return (
    <g id={`hPylon-${cx}`}>
      {/* Reinforced Concrete Marine Pier Base & Pile Cap above Waterline */}
      <rect
        x={cx - legSpread - pierWidth * 1.1}
        y={waterY - 26}
        width={(legSpread + pierWidth * 1.1) * 2}
        height="48"
        rx="5"
        fill="#64748b"
        stroke="#1e293b"
        strokeWidth="3"
      />
      {/* Optional Protective Marine Anti-Corrosion Shimmer on Concrete Pier */}
      {showAntiCorrosionGlow && (
        <rect
          x={cx - legSpread - pierWidth * 1.1 - 4}
          y={waterY - 30}
          width={(legSpread + pierWidth * 1.1) * 2 + 8}
          height="54"
          rx="7"
          fill="none"
          stroke="#4ade80"
          strokeWidth="4"
          opacity="0.85"
        />
      )}

      {/* Left Concrete Tower Leg (Tapered) */}
      <polygon
        points={`${cx - legSpread - pierWidth * 0.65},${waterY - 24} ${cx - legSpread + pierWidth * 0.55},${waterY - 24} ${cx - legSpread * 0.78 + pierWidth * 0.4},${topY} ${cx - legSpread * 0.78 - pierWidth * 0.45},${topY}`}
        fill="#e2e8f0"
        stroke="#334155"
        strokeWidth="3"
      />
      {/* Right Concrete Tower Leg (Tapered) */}
      <polygon
        points={`${cx + legSpread - pierWidth * 0.55},${waterY - 24} ${cx + legSpread + pierWidth * 0.65},${waterY - 24} ${cx + legSpread * 0.78 + pierWidth * 0.45},${topY} ${cx + legSpread * 0.78 - pierWidth * 0.4},${topY}`}
        fill="#cbd5e1"
        stroke="#334155"
        strokeWidth="3"
      />

      {/* Upper Horizontal Crossbeam (Top Bar of the "H") */}
      <rect
        x={cx - legSpread * 0.86}
        y={upperBeamY}
        width={legSpread * 1.72}
        height="22"
        rx="2"
        fill="#f1f5f9"
        stroke="#334155"
        strokeWidth="2.5"
      />
      {/* Lower Horizontal Crossbeam supporting Bridge Deck */}
      <rect
        x={cx - legSpread * 1.05}
        y={lowerBeamY}
        width={legSpread * 2.1}
        height="20"
        rx="2"
        fill="#cbd5e1"
        stroke="#334155"
        strokeWidth="2.5"
      />

      {/* Aviation Warning Beacon Red Light at Crown */}
      <circle cx={cx - legSpread * 0.78} cy={topY - 6} r="4.5" fill="#ef4444" />
      <circle cx={cx + legSpread * 0.78} cy={topY - 6} r="4.5" fill="#ef4444" />
    </g>
  );
};

/** Authentic Forward-Moving International Cargo Container Ship (Facing Right -> Moves Right) */
const CargoContainerShip: React.FC<{
  x: number;
  waterY: number;
  scale?: number;
  frame: number;
}> = ({ x, waterY, scale = 1, frame }) => {
  const bobY = Math.sin(frame * 0.1) * 3;
  const smokeRise = (frame * 1.5) % 45;
  return (
    <g transform={`translate(${x}, ${waterY + bobY}) scale(${scale})`}>
      {/* White Foam Bow Wave (Right = Front Bow) */}
      <path d="M 308 4 Q 332 -8 345 6 Q 320 12 295 8 Z" fill="#e0f2fe" opacity="0.85" />
      <line x1="-25" y1="8" x2="320" y2="8" stroke="#bae6fd" strokeWidth="4" opacity="0.6" strokeDasharray="18 10" />

      {/* Aft Superstructure / Bridge Tower & Funnel (Left / Stern) */}
      <rect x="26" y="-82" width="52" height="54" rx="3" fill="#f8fafc" stroke="#1e293b" strokeWidth="2.5" />
      <rect x="18" y="-92" width="68" height="14" rx="2" fill="#e2e8f0" stroke="#1e293b" strokeWidth="2" />
      {/* Bridge Windows */}
      <rect x="34" y="-88" width="44" height="7" fill="#0f172a" />
      {/* Smokestack / Funnel */}
      <polygon points="34,-92 50,-92 48,-116 32,-116" fill="#dc2626" stroke="#1e293b" strokeWidth="2" />
      <circle cx={38 - smokeRise * 0.5} cy={-124 - smokeRise * 0.4} r="8" fill="#cbd5e1" opacity={0.6 - smokeRise / 80} />

      {/* Stacked Colorful International Shipping Containers */}
      {[
        { cx: 88, cy: -52, fill: "#dc2626" },
        { cx: 138, cy: -52, fill: "#0284c7" },
        { cx: 188, cy: -52, fill: "#ea580c" },
        { cx: 238, cy: -52, fill: "#15803d" },
        { cx: 96, cy: -74, fill: "#f59e0b" },
        { cx: 146, cy: -74, fill: "#dc2626" },
        { cx: 196, cy: -74, fill: "#0284c7" },
      ].map((c, idx) => (
        <rect
          key={`cnt-${idx}`}
          x={c.cx}
          y={c.cy}
          width="46"
          height="22"
          rx="2"
          fill={c.fill}
          stroke="#0f172a"
          strokeWidth="2"
        />
      ))}

      {/* Heavy Steel Cargo Hull (Pointed Bow on Right!) */}
      <polygon
        points="10,-32 318,-32 296,6 18,6"
        fill="#0f172a"
        stroke="#020617"
        strokeWidth="3"
      />
      {/* Red Anti-Fouling Waterline Boot Topping */}
      <polygon points="15,-8 304,-8 296,6 18,6" fill="#991b1b" />
      {/* White Hull Name Line */}
      <line x1="22" y1="-22" x2="296" y2="-22" stroke="#e2e8f0" strokeWidth="2.5" opacity="0.8" />
    </g>
  );
};

/** Animated Selat Riau Ocean Water & Waves */
const SelatRiauOcean: React.FC<{
  topY: number;
  bottomY: number;
  frame: number;
  showCurrentArrows?: boolean;
}> = ({ topY, bottomY, frame, showCurrentArrows = false }) => {
  const waveShift = (frame * 3.5) % 140;
  return (
    <g id="selatRiauOcean">
      <rect x="0" y={topY} width={VIDEO_WIDTH} height={bottomY - topY} fill="url(#selatRiauGrad)" />
      {/* Shimmering Surface Waves */}
      {[0, 1, 2, 3].map((row) => {
        const wy = topY + 26 + row * 56;
        return (
          <path
            key={`wv-${row}`}
            d={`M ${-140 + ((waveShift + row * 38) % 140)} ${wy} Q ${-70 + ((waveShift + row * 38) % 140)} ${wy - 10} ${((waveShift + row * 38) % 140)} ${wy} T ${140 + ((waveShift + row * 38) % 140)} ${wy} T ${280 + ((waveShift + row * 38) % 140)} ${wy} T ${420 + ((waveShift + row * 38) % 140)} ${wy} T ${560 + ((waveShift + row * 38) % 140)} ${wy} T ${700 + ((waveShift + row * 38) % 140)} ${wy} T ${840 + ((waveShift + row * 38) % 140)} ${wy} T ${980 + ((waveShift + row * 38) % 140)} ${wy} T ${1120 + ((waveShift + row * 38) % 140)} ${wy}`}
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="3"
            opacity={0.45 - row * 0.08}
          />
        );
      })}
      {/* Optional Strong Strait Ocean Current Flow Arrows */}
      {showCurrentArrows &&
        [140, 440, 760].map((ax, i) => {
          const driftX = (ax + frame * 4) % 1080;
          return (
            <g key={`cur-${i}`} transform={`translate(${driftX}, ${topY + 95 + (i % 2) * 65})`} opacity="0.72">
              <line x1="-35" y1="0" x2="35" y2="0" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />
              <polygon points="35,-8 52,0 35,8" fill="#38bdf8" />
            </g>
          );
        })}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: IKON ENAM JEMBATAN BARELANG (BATAM-REMPANG-GALANG, 1992-1998)
// ----------------------------------------------------------------------------
const Scene1IkonBarelang: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Cargo ship sailing smoothly forward from left to right underneath the 350m main span
  const shipX = interpolate(frame, [0, 577], [-260, 1180], { extrapolateRight: "clamp" });
  // Small bridge car driving forward left -> right across the elevated deck
  const deckCarX = interpolate(frame, [20, 440], [-80, 1140], { extrapolateRight: "clamp" });

  const deckY = 1020;
  const waterY = 1280;
  const leftPylonX = 295;
  const rightPylonX = 785;
  const topY = 585;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="batamSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0c4a6e" />
            <stop offset="48%" stopColor="#0284c7" />
            <stop offset="82%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <linearGradient id="selatRiauGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="45%" stopColor="#0c4a6e" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>
        </defs>

        {/* 1. Radiant Tropical Riau Sky & Cumulus Clouds */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={waterY} fill="url(#batamSkyGrad)" />
        <ellipse cx="220" cy="495" rx="185" ry="38" fill="#ffffff" opacity="0.45" />
        <ellipse cx="830" cy="525" rx="210" ry="42" fill="#ffffff" opacity="0.4" />

        {/* 2. Distant Lush Islands: PULAU BATAM (Left) & REMPANG-GALANG (Right) */}
        <path d="M 0 1280 L 0 1075 Q 95 1030 180 1120 Q 225 1190 250 1280 Z" fill="#15803d" stroke="#14532d" strokeWidth="3" />
        <path d="M 1080 1280 L 1080 1070 Q 985 1025 900 1115 Q 855 1190 830 1280 Z" fill="#166534" stroke="#14532d" strokeWidth="3" />

        {/* 3. Selat Riau Ocean Water & Strong Currents */}
        <SelatRiauOcean topY={waterY} bottomY={1700} frame={frame} showCurrentArrows />

        {/* 4. FULL REAL-LIFE JEMBATAN BARELANG I (TWIN H-PYLONS + STAY CABLES) */}
        {/* Fan-Shaped Steel Stay Cables radiating from Left & Right H-Pylons */}
        {[1, 2, 3, 4, 5, 6].map((idx) => {
          const anchorY = topY + 28 + idx * 24;
          const spanStep = idx * 36;
          return (
            <g key={`cab-${idx}`}>
              {/* Left Pylon Fan Cables */}
              <line x1={leftPylonX - 18} y1={anchorY} x2={Math.max(12, leftPylonX - 24 - spanStep)} y2={deckY} stroke="#f8fafc" strokeWidth="2.5" opacity="0.9" />
              <line x1={leftPylonX + 18} y1={anchorY} x2={leftPylonX + 24 + spanStep} y2={deckY} stroke="#f8fafc" strokeWidth="2.5" opacity="0.9" />
              {/* Right Pylon Fan Cables */}
              <line x1={rightPylonX - 18} y1={anchorY} x2={rightPylonX - 24 - spanStep} y2={deckY} stroke="#f8fafc" strokeWidth="2.5" opacity="0.9" />
              <line x1={rightPylonX + 18} y1={anchorY} x2={Math.min(1068, rightPylonX + 24 + spanStep)} y2={deckY} stroke="#f8fafc" strokeWidth="2.5" opacity="0.9" />
            </g>
          );
        })}

        {/* Concrete Box-Girder Bridge Deck (642m total length) */}
        <rect x="0" y={deckY} width={VIDEO_WIDTH} height="22" fill="#e2e8f0" stroke="#334155" strokeWidth="3" />
        <rect x="0" y={deckY - 6} width={VIDEO_WIDTH} height="6" fill="#475569" />

        {/* Tiny Forward-Moving Car crossing the elevated bridge deck */}
        <g transform={`translate(${deckCarX}, ${deckY - 18})`}>
          <rect x="0" y="4" width="34" height="10" rx="3" fill="#facc15" stroke="#0f172a" strokeWidth="1.5" />
          <polygon points="6,4 12,-2 24,-2 28,4" fill="#bae6fd" stroke="#0f172a" strokeWidth="1.5" />
          <circle cx="8" cy="14" r="3.5" fill="#0f172a" />
          <circle cx="26" cy="14" r="3.5" fill="#0f172a" />
        </g>

        {/* Twin Iconic 118-Meter Concrete H-Pylons */}
        <BarelangHPylon cx={leftPylonX} waterY={waterY} deckY={deckY} topY={topY} legSpread={26} pierWidth={16} />
        <BarelangHPylon cx={rightPylonX} waterY={waterY} deckY={deckY} topY={topY} legSpread={26} pierWidth={16} />

        {/* International Cargo Ship Sailing Smoothly Underneath the 350m Main Span */}
        <CargoContainerShip x={shipX} waterY={waterY + 42} scale={0.78} frame={frame} />

        {/* Island Name Badges (Z-TOP above islands & cables, clear of subtitle) */}
        <g transform="translate(115, 1175)">
          <rect x="-88" y="-18" width="176" height="34" rx="8" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="2.2" />
          <text x="0" y="4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#4ade80">
            PULAU BATAM
          </text>
        </g>
        <g transform="translate(958, 1175)">
          <rect x="-104" y="-18" width="208" height="34" rx="8" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="2.2" />
          <text x="0" y="4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#4ade80">
            REMPANG &amp; GALANG
          </text>
        </g>

        {/* Dimension Span Callout (Cleanly at Y = 640, well above subtitle!) */}
        <g transform="translate(540, 640)">
          <line x1="-220" y1="0" x2="220" y2="0" stroke="#facc15" strokeWidth="3" strokeDasharray="8 6" />
          <polygon points="-220,0 -204,-7 -204,7" fill="#facc15" />
          <polygon points="220,0 204,-7 204,7" fill="#facc15" />
          <rect x="-155" y="-22" width="310" height="44" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            BENTANG UTAMA: 350 METER
          </text>
        </g>

        {/* Strait Label Badge (Cleanly below subtitle @ Y = 1445) */}
        <g transform="translate(540, 1445)">
          <rect x="-210" y="-22" width="420" height="44" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8" letterSpacing="0.8">
            SELAT RIAU • ARUS LAUT KUAT &amp; JALUR KARGO
          </text>
        </g>

        {/* 5. Batam Waterfront Promenade Foreground (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#1e293b" />
        {Array.from({ length: 18 }).map((_, i) => (
          <rect key={`cb-${i}`} x={i * 60} y="1692" width="60" height="16" fill={i % 2 === 0 ? "#f8fafc" : "#0f172a"} stroke="#334155" strokeWidth="1.5" />
        ))}

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="IKON MARITIM • KEPULAUAN RIAU"
          title="JEMBATAN BARELANG I (1992–1998)"
          chips={[
            { label: "Jaringan Pulau", value: "Batam • Rempang • Galang", color: "#4ade80" },
            { label: "Dimensi Utama", value: "Total 642 M • Utama 350 M", color: "#facc15" },
            { label: "Tinggi Pilon H", value: "118 Meter di Selat Riau", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Engineers & Batam Citizens on Foreground Observation Promenade */}
      <MarineEngineer x={140} footY={1708} scale={0.155} pose="point_forward" face="confident" accessory="hard_hat" />
      <MarineEngineer x={275} footY={1708} scale={0.15} pose="proud" face="confident" accessory="none" />
      <MarineEngineer x={420} footY={1708} scale={0.145} pose="proud" face="determined" accessory="headband" prop="flag" />
      <MarineEngineer x={665} footY={1708} scale={0.145} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <MarineEngineer x={805} footY={1708} scale={0.15} pose="lunge_action" face="determined" accessory="hard_hat" flipX />
      <MarineEngineer x={945} footY={1708} scale={0.155} pose="proud" face="confident" accessory="headband" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: MENARA PILON "H" 118 METER & STRUKTUR KABEL PANCANG (577..1102)
// ----------------------------------------------------------------------------
const Scene2PilonHKabelPancang: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Glowing structural load transfer pulse moving along stay cables up to H-pylon crown
  const loadPulse = (frame * 9) % 240;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="blueprintSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e3a5f" />
          </linearGradient>

          <linearGradient id="selatRiauGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>
        </defs>

        {/* 1. Engineering Blueprint Atmosphere */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#blueprintSky)" />
        {/* Fine CAD Engineering Grid */}
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`cgx-${i}`} x1={i * 98} y1="400" x2={i * 98} y2="1700" stroke="#38bdf8" strokeWidth="1" opacity="0.14" />
        ))}
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={`cgy-${i}`} x1="0" y1={420 + i * 100} x2={VIDEO_WIDTH} y2={420 + i * 100} stroke="#38bdf8" strokeWidth="1" opacity="0.14" />
        ))}

        {/* 2. Selat Riau Waterline below Pylon Pier */}
        <SelatRiauOcean topY={1445} bottomY={1700} frame={frame} showCurrentArrows />

        {/* 3. GIANT HERO CLOSE-UP OF 118-METER CONCRETE "H" PYLON & STAY CABLE FAN */}
        {/* Fan-shaped Stay Cables with Animated Tension Pulses */}
        {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
          const py = 525 + idx * 42;
          const deckXLeft = 455 - idx * 65;
          const deckXRight = 625 + idx * 65;
          return (
            <g key={`hc-${idx}`}>
              {/* Left Fan Cable */}
              <line x1="455" y1={py} x2={Math.max(15, deckXLeft)} y2="1285" stroke="#e2e8f0" strokeWidth="4" />
              <line
                x1="455"
                y1={py}
                x2={Math.max(15, deckXLeft)}
                y2="1285"
                stroke="#facc15"
                strokeWidth="3.5"
                strokeDasharray="16 224"
                strokeDashoffset={loadPulse}
                opacity="0.9"
              />
              {/* Right Fan Cable */}
              <line x1="625" y1={py} x2={Math.min(1065, deckXRight)} y2="1285" stroke="#e2e8f0" strokeWidth="4" />
              <line
                x1="625"
                y1={py}
                x2={Math.min(1065, deckXRight)}
                y2="1285"
                stroke="#facc15"
                strokeWidth="3.5"
                strokeDasharray="16 224"
                strokeDashoffset={loadPulse}
                opacity="0.9"
              />
            </g>
          );
        })}

        {/* Hero 118-Meter Concrete H-Pylon */}
        <BarelangHPylon cx={540} waterY={1465} deckY={1285} topY={475} legSpread={84} pierWidth={42} />

        {/* Concrete Box-Girder Bridge Deck Passing Through the H-Portal */}
        <rect x="0" y="1285" width={VIDEO_WIDTH} height="34" fill="#cbd5e1" stroke="#1e293b" strokeWidth="4" />
        <rect x="0" y="1276" width={VIDEO_WIDTH} height="10" fill="#475569" />

        {/* 118-Meter Vertical Elevation Measurement Arrow (Left of Pylon) */}
        <g transform="translate(220, 0)">
          <line x1="0" y1="475" x2="0" y2="1445" stroke="#facc15" strokeWidth="3.5" strokeDasharray="10 8" />
          <polygon points="0,475 -9,495 9,495" fill="#facc15" />
          <polygon points="0,1445 -9,1425 9,1425" fill="#facc15" />
          <rect x="-125" y="770" width="250" height="62" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="796" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#94a3b8">
            TINGGI MENARA PILON "H"
          </text>
          <text x="0" y="820" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#facc15">
            118 METER
          </text>
        </g>

        {/* Engineering Force Callout (Right Upper Side, cleanly away from subtitle) */}
        <g transform="translate(855, 795)">
          <rect x="-165" y="-32" width="330" height="66" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
            KIPAS KABEL PANCANG BAJA
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#e2e8f0">
            Menyalurkan Beban Dek ke Pilon Beton
          </text>
        </g>

        {/* 4. Foreground Inspection Walkway Deck (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#0f172a" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#64748b" stroke="#1e293b" strokeWidth="3" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="STRUKTUR CABLE-STAYED MODERN"
          title="PILON BETON HURUF 'H' 118 METER"
          chips={[
            { label: "Bentuk Menara", value: "2 Pilon Beton Huruf 'H'", color: "#facc15" },
            { label: "Sistem Penopang", value: "Kipas Kabel Baja Pancang", color: "#38bdf8" },
            { label: "Bentang Total", value: "642 M • Utama 350 M", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Structural Bridge Engineers Inspecting the H-Pylon & Stay Cables */}
      <MarineEngineer x={160} footY={1708} scale={0.15} pose="point_forward" face="determined" accessory="hard_hat" />
      <MarineEngineer x={315} footY={1708} scale={0.15} pose="proud" face="confident" accessory="hard_hat" />
      <MarineEngineer x={475} footY={1708} scale={0.145} pose="lunge_action" face="determined" accessory="hard_hat" />
      <MarineEngineer x={640} footY={1708} scale={0.145} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <MarineEngineer x={795} footY={1708} scale={0.15} pose="proud" face="confident" accessory="hard_hat" flipX />
      <MarineEngineer x={935} footY={1708} scale={0.155} pose="point_forward" face="determined" accessory="hard_hat" flipX />
      {/* Midground inspector standing safely on bridge deck inside H-portal */}
      <MarineEngineer x={540} footY={1292} scale={0.125} pose="proud" face="confident" accessory="hard_hat" zIndex={30} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: FONDASI BAWAH LAUT COFFERDAM DI SELAT RIAU (1102..1574)
// ----------------------------------------------------------------------------
const Scene3FondasiCofferdam: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Dewatering pump ejecting seawater jet out of the dry cofferdam chamber
  const pumpJetCycle = (frame * 8) % 36;
  // Concrete bucket being lowered smoothly into the dry cofferdam by barge crane
  const bucketY = interpolate(Math.sin(frame * 0.06), [-1, 1], [860, 1020]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="marineSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e3a5f" />
          </linearGradient>

          <linearGradient id="deepSeaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="55%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>

          <linearGradient id="seabedGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="45%" stopColor="#292524" />
            <stop offset="100%" stopColor="#0c0a09" />
          </linearGradient>
        </defs>

        {/* 1. Sky & Ocean Surface (Y = 0..760) */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="760" fill="url(#marineSky)" />

        {/* Construction Marine Barge & Lattice Crane Floating on Left (X = 35..295, Y = 685) */}
        <g id="marineCraneBarge" transform="translate(35, 695)">
          {/* Steel Barge Hull Floating at Waterline */}
          <polygon points="0,35 255,35 240,78 15,78" fill="#ea580c" stroke="#431407" strokeWidth="4" />
          <rect x="0" y="25" width="255" height="14" fill="#334155" stroke="#0f172a" strokeWidth="2.5" />
          {/* Crane Cabin & Angled Boom reaching over Cofferdam */}
          <rect x="65" y="-32" width="75" height="58" rx="4" fill="#facc15" stroke="#713f12" strokeWidth="3.5" />
          <rect x="98" y="-22" width="32" height="22" fill="#bae6fd" stroke="#0f172a" strokeWidth="2" />
          <line x1="120" y1="-20" x2="435" y2="-165" stroke="#facc15" strokeWidth="12" strokeLinecap="round" />
        </g>

        {/* 2. UNDERWATER OCEAN DEPTH CUTAWAY (Y = 760..1385) */}
        <rect x="0" y="760" width={VIDEO_WIDTH} height="630" fill="url(#deepSeaGrad)" />
        {/* Strong Selat Riau Underwater Currents Hitting Cofferdam Exterior */}
        {[120, 215, 860, 960].map((cx, i) => (
          <g key={`uc-${i}`} transform={`translate(${cx}, ${920 + (i % 2) * 140})`} opacity="0.78">
            <line x1="-42" y1="0" x2="42" y2="0" stroke="#7dd3fc" strokeWidth="5" strokeLinecap="round" />
            <polygon points="42,-9 60,0 42,9" fill="#7dd3fc" />
          </g>
        ))}

        {/* 3. SEABED & BEDROCK STRATA (Y = 1385..1700) */}
        <rect x="0" y="1385" width={VIDEO_WIDTH} height="315" fill="url(#seabedGrad)" stroke="#1c1917" strokeWidth="4" />
        <path d="M 0 1510 Q 340 1480 680 1520 T 1080 1495" fill="none" stroke="#78716c" strokeWidth="3" strokeDasharray="12 8" opacity="0.55" />

        {/* 4. WATERTIGHT STEEL SHEET-PILE COFFERDAM CHAMBER (X = 310..770, Y = 700..1520) */}
        <g id="steelCofferdam">
          {/* Dry Pumped-Out Interior Chamber (Dark Dry Slate Workspace!) */}
          <rect x="330" y="715" width="420" height="670" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />

          {/* Deep Reinforced Concrete Bored Piles Driven into Seabed Bedrock (Tiang Bor) */}
          {[378, 458, 540, 622, 702].map((px, idx) => (
            <g key={`bp-${idx}`}>
              <rect x={px - 18} y="1360" width="36" height="310" fill="#94a3b8" stroke="#334155" strokeWidth="3.5" />
              <line x1={px} y1="1365" x2={px} y2="1665" stroke="#475569" strokeWidth="2" strokeDasharray="10 8" />
            </g>
          ))}

          {/* Massive Dry-Cast Reinforced Concrete Pile Cap (Fondasi Pilon) */}
          <rect x="342" y="1280" width="396" height="108" rx="6" fill="#cbd5e1" stroke="#1e293b" strokeWidth="4" />
          {/* Rising Concrete Pedestal Starters for H-Pylon */}
          <rect x="395" y="1195" width="75" height="86" fill="#e2e8f0" stroke="#334155" strokeWidth="3.5" />
          <rect x="610" y="1195" width="75" height="86" fill="#e2e8f0" stroke="#334155" strokeWidth="3.5" />

          {/* Interlocking Heavy Steel Sheet-Pile Cofferdam Walls (Left & Right) */}
          <rect x="305" y="690" width="30" height="835" fill="#d97706" stroke="#451a03" strokeWidth="4" />
          <rect x="745" y="690" width="30" height="835" fill="#d97706" stroke="#451a03" strokeWidth="4" />
          {/* Horizontal Steel Internal Bracing Struts */}
          <rect x="335" y="810" width="410" height="18" fill="#64748b" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="335" y="965" width="410" height="18" fill="#64748b" stroke="#0f172a" strokeWidth="2.5" />

          {/* High-Capacity Dewatering Pump Pipe Pumping Seawater Out Over Right Wall */}
          <path
            d="M 712 1275 L 712 665 L 820 665 L 820 715"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Animated Ejected Water Stream Returning to Selat Riau */}
          <path
            d="M 820 715 Q 845 745 845 795"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth="10"
            strokeDasharray="14 22"
            strokeDashoffset={-pumpJetCycle}
            strokeLinecap="round"
          />

          {/* Crane Hoist Cable & Concrete Pouring Bucket Visible Inside Dry Cofferdam */}
          <line x1="470" y1="530" x2="470" y2={bucketY} stroke="#e2e8f0" strokeWidth="4" />
          <g transform={`translate(440, ${bucketY})`}>
            <polygon points="0,0 60,0 48,46 12,46" fill="#cbd5e1" stroke="#0f172a" strokeWidth="3" />
            <rect x="12" y="46" width="36" height="10" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
          </g>
        </g>

        {/* Crisp Technical Callouts (Cleanly away from Y = 1090..1185 subtitle!) */}
        <g transform="translate(885, 555)">
          <rect x="-155" y="-30" width="310" height="62" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="-5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
            POMPA PENGERING AIR LAUT
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#e2e8f0">
            Ruang Pengecoran 100% Kering
          </text>
        </g>

        <g transform="translate(540, 1445)">
          <rect x="-220" y="-26" width="440" height="54" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            TIANG BOR BETON &amp; DINDING COFFERDAM BAJA
          </text>
        </g>

        {/* 5. Seabed Foundation Observation Base (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="18" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="REKAYASA GEOTEKNIK BAWAH LAUT"
          title="TEKNIK COFFERDAM DI ARUS SELAT RIAU"
          chips={[
            { label: "Dinding Penahan Air", value: "Cofferdam Baja Kedap Air", color: "#facc15" },
            { label: "Pengecoran Dasar", value: "Ruang Kering + Tiang Bor", color: "#38bdf8" },
            { label: "Tantangan Alam", value: "Arus Laut Kuat Selat Riau", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Marine Foundation Engineers Working Inside Dry Cofferdam & on Barge */}
      {/* Inside Dry Cofferdam Pile Cap (Flanking pedestals so center subtitle is 100% unobstructed) */}
      <MarineEngineer x={378} footY={1285} scale={0.125} pose="lunge_action" face="determined" accessory="hard_hat" zIndex={35} />
      <MarineEngineer x={695} footY={1285} scale={0.125} pose="point_forward" face="confident" accessory="hard_hat" flipX zIndex={35} />
      {/* On Marine Crane Barge Deck */}
      <MarineEngineer x={195} footY={728} scale={0.125} pose="point_forward" face="confident" accessory="hard_hat" zIndex={35} />
      {/* Base Engineering Team */}
      <MarineEngineer x={165} footY={1708} scale={0.15} pose="point_forward" face="determined" accessory="hard_hat" />
      <MarineEngineer x={320} footY={1708} scale={0.145} pose="proud" face="confident" accessory="hard_hat" />
      <MarineEngineer x={745} footY={1708} scale={0.145} pose="proud" face="confident" accessory="hard_hat" flipX />
      <MarineEngineer x={905} footY={1708} scale={0.15} pose="point_forward" face="determined" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: METODE KANTILEVER BERIMBANG & KAPAL KARGO 38 METER (1574..2062)
// ----------------------------------------------------------------------------
const Scene4KantileverKapalKargo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Symmetrical balanced cantilever deck segments growing outward from both H-pylons!
  const cantileverGrow = interpolate(frame, [20, 320], [0.42, 0.96], { extrapolateRight: "clamp" });
  const armLen = 215 * cantileverGrow;

  // International Cargo Container Ship sailing smoothly left -> right UNDER the open 38m channel!
  const cargoShipX = interpolate(frame, [10, 460], [-280, 1140], { extrapolateRight: "clamp" });

  const leftPylonX = 270;
  const rightPylonX = 810;
  const deckY = 985;
  const waterY = 1355;
  const topY = 545;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="cantileverSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="50%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#7dd3fc" />
          </linearGradient>

          <linearGradient id="selatRiauGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="55%" stopColor="#0c4a6e" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>
        </defs>

        {/* 1. Open Maritime Sky & Active Shipping Strait */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={waterY} fill="url(#cantileverSky)" />
        <SelatRiauOcean topY={waterY} bottomY={1700} frame={frame} showCurrentArrows />

        {/* 2. BALANCED CANTILEVER CONSTRUCTION ON BOTH H-PYLONS (NO SCAFFOLDING IN WATER!) */}
        {/* Active Diagonal Stay Cables Growing Symmetrically with Deck */}
        {[1, 2, 3, 4, 5].map((i) => {
          const frac = i / 5;
          if (frac > cantileverGrow + 0.08) return null;
          const anchorY = topY + 34 + i * 28;
          const reach = Math.min(armLen - 10, i * 40);
          return (
            <g key={`ccab-${i}`}>
              {/* Left Pylon Symmetrical Cables */}
              <line x1={leftPylonX - 18} y1={anchorY} x2={leftPylonX - 18 - reach} y2={deckY} stroke="#facc15" strokeWidth="2.8" />
              <line x1={leftPylonX + 18} y1={anchorY} x2={leftPylonX + 18 + reach} y2={deckY} stroke="#facc15" strokeWidth="2.8" />
              {/* Right Pylon Symmetrical Cables */}
              <line x1={rightPylonX - 18} y1={anchorY} x2={rightPylonX - 18 - reach} y2={deckY} stroke="#facc15" strokeWidth="2.8" />
              <line x1={rightPylonX + 18} y1={anchorY} x2={rightPylonX + 18 + reach} y2={deckY} stroke="#facc15" strokeWidth="2.8" />
            </g>
          );
        })}

        {/* Growing Balanced Cantilever Concrete Deck Wings (Left Pylon & Right Pylon) */}
        <rect
          x={leftPylonX - 24 - armLen}
          y={deckY}
          width={(24 + armLen) * 2}
          height="24"
          fill="#e2e8f0"
          stroke="#1e293b"
          strokeWidth="3"
        />
        <rect
          x={rightPylonX - 24 - armLen}
          y={deckY}
          width={(24 + armLen) * 2}
          height="24"
          fill="#e2e8f0"
          stroke="#1e293b"
          strokeWidth="3"
        />

        {/* Yellow Derrick / Form Traveler Cranes Mounted at Symmetrical Cantilever Tips */}
        {[
          leftPylonX - 24 - armLen,
          leftPylonX + 24 + armLen - 34,
          rightPylonX - 24 - armLen,
          rightPylonX + 24 + armLen - 34,
        ].map((tx, idx) => (
          <g key={`ft-${idx}`} transform={`translate(${tx}, ${deckY - 26})`}>
            <rect x="0" y="0" width="34" height="26" rx="3" fill="#facc15" stroke="#713f12" strokeWidth="2.5" />
            <line x1="17" y1="0" x2="17" y2="-22" stroke="#facc15" strokeWidth="4" />
          </g>
        ))}

        {/* Twin 118-Meter Concrete H-Pylons */}
        <BarelangHPylon cx={leftPylonX} waterY={waterY} deckY={deckY} topY={topY} legSpread={26} pierWidth={16} />
        <BarelangHPylon cx={rightPylonX} waterY={waterY} deckY={deckY} topY={topY} legSpread={26} pierWidth={16} />

        {/* Symmetrical Balance Force Arrows Above Both Pylons (Y = 485) */}
        <g transform="translate(540, 485)">
          <rect x="-250" y="-26" width="500" height="54" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="-2" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            ◀ KANTILEVER BERIMBANG SIMETRIS ▶
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#e2e8f0">
            Tanpa Tiang Perancah di Tengah Jalur Pelayaran Laut
          </text>
        </g>

        {/* 3. INTERNATIONAL CARGO SHIP SAILING FREELY THROUGH THE 38-METER CLEARANCE */}
        <CargoContainerShip x={cargoShipX} waterY={waterY + 26} scale={1.08} frame={frame} />

        {/* Vertical 38-Meter Clearance Arrow (Right of Center Channel @ X = 540, Label placed cleanly at Y = 1480 below water) */}
        <g transform="translate(540, 0)">
          <line x1="0" y1={deckY + 28} x2="0" y2={waterY - 6} stroke="#4ade80" strokeWidth="4" strokeDasharray="10 8" />
          <polygon points="0,1013 -9,1033 9,1033" fill="#4ade80" />
          <polygon points="0,1349 -9,1329 9,1329" fill="#4ade80" />
        </g>

        <g transform="translate(540, 1485)">
          <rect x="-245" y="-28" width="490" height="58" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="-3" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
            RUANG BEBAS VERTIKAL KAPAL: 38 METER
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#e2e8f0">
            Kapal Kargo Internasional Tetap Melintas Aman Saat Konstruksi
          </text>
        </g>

        {/* 4. Marine Construction Quay Foreground (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#0f172a" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="METODE KONSTRUKSI LAUT PRESISI"
          title="KANTILEVER BERIMBANG & RUANG 38 M"
          chips={[
            { label: "Metode Erection", value: "Kantilever Berimbang", color: "#facc15" },
            { label: "Clearance Kapal", value: "Tinggi Bebas 38 Meter", color: "#4ade80" },
            { label: "Lalu Lintas Laut", value: "Jalur Kargo Tetap Buka", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Bridge Construction Crew & Maritime Traffic Controllers */}
      <MarineEngineer x={145} footY={1708} scale={0.15} pose="point_forward" face="determined" accessory="hard_hat" />
      <MarineEngineer x={295} footY={1708} scale={0.15} pose="lunge_action" face="determined" accessory="hard_hat" />
      <MarineEngineer x={450} footY={1708} scale={0.145} pose="proud" face="confident" accessory="hard_hat" />
      <MarineEngineer x={630} footY={1708} scale={0.145} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <MarineEngineer x={785} footY={1708} scale={0.15} pose="proud" face="confident" accessory="hard_hat" flipX />
      <MarineEngineer x={935} footY={1708} scale={0.155} pose="lunge_action" face="determined" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: SENSOR KABEL REAL-TIME & ANTI-KOROSI AIR LAUT (2062..2488)
// ----------------------------------------------------------------------------
const Scene5SensorAntiKorosi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Sleek SUV Driving FORWARD Left -> Right across foreground bridge roadway!
  const suvX = interpolate(frame, [15, 340], [-340, 1280], { extrapolateRight: "clamp" });
  const wheelRot = (frame * 16) % 360; // Clockwise = forward to the right
  const sensorPulse = 0.55 + 0.45 * Math.sin(frame * 0.22);
  const deckY = 1045;
  const waterY = 1365;
  const topY = 595;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          {/* Radiant Golden Sunset Over Batam & Selat Riau */}
          <linearGradient id="batamSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="38%" stopColor="#9a3412" />
            <stop offset="75%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <linearGradient id="selatRiauGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="50%" stopColor="#0c4a6e" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>

          <linearGradient id="suvHeadlight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Golden Sunset Sky & Glowing Sun over Selat Riau */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={waterY} fill="url(#batamSunsetSky)" />
        <circle cx="540" cy="855" r="145" fill="#fef08a" opacity="0.34" />

        {/* Ocean Below */}
        <SelatRiauOcean topY={waterY} bottomY={1695} frame={frame} />

        {/* 2. COMPLETED BARELANG I WITH GLOWING CABLE SENSORS & ANTI-CORROSION SHIELD */}
        {[1, 2, 3, 4, 5, 6].map((idx) => {
          const anchorY = topY + 28 + idx * 24;
          const spanStep = idx * 36;
          return (
            <g key={`scab-${idx}`}>
              <line x1={295 - 18} y1={anchorY} x2={Math.max(12, 295 - 24 - spanStep)} y2={deckY} stroke="#38bdf8" strokeWidth="2.8" opacity="0.92" />
              <line x1={295 + 18} y1={anchorY} x2={295 + 24 + spanStep} y2={deckY} stroke="#38bdf8" strokeWidth="2.8" opacity="0.92" />
              <line x1={785 - 18} y1={anchorY} x2={785 - 24 - spanStep} y2={deckY} stroke="#38bdf8" strokeWidth="2.8" opacity="0.92" />
              <line x1={785 + 18} y1={anchorY} x2={Math.min(1068, 785 + 24 + spanStep)} y2={deckY} stroke="#38bdf8" strokeWidth="2.8" opacity="0.92" />
              {/* Glowing Cyan Structural Sensor Nodes Mounted on Stay Cables */}
              <circle cx={295 + 24 + spanStep * 0.55} cy={(anchorY + deckY) * 0.55} r={6 + sensorPulse * 3} fill="#06b6d4" opacity="0.85" />
              <circle cx={785 - 24 - spanStep * 0.55} cy={(anchorY + deckY) * 0.55} r={6 + sensorPulse * 3} fill="#06b6d4" opacity="0.85" />
            </g>
          );
        })}

        {/* Bridge Deck & Golden Streetlights */}
        <rect x="0" y={deckY} width={VIDEO_WIDTH} height="22" fill="#e2e8f0" stroke="#1e293b" strokeWidth="3" />
        {[120, 240, 420, 540, 660, 840, 960].map((lx, i) => (
          <g key={`sl-${i}`} transform={`translate(${lx}, ${deckY})`}>
            <line x1="0" y1="0" x2="0" y2="-28" stroke="#475569" strokeWidth="3" />
            <circle cx="0" cy="-30" r="5" fill="#fef08a" />
          </g>
        ))}

        {/* Twin H-Pylons with Protective Green Marine Anti-Corrosion Shimmer */}
        <BarelangHPylon cx={295} waterY={waterY} deckY={deckY} topY={topY} legSpread={26} pierWidth={16} showAntiCorrosionGlow />
        <BarelangHPylon cx={785} waterY={waterY} deckY={deckY} topY={topY} legSpread={26} pierWidth={16} showAntiCorrosionGlow />

        {/* Live Compact Telemetry Strip Above Bridge (Y = 478, ZERO PowerPoint box & ZERO subtitle overlap!) */}
        <g transform="translate(540, 478)">
          <rect x="-320" y="-36" width="640" height="72" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#06b6d4" strokeWidth="3" />
          <text x="-295" y="-8" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
            SENSOR TEGANGAN KABEL REAL-TIME
          </text>
          <text x="295" y="-8" textAnchor="end" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#4ade80">
            STATUS: 100% OPTIMAL
          </text>
          <path
            d={Array.from({ length: 38 }, (_, i) => {
              const px = -295 + i * 16;
              const py = 16 + Math.sin(frame * 0.32 + i * 0.55) * 9;
              return `${i === 0 ? "M" : "L"} ${px} ${py}`;
            }).join(" ")}
            fill="none"
            stroke="#06b6d4"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>

        {/* Anti-Corrosion Coating Callout Pill (Cleanly clear of flags & helmets @ Y = 1420) */}
        <g transform="translate(540, 1420)">
          <rect x="-265" y="-26" width="530" height="54" rx="12" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
            🛡️ LAPISAN EPOKSI ANTI-KOROSI AIR LAUT &amp; PROTEKSI PILON
          </text>
        </g>

        {/* 3. FOREGROUND ASPHALT BRIDGE ROADWAY & BLACK-WHITE CURB (Y = 1695..1920) */}
        <rect x="0" y="1695" width={VIDEO_WIDTH} height="225" fill="#1e293b" />
        {Array.from({ length: 18 }).map((_, i) => (
          <rect key={`rcb-${i}`} x={i * 60} y="1690" width="60" height="16" fill={i % 2 === 0 ? "#f8fafc" : "#0f172a"} stroke="#334155" strokeWidth="1.5" />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={`rl-${i}`} x={i * 175 + 20} y="1815" width="95" height="12" rx="4" fill="#facc15" opacity="0.85" />
        ))}

        {/* 4. SLEEK SUV DRIVING FORWARD LEFT -> RIGHT ACROSS BARELANG ROADWAY */}
        <g id="barelangSuv" transform={`translate(${suvX}, 1718)`}>
          <ellipse cx="150" cy="96" rx="148" ry="13" fill="rgba(0,0,0,0.48)" />
          {/* Forward Headlight Beam (Right = Front) */}
          <polygon points="292,50 455,22 455,90 292,68" fill="url(#suvHeadlight)" />
          {/* SUV Metallic White/Blue Body Facing Right */}
          <path
            d="M 16 74 L 22 36 L 68 12 L 208 12 L 254 38 L 296 46 L 300 76 L 16 76 Z"
            fill="#f8fafc"
            stroke="#334155"
            strokeWidth="3.5"
          />
          {/* Windows */}
          <polygon points="74,38 82,18 142,18 142,38" fill="#0f172a" opacity="0.8" />
          <polygon points="150,18 204,18 242,38 150,38" fill="#0f172a" opacity="0.8" />
          {/* Blue Accent Stripe */}
          <line x1="22" y1="56" x2="290" y2="56" stroke="#0284c7" strokeWidth="4" />
          {/* Front Headlight & Rear Taillight */}
          <rect x="286" y="48" width="14" height="12" rx="3" fill="#fef08a" />
          <rect x="16" y="48" width="10" height="12" rx="2" fill="#ef4444" />
          {/* Forward Clockwise Rotating Wheels */}
          <g transform={`translate(74, 76) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="24" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-15" y1="0" x2="15" y2="0" stroke="#94a3b8" strokeWidth="3" />
            <line x1="0" y1="-15" x2="0" y2="15" stroke="#94a3b8" strokeWidth="3" />
          </g>
          <g transform={`translate(236, 76) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="24" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-15" y1="0" x2="15" y2="0" stroke="#94a3b8" strokeWidth="3" />
            <line x1="0" y1="-15" x2="0" y2="15" stroke="#94a3b8" strokeWidth="3" />
          </g>
        </g>

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="PEMELIHARAAN & KEJAYAAN MARITIM"
          title="SENSOR KABEL & ANTI-KOROSI MODERN"
          chips={[
            { label: "Monitoring Struktur", value: "Sensor Tegangan Real-Time", color: "#38bdf8" },
            { label: "Proteksi Laut", value: "Lapisan Epoksi Anti-Korosi", color: "#4ade80" },
            { label: "Usia Pengabdian", value: "Hampir 3 Dekade Tangguh", color: "#facc15" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Maintenance Engineers & Inspection Team on Walkway */}
      <MarineEngineer x={145} footY={1690} scale={0.15} pose="point_forward" face="confident" accessory="hard_hat" />
      <MarineEngineer x={295} footY={1690} scale={0.15} pose="proud" face="confident" accessory="hard_hat" />
      <MarineEngineer x={450} footY={1690} scale={0.15} pose="proud" face="confident" accessory="headband" prop="flag" />
      <MarineEngineer x={640} footY={1690} scale={0.15} pose="proud" face="confident" accessory="headband" prop="flag" flipX />
      <MarineEngineer x={795} footY={1690} scale={0.15} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <MarineEngineer x={940} footY={1690} scale={0.15} pose="proud" face="confident" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (TimeForge Style / The Architales)
// ----------------------------------------------------------------------------
export const JembatanBarelangExplainer: React.FC = () => {
  return (
    <TimeForgeSceneShell
      narrationFile="audio/jembatan_barelang_narasi.mp3"
      subtitleWords={subtitlesData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="INDONESIA • TEKNIK MARITIM"
      badgeTitle="JEMBATAN BARELANG I"
      bgmVolume={0.15}
      sfxLayer={
        <>
          {/* Scene 1: Iconic reveal + distant traffic pass */}
          <SceneSfxCue from={25} sfx="stamp" volume={0.36} />
          <VehicleSfxCue from={120} kind="car_pass" durationInFrames={95} volume={0.32} />

          {/* Scene 2: Cable-stayed architectural highlight */}
          <SceneSfxCue from={SCENE_2_START + 25} sfx="stamp" volume={0.4} />

          {/* Scene 3: Active underwater cofferdam piling & construction */}
          <SceneSfxCue from={SCENE_3_START + 20} sfx="construction" durationInFrames={140} volume={0.48} />
          <SceneSfxCue from={SCENE_3_START + 230} sfx="construction" durationInFrames={120} volume={0.42} />

          {/* Scene 4: Balanced cantilever erection + cargo ship horn/pass */}
          <SceneSfxCue from={SCENE_4_START + 20} sfx="construction" durationInFrames={115} volume={0.42} />
          <VehicleSfxCue from={SCENE_4_START + 170} kind="car_pass" durationInFrames={110} volume={0.38} />

          {/* Scene 5: Modern highway SUV driving forward + telemetry chime */}
          <VehicleSfxCue from={SCENE_5_START + 30} kind="car_pass" durationInFrames={105} volume={0.42} />
          <SceneSfxCue from={SCENE_5_START + 240} sfx="stamp" volume={0.36} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped cleanly in <Sequence> for exact local frame sync */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1IkonBarelang />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2PilonHKabelPancang />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3FondasiCofferdam />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4KantileverKapalKargo />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5SensorAntiKorosi />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
