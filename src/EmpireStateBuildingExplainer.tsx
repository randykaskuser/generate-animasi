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
  KineticWord,
  SceneSfxCue,
  SpeedLines,
  Stickman,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
  VehicleSfxCue,
} from "./components/timeforge";
import kineticSubtitlesData from "../content/empire-state-building/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 1998; // 65.61s @ 30 FPS

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// AUTHENTIC EMPIRE STATE BUILDING ART DECO FACADE (1931 • 381M • 102 FLOORS)
// Limestone setbacks, stainless-steel vertical trim strips, silver spire mast!
// ============================================================================
const EmpireStateFacade: React.FC<{
  x?: number;
  yBase?: number;
  scale?: number;
  buildRatio?: number;
  beaconGlow?: number;
}> = ({ x = 540, yBase = 1700, scale = 1, buildRatio = 1, beaconGlow = 0 }) => {
  const heightClip = 1280 * Math.max(0.15, Math.min(1, buildRatio));

  return (
    <g transform={`translate(${x}, ${yBase}) scale(${scale})`}>
      <defs>
        <clipPath id="esbRiseClip">
          <rect x="-250" y={-heightClip} width="500" height={heightClip} />
        </clipPath>
      </defs>

      <g clipPath="url(#esbRiseClip)">
        {/* 5-Story Limestone Podium Base On Fifth Avenue */}
        <rect x="-185" y="-120" width="370" height="120" fill="#e2e8f0" stroke="#0f172a" strokeWidth="5" />
        <rect x="-38" y="-92" width="76" height="92" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />

        {/* Lower Wing Setbacks (Floors 6..25) */}
        <rect x="-145" y="-380" width="290" height="260" fill="#f1f5f9" stroke="#0f172a" strokeWidth="5" />
        {/* Main Towering Shaft (Floors 26..85) */}
        <rect x="-98" y="-890" width="196" height="510" fill="#f8fafc" stroke="#0f172a" strokeWidth="5" />
        {/* Upper Stepped Observatory Tiers (Floors 86..102) */}
        <rect x="-66" y="-985" width="132" height="95" fill="#e2e8f0" stroke="#0f172a" strokeWidth="4.5" />

        {/* Signature Art Deco Vertical Chrome Mullion Strips & Gridded Windows */}
        {[-70, -35, 0, 35, 70].map((vx) => (
          <line key={`esb-v-${vx}`} x1={vx} y1="-885" x2={vx} y2="-125" stroke="#94a3b8" strokeWidth="4" />
        ))}
        {Array.from({ length: 16 }).map((_, wi) => {
          const wy = -855 + wi * 44;
          return (
            <g key={`esb-row-${wi}`}>
              {[-52, -18, 18, 52].map((wx) => (
                <rect
                  key={`esb-w-${wi}-${wx}`}
                  x={wx - 9}
                  y={wy}
                  width="18"
                  height="26"
                  fill={beaconGlow > 0.2 ? "#4ade80" : "#0284c7"}
                  opacity="0.72"
                />
              ))}
            </g>
          );
        })}

        {/* Iconic Cylindrical Art Deco Mooring Mast & Needle Spire (381m + Tip) */}
        <rect x="-32" y="-1105" width="64" height="120" rx="8" fill="#cbd5e1" stroke="#0f172a" strokeWidth="4.5" />
        <polygon points="-14,-1105 0,-1245 14,-1105" fill="#94a3b8" stroke="#0f172a" strokeWidth="4" />
        <line x1="0" y1="-1245" x2="0" y2="-1305" stroke="#fde047" strokeWidth="5.5" />
        {beaconGlow > 0 && (
          <circle cx="0" cy="-1245" r="24" fill="#4ade80" opacity={beaconGlow} />
        )}
      </g>
    </g>
  );
};

// ============================================================================
// SCENE 1 (0 - 460f | 460f): REKOR 410 HARI (1930–1931) • 381M • 102 LANTAI
// ============================================================================
const Scene1Rekor410HariDan381Meter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const buildRatio = interpolate(frame, [40, 390], [0.22, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const floorCount = Math.min(102, Math.round(buildRatio * 102));
  const revealTags = interpolate(frame, [52, 74], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const taxiX = interpolate(frame, [20, 460], [-240, 1180]);
  const wheelRot = frame * 15;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.14} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="nycDawnSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e3a5f" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#nycDawnSky)" />

        {/* Surrounding 1930s Manhattan Lower Skyline */}
        <rect x="35" y="1210" width="165" height="490" fill="#334155" stroke="#0f172a" strokeWidth="4" />
        <rect x="215" y="1310" width="125" height="390" fill="#475569" stroke="#0f172a" strokeWidth="4" />
        <rect x="740" y="1260" width="145" height="440" fill="#334155" stroke="#0f172a" strokeWidth="4" />
        <rect x="900" y="1180" width="145" height="520" fill="#475569" stroke="#0f172a" strokeWidth="4" />

        {/* Empire State Building Rising Rapidly Floor-By-Floor */}
        <EmpireStateFacade x={540} yBase={1700} scale={0.96} buildRatio={buildRatio} />

        {/* Dynamic Crane At Rising Summit Level */}
        <g transform={`translate(540, ${1700 - 1225 * buildRatio})`}>
          <line x1="0" y1="0" x2="125" y2="-65" stroke="#eab308" strokeWidth="8" />
          <line x1="125" y1="-65" x2="125" y2="35" stroke="#cbd5e1" strokeWidth="3.5" />
          <rect x="102" y="35" width="46" height="18" fill="#f97316" stroke="#0f172a" strokeWidth="3" />
        </g>

        {/* Elevation & Speed Gauges Clear Below CoverBadge Zone */}
        <g opacity={revealTags}>
          <text x="195" y="760" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="28" fontWeight="900" fill="#fde047" stroke="#0f172a" strokeWidth="6" paintOrder="stroke">
            ⚡ REKOR: 410 HARI!
          </text>
          <text x="195" y="805" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#ffffff" stroke="#0f172a" strokeWidth="5" paintOrder="stroke">
            +4,5 Lantai / Minggu
          </text>
          <text x="875" y="760" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="28" fontWeight="900" fill="#4ade80" stroke="#0f172a" strokeWidth="6" paintOrder="stroke">
            📏 {floorCount} LANTAI
          </text>
          <text x="875" y="805" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8" stroke="#0f172a" strokeWidth="5" paintOrder="stroke">
            Menjulang 381 Meter!
          </text>
        </g>

        {/* Fifth Avenue Asphalt Road & Curb */}
        <rect x="0" y="1680" width="1080" height="240" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1810" x2="1080" y2="1810" stroke="#facc15" strokeWidth="4" strokeDasharray="36 24" />

        {/* Classic 1930s NYC Yellow Taxi Driving Forward On Road */}
        <g transform={`translate(${taxiX}, 1595)`}>
          <path d="M 10 38 L 48 16 L 145 16 L 178 40 L 210 46 L 214 88 L 10 88 Z" fill="#facc15" stroke="#0f172a" strokeWidth="4" />
          <rect x="65" y="64" width="60" height="12" fill="#0f172a" />
          <rect x="198" y="54" width="16" height="14" rx="3" fill="#fef08a" />
          <g transform={`translate(54, 88) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="18" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3.5" />
          </g>
          <g transform={`translate(166, 88) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="18" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3.5" />
          </g>
        </g>

        <TimeForgeTopInfoCard
          category="REKOR KONSTRUKSI NEW YORK (1930–1931)"
          title="EMPIRE STATE BUILDING"
          accentColor="#facc15"
          chips={[
            { label: "WAKTU BANGUN", value: "REKOR HANYA 410 HARI", color: "#fde047" },
            { label: "TINGGI & LANTAI", value: "381M • 102 LANTAI", color: "#38bdf8" },
            { label: "KECEPATAN", value: "4,5 LANTAI / MINGGU", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional NYC Steelworkers & Architects On Fifth Ave Curb */}
      {[
        { x: 115, scale: 0.145, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 255, scale: 0.155, accessory: "colonial_hat" as const, flipX: false, pose: "proud" as const },
        { x: 825, scale: 0.155, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 965, scale: 0.145, accessory: "headband" as const, flipX: true, pose: "lunge_action" as const },
      ].map((p, idx) => (
        <div
          key={`s1-e-${idx}`}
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
// SCENE 2 (460 - 865f | 405f): RANGKA BAJA PREFABRIKASI (JUST-IN-TIME)
// Truk pengangkut mengantar balok baja presisi dari pabrik langsung diangkat derek!
// ============================================================================
const Scene2PrefabrikasiJustInTimeManhattan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  // Truck rolls right in cleanly onto curb & stops under crane cable
  const truckX = interpolate(frame, [0, 140], [-360, 145], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const wheelRot = Math.min(140, frame) * 14;
  // Steel I-beam lifted straight off the truck bed upward into building steel skeleton!
  const hoistY = interpolate(frame, [155, 360], [1365, 680], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.14} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x="0" y="0" width="1080" height="1700" fill="#0f172a" />

        {/* Manhattan Street Backdrop Buildings */}
        <rect x="35" y="760" width="245" height="940" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />

        {/* Active Building Exposed Steel Frame Column Grid On Right Side */}
        <g transform="translate(615, 580)">
          {[0, 120, 240, 360].map((cx) => (
            <line key={`scol-${cx}`} x1={cx} y1="0" x2={cx} y2="1120" stroke="#94a3b8" strokeWidth="14" />
          ))}
          {[140, 290, 440, 590, 740, 890].map((cy) => (
            <line key={`sbeam-${cy}`} x1="0" y1={cy} x2="360" y2={cy} stroke="#cbd5e1" strokeWidth="10" />
          ))}
        </g>

        {/* Overhead Derrick Crane Extending Out Over Fifth Avenue Roadway */}
        <line x1="695" y1="540" x2="345" y2="625" stroke="#eab308" strokeWidth="12" />
        <line x1="345" y1="625" x2="345" y2={hoistY} stroke="#f8fafc" strokeWidth="4.5" />

        {/* Pre-Cut, Pre-Drilled Prefabricated Steel I-Beam Hoisted Directly Off Truck */}
        <g transform={`translate(345, ${hoistY})`}>
          <rect x="-135" y="-22" width="270" height="44" rx="4" fill="#f97316" stroke="#0f172a" strokeWidth="4.5" />
          <text x="0" y="7" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="900" fill="#ffffff">
            BALOK BAJA PREFABRIKASI ✓
          </text>
        </g>

        {/* 1930s Steel Supply Flatbed Truck Delivering Directly From Factory (Just-In-Time!) */}
        <g transform={`translate(${truckX}, 1465)`}>
          {/* Flatbed Trailer */}
          <rect x="0" y="105" width="265" height="34" fill="#475569" stroke="#0f172a" strokeWidth="4.5" />
          {/* Steel Beams Stacked Neatly On Truck */}
          <rect x="18" y="65" width="215" height="22" fill="#f97316" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="18" y="86" width="215" height="20" fill="#fb923c" stroke="#0f172a" strokeWidth="3.5" />
          {/* Cab Facing RIGHT */}
          <path d="M 265 45 L 330 45 L 355 90 L 355 139 L 265 139 Z" fill="#dc2626" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="285" y="58" width="44" height="32" fill="#bae6fd" stroke="#0f172a" strokeWidth="3" />
          <rect x="342" y="104" width="16" height="16" rx="3" fill="#fef08a" />
          {[52, 185, 315].map((wx, wi) => (
            <g key={`tw-${wi}`} transform={`translate(${wx}, 148) rotate(${wheelRot})`}>
              <circle cx="0" cy="0" r="24" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
            </g>
          ))}
        </g>

        {/* Clean Manhattan Asphalt Street Showing Zero Stockpiled Piles! */}
        <text x="275" y="1315" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#4ade80" stroke="#0f172a" strokeWidth="5" paintOrder="stroke">
          🚚 JUST-IN-TIME: TANPA TUMPUKAN DI JALAN!
        </text>
        <rect x="0" y="1640" width="1080" height="280" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        <TimeForgeTopInfoCard
          category="SISTEM LOGISTIK JUST-IN-TIME"
          title="RANGKA BAJA PREFABRIKASI"
          accentColor="#f97316"
          chips={[
            { label: "DARI PABRIK", value: "POTONG & LUBANG PRESISI", color: "#38bdf8" },
            { label: "PENGIRIMAN", value: "TRUK → DEREK LANGSUNG", color: "#fde047" },
            { label: "EFISIENSI", value: "TANPA GUDANG MANHATTAN", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Riggers & Construction Crew Guiding Hoist */}
      {[
        { x: 535, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 935, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s2-r-${idx}`}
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
// SCENE 3 (865 - 1236f | 371f): REL KERETA MINI DI DALAM GEDUNG PENCAKAR LANGIT
// Mengangkut balok baja berat di ketinggian lantai konstruksi ke titik perakitan!
// ============================================================================
const Scene3RelKeretaMiniDiDalamGedung: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  // Mini rail steel cart rolling along internal floor tracks from left to assembly site right!
  const cartX = interpolate(frame, [20, 320], [160, 720], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const wheelRot = frame * 16;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.14} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="highAltitudeSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#highAltitudeSky)" />

        {/* Distant Manhattan Rooftops Deep Below High Construction Floor */}
        <g opacity="0.45">
          {[80, 240, 420, 620, 820].map((rx, idx) => (
            <rect key={`low-${idx}`} x={rx} y={1420 + (idx % 2) * 80} width="135" height="320" fill="#334155" />
          ))}
        </g>

        {/* HIGH-ALTITUDE ACTIVE CONSTRUCTION FLOOR STEEL SKELETON FRAME */}
        {[95, 385, 685, 965].map((cx) => (
          <rect key={`col3-${cx}`} x={cx - 18} y="560" width="36" height="1140" fill="#1e293b" stroke="#0f172a" strokeWidth="4.5" />
        ))}
        {/* Upper Cross Girder Frame */}
        <rect x="0" y="645" width="1080" height="28" fill="#334155" stroke="#0f172a" strokeWidth="4" />

        {/* ACTIVE INTERNAL FLOOR DECK + MINI NARROW-GAUGE RAILWAY TRACK (Y = 1265..1355) */}
        <rect x="0" y="1295" width="1080" height="65" fill="#475569" stroke="#0f172a" strokeWidth="5" />
        {/* Steel Mini Rail Track + Wooden Sleepers Laid Directly Across Building Floor */}
        <rect x="0" y="1280" width="1080" height="15" fill="#94a3b8" stroke="#0f172a" strokeWidth="3" />
        {Array.from({ length: 18 }).map((_, si) => (
          <rect key={`sl-${si}`} x={si * 62 + 12} y="1292" width="32" height="12" fill="#78350f" />
        ))}

        {/* INTERNAL MINI STEEL RAIL CART SHUTTLING HEAVY BEAM TO ASSEMBLY POINT */}
        <g transform={`translate(${cartX}, 1255)`}>
          <rect x="-110" y="-16" width="220" height="22" rx="4" fill="#d97706" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="-125" y="-56" width="250" height="38" rx="4" fill="#f97316" stroke="#0f172a" strokeWidth="4.5" />
          <text x="0" y="-31" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#ffffff">
            BAJA KE TITIK RAKIT ➡️
          </text>
          {[-72, 72].map((wx, wi) => (
            <g key={`cw-${wi}`} transform={`translate(${wx}, 14) rotate(${wheelRot})`}>
              <circle cx="0" cy="0" r="14" fill="#0f172a" stroke="#facc15" strokeWidth="3.5" />
            </g>
          ))}
        </g>

        <text x="540" y="755" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="26" fontWeight="900" fill="#fef08a" stroke="#0f172a" strokeWidth="6" paintOrder="stroke">
          🚃 REL KERETA MINI DI DALAM LANTAI GEDUNG!
        </text>
        <text x="540" y="805" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#ffffff" stroke="#0f172a" strokeWidth="5" paintOrder="stroke">
          Menyalurkan Ribuan Ton Baja Seperti Pabrik Di Udara ⚙️
        </text>

        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        <TimeForgeTopInfoCard
          category="INOVASI LOGISTIK VERTIKAL 1931"
          title="REL KERETA MINI DI GEDUNG"
          accentColor="#38bdf8"
          chips={[
            { label: "ALUR LANTAI", value: "REL KERETA MINI INTERNAL", color: "#38bdf8" },
            { label: "KEUNGGULAN", value: "ANGKUT BAJA SUPER CEPAT", color: "#fde047" },
            { label: "PERAKITAN", value: "PABRIK DI UDARA ✓", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Ironworkers Pushing & Bolting Beams On Active Sky Deck (feet at Y=1285) */}
      {[
        { x: cartX - 135, scale: 0.14, accessory: "hard_hat" as const, flipX: false, pose: "lunge_action" as const },
        { x: 875, scale: 0.145, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
      ].map((p, idx) => (
        <div
          key={`s3-deck-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1286 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="determined" />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1236 - 1620f | 384f): RENOVASI HIJAU 2009–2011 • >6.500 JENDELA (-40% ENERGI)
// ============================================================================
const Scene4RenovasiHijau6500Jendela40Persen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const retrofitPct = interpolate(frame, [45, 225], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const winCount = Math.round(retrofitPct * 6500);
  const energyCut = Math.round(retrofitPct * 40);
  const cabX = interpolate(frame, [0, 384], [-220, 1180]);
  const wheelRot = frame * 15;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ecoRetroSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#ecoRetroSky)" />

        {/* CLOSE-UP LIMESTONE FACADE RETROFITTED WITH HIGH-INSULATION WINDOWS */}
        <rect x="195" y="535" width="690" height="1165" fill="#f1f5f9" stroke="#0f172a" strokeWidth="6" />
        {/* Vertical Art Deco Chrome Trim Pillars */}
        {[315, 540, 765].map((vx) => (
          <line key={`rcol-${vx}`} x1={vx} y1="535" x2={vx} y2="1700" stroke="#94a3b8" strokeWidth="10" />
        ))}

        {/* Grid Of Triple-Insulated High-Efficiency Windows Turning Emerald/Sapphire */}
        {[615, 795, 975, 1155, 1335].map((wy, ri) =>
          [245, 425, 650, 815].map((wx, ci) => {
            const idxOrder = ri * 4 + ci;
            const retroDone = idxOrder / 20 <= retrofitPct;
            return (
              <g key={`rw-${ri}-${ci}`} transform={`translate(${wx - 44}, ${wy})`}>
                <rect
                  x="0"
                  y="0"
                  width="88"
                  height="118"
                  rx="6"
                  fill={retroDone ? "#16a34a" : "#fb923c"}
                  stroke="#0f172a"
                  strokeWidth="4.5"
                />
                {retroDone && (
                  <line x1="16" y1="18" x2="72" y2="100" stroke="#bbf7d0" strokeWidth="5" opacity="0.6" />
                )}
              </g>
            );
          })
        )}

        {/* Solar Sun Rays Hitting Insulated Glass & Deflecting Cleanly Outward */}
        <g transform="translate(85, 620)">
          <circle cx="0" cy="0" r="56" fill="#facc15" />
          <line x1="56" y1="32" x2="155" y2="95" stroke="#f59e0b" strokeWidth="8" />
          <line x1="155" y1="95" x2="75" y2="175" stroke="#4ade80" strokeWidth="8" strokeDasharray="12 8" />
          <text x="95" y="215" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#14532d" stroke="#ffffff" strokeWidth="4" paintOrder="stroke">
            PANTULKAN PANAS! ✓
          </text>
        </g>

        {/* Live Counter Over Open Facade Top */}
        <text x="540" y="485" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="28" fontWeight="900" fill="#14532d" stroke="#ffffff" strokeWidth="7" paintOrder="stroke">
          🌿 {winCount.toLocaleString("id-ID")}+ KACA INSULASI • HEMAT {energyCut}% ENERGI!
        </text>

        {/* Fifth Avenue Street & Hybrid Yellow Cab Passing Smoothly */}
        <rect x="0" y="1680" width="1080" height="240" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />
        <g transform={`translate(${cabX}, 1595)`}>
          <path d="M 10 38 L 48 16 L 145 16 L 178 40 L 210 46 L 214 88 L 10 88 Z" fill="#facc15" stroke="#0f172a" strokeWidth="4" />
          <rect x="198" y="54" width="16" height="14" rx="3" fill="#fef08a" />
          <g transform={`translate(54, 88) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="18" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3.5" />
          </g>
          <g transform={`translate(166, 88) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="18" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3.5" />
          </g>
        </g>

        <TimeForgeTopInfoCard
          category="MODERNISASI HIJAU (2009–2011)"
          title="6.500+ JENDELA INSULASI TINGGI"
          accentColor="#4ade80"
          chips={[
            { label: "TAHUN RENOVASI", value: "2009 — 2011", color: "#38bdf8" },
            { label: "JENDELA DIGANTI", value: ">6.500 KACA INSULASI", color: "#fde047" },
            { label: "EFISIENSI", value: "HEMAT ENERGI 40% ✓", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Eco Retrofit Engineers Inspecting Glass Panes */}
      {[
        { x: 105, scale: 0.145, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 965, scale: 0.145, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s4-ec-${idx}`}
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
// SCENE 5 (1620 - 1998f | 378f): PENUTUP — IKON NEW YORK ABADI & CTA
// ============================================================================
const Scene5PenutupIkonRekayasaAbadi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const beaconPulse = 0.45 + Math.abs(Math.sin(frame * 0.15)) * 0.55;
  const cabX = interpolate(frame, [0, 378], [-220, 1180]);
  const wheelRot = frame * 15;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="nycSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#9a3412" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#nycSunsetSky)" />
        <circle cx="540" cy="835" r="205" fill="#fef08a" opacity="0.34" />

        {/* Manhattan Sunset Skyline Silhouettes */}
        <rect x="40" y="1220" width="155" height="480" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
        <rect x="885" y="1180" width="155" height="520" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />

        {/* Completed Glowing Green-Lit Empire State Building */}
        <EmpireStateFacade x={540} yBase={1700} scale={0.96} buildRatio={1} beaconGlow={beaconPulse} />

        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />
        <rect x="0" y="1678" width="1080" height="22" fill="#facc15" stroke="#0f172a" strokeWidth="4" />

        <g transform={`translate(${cabX}, 1595)`}>
          <path d="M 10 38 L 48 16 L 145 16 L 178 40 L 210 46 L 214 88 L 10 88 Z" fill="#facc15" stroke="#0f172a" strokeWidth="4" />
          <rect x="198" y="54" width="16" height="14" rx="3" fill="#fef08a" />
          <g transform={`translate(54, 88) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="18" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3.5" />
          </g>
          <g transform={`translate(166, 88) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="18" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3.5" />
          </g>
        </g>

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
            🏙️ EMPIRE STATE BUILDING • REKAYASA KILAT &amp; HEMAT ENERGI
          </text>
          <text x="490" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#ffffff">
            1930–1931 (410 Hari, 381m) • Prefabrikasi Just-In-Time &amp; Rel Mini
          </text>
          <text x="490" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#4ade80">
            → Renovasi 2009–2011: 6.500+ Jendela Insulasi Pangkas 40% Energi
          </text>
          <text x="490" y="194" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8">
            💬 Pencakar Langit Dunia Mana Lagi yang Wajib Dibedah Architales?
          </text>
        </g>
      </svg>

      {[
        { x: 115, scale: 0.145, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 255, scale: 0.155, accessory: "colonial_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 825, scale: 0.155, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 965, scale: 0.145, accessory: "headband" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s5-e-${idx}`}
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
// MAIN COMPOSITION: EMPIRE STATE BUILDING (LOCKED TIMEFORGE SHELL + BGM + SFX)
// ============================================================================
export const EmpireStateBuildingExplainer: React.FC = () => {
  return (
    <TimeForgeSceneShell
      narrationFile="audio/empire_state_narasi.mp3"
      subtitleWords={SUBTITLE_WORDS}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="ARSITEKTUR NEW YORK"
      badgeTitle="REKOR 410 HARI!"
      sfxLayer={
        <>
          <VehicleSfxCue from={120} durationInFrames={84} kind="car_pass" volume={0.34} />
          <SceneSfxCue from={220} durationInFrames={66} sfx="construction" volume={0.34} />
          <VehicleSfxCue from={495} durationInFrames={84} kind="car_pass" volume={0.38} />
          <SceneSfxCue from={640} durationInFrames={66} sfx="construction" volume={0.34} />
          <SceneSfxCue from={960} durationInFrames={66} sfx="construction" volume={0.38} />
          <VehicleSfxCue from={1340} durationInFrames={84} kind="car_pass" volume={0.32} />
          <SceneSfxCue from={1495} durationInFrames={30} sfx="stamp" volume={0.38} />
          <VehicleSfxCue from={1740} durationInFrames={84} kind="car_pass" volume={0.34} />
        </>
      }
    >
      <Series>
        <Series.Sequence durationInFrames={460}>
          <Scene1Rekor410HariDan381Meter />
        </Series.Sequence>
        <Series.Sequence durationInFrames={405}>
          <Scene2PrefabrikasiJustInTimeManhattan />
        </Series.Sequence>
        <Series.Sequence durationInFrames={371}>
          <Scene3RelKeretaMiniDiDalamGedung />
        </Series.Sequence>
        <Series.Sequence durationInFrames={384}>
          <Scene4RenovasiHijau6500Jendela40Persen />
        </Series.Sequence>
        <Series.Sequence durationInFrames={378}>
          <Scene5PenutupIkonRekayasaAbadi />
        </Series.Sequence>
      </Series>
    </TimeForgeSceneShell>
  );
};
