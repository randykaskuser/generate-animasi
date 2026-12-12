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
import subtitlesData from "../content/kansai-international-airport/subtitles.json";

export const VIDEO_FPS = subtitlesData.fps; // 30
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.durationFrames; // 2772 frames (91.91s)

// Exact narration pause midpoints locked from content/kansai-international-airport/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 667; // 0..667: Pulau Buatan Raksasa 4 KM di Teluk Osaka (1987–1994)
const SCENE_2_START = 667;
const SCENE_2_DUR = 540; // 667..1207: Penurunan Tanah Ekstrem (Land Subsidence > 11 Meter)
const SCENE_3_START = 1207;
const SCENE_3_DUR = 535; // 1207..1742: Jutaan Saluran Pasir Vertikal (Sand Drains) Memeras Lumpur
const SCENE_4_START = 1742;
const SCENE_4_DUR = 604; // 1742..2346: 900+ Dongkrak Hidrolik, Pelat Baja & Uji Gempa Kobe 1995
const SCENE_5_START = 2346;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 2346..2772: Mahakarya Teknik Sipil & Sky Gate Bridge R

// ----------------------------------------------------------------------------
// PROPORTIONAL ENGINEER / ARCHITECT FIGURE (Stickman scale 0.135..0.155)
// ----------------------------------------------------------------------------
interface KansaiFigureProps {
  x: number;
  footY?: number;
  scale?: number;
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  accessory?: "hard_hat" | "headband" | "none";
  flipX?: boolean;
  zIndex?: number;
}

const KansaiFigure: React.FC<KansaiFigureProps> = ({
  x,
  footY = 1708,
  scale = 0.148,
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
// AUTHENTIC REAL-LIFE KANSAI INTERNATIONAL AIRPORT SILHOUETTE & TERMINAL 1
// Renzo Piano's Iconic 1.7 KM Aerodynamic Wing Roof + Tapered White ATC Tower
// ----------------------------------------------------------------------------
const KansaiTerminalComplex: React.FC<{
  baseY?: number;
  sunsetMode?: boolean;
  beaconPulse?: number;
}> = ({ baseY = 1185, sunsetMode = false, beaconPulse = 0.8 }) => (
  <g id="kansaiAirportComplex">
    {/* 1. ICONIC SLENDER KANSAI AIR TRAFFIC CONTROL TOWER (Right-Center Back) */}
    <g transform={`translate(765, ${baseY - 40})`}>
      {/* Tapered Metallic White Tower Shaft */}
      <polygon points="-24,0 24,0 14,-285 -14,-285" fill={sunsetMode ? "#fde68a" : "#f1f5f9"} stroke="#334155" strokeWidth="3" />
      {/* Structural Rib Bands on Tower */}
      {[-65, -135, -205].map((ty, i) => (
        <line key={`tr-${i}`} x1="-18" y1={ty} x2="18" y2={ty} stroke="#94a3b8" strokeWidth="2.5" />
      ))}
      {/* Flared Glass ATC Observation Cab */}
      <polygon points="-24,-285 24,-285 38,-335 -38,-335" fill="#0f172a" stroke="#64748b" strokeWidth="3" />
      <polygon points="-32,-324 32,-324 22,-292 -22,-292" fill={sunsetMode ? "#fef08a" : "#38bdf8"} opacity={sunsetMode ? 0.85 : 0.72} />
      {/* Roof Cap, Radar Radome & Blinking Aviation Beacon */}
      <rect x="-42" y="-348" width="84" height="14" rx="4" fill="#e2e8f0" stroke="#334155" strokeWidth="2.5" />
      <circle cx="0" cy="-366" r="14" fill="#ffffff" stroke="#64748b" strokeWidth="2.5" />
      <line x1="0" y1="-380" x2="0" y2="-406" stroke="#94a3b8" strokeWidth="3" />
      <circle cx="0" cy="-408" r="7" fill="#ef4444" opacity={beaconPulse} />
      <circle cx="0" cy="-408" r="16" fill="#ef4444" opacity={beaconPulse * 0.28} />
    </g>

    {/* 2. RENZO PIANO'S 1.7 KM AERODYNAMIC WING-SHAPED TERMINAL 1 */}
    <g transform={`translate(540, ${baseY})`}>
      {/* Left & Right Elongated Boarding Concourse Wings */}
      <rect x="-460" y="-76" width="920" height="46" rx="4" fill={sunsetMode ? "#1e293b" : "#334155"} stroke="#0f172a" strokeWidth="3" />
      {/* Illuminated Terminal Glass Curtain Wall Windows */}
      {Array.from({ length: 24 }).map((_, i) => (
        <rect
          key={`tw-${i}`}
          x={-444 + i * 37.5}
          y="-68"
          width="26"
          height="28"
          rx="2"
          fill={sunsetMode ? "#facc15" : "#bae6fd"}
          opacity={sunsetMode ? 0.82 : 0.78}
        />
      ))}

      {/* Sweeping Silver Airfoil Wave Roof (Spanning Full 1.7 KM Profile) */}
      <path
        d="M -478 -72 Q -255 -86 -145 -132 Q 0 -178 145 -132 Q 255 -86 478 -72 L 465 -54 Q 245 -68 138 -110 Q 0 -148 -138 -110 Q -245 -68 -465 -54 Z"
        fill={sunsetMode ? "#fef3c7" : "#e2e8f0"}
        stroke="#475569"
        strokeWidth="3"
      />
      {/* Aerodynamic Stainless Steel Roof Ribs */}
      {[-340, -240, -140, -55, 0, 55, 140, 240, 340].map((rx, i) => (
        <line key={`rb-${i}`} x1={rx} y1="-126" x2={rx} y2="-70" stroke="#94a3b8" strokeWidth="2" opacity="0.55" />
      ))}

      {/* Central Terminal Main Hall Glass Atrium */}
      <path
        d="M -148 -72 Q 0 -138 148 -72 L 148 -30 L -148 -30 Z"
        fill={sunsetMode ? "#f59e0b" : "#0284c7"}
        opacity={sunsetMode ? 0.65 : 0.75}
        stroke="#0f172a"
        strokeWidth="3"
      />
      {/* Steel Truss Arches Visible Inside Main Hall */}
      {[-95, -45, 0, 45, 95].map((ax, i) => (
        <line key={`ta-${i}`} x1={ax} y1="-108" x2={ax} y2="-30" stroke="#e2e8f0" strokeWidth="2.5" opacity="0.7" />
      ))}

      {/* Ground Apron & Jet Bridges */}
      <rect x="-480" y="-30" width="960" height="32" fill="#475569" stroke="#1e293b" strokeWidth="3" />
    </g>
  </g>
);

// ----------------------------------------------------------------------------
// FORWARD-FLYING COMMERCIAL JETLINER (Nose Facing Strictly RIGHT)
// ----------------------------------------------------------------------------
const ForwardJetliner: React.FC<{
  x: number;
  y: number;
  scale?: number;
  pitchDeg?: number;
}> = ({ x, y, scale = 1, pitchDeg = 0 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${pitchDeg}) scale(${scale})`}>
    {/* Tail Fin (Left Rear) */}
    <polygon points="-98,-4 -128,-52 -96,-52 -72,-4" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
    {/* Back Horizontal Stabilizer */}
    <polygon points="-104,-6 -122,-18 -96,-14" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
    {/* Sleek White Fuselage Pointing Right */}
    <path
      d="M -108 -6 L 78 -14 Q 114 -12 124 2 Q 112 12 72 12 L -108 8 Z"
      fill="#f8fafc"
      stroke="#334155"
      strokeWidth="2.8"
    />
    {/* Cabin Stripe & Cockpit Windshield on Right Nose */}
    <line x1="-88" y1="2" x2="78" y2="2" stroke="#0284c7" strokeWidth="4" />
    <polygon points="88,-10 108,-6 102,0 84,-2" fill="#0f172a" />
    {/* Swept Main Wing & Jet Engine Pod */}
    <polygon points="-24,2 34,2 -14,28 -48,26" fill="#cbd5e1" stroke="#475569" strokeWidth="2.5" />
    <rect x="-8" y="14" width="34" height="14" rx="6" fill="#64748b" stroke="#1e293b" strokeWidth="2.5" />
    <ellipse cx="26" cy="21" rx="4" ry="7" fill="#0f172a" />
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: PULAU BUATAN RAKSASA 4 KM DI TENGAH TELUK OSAKA (1987–1994) (0..667)
// ----------------------------------------------------------------------------
const Scene1PulauBuatanOsaka: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Commercial Jetliner Accelerating & Climbing FORWARD Left -> Right!
  const jetX = interpolate(frame, [40, 440], [-220, 1260], { extrapolateRight: "clamp" });
  const jetY = interpolate(frame, [40, 210, 440], [1285, 1285, 960], { extrapolateRight: "clamp" });
  const jetPitch = interpolate(frame, [195, 270, 440], [0, -14, -12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const offshoreCalloutPop = spring({ frame: Math.max(0, frame - 58), fps, config: { damping: 14, stiffness: 120 } });

  const waveShift = Math.sin(frame * 0.08) * 14;
  const beaconPulse = 0.45 + 0.55 * Math.sin(frame * 0.2);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="osakaDaySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>

          <linearGradient id="osakaBayWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="55%" stopColor="#0c4a6e" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>
        </defs>

        {/* 1. Full-Canvas Crisp Japanese Coastal Sky & Distant Osaka Mainland Skyline (5 KM Away) */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1080" fill="url(#osakaDaySky)" />

        {/* Distant Osaka City Skyline Silhouette Across the 5 KM Bay */}
        <g opacity="0.42" fill="#1e3a8a">
          <rect x="30" y="905" width="44" height="125" />
          <rect x="82" y="870" width="56" height="160" />
          <rect x="148" y="925" width="48" height="105" />
          <rect x="208" y="885" width="62" height="145" />
          <rect x="285" y="935" width="52" height="95" />
          <rect x="820" y="910" width="52" height="120" />
          <rect x="885" y="868" width="58" height="162" />
          <rect x="955" y="915" width="48" height="115" />
          <rect x="1012" y="930" width="55" height="100" />
        </g>

        {/* Distant Sky Gate Bridge R Stretching Toward Osaka Mainland (Upper Left) */}
        <g opacity="0.72">
          <line x1="0" y1="1010" x2="290" y2="1085" stroke="#475569" strokeWidth="8" />
          <line x1="0" y1="1026" x2="290" y2="1098" stroke="#1e293b" strokeWidth="5" />
          {[40, 100, 160, 220].map((bx, i) => (
            <rect key={`dbp-${i}`} x={bx} y="1020" width="12" height="80" fill="#64748b" />
          ))}
        </g>

        {/* 2. DEEP OSAKA BAY SEA WATERS SURROUNDING THE ARTIFICIAL ISLAND */}
        <rect x="0" y="1030" width={VIDEO_WIDTH} height="670" fill="url(#osakaBayWater)" />
        {/* Animated Shimmering Bay Waves */}
        {[1065, 1110, 1485, 1555, 1625].map((wy, i) => (
          <g key={`ow-${i}`} transform={`translate(${i % 2 === 0 ? waveShift : -waveShift}, 0)`} opacity="0.35">
            <line x1="40" y1={wy} x2="220" y2={wy} stroke="#7dd3fc" strokeWidth="4" strokeLinecap="round" />
            <line x1="390" y1={wy + 8} x2="640" y2={wy + 8} stroke="#bae6fd" strokeWidth="4" strokeLinecap="round" />
            <line x1="780" y1={wy - 4} x2="1010" y2={wy - 4} stroke="#7dd3fc" strokeWidth="4" strokeLinecap="round" />
          </g>
        ))}

        {/* 3. MASSIVE 4 KM RECLAIMED ARTIFICIAL ISLAND & TETRAPOD SEAWALL */}
        <g id="artificialIslandPlatform">
          {/* Sloped Rock & Concrete Tetrapod Seawall Embankment */}
          <polygon points="0,1415 1080,1415 1080,1455 0,1455" fill="#64748b" stroke="#1e293b" strokeWidth="3.5" />
          <polygon points="0,1365 1080,1365 1080,1415 0,1415" fill="#94a3b8" stroke="#334155" strokeWidth="3" />
          {/* Armored Seawall Rocks Along Waterline */}
          {Array.from({ length: 18 }).map((_, i) => (
            <circle key={`sr-${i}`} cx={30 + i * 60} cy="1442" r="22" fill={i % 2 === 0 ? "#475569" : "#64748b"} stroke="#0f172a" strokeWidth="2.5" />
          ))}
          {/* Runway 06R/24L Asphalt Tarmac Deck (Y = 1235..1365) */}
          <rect x="0" y="1235" width={VIDEO_WIDTH} height="130" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
          {/* Runway Centerline Dashed Markings */}
          {Array.from({ length: 9 }).map((_, i) => (
            <rect key={`rw-${i}`} x={25 + i * 120} y="1296" width="68" height="10" rx="3" fill="#f8fafc" opacity="0.88" />
          ))}
          <text x="95" y="1276" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#facc15" opacity="0.85">
            06R
          </text>
          <text x="945" y="1276" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#facc15" opacity="0.85">
            24L
          </text>
        </g>

        {/* 4. AUTHENTIC KANSAI TERMINAL 1 + CONTROL TOWER SEATED ON ISLAND */}
        <KansaiTerminalComplex baseY={1235} beaconPulse={beaconPulse} />

        {/* 5. FORWARD-MOVING JETLINER TAKING OFF LEFT -> RIGHT */}
        <ForwardJetliner x={jetX} y={jetY} scale={0.95} pitchDeg={jetPitch} />

        {/* 6. DIMENSION CALLOUTS: 5 KM LEPAS PANTAI (Pops After Cover Title) & PULAU BUATAN 4 KM */}
        <g transform={`translate(275, 595) scale(${offshoreCalloutPop})`} opacity={offshoreCalloutPop}>
          <rect x="-200" y="-34" width="400" height="68" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
            5 KM DI TENGAH TELUK OSAKA
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#e2e8f0">
            Bebas Kebisingan Kota • Operasi 24 Jam
          </text>
        </g>

        <g transform="translate(540, 1482)">
          <line x1="-450" y1="0" x2="450" y2="0" stroke="#facc15" strokeWidth="3.5" strokeDasharray="12 8" />
          <polygon points="-455,0 -435,-9 -435,9" fill="#facc15" />
          <polygon points="455,0 435,-9 435,9" fill="#facc15" />
          <rect x="-250" y="-22" width="500" height="44" rx="22" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            PULAU BUATAN RAKSASA: PANJANG 4 KM × LEBAR 1,25 KM
          </text>
        </g>

        {/* 7. Foreground Seawall Promenade Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="JEPANG • REKAYASA PULAU BUATAN"
          title="BANDARA INTERNASIONAL KANSAI"
          chips={[
            { label: "Konstruksi", value: "1987 – 1994", color: "#facc15" },
            { label: "Lokasi", value: "5 km Lepas Pantai", color: "#38bdf8" },
            { label: "Ukuran Pulau", value: "4 km × 1,25 km", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Engineers Surveying the Artificial Island from Seawall */}
      <KansaiFigure x={140} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <KansaiFigure x={295} footY={1708} scale={0.15} pose="proud" face="confident" accessory="hard_hat" />
      <KansaiFigure x={455} footY={1708} scale={0.145} pose="point_forward" face="confident" accessory="none" />
      <KansaiFigure x={645} footY={1708} scale={0.148} pose="proud" face="determined" accessory="hard_hat" flipX />
      <KansaiFigure x={810} footY={1708} scale={0.15} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <KansaiFigure x={950} footY={1708} scale={0.145} pose="proud" face="confident" accessory="none" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: PENURUNAN TANAH EKSTREM (LAND SUBSIDENCE > 11 METER) (667..1207)
// ----------------------------------------------------------------------------
const Scene2LandSubsidence: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Live Real-Time Subsidence Physics: Reclaimed island settles downward into soft alluvial mud!
  const sinkPx = interpolate(frame, [30, 380], [0, 128], { extrapolateRight: "clamp" });
  const sinkMeters = interpolate(frame, [30, 380], [0, 11.5], { extrapolateRight: "clamp" });
  const alertPulse = 0.5 + 0.5 * Math.sin(frame * 0.25);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="subSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="60%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          <linearGradient id="bayDeepCross" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0c4a6e" />
          </linearGradient>

          <linearGradient id="softAlluvialMud" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="55%" stopColor="#5c2d0c" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>
        </defs>

        {/* 1. Dramatic Geotechnical Cross-Section Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="920" fill="url(#subSkyGrad)" />

        {/* 2. OSAKA BAY WATER LAYER (Y = 825..1080) */}
        <rect x="0" y="825" width={VIDEO_WIDTH} height="260" fill="url(#bayDeepCross)" />
        <line x1="0" y1="825" x2={VIDEO_WIDTH} y2="825" stroke="#7dd3fc" strokeWidth="5" />
        <text x="65" y="925" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#bae6fd">
          AIR LAUT
        </text>
        <text x="65" y="948" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#7dd3fc">
          Kedalaman ~20 m
        </text>

        {/* 3. SOFT ALLUVIAL CLAY LAYER (COMPRESSING VISIBLY UNDER ISLAND WEIGHT!) */}
        <rect x="0" y="1080" width={VIDEO_WIDTH} height="330" fill="url(#softAlluvialMud)" stroke="#291305" strokeWidth="3.5" />
        {/* Wavy Soft Mud Compression Ripples */}
        {[1140, 1215, 1295, 1365].map((my, i) => (
          <path
            key={`mw-${i}`}
            d={`M 0 ${my} Q 270 ${my - 12} 540 ${my + sinkPx * 0.48} T 1080 ${my}`}
            fill="none"
            stroke="#92400e"
            strokeWidth="3.5"
            opacity="0.65"
          />
        ))}
        <text x="540" y="1355" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#fde68a">
          LAPISAN LUMPUR ALUVIAL LUNAK (~20 METER) — TERKOMPRESI BERAT PULAU!
        </text>

        {/* 4. DEEPER PLEISTOCENE CLAY BEDROCK STRATA (Y = 1410..1700) */}
        <rect x="0" y="1410" width={VIDEO_WIDTH} height="290" fill="#1c1917" stroke="#44403c" strokeWidth="3.5" />
        <text x="540" y="1505" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#a8a29e">
          LAPISAN LEMPUNG PLEISTOSEN (TERUS MEMADAT LAMBAT HINGGA KINI)
        </text>

        {/* 5. RECLAIMED ISLAND BODY SINKING VISIBLY DOWNWARD BY sinkPx! */}
        <g id="sinkingArtificialIsland" transform={`translate(0, ${sinkPx})`}>
          {/* Massive Reclaimed Earth & Crushed Rock Mound (180 Million m³!) */}
          <polygon
            points="210,750 870,750 960,1110 120,1110"
            fill="#64748b"
            stroke="#1e293b"
            strokeWidth="4"
          />
          <polygon
            points="230,750 850,750 895,910 185,910"
            fill="#94a3b8"
            stroke="#334155"
            strokeWidth="3"
          />
          {/* Terminal & Control Tower Miniature Silhouette Riding on Sinking Island */}
          <path
            d="M 285 750 Q 540 675 795 750 Z"
            fill="#e2e8f0"
            stroke="#334155"
            strokeWidth="3.5"
          />
          <rect x="330" y="725" width="420" height="25" fill="#0284c7" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="755" y="655" width="20" height="95" fill="#f1f5f9" stroke="#334155" strokeWidth="2.5" />
          <polygon points="745,655 785,655 792,635 738,635" fill="#0f172a" stroke="#64748b" strokeWidth="2" />

          {/* Downward Gravitational Compression Arrows Inside Island */}
          {[360, 540, 720].map((ax, i) => (
            <g key={`da-${i}`} transform={`translate(${ax}, 965)`}>
              <line x1="0" y1="-48" x2="0" y2="52" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" />
              <polygon points="0,68 -16,42 16,42" fill="#ef4444" />
            </g>
          ))}
        </g>

        {/* 6. ORIGINAL DESIGN ELEVATION REFERENCE LINE (FIXED AT Y = 750) */}
        <line x1="150" y1="750" x2="930" y2="750" stroke="#facc15" strokeWidth="4" strokeDasharray="14 8" />
        <rect x="210" y="555" width="355" height="44" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="2.5" />
        <text x="387" y="582" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#facc15">
          ELEVASI RENCANA AWAL (0,0 M)
        </text>
        <line x1="387" y1="599" x2="387" y2="748" stroke="#facc15" strokeWidth="2.5" strokeDasharray="6 5" />

        {/* Live Subsidence Meter Callout Card (Upper Right @ Y = 580) */}
        <g transform="translate(815, 585)">
          <rect x="-185" y="-56" width="370" height="114" rx="16" fill="rgba(127, 29, 29, 0.94)" stroke="#ef4444" strokeWidth="4" />
          <text x="0" y="-22" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#fecaca">
            PENURUNAN TANAH (LAND SUBSIDENCE)
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="34" fontWeight="900" fill="#facc15">
            -{sinkMeters.toFixed(1)} METER
          </text>
          <text x="0" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#fca5a5" opacity={0.7 + 0.3 * alertPulse}>
            Jauh Melebihi Prediksi Awal 5–7 Meter!
          </text>
        </g>

        {/* 7. Foreground Geotechnical Inspection Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="TANTANGAN GEOLOGI EKSTREM"
          title="PENURUNAN TANAH HINGGA 11+ METER"
          chips={[
            { label: "Dasar Laut", value: "Lumpur Aluvial Lunak", color: "#facc15" },
            { label: "Total Ambles", value: "> 11,5 Meter", color: "#ef4444" },
            { label: "Timbunan Tanah", value: "180 Juta m³", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Geotechnical Engineers Studying Subsidence Gauges */}
      <KansaiFigure x={165} footY={1708} scale={0.148} pose="shocked" face="shocked" accessory="hard_hat" />
      <KansaiFigure x={335} footY={1708} scale={0.15} pose="point_forward" face="determined" accessory="hard_hat" />
      <KansaiFigure x={525} footY={1708} scale={0.145} pose="lunge_action" face="determined" accessory="hard_hat" />
      <KansaiFigure x={720} footY={1708} scale={0.15} pose="point_forward" face="determined" accessory="hard_hat" flipX />
      <KansaiFigure x={900} footY={1708} scale={0.148} pose="shocked" face="shocked" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: JUTAAN SALURAN PASIR VERTIKAL (SAND DRAINS) MEMERAS LUMPUR (1207..1742)
// ----------------------------------------------------------------------------
const Scene3SandDrains: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Active Pile-Driving Depth & Rising Squeezed Pore-Water Cycle
  const driveProgress = interpolate(frame, [15, 160], [0, 1], { extrapolateRight: "clamp" });
  const waterRise = (frame * 3.8) % 210;
  const hammerBob = Math.sin(frame * 0.75) * 8;

  const sandColumnXs = [150, 260, 370, 480, 590, 700, 810, 920];

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="bargeSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>

          <linearGradient id="seaWaterCut" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>
        </defs>

        {/* 1. Marine Engineering Construction Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="900" fill="url(#bargeSkyGrad)" />

        {/* 2. OSAKA BAY WATER LAYER (Y = 855..1095) */}
        <rect x="0" y="855" width={VIDEO_WIDTH} height="240" fill="url(#seaWaterCut)" />
        <line x1="0" y1="855" x2={VIDEO_WIDTH} y2="855" stroke="#7dd3fc" strokeWidth="5" />

        {/* 3. FLOATING JAPANESE SAND-DRAIN PILE-DRIVER BARGE ON SEA SURFACE */}
        <g id="sandDrainBarge" transform="translate(540, 855)">
          {/* Heavy Steel Pontoon Hull */}
          <polygon points="-245,0 245,0 225,42 -225,42" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3.5" />
          <rect x="-245" y="-22" width="490" height="24" fill="#334155" stroke="#0f172a" strokeWidth="3" />
          {/* Control Cabin & Sand Hopper */}
          <rect x="-195" y="-82" width="115" height="60" rx="4" fill="#f8fafc" stroke="#334155" strokeWidth="3" />
          <rect x="-178" y="-68" width="80" height="24" rx="2" fill="#38bdf8" />
          <polygon points="85,-22 195,-22 175,-88 105,-88" fill="#eab308" stroke="#78350f" strokeWidth="3" />
          {/* Tall Vertical Steel Pile-Driving Leader Tower */}
          <rect x="-24" y="-275" width="48" height="255" fill="none" stroke="#facc15" strokeWidth="5" />
          {[-245, -195, -145, -95, -45].map((ly, i) => (
            <line key={`bl-${i}`} x1="-24" y1={ly} x2="24" y2={ly + 32} stroke="#facc15" strokeWidth="3" />
          ))}
          {/* Oscillating Vibratory Hammer Driving Sand Pipe */}
          <rect x="-32" y={-190 + hammerBob} width="64" height="44" rx="6" fill="#ea580c" stroke="#7c2d12" strokeWidth="3" />
          <rect x="-10" y="-146" width="20" height="390" fill="#94a3b8" stroke="#334155" strokeWidth="2.5" />
        </g>

        {/* 4. SAND BLANKET DRAINAGE LAYER AT SEABED TOP (Y = 1085..1130) */}
        <rect x="0" y="1085" width={VIDEO_WIDTH} height="48" fill="#fde047" stroke="#a16207" strokeWidth="3" />
        <text x="540" y="1115" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#78350f">
          SELIMUT PASIR DRAINASE (ALIRKAN AIR KELUAR KE LAUT)
        </text>

        {/* 5. SOFT ALLUVIAL MUD LAYER BEING DEWATERED & COMPACTED (Y = 1133..1435) */}
        <rect x="0" y="1133" width={VIDEO_WIDTH} height="302" fill="#5c2d0c" stroke="#291305" strokeWidth="3.5" />

        {/* 2.2 MILLION VERTICAL SAND DRAIN COLUMNS DRIVEN THROUGH MUD! */}
        {sandColumnXs.map((sx, idx) => {
          const colH = 290 * Math.min(1, Math.max(0.25, driveProgress * 1.4 - idx * 0.06));
          const dropY = 1410 - ((waterRise + idx * 28) % 265);
          return (
            <g key={`sd-${idx}`}>
              {/* Golden Vertical Sand Column Pipe */}
              <rect
                x={sx - 15}
                y="1133"
                width="30"
                height={colH}
                rx="4"
                fill="#facc15"
                stroke="#92400e"
                strokeWidth="2.5"
              />
              {/* Lateral Water Squeezing Arrows Entering Sand Column */}
              <path
                d={`M ${sx - 44} ${1235 + (idx % 2) * 65} L ${sx - 20} ${1235 + (idx % 2) * 65}`}
                stroke="#38bdf8"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d={`M ${sx + 44} ${1280 + (idx % 2) * 55} L ${sx + 20} ${1280 + (idx % 2) * 55}`}
                stroke="#38bdf8"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Rising Squeezed Pore-Water Droplet Flowing Upward Inside Sand Pipe! */}
              <circle
                cx={sx}
                cy={dropY}
                r="8"
                fill="#38bdf8"
                stroke="#e0f2fe"
                strokeWidth="2"
                opacity={dropY > 1140 ? 0.92 : 0}
              />
            </g>
          );
        })}

        {/* Compacted Stable Pleistocene Clay Base (Y = 1435..1700) — Pill Cleared Above All Stickmen! */}
        <rect x="0" y="1435" width={VIDEO_WIDTH} height="265" fill="#1c1917" stroke="#44403c" strokeWidth="3" />
        <rect x="195" y="1454" width="690" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="2.5" />
        <text x="540" y="1483" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#4ade80">
          2,2 JUTA SALURAN PASIR = PERAS AIR LUMPUR SEPERTI SPONS AGAR PADAT!
        </text>

        {/* 6. CIRCULAR MAGNIFYING LOUPE: PRINSIP SAND DRAIN (Upper Left @ 195, 615) */}
        <g id="sandDrainLoupe" transform="translate(205, 610)">
          <circle cx="0" cy="0" r="118" fill="#451a03" stroke="#facc15" strokeWidth="5" />
          {/* Magnified Vertical Sand Pipe */}
          <rect x="-26" y="-110" width="52" height="220" fill="#facc15" stroke="#92400e" strokeWidth="3" />
          {/* Horizontal Cyan Water Arrows Squeezing Into Sand Pipe & Flowing UP */}
          <line x1="-88" y1="22" x2="-34" y2="22" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
          <polygon points="-28,22 -44,13 -44,31" fill="#38bdf8" />
          <line x1="88" y1="-16" x2="34" y2="-16" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
          <polygon points="28,-16 44,-25 44,-7" fill="#38bdf8" />
          {/* Upward Flow Arrow Inside Sand */}
          <line x1="0" y1="75" x2="0" y2="-65" stroke="#0284c7" strokeWidth="7" strokeLinecap="round" />
          <polygon points="0,-82 -14,-58 14,-58" fill="#0284c7" />
          {/* Caption Pill Below Loupe */}
          <rect x="-145" y="128" width="290" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="155" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#38bdf8">
            AIR DIPERAS NAIK KELUAR LUMPUR
          </text>
        </g>

        {/* Compact Status Pill at Upper Right (@ 855, 575) */}
        <g transform="translate(845, 575)">
          <rect x="-175" y="-36" width="350" height="72" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            SAND DRAIN VERTICAL PILES
          </text>
          <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#4ade80">
            Ø 40 cm • Kedalaman 20 Meter
          </text>
        </g>

        {/* 7. Foreground Construction Deck Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="REKAYASA GEOTEKNIK BAWAH LAUT"
          title="JUTAAN SALURAN PASIR (SAND DRAINS)"
          chips={[
            { label: "Jumlah Kolom", value: "2,2 Juta Saluran", color: "#facc15" },
            { label: "Mekanisme", value: "Peras Air Lumpur", color: "#38bdf8" },
            { label: "Hasil", value: "Tanah Padat Merata", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Marine Engineers Supervising Sand-Drain Compaction */}
      <KansaiFigure x={150} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <KansaiFigure x={310} footY={1708} scale={0.15} pose="lunge_action" face="determined" accessory="hard_hat" />
      <KansaiFigure x={515} footY={1708} scale={0.145} pose="proud" face="confident" accessory="hard_hat" />
      <KansaiFigure x={720} footY={1708} scale={0.15} pose="point_forward" face="determined" accessory="hard_hat" flipX />
      <KansaiFigure x={905} footY={1708} scale={0.148} pose="proud" face="confident" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: 900+ DONGKRAK HIDROLIK, PELAT BAJA PENGGANJAL & UJI GEMPA (1742..2346)
// ----------------------------------------------------------------------------
const Scene4HydraulicJacksSeismic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Phase 1 (frames 15..200): Hydraulic jacks lift giant terminal column & engineers insert steel shim plates!
  const jackLift = interpolate(frame, [20, 120, 180], [0, 32, 26], { extrapolateRight: "clamp" });
  const shimSlideX = interpolate(frame, [85, 165], [145, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shimOpacity = interpolate(frame, [75, 100], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Phase 2 (frames 245..520): REAL SEISMIC SIMULATION — Great Hanshin / Kobe 1995 Earthquake (M 6.9)!
  const seismic = computeSeismicSimulation(frame, 245, 520, 0, 11);
  const elasticSwayDeg = seismic.active
    ? Math.sin((frame - 245) * 0.44) * 2.2 * (1 - seismic.progress * 0.45)
    : 0;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="jackChamberBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="52%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <linearGradient id="basementConcrete" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>

        {/* 1. Dramatic Engineering Cutaway Chamber Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#jackChamberBg)" />

        {/* Subterranean Foundation Mat Beneath Basement Jack Chamber (Y = 1430..1700) */}
        <rect x="0" y="1430" width={VIDEO_WIDTH} height="270" fill="#1c1917" stroke="#44403c" strokeWidth="3.5" />

        {/* 2. TERMINAL 1.7 KM FLEXIBLE STEEL FRAME + 900+ HYDRAULIC JACKS CHAMBER */}
        <g transform={`translate(${seismic.quakeX}, ${seismic.quakeY})`}>
          {/* Reinforced Concrete Foundation Pedestals Seated on Subsoil (Y = 1430) */}
          {[220, 540, 860].map((px, i) => (
            <g key={`ped-${i}`}>
              <rect x={px - 75} y="1370" width="150" height="60" rx="4" fill="url(#basementConcrete)" stroke="#64748b" strokeWidth="3" />
              {/* Twin Heavy Yellow-Orange Hydraulic Jacks Flanking Each Terminal Column */}
              <g transform={`translate(${px}, 1370)`}>
                {/* Left Hydraulic Cylinder & Extending Piston */}
                <rect x="-64" y="-68" width="28" height="68" rx="3" fill="#eab308" stroke="#78350f" strokeWidth="2.5" />
                <rect x="-57" y={-80 - jackLift} width="14" height={24 + jackLift} fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
                {/* Right Hydraulic Cylinder & Extending Piston */}
                <rect x="36" y="-68" width="28" height="68" rx="3" fill="#eab308" stroke="#78350f" strokeWidth="2.5" />
                <rect x="43" y={-80 - jackLift} width="14" height={24 + jackLift} fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
                {/* Sliding High-Strength Steel Shim Plates (Pelat Baja Pengganjal!) */}
                <g transform={`translate(${shimSlideX}, 0)`} opacity={shimOpacity}>
                  <rect x="-32" y="-26" width="64" height="12" rx="2" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="2" />
                  <rect x="-32" y="-13" width="64" height="12" rx="2" fill="#0284c7" stroke="#0c4a6e" strokeWidth="2" />
                </g>
              </g>
            </g>
          ))}

          {/* Lifted Steel Columns & Flexible Aerodynamic Terminal 1.7 KM Roof */}
          <g transform={`translate(0, ${-jackLift}) rotate(${elasticSwayDeg}, 540, 1290)`}>
            {/* Massive White Steel Terminal Columns */}
            {[220, 540, 860].map((cx, i) => (
              <g key={`tc-${i}`}>
                <rect x={cx - 24} y="925" width="48" height="365" fill="#e2e8f0" stroke="#334155" strokeWidth="3.5" />
                <rect x={cx - 72} y="1280" width="144" height="16" rx="3" fill="#94a3b8" stroke="#1e293b" strokeWidth="3" />
              </g>
            ))}

            {/* Level Terminal Floor Slab & Illuminated Concourse Glass */}
            <rect x="100" y="900" width="880" height="34" rx="4" fill="#64748b" stroke="#0f172a" strokeWidth="3.5" />
            <rect x="120" y="810" width="840" height="90" fill="#0284c7" opacity="0.58" stroke="#38bdf8" strokeWidth="3" />

            {/* Iconic Renzo Piano Curving Steel-Truss Roof */}
            <path
              d="M 85 815 Q 540 675 995 815 L 975 842 Q 540 715 105 842 Z"
              fill="#f1f5f9"
              stroke="#334155"
              strokeWidth="4"
            />

            {/* Emerald Laser Level Line Proving 1.7 KM Floor Remains 100% Flat! */}
            <line x1="90" y1="917" x2="990" y2="917" stroke="#4ade80" strokeWidth="4" strokeDasharray="14 8" />

            {/* Active Seismic Damping Arcs During Kobe 1995 Quake */}
            {seismic.active && (
              <g opacity="0.9">
                <path d="M 145 960 Q 120 1050 145 1140" fill="none" stroke="#4ade80" strokeWidth="6" strokeLinecap="round" />
                <path d="M 935 960 Q 960 1050 935 1140" fill="none" stroke="#4ade80" strokeWidth="6" strokeLinecap="round" />
              </g>
            )}
          </g>
        </g>

        {/* 3. ENGINEERING CALLOUTS (CLEANLY SEPARATED ABOVE ROOF @ Y = 540..645) */}
        {/* Left Callout: Hydraulic Jacking & Steel Shims */}
        <g transform="translate(275, 575)">
          <rect x="-210" y="-44" width="420" height="88" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            900+ DONGKRAK HIDROLIK &amp; PELAT BAJA
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#38bdf8">
            Angkat Kolom &amp; Sisipkan Pelat Baja Pengganjal!
          </text>
        </g>

        {/* Right Live Seismic Telemetry Pill */}
        <g transform="translate(805, 575)">
          <rect
            x="-210"
            y="-44"
            width="420"
            height="88"
            rx="14"
            fill="rgba(15, 23, 42, 0.94)"
            stroke={seismic.active ? "#ef4444" : "#4ade80"}
            strokeWidth="3.5"
          />
          <text
            x="0"
            y="-12"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="14.5"
            fontWeight="900"
            fill={seismic.active ? "#f87171" : "#4ade80"}
          >
            {seismic.active ? "GEMPA BESAR KOBE 1995 (M 6,9)!" : "LEVELING TERMINAL 1,7 KM"}
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#e2e8f0">
            {seismic.active ? "Struktur Utuh • 0 Kaca Pecah • Tetap Rata!" : "Seluruh Kolom Presisi Rata & Tahan Gempa"}
          </text>
        </g>

        {/* 4. REAL SEISMIC FAULT SHOCKWAVE & DUST PUFFS AT FOUNDATION BASE (Y = 1575) */}
        <SeismicFaultWave
          y={1575}
          frame={frame}
          active={seismic.active}
          dustExpand={seismic.dustExpand}
          dustPositionsX={[220, 540, 860]}
        />

        {/* Basement Explanation Pill Cleanly Centered Below Pedestals (@ Y = 1490) */}
        <g transform="translate(540, 1490)">
          <rect x="-335" y="-24" width="670" height="48" rx="24" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
            RUANG DONGKRAK BAWAH TANAH • PENYETELAN PRESISI MILIMETER
          </text>
        </g>

        {/* 5. Foreground Engineering Walkway (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="ANTI-TENGGELAM & SEISMIK"
          title="900+ DONGKRAK HIDROLIK"
          chips={[
            { label: "Dongkrak", value: "900+ Unit Hidrolik", color: "#facc15" },
            { label: "Penyeimbang", value: "Pelat Baja Pengganjal", color: "#38bdf8" },
            { label: "Uji Gempa", value: "Selamat Kobe 1995", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Structural Engineers Operating Jacks & Monitoring Seismic Stability */}
      <KansaiFigure x={135} footY={1708} scale={0.148} pose={seismic.active ? "shocked" : "point_forward"} face={seismic.active ? "shocked" : "determined"} accessory="hard_hat" />
      <KansaiFigure x={315} footY={1708} scale={0.15} pose="lunge_action" face="determined" accessory="hard_hat" />
      <KansaiFigure x={495} footY={1708} scale={0.145} pose="point_forward" face="confident" accessory="hard_hat" />
      <KansaiFigure x={680} footY={1708} scale={0.148} pose="lunge_action" face="determined" accessory="hard_hat" flipX />
      <KansaiFigure x={845} footY={1708} scale={0.15} pose={seismic.active ? "shocked" : "proud"} face={seismic.active ? "shocked" : "confident"} accessory="hard_hat" flipX />
      <KansaiFigure x={965} footY={1708} scale={0.145} pose="point_forward" face="confident" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: MAHAKARYA PENAKLUK SAMUDRA & SKY GATE BRIDGE R (2346..2772)
// ----------------------------------------------------------------------------
const Scene5MahakaryaSamudra: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Sleek Haruka Airport Express Train Gliding Strictly FORWARD Left -> Right on Sky Gate Bridge R!
  const trainX = interpolate(frame, [10, 340], [-460, 1280], { extrapolateRight: "clamp" });
  // Sunset Jetliner Gliding FORWARD Left -> Right Across Golden Osaka Bay Sky!
  const sunsetJetX = interpolate(frame, [20, 390], [-180, 1240], { extrapolateRight: "clamp" });
  const sunsetJetY = interpolate(frame, [20, 390], [740, 610], { extrapolateRight: "clamp" });
  const beaconPulse = 0.5 + 0.5 * Math.sin(frame * 0.22);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="osakaSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="35%" stopColor="#9a3412" />
            <stop offset="72%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <linearGradient id="osakaSunsetSea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7c2d12" />
            <stop offset="40%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>

          <linearGradient id="trainHeadlight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Radiant Golden Japanese Sunset Over Osaka Bay */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1205" fill="url(#osakaSunsetSky)" />
        <circle cx="540" cy="845" r="145" fill="#fef08a" opacity="0.38" />
        <circle cx="540" cy="845" r="88" fill="#fde047" opacity="0.55" />

        {/* 2. FORWARD-FLYING JETLINER GLIDING ACROSS SUNSET SKY */}
        <ForwardJetliner x={sunsetJetX} y={sunsetJetY} scale={0.78} pitchDeg={-7} />

        {/* 3. GLOWING SUNSET KANSAI INTERNATIONAL AIRPORT ON ISLAND */}
        <KansaiTerminalComplex baseY={1185} sunsetMode beaconPulse={beaconPulse} />

        {/* Island Seawall & Golden Bay Reflection Waters (Y = 1185..1700) */}
        <rect x="0" y="1185" width={VIDEO_WIDTH} height="52" fill="#475569" stroke="#1e293b" strokeWidth="3" />
        {/* Illuminated Runway Edge Lights */}
        {Array.from({ length: 14 }).map((_, i) => (
          <circle key={`rl-${i}`} cx={45 + i * 76} cy="1205" r="4.5" fill="#facc15" opacity="0.92" />
        ))}
        <rect x="0" y="1237" width={VIDEO_WIDTH} height="463" fill="url(#osakaSunsetSea)" />
        {/* Golden Sunset Reflection Shimmer on Bay Water */}
        <ellipse cx="540" cy="1295" rx="220" ry="18" fill="#fef08a" opacity="0.32" />
        <ellipse cx="540" cy="1345" rx="165" ry="14" fill="#f59e0b" opacity="0.26" />

        {/* 4. ICONIC SKY GATE BRIDGE R (DOUBLE-DECK STEEL TRUSS BRIDGE) IN FOREGROUND */}
        <g id="skyGateBridgeR">
          {/* Sturdy Concrete Marine Bridge Piers */}
          {[140, 540, 940].map((px, i) => (
            <rect key={`sgp-${i}`} x={px - 22} y="1515" width="44" height="190" fill="#475569" stroke="#0f172a" strokeWidth="3" />
          ))}
          {/* Upper Highway Deck */}
          <rect x="0" y="1420" width={VIDEO_WIDTH} height="18" fill="#64748b" stroke="#0f172a" strokeWidth="3" />
          {/* Lower Railway Deck */}
          <rect x="0" y="1502" width={VIDEO_WIDTH} height="18" fill="#334155" stroke="#0f172a" strokeWidth="3" />

          {/* FORWARD-MOVING HARUKA AIRPORT EXPRESS TRAIN ON LOWER RAILWAY DECK */}
          <g id="harukaExpressTrain" transform={`translate(${trainX}, 1456)`}>
            {/* Forward Headlight Beam */}
            <polygon points="362,18 475,-6 475,42 362,32" fill="url(#trainHeadlight)" />
            {/* Sleek White Japanese Express Train Carriages Facing Right */}
            <path
              d="M 0 6 L 325 6 Q 355 8 368 28 L 368 44 L 0 44 Z"
              fill="#f8fafc"
              stroke="#1e293b"
              strokeWidth="3"
            />
            {/* Iconic Blue & Gold Haruka Stripe */}
            <rect x="0" y="28" width="364" height="7" fill="#0284c7" />
            <rect x="0" y="35" width="364" height="3" fill="#facc15" />
            {/* Illuminated Warm Passenger Windows */}
            {[24, 72, 120, 168, 216, 264].map((wx, i) => (
              <rect key={`hw-${i}`} x={wx} y="12" width="34" height="12" rx="2" fill="#fef08a" stroke="#1e293b" strokeWidth="1.5" />
            ))}
            {/* Aerodynamic Sloped Cockpit Glass on Right Nose */}
            <polygon points="318,10 348,14 358,24 318,24" fill="#0f172a" />
            <circle cx="360" cy="34" r="4" fill="#fef08a" />
          </g>

          {/* Iconic Diagonal Steel Truss Girders Framing the Double-Deck Bridge */}
          {Array.from({ length: 12 }).map((_, i) => {
            const x0 = i * 90;
            return (
              <g key={`truss-${i}`} stroke="#cbd5e1" strokeWidth="4.5" opacity="0.82">
                <line x1={x0} y1="1438" x2={x0 + 45} y2="1502" />
                <line x1={x0 + 45} y1="1502" x2={x0 + 90} y2="1438" />
                <line x1={x0} y1="1438" x2={x0} y2="1502" strokeWidth="3.5" />
              </g>
            );
          })}
        </g>

        {/* Bridge Label Pill Cleanly Centered Above Upper Bridge Deck (@ Y = 1380) */}
        <g transform="translate(540, 1380)">
          <rect x="-265" y="-22" width="530" height="44" rx="22" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            SKY GATE BRIDGE R (3,75 KM) • PENGHUBUNG PULAU KE OSAKA
          </text>
        </g>

        {/* 5. Foreground Bayfront Viewing Promenade (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="MAHAKARYA TEKNIK SIPIL ABAD KE-20"
          title="MENAKLUKKAN DASAR SAMUDRA"
          chips={[
            { label: "Akses Daratan", value: "Sky Gate Bridge R", color: "#facc15" },
            { label: "Monitoring", value: "Presisi Milimeter", color: "#38bdf8" },
            { label: "Status", value: "Gerbang Udara Dunia", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Crowd of Engineers, Architects & Travelers Admiring Kansai at Sunset */}
      <KansaiFigure x={105} footY={1708} scale={0.145} pose="proud" face="confident" accessory="hard_hat" />
      <KansaiFigure x={225} footY={1708} scale={0.15} pose="point_forward" face="confident" accessory="none" />
      <KansaiFigure x={355} footY={1708} scale={0.142} pose="proud" face="confident" accessory="hard_hat" />
      <KansaiFigure x={485} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <KansaiFigure x={620} footY={1708} scale={0.146} pose="proud" face="confident" accessory="none" flipX />
      <KansaiFigure x={755} footY={1708} scale={0.15} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <KansaiFigure x={880} footY={1708} scale={0.144} pose="proud" face="confident" accessory="none" flipX />
      <KansaiFigure x={985} footY={1708} scale={0.148} pose="proud" face="confident" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (TimeForge Style / The Architales)
// ----------------------------------------------------------------------------
export const KansaiAirportExplainer: React.FC = () => {
  return (
    <TimeForgeSceneShell
      narrationFile="audio/kansai_airport_narasi.mp3"
      subtitleWords={subtitlesData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="JEPANG • REKAYASA SAMUDRA"
      badgeTitle="BANDARA KANSAI"
      bgmVolume={0.15}
      sfxLayer={
        <>
          {/* Scene 1: Artificial island reveal + jetliner takeoff pass */}
          <SceneSfxCue from={25} sfx="stamp" volume={0.38} />
          <VehicleSfxCue from={95} kind="car_pass" durationInFrames={110} volume={0.42} />

          {/* Scene 2: Land subsidence geology alert */}
          <SceneSfxCue from={SCENE_2_START + 30} sfx="stamp" volume={0.42} />

          {/* Scene 3: Active marine sand-drain pile-driving construction */}
          <SceneSfxCue from={SCENE_3_START + 20} sfx="construction" durationInFrames={145} volume={0.48} />
          <SceneSfxCue from={SCENE_3_START + 240} sfx="construction" durationInFrames={130} volume={0.44} />

          {/* Scene 4: Hydraulic jacking + Great Hanshin / Kobe 1995 Earthquake simulation */}
          <SceneSfxCue from={SCENE_4_START + 25} sfx="construction" durationInFrames={120} volume={0.44} />
          <SceneSfxCue from={SCENE_4_START + 245} sfx="earthquake" durationInFrames={175} volume={0.58} />

          {/* Scene 5: Haruka Airport Express train gliding across Sky Gate Bridge R */}
          <VehicleSfxCue from={SCENE_5_START + 30} kind="car_pass" durationInFrames={110} volume={0.42} />
          <SceneSfxCue from={SCENE_5_START + 260} sfx="stamp" volume={0.38} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped cleanly in <Sequence> for exact local frame sync */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1PulauBuatanOsaka />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2LandSubsidence />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3SandDrains />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4HydraulicJacksSeismic />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5MahakaryaSamudra />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
