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
import subtitleData from "../content/terusan-panama/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked cleanly to narration pauses (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 380; // 0..380
const SCENE_2_START = 380;
const SCENE_2_DUR = 295; // 380..675
const SCENE_3_START = 675;
const SCENE_3_DUR = 334; // 675..1009
const SCENE_4_START = 1009;
const SCENE_4_DUR = 360; // 1009..1369
const SCENE_5_START = 1369;
const SCENE_5_DUR = 367; // 1369..1736
const SCENE_6_START = 1736;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1736..2063

// ----------------------------------------------------------------------------
// SHARED TROPICAL PANAMA ISTHMUS BACKDROP & COMPACT LOCK WALKWAY (Y >= 1710)
// ----------------------------------------------------------------------------
const PanamaTropicsBackdrop: React.FC<{ dusk?: boolean }> = ({
  dusk = false,
}) => (
  <g>
    <defs>
      <linearGradient id="pnSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#080d18" />
        <stop offset="55%" stopColor={dusk ? "#1e1b2e" : "#0f172a"} />
        <stop offset="100%" stopColor={dusk ? "#312e81" : "#1e3a5f"} />
      </linearGradient>
    </defs>

    <rect x="0" y="0" width="1080" height="1710" fill="url(#pnSky)" />
    {/* Engineering Blueprint Grid */}
    {Array.from({ length: 10 }).map((_, idx) => (
      <line
        key={`pnvg-${idx}`}
        x1={idx * 108}
        y1="0"
        x2={idx * 108}
        y2="1710"
        stroke="rgba(56, 189, 248, 0.05)"
        strokeWidth="1.5"
      />
    ))}
    {Array.from({ length: 14 }).map((_, idx) => (
      <line
        key={`pnhg-${idx}`}
        x1="0"
        y1={idx * 120}
        x2="1080"
        y2={idx * 120}
        stroke="rgba(56, 189, 248, 0.05)"
        strokeWidth="1.5"
      />
    ))}

    {/* Lush Panama Jungle Highlands */}
    <path
      d="M 0 1280 Q 270 1095 540 1165 T 1080 1265 L 1080 1710 L 0 1710 Z"
      fill="#14532d"
      opacity="0.72"
    />

    {/* Compact Lock Wall Observation Walkway Floor (Y = 1710..1920, 210px) */}
    <rect x="0" y="1710" width="1080" height="210" fill="#1e293b" stroke="#475569" strokeWidth="4" />
    <rect x="0" y="1710" width="1080" height="14" fill="#38bdf8" opacity="0.35" />
    {Array.from({ length: 9 }).map((_, idx) => (
      <line key={`pnfl-${idx}`} x1={idx * 120} y1="1724" x2={idx * 120} y2="1920" stroke="#334155" strokeWidth="3" />
    ))}
  </g>
);

// ----------------------------------------------------------------------------
// FORWARD-FACING PANAMAX / NEOPANAMAX CARGO SHIP (STRICTLY FACING RIGHT)
// ----------------------------------------------------------------------------
const ForwardCargoShip: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mega?: boolean;
}> = ({ x, y, scale = 1, mega = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Hull Facing Strictly RIGHT (Bow on Right, Stern on Left) */}
    <path
      d="M 0 -22 L 185 -22 L 222 -32 L 204 10 L 12 10 Z"
      fill="#991b1b"
      stroke="#0f172a"
      strokeWidth="3"
    />
    <rect x="6" y="-28" width="194" height="8" fill="#0f172a" />

    {/* Colorful Stacked Cargo Containers */}
    <rect x="44" y="-50" width="38" height="22" fill="#0284c7" stroke="#0f172a" strokeWidth="2" />
    <rect x="85" y="-50" width="38" height="22" fill="#eab308" stroke="#0f172a" strokeWidth="2" />
    <rect x="126" y="-50" width="38" height="22" fill="#16a34a" stroke="#0f172a" strokeWidth="2" />
    {mega && (
      <g>
        <rect x="52" y="-72" width="38" height="22" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
        <rect x="93" y="-72" width="38" height="22" fill="#38bdf8" stroke="#0f172a" strokeWidth="2" />
        <rect x="134" y="-72" width="32" height="22" fill="#f97316" stroke="#0f172a" strokeWidth="2" />
      </g>
    )}

    {/* Bridge Tower & Wheelhouse */}
    <rect x="12" y="-68" width="26" height="42" rx="2" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" />
    <rect x="18" y="-62" width="18" height="10" fill="#38bdf8" />
  </g>
);

// Proportional Stickman Canal Engineer Helper (scale <= 0.16, strictly at Y=1715)
const CanalEngineer: React.FC<{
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
// SCENE 1: 1904–1914 — MEMBELAH 82 KM ANTARA SAMUDRA ATLANTIK & PASIFIK
// ----------------------------------------------------------------------------
const Scene1IsthmusShortcut: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed pop-in so frames 0..57 behind CoverBadge remain 100% unobstructed
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const shipX = interpolate(frame, [20, 350], [85, 760], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shipY = shipX > 310 && shipX < 710 ? 1235 : 1385;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <PanamaTropicsBackdrop />

        {/* Cross-Isthmus Water Elevation: Atlantic Ocean (Left) -> Elevated Gatun Lake (+26m) -> Pacific Ocean (Right) */}
        <rect x="0" y="1395" width="290" height="315" fill="#0284c7" />
        <rect x="290" y="1245" width="500" height="465" fill="#0ea5e9" stroke="#334155" strokeWidth="5" />
        <rect x="790" y="1395" width="290" height="315" fill="#0369a1" />

        {/* Stepped Concrete Lock Gates separating Oceans & Highland Lake */}
        <rect x="275" y="1215" width="32" height="495" fill="#94a3b8" stroke="#0f172a" strokeWidth="3.5" />
        <rect x="775" y="1215" width="32" height="495" fill="#94a3b8" stroke="#0f172a" strokeWidth="3.5" />

        {/* Ocean Labels & 82 KM Span Ruler */}
        <rect x="42" y="1475" width="195" height="44" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="139" y="1503" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
          SAMUDRA ATLANTIK
        </text>
        <rect x="845" y="1475" width="195" height="44" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="942" y="1503" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
          SAMUDRA PASIFIK
        </text>

        <line x1="40" y1="1085" x2="1040" y2="1085" stroke="#facc15" strokeWidth="4" strokeDasharray="10 6" />
        <rect x="375" y="1058" width="330" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
        <text x="540" y="1086" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
          PANJANG TERUSAN: 82 KILOMETER
        </text>

        {/* Forward Cargo Vessel Crossing Canal */}
        <ForwardCargoShip x={shipX} y={shipY} scale={0.95} />
      </svg>

      <CanalEngineer x={175} scale={0.15} pose="point_forward" face="confident" />
      <CanalEngineer x={905} scale={0.15} pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g opacity={interpolate(frame, [56, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <TimeForgeTopInfoCard
            category="REKAYASA MARITIM DUNIA"
            title="TERUSAN PANAMA (1904–1914)"
            chips={[
              { label: "PANJANG JALUR", value: "82 Kilometer" },
              { label: "PENGHUBUNG", value: "Atlantik ↔ Pasifik", color: "#38bdf8" },
              { label: "KONDISI MEDAN", value: "Bukit & Hutan Lebat", color: "#4ade80" },
            ]}
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: PENGGALIAN CELAH GUNUNG CULEBRA CUT & BEDA DARI TERUSAN SUEZ
// ----------------------------------------------------------------------------
const Scene2CulebraCutVsSuez: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const digDepth = interpolate(frame, [15, 205], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <PanamaTropicsBackdrop />

        {/* Monumental Terraced Rock Excavation: Culebra Cut Mountain Pass */}
        <polygon points="0,955 340,955 465,1395 465,1710 0,1710" fill="#57534e" stroke="#292524" strokeWidth="4" />
        <polygon points="1080,955 740,955 615,1395 615,1710 1080,1710" fill="#57534e" stroke="#292524" strokeWidth="4" />
        {/* Terraced Excavation Benches along Mountain Cut */}
        {[1065, 1175, 1285].map((by, idx) => (
          <g key={`b-${idx}`}>
            <line x1="160" y1={by} x2={365 + idx * 35} y2={by} stroke="#a8a29e" strokeWidth="4" />
            <line x1={715 - idx * 35} y1={by} x2="920" y2={by} stroke="#a8a29e" strokeWidth="4" />
          </g>
        ))}

        {/* Deep Carved Water Channel Through Continental Divide */}
        <rect x="445" y={1385 - 20 * digDepth} width="190" height="325" fill="#0284c7" stroke="#38bdf8" strokeWidth="3.5" />

        {/* Architectural Contrast Tags cleanly placed on terrain flanks */}
        <rect x="55" y="795" width="365" height="92" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#94a3b8" strokeWidth="3" />
        <text x="237" y="832" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#cbd5e1">
          TERUSAN SUEZ: 0 M SEJAJAR LAUT
        </text>
        <text x="237" y="864" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#94a3b8">
          Datar Tanpa Pintu Air
        </text>

        <rect x="655" y="795" width="375" height="92" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3.5" />
        <text x="842" y="832" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
          PANAMA: CELAH GUNUNG CULEBRA
        </text>
        <text x="842" y="864" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#38bdf8">
          Harus Naik Tangga Air +26 Meter!
        </text>
      </svg>

      <CanalEngineer x={175} scale={0.15} pose="proud" face="determined" />
      <CanalEngineer x={905} scale={0.15} pose="point_forward" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TANTANGAN TOPOGRAFI"
          title="MENAKLUKKAN CELAH GUNUNG CULEBRA"
          chips={[
            { label: "BEDA DENGAN SUEZ", value: "Bukan Terusan Datar" },
            { label: "PENGGALIAN", value: "Culebra Cut Berbukit", color: "#facc15" },
            { label: "SOLUSI REKAYASA", value: "Tangga Air Bertingkat", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: SISTEM TANGGA PINTU AIR (LOCKS) MENGANGKAT KAPAL KE +26 METER
// ----------------------------------------------------------------------------
const Scene3StepLocks26Meters: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Ship moves forward across 3 stepped concrete lock chambers rising 0M -> +13M -> +26M!
  const stepStage = interpolate(frame, [10, 290], [0, 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shipX = interpolate(stepStage, [0, 0.5, 1, 1.5, 2], [95, 360, 410, 725, 760]);
  const chamber2WaterY = interpolate(stepStage, [0.4, 1.0], [1485, 1345], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const chamber3WaterY = interpolate(stepStage, [1.4, 2.0], [1345, 1205], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shipY =
    stepStage < 0.45
      ? 1485
      : stepStage < 1.45
        ? chamber2WaterY
        : chamber3WaterY;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <PanamaTropicsBackdrop />

        {/* Step 1: Sea Level Chamber (0M) */}
        <rect x="45" y="1485" width="310" height="225" fill="#0369a1" />
        {/* Step 2: Intermediate Chamber (+13M Rising!) */}
        <rect x="355" y={chamber2WaterY} width="350" height={1710 - chamber2WaterY} fill="#0284c7" />
        {/* Step 3: Summit Lake Chamber (+26M Elevation!) */}
        <rect x="705" y={chamber3WaterY} width="330" height={1710 - chamber3WaterY} fill="#0ea5e9" />

        {/* Concrete Lock Chambers Walls & Vertical Lock Steel Gates */}
        <rect x="342" y="1145" width="26" height="565" fill="#cbd5e1" stroke="#0f172a" strokeWidth="3.5" />
        <rect x="692" y="1145" width="26" height="565" fill="#cbd5e1" stroke="#0f172a" strokeWidth="3.5" />

        {/* Elevation Markers (+0M, +13M, +26M) */}
        <text x="195" y="1595" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#bae6fd">
          0 METER (LAUT)
        </text>
        <text x="530" y="1595" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fef08a">
          +13 METER
        </text>
        <text x="875" y="1595" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#4ade80">
          +26 METER ✓
        </text>

        {/* Forward Cargo Vessel Rising Vertically Inside Lock Chambers! */}
        <ForwardCargoShip x={shipX} y={shipY} scale={0.95} />

        {/* +26M Elevation Arrow Gauge */}
        <line x1="990" y1="1205" x2="990" y2="1485" stroke="#facc15" strokeWidth="4" strokeDasharray="8 6" />
        <rect x="745" y="965" width="275" height="46" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
        <text x="882" y="994" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
          NAIK BERTAHAP KE +26 M ↑
        </text>
      </svg>

      <CanalEngineer x={145} scale={0.15} pose="proud" face="confident" />
      <CanalEngineer x={935} scale={0.15} pose="point_forward" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="SISTEM PINTU AIR (LOCKS)"
          title="MENGANGKAT KAPAL HINGGA 26 METER"
          chips={[
            { label: "LOKASI KUNCI", value: "Miraflores & Gatun" },
            { label: "TINGGI ANGKAT", value: "26 Meter Di Atas Laut", color: "#facc15" },
            { label: "PRINSIP KERJA", value: "Tangga Air Raksasa", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: GRAVITASI ALAMI DANAU GATUN TANPA POMPA LISTRIK RAKSASA
// ----------------------------------------------------------------------------
const Scene4GatunLakeGravityCulverts: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const flowDash = -(frame * 4.8);
  const waterLevelY = interpolate(frame, [25, 250], [1485, 1235], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <PanamaTropicsBackdrop />

        {/* High Elevated Danau Gatun Reservoir on Left Highland (+26M Gravity Head!) */}
        <polygon points="0,1045 360,1045 360,1710 0,1710" fill="#475569" stroke="#0f172a" strokeWidth="4" />
        <rect x="0" y="965" width="335" height="195" fill="#0ea5e9" stroke="#bae6fd" strokeWidth="3.5" />
        <rect x="28" y="895" width="275" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="165" y="923" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
          DANAU GATUN (+26 M)
        </text>

        {/* Subterranean Concrete Culvert Tunnels Feeding Lock Chamber Strictly by Gravity! */}
        <rect x="380" y={waterLevelY} width="635" height={1710 - waterLevelY} fill="#0284c7" />
        <rect x="355" y="1145" width="28" height="565" fill="#94a3b8" stroke="#0f172a" strokeWidth="3.5" />
        <rect x="1015" y="1145" width="28" height="565" fill="#94a3b8" stroke="#0f172a" strokeWidth="3.5" />

        {/* Subterranean Gravity Pipe Network Underneath Concrete Sill */}
        <path
          d="M 165 1145 L 165 1625 L 860 1625"
          fill="none"
          stroke="#1e293b"
          strokeWidth="44"
          strokeLinejoin="round"
        />
        <path
          d="M 165 1145 L 165 1625 L 860 1625"
          fill="none"
          stroke="#0ea5e9"
          strokeWidth="26"
          strokeLinejoin="round"
        />
        {/* Upward Floor Jets Filling Lock Chamber Naturally */}
        {[490, 665, 840].map((jx, idx) => (
          <line
            key={`jet-${idx}`}
            x1={jx}
            y1="1625"
            x2={jx}
            y2={waterLevelY + 25}
            stroke="#bae6fd"
            strokeWidth="7"
            strokeDasharray="16 14"
            strokeDashoffset={-flowDash}
          />
        ))}
        {/* Gravity Flow Streamlines inside Main Culvert */}
        <path
          d="M 165 1145 L 165 1625 L 860 1625"
          fill="none"
          stroke="#fef08a"
          strokeWidth="6"
          strokeDasharray="20 22"
          strokeDashoffset={flowDash}
          strokeLinejoin="round"
        />

        <ForwardCargoShip x={585} y={waterLevelY} scale={1.1} />

        <rect x="475" y="965" width="385" height="52" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3" />
        <text x="667" y="997" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
          100% GRAVITASI • NOL POMPA LISTRIK ✓
        </text>
      </svg>

      <CanalEngineer x={145} scale={0.15} pose="point_forward" face="confident" />
      <CanalEngineer x={935} scale={0.15} pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="KEAJAIBAN HIDROLIKA"
          title="TENAGA GRAVITASI DANAU GATUN"
          chips={[
            { label: "SUMBER AIR", value: "Danau Gatun Puncak" },
            { label: "PENGGERAK", value: "Hukum Gravitasi Murni", color: "#4ade80" },
            { label: "MESIN POMPA", value: "Nol Pompa Listrik!", color: "#facc15" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: EKSPANSI NEOPANAMAX (2007–2016) & PINTU BAJA GESER RAKSASA
// ----------------------------------------------------------------------------
const Scene5NeopanamaxRollingGates: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Heavy steel Rolling Gate retracts cleanly sideways into concrete pocket slot (frames 20..145)
  const gateOpen = interpolate(frame, [20, 145], [0, 310], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Huge Neopanamax Container Vessel sails majestically forward through wide expanded lock!
  const neoShipX = interpolate(frame, [85, 345], [-260, 740], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <PanamaTropicsBackdrop />

        {/* Expanded Wide Concrete Neopanamax Lock Basin (2007-2016) */}
        <rect x="0" y="1315" width="1080" height="395" fill="#0284c7" />
        <rect x="0" y="1285" width="1080" height="36" fill="#94a3b8" stroke="#0f172a" strokeWidth="3.5" />

        {/* Concrete Gate Recess Slot Pocket + Massive Lateral Rolling Steel Gate */}
        <rect x="65" y="1145" width="320" height="175" fill="#334155" stroke="#0f172a" strokeWidth="4" />
        <g transform={`translate(${410 - gateOpen}, 1165)`}>
          <rect x="0" y="0" width="290" height="385" rx="6" fill="#475569" stroke="#facc15" strokeWidth="4" />
          {[65, 130, 195].map((gy) => (
            <line key={gy} x1="12" y1={gy} x2="278" y2={gy} stroke="#cbd5e1" strokeWidth="4" />
          ))}
          <text x="145" y="45" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            PINTU BAJA GESER ←
          </text>
        </g>

        {/* Gigantic Modern Triple-Tier Neopanamax Container Vessel! */}
        <ForwardCargoShip x={neoShipX} y={1315} scale={1.35} mega />

        <rect x="335" y="810" width="410" height="52" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
        <text x="540" y="842" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
          EKSPANSI NEOPANAMAX (2007–2016)
        </text>
      </svg>

      <CanalEngineer x={145} scale={0.15} pose="point_forward" face="confident" />
      <CanalEngineer x={935} scale={0.15} pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="EKSPANSI MODERN"
          title="JALUR NEOPANAMAX & PINTU GESER"
          chips={[
            { label: "PERIODE", value: "Tahun 2007–2016" },
            { label: "TEKNOLOGI BARU", value: "Pintu Baja Geser Raksasa", color: "#facc15" },
            { label: "KAPASITAS", value: "Kapal Kontainer Super Lebar", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: KOLAM DAUR ULANG AIR (HEMAT 60%) & URAT NADI MARITIM DUNIA
// ----------------------------------------------------------------------------
const Scene6WaterRecyclingBasins: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const flowDash = -(frame * 4.5);
  const shipX = interpolate(frame, [0, 290], [495, 910], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <PanamaTropicsBackdrop dusk />

        {/* 3 Stepped Side Water-Saving Recycling Basins (Kolam Daur Ulang Air) */}
        {[
          { y: 990, label: "KOLAM HEMAT 1" },
          { y: 1150, label: "KOLAM HEMAT 2" },
          { y: 1310, label: "KOLAM HEMAT 3" },
        ].map((basin, idx) => (
          <g key={basin.label} transform={`translate(75, ${basin.y})`}>
            <rect x="0" y="0" width="295" height="125" rx="10" fill="#334155" stroke="#94a3b8" strokeWidth="4" />
            <rect x="14" y="34" width="267" height="78" fill="#0ea5e9" />
            <text x="147" y="24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#bae6fd">
              {basin.label}
            </text>
            {/* Bidirectional Water Recycling Pipes linking Basins to Main Neopanamax Lock */}
            <line
              x1="295"
              y1="72"
              x2="425"
              y2={1325 - basin.y - idx * 10}
              stroke="#38bdf8"
              strokeWidth="12"
            />
            <line
              x1="295"
              y1="72"
              x2="425"
              y2={1325 - basin.y - idx * 10}
              stroke="#fef08a"
              strokeWidth="4"
              strokeDasharray="16 14"
              strokeDashoffset={flowDash}
            />
          </g>
        ))}

        {/* Right Side Main Neopanamax Shipping Canal Passing Cargo Vessel smoothly */}
        <rect x="425" y="1305" width="655" height="405" fill="#0284c7" stroke="#0f172a" strokeWidth="4" />
        <ForwardCargoShip x={shipX} y={1305} scale={1.15} mega />

        <rect x="465" y="830" width="450" height="54" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
        <text x="690" y="864" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
          ♻ KOLAM DAUR ULANG • HEMAT PULUHAN JUTA LITER
        </text>
      </svg>

      <CanalEngineer x={175} scale={0.15} pose="proud" face="confident" />
      <CanalEngineer x={905} scale={0.15} pose="point_forward" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="EFISIENSI AIR MODERN"
          title="KOLAM DAUR ULANG AIR TAWAR"
          chips={[
            { label: "INOVASI JALUR BARU", value: "3 Kolam Daur Ulang" },
            { label: "PENGHEMATAN", value: "Puluhan Juta Liter Air", color: "#4ade80" },
            { label: "PERAN GLOBAL", value: "Nadi Maritim Dunia", color: "#38bdf8" },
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
export const TerusanPanamaExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={15} sfx="stamp" durationInFrames={60} volume={0.48} />
      <VehicleSfxCue from={75} kind="car_pass" durationInFrames={95} volume={0.4} />
      <SceneSfxCue from={705} sfx="construction" durationInFrames={130} volume={0.45} />
      <SceneSfxCue from={1045} sfx="rain" durationInFrames={130} volume={0.22} />
      <VehicleSfxCue from={1480} kind="car_pass" durationInFrames={100} volume={0.46} />
      <VehicleSfxCue from={1570} kind="horn" durationInFrames={65} volume={0.34} />
      <SceneSfxCue from={1775} sfx="stamp" durationInFrames={65} volume={0.5} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/panama_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="REKAYASA MARITIM DUNIA"
      badgeTitle="TERUSAN PANAMA"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1IsthmusShortcut />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2CulebraCutVsSuez />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3StepLocks26Meters />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4GatunLakeGravityCulverts />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5NeopanamaxRollingGates />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6WaterRecyclingBasins />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
