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
  VehicleSfxCue,
} from "./components/timeforge/TimeForgeTemplates";
import type { KineticWord } from "./components/timeforge/KineticSubtitle";
import subtitleData from "../content/petronas-twin-towers/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
const DURATION_RAW = subtitleData.durationFrames;
export const DURATION_IN_FRAMES = DURATION_RAW;

// Scene boundaries locked cleanly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 422; // 0..422
const SCENE_2_START = 422;
const SCENE_2_DUR = 325; // 422..747
const SCENE_3_START = 747;
const SCENE_3_DUR = 402; // 747..1149
const SCENE_4_START = 1149;
const SCENE_4_DUR = 377; // 1149..1526
const SCENE_5_START = 1526;
const SCENE_5_DUR = 377; // 1526..1903
const SCENE_6_START = 1903;
const SCENE_6_DUR = DURATION_RAW - SCENE_6_START; // 1903..2268

// ----------------------------------------------------------------------------
// SHARED KLCC NIGHT/DUSK SKYLINE BACKDROP & COMPACT PLAZA FLOOR (Y >= 1710)
// ----------------------------------------------------------------------------
const KlccBackdrop: React.FC<{ eveningGlow?: boolean }> = ({
  eveningGlow = false,
}) => (
  <g>
    <defs>
      <linearGradient id="klccSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#070b14" />
        <stop offset="55%" stopColor={eveningGlow ? "#172554" : "#0f172a"} />
        <stop offset="100%" stopColor={eveningGlow ? "#1e3a8a" : "#1e293b"} />
      </linearGradient>
      <linearGradient id="towerSteelGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#94a3b8" />
        <stop offset="45%" stopColor="#f8fafc" />
        <stop offset="100%" stopColor="#64748b" />
      </linearGradient>
    </defs>

    <rect x="0" y="0" width="1080" height="1710" fill="url(#klccSky)" />
    {/* Subtle Architectural Grid */}
    {Array.from({ length: 10 }).map((_, idx) => (
      <line
        key={`kvg-${idx}`}
        x1={idx * 108}
        y1="0"
        x2={idx * 108}
        y2="1710"
        stroke="rgba(56, 189, 248, 0.06)"
        strokeWidth="1.5"
      />
    ))}
    {Array.from({ length: 14 }).map((_, idx) => (
      <line
        key={`khg-${idx}`}
        x1="0"
        y1={idx * 120}
        x2="1080"
        y2={idx * 120}
        stroke="rgba(56, 189, 248, 0.06)"
        strokeWidth="1.5"
      />
    ))}

    {/* Distant KL City Skyline Silhouette */}
    <path
      d="M 0 1710 L 0 1440 L 65 1440 L 65 1365 L 145 1365 L 145 1475 L 220 1475 L 220 1510 L 860 1510 L 860 1430 L 945 1430 L 945 1380 L 1030 1380 L 1030 1460 L 1080 1460 L 1080 1710 Z"
      fill="#111827"
    />

    {/* Compact KLCC Plaza Terrace Floor (Y = 1710..1920, 210px height) */}
    <rect x="0" y="1710" width="1080" height="210" fill="#1e293b" stroke="#475569" strokeWidth="4" />
    <rect x="0" y="1710" width="1080" height="14" fill="#38bdf8" opacity="0.35" />
    {Array.from({ length: 9 }).map((_, idx) => (
      <line key={`kfl-${idx}`} x1={idx * 120} y1="1724" x2={idx * 120} y2="1920" stroke="#334155" strokeWidth="3" />
    ))}
  </g>
);

// ----------------------------------------------------------------------------
// SIGNATURE PETRONAS STEPPED TOWER & GLASS RIB RENDERER
// ----------------------------------------------------------------------------
const SteppedPetronasTower: React.FC<{
  cx: number;
  baseY?: number;
  spireTopY?: number;
  highlightGlass?: boolean;
}> = ({ cx, baseY = 1660, spireTopY = 740, highlightGlass = false }) => {
  const totalH = baseY - spireTopY;
  // 5 iconic tapering stepped cylindrical tiers + pinnacle spire
  const tiers = [
    { w: 158, topRatio: 0.54, botRatio: 1.0 },
    { w: 132, topRatio: 0.36, botRatio: 0.54 },
    { w: 106, topRatio: 0.24, botRatio: 0.36 },
    { w: 80, topRatio: 0.16, botRatio: 0.24 },
    { w: 54, topRatio: 0.1, botRatio: 0.16 },
  ];

  return (
    <g>
      {tiers.map((t, idx) => {
        const yTop = spireTopY + totalH * t.topRatio;
        const yBot = spireTopY + totalH * t.botRatio;
        return (
          <g key={`tier-${idx}`}>
            <rect
              x={cx - t.w / 2}
              y={yTop}
              width={t.w}
              height={yBot - yTop}
              fill="url(#towerSteelGrad)"
              stroke="#0f172a"
              strokeWidth="3"
            />
            {/* Horizontal Stainless-Steel Brise-Soleil & Glass Curtain Ribs */}
            {Array.from({
              length: Math.max(2, Math.floor((yBot - yTop) / 22)),
            }).map((_, rIdx) => (
              <line
                key={`rib-${rIdx}`}
                x1={cx - t.w / 2 + 6}
                y1={yTop + 14 + rIdx * 20}
                x2={cx + t.w / 2 - 6}
                y2={yTop + 14 + rIdx * 20}
                stroke={highlightGlass ? "#38bdf8" : "#0284c7"}
                strokeWidth="3.5"
                opacity="0.72"
              />
            ))}
          </g>
        );
      })}

      {/* Central Tapered Pinnacle & 451.9m Spire Mast */}
      <polygon
        points={`${cx - 22},${spireTopY + totalH * 0.1} ${cx + 22},${spireTopY + totalH * 0.1} ${cx + 4},${spireTopY + 34} ${cx - 4},${spireTopY + 34}`}
        fill="#f8fafc"
        stroke="#0f172a"
        strokeWidth="2.5"
      />
      <line x1={cx} y1={spireTopY + 34} x2={cx} y2={spireTopY} stroke="#f8fafc" strokeWidth="5" />
      <circle cx={cx} cy={spireTopY} r="5.5" fill="#facc15" />
    </g>
  );
};

// Proportional Stickman Helper (scale <= 0.16, strictly grounded at Y = 1715)
const EngineerFigure: React.FC<{
  x: number;
  footY?: number;
  scale?: number;
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  flipX?: boolean;
}> = ({
  x,
  footY = 1715,
  scale = 0.15,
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
        accessory="hard_hat"
        pose={pose}
        face={face}
        prop="none"
        flipX={flipX}
      />
    </div>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: 1993–1998 — MENARA KEMBAR 451,9 M & 88 LANTAI KARYA CESAR PELLI
// ----------------------------------------------------------------------------
const Scene1IconicTowersOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed pop-in so frames 0..57 behind CoverBadge remain 100% clear
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const rulerProg = interpolate(frame, [68, 175], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <KlccBackdrop eveningGlow />

        {/* Twin Petronas Towers rising symmetrically (Spire peaks at Y = 740, cleanly below CoverBadge!) */}
        <SteppedPetronasTower cx={340} baseY={1665} spireTopY={740} />
        <SteppedPetronasTower cx={740} baseY={1665} spireTopY={740} />

        {/* Signature 2-Deck Skybridge at Floor 41-42 with Angled V-Support Struts */}
        <g>
          <line x1="418" y1="1385" x2="540" y2="1272" stroke="#cbd5e1" strokeWidth="8" />
          <line x1="662" y1="1385" x2="540" y2="1272" stroke="#cbd5e1" strokeWidth="8" />
          <circle cx="540" cy="1272" r="10" fill="#facc15" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="415" y="1235" width="250" height="36" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="422" y="1244" width="236" height="16" fill="#38bdf8" opacity="0.7" />
        </g>

        {/* Suria KLCC Podium & Lake Symphony Plaza Fountains at Base */}
        <rect x="195" y="1595" width="690" height="75" rx="6" fill="#334155" stroke="#0f172a" strokeWidth="3.5" />
        <rect x="245" y="1668" width="590" height="42" fill="#0284c7" stroke="#bae6fd" strokeWidth="2.5" />

        {/* Blueprint 451.9M Height Dimension Ruler */}
        <g opacity={rulerProg}>
          <line x1="875" y1="740" x2="875" y2={740 + 925 * rulerProg} stroke="#facc15" strokeWidth="3.5" strokeDasharray="8 6" />
          <line x1="855" y1="740" x2="895" y2="740" stroke="#facc15" strokeWidth="3.5" />
          <line x1="855" y1="1665" x2="895" y2="1665" stroke="#facc15" strokeWidth="3.5" />
          <rect x="820" y="1090" width="175" height="62" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="907" y="1117" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#facc15">
            451,9 METER
          </text>
          <text x="907" y="1139" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#e2e8f0">
            88 LANTAI • 1998
          </text>
        </g>
      </svg>

      {/* Architect César Pelli & Site Engineer on KLCC Plaza */}
      <EngineerFigure x={165} scale={0.15} pose="point_forward" face="confident" />
      <EngineerFigure x={910} scale={0.15} pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card (pops smoothly after frame 58) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g opacity={interpolate(frame, [56, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <TimeForgeTopInfoCard
            category="IKON PENCAKAR LANGIT"
            title="PETRONAS TWIN TOWERS (1993–1998)"
            chips={[
              { label: "LOKASI", value: "Kuala Lumpur, Malaysia" },
              { label: "TINGGI & LANTAI", value: "451,9 M (88 Lantai)", color: "#facc15" },
              { label: "ARSITEK", value: "Cesar Pelli", color: "#38bdf8" },
            ]}
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: GEOMETRI BINTANG SEGI DELAPAN (RUB EL HIZB) & FASAD KACA-BAJA
// ----------------------------------------------------------------------------
const Scene2RubElHizbGeometry: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const rotDeg = interpolate(frame, [20, 145], [0, 45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scallopPop = interpolate(frame, [145, 220], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <KlccBackdrop />

        {/* Subtle Ghost Silhouettes of Twin Towers flanking the Live Rub el Hizb Blueprint */}
        <g opacity="0.32">
          <SteppedPetronasTower cx={175} baseY={1690} spireTopY={780} highlightGlass />
          <SteppedPetronasTower cx={905} baseY={1690} spireTopY={780} highlightGlass />
        </g>

        {/* Open-Air Axial Blueprint Floorplan (Centered cleanly in plaza horizon) */}
        <g transform="translate(540, 1085)">
          <circle cx="0" cy="0" r="245" fill="rgba(15, 23, 42, 0.85)" stroke="#38bdf8" strokeWidth="4" strokeDasharray="12 8" />
          <circle cx="0" cy="0" r="195" fill="none" stroke="rgba(250, 204, 21, 0.35)" strokeWidth="2.5" />

          {/* First Base Square */}
          <rect
            x="-128"
            y="-128"
            width="256"
            height="256"
            fill="rgba(56, 189, 248, 0.22)"
            stroke="#38bdf8"
            strokeWidth="5"
          />
          {/* Second Intersecting Square rotating smoothly to 45 degrees -> Rub el Hizb 8-Point Star! */}
          <rect
            x="-128"
            y="-128"
            width="256"
            height="256"
            fill="rgba(250, 204, 21, 0.2)"
            stroke="#facc15"
            strokeWidth="5"
            transform={`rotate(${rotDeg})`}
          />

          {/* 8 Semi-Circular Bay Window Scallops appearing cleanly after lock */}
          {scallopPop > 0.05 &&
            Array.from({ length: 8 }).map((_, idx) => {
              const ang = (idx * 45 * Math.PI) / 180;
              const sx = Math.cos(ang) * 165;
              const sy = Math.sin(ang) * 165;
              return (
                <circle
                  key={`sc-${idx}`}
                  cx={sx}
                  cy={sy}
                  r={22 * scallopPop}
                  fill="rgba(224, 242, 254, 0.65)"
                  stroke="#f8fafc"
                  strokeWidth="3"
                />
              );
            })}

          {/* Inner Core Ring */}
          <circle cx="0" cy="0" r="56" fill="#0f172a" stroke="#facc15" strokeWidth="4" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
            {Math.round(rotDeg)}°
          </text>

          <rect x="-155" y="268" width="310" height="48" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="298" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
            POLA BINTANG RUB EL HIZB
          </text>
        </g>
      </svg>

      {/* Proportional Engineers examining Floorplan Geometry */}
      <EngineerFigure x={210} scale={0.15} pose="point_forward" face="confident" />
      <EngineerFigure x={870} scale={0.15} pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="DESAIN GEOMETRIS"
          title="BINTANG SEGI DELAPAN RUB EL HIZB"
          chips={[
            { label: "KONSEP DENAH", value: "2 Persegi Berpotongan" },
            { label: "KEUNGGULAN", value: "Cahaya & Ruang Efisien", color: "#38bdf8" },
            { label: "FASAD LUAR", value: "Baja Tahan Karat & Kaca", color: "#facc15" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: TANTANGAN BATU KAPUR MIRING, GUA BAWAH TANAH & PERGESERAN 60 METER
// ----------------------------------------------------------------------------
const Scene3GeologyShift60m: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const shiftX = interpolate(frame, [95, 245], [0, 320], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <KlccBackdrop />

        {/* Subterranean Geological Soil vs Bedrock Stratum Cross-Section (Y = 1230..1710) */}
        <rect x="0" y="1230" width="1080" height="480" fill="#292524" stroke="#57534e" strokeWidth="4" />
        {/* Soft Clay Top Layer */}
        <rect x="0" y="1230" width="1080" height="125" fill="#78350f" opacity="0.65" />

        {/* Steep Sloping Dangerous Limestone Bedrock & Karst Caverns on LEFT (Lokasi Awal) */}
        <polygon
          points="0,1360 390,1415 585,1710 0,1710"
          fill="#64748b"
          stroke="#ef4444"
          strokeWidth="4"
        />
        {/* Hollow Underground Karst Caves beneath Old Site */}
        <ellipse cx="195" cy="1510" rx="74" ry="38" fill="#090d16" stroke="#ef4444" strokeWidth="4" />
        <ellipse cx="325" cy="1585" rx="58" ry="30" fill="#090d16" stroke="#ef4444" strokeWidth="4" />
        <rect x="85" y="1565" width="215" height="40" rx="8" fill="rgba(127, 29, 29, 0.92)" stroke="#ef4444" strokeWidth="2.5" />
        <text x="192" y="1591" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fca5a5">
          GUA KAPUR &amp; MIRING!
        </text>

        {/* Stable Dense Bedrock Shelf on RIGHT (Lokasi Baru +60 Meter!) */}
        <polygon
          points="560,1380 1080,1375 1080,1710 585,1710"
          fill="#475569"
          stroke="#4ade80"
          strokeWidth="4"
        />
        <rect x="645" y="1485" width="250" height="42" rx="8" fill="rgba(20, 83, 45, 0.92)" stroke="#4ade80" strokeWidth="2.5" />
        <text x="770" y="1512" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#86efac">
          BATUAN DASAR STABIL ✓
        </text>

        {/* Ghost Outline at Original Site */}
        <g opacity="0.35">
          <rect x="180" y="965" width="160" height="265" fill="none" stroke="#ef4444" strokeWidth="3.5" strokeDasharray="8 6" />
        </g>

        {/* Shifting Towers Blueprint Sliding 60 Meters Right onto Safe Zone */}
        <g transform={`translate(${180 + shiftX}, 940)`}>
          <rect x="0" y="0" width="76" height="290" fill="#94a3b8" stroke="#38bdf8" strokeWidth="3.5" />
          <rect x="115" y="0" width="76" height="290" fill="#94a3b8" stroke="#38bdf8" strokeWidth="3.5" />
          <rect x="76" y="135" width="39" height="18" fill="#facc15" />
        </g>

        {/* 60-Meter Site Relocation Arrow */}
        <g opacity={interpolate(frame, [75, 110], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <line x1="255" y1="885" x2={285 + shiftX} y2="885" stroke="#facc15" strokeWidth="6" />
          <polygon points={`${285 + shiftX},870 ${315 + shiftX},885 ${285 + shiftX},900`} fill="#facc15" />
          <rect x="330" y="810" width="295" height="46" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="477" y="839" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
            DIGESER SEJAUH 60 METER →
          </text>
        </g>
      </svg>

      {/* Geotechnical Drill Crew Inspecting Relocation */}
      <EngineerFigure x={150} scale={0.15} pose="shocked" face="shocked" />
      <EngineerFigure x={895} scale={0.15} pose="point_forward" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TANTANGAN GEOLOGI"
          title="GUA KAPUR & PERGESERAN 60 METER"
          chips={[
            { label: "TEMUAN SURVEI", value: "Batu Kapur Miring & Gua", color: "#ef4444" },
            { label: "SOLUSI KILAT", value: "Geser Tapak 60 M", color: "#facc15" },
            { label: "TARGET", value: "Batuan Dasar Stabil", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: FONDASI TIANG PANCANG 114 METER & BETON MUTU TINGGI
// ----------------------------------------------------------------------------
const Scene4DeepPilesAndConcrete: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const pileDepth = interpolate(frame, [15, 195], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const concretePour = interpolate(frame, [120, 290], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <KlccBackdrop />

        {/* Subsurface Stratum from Street Level (Y = 1140) down to Deep Bedrock */}
        <rect x="0" y="1140" width="1080" height="570" fill="#292524" stroke="#57534e" strokeWidth="4" />
        <rect x="0" y="1560" width="1080" height="150" fill="#334155" />

        {/* Tower Superstructure Rising Above Ground in 80 MPa Concrete */}
        <g transform="translate(540, 1140)">
          <rect
            x="-135"
            y={-410 * concretePour}
            width="105"
            height={410 * concretePour}
            fill="#e2e8f0"
            stroke="#38bdf8"
            strokeWidth="3.5"
          />
          <rect
            x="30"
            y={-410 * concretePour}
            width="105"
            height={410 * concretePour}
            fill="#e2e8f0"
            stroke="#38bdf8"
            strokeWidth="3.5"
          />
          {/* Thick Pile Cap Raft Slab (Ketebalan 4.5M) */}
          <rect x="-185" y="-12" width="370" height="44" rx="6" fill="#94a3b8" stroke="#facc15" strokeWidth="4" />
        </g>

        {/* Deep Concrete Barrette Piles Driving 114 Meters Down to Bedrock */}
        {[-150, -90, -30, 30, 90, 150].map((px, idx) => (
          <rect
            key={`pile-${idx}`}
            x={540 + px - 12}
            y="1172"
            width="24"
            height={470 * pileDepth}
            fill="#cbd5e1"
            stroke="#0f172a"
            strokeWidth="3"
          />
        ))}

        {/* Depth Dimension Callout (114 Meter) */}
        <line x1="805" y1="1140" x2="805" y2={1140 + 502 * pileDepth} stroke="#facc15" strokeWidth="4" strokeDasharray="8 6" />
        <line x1="785" y1="1140" x2="825" y2="1140" stroke="#facc15" strokeWidth="4" />
        <line x1="785" y1={1140 + 502 * pileDepth} x2="825" y2={1140 + 502 * pileDepth} stroke="#facc15" strokeWidth="4" />
        <rect x="820" y="1355" width="215" height="68" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
        <text x="927" y="1384" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#facc15">
          114 METER
        </text>
        <text x="927" y="1408" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#e2e8f0">
          TERDALAM DI DUNIA (1998)
        </text>

        {/* 80 MPa Concrete Callout Tag */}
        <rect x="55" y="900" width="275" height="58" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3" />
        <text x="192" y="927" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
          BETON MUTU TINGGI (80 MPa)
        </text>
        <text x="192" y="947" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#cbd5e1">
          PENGGANTI BAJA • PEREDAM GETAR
        </text>
      </svg>

      {/* Piling & Structural Engineers */}
      <EngineerFigure x={165} scale={0.15} pose="proud" face="determined" />
      <EngineerFigure x={895} scale={0.15} pose="point_forward" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="FONDASI & MATERIAL"
          title="TIANG PANCANG 114 M & BETON KUAT"
          chips={[
            { label: "KEDALAMAN PANCANG", value: "114 Meter (Rekor Dunia)", color: "#facc15" },
            { label: "MATERIAL INTI", value: "Beton Mutu 80 MPa" },
            { label: "FUNGSI UTAMA", value: "Kokoh Redam Getaran", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: REKAYASA SKYBRIDGE DUA LANTAI (170 M) FLEKSIBEL IKUTI ANGIN
// ----------------------------------------------------------------------------
const Scene5FlexibleSkybridge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Gentle opposite-phase wind sway between Tower 1 & Tower 2 while Skybridge slides freely!
  const sway1 = Math.sin(frame * 0.1) * 9;
  const sway2 = Math.cos(frame * 0.09) * 9;
  const windOffset = (frame * 6) % 160;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <KlccBackdrop />

        {/* Dynamic Lateral Wind Gusts hitting Sky-High Zone (170m altitude) */}
        {[820, 960, 1140].map((wy, idx) => (
          <path
            key={`wg-${idx}`}
            d={`M ${-80 + windOffset} ${wy} Q 340 ${wy - 18} 740 ${wy + 12} T 1160 ${wy}`}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3.5"
            strokeDasharray="34 26"
            opacity="0.58"
          />
        ))}

        {/* Tower 1 (Left Wall swaying gently with wind) */}
        <g transform={`translate(${sway1}, 0)`}>
          <rect x="95" y="655" width="195" height="1055" fill="url(#towerSteelGrad)" stroke="#0f172a" strokeWidth="4" />
          {Array.from({ length: 16 }).map((_, rIdx) => (
            <line key={rIdx} x1="108" y1={695 + rIdx * 60} x2="275" y2={695 + rIdx * 60} stroke="#0284c7" strokeWidth="4" opacity="0.65" />
          ))}
          {/* Spherical Hinge Socket at Floor 29 */}
          <circle cx="290" cy="1340" r="18" fill="#facc15" stroke="#0f172a" strokeWidth="3.5" />
        </g>

        {/* Tower 2 (Right Wall swaying gently in different phase) */}
        <g transform={`translate(${sway2}, 0)`}>
          <rect x="790" y="655" width="195" height="1055" fill="url(#towerSteelGrad)" stroke="#0f172a" strokeWidth="4" />
          {Array.from({ length: 16 }).map((_, rIdx) => (
            <line key={rIdx} x1="805" y1={695 + rIdx * 60} x2="972" y2={695 + rIdx * 60} stroke="#0284c7" strokeWidth="4" opacity="0.65" />
          ))}
          {/* Spherical Hinge Socket at Floor 29 */}
          <circle cx="790" cy="1340" r="18" fill="#facc15" stroke="#0f172a" strokeWidth="3.5" />
        </g>

        {/* Double-Deck Skybridge at 170 Meters resting on Angled Arch Struts & Sliding Joints */}
        <g>
          {/* Twin Angled Support Arch Legs anchored on spherical hinges */}
          <line x1={290 + sway1} y1="1340" x2="540" y2="1080" stroke="#e2e8f0" strokeWidth="18" strokeLinecap="round" />
          <line x1={790 + sway2} y1="1340" x2="540" y2="1080" stroke="#e2e8f0" strokeWidth="18" strokeLinecap="round" />
          <circle cx="540" cy="1080" r="24" fill="#facc15" stroke="#0f172a" strokeWidth="4" />

          {/* Two-Story Tubular Bridge Deck (Lantai 41 & 42) + Expansion Slip Sleeves */}
          <rect x="275" y="960" width="530" height="94" rx="10" fill="#f8fafc" stroke="#0f172a" strokeWidth="4" />
          {/* Floor 42 Window Strip */}
          <rect x="295" y="974" width="490" height="24" fill="#38bdf8" opacity="0.78" />
          {/* Floor 41 Window Strip */}
          <rect x="295" y="1014" width="490" height="24" fill="#0284c7" opacity="0.78" />

          {/* Glowing Cyan Sliding Expansion Joints at Left & Right Wall Contacts */}
          <rect x={282 + sway1 * 0.4} y="954" width="22" height="106" rx="4" fill="#38bdf8" stroke="#0f172a" strokeWidth="3" />
          <rect x={776 + sway2 * 0.4} y="954" width="22" height="106" rx="4" fill="#38bdf8" stroke="#0f172a" strokeWidth="3" />
        </g>

        {/* Engineering Labels */}
        <rect x="355" y="885" width="370" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
        <text x="540" y="913" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
          SKYBRIDGE 170 M (LANTAI 41 &amp; 42)
        </text>
        <rect x="375" y="1370" width="330" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="540" y="1398" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
          SENDI ENGSEL BOLA &amp; SAMBUNGAN GESER
        </text>
      </svg>

      {/* Structural Dynamics Engineers */}
      <EngineerFigure x={190} scale={0.15} pose="point_forward" face="determined" />
      <EngineerFigure x={890} scale={0.15} pose="proud" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="REKAYASA JEMBATAN LANGIT"
          title="SKYBRIDGE 170 M ANTI-KAKU"
          chips={[
            { label: "KETINGGIAN", value: "170 Meter (Lt 41–42)" },
            { label: "SAMBUNGAN", value: "Engsel Bola & Geser", color: "#38bdf8" },
            { label: "KEUNTUNGAN", value: "Aman Ikuti Goyangan Angin", color: "#facc15" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: PEMELIHARAAN MODERN BAJA TAHAN KARAT, KACA & KLCC AVENUE
// ----------------------------------------------------------------------------
const Scene6ModernMaintenanceKlcc: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const gondolaY = interpolate(Math.sin(frame * 0.04), [-1, 1], [1050, 1460]);
  const car1X = ((frame * 5.2 + 90) % 1300) - 120;
  const car2X = ((frame * 3.8 + 640) % 1300) - 120;
  const wheelRot = frame * 18;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <KlccBackdrop eveningGlow />

        <SteppedPetronasTower cx={340} baseY={1645} spireTopY={700} highlightGlass />
        <SteppedPetronasTower cx={740} baseY={1645} spireTopY={700} highlightGlass />

        {/* Glowing Skybridge + Active Bearing Check */}
        <line x1="418" y1="1365" x2="540" y2="1252" stroke="#e2e8f0" strokeWidth="8" />
        <line x1="662" y1="1365" x2="540" y2="1252" stroke="#e2e8f0" strokeWidth="8" />
        <rect x="415" y="1215" width="250" height="36" rx="4" fill="#f8fafc" stroke="#38bdf8" strokeWidth="3.5" />
        <circle cx="540" cy="1252" r="10" fill="#4ade80" />

        {/* Active Facade Glass Cleaning & Steel Inspection Gondola */}
        <g transform={`translate(285, ${gondolaY})`}>
          <line x1="20" y1={720 - gondolaY} x2="20" y2="0" stroke="#facc15" strokeWidth="2" />
          <rect x="0" y="0" width="44" height="22" rx="4" fill="#facc15" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="-220" y="-12" width="205" height="36" rx="8" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="-117" y="11" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#38bdf8">
            PERAWATAN KACA &amp; BAJA
          </text>
        </g>

        {/* Forward-Facing City Cars Driving Along Jalan Ampang / KLCC Avenue (Y = 1650..1710) */}
        <rect x="0" y="1645" width="1080" height="65" fill="#334155" />
        <line x1="0" y1="1678" x2="1080" y2="1678" stroke="#fef08a" strokeWidth="3" strokeDasharray="24 20" />
        {[
          { x: car1X, col: "#38bdf8" },
          { x: car2X, col: "#facc15" },
        ].map((car, idx) => (
          <g key={`kcar-${idx}`} transform={`translate(${car.x}, 1664)`}>
            <path d="M 2 18 L 10 6 L 44 6 L 62 16 L 74 18 L 74 28 L 2 28 Z" fill={car.col} stroke="#0f172a" strokeWidth="2.5" />
            <rect x="68" y="19" width="7" height="5" fill="#fef08a" />
            <g transform={`translate(18, 28) rotate(${wheelRot})`}>
              <circle cx="0" cy="0" r="6" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.5" />
            </g>
            <g transform={`translate(56, 28) rotate(${wheelRot})`}>
              <circle cx="0" cy="0" r="6" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.5" />
            </g>
          </g>
        ))}
      </svg>

      {/* Engineers on KLCC Observation Terrace */}
      <EngineerFigure x={175} scale={0.15} pose="proud" face="confident" />
      <EngineerFigure x={905} scale={0.15} pose="point_forward" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="PEMELIHARAAN BERKELANJUTAN"
          title="MENJAGA IKON KEMBAR ASIA"
          chips={[
            { label: "FASAD MENARA", value: "Panel Kaca & Stainless" },
            { label: "SKYBRIDGE", value: "Pelumasan Sendi Engsel", color: "#38bdf8" },
            { label: "STATUS", value: "Gagah Mempesona", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN COMPOSITION
// ----------------------------------------------------------------------------
export const PetronasTwinTowersExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={15} sfx="stamp" durationInFrames={60} volume={0.48} />
      <SceneSfxCue from={1175} sfx="construction" durationInFrames={130} volume={0.5} />
      <SceneSfxCue from={1555} sfx="stamp" durationInFrames={60} volume={0.45} />
      <VehicleSfxCue from={1940} kind="car_pass" durationInFrames={95} volume={0.46} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/petronas_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="IKON PENCAKAR LANGIT"
      badgeTitle="MENARA PETRONAS"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1IconicTowersOverview />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2RubElHizbGeometry />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3GeologyShift60m />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4DeepPilesAndConcrete />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5FlexibleSkybridge />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6ModernMaintenanceKlcc />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
