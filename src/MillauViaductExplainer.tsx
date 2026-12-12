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
import subtitleData from "../content/jembatan-millau/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 343; // 0..343
const SCENE_2_START = 343;
const SCENE_2_DUR = 361; // 343..704
const SCENE_3_START = 704;
const SCENE_3_DUR = 355; // 704..1059
const SCENE_4_START = 1059;
const SCENE_4_DUR = 291; // 1059..1350
const SCENE_5_START = 1350;
const SCENE_5_DUR = 316; // 1350..1666
const SCENE_6_START = 1666;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1666..2035

// ----------------------------------------------------------------------------
// SHARED TARN GORGE ATMOSPHERIC VALLEY BACKDROP + COMPACT TERRACE FLOOR (Y>=1710)
// ----------------------------------------------------------------------------
const TarnValleyBackdrop: React.FC<{ dusk?: boolean }> = ({ dusk = false }) => {
  const frame = useCurrentFrame();
  const riverFlow = (frame * 1.4) % 90;

  return (
    <g>
      <defs>
        <linearGradient id="millauSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dusk ? "#090f1f" : "#0b1528"} />
          <stop offset="52%" stopColor={dusk ? "#1e293b" : "#162a45"} />
          <stop offset="100%" stopColor={dusk ? "#475569" : "#284b6e"} />
        </linearGradient>
        <linearGradient id="tarnGorgeLeft" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e3a2f" />
          <stop offset="100%" stopColor="#0f231c" />
        </linearGradient>
        <linearGradient id="tarnGorgeRight" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#244235" />
          <stop offset="100%" stopColor="#10251d" />
        </linearGradient>
      </defs>

      {/* Atmospheric Night/Dawn French Sky + Faint Blueprint Grid */}
      <rect x="0" y="0" width="1080" height="1710" fill="url(#millauSky)" />
      {Array.from({ length: 10 }).map((_, idx) => (
        <line
          key={`vg-${idx}`}
          x1={idx * 108}
          y1="0"
          x2={idx * 108}
          y2="1710"
          stroke="rgba(148, 163, 184, 0.06)"
          strokeWidth="1.5"
        />
      ))}
      {Array.from({ length: 14 }).map((_, idx) => (
        <line
          key={`hg-${idx}`}
          x1="0"
          y1={idx * 120}
          x2="1080"
          y2={idx * 120}
          stroke="rgba(148, 163, 184, 0.06)"
          strokeWidth="1.5"
        />
      ))}

      {/* Distant Limestone Causses Plateaus */}
      <polygon
        points="0,980 220,915 490,1240 610,1245 860,910 1080,970 1080,1710 0,1710"
        fill="#152638"
      />

      {/* Left & Right Steep Green Tarn Gorge Slopes */}
      <polygon
        points="0,1045 190,1095 455,1560 560,1655 560,1710 0,1710"
        fill="url(#tarnGorgeLeft)"
        stroke="#2f5241"
        strokeWidth="3"
      />
      <polygon
        points="1080,1035 890,1090 615,1555 510,1655 510,1710 1080,1710"
        fill="url(#tarnGorgeRight)"
        stroke="#2f5241"
        strokeWidth="3"
      />

      {/* Winding Turquoise Tarn River at Canyon Floor */}
      <path
        d="M 410 1710 C 460 1630, 585 1615, 535 1545 C 500 1495, 560 1455, 595 1420 L 635 1420 C 605 1465, 565 1500, 610 1555 C 670 1625, 620 1665, 650 1710 Z"
        fill="#0ea5e9"
        opacity="0.72"
      />
      {/* Water Shimmer Lines */}
      <line
        x1="505"
        y1="1645"
        x2="585"
        y2="1645"
        stroke="#bae6fd"
        strokeWidth="3"
        strokeDasharray="18 22"
        strokeDashoffset={-riverFlow}
        opacity="0.7"
      />
      <line
        x1="530"
        y1="1585"
        x2="590"
        y2="1585"
        stroke="#bae6fd"
        strokeWidth="2.5"
        strokeDasharray="14 18"
        strokeDashoffset={-riverFlow}
        opacity="0.65"
      />

      {/* Compact Observation Cliff Terrace Floor (Y = 1710..1920, 210px height) */}
      <rect x="0" y="1710" width="1080" height="210" fill="#1e293b" stroke="#475569" strokeWidth="4" />
      <rect x="0" y="1710" width="1080" height="14" fill="#64748b" />
      {/* Safety Railings along Observation Terrace */}
      <line x1="0" y1="1675" x2="1080" y2="1675" stroke="#94a3b8" strokeWidth="3.5" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <line
          key={`rail-${idx}`}
          x1={45 + idx * 92}
          y1="1675"
          x2={45 + idx * 92}
          y2="1710"
          stroke="#64748b"
          strokeWidth="3"
        />
      ))}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SIGNATURE MILLAU VIADUCT 7-PIER SPLIT-Y CONCRETE + CABLE-STAYED STRUCTURE
// ----------------------------------------------------------------------------
const MillauFullViaduct: React.FC<{
  deckY?: number;
  highlightPierIndex?: number;
  highlightDeck?: boolean;
  nightGlow?: boolean;
}> = ({ deckY = 1090, highlightPierIndex = -1, highlightDeck = false, nightGlow = false }) => {
  // 7 signature Millau piers across canyon (P1..P7), with P2/P3 descending deepest!
  const piers = [
    { x: 145, footingY: 1320, label: "P1" },
    { x: 280, footingY: 1640, label: "P2" }, // P2 = Tallest 245m concrete pier + 87m spire = 343m!
    { x: 415, footingY: 1615, label: "P3" },
    { x: 550, footingY: 1560, label: "P4" },
    { x: 685, footingY: 1485, label: "P5" },
    { x: 820, footingY: 1385, label: "P6" },
    { x: 955, footingY: 1265, label: "P7" },
  ];

  const spireHeight = 250; // Slender 87m pylon rising smoothly above deck (peak ~840, well clear of CoverBadge)

  return (
    <g>
      {/* 7 Split-Y Concrete Piers (signature Virlogeux bifurcated concrete legs) */}
      {piers.map((p, idx) => {
        const splitY = deckY + 125;
        const isHi = idx === highlightPierIndex;
        const concreteFill = isHi ? "#fef08a" : "#cbd5e1";
        const strokeCol = isHi ? "#eab308" : "#334155";
        const spireTopY = deckY - spireHeight;

        return (
          <g key={p.label}>
            {/* Lower single concrete shaft */}
            <polygon
              points={`${p.x - 16},${p.footingY} ${p.x + 16},${p.footingY} ${p.x + 11},${splitY} ${p.x - 11},${splitY}`}
              fill={concreteFill}
              stroke={strokeCol}
              strokeWidth="2.5"
            />
            {/* Upper signature Split-Y fork legs */}
            <polygon
              points={`${p.x - 11},${splitY} ${p.x - 3},${splitY} ${p.x - 9},${deckY + 14} ${p.x - 19},${deckY + 14}`}
              fill={concreteFill}
              stroke={strokeCol}
              strokeWidth="2"
            />
            <polygon
              points={`${p.x + 3},${splitY} ${p.x + 11},${splitY} ${p.x + 19},${deckY + 14} ${p.x + 9},${deckY + 14}`}
              fill={concreteFill}
              stroke={strokeCol}
              strokeWidth="2"
            />
            {/* Footing Pad */}
            <rect x={p.x - 24} y={p.footingY - 8} width="48" height="14" rx="3" fill="#64748b" stroke="#0f172a" strokeWidth="2" />

            {/* White Steel Inverted-V Cable-Stayed Pylon above deck */}
            <polygon
              points={`${p.x - 12},${deckY} ${p.x + 12},${deckY} ${p.x},${spireTopY}`}
              fill="#f8fafc"
              stroke={isHi ? "#facc15" : "#475569"}
              strokeWidth="2.5"
            />
            {/* Aviation Beacons at Spire Peak */}
            <circle cx={p.x} cy={spireTopY} r="3.5" fill={nightGlow ? "#ef4444" : "#facc15"} />

            {/* 11 Pairs of Semi-Fan Steel Stay Cables (7 crisp rays per side) */}
            {Array.from({ length: 7 }).map((_, cIdx) => {
              const anchorY = spireTopY + 32 + cIdx * 24;
              const reachX = 24 + cIdx * 8.5;
              return (
                <g key={`${p.label}-c-${cIdx}`}>
                  <line
                    x1={p.x - 3}
                    y1={anchorY}
                    x2={p.x - reachX}
                    y2={deckY}
                    stroke={nightGlow ? "rgba(186, 230, 253, 0.8)" : "rgba(226, 232, 240, 0.72)"}
                    strokeWidth="1.6"
                  />
                  <line
                    x1={p.x + 3}
                    y1={anchorY}
                    x2={p.x + reachX}
                    y2={deckY}
                    stroke={nightGlow ? "rgba(186, 230, 253, 0.8)" : "rgba(226, 232, 240, 0.72)"}
                    strokeWidth="1.6"
                  />
                </g>
              );
            })}
          </g>
        );
      })}

      {/* 2.46 km Aerodynamic Steel Box-Girder Deck */}
      <polygon
        points={`0,${deckY - 4} 1080,${deckY - 4} 1080,${deckY + 14} 0,${deckY + 14}`}
        fill={highlightDeck ? "#fef08a" : "#e2e8f0"}
        stroke="#0f172a"
        strokeWidth="3"
      />
      <line
        x1="0"
        y1={deckY - 4}
        x2="1080"
        y2={deckY - 4}
        stroke={nightGlow ? "#fde047" : "#38bdf8"}
        strokeWidth="2.5"
      />
    </g>
  );
};

// ----------------------------------------------------------------------------
// FORWARD-FACING HIGHWAY VEHICLES ON VIADUCT DECK (Facing Right === Moving Right)
// ----------------------------------------------------------------------------
const ViaductCars: React.FC<{ deckY: number; scale?: number }> = ({
  deckY,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const cars = [
    { speed: 4.2, offset: 80, color: "#ef4444" },
    { speed: 3.1, offset: 420, color: "#38bdf8" },
    { speed: 4.8, offset: 780, color: "#facc15" },
  ];

  return (
    <g>
      {cars.map((car, idx) => {
        const x = ((frame * car.speed + car.offset) % 1240) - 80;
        const rot = frame * car.speed * 6;
        return (
          <g key={`car-${idx}`} transform={`translate(${x}, ${deckY - 17 * scale}) scale(${scale})`}>
            {/* Sedan Facing STRICTLY RIGHT */}
            <path
              d="M 2 14 L 8 6 L 26 6 L 34 12 L 42 13 L 42 18 L 2 18 Z"
              fill={car.color}
              stroke="#0f172a"
              strokeWidth="1.8"
            />
            <polygon points="10,8 25,8 31,12 10,12" fill="#e0f2fe" />
            <rect x="39" y="13" width="4" height="3.5" fill="#fef08a" />
            <g transform={`translate(11, 18) rotate(${rot})`}>
              <circle cx="0" cy="0" r="4" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1" />
            </g>
            <g transform={`translate(33, 18) rotate(${rot})`}>
              <circle cx="0" cy="0" r="4" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1" />
            </g>
          </g>
        );
      })}
    </g>
  );
};

// ----------------------------------------------------------------------------
// PROPORTIONAL STICKMAN WORKER PLACEMENT HELPER (scale <= 0.16, feet on Y=1710)
// ----------------------------------------------------------------------------
const CliffEngineer: React.FC<{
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
  const height = 1600 * scale;
  const width = 1000 * scale;
  return (
    <div
      style={{
        position: "absolute",
        left: x - width / 2,
        top: footY - height,
        pointerEvents: "none",
      }}
    >
      <Stickman
        scale={scale}
        pose={pose}
        face={face}
        accessory="hard_hat"
        prop="none"
        flipX={flipX}
      />
    </div>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: DIRESMIKAN 2004 — JEMBATAN TERTINGGI DI DUNIA (343 METER)
// ----------------------------------------------------------------------------
const Scene1InaugurationRecord: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed pop so frames 0..57 behind CoverBadge remain 100% clear
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const rulerProgress = interpolate(frame, [70, 175], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <TarnValleyBackdrop />
        <MillauFullViaduct deckY={1085} highlightPierIndex={1} />
        <ViaductCars deckY={1085} scale={0.95} />

        {/* Architectural Blueprint Height Dimension on Pier P2 (343 m) */}
        <g opacity={rulerProgress}>
          <line x1="230" y1="835" x2="230" y2={835 + 805 * rulerProgress} stroke="#facc15" strokeWidth="3.5" strokeDasharray="8 6" />
          <line x1="214" y1="835" x2="246" y2="835" stroke="#facc15" strokeWidth="3.5" />
          <line x1="214" y1="1640" x2="246" y2="1640" stroke="#facc15" strokeWidth="3.5" />
          <rect x="65" y="1145" width="152" height="60" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="3" />
          <text x="141" y="1172" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#facc15">
            343 METER
          </text>
          <text x="141" y="1194" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#e2e8f0">
            PILAR P2 TERTINGGI
          </text>
        </g>
      </svg>

      {/* Proportional Engineers on Cliff Terrace */}
      <CliffEngineer x={175} scale={0.15} pose="point_forward" face="confident" />
      <CliffEngineer x={895} scale={0.15} pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card (appears cleanly after CoverBadge docks) */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <g opacity={interpolate(frame, [56, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <TimeForgeTopInfoCard
            category="REKAYASA JEMBATAN DUNIA"
            title="MILLAU VIADUCT (PRANCIS, 2004)"
            chips={[
              { label: "LOKASI", value: "Lembah Sungai Tarn" },
              { label: "TINGGI PUNCAK", value: "343 Meter", color: "#facc15" },
              { label: "STATUS", value: "Rekor Tertinggi Dunia", color: "#38bdf8" },
            ]}
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: LEBIH TINGGI DARI MENARA EIFFEL & LAUTAN AWAN AVEYRON
// ----------------------------------------------------------------------------
const Scene2EiffelAndClouds: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const cloudDrift1 = (frame * 0.9) % 240;
  const cloudDrift2 = -(frame * 0.7) % 220;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <TarnValleyBackdrop />

        {/* Real-World Open-Air Scale Comparison on Same Ground Datum Y = 1605 */}
        {/* Eiffel Tower Silhouette (330m) anchored at X = 215 */}
        <g opacity="0.88">
          <path
            d="M 135 1605 C 175 1475, 195 1300, 205 1105 L 210 855 L 220 855 L 225 1105 C 235 1300, 255 1475, 295 1605 L 258 1605 C 242 1530, 188 1530, 172 1605 Z"
            fill="rgba(51, 65, 85, 0.75)"
            stroke="#94a3b8"
            strokeWidth="3"
          />
          {/* Eiffel horizontal platform decks */}
          <rect x="172" y="1430" width="86" height="10" fill="#94a3b8" />
          <rect x="186" y="1290" width="58" height="9" fill="#94a3b8" />
          <rect x="200" y="1080" width="30" height="8" fill="#94a3b8" />
          <line x1="160" y1="855" x2="290" y2="855" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="6 6" />
          <rect x="95" y="795" width="165" height="44" rx="8" fill="rgba(15, 23, 42, 0.88)" stroke="#94a3b8" strokeWidth="2" />
          <text x="177" y="822" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#e2e8f0">
            EIFFEL • 330 M
          </text>
        </g>

        {/* Millau Pier P2 (343m) rising right beside it on the same baseline! */}
        <MillauFullViaduct deckY={1060} highlightPierIndex={2} />

        {/* Lower Sea of Aveyron Valley Clouds Floating BELOW Bridge Deck (Y = 1230..1460) */}
        <g transform={`translate(${cloudDrift1 - 80}, 0)`} opacity="0.72">
          <ellipse cx="160" cy="1310" rx="220" ry="52" fill="#f8fafc" />
          <ellipse cx="470" cy="1340" rx="260" ry="62" fill="#e2e8f0" />
          <ellipse cx="830" cy="1295" rx="240" ry="54" fill="#f8fafc" />
          <ellipse cx="1090" cy="1335" rx="220" ry="50" fill="#e2e8f0" />
        </g>
        <g transform={`translate(${cloudDrift2 + 40}, 0)`} opacity="0.62">
          <ellipse cx="260" cy="1410" rx="250" ry="56" fill="#cbd5e1" />
          <ellipse cx="640" cy="1430" rx="280" ry="64" fill="#f1f5f9" />
          <ellipse cx="970" cy="1395" rx="240" ry="52" fill="#cbd5e1" />
        </g>

        {/* Highway Traffic Floating Above the Cloud Layer */}
        <ViaductCars deckY={1060} scale={1} />

        {/* Height Apex Comparison Callout (+13m higher than Eiffel!) */}
        <line x1="415" y1="810" x2="215" y2="810" stroke="#facc15" strokeWidth="3" strokeDasharray="8 6" />
        <rect x="440" y="742" width="215" height="52" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="3" />
        <text x="547" y="766" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
          MILLAU • 343 M
        </text>
        <text x="547" y="786" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#38bdf8">
          +13 M LEBIH TINGGI
        </text>
      </svg>

      {/* Proportional Engineers / Spectators on Observation Terrace */}
      <CliffEngineer x={145} scale={0.15} pose="shocked" face="shocked" />
      <CliffEngineer x={885} scale={0.15} pose="point_forward" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <TimeForgeTopInfoCard
          category="PERBANDINGAN SKALA REAL"
          title="JALAN RAYA DI ATAS LAUTAN AWAN"
          chips={[
            { label: "MENARA EIFFEL", value: "330 Meter" },
            { label: "MILLAU P2", value: "343 Meter (+13m)", color: "#facc15" },
            { label: "FENOMENA", value: "Lintas Kabut Tarn", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: 7 PILAR BETON SUPER RAMPING (245 M) & GELAGAR BAJA 2,46 KM
// ----------------------------------------------------------------------------
const Scene3SevenPiersAndSpan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const riseProgress = interpolate(frame, [20, 210], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pierLabels = [
    { x: 145, h: "94m", id: "P1" },
    { x: 280, h: "245m", id: "P2" },
    { x: 415, h: "221m", id: "P3" },
    { x: 550, h: "144m", id: "P4" },
    { x: 685, h: "136m", id: "P5" },
    { x: 820, h: "112m", id: "P6" },
    { x: 955, h: "78m", id: "P7" },
  ];

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <TarnValleyBackdrop />
        <MillauFullViaduct deckY={1095} highlightDeck />

        {/* Animated Construction Tower Crane beside Pier P2 */}
        <g transform={`translate(328, ${1615 - 610 * riseProgress})`}>
          <line x1="0" y1="0" x2="0" y2={610 * riseProgress} stroke="#eab308" strokeWidth="6" />
          <line x1="-58" y1="0" x2="82" y2="0" stroke="#facc15" strokeWidth="6" />
          <line x1="0" y1="-26" x2="64" y2="0" stroke="#fde047" strokeWidth="2.5" />
          <line x1="-45" y1="0" x2="0" y2="-26" stroke="#fde047" strokeWidth="2.5" />
        </g>

        {/* Span Blueprint Dimension across Full 2.46 km */}
        <line x1="18" y1="985" x2="1062" y2="985" stroke="#38bdf8" strokeWidth="4" />
        <line x1="18" y1="965" x2="18" y2="1005" stroke="#38bdf8" strokeWidth="4" />
        <line x1="1062" y1="965" x2="1062" y2="1005" stroke="#38bdf8" strokeWidth="4" />
        <rect x="385" y="956" width="310" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3" />
        <text x="540" y="984" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#38bdf8">
          GELAGAR BAJA • 2,46 KM (8 BENTANG)
        </text>

        {/* Pier Depth Tags (P1..P7) */}
        {pierLabels.map((pl) => (
          <g key={pl.id} transform={`translate(${pl.x}, 1170)`}>
            <rect x="-32" y="-14" width="64" height="36" rx="8" fill="rgba(15, 23, 42, 0.9)" stroke={pl.id === "P2" ? "#facc15" : "#64748b"} strokeWidth="2" />
            <text x="0" y="4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill={pl.id === "P2" ? "#facc15" : "#f8fafc"}>
              {pl.id} • {pl.h}
            </text>
          </g>
        ))}
      </svg>

      {/* Site Construction Crew on Cliff Terrace */}
      <CliffEngineer x={190} scale={0.15} pose="proud" face="determined" />
      <CliffEngineer x={300} scale={0.14} pose="point_forward" face="confident" />
      <CliffEngineer x={850} scale={0.15} pose="proud" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <TimeForgeTopInfoCard
          category="STRUKTUR UTAMA"
          title="7 PILAR BETON & DEK 2,46 KM"
          chips={[
            { label: "PILAR BETON", value: "7 Pilar Split-Y" },
            { label: "PILAR KE-2 (P2)", value: "245 Meter Beton", color: "#facc15" },
            { label: "PANJANG DEK", value: "2,46 Kilometer", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: TEKNIK INCREMENTAL LAUNCHING — DONGKAK HIDROLIK BERPANDU GPS
// ----------------------------------------------------------------------------
const Scene4IncrementalLaunching: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Dual steel box-girder halves launched slowly from North & South plateaus to meet at center!
  const leftDeckRightEdge = interpolate(frame, [10, 235], [220, 532], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightDeckLeftEdge = interpolate(frame, [10, 235], [860, 548], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const jackCycle = Math.sin(frame * 0.35) * 8;
  const gpsPulse = 0.45 + Math.sin(frame * 0.25) * 0.4;
  const deckY = 1090;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <TarnValleyBackdrop />

        {/* Standing Concrete Y-Piers & Temporary Red Launching Towers waiting under deck */}
        {[200, 380, 540, 700, 880].map((px, idx) => (
          <g key={`lp-${idx}`}>
            <rect x={px - 15} y={deckY + 26} width="30" height={1580 - deckY} fill="#cbd5e1" stroke="#334155" strokeWidth="2.5" />
            {/* Hydraulic Sliding Skate Bearings on Pier Cap */}
            <rect x={px - 24} y={deckY + 14} width="48" height="14" rx="3" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
            {/* Temporary Red Auxiliary Launching Tower between deep spans */}
            {idx === 1 || idx === 3 ? (
              <rect
                x={px - 6}
                y={deckY + 26}
                width="12"
                height="210"
                fill="none"
                stroke="#f97316"
                strokeWidth="3"
                strokeDasharray="10 6"
              />
            ) : null}
          </g>
        ))}

        {/* LEFT Steel Box-Girder + Tapered Launching Nose pushing RIGHT */}
        <g>
          <rect
            x="0"
            y={deckY - 6}
            width={Math.max(40, leftDeckRightEdge - 36)}
            height="20"
            fill="#94a3b8"
            stroke="#0f172a"
            strokeWidth="3"
          />
          <polygon
            points={`${leftDeckRightEdge - 36},${deckY - 6} ${leftDeckRightEdge},${deckY + 4} ${leftDeckRightEdge},${deckY + 14} ${leftDeckRightEdge - 36},${deckY + 14}`}
            fill="#facc15"
            stroke="#0f172a"
            strokeWidth="2.5"
          />
          {/* Left Abutment Hydraulic Pusher Jack */}
          <rect x={30 + jackCycle} y={deckY - 24} width="64" height="18" rx="4" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.5" />
          <text x="64" y={deckY - 34} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fca5a5">
            HIDROLIK →
          </text>
        </g>

        {/* RIGHT Steel Box-Girder + Tapered Launching Nose pushing LEFT */}
        <g>
          <rect
            x={rightDeckLeftEdge + 36}
            y={deckY - 6}
            width={Math.max(40, 1080 - (rightDeckLeftEdge + 36))}
            height="20"
            fill="#94a3b8"
            stroke="#0f172a"
            strokeWidth="3"
          />
          <polygon
            points={`${rightDeckLeftEdge + 36},${deckY - 6} ${rightDeckLeftEdge},${deckY + 4} ${rightDeckLeftEdge},${deckY + 14} ${rightDeckLeftEdge + 36},${deckY + 14}`}
            fill="#facc15"
            stroke="#0f172a"
            strokeWidth="2.5"
          />
          {/* Right Abutment Hydraulic Pusher Jack */}
          <rect x={986 - jackCycle} y={deckY - 24} width="64" height="18" rx="4" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.5" />
          <text x="1014" y={deckY - 34} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fca5a5">
            ← HIDROLIK
          </text>
        </g>

        {/* GPS Satellite Precision Alignment Beam above Center Join */}
        <g transform="translate(540, 620)">
          <rect x="-24" y="-14" width="48" height="28" rx="6" fill="#38bdf8" stroke="#0f172a" strokeWidth="3" />
          <rect x="-70" y="-8" width="42" height="16" rx="2" fill="#0284c7" stroke="#bae6fd" strokeWidth="2" />
          <rect x="28" y="-8" width="42" height="16" rx="2" fill="#0284c7" stroke="#bae6fd" strokeWidth="2" />
          {/* Precision Laser/GPS Cone down to Deck Meeting Point */}
          <line x1="0" y1="18" x2="0" y2={deckY - 625} stroke="#38bdf8" strokeWidth="3" strokeDasharray="10 8" opacity={gpsPulse} />
          <circle cx="0" cy={deckY - 620} r={22 + gpsPulse * 12} fill="none" stroke="#facc15" strokeWidth="3" opacity={gpsPulse} />
          <rect x="-126" y="-66" width="252" height="36" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="-42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
            PANDUAN GPS ±1 MM
          </text>
        </g>
      </svg>

      {/* Hydraulic Control Engineers on Observation Terrace */}
      <CliffEngineer x={230} scale={0.15} pose="point_forward" face="determined" />
      <CliffEngineer x={540} scale={0.15} pose="proud" face="confident" />
      <CliffEngineer x={850} scale={0.15} pose="point_forward" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <TimeForgeTopInfoCard
          category="METODE KONSTRUKSI UNIK"
          title="INCREMENTAL LAUNCHING (2 ARAH)"
          chips={[
            { label: "PENGGERAK", value: "Dongkrak Hidrolik" },
            { label: "NAVIGASI", value: "Sinyal Satelit GPS", color: "#38bdf8" },
            { label: "PERAKITAN", value: "Dari Kedua Ujung Bukit", color: "#facc15" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: POLA Y TERBALIK, 11 PASANG KABEL & PENAHAN ANGIN EKSTREM
// ----------------------------------------------------------------------------
const Scene5CableStayedAndWind: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const windFlowOffset = (frame * 6.5) % 140;
  const centerX = 540;
  const deckY = 1185;
  const pylonPeakY = 635;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <TarnValleyBackdrop />

        {/* Close-Up Inverted-Y Pier Below Deck */}
        <polygon
          points={`${centerX - 38},1710 ${centerX + 38},1710 ${centerX + 26},1440 ${centerX - 26},1440`}
          fill="#cbd5e1"
          stroke="#334155"
          strokeWidth="3.5"
        />
        <polygon
          points={`${centerX - 26},1440 ${centerX - 8},1440 ${centerX - 22},${deckY + 28} ${centerX - 42},${deckY + 28}`}
          fill="#cbd5e1"
          stroke="#334155"
          strokeWidth="3"
        />
        <polygon
          points={`${centerX + 8},1440 ${centerX + 26},1440 ${centerX + 42},${deckY + 28} ${centerX + 22},${deckY + 28}`}
          fill="#cbd5e1"
          stroke="#334155"
          strokeWidth="3"
        />

        {/* Monumental White Steel Pylon with Split Base (Inverted-Y Profile!) */}
        <polygon
          points={`${centerX - 34},${deckY} ${centerX + 34},${deckY} ${centerX},${pylonPeakY}`}
          fill="#f8fafc"
          stroke="#0f172a"
          strokeWidth="4"
        />
        <polygon
          points={`${centerX - 10},${deckY} ${centerX + 10},${deckY} ${centerX},${deckY - 125}`}
          fill="#162a45"
          stroke="#334155"
          strokeWidth="2.5"
        />

        {/* 11 Pairs of High-Tension Stay Cables on Each Side */}
        {Array.from({ length: 11 }).map((_, idx) => {
          const anchorY = pylonPeakY + 55 + idx * 32;
          const reachX = 85 + idx * 41;
          return (
            <g key={`c11-${idx}`}>
              <line
                x1={centerX - 6}
                y1={anchorY}
                x2={centerX - reachX}
                y2={deckY - 6}
                stroke="#e0f2fe"
                strokeWidth="2.8"
              />
              <line
                x1={centerX + 6}
                y1={anchorY}
                x2={centerX + reachX}
                y2={deckY - 6}
                stroke="#e0f2fe"
                strokeWidth="2.8"
              />
              {/* Cable Damper Sleeve at Deck Anchor */}
              <rect x={centerX - reachX - 3} y={deckY - 22} width="6" height="16" fill="#facc15" />
              <rect x={centerX + reachX - 3} y={deckY - 22} width="6" height="16" fill="#facc15" />
            </g>
          );
        })}

        {/* Aerodynamic Trapezoidal Steel Box-Girder Deck + Transparent Wind Screens */}
        <polygon
          points={`0,${deckY - 8} 1080,${deckY - 8} 1055,${deckY + 28} 25,${deckY + 28}`}
          fill="#e2e8f0"
          stroke="#0f172a"
          strokeWidth="3.5"
        />
        {/* Curved Transparent Windbreak Panels reducing crosswind by 50% */}
        <rect
          x="0"
          y={deckY - 34}
          width="1080"
          height="26"
          fill="rgba(56, 189, 248, 0.25)"
          stroke="#38bdf8"
          strokeWidth="2.5"
        />

        {/* Forward-Facing Vehicles Protected Behind Windbreak */}
        <ViaductCars deckY={deckY - 8} scale={1.25} />

        {/* Dynamic Aerodynamic Valley Wind Streamlines Deflected Over & Under Deck */}
        {[-120, -45, 55, 110].map((dy, wIdx) => (
          <path
            key={`wind-${wIdx}`}
            d={`M ${-60 + windFlowOffset} ${deckY + dy} Q 340 ${deckY + dy - (dy < 0 ? 55 : -35)} 740 ${deckY + dy - (dy < 0 ? 35 : -25)} T 1140 ${deckY + dy}`}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3.5"
            strokeDasharray="36 24"
            opacity="0.72"
          />
        ))}
        <rect x="65" y="1010" width="235" height="44" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="182" y="1037" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
          ALIRAN ANGIN DIPECAH →
        </text>
      </svg>

      {/* Aerodynamics & Cable Inspection Engineers */}
      <CliffEngineer x={250} scale={0.15} pose="point_forward" face="determined" />
      <CliffEngineer x={795} scale={0.15} pose="proud" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <TimeForgeTopInfoCard
          category="AERODINAMIKA & KABEL"
          title="11 PASANG KABEL & PENAHAN ANGIN"
          chips={[
            { label: "POLA MENARA", value: "Y Terbalik (Cable-Stayed)" },
            { label: "KABEL PENAHAN", value: "11 Pasang Per Menara", color: "#facc15" },
            { label: "PROTEKSI", value: "Layar Penahan Angin", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: SENSOR ANGIN REAL-TIME, LASER REGANGAN & PEMELIHARAAN MODERN
// ----------------------------------------------------------------------------
const Scene6SensorsAndMaintenance: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const anemometerSpin = frame * 18;
  const gondolaX = interpolate(Math.sin(frame * 0.03), [-1, 1], [310, 770]);
  const signalRing = interpolate(frame % 75, [0, 75], [8, 46]);
  const signalOp = interpolate(frame % 75, [0, 75], [0.9, 0]);
  const deckY = 1090;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <TarnValleyBackdrop dusk />
        <MillauFullViaduct deckY={deckY} nightGlow />
        <ViaductCars deckY={deckY} scale={1.05} />

        {/* Live Wind Anemometer Tower on Deck (P2) */}
        <g transform={`translate(280, ${deckY - 68})`}>
          <line x1="0" y1="0" x2="0" y2="68" stroke="#facc15" strokeWidth="4" />
          <g transform={`rotate(${anemometerSpin})`}>
            <line x1="-18" y1="0" x2="18" y2="0" stroke="#f8fafc" strokeWidth="3" />
            <circle cx="-18" cy="0" r="5" fill="#38bdf8" />
            <circle cx="18" cy="0" r="5" fill="#38bdf8" />
          </g>
          {/* Live Telemetry Pulse Rings */}
          <circle cx="0" cy="0" r={signalRing} fill="none" stroke="#38bdf8" strokeWidth="2.5" opacity={signalOp} />
          <rect x="-92" y="-66" width="184" height="44" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="-46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#38bdf8">
            SENSOR ANGIN: AKTIF
          </text>
          <text x="0" y="-29" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="800" fill="#e2e8f0">
            REAL-TIME TELEMETRI
          </text>
        </g>

        {/* Laser Strain Sensor + Pulsing Check on Spire P4 */}
        <g transform={`translate(550, ${deckY - 120})`}>
          <line x1="0" y1="-85" x2="0" y2="115" stroke="#22c55e" strokeWidth="2.5" strokeDasharray="6 6" />
          <circle cx="0" cy="-25" r="8" fill="#22c55e" />
          <rect x="-95" y="-128" width="190" height="40" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#22c55e" strokeWidth="2.5" />
          <text x="0" y="-103" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#4ade80">
            REGANGAN LASER: AMAN
          </text>
        </g>

        {/* Mobile Under-Deck Maintenance Inspection Gondola */}
        <g transform={`translate(${gondolaX}, ${deckY + 14})`}>
          <rect x="-26" y="0" width="52" height="24" rx="5" fill="#facc15" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="-78" y="32" width="156" height="30" rx="8" fill="rgba(15, 23, 42, 0.9)" stroke="#facc15" strokeWidth="2" />
          <text x="0" y="51" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#facc15">
            INSPEKSI ANTI-KOROSI
          </text>
        </g>
      </svg>

      {/* Proportional Engineers Monitoring Modern Millau Viaduct */}
      <CliffEngineer x={195} scale={0.15} pose="proud" face="confident" />
      <CliffEngineer x={540} scale={0.15} pose="point_forward" face="confident" />
      <CliffEngineer x={885} scale={0.15} pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <TimeForgeTopInfoCard
          category="PEMELIHARAAN MODERN"
          title="SENSOR ANGIN & INSPEKSI KABEL"
          chips={[
            { label: "ARSITEK & INSINYUR", value: "Foster & Virlogeux" },
            { label: "PEMANTAUAN", value: "Sensor Angin & Laser", color: "#38bdf8" },
            { label: "KETAHANAN", value: "Anti-Korosi 120 Thn", color: "#4ade80" },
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
export const MillauViaductExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={15} sfx="stamp" durationInFrames={60} volume={0.48} />
      <VehicleSfxCue from={460} kind="car_pass" durationInFrames={84} volume={0.48} />
      <SceneSfxCue from={760} sfx="construction" durationInFrames={95} volume={0.44} />
      <SceneSfxCue from={1080} sfx="construction" durationInFrames={105} volume={0.55} />
      <SceneSfxCue from={1195} sfx="stamp" durationInFrames={55} volume={0.48} />
      <SceneSfxCue from={1720} sfx="stamp" durationInFrames={65} volume={0.5} />
      <VehicleSfxCue from={1810} kind="car_pass" durationInFrames={90} volume={0.45} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/millau_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="REKAYASA JEMBATAN DUNIA"
      badgeTitle="JEMBATAN MILLAU"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1InaugurationRecord />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2EiffelAndClouds />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3SevenPiersAndSpan />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4IncrementalLaunching />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5CableStayedAndWind />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6SensorsAndMaintenance />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
