import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Series,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  computeSeismicSimulation,
  KineticWord,
  SceneSfxCue,
  SeismicFaultWave,
  SpeedLines,
  Stickman,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
  VehicleSfxCue,
} from "./components/timeforge";
import kineticSubtitlesData from "../content/jembatan-cisomang/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 2179; // 71.62s @ 30 FPS

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// REUSABLE PRIANGAN VALLEY GORGE + SUNGAI CISOMANG TOPOGRAPHY (FULL CANVAS)
// ============================================================================
const CisomangValleyTerrain: React.FC<{
  riverY?: number;
  cliffTone?: string;
}> = ({ riverY = 1555, cliffTone = "#15803d" }) => (
  <g>
    {/* Distant Misty Priangan Mountain Ridge */}
    <path
      d="M 0 1180 Q 220 960 440 1120 T 1080 1050 L 1080 1700 L 0 1700 Z"
      fill="#1e3a5f"
      opacity="0.55"
    />
    {/* Steep Left & Right Canyon Walls Flanking Sungai Cisomang Gorge */}
    <polygon
      points={`0,940 245,980 390,${riverY} 0,${riverY}`}
      fill={cliffTone}
      stroke="#0f172a"
      strokeWidth="5"
    />
    <polygon
      points={`1080,940 835,980 690,${riverY} 1080,${riverY}`}
      fill={cliffTone}
      stroke="#0f172a"
      strokeWidth="5"
    />
    {/* River Cisomang At Deep Gorge Floor */}
    <rect x="0" y={riverY} width="1080" height={1700 - riverY} fill="#0284c7" stroke="#0f172a" strokeWidth="4.5" />
    <text x="540" y={riverY + 68} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#bae6fd">
      🌊 SUNGAI CISOMANG (LEMBAH 100 METER)
    </text>
  </g>
);

// ============================================================================
// REUSABLE PRIANGAN TRAIN & STEAM LOCOMOTIVE (Moves Forward Facing RIGHT)
// ============================================================================
const CisomangTrain: React.FC<{
  x: number;
  y: number;
  era?: "steam_1932" | "modern_2004";
  steamPhase?: number;
}> = ({ x, y, era = "modern_2004", steamPhase = 0 }) => {
  if (era === "steam_1932") {
    return (
      <g transform={`translate(${x}, ${y})`}>
        {/* Passenger Timber Coach Behind */}
        <rect x="-250" y="-44" width="165" height="44" rx="4" fill="#78350f" stroke="#0f172a" strokeWidth="3.5" />
        <rect x="-235" y="-34" width="32" height="18" fill="#fef08a" />
        <rect x="-185" y="-34" width="32" height="18" fill="#fef08a" />
        <rect x="-135" y="-34" width="32" height="18" fill="#fef08a" />
        {/* Heavy Black Dutch 1932 Steam Locomotive Boiler & Cab */}
        <rect x="-78" y="-52" width="145" height="52" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="4" />
        <rect x="-72" y="-70" width="52" height="22" fill="#dc2626" stroke="#0f172a" strokeWidth="3" />
        <rect x="35" y="-82" width="22" height="30" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
        {/* White Steam Puffs Trailing Backwards */}
        {[0, 1, 2].map((sIdx) => {
          const sx = 46 - sIdx * 36 - (steamPhase % 28);
          const sy = -95 - sIdx * 18;
          return <circle key={`st-${sIdx}`} cx={sx} cy={sy} r={14 + sIdx * 6} fill="#f8fafc" opacity={0.8 - sIdx * 0.22} />;
        })}
        {/* Forward Headlight Beam On RIGHT Nose */}
        <rect x="64" y="-32" width="10" height="14" rx="2" fill="#fef08a" />
        <polygon points="74,-25 145,-48 145,-2" fill="#fef08a" opacity="0.28" />
        {[-225, -110, -52, -10, 38].map((wx) => (
          <circle key={`sw-${wx}`} cx={wx} cy="4" r="10" fill="#1e293b" stroke="#facc15" strokeWidth="3" />
        ))}
      </g>
    );
  }

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Modern Priangan Express Passenger Cars */}
      <rect x="-295" y="-44" width="185" height="44" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="3.5" />
      <rect x="-295" y="-18" width="185" height="10" fill="#ea580c" />
      {[-275, -225, -175].map((wx) => (
        <rect key={`mcw-${wx}`} x={wx} y="-36" width="34" height="14" rx="3" fill="#0284c7" />
      ))}
      {/* Aerodynamic Silver-Orange Indonesian Diesel/Express Locomotive Facing RIGHT */}
      <path d="M -100 0 L -100 -46 L 62 -46 L 94 -12 L 94 0 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="4" />
      <path d="M -100 -18 L 88 -18 L 94 0 L -100 0 Z" fill="#0284c7" />
      <polygon points="36,-40 60,-40 80,-20 36,-20" fill="#bae6fd" stroke="#0f172a" strokeWidth="2.5" />
      <rect x="82" y="-12" width="14" height="10" rx="2" fill="#fef08a" />
      <polygon points="96,-7 170,-28 170,12" fill="#fef08a" opacity="0.28" />
      {[-260, -145, -75, 45].map((wx) => (
        <circle key={`mw-${wx}`} cx={wx} cy="4" r="9" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
      ))}
    </g>
  );
};

// ============================================================================
// SCENE 1 (0 - 483f | 483f): JEMBATAN TERTINGGI 100M & JEMBATAN BELANDA 1906
// ============================================================================
const Scene1Tertinggi100MeterDan1906: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const revealTags = interpolate(frame, [52, 74], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const trainX = interpolate(frame, [60, 483], [-160, 1280]);
  const steamPhase = frame * 3;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.14} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="cisomangDawnSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#0c4a6e" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#cisomangDawnSky)" />
        <CisomangValleyTerrain riverY={1555} cliffTone="#15803d" />

        {/* TALL 100-METER CENTRAL IRON-MASONRY PIERS RISING FROM SUNGAI CISOMANG */}
        {[385, 695].map((px) => (
          <g key={`p1906-${px}`}>
            {/* Stepped Dutch Masonry River Plinth */}
            <polygon points={`${px - 42},1560 ${px - 28},1410 ${px + 28},1410 ${px + 42},1560`} fill="#64748b" stroke="#0f172a" strokeWidth="4.5" />
            {/* Tall Tapered Iron Lattice Tower Up To Deck (Y = 935) */}
            <polygon points={`${px - 28},1410 ${px - 18},935 ${px + 18},935 ${px + 28},1410`} fill="#475569" stroke="#0f172a" strokeWidth="4.5" />
            {[1020, 1140, 1260].map((cy) => (
              <line key={`br-${px}-${cy}`} x1={px - 22} y1={cy} x2={px + 22} y2={cy + 90} stroke="#94a3b8" strokeWidth="3" />
            ))}
          </g>
        ))}

        {/* 1906 IRON TRUSS BRIDGE DECK SPANNING CANYON AT Y = 935 */}
        <rect x="0" y="925" width="1080" height="22" fill="#334155" stroke="#0f172a" strokeWidth="4.5" />
        <polygon points="365,925 440,835 640,835 715,925" fill="none" stroke="#94a3b8" strokeWidth="9" />
        {[405, 480, 560, 635].map((tx) => (
          <line key={`tr06-${tx}`} x1={tx} y1="925" x2={tx + 35} y2="835" stroke="#cbd5e1" strokeWidth="5" />
        ))}

        {/* Historic Train Gliding Forward Rightward Across 1906 Viaduct */}
        <CisomangTrain x={trainX} y={922} era="steam_1932" steamPhase={steamPhase} />

        {/* Vertical 100-Meter Height Gauge Along Left Canyon Pier */}
        <g opacity={revealTags}>
          <line x1="295" y1="935" x2="295" y2="1555" stroke="#fde047" strokeWidth="4" strokeDasharray="10 6" />
          <line x1="278" y1="935" x2="312" y2="935" stroke="#fde047" strokeWidth="4.5" />
          <line x1="278" y1="1555" x2="312" y2="1555" stroke="#fde047" strokeWidth="4.5" />
          <rect x="75" y="1165" width="205" height="86" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#fde047" strokeWidth="3.5" />
          <text x="177" y="1203" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fde047">
            📏 ~100 METER
          </text>
          <text x="177" y="1233" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#ffffff">
            Tertinggi Di Indonesia!
          </text>
        </g>

        {/* Era Tag Revealed Below CoverBadge Clearance */}
        <text x="540" y="745" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#fef08a" stroke="#0f172a" strokeWidth="6" paintOrder="stroke" opacity={revealTags}>
          🚂 JEMBATAN BESI PERTAMA BELANDA (TAHUN 1906)
        </text>

        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        <TimeForgeTopInfoCard
          category="JEMBATAN KERETA API TERTINGGI"
          title="JEMBATAN CISOMANG • 100M"
          accentColor="#facc15"
          chips={[
            { label: "LOKASI", value: "PURWAKARTA – BANDUNG BRT", color: "#38bdf8" },
            { label: "TINGGI PILAR", value: "~100 METER (TERTINGGI)", color: "#fde047" },
            { label: "AWAL DIBANGUN", value: "ERA BELANDA • 1906", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Engineers & Priangan Railway Crew Along Valley Terrace */}
      {[
        { x: 115, scale: 0.145, accessory: "colonial_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 245, scale: 0.155, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 835, scale: 0.155, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 965, scale: 0.145, accessory: "colonial_hat" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s1-c-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="confident" />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (483 - 913f | 430f): EVOLUSI 1932 LOKOMOTIF BERAT → RANGKA BAJA 2004
// ============================================================================
const Scene2Evolusi1932DanBajaModern2004: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const isEra2004 = frame >= 215;
  const trainX = isEra2004
    ? interpolate(frame, [215, 430], [-200, 1280])
    : interpolate(frame, [0, 215], [-200, 1280]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.14} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="evoValleySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isEra2004 ? "#0369a1" : "#1e293b"} />
            <stop offset="100%" stopColor={isEra2004 ? "#bae6fd" : "#f59e0b"} />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#evoValleySky)" />
        <CisomangValleyTerrain riverY={1555} cliffTone="#166534" />

        {/* Twin Reinforced Deep Concrete-Steel Viaduct Piers Spanning Across Gorge */}
        {[350, 730].map((px) => (
          <g key={`p32-${px}`}>
            <polygon
              points={`${px - 44},1560 ${px - 22},935 ${px + 22},935 ${px + 44},1560`}
              fill={isEra2004 ? "#cbd5e1" : "#64748b"}
              stroke="#0f172a"
              strokeWidth="5"
            />
            <line x1={px} y1="935" x2={px} y2="1560" stroke="#475569" strokeWidth="3.5" strokeDasharray="16 10" />
          </g>
        ))}

        {/* Era 1932 Heavy Riveted Steel Truss OR Era 2004 Modern Deep Truss Arch Span */}
        {!isEra2004 ? (
          <g>
            <rect x="0" y="925" width="1080" height="28" fill="#1e293b" stroke="#0f172a" strokeWidth="5" />
            <polygon points="325,925 385,810 695,810 755,925" fill="none" stroke="#f59e0b" strokeWidth="11" />
            {[365, 445, 525, 605, 685].map((tx) => (
              <line key={`tr32-${tx}`} x1={tx} y1="925" x2={tx + 35} y2="810" stroke="#fbbf24" strokeWidth="6" />
            ))}
            <CisomangTrain x={trainX} y={922} era="steam_1932" steamPhase={frame * 3.5} />
          </g>
        ) : (
          <g>
            {/* 2004 Modern Parallel Steel Truss Bridge Over Cisomang */}
            <rect x="0" y="925" width="1080" height="32" fill="#0284c7" stroke="#0f172a" strokeWidth="5" />
            <path d="M 325 925 Q 540 725 755 925" fill="none" stroke="#e2e8f0" strokeWidth="16" />
            <path d="M 325 925 Q 540 725 755 925" fill="none" stroke="#38bdf8" strokeWidth="5" />
            {[385, 460, 540, 620, 695].map((sx) => (
              <line key={`sus-${sx}`} x1={sx} y1="795" x2={sx} y2="925" stroke="#cbd5e1" strokeWidth="5" />
            ))}
            <CisomangTrain x={trainX} y={922} era="modern_2004" />
          </g>
        )}

        <text x="540" y="645" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="26" fontWeight="900" fill="#fef08a" stroke="#0f172a" strokeWidth="6" paintOrder="stroke">
          {isEra2004
            ? "🚄 TAHUN 2004: JEMBATAN RANGKA BAJA MODERN LINTAS PRIANGAN"
            : "🚂 TAHUN 1932: JEMBATAN KEDUA PENAHAN LOKOMOTIF UAP BERAT"}
        </text>

        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        <TimeForgeTopInfoCard
          category="EVOLUSI TIGA GENERASI JEMBATAN"
          title="1906 → 1932 → BAJA MODERN 2004"
          accentColor="#38bdf8"
          chips={[
            { label: "TAHUN 1906", value: "JEMBATAN BESI PERTAMA", color: "#94a3b8" },
            { label: "TAHUN 1932", value: "LOKOMOTIF UAP BERAT", color: "#fde047" },
            { label: "TAHUN 2004", value: "BAJA RANGKA MODERN ✓", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Engineers Surveying Bridge Upgrades */}
      {[
        { x: 105, scale: 0.145, accessory: isEra2004 ? ("hard_hat" as const) : ("colonial_hat" as const), flipX: false, pose: "point_forward" as const },
        { x: 245, scale: 0.155, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 835, scale: 0.155, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 970, scale: 0.145, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s2-e-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="confident" />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (913 - 1320f | 407f): PERGESERAN TANAH LABIL PERBUKITAN PRIANGAN
// Penampang lereng gunung basah yang menggeser posisi fondasi pilar jembatan!
// ============================================================================
const Scene3PergeseranTanahLabilPriangan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const slideSim = computeSeismicSimulation(frame, 185, 365, 0, 5.2);
  const slipShift = slideSim.progress * 38;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={slideSim.active ? 0.22 : 0.1} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x="0" y="0" width="1080" height="1700" fill={slideSim.active ? "#1e1b4b" : "#0f172a"} />

        {/* Subsurface Priangan Mountain Clay & Bedrock Strata Cutaway (Y = 1040..1700) */}
        <rect x="0" y="1060" width="1080" height="640" fill="#78350f" stroke="#451a03" strokeWidth="5" />
        <path d="M 0 1460 Q 540 1520 1080 1440 L 1080 1700 L 0 1700 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="4.5" />

        {/* Left & Right Wet Unstable Hillside Slip Wedges Pushing Toward River Gorge */}
        <g transform={`translate(${slipShift}, 0)`}>
          <polygon points="0,920 355,960 390,1475 0,1475" fill="#92400e" stroke="#f97316" strokeWidth="4.5" />
          {[1140, 1275].map((ay) => (
            <line key={`slip-${ay}`} x1="95" y1={ay} x2="295" y2={ay + 40} stroke="#ef4444" strokeWidth="8" strokeDasharray="16 10" />
          ))}
        </g>

        {/* Central River Valley Trench (Sungai Cisomang) */}
        <rect x="435" y="1410" width="215" height="290" fill="#0284c7" stroke="#0f172a" strokeWidth="4.5" />

        {/* Bridge Deck & Central Pier Tilting Slightly Under Lateral Landslide Thrust */}
        <g transform={`translate(${slideSim.quakeX * 0.6}, ${slideSim.quakeY * 0.4})`}>
          <g transform={`translate(390, 1445) rotate(${slideSim.effectiveTiltDeg})`}>
            <rect x="-26" y="-560" width="52" height="560" fill="#cbd5e1" stroke={slideSim.active ? "#ef4444" : "#0f172a"} strokeWidth="5" />
          </g>
          <g transform="translate(690, 1445)">
            <rect x="-26" y="-560" width="52" height="560" fill="#cbd5e1" stroke="#0f172a" strokeWidth="5" />
          </g>
          <rect x="0" y="885" width="1080" height="28" fill="#475569" stroke={slideSim.active ? "#ef4444" : "#0f172a"} strokeWidth="5" />
          <path d="M 340 885 Q 540 735 740 885" fill="none" stroke="#94a3b8" strokeWidth="14" />
        </g>

        {/* Ground Shear Fault Wave & Warning Banner */}
        <SeismicFaultWave y={1455} frame={frame} active={slideSim.active} dustExpand={slideSim.dustExpand} dustPositionsX={[390]} />

        <text x="540" y="615" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="25" fontWeight="900" fill={slideSim.active ? "#fca5a5" : "#fde047"} stroke="#0f172a" strokeWidth="6" paintOrder="stroke">
          {slideSim.active ? "⚠️ TANAH BASAH BERGESER → DORONG FONDASI PILAR!" : "⛰️ KONDISI PERBUKITAN PRIANGAN: TANAH LERENG LABIL"}
        </text>

        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        <TimeForgeTopInfoCard
          category="ANCAMAN GEOTEKNIK LEMBAH"
          title="PERGESERAN TANAH LABIL"
          accentColor="#ef4444"
          chips={[
            { label: "KAWASAN", value: "PERBUKITAN PRIANGAN", color: "#fb923c" },
            { label: "ANCAMAN", value: "TEKANAN TANAH BASAH", color: "#f87171" },
            { label: "RISIKO", value: "GESER PILAR & REL KA", color: "#fde047" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Geotechnical Engineers Monitoring Landslide Strain Sensors */}
      {[
        { x: 115, scale: 0.145, accessory: "hard_hat" as const, flipX: false, pose: "shocked" as const },
        { x: 255, scale: 0.155, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 825, scale: 0.155, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 965, scale: 0.145, accessory: "headband" as const, flipX: true, pose: "shocked" as const },
      ].map((p, idx) => (
        <div
          key={`s3-g-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face={slideSim.active ? "shocked" : "determined"} />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1320 - 1786f | 466f): PENYELAMATAN BORE PILE & INJEKSI GROUTING
// Menanam tiang bore pile menembus tanah keras + grouting mengunci lereng!
// ============================================================================
const Scene4PerkuatanBorePileDanGrouting: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const pileDrive = interpolate(frame, [45, 225], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const groutFlow = interpolate(frame, [225, 365], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x="0" y="0" width="1080" height="1700" fill="#0f172a" />

        {/* Subsurface Priangan Soil Cutaway: Soft Clay Above -> Solid Bedrock Below */}
        <rect x="0" y="1060" width="1080" height="395" fill="#78350f" stroke="#451a03" strokeWidth="4.5" />
        <rect x="0" y="1455" width="1080" height="245" fill="#1e293b" stroke="#0f172a" strokeWidth="5" />
        <text x="165" y="1645" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#94a3b8">
          🪨 LAPISAN TANAH KERAS (BEDROCK)
        </text>

        {/* Central River Valley Trench */}
        <rect x="465" y="1380" width="150" height="150" fill="#0284c7" stroke="#0f172a" strokeWidth="4" />

        {/* Restored Locked Vertical 100m Bridge Piers & Truss Overhead */}
        {[380, 700].map((px) => (
          <rect key={`p04-${px}`} x={px - 26} y="885" width="52" height="585" fill="#cbd5e1" stroke="#4ade80" strokeWidth="4.5" />
        ))}
        <rect x="0" y="885" width="1080" height="28" fill="#0284c7" stroke="#0f172a" strokeWidth="5" />
        <path d="M 330 885 Q 540 735 750 885" fill="none" stroke="#e2e8f0" strokeWidth="14" />

        {/* DEEP VERTICAL & BATTERED "BORE PILE" CONCRETE SHAFTS DRILLING INTO BEDROCK */}
        {[125, 215, 305, 775, 865, 955].map((bx, idx) => (
          <rect
            key={`bp-${idx}`}
            x={bx - 12}
            y="1060"
            width="24"
            height={pileDrive * 555}
            rx="4"
            fill="#38bdf8"
            stroke="#0f172a"
            strokeWidth="3.5"
          />
        ))}

        {/* HIGH-PRESSURE "GROUTING" CEMENT INJECTION SEALING SOIL AROUND PILES */}
        <g opacity={groutFlow}>
          {[170, 260, 820, 910].map((gx, gi) => (
            <g key={`gr-${gi}`}>
              <ellipse cx={gx} cy="1365" rx="75" ry="42" fill="#4ade80" opacity="0.45" stroke="#22c55e" strokeWidth="3.5" />
              <ellipse cx={gx} cy="1510" rx="68" ry="34" fill="#22d3ee" opacity="0.4" />
            </g>
          ))}
        </g>

        <text x="540" y="615" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#4ade80" stroke="#0f172a" strokeWidth="6" paintOrder="stroke">
          {groutFlow > 0.4 ? "✓ INJEKSI GROUTING + BORE PILE MENGUNCI LERENG STABIL!" : "🔩 PENANAMAN BORE PILE MENEMBUS TANAH KERAS..."}
        </text>

        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        <TimeForgeTopInfoCard
          category="PENYELAMATAN STRUKTUR MODERN"
          title="BORE PILE & INJEKSI GROUTING"
          accentColor="#4ade80"
          chips={[
            { label: "TIANG DALAM", value: "BORE PILE KE TANAH KERAS", color: "#38bdf8" },
            { label: "PENGIKAT TANAH", value: "INJEKSI SEMEN GROUTING", color: "#fde047" },
            { label: "HASIL AKHIR", value: "LERENG KEMBALI STABIL ✓", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Engineers Supervising Bore Pile Drilling & Grouting */}
      {[
        { x: 105, scale: 0.145, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 245, scale: 0.155, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 835, scale: 0.155, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 965, scale: 0.145, accessory: "headband" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s4-b-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="confident" />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1786 - 2179f | 393f): PENUTUP — JEMBATAN CISOMANG GAGAH & CTA
// ============================================================================
const Scene5PenutupCisomangAbadi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const trainX = interpolate(frame, [0, 393], [-220, 1320]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="cisomangSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#9a3412" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#cisomangSunsetSky)" />
        <circle cx="540" cy="835" r="205" fill="#fef08a" opacity="0.34" />
        <CisomangValleyTerrain riverY={1555} cliffTone="#14532d" />

        {/* Subtle Silhouette of Preserved Historic 1932 Viaduct Behind Modern 2004 Span */}
        <g opacity="0.48">
          <rect x="0" y="965" width="1080" height="18" fill="#475569" />
          <polygon points="335,965 395,880 685,880 745,965" fill="none" stroke="#94a3b8" strokeWidth="7" />
        </g>

        {/* Active Gleaming 2004 Modern Steel Bridge Carrying Express Passenger Train */}
        {[350, 730].map((px) => (
          <rect key={`p5-${px}`} x={px - 26} y="925" width="52" height="635" fill="#f8fafc" stroke="#0f172a" strokeWidth="5" />
        ))}
        <rect x="0" y="925" width="1080" height="30" fill="#0284c7" stroke="#0f172a" strokeWidth="5" />
        <path d="M 325 925 Q 540 725 755 925" fill="none" stroke="#e2e8f0" strokeWidth="16" />
        <path d="M 325 925 Q 540 725 755 925" fill="none" stroke="#38bdf8" strokeWidth="5" />
        {[385, 460, 540, 620, 695].map((sx) => (
          <line key={`s5-cab-${sx}`} x1={sx} y1="795" x2={sx} y2="925" stroke="#cbd5e1" strokeWidth="5" />
        ))}
        <CisomangTrain x={trainX} y={922} era="modern_2004" />

        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <rect x="0" y="1678" width="1080" height="22" fill="#facc15" stroke="#0f172a" strokeWidth="4" />

        {/* Closing Summary & CTA Architales Container */}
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
          <text x="490" y="50" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fef08a">
            🌉 JEMBATAN CISOMANG • PILAR 100 METER LINTAS PRIANGAN
          </text>
          <text x="490" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#ffffff">
            Evolusi 1906 → 1932 Lokomotif Uap → Rangka Baja Modern 2004
          </text>
          <text x="490" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#4ade80">
            → Diselamatkan Bore Pile &amp; Grouting Mengunci Lereng Jawa Barat
          </text>
          <text x="490" y="194" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8">
            💬 Jembatan Ikonik Nusantara Mana Lagi yang Wajib Dibedah Architales?
          </text>
        </g>
      </svg>

      {[
        { x: 115, scale: 0.145, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 255, scale: 0.155, accessory: "headband" as const, flipX: false, pose: "point_forward" as const },
        { x: 825, scale: 0.155, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 965, scale: 0.145, accessory: "colonial_hat" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s5-p-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="confident" />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: JEMBATAN CISOMANG (LOCKED TIMEFORGE SHELL WITH BGM + SFX)
// ============================================================================
export const JembatanCisomangExplainer: React.FC = () => {
  return (
    <TimeForgeSceneShell
      narrationFile="audio/jembatan_cisomang_narasi.mp3"
      subtitleWords={SUBTITLE_WORDS}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="REKAYASA JEMBATAN"
      badgeTitle="PILAR 100 METER CISOMANG!"
      sfxLayer={
        <>
          <VehicleSfxCue from={140} durationInFrames={84} kind="car_pass" volume={0.34} />
          <VehicleSfxCue from={540} durationInFrames={84} kind="car_pass" volume={0.36} />
          <VehicleSfxCue from={735} durationInFrames={84} kind="car_pass" volume={0.34} />
          <SceneSfxCue from={1098} durationInFrames={105} sfx="earthquake" volume={0.44} />
          <SceneSfxCue from={1385} durationInFrames={66} sfx="construction" volume={0.38} />
          <SceneSfxCue from={1570} durationInFrames={30} sfx="stamp" volume={0.38} />
          <VehicleSfxCue from={1860} durationInFrames={84} kind="car_pass" volume={0.36} />
        </>
      }
    >
      <Series>
        <Series.Sequence durationInFrames={483}>
          <Scene1Tertinggi100MeterDan1906 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={430}>
          <Scene2Evolusi1932DanBajaModern2004 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={407}>
          <Scene3PergeseranTanahLabilPriangan />
        </Series.Sequence>
        <Series.Sequence durationInFrames={466}>
          <Scene4PerkuatanBorePileDanGrouting />
        </Series.Sequence>
        <Series.Sequence durationInFrames={393}>
          <Scene5PenutupCisomangAbadi />
        </Series.Sequence>
      </Series>
    </TimeForgeSceneShell>
  );
};
