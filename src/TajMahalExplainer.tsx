import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Series,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BackgroundBgm,
  computeSeismicSimulation,
  CoverBadge,
  KineticSubtitle,
  KineticWord,
  SceneSfxCue,
  SeismicFaultWave,
  SpeedLines,
  Stickman,
  Watermark,
} from "./components/timeforge";
import kineticSubtitlesData from "../content/taj-mahal/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 2347; // 77.22s @ 30 FPS + 30f padding

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// REUSABLE FOREGROUND INFO CONTAINER (Y = 168..375, GUARANTEED UNOCCLUDED)
// ============================================================================
interface TopInfoCardProps {
  category: string;
  title: string;
  chips: Array<{ label: string; value: string; color?: string }>;
  accentColor?: string;
  popScale?: number;
}

const TopInfoCard: React.FC<TopInfoCardProps> = ({
  category,
  title,
  chips,
  accentColor = "#facc15",
  popScale = 1,
}) => (
  <g transform={`translate(55, 168) scale(${popScale})`}>
    <rect
      x="0"
      y="0"
      width="970"
      height="205"
      rx="24"
      fill="rgba(15, 23, 42, 0.96)"
      stroke={accentColor}
      strokeWidth="5"
    />
    <text
      x="28"
      y="48"
      fontFamily="Plus Jakarta Sans"
      fontSize="19"
      fontWeight="900"
      fill={accentColor}
      letterSpacing="2"
    >
      {category}
    </text>
    <text
      x="942"
      y="48"
      textAnchor="end"
      fontFamily="Plus Jakarta Sans"
      fontSize="22"
      fontWeight="900"
      fill="#ffffff"
    >
      {title}
    </text>
    <line
      x1="24"
      y1="68"
      x2="946"
      y2="68"
      stroke="rgba(255,255,255,0.16)"
      strokeWidth="2"
    />
    {chips.map((chip, idx) => {
      const cw = 296;
      const cx = 24 + idx * 313;
      return (
        <g key={`chip-${idx}`} transform={`translate(${cx}, 86)`}>
          <rect
            x="0"
            y="0"
            width={cw}
            height="94"
            rx="14"
            fill="rgba(30, 41, 59, 0.85)"
            stroke="rgba(148, 163, 184, 0.25)"
            strokeWidth="2"
          />
          <text
            x={cw / 2}
            y="34"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="15"
            fontWeight="800"
            fill="#94a3b8"
          >
            {chip.label}
          </text>
          <text
            x={cw / 2}
            y="68"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize={chip.value.length > 22 ? 15.5 : 18.5}
            fontWeight="900"
            fill={chip.color || "#ffffff"}
          >
            {chip.value}
          </text>
        </g>
      );
    })}
  </g>
);

// ============================================================================
// REALISTIC MUGHAL MARBLE-HAULING ELEPHANT (1.000 GAJAH PENGANGKUT MARMER)
// ============================================================================
const MarbleHaulingElephant: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
}> = ({ x, y, scale = 1, flipX = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
    {/* Ground Shadow */}
    <ellipse cx="45" cy="88" rx="115" ry="14" fill="rgba(0,0,0,0.3)" />

    {/* Wooden Sled with White Makrana Marble Block Towed Behind */}
    <g transform="translate(-145, 25)">
      <line x1="85" y1="30" x2="135" y2="12" stroke="#78350f" strokeWidth="5" />
      <rect x="0" y="38" width="90" height="16" rx="4" fill="#92400e" stroke="#0f172a" strokeWidth="3" />
      <rect x="10" y="-4" width="70" height="42" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="3.5" />
      <line x1="25" y1="6" x2="65" y2="28" stroke="#cbd5e1" strokeWidth="2.5" />
    </g>

    {/* Elephant Legs */}
    <rect x="-15" y="38" width="24" height="48" rx="6" fill="#475569" stroke="#0f172a" strokeWidth="3.5" />
    <rect x="25" y="38" width="24" height="48" rx="6" fill="#64748b" stroke="#0f172a" strokeWidth="3.5" />
    <rect x="52" y="38" width="24" height="48" rx="6" fill="#475569" stroke="#0f172a" strokeWidth="3.5" />
    <rect x="80" y="38" width="24" height="48" rx="6" fill="#64748b" stroke="#0f172a" strokeWidth="3.5" />

    {/* Elephant Body */}
    <ellipse cx="42" cy="18" rx="68" ry="44" fill="#64748b" stroke="#0f172a" strokeWidth="4" />
    {/* Royal Mughal Caparison Blanket */}
    <path
      d="M -2 0 Q 40 -26 84 0 L 78 32 Q 40 38 -2 32 Z"
      fill="#b91c1c"
      stroke="#facc15"
      strokeWidth="3.5"
    />

    {/* Elephant Head, Ear & Curved Trunk */}
    <circle cx="105" cy="2" r="28" fill="#64748b" stroke="#0f172a" strokeWidth="4" />
    <ellipse cx="88" cy="4" rx="16" ry="24" fill="#475569" stroke="#0f172a" strokeWidth="3.5" />
    {/* Raised Curved Trunk */}
    <path
      d="M 126 12 Q 152 16 148 44 Q 146 58 134 52"
      fill="none"
      stroke="#64748b"
      strokeWidth="15"
      strokeLinecap="round"
    />
    <path
      d="M 126 12 Q 152 16 148 44 Q 146 58 134 52"
      fill="none"
      stroke="#0f172a"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Ivory Tusk */}
    <path d="M 118 22 Q 134 32 140 20" fill="none" stroke="#fef9c3" strokeWidth="6" strokeLinecap="round" />
    {/* Eye */}
    <circle cx="114" cy="-4" r="3.5" fill="#0f172a" />
  </g>
);

// ============================================================================
// ARCHITECTURAL HERO: AUTHENTIC TAJ MAHAL MONUMENT (AGRA, INDIA)
// Includes Raised Chabutra Plinth, Central Grand Pishtaq Portal, Pietra Dura
// Panels, Onion Bulbous Dome + Lotus Kalash Finial, Chhatri Kiosks, and
// Four Octagonal Outer Minarets with Controllable Outward Tilt!
// ============================================================================
interface TajMahalStructureProps {
  mode?: "construction" | "foundation_xray" | "earthquake_sim" | "mud_cleaning" | "twilight_clean";
  yBase?: number; // Top of marble plinth platform (default: 1210 -> dome tip ~610, safe below Y=380 Info Card!)
  outwardTiltDeg?: number; // Realistic outward tilt angle of minarets (~2.2 deg, amplified slightly for visual clarity)
  mudProgress?: number; // 0 = yellowed pollution, 0.5 = multani mitti clay coated, 1 = washed bright sparkling white
  earthquakeFrame?: number;
  sparklePhase?: number;
}

const TajMahalStructure: React.FC<TajMahalStructureProps> = ({
  mode = "twilight_clean",
  yBase = 1210,
  outwardTiltDeg = 2.6,
  mudProgress = 1,
  earthquakeFrame = 0,
  sparklePhase = 0,
}) => {
  // Determine marble color depending on pollution vs mud mask vs spotless clean
  const isYellowed = mode === "mud_cleaning" && mudProgress < 0.35;
  const isClayCoated = mode === "mud_cleaning" && mudProgress >= 0.35 && mudProgress < 0.72;
  const isRinsedClean = mode === "mud_cleaning" && mudProgress >= 0.72;

  const marbleMain = isYellowed
    ? "#fef08a"
    : isClayCoated
    ? "#f1f5f9"
    : "#f8fafc";
  const marbleShade = isYellowed
    ? "#fde047"
    : isClayCoated
    ? "#d6d3d1"
    : "#e2e8f0";
  const marbleDeep = isYellowed
    ? "#eab308"
    : isClayCoated
    ? "#a8a29e"
    : "#cbd5e1";

  // Seismic ground shake + outward gravity collapse simulation (minarets fall AWAY from dome!)
  const seismic =
    mode === "earthquake_sim"
      ? computeSeismicSimulation(earthquakeFrame, 180, 395, outwardTiltDeg, 56)
      : {
          active: false,
          progress: 0,
          effectiveTiltDeg: outwardTiltDeg,
          quakeX: 0,
          quakeY: 0,
          dustExpand: 0,
        };
  const quakeX = seismic.quakeX;
  const quakeY = seismic.quakeY;
  const effectiveTilt = seismic.effectiveTiltDeg;

  // Reusable octagonal multi-tiered Mughal Minaret rendered around bottom base (x, y)
  const renderMinaret = (
    mx: number,
    my: number,
    heightScale: number,
    tiltDeg: number,
    opacity = 1,
    keyId = "min"
  ) => {
    const h = 360 * heightScale;
    const w = 44 * heightScale;
    return (
      <g
        key={keyId}
        transform={`translate(${mx}, ${my}) rotate(${tiltDeg})`}
        opacity={opacity}
      >
        {/* Octagonal Pedestal */}
        <rect
          x={-w * 0.75}
          y={-22}
          width={w * 1.5}
          height="22"
          fill={marbleShade}
          stroke="#0f172a"
          strokeWidth="3.5"
        />
        {/* Tapered Cylindrical Shaft */}
        <polygon
          points={`${-w / 2},-22 ${w / 2},-22 ${w * 0.34},${-h} ${-w * 0.34},${-h}`}
          fill={marbleMain}
          stroke="#0f172a"
          strokeWidth="4"
        />
        {/* 3 Projecting Ornate Balconies */}
        {[0.32, 0.62, 0.92].map((ratio, bIdx) => {
          const bw = w * (1.28 - ratio * 0.25);
          const by = -22 - h * ratio;
          return (
            <rect
              key={`${keyId}-bal-${bIdx}`}
              x={-bw / 2}
              y={by}
              width={bw}
              height="10"
              rx="3"
              fill={marbleDeep}
              stroke="#0f172a"
              strokeWidth="3"
            />
          );
        })}
        {/* Top Chhatri Pavilion */}
        <rect
          x={-w * 0.3}
          y={-h - 30}
          width={w * 0.6}
          height="30"
          fill={marbleShade}
          stroke="#0f172a"
          strokeWidth="3"
        />
        <path
          d={`M ${-w * 0.38} ${-h - 30} Q 0 ${-h - 68} ${w * 0.38} ${-h - 30} Z`}
          fill={marbleMain}
          stroke="#0f172a"
          strokeWidth="3.5"
        />
        {/* Gold Finial */}
        <line
          x1="0"
          y1={-h - 48}
          x2="0"
          y2={-h - 78}
          stroke="#f59e0b"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="0" cy={-h - 64} r="4.5" fill="#facc15" />
      </g>
    );
  };

  return (
    <g transform={`translate(${quakeX}, ${quakeY})`}>
      {/* ================================================================== */}
      {/* 1. REAR MINARETS (Slightly recessed & angled outward)              */}
      {/* ================================================================== */}
      {renderMinaret(225, yBase, 0.84, -effectiveTilt, 0.88, "rear-left")}
      {renderMinaret(855, yBase, 0.84, effectiveTilt, 0.88, "rear-right")}

      {/* ================================================================== */}
      {/* 2. CENTRAL MAUSOLEUM BODY (Chamfered Baghdadi Octagon)             */}
      {/* ================================================================== */}
      <g transform={`translate(540, ${yBase})`}>
        {/* Main Lower Drum + Flanking Roof Chhatris */}
        {[-125, 125].map((cx, idx) => (
          <g key={`chhatri-${idx}`} transform={`translate(${cx}, -270)`}>
            <rect x="-32" y="-42" width="64" height="42" fill={marbleShade} stroke="#0f172a" strokeWidth="3.5" />
            <line x1="-18" y1="-42" x2="-18" y2="0" stroke="#475569" strokeWidth="3" />
            <line x1="18" y1="-42" x2="18" y2="0" stroke="#475569" strokeWidth="3" />
            <path d="M -38 -42 Q 0 -92 38 -42 Z" fill={marbleMain} stroke="#0f172a" strokeWidth="4" />
            <line x1="0" y1="-67" x2="0" y2="-92" stroke="#f59e0b" strokeWidth="3.5" />
          </g>
        ))}

        {/* High Cylindrical Dome Drum */}
        <rect
          x="-95"
          y="-365"
          width="190"
          height="95"
          fill={marbleShade}
          stroke="#0f172a"
          strokeWidth="4.5"
        />
        {/* Decorative Inlay Band on Drum */}
        <line x1="-95" y1="-345" x2="95" y2="-345" stroke="#94a3b8" strokeWidth="3" strokeDasharray="8 6" />

        {/* ICONIC BULBOUS ONION DOME (GUMBAD) */}
        <path
          d="M -98 -365 C -145 -430, -110 -515, 0 -555 C 110 -515, 145 -430, 98 -365 Z"
          fill={marbleMain}
          stroke="#0f172a"
          strokeWidth="5.5"
        />
        {/* Subtle Dome Curvature Shading */}
        <path
          d="M 15 -548 C 102 -505, 125 -425, 86 -365"
          fill="none"
          stroke={marbleDeep}
          strokeWidth="8"
          opacity="0.55"
        />

        {/* Inverted Lotus Crown & Soaring Gold Kalash Finial */}
        <polygon points="-22,-550 22,-550 0,-572" fill="#facc15" stroke="#0f172a" strokeWidth="2.5" />
        <line x1="0" y1="-565" x2="0" y2="-630" stroke="#f59e0b" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="0" cy="-585" r="7" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
        <circle cx="0" cy="-606" r="5" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
        <path d="M -8 -622 A 10 10 0 1 0 8 -622" fill="none" stroke="#facc15" strokeWidth="3.5" />

        {/* Construction Scaffolding on Upper Dome in Scene 1 */}
        {mode === "construction" && (
          <g stroke="#78350f" strokeWidth="4" opacity="0.9">
            <line x1="-130" y1="-270" x2="-130" y2="-520" />
            <line x1="130" y1="-270" x2="130" y2="-520" />
            <line x1="-135" y1="-340" x2="135" y2="-340" />
            <line x1="-135" y1="-415" x2="135" y2="-415" />
            <line x1="-115" y1="-490" x2="115" y2="-490" />
            {/* Bamboo Pulley Arm */}
            <line x1="130" y1="-520" x2="215" y2="-450" strokeWidth="5" />
            <line x1="215" y1="-450" x2="215" y2="-335" stroke="#475569" strokeWidth="3" />
            <rect x="195" y="-335" width="40" height="28" fill="#f8fafc" stroke="#0f172a" strokeWidth="3" />
          </g>
        )}

        {/* Main Building Marble Body Block (Width: 500px -> -250..250, Height: 270px) */}
        <rect
          x="-250"
          y="-270"
          width="500"
          height="270"
          fill={marbleMain}
          stroke="#0f172a"
          strokeWidth="5"
        />
        {/* Chamfered Side Wings */}
        <rect x="-250" y="-270" width="42" height="270" fill={marbleShade} stroke="#0f172a" strokeWidth="4" />
        <rect x="208" y="-270" width="42" height="270" fill={marbleShade} stroke="#0f172a" strokeWidth="4" />

        {/* Double-Tiered Side Arched Alcoves (Left & Right) */}
        {[-165, 165].map((wx, wIdx) => (
          <g key={`wing-arch-${wIdx}`} transform={`translate(${wx}, 0)`}>
            {/* Upper Recessed Arch */}
            <path
              d="M -30 -150 L -30 -215 Q 0 -255 30 -215 L 30 -150 Z"
              fill="#334155"
              stroke="#0f172a"
              strokeWidth="4"
            />
            {/* Lower Recessed Arch */}
            <path
              d="M -30 -15 L -30 -85 Q 0 -125 30 -85 L 30 -15 Z"
              fill="#1e293b"
              stroke="#0f172a"
              strokeWidth="4"
            />
          </g>
        ))}

        {/* GRAND CENTRAL PISHTAQ PORTAL (High Iconic Raised Frame) */}
        <rect
          x="-110"
          y="-305"
          width="220"
          height="305"
          fill={marbleMain}
          stroke="#0f172a"
          strokeWidth="5"
        />
        {/* Pietra Dura Rectangular Calligraphic Frame */}
        <rect
          x="-94"
          y="-288"
          width="188"
          height="288"
          fill="none"
          stroke="#94a3b8"
          strokeWidth="4"
          strokeDasharray="10 6"
        />
        {/* Monumental Pointed Mughal Iwan Arch */}
        <path
          d="M -78 0 L -78 -175 Q 0 -275 78 -175 L 78 0 Z"
          fill="#1e293b"
          stroke="#0f172a"
          strokeWidth="5"
        />
        {/* Inner Vault Shadow & Entrance Archway */}
        <path
          d="M -42 0 L -42 -95 Q 0 -145 42 -95 L 42 0 Z"
          fill="#0f172a"
          stroke="#475569"
          strokeWidth="3"
        />

        {/* Conservation Bamboo Scaffolding + Multani Mitti Clay Mask Patches in Scene 4 */}
        {mode === "mud_cleaning" && !isRinsedClean && (
          <g>
            {isClayCoated && (
              <g fill="#b45309" opacity="0.82">
                <rect x="-240" y="-260" width="120" height="250" rx="14" />
                <rect x="120" y="-260" width="120" height="250" rx="14" />
                <path d="M -85 -360 C -115 -420, -75 -490, 0 -530 C 75 -490, 115 -420, 85 -360 Z" />
              </g>
            )}
            <g stroke="#78350f" strokeWidth="4" opacity="0.85">
              {[-230, -135, 135, 230].map((sx, idx) => (
                <line key={`scaf-v-${idx}`} x1={sx} y1="-265" x2={sx} y2="0" />
              ))}
              {[-70, -140, -210].map((sy, idx) => (
                <line key={`scaf-h-${idx}`} x1="-245" y1={sy} x2="245" y2={sy} />
              ))}
            </g>
          </g>
        )}

        {/* Sparkling Clean Effect when Rinsed in Scene 4 or Twilight in Scene 5 */}
        {(isRinsedClean || mode === "twilight_clean") && (
          <g>
            {[
              { x: -160, y: -230 },
              { x: 0, y: -475 },
              { x: 170, y: -210 },
              { x: -340, y: -320 },
              { x: 340, y: -320 },
            ].map((sp, idx) => {
              const s = 0.6 + Math.abs(Math.sin(sparklePhase + idx * 1.4)) * 0.7;
              return (
                <g key={`sp-${idx}`} transform={`translate(${sp.x}, ${sp.y}) scale(${s})`}>
                  <polygon points="0,-14 4,-4 14,0 4,4 0,14 -4,4 -14,0 -4,-4" fill="#fef08a" />
                </g>
              );
            })}
          </g>
        )}
      </g>

      {/* ================================================================== */}
      {/* 3. RAISED MARBLE CHABUTRA PLINTH & RED SANDSTONE BASE              */}
      {/* ================================================================== */}
      <g transform={`translate(65, ${yBase})`}>
        {/* White Marble Plinth Terrace */}
        <rect
          x="0"
          y="0"
          width="950"
          height="58"
          rx="4"
          fill={marbleMain}
          stroke="#0f172a"
          strokeWidth="5"
        />
        {/* Decorative Arched Panels Along Plinth Face */}
        {Array.from({ length: 14 }).map((_, i) => (
          <rect
            key={`pl-arch-${i}`}
            x={32 + i * 64}
            y="12"
            width="42"
            height="34"
            rx="10"
            fill={marbleShade}
            stroke="#64748b"
            strokeWidth="2.5"
          />
        ))}
        {/* Red Sandstone Base Foundation Border */}
        <rect
          x="-20"
          y="58"
          width="990"
          height="42"
          fill="#991b1b"
          stroke="#0f172a"
          strokeWidth="5"
        />
      </g>

      {/* ================================================================== */}
      {/* 4. FRONT CORNER MINARETS (Explicitly Tilted Outward!)              */}
      {/* ================================================================== */}
      {renderMinaret(110, yBase, 1.0, -effectiveTilt, 1, "front-left")}
      {renderMinaret(970, yBase, 1.0, effectiveTilt, 1, "front-right")}

      {/* Earthquake Mode Protractor & Collapse Safety Vectors */}
      {mode === "earthquake_sim" && (
        <g>
          {/* Left Outward Angle Indicator */}
          <g transform={`translate(110, ${yBase - 380})`}>
            <line x1="0" y1="0" x2="0" y2="380" stroke="#38bdf8" strokeWidth="3" strokeDasharray="8 6" />
            <rect x="-65" y="-58" width="165" height="44" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
            <text x="17" y="-30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#38bdf8">
              ↙ {effectiveTilt.toFixed(1)}° KELUAR
            </text>
          </g>
          {/* Right Outward Angle Indicator */}
          <g transform={`translate(970, ${yBase - 380})`}>
            <line x1="0" y1="0" x2="0" y2="380" stroke="#38bdf8" strokeWidth="3" strokeDasharray="8 6" />
            <rect x="-100" y="-58" width="165" height="44" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
            <text x="-17" y="-30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#38bdf8">
              ↘ {effectiveTilt.toFixed(1)}° KELUAR
            </text>
          </g>
          {/* Green Protected Zone Halo Around Central Dome */}
          <ellipse
            cx="540"
            cy={yBase - 320}
            rx="185"
            ry="290"
            fill="rgba(74, 222, 128, 0.12)"
            stroke="#4ade80"
            strokeWidth="4.5"
            strokeDasharray="12 8"
          />
          <rect x="405" y={yBase - 595} width="270" height="42" rx="10" fill="#14532d" stroke="#4ade80" strokeWidth="3" />
          <text x="540" y={yBase - 567} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#bbf7d0">
            ✓ KUBAH UTAMA 100% AMAN!
          </text>
        </g>
      )}
    </g>
  );
};

// ============================================================================
// SCENE 1 (0 - 576f | 576f): HOOK & KONSTRUKSI KOLOSAL 1632–1653
// Shah Jahan, Marmer Makrana, 20.000 Pekerja & 1.000 Gajah Pengangkut
// ============================================================================
const Scene1KonstruksiKolosal1632: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const elephantX = interpolate(frame, [0, 576], [920, 420]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.14} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="mughalGoldenSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="55%" stopColor="#7c2d12" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        {/* Warm Agra Construction Sky */}
        <rect x="0" y="0" width="1080" height="1360" fill="url(#mughalGoldenSky)" />
        <circle cx="840" cy="540" r="85" fill="#fef08a" opacity="0.45" />

        {/* Distant Sungai Yamuna Waters & Causeway Yard */}
        <rect x="0" y="1310" width="1080" height="150" fill="#0369a1" />
        <rect x="0" y="1435" width="1080" height="265" fill="#92400e" stroke="#451a03" strokeWidth="5" />
        {/* Compact Foreground Stone Plaza (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#78350f" stroke="#0f172a" strokeWidth="6" />

        {/* Taj Mahal Under Construction with Dome Scaffolding (yBase = 1210) */}
        <TajMahalStructure mode="construction" yBase={1210} outwardTiltDeg={2.4} />

        {/* 1.000 Elephants Hauling Makrana Marble Blocks on Midground Ramp (Y = 1490) */}
        <MarbleHaulingElephant x={elephantX} y={1485} scale={0.76} flipX />
        <MarbleHaulingElephant x={elephantX + 340} y={1495} scale={0.7} flipX />

        {/* Makrana Marble Supply Quarry Marker Pill */}
        <g transform={`translate(55, 430) scale(${cardPop})`}>
          <rect x="0" y="0" width="355" height="100" rx="16" fill="rgba(15, 23, 42, 0.9)" stroke="#facc15" strokeWidth="3.5" />
          <text x="177" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
            🐘 LOGISTIK RAKSASA 1632–1653
          </text>
          <text x="177" y="74" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#ffffff">
            Marmer Putih Makrana (±300 Km)
          </text>
        </g>

        {/* Top Info Container Rendered in Foreground Layer */}
        <TopInfoCard
          category="MAHAKARYA MUGHAL (1632–1653)"
          title="TAJ MAHAL • AGRA, INDIA"
          chips={[
            { label: "PEMRAKARSA", value: "KAISAR SHAH JAHAN", color: "#fde047" },
            { label: "MATERIAL", value: "MARMER MAKRANA", color: "#f8fafc" },
            { label: "TENAGA KERJA", value: "20.000 PEKERJA & 1.000 GAJAH", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Multi-Layered Crowd of Mughal Builders & Architects (10 Characters, Proportional Scale 0.085 - 0.16) */}
      {[
        { x: elephantX - 115, scale: 0.085, feetY: 1555, accessory: "turban" as const, flipX: true, pose: "point_forward" as const },
        { x: elephantX + 225, scale: 0.085, feetY: 1560, accessory: "headband" as const, flipX: true, pose: "lunge_action" as const },
        { x: 95, scale: 0.14, feetY: 1745, accessory: "turban" as const, flipX: false, pose: "lunge_action" as const },
        { x: 215, scale: 0.15, feetY: 1745, accessory: "headband" as const, flipX: false, pose: "point_forward" as const },
        { x: 345, scale: 0.15, feetY: 1745, accessory: "turban" as const, flipX: false, pose: "proud" as const },
        { x: 475, scale: 0.16, feetY: 1745, accessory: "turban" as const, flipX: false, pose: "point_forward" as const },
        { x: 605, scale: 0.15, feetY: 1745, accessory: "headband" as const, flipX: true, pose: "lunge_action" as const },
        { x: 735, scale: 0.16, feetY: 1745, accessory: "turban" as const, flipX: true, pose: "proud" as const },
        { x: 865, scale: 0.14, feetY: 1745, accessory: "headband" as const, flipX: true, pose: "point_forward" as const },
        { x: 975, scale: 0.14, feetY: 1745, accessory: "turban" as const, flipX: true, pose: "lunge_action" as const },
      ].map((p, idx) => (
        <div
          key={`s1-w-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: p.feetY - 1460 * p.scale,
          }}
        >
          <Stickman
            scale={p.scale}
            flipX={p.flipX}
            pose={p.pose}
            accessory={p.accessory}
            face="determined"
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (576 - 1031f | 455f): REKAYASA BAWAH TANAH — SUMUR BATA & KAYU YAMUNA
// X-Ray geological cutaway showing brick-wood well shafts nourished by river water!
// ============================================================================
const Scene2FondasiSumurYamuna: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const arrowPulse = 0.65 + Math.sin(frame * 0.2) * 0.35;

  return (
    <AbsoluteFill style={{ backgroundColor: "#082f49", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Sky Over Yamuna Riverbank */}
        <rect x="0" y="0" width="1080" height="1220" fill="#0f172a" />

        {/* Taj Mahal Perched Higher on Marble Plinth (yBase = 1140) so Deep Subsoil Fits Cleanly! */}
        <TajMahalStructure mode="foundation_xray" yBase={1140} outwardTiltDeg={2.4} />

        {/* SUNGAI YAMUNA FLOWING ON RIGHT BANK */}
        <path
          d="M 760 1240 L 1080 1240 L 1080 1520 Q 860 1540 760 1430 Z"
          fill="#0284c7"
          stroke="#38bdf8"
          strokeWidth="4"
        />
        <text x="935" y="1355" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#bae6fd">
          SUNGAI YAMUNA
        </text>

        {/* SUBSURFACE GEOLOGICAL CUTAWAY (Y: 1240..1700) */}
        {/* Layer 1: Soft Sandy Alluvial River Mud */}
        <rect x="0" y="1240" width="760" height="230" fill="#78350f" stroke="#451a03" strokeWidth="4" />
        {/* Layer 2: Moist Subsoil Stratum Reached by Water Table */}
        <rect x="0" y="1470" width="1080" height="230" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />

        {/* DEEP BRICK MASONRY & SAL WOOD WELL FOUNDATIONS ("SUMUR BATA & KAYU") */}
        {[155, 295, 435, 575, 705].map((wx, idx) => (
          <g key={`well-${idx}`} transform={`translate(${wx}, 1240)`}>
            {/* Brick Masonry Shaft */}
            <rect x="-32" y="0" width="64" height="405" fill="#991b1b" stroke="#0f172a" strokeWidth="4" />
            {/* Rubble & Lime Mortar Fill Texture */}
            <rect x="-18" y="12" width="36" height="380" fill="#475569" strokeDasharray="8 6" stroke="#cbd5e1" strokeWidth="2.5" />
            {/* Submerged Sal Wood Curb Box / Timber Rings at Base */}
            <rect x="-40" y="340" width="80" height="45" rx="6" fill="#ca8a04" stroke="#facc15" strokeWidth="3.5" />
            {/* Upward Support Vector */}
            <line
              x1="0"
              y1="430"
              x2="0"
              y2="395"
              stroke="#4ade80"
              strokeWidth="5"
              strokeLinecap="round"
              opacity={arrowPulse}
            />
          </g>
        ))}

        {/* River Water Seepage Moisture Arrows Nourishing Underground Sal Wood! */}
        {[1510, 1560, 1605].map((wy, idx) => (
          <line
            key={`seep-${idx}`}
            x1="880"
            y1={wy}
            x2="240"
            y2={wy}
            stroke="#38bdf8"
            strokeWidth="3.5"
            strokeDasharray="16 12"
            opacity={arrowPulse}
          />
        ))}

        {/* Annotation Labels on X-Ray Cutaway (Positioned safely above Foreground Engineers' heads) */}
        <g transform="translate(80, 1405)">
          <rect x="0" y="0" width="650" height="48" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="3" />
          <text x="325" y="31" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#7dd3fc">
            💧 AIR YAMUNA JAGA KAYU SAL TETAP LEMBAP &amp; MEMBATU KUAT!
          </text>
        </g>

        {/* Compact Foreground Ground (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#0f172a" stroke="#334155" strokeWidth="5" />

        {/* Top Info Container Rendered in Foreground Layer */}
        <TopInfoCard
          category="REKAYASA BAWAH TANAH"
          title="FONDASI SUMUR BATA & KAYU"
          accentColor="#38bdf8"
          chips={[
            { label: "LOKASI TEPIAN", value: "TANAH LEMBEK YAMUNA", color: "#fb923c" },
            { label: "SOLUSI TEKNIK", value: "SUMUR BATA + KAYU SAL", color: "#38bdf8" },
            { label: "KEUNGGULAN", value: "KOKOH TAK PERNAH AMBLAS", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Engineers Inspecting the X-Ray Foundation Cutaway */}
      {[125, 275, 795, 940].map((px, idx) => (
        <div
          key={`s2-p-${idx}`}
          style={{
            position: "absolute",
            left: px - 500 * 0.15,
            top: 1745 - 1460 * 0.15,
          }}
        >
          <Stickman
            scale={0.15}
            flipX={px > 540}
            pose={idx % 2 === 0 ? "point_forward" : "proud"}
            accessory={idx === 1 ? "turban" : "hard_hat"}
            face="confident"
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (1031 - 1460f | 429f): EMPAT MENARA MIRING KELUAR ANTI-GEMPA
// Seismic simulation showing minarets leaning outward to protect the central dome!
// ============================================================================
const Scene3MenaraMiringAntiGempa: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const isQuaking = frame > 180;
  const quakeDust = isQuaking
    ? interpolate(frame, [285, 395], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617", overflow: "hidden" }}>
      <SpeedLines intensity={isQuaking ? 0.25 : 0.12} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <pattern id="seismicGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(56, 189, 248, 0.14)" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Technical Blueprint Simulation Background */}
        <rect x="0" y="0" width="1080" height="1700" fill={isQuaking ? "#1e1b4b" : "#0f172a"} />
        <rect x="0" y="0" width="1080" height="1700" fill="url(#seismicGrid)" />

        {/* Earthquake Ground Fault Ripples + Fallen Marble Dust Burst Under Minarets */}
        <SeismicFaultWave
          y={1350}
          frame={frame}
          active={isQuaking}
          dustExpand={quakeDust}
          dustPositionsX={[55, 1025]}
        />

        {/* Taj Mahal with Highlighted Outward Tilt & Earthquake Safety Shield */}
        <TajMahalStructure
          mode="earthquake_sim"
          yBase={1210}
          outwardTiltDeg={3.5}
          earthquakeFrame={frame}
        />

        {/* Seismic Alert Status Pill During Quake Simulation */}
        <g transform={`translate(260, 425) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="560"
            height="62"
            rx="14"
            fill={isQuaking ? "#991b1b" : "#0f172a"}
            stroke={isQuaking ? "#fef08a" : "#38bdf8"}
            strokeWidth="3.5"
          />
          <text x="280" y="39" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#ffffff">
            {isQuaking ? "⚠️ SIMULASI GEMPA: MENARA JATUH KELUAR!" : "📐 ANALISIS KEMIRINGAN 4 MENARA LUAR"}
          </text>
        </g>

        {/* Compact Foreground Ground Floor (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        {/* Top Info Container Rendered in Foreground Layer */}
        <TopInfoCard
          category="DESAIN PENCEGAHAN BENCANA"
          title="4 MENARA MIRING KELUAR (±2°)"
          accentColor="#ef4444"
          chips={[
            { label: "KEMIRINGAN", value: "MIRING KELUAR ±2°", color: "#38bdf8" },
            { label: "SAAT GEMPA", value: "ROBOH MENJAUH KELUAR", color: "#f87171" },
            { label: "DAMPAK", value: "KUBAH UTAMA SELAMAT", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Engineers Analyzing Structural Stability Behind Model Table */}
      {[
        { x: 185, scale: 0.16, accessory: "turban" as const, flipX: false, pose: "point_forward" as const },
        { x: 435, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 645, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 895, scale: 0.16, accessory: "turban" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s3-p-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman
            scale={p.scale}
            flipX={p.flipX}
            pose={p.pose}
            accessory={p.accessory}
            face={isQuaking ? "shocked" : "confident"}
          />
        </div>
      ))}

      {/* Foreground Engineering Blueprint Table (Natural Occlusion) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform="translate(310, 1625)">
          <rect x="24" y="26" width="412" height="90" fill="#92400e" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="44" y="42" width="372" height="58" rx="4" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="18" y="26" width="24" height="145" fill="#451a03" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="418" y="26" width="24" height="145" fill="#451a03" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="0" y="0" width="460" height="28" rx="6" fill="#b45309" stroke="#0f172a" strokeWidth="5" />
          <rect x="145" y="-12" width="170" height="12" fill="#0284c7" stroke="#38bdf8" strokeWidth="2.5" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1460 - 1927f | 467f): PERAWATAN LUMPUR MULTANI MITTI MODERN
// Yellow smog marble -> Mud Plaster Application -> Clean Sparkling White Rinse!
// ============================================================================
const Scene4PerawatanMultaniMitti: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const mudProgress = interpolate(frame, [0, 467], [0, 1], { extrapolateRight: "clamp" });

  const stageLabel =
    mudProgress < 0.35
      ? "1. TERPAPAR POLUSI UDARA (MENGUNING KUSAM)"
      : mudProgress < 0.72
      ? "2. TERAPI MASKER LUMPUR MULTANI MITTI"
      : "3. DIBILAS BERSIH → MARMER KEMBALI BERKILAU!";
  const stageColor =
    mudProgress < 0.35 ? "#facc15" : mudProgress < 0.72 ? "#d97706" : "#4ade80";

  return (
    <AbsoluteFill style={{ backgroundColor: "#334155", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Sky Transitions from Polluted Haze to Crisp Blue Sky */}
        <rect
          x="0"
          y="0"
          width="1080"
          height="1360"
          fill={mudProgress < 0.35 ? "#78350f" : mudProgress < 0.72 ? "#334155" : "#0369a1"}
        />

        {/* Polluting Smog Clouds Visible in Early Phase */}
        {mudProgress < 0.45 && (
          <g fill="#475569" opacity={0.65 - mudProgress}>
            <ellipse cx={250 + frame * 0.6} cy="490" rx="145" ry="48" />
            <ellipse cx={780 - frame * 0.5} cy="520" rx="165" ry="52" />
          </g>
        )}

        {/* Mughal Foreground Garden & Pool Strip (Y: 1310..1700) */}
        <rect x="0" y="1310" width="1080" height="390" fill="#14532d" />
        <rect x="440" y="1310" width="200" height="390" fill="#0284c7" stroke="#f8fafc" strokeWidth="5" />

        {/* Taj Mahal Going Through Yellow -> Multani Mitti Mud -> Clean White Rinse */}
        <TajMahalStructure
          mode="mud_cleaning"
          yBase={1210}
          outwardTiltDeg={2.4}
          mudProgress={mudProgress}
          sparklePhase={frame * 0.2}
        />

        {/* Water Rinse Spray Streaks in Final Phase */}
        {mudProgress >= 0.72 && (
          <g stroke="#bae6fd" strokeWidth="3.5" opacity="0.75">
            {[290, 390, 490, 590, 690, 790].map((rx, idx) => (
              <line
                key={`rinse-${idx}`}
                x1={rx}
                y1={840 + ((frame * 15 + idx * 45) % 240)}
                x2={rx}
                y2={890 + ((frame * 15 + idx * 45) % 240)}
              />
            ))}
          </g>
        )}

        {/* Stage Status Indicator Pill Above Monument */}
        <g transform={`translate(185, 425) scale(${cardPop})`}>
          <rect x="0" y="0" width="710" height="62" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke={stageColor} strokeWidth="3.5" />
          <text x="355" y="39" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill={stageColor}>
            {stageLabel}
          </text>
        </g>

        {/* Compact Foreground Stone Walkway (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#475569" stroke="#0f172a" strokeWidth="6" />

        {/* Clay Mud Bucket ("MULTANI MITTI") in Foreground Corner */}
        <g transform="translate(865, 1650)">
          <rect x="0" y="0" width="90" height="54" rx="8" fill="#b45309" stroke="#0f172a" strokeWidth="4" />
          <text x="45" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fef3c7">
            MUD CLAY
          </text>
        </g>

        {/* Top Info Container Rendered in Foreground Layer */}
        <TopInfoCard
          category="KONSERVASI WARISAN MODERN"
          title="PEMBERSIHAN LUMPUR MULTANI MITTI"
          accentColor="#22c55e"
          chips={[
            { label: "MASALAH AGRA", value: "ASAP & HUJAN ASAM", color: "#facc15" },
            { label: "TERAPI ALAMI", value: "MASKER MULTANI MITTI", color: "#fb923c" },
            { label: "HASIL", value: "MARMER PUTIH BERKILAU", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Modern Conservation Team Working on Walkway & Scaffolding */}
      {[
        { x: 365, scale: 0.075, feetY: 1210, flipX: false },
        { x: 540, scale: 0.075, feetY: 1210, flipX: false },
        { x: 715, scale: 0.075, feetY: 1210, flipX: true },
        { x: 145, scale: 0.15, feetY: 1745, flipX: false },
        { x: 295, scale: 0.15, feetY: 1745, flipX: false },
        { x: 445, scale: 0.15, feetY: 1745, flipX: false },
        { x: 645, scale: 0.15, feetY: 1745, flipX: true },
        { x: 785, scale: 0.15, feetY: 1745, flipX: true },
      ].map((p, idx) => (
        <div
          key={`s4-c-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: p.feetY - 1460 * p.scale,
          }}
        >
          <Stickman
            scale={p.scale}
            flipX={p.flipX}
            pose={idx % 2 === 0 ? "point_forward" : "proud"}
            accessory="hard_hat"
            face="confident"
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1927 - 2347f | 420f): WARISAN ABADI & CTA ARCHITALES (SENJA MEGAH)
// ============================================================================
const Scene5WarisanAbadiDanCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="agraTwilightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="55%" stopColor="#831843" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        {/* Majestic Agra Twilight Sunset Sky */}
        <rect x="0" y="0" width="1080" height="1360" fill="url(#agraTwilightSky)" />
        <circle cx="840" cy="640" r="95" fill="#fef08a" opacity="0.55" />

        {/* Mughal Charbagh Garden & Reflecting Pool */}
        <rect x="0" y="1310" width="1080" height="390" fill="#14532d" />
        {/* Symmetrical Cypress Trees Lining the Reflecting Pool */}
        {[345, 735].map((tx, idx) => (
          <g key={`cyp-${idx}`} transform={`translate(${tx}, 1365)`}>
            <ellipse cx="0" cy="0" rx="22" ry="62" fill="#064e3b" stroke="#0f172a" strokeWidth="3.5" />
            <rect x="-5" y="58" width="10" height="26" fill="#451a03" />
          </g>
        ))}

        {/* Reflecting Pool with Inverted Sparkling Taj Dome Reflection */}
        <rect x="425" y="1310" width="230" height="390" fill="#0369a1" stroke="#f8fafc" strokeWidth="6" />
        <path
          d="M 485 1335 C 460 1425, 480 1510, 540 1545 C 600 1510, 620 1425, 595 1335 Z"
          fill="#fef9c3"
          opacity="0.38"
        />

        {/* Spotless Sparkling Taj Mahal Standing in Golden Hour */}
        <TajMahalStructure
          mode="twilight_clean"
          yBase={1210}
          outwardTiltDeg={2.4}
          sparklePhase={frame * 0.14}
        />

        {/* Compact Foreground Sandstone Terrace Plaza (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#7c2d12" stroke="#0f172a" strokeWidth="6" />
        <rect x="0" y="1678" width="1080" height="24" fill="#e2e8f0" stroke="#0f172a" strokeWidth="4" />

        {/* Top Closing Summary & Architales CTA Container (Rendered on Top Z-Index) */}
        <g transform={`translate(50, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="980"
            height="225"
            rx="24"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#facc15"
            strokeWidth="5"
          />
          <text x="490" y="50" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="23" fontWeight="900" fill="#fef08a">
            🏛️ WARISAN DUNIA UNESCO • KEAJAIBAN REKAYASA ABADI
          </text>
          <text x="490" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="800" fill="#ffffff">
            1632 Shah Jahan → Sumur Bata-Kayu Yamuna → 4 Menara Anti-Gempa
          </text>
          <text x="490" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="800" fill="#4ade80">
            → Terapi Lumpur Multani Mitti Menjaga Kemurnian Marmer Makrana
          </text>
          <text x="490" y="194" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8">
            💬 Bangunan Bersejarah Dunia Mana Lagi yang Wajib Dibedah Architales?
          </text>
        </g>
      </svg>

      {/* Crowd of Visitors & Historians Admiring the Sunset View */}
      {[
        { x: 110, scale: 0.15, accessory: "turban" as const, flipX: false, pose: "proud" as const },
        { x: 245, scale: 0.16, accessory: "none" as const, flipX: false, pose: "point_forward" as const },
        { x: 390, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 540, scale: 0.16, accessory: "turban" as const, flipX: true, pose: "proud" as const },
        { x: 695, scale: 0.15, accessory: "none" as const, flipX: true, pose: "point_forward" as const },
        { x: 835, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
        { x: 960, scale: 0.14, accessory: "headband" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s5-v-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman
            scale={p.scale}
            flipX={p.flipX}
            pose={p.pose}
            accessory={p.accessory}
            face="confident"
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: TAJ MAHAL (AGRA, INDIA) EXPLAINER (TIMEFORGE STYLE)
// ============================================================================
export const TajMahalExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16" }}>
      <Audio src={staticFile("audio/taj_mahal_narasi.mp3")} />
      <BackgroundBgm preset="timeforge_epik" durationInFrames={DURATION_IN_FRAMES} volume={0.14} />
      <SceneSfxCue from={80} durationInFrames={66} sfx="construction" volume={0.34} />
      <SceneSfxCue from={1211} durationInFrames={105} sfx="earthquake" volume={0.55} />

      <CoverBadge
        label="KEAJAIBAN ARSITEKTUR DUNIA"
        title="RAHASIA ANTI-GEMPA TAJ MAHAL"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark />

      <Series>
        <Series.Sequence durationInFrames={576}>
          <Scene1KonstruksiKolosal1632 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={455}>
          <Scene2FondasiSumurYamuna />
        </Series.Sequence>
        <Series.Sequence durationInFrames={429}>
          <Scene3MenaraMiringAntiGempa />
        </Series.Sequence>
        <Series.Sequence durationInFrames={467}>
          <Scene4PerawatanMultaniMitti />
        </Series.Sequence>
        <Series.Sequence durationInFrames={420}>
          <Scene5WarisanAbadiDanCTA />
        </Series.Sequence>
      </Series>

      <KineticSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
