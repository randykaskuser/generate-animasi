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
  CoverBadge,
  KineticSubtitle,
  KineticWord,
  SpeedLines,
  Stickman,
  Watermark,
} from "./components/timeforge";
import kineticSubtitlesData from "../content/bendungan-aswan/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 2541; // 83.70s @ 30 FPS + 30f padding

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// REUSABLE FOREGROUND INFO CONTAINER (Y = 168..373, GUARANTEED UNOCCLUDED)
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
      fontSize="21"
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
            fontSize={chip.value.length > 20 ? 16 : 18.5}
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
// AUTHENTIC KUIL ABU SIMBEL MONUMENT (4 COLOSSAL PHARAOH RAMSES II STATUES)
// Supports saw-cut rescue grid lines (UNESCO 1964-1968 relocation!)
// ============================================================================
const KuilAbuSimbelFacade: React.FC<{
  x: number;
  y: number;
  scale?: number;
  showCutGrid?: boolean;
}> = ({ x, y, scale = 1, showCutGrid = false }) => {
  const sandstone = "#d97706";
  const sandstoneLight = "#f59e0b";
  const sandstoneDark = "#92400e";

  const renderColossus = (sx: number, keyId: string) => (
    <g key={keyId} transform={`translate(${sx}, 0)`}>
      {/* Throne Base */}
      <rect x="-26" y="-58" width="52" height="58" rx="4" fill={sandstoneDark} stroke="#451a03" strokeWidth="3" />
      {/* Seated Knees & Legs */}
      <rect x="-22" y="-110" width="44" height="58" rx="6" fill={sandstoneLight} stroke="#451a03" strokeWidth="3" />
      {/* Torso & Crossed Royal Arms */}
      <rect x="-24" y="-175" width="48" height="70" rx="8" fill={sandstone} stroke="#451a03" strokeWidth="3" />
      {/* Royal Nemes Headdress & Face */}
      <polygon points="-28,-178 28,-178 18,-228 -18,-228" fill={sandstoneLight} stroke="#451a03" strokeWidth="3" />
      <circle cx="0" cy="-200" r="14" fill={sandstone} stroke="#451a03" strokeWidth="2.5" />
      {/* Double Crown Detail */}
      <rect x="-6" y="-244" width="12" height="18" rx="4" fill="#fbbf24" stroke="#451a03" strokeWidth="2" />
    </g>
  );

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Carved Nubian Sandstone Cliff Backing */}
      <path
        d="M -230 0 L -205 -290 L 205 -290 L 230 0 Z"
        fill={sandstone}
        stroke="#451a03"
        strokeWidth="5"
      />
      {/* Top Sun-Disk Solar Frieze Cornice */}
      <rect x="-210" y="-312" width="420" height="28" rx="4" fill={sandstoneLight} stroke="#451a03" strokeWidth="4" />
      {/* Central Recessed Sacred Sanctum Doorway */}
      <rect x="-34" y="-145" width="68" height="145" fill="#1c1917" stroke="#451a03" strokeWidth="4" />
      <rect x="-24" y="-215" width="48" height="58" rx="20" fill={sandstoneLight} stroke="#451a03" strokeWidth="3" />

      {/* Four Seated Colossal Ramses II Statues (2 Left, 2 Right) */}
      {renderColossus(-155, "ram-1")}
      {renderColossus(-78, "ram-2")}
      {renderColossus(78, "ram-3")}
      {renderColossus(155, "ram-4")}

      {/* UNESCO Saw-Cut Block Grid Overlay (1.036 Cut Blocks!) */}
      {showCutGrid && (
        <g stroke="#fef08a" strokeWidth="2.5" strokeDasharray="8 5" opacity="0.9">
          {[-240, -180, -120, -60].map((gy, idx) => (
            <line key={`cut-h-${idx}`} x1="-215" y1={gy} x2="215" y2={gy} />
          ))}
          {[-145, -75, 0, 75, 145].map((gx, idx) => (
            <line key={`cut-v-${idx}`} x1={gx} y1="-290" x2={gx} y2="0" />
          ))}
        </g>
      )}
    </g>
  );
};

// ============================================================================
// SCENE 1 (0 - 613f | 613f): BANJIR TAHUNAN SUNGAI NIL & PROYEK ASWAN 1960–1970
// Pre-dam annual Nile flooding ruining green delta farmland & village homes!
// ============================================================================
const Scene1BanjirNilDanProyek1960: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const floodSurge = Math.sin(frame * 0.14) * 12;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.16} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="nileDesertSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="60%" stopColor="#92400e" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id="nileFloodWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="60%" stopColor="#78350f" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1180" fill="url(#nileDesertSky)" />
        <circle cx="845" cy="510" r="85" fill="#fef08a" opacity="0.55" />

        {/* Distant Egyptian Pyramids & Desert Horizon Silhouette */}
        <polygon points="85,1120 215,910 345,1120" fill="#b45309" opacity="0.65" />
        <polygon points="295,1120 390,965 485,1120" fill="#92400e" opacity="0.65" />

        {/* Surging Floodwater of Annual Sungai Nil Overflowing Banks (Y: 1120..1700) */}
        <rect x="0" y="1120" width="1080" height="580" fill="url(#nileFloodWater)" />

        {/* Submerged Mudbrick Houses & Flooded Agricultural Crops */}
        <g transform={`translate(0, ${floodSurge * 0.5})`}>
          {/* Half-Submerged Village Houses */}
          <g transform="translate(115, 1185)">
            <rect x="0" y="0" width="145" height="95" fill="#d97706" stroke="#451a03" strokeWidth="4" />
            <rect x="45" y="38" width="42" height="57" fill="#1c1917" />
          </g>
          <g transform="translate(765, 1165)">
            <rect x="0" y="0" width="165" height="105" fill="#b45309" stroke="#451a03" strokeWidth="4" />
            <rect x="55" y="42" width="44" height="63" fill="#1c1917" />
          </g>
          {/* Flooded Green Palm Trees & Crops */}
          {[365, 515, 645].map((px, idx) => (
            <g key={`palm-${idx}`} transform={`translate(${px}, 1190)`}>
              <rect x="-7" y="-85" width="14" height="105" fill="#78350f" />
              <ellipse cx="-26" cy="-88" rx="34" ry="11" fill="#15803d" transform="rotate(-20 -26 -88)" />
              <ellipse cx="26" cy="-88" rx="34" ry="11" fill="#16a34a" transform="rotate(20 26 -88)" />
              <ellipse cx="-18" cy="-102" rx="28" ry="10" fill="#22c55e" transform="rotate(-42 -18 -102)" />
              <ellipse cx="18" cy="-102" rx="28" ry="10" fill="#22c55e" transform="rotate(42 18 -102)" />
            </g>
          ))}
        </g>

        {/* Animated Turbulent Muddy Flood Waves */}
        {[1285, 1385, 1495, 1605].map((wy, idx) => (
          <path
            key={`wave-${idx}`}
            d={`M ${-80 + ((frame * 9 + idx * 140) % 240)} ${wy + floodSurge * 0.4} Q 540 ${wy - 22} 1180 ${wy + 12}`}
            fill="none"
            stroke="#fbbf24"
            strokeWidth="5"
            strokeDasharray="36 22"
            opacity="0.55"
          />
        ))}

        {/* Blueprint Ghost Vision of Future High Dam & Electricity Grid in Upper Sky */}
        <g transform="translate(505, 625)" opacity="0.9">
          <rect x="0" y="0" width="515" height="175" rx="18" fill="rgba(15, 23, 42, 0.9)" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="10 6" />
          <text x="257" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#38bdf8">
            📐 PROYEK RAKSASA 1960–1970:
          </text>
          <text x="257" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18.5" fontWeight="900" fill="#fde047">
            🛑 KENDALIKAN BANJIR + ⚡ LISTRIK NASIONAL
          </text>
          <text x="257" y="138" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#bbf7d0">
            Menyelamatkan Pertanian &amp; Mengaliri Seluruh Mesir
          </text>
        </g>

        {/* Flood Alert Pill */}
        <g transform={`translate(75, 445) scale(${cardPop})`}>
          <rect x="0" y="0" width="420" height="92" rx="16" fill="rgba(185, 28, 28, 0.94)" stroke="#fef08a" strokeWidth="4" />
          <text x="210" y="39" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#ffffff">
            🌊 BANJIR TAHUNAN SUNGAI NIL
          </text>
          <text x="210" y="70" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#fef08a">
            Merendam Desa &amp; Hancurkan Panen Mesir!
          </text>
        </g>

        {/* Compact Foreground Sandstone Riverbank Wall (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#78350f" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="MEGASTRUKTUR MESIR (1960–1970)"
          title="BENDUNGAN TINGGI ASWAN"
          accentColor="#ef4444"
          chips={[
            { label: "MASALAH LAMA", value: "BANJIR SUNGAI NIL", color: "#f87171" },
            { label: "PERIODE BANGUN", value: "1960 — 1970", color: "#fde047" },
            { label: "TUJUAN UTAMA", value: "BENDUNGAN & LISTRIK", color: "#38bdf8" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Egyptian Engineers & Farmers Observing Raging Flood */}
      {[
        { x: 135, scale: 0.15, accessory: "turban" as const, flipX: false, pose: "shocked" as const },
        { x: 295, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 775, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 935, scale: 0.15, accessory: "turban" as const, flipX: true, pose: "shocked" as const },
      ].map((p, idx) => (
        <div
          key={`s1-p-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="shocked" />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (613 - 1161f | 548f): TEKNIK ROCK-FILL DAM (111M x 3,8 KM)
// Cross-section X-ray revealing granite rock fill, sand filters & impervious clay core!
// ============================================================================
const Scene2RockFillDamXRay111m: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const pulse = 0.65 + Math.sin(frame * 0.2) * 0.35;

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <pattern id="aswanGrid" width="38" height="38" patternUnits="userSpaceOnUse">
            <path d="M 38 0 L 0 0 0 38" fill="none" stroke="rgba(56, 189, 248, 0.14)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="#0f172a" />
        <rect x="0" y="0" width="1080" height="1700" fill="url(#aswanGrid)" />

        {/* HIGH RESERVOIR WATER ON LEFT (DANAU NASSER PUSHING AGAINST DAM!) */}
        <path d="M 0 885 L 420 885 L 220 1480 L 0 1480 Z" fill="#0284c7" stroke="#38bdf8" strokeWidth="4" />
        <text x="155" y="1065" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#bae6fd">
          DANAU NASSER
        </text>

        {/* Subsurface Nile Sandy Riverbed Stratum (Y: 1480..1700) */}
        <rect x="0" y="1480" width="1080" height="220" fill="#78350f" stroke="#451a03" strokeWidth="4" />

        {/* ================================================================== */}
        {/* CROSS-SECTION ROCK-FILL DAM (111M HIGH, 980M BASE THICKNESS)       */}
        {/* Granite Quarry Rock + Graded Sand Filters + Impervious Clay Core   */}
        {/* ================================================================== */}
        {/* Outer Trapezoidal Granite Rock-Fill Slope */}
        <polygon
          points="190,1480 485,815 595,815 895,1480"
          fill="#57534e"
          stroke="#0f172a"
          strokeWidth="5"
        />
        {/* Coarse Desert Sand Filter Layer Flanking Core */}
        <polygon
          points="335,1480 505,815 575,815 745,1480"
          fill="#ca8a04"
          stroke="#451a03"
          strokeWidth="3.5"
        />
        {/* CENTRAL IMPERVIOUS WATERPROOF CLAY CORE ("INTI TANAH LIAT KEDAP AIR") */}
        <polygon
          points="455,1480 518,815 562,815 625,1480"
          fill="#9a3412"
          stroke="#fde047"
          strokeWidth="4.5"
        />
        {/* Deep Subsurface Grout Curtain Anchored Far Into Riverbed Mud */}
        <rect x="520" y="1480" width="40" height="175" fill="#9a3412" stroke="#fde047" strokeWidth="3.5" />

        {/* Granite Boulder Texture Details Across Slope */}
        {[
          { x: 300, y: 1360 },
          { x: 350, y: 1240 },
          { x: 410, y: 1100 },
          { x: 780, y: 1360 },
          { x: 710, y: 1220 },
          { x: 650, y: 1080 },
        ].map((rk, idx) => (
          <circle key={`rock-${idx}`} cx={rk.x} cy={rk.y} r="16" fill="#78716c" stroke="#1c1917" strokeWidth="2.5" />
        ))}

        {/* Hydrostatic Water Pressure Arrows Blocked Completely at Clay Core */}
        {[980, 1120, 1260].map((py, idx) => (
          <g key={`press-${idx}`} opacity={pulse}>
            <line x1="255" y1={py} x2="465" y2={py} stroke="#38bdf8" strokeWidth="5" strokeDasharray="14 8" />
            <circle cx="472" cy={py} r="8" fill="#ef4444" />
          </g>
        ))}

        {/* Dimension Annotations: Height 111m & Width 3.8 Km */}
        <g transform="translate(945, 815)">
          <line x1="0" y1="0" x2="0" y2="665" stroke="#fde047" strokeWidth="4" strokeDasharray="8 6" />
          <rect x="-110" y="295" width="160" height="62" rx="10" fill="#0f172a" stroke="#fde047" strokeWidth="3" />
          <text x="-30" y="324" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fde047">
            TINGGI
          </text>
          <text x="-30" y="346" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#ffffff">
            111 METER
          </text>
        </g>

        <g transform="translate(540, 745)">
          <rect x="-295" y="0" width="590" height="48" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="31" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#38bdf8">
            🧱 INTI TANAH LIAT KEDAP AIR + BATU GRANIT (3,8 KM)
          </text>
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="TEKNIK KONSTRUKSI ROCK-FILL DAM"
          title="TIMBUNAN BATU & INTI TANAH LIAT"
          accentColor="#38bdf8"
          chips={[
            { label: "DIMENSI RAKSASA", value: "111 M × 3,8 KM", color: "#fde047" },
            { label: "STRUKTUR", value: "BATU + INTI TANAH LIAT", color: "#fb923c" },
            { label: "KETAHANAN", value: "KEDAP AIR & KOKOH", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Engineers Reviewing X-Ray Dam Model Behind Blueprint Table */}
      {[
        { x: 185, scale: 0.16, flipX: false, pose: "point_forward" as const },
        { x: 435, scale: 0.16, flipX: false, pose: "proud" as const },
        { x: 645, scale: 0.16, flipX: true, pose: "point_forward" as const },
        { x: 895, scale: 0.16, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s2-p-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory="hard_hat" face="confident" />
        </div>
      ))}

      {/* Foreground Blueprint Table (Modesty Panel Covers Lower Legs) */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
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
// SCENE 3 (1161 - 1710f | 549f): PENYELAMATAN EKSTREM UNESCO — KUIL ABU SIMBEL
// Sawing Kuil Abu Simbel into >1,000 blocks & hoisting them 65m to higher ground!
// ============================================================================
const Scene3PenyelamatanKuilAbuSimbel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const hoistProgress = interpolate(frame, [120, 480], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const liftedBlockY = interpolate(hoistProgress, [0, 1], [1220, 740]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.14} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="rescueDesertSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="65%" stopColor="#7c2d12" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#rescueDesertSky)" />

        {/* Dry Cofferdam Excavation Pit on Left vs Rising Danau Nasser on Right/Foreground */}
        <rect x="0" y="1390" width="1080" height="310" fill="#0369a1" stroke="#38bdf8" strokeWidth="4" />
        {/* Dry Quarry Pit Base Protected Behind Cofferdam Wall */}
        <rect x="0" y="1420" width="445" height="280" fill="#92400e" stroke="#451a03" strokeWidth="4" />
        {/* Emergency Cofferdam Wall Holding Back Danau Nasser */}
        <path d="M 415 1700 L 430 1320 L 485 1320 L 515 1700 Z" fill="#57534e" stroke="#0f172a" strokeWidth="4.5" />
        <text x="458" y="1485" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fde047" transform="rotate(-90 458 1485)">
          TANGGUL COFFERDAM
        </text>

        {/* Original Flood-Threatened Abu Simbel on Left Low Cliff (with Saw-Cut Grid!) */}
        <KuilAbuSimbelFacade x={215} y={1425} scale={0.78} showCutGrid={true} />

        {/* Upper Elevated New Sandstone Cliff Plateau (+65M Safe Higher Ground on Right!) */}
        <path
          d="M 540 1425 L 590 935 L 1080 935 L 1080 1425 Z"
          fill="#92400e"
          stroke="#451a03"
          strokeWidth="5"
        />
        {/* Re-assembled Kuil Abu Simbel Safely Rising on Higher Cliff (+65M!) */}
        <g opacity={0.35 + hoistProgress * 0.65}>
          <KuilAbuSimbelFacade x={835} y={935} scale={0.78} showCutGrid={false} />
        </g>

        {/* Massive UNESCO Steel Gantry Crane Hoisting Cut Ramses Block Upward (+65M) */}
        <g>
          {/* Steel Crane Tower Anchored on Upper Plateau */}
          <line x1="615" y1="535" x2="615" y2="935" stroke="#eab308" strokeWidth="14" />
          <line x1="255" y1="560" x2="845" y2="560" stroke="#eab308" strokeWidth="12" />
          <line x1="615" y1="525" x2="275" y2="560" stroke="#cbd5e1" strokeWidth="4" />
          <line x1="615" y1="525" x2="825" y2="560" stroke="#cbd5e1" strokeWidth="4" />
          {/* Hoisting Cable + Cut Sandstone Block Weighing 30 Tons */}
          <line
            x1={interpolate(hoistProgress, [0, 1], [315, 725])}
            y1="560"
            x2={interpolate(hoistProgress, [0, 1], [315, 725])}
            y2={liftedBlockY}
            stroke="#f8fafc"
            strokeWidth="4"
          />
          <g transform={`translate(${interpolate(hoistProgress, [0, 1], [315, 725])}, ${liftedBlockY})`}>
            <rect x="-42" y="0" width="84" height="58" rx="4" fill="#f59e0b" stroke="#451a03" strokeWidth="4" />
            <text x="0" y="36" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#451a03">
              BLOK 30T
            </text>
          </g>
        </g>

        {/* Elevation Gain Arrow (+65 METER) */}
        <g transform="translate(540, 1085)">
          <rect x="-180" y="0" width="360" height="52" rx="12" fill="#14532d" stroke="#4ade80" strokeWidth="3.5" />
          <text x="0" y="33" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#bbf7d0">
            ⬆️ NAIK +65M KE DATARAN TINGGI
          </text>
        </g>

        {/* Compact Foreground Observation Pier */}
        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="MISI PENYELAMATAN UNESCO (1964–1968)"
          title="PEMINDAHAN KUIL ABU SIMBEL"
          accentColor="#f59e0b"
          chips={[
            { label: "ANCAMAN", value: "TENGGELAM DANAU NASSER", color: "#f87171" },
            { label: "OPERASI EKSTREM", value: "POTONG >1.000 BLOK", color: "#fde047" },
            { label: "RELOKASI AMAN", value: "NAIK +65M KE BUKIT", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* UNESCO Rescue Engineers & Crane Operators */}
      {[
        { x: 135, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 295, scale: 0.16, accessory: "turban" as const, flipX: false, pose: "proud" as const },
        { x: 465, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 645, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
        { x: 815, scale: 0.15, accessory: "turban" as const, flipX: true, pose: "point_forward" as const },
        { x: 955, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s3-p-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="determined" />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1710 - 2169f | 459f): KENDALI BANJIR, LISTRIK & ABU SIMBEL LESTARI
// ============================================================================
const Scene4ManfaatNasionalDanAbuSimbel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const turbineGlow = 0.65 + Math.sin(frame * 0.25) * 0.35;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0c4a6e", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sunnyEgyptDay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="65%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#sunnyEgyptDay)" />
        <circle cx="885" cy="515" r="78" fill="#fef08a" opacity="0.85" />

        {/* Calm Full Danau Nasser Water Controlled Behind Aswan High Dam */}
        <rect x="0" y="1300" width="540" height="400" fill="#0284c7" stroke="#38bdf8" strokeWidth="4" />

        {/* Left Elevated Plateau: Rescued Kuil Abu Simbel High Above Danau Nasser */}
        <path d="M 0 1120 L 340 1120 L 420 1385 L 0 1385 Z" fill="#b45309" stroke="#451a03" strokeWidth="4" />
        <KuilAbuSimbelFacade x={165} y={1120} scale={0.62} />

        {/* Completed Operational Aswan High Dam Crossing Center Gorge */}
        <polygon points="365,1700 495,1235 615,1235 765,1700" fill="#78716c" stroke="#0f172a" strokeWidth="5" />
        {/* Hydroelectric Spillway Jets & Powerhouse */}
        <rect x="520" y="1380" width="70" height="110" fill="#1e293b" stroke="#0f172a" strokeWidth="3.5" />
        <path d="M 555 1480 Q 615 1530 665 1700" fill="none" stroke="#bae6fd" strokeWidth="26" opacity="0.82" />

        {/* Thriving Lush Green Irrigated Nile Farms & High-Voltage Electric Pylons on Right */}
        <path d="M 650 1465 Q 860 1390 1080 1455 L 1080 1700 L 650 1700 Z" fill="#16a34a" stroke="#14532d" strokeWidth="4" />

        {/* High Voltage Power Transmission Towers Electrifying Egypt! */}
        {[720, 920].map((px, idx) => (
          <g key={`pylon-${idx}`} transform={`translate(${px}, 1455)`}>
            <polygon points="-22,0 22,0 6,-165 -6,-165" fill="none" stroke="#1e293b" strokeWidth="4.5" />
            <line x1="-38" y1="-125" x2="38" y2="-125" stroke="#1e293b" strokeWidth="5" />
            <line x1="-28" y1="-85" x2="28" y2="-85" stroke="#1e293b" strokeWidth="4.5" />
            <circle cx="-36" cy="-125" r="7" fill="#facc15" opacity={turbineGlow} />
            <circle cx="36" cy="-125" r="7" fill="#facc15" opacity={turbineGlow} />
          </g>
        ))}
        {/* Live Electric Power Lines */}
        <path d="M 756 1330 Q 820 1365 884 1330" fill="none" stroke="#fde047" strokeWidth="3.5" opacity={turbineGlow} />

        {/* Benefit Callout Chips Over Scene */}
        <g transform={`translate(565, 515) scale(${cardPop})`}>
          <rect x="0" y="0" width="440" height="105" rx="18" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="4" />
          <text x="220" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fde047">
            ⚡ 2,1 GIGAWATT LISTRIK NASIONAL
          </text>
          <text x="220" y="76" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#bbf7d0">
            Menghidupi Jutaan Rumah &amp; Irigasi Gurun
          </text>
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="DAMPAK BAGI PERADABAN MESIR"
          title="ENERGI, IRIGASI & KELESTARIAN"
          accentColor="#22c55e"
          chips={[
            { label: "PERTANIAN", value: "IRIGASI LANCAR", color: "#4ade80" },
            { label: "ENERGI AIR", value: "LISTRIK JUTAAN RUMAH", color: "#fde047" },
            { label: "SEJARAH KUNO", value: "ABU SIMBEL SELAMAT", color: "#fb923c" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Joyful Egyptian Engineers & Farmers */}
      {[120, 290, 540, 790, 955].map((px, idx) => (
        <div
          key={`s4-p-${idx}`}
          style={{
            position: "absolute",
            left: px - 500 * 0.15,
            top: 1745 - 1460 * 0.15,
          }}
        >
          <Stickman
            scale={0.15}
            flipX={px > 540}
            pose={idx % 2 === 0 ? "proud" : "point_forward"}
            accessory={idx % 2 === 0 ? "turban" : "hard_hat"}
            face="confident"
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (2169 - 2541f | 372f): PENUTUP SENJA SUNGAI NIL & CTA ARCHITALES
// ============================================================================
const Scene5PenutupWarisanAbadi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="egyptSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="55%" stopColor="#831843" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#egyptSunsetSky)" />
        <circle cx="540" cy="670" r="105" fill="#fef08a" opacity="0.55" />

        {/* Tranquil Danau Nasser Reflecting Sunset Glow */}
        <rect x="0" y="1320" width="1080" height="380" fill="#1e3a8a" />
        <ellipse cx="540" cy="1465" rx="185" ry="22" fill="#facc15" opacity="0.35" />

        {/* Both Icons Standing in Harmony: Rescued Kuil Abu Simbel + Aswan Dam Crest */}
        <path d="M 0 1165 L 365 1165 L 445 1380 L 0 1380 Z" fill="#78350f" stroke="#451a03" strokeWidth="4" />
        <KuilAbuSimbelFacade x={195} y={1165} scale={0.68} />

        {/* Grand Aswan High Dam Crest Spanning Right Horizon */}
        <polygon points="480,1455 565,1235 1080,1235 1080,1455" fill="#57534e" stroke="#0f172a" strokeWidth="5" />
        <rect x="565" y="1220" width="515" height="18" fill="#cbd5e1" />

        {/* Compact Foreground Desert Sandstone Terrace */}
        <rect x="0" y="1700" width="1080" height="220" fill="#7c2d12" stroke="#0f172a" strokeWidth="6" />
        <rect x="0" y="1678" width="1080" height="22" fill="#f59e0b" stroke="#0f172a" strokeWidth="4" />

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
          <text x="490" y="50" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="23" fontWeight="900" fill="#fef08a">
            🏛️ REKAYASA MODERN &amp; PELESTARIAN SEJARAH BERSATU
          </text>
          <text x="490" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="800" fill="#ffffff">
            1960–1970 Bendungan Aswan (111m × 3,8 Km) • Inti Tanah Liat Kedap Air
          </text>
          <text x="490" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="800" fill="#4ade80">
            → Penyelamatan Ekstrem UNESCO Kuil Abu Simbel (+65m)
          </text>
          <text x="490" y="194" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8">
            💬 Keajaiban Rekayasa Dunia Mana Lagi yang Wajib Dibedah Architales?
          </text>
        </g>
      </svg>

      {/* Crowd of Visitors, Archaeologists & Engineers Admiring Nile Sunset */}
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
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="confident" />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: BENDUNGAN ASWAN / ASWAN HIGH DAM (MESIR) (TIMEFORGE STYLE)
// ============================================================================
export const BendunganAswanExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16" }}>
      <Audio src={staticFile("audio/bendungan_aswan_narasi.mp3")} />

      <CoverBadge
        label="MEGASTRUKTUR & SEJARAH DUNIA"
        title="BENDUNGAN ASWAN MESIR"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark />

      <Series>
        <Series.Sequence durationInFrames={613}>
          <Scene1BanjirNilDanProyek1960 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={548}>
          <Scene2RockFillDamXRay111m />
        </Series.Sequence>
        <Series.Sequence durationInFrames={549}>
          <Scene3PenyelamatanKuilAbuSimbel />
        </Series.Sequence>
        <Series.Sequence durationInFrames={459}>
          <Scene4ManfaatNasionalDanAbuSimbel />
        </Series.Sequence>
        <Series.Sequence durationInFrames={372}>
          <Scene5PenutupWarisanAbadi />
        </Series.Sequence>
      </Series>

      <KineticSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
