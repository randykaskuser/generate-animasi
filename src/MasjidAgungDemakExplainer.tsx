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
import subtitlesData from "../content/masjid-agung-demak/subtitles.json";

export const VIDEO_FPS = subtitlesData.fps; // 30
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.durationFrames; // 2477 frames (82.08s)

// Exact narration pause midpoints locked from content/masjid-agung-demak/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 567; // 0..567: Sejarah Abad ke-15 (~1479 M) — Raden Patah & Wali Songo
const SCENE_2_START = 567;
const SCENE_2_DUR = 491; // 567..1058: Atap Limas Bersusun Tiga (Tajug) & 4 Pilar Saka Guru
const SCENE_3_START = 1058;
const SCENE_3_DUR = 535; // 1058..1593: Keajaiban Saka Tatal Karya Sunan Kalijaga
const SCENE_4_START = 1593;
const SCENE_4_DUR = 465; // 1593..2058: Sambungan Pasak Kayu Tanpa Paku & Simulasi Gempa Jawa
const SCENE_5_START = 2058;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 2058..2477: Pemugaran Cagar Budaya & Warisan 5+ Abad

// ----------------------------------------------------------------------------
// PROPORTIONAL HISTORICAL / HERITAGE FIGURE (Stickman scale 0.13..0.155)
// ----------------------------------------------------------------------------
interface DemakFigureProps {
  x: number;
  footY?: number;
  scale?: number;
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  accessory?: "turban" | "hard_hat" | "headband" | "none";
  flipX?: boolean;
  zIndex?: number;
}

const DemakFigure: React.FC<DemakFigureProps> = ({
  x,
  footY = 1710,
  scale = 0.15,
  pose = "proud",
  face = "confident",
  accessory = "turban",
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
// AUTHENTIC REAL-LIFE MASJID AGUNG DEMAK FACADE
// Iconic 3-Tiered Wooden Shingle Tajug Roof, Mustaka Crown & Serambi Majapahit
// ----------------------------------------------------------------------------
const MasjidDemakFacade: React.FC<{
  baseY?: number;
  showSparkles?: boolean;
  sparkleOpacity?: number;
}> = ({ baseY = 1385, showSparkles = false, sparkleOpacity = 0.8 }) => (
  <g id="masjidAgungDemakArchitecture">
    {/* 1. RAISED STONE & BRICK SANCTUARY BASE PLATFORM */}
    <rect x="95" y={baseY - 38} width="890" height="38" rx="3" fill="#78716c" stroke="#292524" strokeWidth="3.5" />
    <rect x="115" y={baseY - 56} width="850" height="20" fill="#a8a29e" stroke="#44403c" strokeWidth="2.5" />

    {/* 2. MAIN PRAYER HALL CREAM WALLS & SERAMBI (PENDAPA) MAJAPAHIT */}
    <rect x="145" y={baseY - 225} width="790" height="170" fill="#fef3c7" stroke="#78350f" strokeWidth="3.5" />

    {/* Iconic Lawang Bledeg (Carved Teak Lightning Door at Center) */}
    <g transform={`translate(540, ${baseY - 195})`}>
      <rect x="-48" y="0" width="96" height="140" rx="4" fill="#5c2d0c" stroke="#291305" strokeWidth="4" />
      <line x1="0" y1="0" x2="0" y2="140" stroke="#291305" strokeWidth="3.5" />
      {/* Carved Golden Lightning Relief Motifs */}
      <path d="M -28 24 L -12 52 L -26 60 L -10 105" fill="none" stroke="#f59e0b" strokeWidth="3" />
      <path d="M 28 24 L 12 52 L 26 60 L 10 105" fill="none" stroke="#f59e0b" strokeWidth="3" />
    </g>

    {/* 8 Iconic Carved Wooden Pillars of Serambi Majapahit (Saka Majapahit) */}
    {[165, 255, 345, 435, 645, 735, 825, 915].map((px, i) => (
      <g key={`sm-${i}`}>
        {/* Carved Volcanic Stone Umpak Pedestal */}
        <polygon
          points={`${px - 14},${baseY - 56} ${px + 14},${baseY - 56} ${px + 9},${baseY - 76} ${px - 9},${baseY - 76}`}
          fill="#57534e"
          stroke="#1c1917"
          strokeWidth="2.2"
        />
        {/* Carved Dark Teakwood Pillar */}
        <rect x={px - 7} y={baseY - 225} width="14" height="150" fill="#78350f" stroke="#291305" strokeWidth="2.5" />
        {/* Golden Capital Band */}
        <rect x={px - 11} y={baseY - 218} width="22" height="12" rx="2" fill="#d97706" stroke="#451a03" strokeWidth="1.5" />
      </g>
    ))}

    {/* Front Lower Serambi Eave Roof (Atap Serambi Majapahit) */}
    <polygon
      points={`85,${baseY - 215} 995,${baseY - 215} 935,${baseY - 285} 145,${baseY - 285}`}
      fill="#7c2d12"
      stroke="#291305"
      strokeWidth="3.5"
    />

    {/* 3. ICONIC 3-TIERED PYRAMIDAL WOODEN SHINGLE ROOF (ATAP TAJUG BERSUSUN TIGA) */}
    {/* TIER 1 (Lower Massive Tajug Roof — IMAN) */}
    <polygon
      points={`120,${baseY - 282} 960,${baseY - 282} 815,${baseY - 425} 265,${baseY - 425}`}
      fill="#5c2d0c"
      stroke="#1c1917"
      strokeWidth="4"
    />
    {/* Wooden Sirap Shingle Rib Lines */}
    {Array.from({ length: 13 }).map((_, ri) => (
      <line
        key={`t1-${ri}`}
        x1={155 + ri * 64}
        y1={baseY - 282}
        x2={285 + ri * 42.5}
        y2={baseY - 425}
        stroke="#291305"
        strokeWidth="2"
        opacity="0.65"
      />
    ))}

    {/* Clerestory Timber Ventilation Band between Tier 1 & Tier 2 */}
    <rect x="275" y={baseY - 448} width="530" height="24" fill="#451a03" stroke="#1c1917" strokeWidth="2.5" />
    {[315, 395, 475, 555, 635, 715, 765].map((vx, i) => (
      <rect key={`v1-${i}`} x={vx} y={baseY - 442} width="22" height="12" fill="#facc15" opacity="0.55" />
    ))}

    {/* TIER 2 (Middle Pyramidal Tajug Roof — ISLAM) */}
    <polygon
      points={`220,${baseY - 446} 860,${baseY - 446} 725,${baseY - 585} 355,${baseY - 585}`}
      fill="#78350f"
      stroke="#1c1917"
      strokeWidth="4"
    />
    {Array.from({ length: 10 }).map((_, ri) => (
      <line
        key={`t2-${ri}`}
        x1={255 + ri * 63}
        y1={baseY - 446}
        x2={370 + ri * 37.5}
        y2={baseY - 585}
        stroke="#291305"
        strokeWidth="2"
        opacity="0.65"
      />
    ))}

    {/* Clerestory Timber Ventilation Band between Tier 2 & Tier 3 */}
    <rect x="368" y={baseY - 606} width="344" height="22" fill="#451a03" stroke="#1c1917" strokeWidth="2.5" />
    {[405, 475, 540, 605, 670].map((vx, i) => (
      <rect key={`v2-${i}`} x={vx - 10} y={baseY - 600} width="20" height="10" fill="#facc15" opacity="0.6" />
    ))}

    {/* TIER 3 (Top Steep Pyramidal Crown Roof — IHSAN) */}
    <polygon
      points={`325,${baseY - 604} 755,${baseY - 604} 540,${baseY - 765}`}
      fill="#92400e"
      stroke="#1c1917"
      strokeWidth="4"
    />
    {/* Iconic Javanese Crown Finial (MUSTAKA) */}
    <g transform={`translate(540, ${baseY - 765})`}>
      <ellipse cx="0" cy="-10" rx="18" ry="12" fill="#f59e0b" stroke="#451a03" strokeWidth="3" />
      <polygon points="0,-54 -12,-16 12,-16" fill="#facc15" stroke="#451a03" strokeWidth="2.5" />
      <circle cx="0" cy="-58" r="7" fill="#fef08a" stroke="#78350f" strokeWidth="2" />
    </g>

    {/* Optional Conservation Shimmer Sparkles */}
    {showSparkles &&
      [
        { cx: 540, cy: baseY - 785 },
        { cx: 365, cy: baseY - 505 },
        { cx: 715, cy: baseY - 505 },
        { cx: 540, cy: baseY - 145 },
      ].map((sp, i) => (
        <g key={`dsp-${i}`} transform={`translate(${sp.cx}, ${sp.cy})`} opacity={sparkleOpacity}>
          <line x1="-13" y1="0" x2="13" y2="0" stroke="#fef9c3" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="0" y1="-13" x2="0" y2="13" stroke="#fef9c3" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      ))}
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: SEJARAH ABAD KE-15 (~1479 M) — RADEN PATAH & WALI SONGO (0..567)
// ----------------------------------------------------------------------------
const Scene1SejarahWaliSongo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const cloudDrift = (frame * 0.5) % 220;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="demakDawnSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="42%" stopColor="#1e3a5f" />
            <stop offset="76%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
        </defs>

        {/* 1. Historic Javanese Dawn Sky Over Alun-Alun Demak */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1420" fill="url(#demakDawnSky)" />
        <circle cx="540" cy="860" r="145" fill="#fef08a" opacity="0.28" />
        <ellipse cx={210 + cloudDrift * 0.4} cy="520" rx="185" ry="34" fill="#ffffff" opacity="0.22" />
        <ellipse cx={865 - cloudDrift * 0.35} cy="560" rx="195" ry="36" fill="#ffffff" opacity="0.2" />

        {/* Sacred Javanese Banyan Trees (Pohon Beringin Alun-Alun Demak) Flanking Mosque */}
        <g transform="translate(80, 1185)">
          <rect x="-18" y="0" width="36" height="210" fill="#451a03" />
          <circle cx="0" cy="-35" r="115" fill="#14532d" stroke="#052e16" strokeWidth="3.5" />
          <circle cx="65" cy="18" r="78" fill="#15803d" />
        </g>
        <g transform="translate(1000, 1185)">
          <rect x="-18" y="0" width="36" height="210" fill="#451a03" />
          <circle cx="0" cy="-35" r="115" fill="#14532d" stroke="#052e16" strokeWidth="3.5" />
          <circle cx="-65" cy="18" r="78" fill="#15803d" />
        </g>

        {/* 2. AUTHENTIC MASJID AGUNG DEMAK (3-TIERED TAJUG & SERAMBI MAJAPAHIT) */}
        <MasjidDemakFacade baseY={1385} />

        {/* 3. Brick-Paved Alun-Alun & Mosque Courtyard (Y = 1385..1700) */}
        <rect x="0" y="1385" width={VIDEO_WIDTH} height="315" fill="#b45309" opacity="0.32" />
        <rect x="0" y="1385" width={VIDEO_WIDTH} height="315" fill="#78716c" opacity="0.72" />
        {/* Stone Pathway Leading Straight to Lawang Bledeg */}
        <polygon points="480,1385 600,1385 645,1700 435,1700" fill="#d6d3d1" stroke="#57534e" strokeWidth="3" />

        {/* Historic Landmark Plaque (Cleanly below subtitle @ Y = 1465) */}
        <g transform="translate(540, 1465)">
          <rect x="-245" y="-24" width="490" height="48" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15" letterSpacing="0.8">
            PUSAT PENYEBARAN ISLAM PERTAMA DI PULAU JAWA
          </text>
        </g>

        {/* 4. Foreground Mosque Plaza Walkway (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#1c1917" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#a8a29e" stroke="#292524" strokeWidth="2.5" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="WARISAN ISLAM NUSANTARA • ABAD XV"
          title="MASJID AGUNG DEMAK (~1479 M)"
          chips={[
            { label: "Pendiri Utama", value: "Raden Patah & Wali Songo", color: "#facc15" },
            { label: "Lokasi Bersejarah", value: "Demak, Jawa Tengah", color: "#38bdf8" },
            { label: "Ciri Arsitektur", value: "Atap Tajug Susun 3 (No Kubah)", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Raden Patah, Wali Songo & Javanese Builders Gathering at the Mosque Courtyard */}
      <DemakFigure x={145} footY={1708} scale={0.155} pose="point_forward" face="confident" accessory="turban" />
      <DemakFigure x={285} footY={1708} scale={0.15} pose="proud" face="confident" accessory="turban" />
      <DemakFigure x={425} footY={1708} scale={0.15} pose="proud" face="determined" accessory="turban" />
      <DemakFigure x={655} footY={1708} scale={0.15} pose="point_forward" face="confident" accessory="turban" flipX />
      <DemakFigure x={795} footY={1708} scale={0.15} pose="proud" face="confident" accessory="headband" flipX />
      <DemakFigure x={935} footY={1708} scale={0.155} pose="lunge_action" face="determined" accessory="headband" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: ATAP TAJUG BERSUSUN TIGA & 4 PILAR SAKA GURU (567..1058)
// ----------------------------------------------------------------------------
const Scene2TajugSakaGuru: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Animated golden load-transfer pulse traveling from 3-tier Tajug roof down the 4 Saka Guru pillars
  const loadFlow = (frame * 7) % 180;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="cutawayDarkSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#291305" />
          </linearGradient>
        </defs>

        {/* 1. Architectural Engineering Cutaway Canvas */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#cutawayDarkSky)" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`dgx-${i}`} x1={i * 98} y1="400" x2={i * 98} y2="1700" stroke="#facc15" strokeWidth="1" opacity="0.1" />
        ))}

        {/* 2. INTERIOR CUTAWAY: 3-TIERED TAJUG ROOF TRUSSES SUPPORTED BY 4 MONUMENTAL SAKA GURU */}
        {/* Tier 3 Roof Cutaway (IHSAN) */}
        <polygon points="345,595 735,595 540,455" fill="#92400e" stroke="#facc15" strokeWidth="3.5" />
        <polygon points="540,430 530,455 550,455" fill="#facc15" />

        {/* Tier 2 Roof Cutaway (ISLAM) */}
        <polygon points="225,755 855,755 715,610 365,610" fill="#78350f" stroke="#facc15" strokeWidth="3.5" />

        {/* Tier 1 Roof Cutaway (IMAN) */}
        <polygon points="95,935 985,935 835,770 245,770" fill="#5c2d0c" stroke="#facc15" strokeWidth="3.5" />

        {/* Stepped Tumpang Sari Timber Ring Beam Holding Roof Load */}
        <rect x="240" y="935" width="600" height="36" rx="4" fill="#92400e" stroke="#facc15" strokeWidth="3.5" />
        <rect x="280" y="971" width="520" height="28" rx="4" fill="#78350f" stroke="#f59e0b" strokeWidth="3" />

        {/* FOUR TOWERING ~16-METER TEAKWOOD SAKA GURU PILLARS */}
        {[290, 455, 625, 790].map((px, idx) => {
          const isSakaTatal = idx === 3;
          return (
            <g key={`sg-${idx}`}>
              {/* Carved Andesite Stone Umpak Base */}
              <polygon
                points={`${px - 34},1700 ${px + 34},1700 ${px + 24},1645 ${px - 24},1645`}
                fill="#78716c"
                stroke="#1c1917"
                strokeWidth="3.5"
              />
              {/* Towering Teakwood Column Shaft */}
              <rect
                x={px - 22}
                y="999"
                width="44"
                height="646"
                fill={isSakaTatal ? "#92400e" : "#5c2d0c"}
                stroke={isSakaTatal ? "#facc15" : "#291305"}
                strokeWidth={isSakaTatal ? 4 : 3.5}
              />
              {/* Animated Vertical Structural Load Transfer Beam */}
              <line
                x1={px}
                y1="1005"
                x2={px}
                y2="1640"
                stroke="#facc15"
                strokeWidth="4"
                strokeDasharray="16 164"
                strokeDashoffset={-loadFlow}
                opacity="0.85"
              />
              {/* Special Binding Rings on Saka Tatal */}
              {isSakaTatal &&
                [1080, 1230, 1380, 1530].map((ry, ri) => (
                  <rect key={`str-${ri}`} x={px - 25} y={ry} width="50" height="12" rx="3" fill="#94a3b8" stroke="#0f172a" strokeWidth="2" />
                ))}
            </g>
          );
        })}

        {/* 3-Tier Philosophy Callouts on Right & Left (Safely ABOVE subtitle Y = 1090..1185!) */}
        <g transform="translate(865, 515)">
          <rect x="-145" y="-22" width="290" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            TINGKAT 3: IHSAN (PUNCAK)
          </text>
        </g>
        <g transform="translate(885, 675)">
          <rect x="-135" y="-22" width="270" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
            TINGKAT 2: ISLAM
          </text>
        </g>
        <g transform="translate(185, 675)">
          <rect x="-140" y="-22" width="280" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="2.5" />
          <text x="0" y="5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            TINGKAT 1: IMAN (DASAR)
          </text>
        </g>

        {/* Saka Guru & Saka Tatal Callout Below Subtitle (@ Y = 1435) */}
        <g transform="translate(540, 1435)">
          <rect x="-280" y="-28" width="560" height="58" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.8" />
          <text x="0" y="-3" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            4 PILAR KAYU JATI RAKSASA (SAKA GURU ~16 M)
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#e2e8f0">
            Sunan Bonang • Sunan Gunung Jati • Sunan Ampel • Sunan Kalijaga
          </text>
        </g>

        {/* 3. Prayer Hall Stone Floor Base (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#0c0a09" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#78716c" stroke="#292524" strokeWidth="2.5" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="FILOSOFI & STRUKTUR RUANG UTAMA"
          title="ATAP TAJUG SUSUN 3 & 4 SAKA GURU"
          chips={[
            { label: "Bentuk Atap", value: "Limas Tajug Tanpa Kubah", color: "#4ade80" },
            { label: "Makna 3 Tingkat", value: "Iman • Islam • Ihsan", color: "#38bdf8" },
            { label: "Penopang Utama", value: "4 Pilar Jati (Saka Guru)", color: "#facc15" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Wali Songo & Carpenters Standing Among the Giant 16m Saka Guru */}
      <DemakFigure x={145} footY={1708} scale={0.15} pose="point_forward" face="confident" accessory="turban" />
      <DemakFigure x={372} footY={1708} scale={0.145} pose="proud" face="confident" accessory="turban" />
      <DemakFigure x={540} footY={1708} scale={0.15} pose="proud" face="determined" accessory="turban" />
      <DemakFigure x={708} footY={1708} scale={0.145} pose="point_forward" face="confident" accessory="headband" flipX />
      <DemakFigure x={925} footY={1708} scale={0.155} pose="lunge_action" face="determined" accessory="headband" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: KEAJAIBAN SAKA TATAL KARYA SUNAN KALIJAGA (1058..1593)
// ----------------------------------------------------------------------------
const Scene3SakaTatal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Live assembly animation: scattered teakwood splinters (tatal) converging inward into a solid pillar!
  const assembleProgress = interpolate(frame, [20, 210], [0, 1], { extrapolateRight: "clamp" });
  const spreadFactor = 1 - assembleProgress;
  const ringLockPop = spring({ frame: Math.max(0, frame - 190), fps, config: { damping: 12, stiffness: 140 } });

  // 7 vertical laminated teakwood tatal staves forming the composite Saka Tatal
  const staves = [
    { offsetX: -72, shade: "#78350f", h: 740, y: 695 },
    { offsetX: -48, shade: "#92400e", h: 755, y: 685 },
    { offsetX: -24, shade: "#b45309", h: 760, y: 680 },
    { offsetX: 0, shade: "#78350f", h: 765, y: 678 },
    { offsetX: 24, shade: "#b45309", h: 760, y: 680 },
    { offsetX: 48, shade: "#92400e", h: 755, y: 685 },
    { offsetX: 72, shade: "#78350f", h: 740, y: 695 },
  ];

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="carpentryBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1c1917" />
            <stop offset="55%" stopColor="#292524" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>
        </defs>

        {/* 1. 15th-Century Javanese Timber Carpentry Yard */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#carpentryBg)" />

        {/* Timber Scaffolding Framing the Giant Composite Column */}
        <rect x="245" y="620" width="22" height="1080" fill="#78350f" stroke="#1c1917" strokeWidth="3" />
        <rect x="815" y="620" width="22" height="1080" fill="#78350f" stroke="#1c1917" strokeWidth="3" />
        <rect x="245" y="1445" width="592" height="22" fill="#92400e" stroke="#1c1917" strokeWidth="3" />
        <rect x="245" y="965" width="592" height="18" fill="#92400e" stroke="#1c1917" strokeWidth="2.5" opacity="0.65" />

        {/* 2. HERO LIVE ASSEMBLY OF SAKA TATAL (LAMINATED TEAKWOOD SPLINTERS) */}
        <g id="sakaTatalAssembly">
          {/* Carved Volcanic Stone Umpak Pedestal at Base */}
          <polygon points="415,1700 665,1700 635,1615 445,1615" fill="#78716c" stroke="#1c1917" strokeWidth="4" />

          {/* Individual Vertical Teakwood Tatal Staves Sliding Tightly Together! */}
          {staves.map((st, idx) => {
            const currentX = 540 + st.offsetX + st.offsetX * 2.15 * spreadFactor;
            const currentY = st.y + 170 - (idx % 2) * 35 * spreadFactor;
            return (
              <g key={`stave-${idx}`}>
                <rect
                  x={currentX - 12}
                  y={currentY}
                  width="24"
                  height={st.h}
                  rx="3"
                  fill={st.shade}
                  stroke="#291305"
                  strokeWidth="2.8"
                />
                {/* Vertical Wood Grain Splinter Cuts */}
                <line
                  x1={currentX}
                  y1={currentY + 25}
                  x2={currentX}
                  y2={currentY + st.h - 25}
                  stroke="#d97706"
                  strokeWidth="2"
                  strokeDasharray="45 18"
                  opacity="0.65"
                />
              </g>
            );
          })}

          {/* Compression Arrows Showing Tight Inward Clamping Before Lock */}
          {spreadFactor > 0.15 && (
            <g opacity={Math.min(1, spreadFactor * 1.5)}>
              <line x1="275" y1="1010" x2="385" y2="1010" stroke="#facc15" strokeWidth="6" />
              <polygon points="395,1010 375,998 375,1022" fill="#facc15" />
              <line x1="805" y1="1010" x2="695" y2="1010" stroke="#facc15" strokeWidth="6" />
              <polygon points="685,1010 705,998 705,1022" fill="#facc15" />
            </g>
          )}

          {/* Forged Iron Clamping Rings & Wooden Pegs Locking Saka Tatal Solid! */}
          {assembleProgress > 0.85 &&
            [925, 1085, 1265, 1430, 1555].map((ry, ri) => (
              <g key={`band-${ri}`} transform={`translate(540, ${ry}) scale(${ringLockPop})`}>
                <rect x="-92" y="-12" width="184" height="24" rx="5" fill="#94a3b8" stroke="#0f172a" strokeWidth="3.5" />
                {/* Driven Precision Wooden Pegs / Rivets */}
                {[-64, -22, 22, 64].map((px, pi) => (
                  <circle key={`pg-${pi}`} cx={px} cy="0" r="5.5" fill="#facc15" stroke="#451a03" strokeWidth="2" />
                ))}
              </g>
            ))}
        </g>

        {/* Clean Engineering Callouts (Safely at Y = 475 & Y = 775, ZERO subtitle collision!) */}
        <g transform="translate(540, 475)">
          <rect x="-270" y="-30" width="540" height="62" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            SAKA TATAL • LAMINASI KAYU ABAD KE-15
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#e2e8f0">
            Serpihan Kayu Jati Dipadatkan, Diikat Gelang &amp; Dipasak Presisi
          </text>
        </g>

        <g transform="translate(175, 775)">
          <rect x="-140" y="-26" width="280" height="54" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#fb923c" strokeWidth="2.5" />
          <text x="0" y="-2" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fb923c">
            BUKAN 1 BATANG UTUH
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#fed7aa">
            Rakitan Potongan Kayu (Tatal)
          </text>
        </g>

        <g transform="translate(905, 775)">
          <rect x="-140" y="-26" width="280" height="54" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="2.5" />
          <text x="0" y="-2" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#4ade80">
            KEKUATAN SETARA PILAR
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#dcfce7">
            Cikal Bakal Teknik Glulam
          </text>
        </g>

        {/* 3. Workshop Ground Base (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#0c0a09" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#57534e" stroke="#1c1917" strokeWidth="2.5" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="INOVASI REKAYASA KAYU NUSANTARA"
          title="SAKA TATAL KARYA SUNAN KALIJAGA"
          chips={[
            { label: "Material Pilar", value: "Serpihan Potongan Jati", color: "#fb923c" },
            { label: "Teknik Rakitan", value: "Susun Rapat • Ikat • Pasak", color: "#facc15" },
            { label: "Konsep Modern", value: "Laminasi Kayu (Glulam)", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Sunan Kalijaga & Javanese Master Carpenters Working Around Saka Tatal Scaffold */}
      <DemakFigure x={140} footY={1708} scale={0.155} pose="point_forward" face="confident" accessory="turban" />
      <DemakFigure x={295} footY={1708} scale={0.15} pose="lunge_action" face="determined" accessory="headband" />
      <DemakFigure x={785} footY={1708} scale={0.15} pose="lunge_action" face="determined" accessory="headband" flipX />
      <DemakFigure x={935} footY={1708} scale={0.155} pose="proud" face="confident" accessory="turban" flipX />
      {/* Carpenters standing safely on scaffolding deck locking rings */}
      <DemakFigure x={335} footY={1452} scale={0.13} pose="lunge_action" face="determined" accessory="headband" zIndex={35} />
      <DemakFigure x={745} footY={1452} scale={0.13} pose="point_forward" face="confident" accessory="headband" flipX zIndex={35} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: SAMBUNGAN PASAK KAYU TANPA PAKU & SIMULASI GEMPA JAWA (1593..2058)
// ----------------------------------------------------------------------------
const Scene4PasakTahanGempa: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // REAL SEISMIC SIMULATION (Rule #7: computeSeismicSimulation + SeismicFaultWave!)
  const seismic = computeSeismicSimulation(frame, 55, 340, 0, 10);
  // Elastic peg-and-mortise timber mosque sways gracefully & absorbs tremor without collapsing!
  const elasticSwayDeg = seismic.active
    ? Math.sin((frame - 55) * 0.4) * 2.5 * (1 - seismic.progress * 0.5)
    : 0;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="quakeJavaSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          <linearGradient id="javaSubsoil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="55%" stopColor="#292524" />
            <stop offset="100%" stopColor="#0c0a09" />
          </linearGradient>
        </defs>

        {/* 1. Dramatic Seismic Engineering Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#quakeJavaSky)" />

        {/* Subsurface Earth Strata Beneath Mosque Courtyard (Y = 1365..1700) */}
        <rect x="0" y="1365" width={VIDEO_WIDTH} height="335" fill="url(#javaSubsoil)" stroke="#57534e" strokeWidth="3.5" />

        {/* 2. ELASTIC TIMBER MOSQUE FRAME RESPONDING TO JAVA EARTHQUAKE */}
        <g transform={`translate(${seismic.quakeX}, ${seismic.quakeY})`}>
          {/* Stone Umpak Foundation Bases Seated on Ground (Y = 1365) */}
          {[335, 540, 745].map((ux, i) => (
            <polygon
              key={`ump-${i}`}
              points={`${ux - 38},1365 ${ux + 38},1365 ${ux + 26},1325 ${ux - 26},1325`}
              fill="#a8a29e"
              stroke="#1c1917"
              strokeWidth="3.5"
            />
          ))}

          {/* Flexible Mortise-and-Tenon Timber Frame Swaying Smoothly on Stone Umpak! */}
          <g transform={`rotate(${elasticSwayDeg}, 540, 1325)`}>
            {/* Saka Guru Teakwood Columns */}
            {[335, 540, 745].map((cx, i) => (
              <rect key={`ec-${i}`} x={cx - 18} y="925" width="36" height="400" fill="#78350f" stroke="#291305" strokeWidth="3.5" />
            ))}
            {/* Horizontal Pegged Tie Beams */}
            <rect x="285" y="920" width="510" height="32" rx="4" fill="#92400e" stroke="#facc15" strokeWidth="3" />
            {/* 3-Tiered Tajug Timber Roof */}
            <polygon points="215,920 865,920 745,805 335,805" fill="#5c2d0c" stroke="#1c1917" strokeWidth="3.5" />
            <polygon points="305,795 775,795 665,695 415,695" fill="#78350f" stroke="#1c1917" strokeWidth="3.5" />
            <polygon points="395,685 685,685 540,565" fill="#92400e" stroke="#1c1917" strokeWidth="3.5" />
            {/* Wooden Peg Joints Highlighted in Gold */}
            {[335, 540, 745].map((px, i) => (
              <circle key={`jp-${i}`} cx={px} cy="936" r="10" fill="#facc15" stroke="#451a03" strokeWidth="3" />
            ))}
            {/* Emerald Elastic Damping Arcs Appearing During Active Quake */}
            {seismic.active && (
              <g opacity="0.88">
                <path d="M 270 960 Q 245 1045 270 1130" fill="none" stroke="#4ade80" strokeWidth="6" strokeLinecap="round" />
                <path d="M 810 960 Q 835 1045 810 1130" fill="none" stroke="#4ade80" strokeWidth="6" strokeLinecap="round" />
              </g>
            )}
          </g>
        </g>

        {/* 3. CIRCULAR MAGNIFYING LOUPE: SAMBUNGAN PASAK & PURUSAN KAYU (NO NAILS!) */}
        <g id="mortiseTenonLoupe" transform="translate(215, 585)">
          <circle cx="0" cy="0" r="122" fill="#0f172a" stroke="#facc15" strokeWidth="5" />
          {/* Vertical Teak Post with Mortise Slot */}
          <rect x="-26" y="-85" width="52" height="170" fill="#78350f" stroke="#291305" strokeWidth="3" />
          {/* Horizontal Tenon Beam Interlocking Through Post */}
          <rect x="-92" y="-22" width="184" height="44" fill="#b45309" stroke="#291305" strokeWidth="3" />
          {/* Tapered Hardwood Locking Peg (Pasak Kayu) — Zero Iron Nails! */}
          <polygon points="-8,-52 8,-52 6,54 -6,54" fill="#facc15" stroke="#451a03" strokeWidth="3" />
          <rect x="-140" y="132" width="280" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="159" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#facc15">
            PASAK &amp; PURUSAN (0 PAKU BESI)
          </text>
        </g>

        {/* Live Seismic Status Pill at Upper Right (@ Y = 510) */}
        <g transform="translate(835, 510)">
          <rect x="-185" y="-32" width="370" height="66" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke={seismic.active ? "#ef4444" : "#38bdf8"} strokeWidth="3" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill={seismic.active ? "#f87171" : "#38bdf8"}>
            {seismic.active ? "SIMULASI GEMPA JAWA AKTIF!" : "STRUKTUR KAYU ELASTIS"}
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#4ade80">
            Bergoyang Lentur • 100% UTUH &amp; STABIL
          </text>
        </g>

        {/* 4. REAL SEISMIC FAULT SHOCKWAVE & DUST PUFFS AT SUBSOIL BASE (Y = 1555) */}
        <SeismicFaultWave
          y={1555}
          frame={frame}
          active={seismic.active}
          dustExpand={seismic.dustExpand}
          dustPositionsX={[215, 540, 865]}
        />

        {/* Umpak Stone Explanation Pill Cleanly Below Ground Line (@ Y = 1430) */}
        <g transform="translate(540, 1430)">
          <rect x="-265" y="-24" width="530" height="50" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
            UMPAK BATU ANDESIT = PEREDAM GESER GETARAN GEMPA
          </text>
        </g>

        {/* 5. Foreground Engineering Observation Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="REKAYASA SEISMIK TRADISIONAL"
          title="PASAK KAYU TAHAN GEMPA TANPA PAKU"
          chips={[
            { label: "Teknik Sambungan", value: "Pasak & Purusan Kayu", color: "#facc15" },
            { label: "Fondasi Tiang", value: "Umpak Batu Andesit", color: "#38bdf8" },
            { label: "Respon Gempa", value: "Lentur & Redam Getaran", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Engineers & Traditional Carpenters Observing Seismic Stability */}
      <DemakFigure x={155} footY={1708} scale={0.15} pose={seismic.active ? "shocked" : "point_forward"} face={seismic.active ? "shocked" : "determined"} accessory="hard_hat" />
      <DemakFigure x={315} footY={1708} scale={0.15} pose="point_forward" face="determined" accessory="hard_hat" />
      <DemakFigure x={475} footY={1708} scale={0.145} pose="proud" face="confident" accessory="turban" />
      <DemakFigure x={640} footY={1708} scale={0.145} pose="lunge_action" face="determined" accessory="hard_hat" flipX />
      <DemakFigure x={795} footY={1708} scale={0.15} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <DemakFigure x={935} footY={1708} scale={0.155} pose="proud" face="confident" accessory="turban" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: PEMUGARAN CAGAR BUDAYA & WARISAN ABADI 5+ ABAD (2058..2477)
// ----------------------------------------------------------------------------
const Scene5PemugaranLestari: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Heritage Pilgrim Bus driving FORWARD Left -> Right along Demak Heritage Road!
  const busX = interpolate(frame, [10, 350], [-420, 1280], { extrapolateRight: "clamp" });
  const wheelRot = (frame * 15) % 360;
  const sparklePulse = 0.5 + 0.5 * Math.sin(frame * 0.16);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="demakSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="38%" stopColor="#9a3412" />
            <stop offset="76%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <linearGradient id="busHeadlight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Radiant Golden Sunset Sky Behind Preserved Masjid Agung Demak */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1385" fill="url(#demakSunsetSky)" />
        <circle cx="540" cy="835" r="155" fill="#fef08a" opacity="0.34" />

        {/* 2. PRESERVED & RESTORED MASJID AGUNG DEMAK WITH SPARKLING SIRAP ROOF */}
        <MasjidDemakFacade baseY={1355} showSparkles sparkleOpacity={sparklePulse} />

        {/* Clean Stone Mosque Courtyard (Y = 1355..1695) */}
        <rect x="0" y="1355" width={VIDEO_WIDTH} height="340" fill="#d6d3d1" stroke="#57534e" strokeWidth="3" />
        <polygon points="485,1355 595,1355 630,1695 450,1695" fill="#15803d" stroke="#facc15" strokeWidth="3" />

        {/* Heritage Preservation Status Badge (Cleanly above figures @ Y = 1425) */}
        <g transform="translate(540, 1425)">
          <rect x="-280" y="-26" width="560" height="54" rx="12" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            ✨ KONSERVASI KAYU JATI &amp; PEMUGARAN SIRAP CAGAR BUDAYA
          </text>
        </g>

        {/* 3. FOREGROUND DEMAK HERITAGE BOULEVARD & BLACK-WHITE CURB (Y = 1695..1920) */}
        <rect x="0" y="1695" width={VIDEO_WIDTH} height="225" fill="#1e293b" />
        {Array.from({ length: 18 }).map((_, i) => (
          <rect key={`dcb-${i}`} x={i * 60} y="1690" width="60" height="16" fill={i % 2 === 0 ? "#f8fafc" : "#0f172a"} stroke="#334155" strokeWidth="1.5" />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={`dl-${i}`} x={i * 175 + 25} y="1815" width="95" height="12" rx="4" fill="#facc15" opacity="0.85" />
        ))}

        {/* 4. INDONESIAN HERITAGE PILGRIM BUS DRIVING FORWARD LEFT -> RIGHT */}
        <g id="demakPilgrimBus" transform={`translate(${busX}, 1702)`}>
          <ellipse cx="195" cy="120" rx="195" ry="12" fill="rgba(0,0,0,0.48)" />
          {/* Forward Headlight Beam (Right = Front Nose) */}
          <polygon points="376,72 535,38 535,108 376,90" fill="url(#busHeadlight)" />
          {/* Bus Body Facing Right */}
          <path
            d="M 12 98 L 12 22 Q 12 10 28 10 L 332 10 Q 370 10 384 54 L 388 98 Z"
            fill="#15803d"
            stroke="#052e16"
            strokeWidth="3.5"
          />
          {/* Gold Accent Stripe */}
          <rect x="14" y="68" width="372" height="14" fill="#facc15" />
          {/* Panoramic Passenger Windows */}
          {[32, 104, 176, 248].map((wx, i) => (
            <rect key={`bw-${i}`} x={wx} y="22" width="58" height="36" rx="5" fill="#bae6fd" stroke="#0f172a" strokeWidth="2.5" />
          ))}
          {/* Sloped Front Windshield */}
          <polygon points="322,22 358,22 376,58 322,58" fill="#bae6fd" stroke="#0f172a" strokeWidth="2.5" />
          {/* Front Headlight & Rear Taillight */}
          <rect x="374" y="70" width="14" height="12" rx="3" fill="#fef08a" />
          <rect x="12" y="70" width="10" height="12" rx="2" fill="#ef4444" />
          {/* Forward Clockwise Rotating Wheels */}
          <g transform={`translate(94, 100) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="22" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-14" y1="0" x2="14" y2="0" stroke="#94a3b8" strokeWidth="3" />
          </g>
          <g transform={`translate(308, 100) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="22" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-14" y1="0" x2="14" y2="0" stroke="#94a3b8" strokeWidth="3" />
          </g>
        </g>

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="PELESTARIAN CAGAR BUDAYA"
          title="WARISAN WALI SONGO LINTAS ABAD"
          chips={[
            { label: "Konservasi Kayu", value: "Rawat Saka Guru & Tatal", color: "#facc15" },
            { label: "Pemugaran Atap", value: "Sirap Kayu Autentik", color: "#4ade80" },
            { label: "Usia Sejarah", value: "5+ Abad Berdiri Kokoh", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Heritage Conservators & Muslim Pilgrims in Mosque Courtyard */}
      <DemakFigure x={140} footY={1690} scale={0.15} pose="point_forward" face="confident" accessory="hard_hat" />
      <DemakFigure x={295} footY={1690} scale={0.15} pose="proud" face="confident" accessory="turban" />
      <DemakFigure x={445} footY={1690} scale={0.145} pose="proud" face="confident" accessory="turban" />
      <DemakFigure x={640} footY={1690} scale={0.145} pose="point_forward" face="confident" accessory="turban" flipX />
      <DemakFigure x={795} footY={1690} scale={0.15} pose="proud" face="confident" accessory="hard_hat" flipX />
      <DemakFigure x={940} footY={1690} scale={0.15} pose="point_forward" face="confident" accessory="turban" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (TimeForge Style / The Architales)
// ----------------------------------------------------------------------------
export const MasjidAgungDemakExplainer: React.FC = () => {
  return (
    <TimeForgeSceneShell
      narrationFile="audio/masjid_agung_demak_narasi.mp3"
      subtitleWords={subtitlesData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="INDONESIA • WARISAN WALI SONGO"
      badgeTitle="MASJID AGUNG DEMAK"
      bgmVolume={0.15}
      sfxLayer={
        <>
          {/* Scene 1: Historic reveal chime */}
          <SceneSfxCue from={25} sfx="stamp" volume={0.38} />

          {/* Scene 2: Tajug & Saka Guru cutaway highlight */}
          <SceneSfxCue from={SCENE_2_START + 25} sfx="stamp" volume={0.4} />

          {/* Scene 3: Active carpentry hammering & pegging Saka Tatal */}
          <SceneSfxCue from={SCENE_3_START + 20} sfx="construction" durationInFrames={140} volume={0.48} />
          <SceneSfxCue from={SCENE_3_START + 230} sfx="construction" durationInFrames={120} volume={0.44} />

          {/* Scene 4: Real Javanese earthquake simulation rumble */}
          <SceneSfxCue from={SCENE_4_START + 55} sfx="earthquake" durationInFrames={160} volume={0.58} />

          {/* Scene 5: Pilgrim heritage bus gliding forward past mosque */}
          <VehicleSfxCue from={SCENE_5_START + 30} kind="car_pass" durationInFrames={105} volume={0.42} />
          <SceneSfxCue from={SCENE_5_START + 240} sfx="stamp" volume={0.36} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped cleanly in <Sequence> for exact local frame sync */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1SejarahWaliSongo />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2TajugSakaGuru />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3SakaTatal />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4PasakTahanGempa />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5PemugaranLestari />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
