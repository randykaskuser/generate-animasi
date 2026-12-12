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
import kineticSubtitlesData from "../content/kelok-9/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 2327; // 76.56s @ 30 FPS + 30f padding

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

// Smooth parabolic helper matching Kelok 9 elevated viaduct deck centerline
const getViaductY = (x: number): number => {
  const dx = (x - 520) / 580;
  return 906 - 114 * dx * dx;
};

const getViaductSlopeDeg = (x: number): number => {
  const dx = (x - 520) / 580;
  return (Math.atan(-0.39 * dx) * 180) / Math.PI;
};

// ============================================================================
// PROPORTIONAL VEHICLE HELPER (TRUCK / SEDAN MOVING FORWARD ALONG SLOPE)
// ============================================================================
const ValleyVehicle: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotateDeg?: number;
  flipX?: boolean;
  type?: "truck" | "sedan";
  color?: string;
  nightLights?: boolean;
}> = ({
  x,
  y,
  scale = 0.5,
  rotateDeg = 0,
  flipX = false,
  type = "truck",
  color = "#dc2626",
  nightLights = false,
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotateDeg}) scale(${flipX ? -scale : scale}, ${scale})`}>
    <ellipse cx="0" cy="48" rx="115" ry="12" fill="rgba(0,0,0,0.35)" />
    {type === "truck" ? (
      <>
        <rect x="-105" y="-52" width="135" height="82" rx="6" fill="#cbd5e1" stroke="#0f172a" strokeWidth="5" />
        <path d="M 35 -32 L 85 -32 L 105 -4 L 105 30 L 35 30 Z" fill={color} stroke="#0f172a" strokeWidth="5" />
        <rect x="46" y="-24" width="38" height="22" rx="3" fill="#38bdf8" stroke="#0f172a" strokeWidth="3" />
      </>
    ) : (
      <>
        <path
          d="M -95 8 L -65 8 L -42 -26 L 38 -26 L 65 8 L 95 8 L 102 30 L -98 30 Z"
          fill={color}
          stroke="#0f172a"
          strokeWidth="5"
        />
        <path d="M -38 -20 L 32 -20 L 54 6 L -54 6 Z" fill="#38bdf8" stroke="#0f172a" strokeWidth="3.5" />
      </>
    )}
    {/* Headlight Beam (Right side = Forward Direction) */}
    <rect x="92" y="8" width="14" height="12" rx="3" fill="#fef08a" />
    {nightLights && (
      <polygon points="106,14 210,-12 210,36" fill="#fef08a" opacity="0.28" />
    )}
    {/* Wheels */}
    <circle cx="-58" cy="30" r="18" fill="#0f172a" stroke="#94a3b8" strokeWidth="4" />
    <circle cx="62" cy="30" r="18" fill="#0f172a" stroke="#94a3b8" strokeWidth="4" />
  </g>
);

// ============================================================================
// BUKIT BARISAN STEEP VALLEY CLIFFS & PROTECTED NATURE RESERVE FORESTS
// Flanking Cagar Alam Air Putih & Cagar Alam Harau + Winding 1908 Lower Road
// ============================================================================
const BukitBarisanValley: React.FC<{
  showLandslideWarning?: boolean;
  nightMode?: boolean;
}> = ({ showLandslideWarning = false, nightMode = false }) => {
  const cliffLeft = nightMode ? "#1e293b" : "#3f2e21";
  const cliffRight = nightMode ? "#0f172a" : "#2e2118";
  const forestDark = nightMode ? "#022c22" : "#064e3b";
  const forestMid = nightMode ? "#064e3b" : "#14532d";
  const forestBright = nightMode ? "#047857" : "#15803d";

  return (
    <g>
      {/* Distant Bukit Barisan Mountain Ridge */}
      <path
        d="M 0 760 Q 270 590 540 720 Q 810 580 1080 740 L 1080 1480 L 0 1480 Z"
        fill={forestDark}
        opacity="0.72"
      />

      {/* Left Steep Ravine Cliff (Cagar Alam Air Putih) */}
      <path
        d="M 0 580 L 145 710 L 245 1040 L 340 1320 L 420 1560 L 0 1560 Z"
        fill={cliffLeft}
        stroke="#0f172a"
        strokeWidth="5"
      />
      {/* Right Steep Ravine Cliff (Cagar Alam Harau) */}
      <path
        d="M 1080 560 L 920 740 L 820 1060 L 720 1340 L 640 1560 L 1080 1560 Z"
        fill={cliffRight}
        stroke="#0f172a"
        strokeWidth="5"
      />

      {/* Cliff Foliage Patches & Rock Strata */}
      <path d="M 0 580 Q 120 630 165 730 Q 80 790 0 760 Z" fill={forestBright} stroke="#0f172a" strokeWidth="4" />
      <path d="M 1080 560 Q 950 620 905 745 Q 1000 795 1080 760 Z" fill={forestMid} stroke="#0f172a" strokeWidth="4" />

      {/* Lush Preserved Nature Reserve Canopy Floor in Ravine Bottom (Hutan Lindung Y: 1320..1700) */}
      <path
        d="M 0 1390 Q 280 1280 540 1365 Q 800 1275 1080 1385 L 1080 1700 L 0 1700 Z"
        fill={forestMid}
        stroke="#0f172a"
        strokeWidth="4"
      />
      {/* Detailed Dense Rainforest Tree Crowns at Valley Floor */}
      {[95, 205, 315, 430, 540, 650, 765, 875, 985].map((tx, idx) => (
        <circle
          key={`rainforest-${idx}`}
          cx={tx}
          cy={1415 + (idx % 2) * 35}
          r={58 + (idx % 3) * 14}
          fill={idx % 2 === 0 ? forestBright : forestDark}
          stroke="#0f172a"
          strokeWidth="3.5"
        />
      ))}

      {/* Winding 1908 Old Dutch Lower Road ("Jalan Lama Kelok 9") Zig-Zagging Through Valley */}
      <path
        d="M 45 1475 Q 340 1440 480 1515 Q 640 1595 995 1515"
        fill="none"
        stroke="#475569"
        strokeWidth="36"
        strokeLinecap="round"
      />
      <path
        d="M 45 1475 Q 340 1440 480 1515 Q 640 1595 995 1515"
        fill="none"
        stroke="#facc15"
        strokeWidth="3"
        strokeDasharray="16 14"
      />

      {/* Landslide Falling Boulders Warning on Cliffside (Scene 1) */}
      {showLandslideWarning && (
        <g transform="translate(815, 1140)">
          <circle cx="-20" cy="20" r="24" fill="#78350f" stroke="#0f172a" strokeWidth="4" />
          <circle cx="18" cy="45" r="30" fill="#57534e" stroke="#0f172a" strokeWidth="4" />
          <circle cx="-12" cy="70" r="18" fill="#78350f" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="-105" y="-58" width="210" height="44" rx="10" fill="#991b1b" stroke="#fef08a" strokeWidth="3.5" />
          <text x="0" y="-30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef08a">
            ⚠️ RAWAN LONGSOR!
          </text>
        </g>
      )}
    </g>
  );
};

// ============================================================================
// ARCHITECTURAL HERO: JEMBATAN LAYANG KELOK 9 (2.5 KM CURVED FLYOVER + 58M PIERS)
// Includes Towering 58m Concrete Ravine Piers, Trapezoidal Box Girder Viaduct,
// Cantilever Construction Travelers, and Iconic White Tied-Arch Central Span!
// ============================================================================
interface Kelok9FlyoverProps {
  mode: "piers_58m" | "box_girder_cantilever" | "maintenance_modern" | "complete_twilight";
  pourProgress?: number; // 0..1 pier concrete casting progress (Scene 2)
  cantileverProgress?: number; // 0..1 balanced cantilever segment extension (Scene 3)
  nightMode?: boolean;
}

const Kelok9Flyover: React.FC<Kelok9FlyoverProps> = ({
  mode,
  pourProgress = 1,
  cantileverProgress = 1,
  nightMode = false,
}) => {
  const pierConcrete = "#cbd5e1";
  const pierShade = "#94a3b8";
  const boxGirderColor = "#e2e8f0";
  const boxGirderShade = "#94a3b8";

  // 4 Major Towering Ravine Concrete Piers (up to 58m high down to valley floor Y = 1480!)
  const piers = [
    { x: 185, topY: 855, baseY: 1475, hLabel: "42m" },
    { x: 395, topY: 915, baseY: 1515, hLabel: "58m" }, // Deepest ravine center pier!
    { x: 645, topY: 905, baseY: 1510, hLabel: "58m" }, // Twin deepest ravine center pier!
    { x: 875, topY: 845, baseY: 1470, hLabel: "45m" },
  ];

  // Sweeping elevated S-curve bridge path spanning left cliff -> loop -> right cliff
  const viaductPath = "M -20 795 Q 190 875 395 900 Q 520 915 645 895 Q 860 855 1100 790";

  return (
    <g>
      {/* ================================================================== */}
      {/* 1. TOWERING CONCRETE PIERS (SETINGGI 58 METER DARI DASAR JURANG)   */}
      {/* ================================================================== */}
      {piers.map((p, idx) => {
        const currentHeight = (p.baseY - p.topY) * (mode === "piers_58m" ? pourProgress : 1);
        const currTopY = p.baseY - currentHeight;

        return (
          <g key={`k9-pier-${idx}`}>
            {/* Reinforced Concrete Footing Foundation Pad in Ravine Floor */}
            <rect
              x={p.x - 36}
              y={p.baseY - 22}
              width="72"
              height="38"
              rx="6"
              fill="#64748b"
              stroke="#0f172a"
              strokeWidth="4"
            />
            {/* Massive Tapered Reinforced Concrete Column */}
            <polygon
              points={`${p.x - 24},${p.baseY - 20} ${p.x + 24},${p.baseY - 20} ${p.x + 17},${currTopY} ${p.x - 17},${currTopY}`}
              fill={pierConcrete}
              stroke="#0f172a"
              strokeWidth="4.5"
            />
            {/* Architectural Fluted Side Shadow */}
            <polygon
              points={`${p.x + 2},${p.baseY - 20} ${p.x + 24},${p.baseY - 20} ${p.x + 17},${currTopY} ${p.x + 2},${currTopY}`}
              fill={pierShade}
            />
            {/* Hammerhead Pier Cap (Top Bracket) */}
            {currentHeight > 60 && (
              <path
                d={`M ${p.x - 42} ${currTopY - 22} L ${p.x + 42} ${currTopY - 22} L ${p.x + 24} ${currTopY + 12} L ${p.x - 24} ${currTopY + 12} Z`}
                fill={pierConcrete}
                stroke="#0f172a"
                strokeWidth="4"
              />
            )}

            {/* Vertical Slipform Casting Rig During Scene 2 ("58m Pier Casting") */}
            {mode === "piers_58m" && (
              <g>
                <rect
                  x={p.x - 28}
                  y={currTopY - 35}
                  width="56"
                  height="38"
                  rx="4"
                  fill="#f59e0b"
                  stroke="#0f172a"
                  strokeWidth="3.5"
                />
                {/* Height Dimension Line on Deepest Pier #2 */}
                {idx === 1 && (
                  <g transform={`translate(${p.x - 68}, 0)`}>
                    <line x1="0" y1={p.topY} x2="0" y2={p.baseY} stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="8 6" />
                    <rect x="-52" y={(p.topY + p.baseY) / 2 - 22} width="104" height="44" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
                    <text x="0" y={(p.topY + p.baseY) / 2 + 7} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#38bdf8">
                      {p.hLabel}
                    </text>
                  </g>
                )}
              </g>
            )}
          </g>
        );
      })}

      {/* ================================================================== */}
      {/* 2. BALANCED CANTILEVER BOX GIRDER SEGMENTS (SCENE 3 ANIMATION)     */}
      {/* Extending symmetrically from atop piers WITHOUT forest scaffolding */}
      {/* ================================================================== */}
      {mode === "box_girder_cantilever" && (
        <g>
          {piers.map((p, idx) => {
            const halfSpan = 20 + cantileverProgress * 105;
            return (
              <g key={`cant-${idx}`} transform={`translate(${p.x}, ${p.topY - 22})`}>
                {/* Trapezoidal Box Girder Segments Cantilevering Symmetrically */}
                <path
                  d={`M ${-halfSpan} -38 L ${halfSpan} -38 L ${halfSpan - 12} 0 L ${-halfSpan + 12} 0 Z`}
                  fill={boxGirderColor}
                  stroke="#0f172a"
                  strokeWidth="4.5"
                />
                {/* Prestressed Tendon Blue Glow Line Inside Box Girder */}
                <line
                  x1={-halfSpan + 18}
                  y1="-22"
                  x2={halfSpan - 18}
                  y2="-22"
                  stroke="#38bdf8"
                  strokeWidth="5"
                  strokeDasharray="10 6"
                />
                {/* Yellow Overhead Form-Traveler Rig */}
                <rect x={-halfSpan - 12} y="-54" width="28" height="20" fill="#eab308" stroke="#0f172a" strokeWidth="3" />
                <rect x={halfSpan - 16} y="-54" width="28" height="20" fill="#eab308" stroke="#0f172a" strokeWidth="3" />
              </g>
            );
          })}

          {/* Protected Canopy Clearance Indicator Underneath */}
          <g transform="translate(540, 1215)">
            <rect x="-280" y="0" width="560" height="52" rx="14" fill="rgba(20, 83, 45, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
            <text x="0" y="33" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#bbf7d0">
              🌿 HUTAN LINDUNG BAWAH TETAP UTUH (TANPA PERANCAH TANAH!)
            </text>
          </g>
        </g>
      )}

      {/* ================================================================== */}
      {/* 3. COMPLETE CURVED BOX GIRDER VIADUCT DECK & ICONIC WHITE ARCH     */}
      {/* Shown in Maintenance (Scene 4) and Twilight Glory (Scene 5)        */}
      {/* ================================================================== */}
      {(mode === "maintenance_modern" || mode === "complete_twilight") && (
        <g>
          {/* Trapezoidal Box Girder Under-Structure */}
          <path
            d="M -20 822 Q 190 902 395 927 Q 520 942 645 922 Q 860 882 1100 817 L 1100 792 Q 860 855 645 895 Q 520 915 395 900 Q 190 875 -20 795 Z"
            fill={boxGirderShade}
            stroke="#0f172a"
            strokeWidth="4"
          />

          {/* Main Elevated Asphalt Roadway Curve */}
          <path
            d={viaductPath}
            fill="none"
            stroke="#334155"
            strokeWidth="38"
            strokeLinecap="round"
          />
          {/* Concrete Barrier Parapet Edge */}
          <path
            d={viaductPath}
            fill="none"
            stroke={boxGirderColor}
            strokeWidth="44"
            opacity="0.35"
          />
          {/* Yellow Highway Center Dashed Line */}
          <path
            d={viaductPath}
            fill="none"
            stroke="#facc15"
            strokeWidth="3.5"
            strokeDasharray="18 14"
          />

          {/* ICONIC KELOK 9 WHITE PARABOLIC TIED-ARCH CENTRAL SPAN (X: 350..690) */}
          <g>
            {/* Parabolic Arch Rib */}
            <path
              d="M 355 896 Q 520 570 685 892"
              fill="none"
              stroke="#f8fafc"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M 355 896 Q 520 570 685 892"
              fill="none"
              stroke="#0f172a"
              strokeWidth="3"
              opacity="0.35"
            />
            {/* Vertical Suspension Hanger Cables */}
            {[405, 445, 485, 520, 555, 595, 635].map((hx, idx) => {
              const t = (hx - 355) / (685 - 355);
              const archTopY = 894 - 164 * 4 * t * (1 - t);
              return (
                <line
                  key={`arch-h-${idx}`}
                  x1={hx}
                  y1={archTopY}
                  x2={hx}
                  y2={903}
                  stroke="#e2e8f0"
                  strokeWidth="3.5"
                />
              );
            })}
          </g>

          {/* Elevated Highway Streetlamps */}
          {[95, 250, 520, 775, 965].map((lx, idx) => {
            const ly = idx === 2 ? 905 : idx === 1 || idx === 3 ? 875 : 815;
            return (
              <g key={`k9-lamp-${idx}`}>
                <line x1={lx} y1={ly} x2={lx} y2={ly - 42} stroke="#cbd5e1" strokeWidth="3.5" />
                <circle
                  cx={lx}
                  cy={ly - 44}
                  r="5.5"
                  fill={nightMode ? "#fef08a" : "#e2e8f0"}
                  style={nightMode ? { filter: "drop-shadow(0 0 10px #facc15)" } : undefined}
                />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

// ============================================================================
// SCENE 1 (0 - 474f | 474f): HOOK & JALUR EKSTREM BELANDA 1908 SEMPIT & MACET
// ============================================================================
const Scene1JalurBelanda1908: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  // Trucks & bus crawling painfully slowly around sharp lower 1908 hairpin curves
  const crawlX = interpolate(frame, [0, 474], [250, 390]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.14} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sumbarMorningMist" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#082f49" />
            <stop offset="60%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#sumbarMorningMist)" />

        {/* Steep Bukit Barisan Cliffs & 1908 Narrow Winding Road With Rockslide Hazard */}
        <BukitBarisanValley showLandslideWarning={true} />

        {/* Proportional Cargo Trucks & Vintage Bus Jammed on Narrow 1908 Road */}
        <ValleyVehicle x={crawlX} y={1450} scale={0.62} rotateDeg={6} color="#dc2626" type="truck" />
        <ValleyVehicle x={crawlX + 205} y={1500} scale={0.58} rotateDeg={12} color="#ca8a04" type="sedan" />
        <ValleyVehicle x={740 - (crawlX - 250) * 0.4} y={1530} scale={0.62} rotateDeg={-8} flipX color="#0284c7" type="truck" />

        {/* Compact Foreground Observation Roadbank (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        {/* 1908 Bottleneck Callout Pill */}
        <g transform={`translate(185, 445) scale(${cardPop})`}>
          <rect x="0" y="0" width="710" height="68" rx="16" fill="rgba(185, 28, 28, 0.94)" stroke="#fef08a" strokeWidth="4" />
          <text x="355" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#ffffff">
            🚦 TIKUNGAN TAJAM 1908: TRUK TERSANGKUT &amp; MACET BERJAM-JAM!
          </text>
        </g>

        <TopInfoCard
          category="SEJARAH JALUR EKSTREM"
          title="KELOK SEMBILAN • SUMBAR"
          accentColor="#ef4444"
          chips={[
            { label: "WARISAN JALUR", value: "JALAN BELANDA 1908", color: "#fb923c" },
            { label: "KONDISI LAMA", value: "SEMPIT (±5 METER)", color: "#facc15" },
            { label: "RISIKO UTAMA", value: "MACET & LONGSOR", color: "#f87171" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Colonial & Local Road Workers Observing Steep Ravine Bottleneck */}
      {[
        { x: 145, scale: 0.15, accessory: "colonial_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 315, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "shocked" as const },
        { x: 765, scale: 0.15, accessory: "headband" as const, flipX: true, pose: "point_forward" as const },
        { x: 935, scale: 0.14, accessory: "colonial_hat" as const, flipX: true, pose: "proud" as const },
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
// SCENE 2 (474 - 970f | 496f): PENGECORAN TIANG PILAR BETON 58 METER DI JURANG
// ============================================================================
const Scene2PilarBeton58Meter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const pourProgress = interpolate(frame, [0, 380], [0.28, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x="0" y="0" width="1080" height="1700" fill="#082f49" />
        <BukitBarisanValley showLandslideWarning={false} />

        {/* Tall 58m Concrete Ravine Piers Rising via Slipform Casting */}
        <Kelok9Flyover mode="piers_58m" pourProgress={pourProgress} />

        {/* Tower Crane Erected in Ravine Supplying Concrete Buckets */}
        <g transform="translate(520, 680)">
          <line x1="0" y1="0" x2="0" y2="795" stroke="#eab308" strokeWidth="14" />
          <line x1="-180" y1="30" x2="180" y2="30" stroke="#eab308" strokeWidth="12" />
          <line x1="0" y1="0" x2="-150" y2="30" stroke="#94a3b8" strokeWidth="4" />
          <line x1="0" y1="0" x2="150" y2="30" stroke="#94a3b8" strokeWidth="4" />
          {/* Hanging Concrete Bucket */}
          <line x1="-120" y1="30" x2="-120" y2={220 - pourProgress * 85} stroke="#cbd5e1" strokeWidth="3.5" />
          <rect x="-138" y={220 - pourProgress * 85} width="36" height="32" rx="4" fill="#f59e0b" stroke="#0f172a" strokeWidth="3" />
        </g>

        {/* Compact Foreground Ground */}
        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="TRANSFORMASI FLYOVER 2,5 KM (2013)"
          title="PENGECORAN PILAR 58 METER"
          accentColor="#facc15"
          chips={[
            { label: "PANJANG TOTAL", value: "2,5 KILOMETER (2013)", color: "#38bdf8" },
            { label: "TINGGI PILAR", value: "HINGGA 58 METER", color: "#fde047" },
            { label: "MEDAN KERJA", value: "DASAR JURANG CURAM", color: "#fb923c" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Indonesian Construction Engineers & Concrete Crew (Foreground + Midground Ravine Depth) */}
      {[
        { x: 325, scale: 0.075, feetY: 1515, flipX: false },
        { x: 720, scale: 0.075, feetY: 1510, flipX: true },
        { x: 125, scale: 0.15, feetY: 1745, flipX: false },
        { x: 275, scale: 0.15, feetY: 1745, flipX: false },
        { x: 425, scale: 0.15, feetY: 1745, flipX: false },
        { x: 655, scale: 0.15, feetY: 1745, flipX: true },
        { x: 805, scale: 0.15, feetY: 1745, flipX: true },
        { x: 955, scale: 0.15, feetY: 1745, flipX: true },
      ].map((p, idx) => (
        <div
          key={`s2-w-${idx}`}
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
            face="determined"
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (970 - 1472f | 502f): TEKNOLOGI BOX GIRDER MELENGKUNG & HUTAN LINDUNG
// ============================================================================
const Scene3BoxGirderTanpaMerusakHutan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const cantileverProgress = interpolate(frame, [0, 400], [0.15, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617", overflow: "hidden" }}>
      <SpeedLines intensity={0.12} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <pattern id="k9BlueprintGrid" width="38" height="38" patternUnits="userSpaceOnUse">
            <path d="M 38 0 L 0 0 0 38" fill="none" stroke="rgba(56, 189, 248, 0.14)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="#0f172a" />
        <rect x="0" y="0" width="1080" height="1700" fill="url(#k9BlueprintGrid)" />

        <BukitBarisanValley showLandslideWarning={false} />

        {/* Balanced Cantilever Box Girder Segment Assembly High Above Protected Forest */}
        <Kelok9Flyover
          mode="box_girder_cantilever"
          cantileverProgress={cantileverProgress}
        />

        {/* Box Girder X-Ray Cross Section Callout Inset */}
        <g transform={`translate(70, 420) scale(${cardPop})`}>
          <rect x="0" y="0" width="390" height="150" rx="18" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="4" />
          <text x="195" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#38bdf8">
            📦 STRUKTUR BOX GIRDER PRATEGANG
          </text>
          {/* Trapezoidal Hollow Box Profile */}
          <polygon points="95,62 295,62 260,115 130,115" fill="#cbd5e1" stroke="#0f172a" strokeWidth="4" />
          <polygon points="145,74 245,74 228,104 162,104" fill="#0f172a" />
          <circle cx="132" cy="92" r="5" fill="#38bdf8" />
          <circle cx="258" cy="92" r="5" fill="#38bdf8" />
          <text x="195" y="138" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#fde047">
            Ringan, Berongga &amp; Kabel Baja Prategang
          </text>
        </g>

        {/* Compact Foreground Ground Floor */}
        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="REKAYASA RAMAH LINGKUNGAN"
          title="BOX GIRDER MELENGKUNG"
          accentColor="#22c55e"
          chips={[
            { label: "TEKNOLOGI", value: "BOX GIRDER PRATEGANG", color: "#38bdf8" },
            { label: "METODE COR", value: "KANTILEVER BERIMBANG", color: "#fde047" },
            { label: "EKOSISTEM", value: "HUTAN LINDUNG UTUH", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Engineers Reviewing Box Girder Plans Behind Model Table */}
      {[
        { x: 185, scale: 0.16, flipX: false, pose: "point_forward" as const },
        { x: 435, scale: 0.16, flipX: false, pose: "proud" as const },
        { x: 645, scale: 0.16, flipX: true, pose: "point_forward" as const },
        { x: 895, scale: 0.16, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s3-p-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory="hard_hat" face="confident" />
        </div>
      ))}

      {/* Foreground Blueprint Desk (Modesty Panel Occludes Seated/Standing Legs) */}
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
// SCENE 4 (1472 - 1890f | 418f): PEMELIHARAAN MODERN JALAN LAYANG BERKELOK KINI
// ============================================================================
const Scene4PemeliharaanModern: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const truckX = interpolate(frame, [0, 418], [160, 1060]);
  const carX = truckX - 280;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0c4a6e", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="daytimeMaintenanceSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="65%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#daytimeMaintenanceSky)" />
        <BukitBarisanValley showLandslideWarning={false} />

        {/* Complete Kelok 9 Flyover with White Arch */}
        <Kelok9Flyover mode="maintenance_modern" />

        {/* Proportional Heavy Truck & Car Gliding Smoothly Over Elevated Curved Deck */}
        <ValleyVehicle
          x={truckX}
          y={getViaductY(truckX) - 22}
          scale={0.54}
          rotateDeg={getViaductSlopeDeg(truckX)}
          color="#16a34a"
          type="truck"
        />
        <ValleyVehicle
          x={carX}
          y={getViaductY(carX) - 18}
          scale={0.46}
          rotateDeg={getViaductSlopeDeg(carX)}
          color="#dc2626"
          type="sedan"
        />

        {/* Modern Inspection Callout Markers Along Viaduct & Cliff */}
        {[
          { x: 110, y: 545, title: "✓ DRAINASE TEBING", sub: "Cegah Longsor Lereng" },
          { x: 675, y: 545, title: "✓ EKSPANSI & GIRDER", sub: "Inspeksi Rutin Berkala" },
        ].map((m, idx) => (
          <g key={`maint-${idx}`} transform={`translate(${m.x}, ${m.y}) scale(${cardPop})`}>
            <rect x="0" y="0" width="295" height="92" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3.5" />
            <text x="147" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
              {m.title}
            </text>
            <text x="147" y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#ffffff">
              {m.sub}
            </text>
          </g>
        ))}

        {/* Compact Foreground Ground Floor */}
        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="OPERASIONAL & PEMELIHARAAN KINI"
          title="JAGA KETAHANAN JALAN LAYANG"
          accentColor="#38bdf8"
          chips={[
            { label: "INSPEKSI RUTIN", value: "GELAGAR & BANTALAN", color: "#38bdf8" },
            { label: "MITIGASI TEBING", value: "DRAINASE LERENG", color: "#fde047" },
            { label: "FUNGSI", value: "JALUR SUMBAR — RIAU", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Road Maintenance & Monitoring Engineers on Lower Plaza */}
      {[140, 315, 540, 765, 940].map((px, idx) => (
        <div
          key={`s4-m-${idx}`}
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
            accessory="hard_hat"
            face="confident"
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1890 - 2327f | 437f): PENUTUP SENJA BUKIT BARISAN & CTA ARCHITALES
// ============================================================================
const Scene5PenutupSenjaKelok9: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const car1X = interpolate(frame, [0, 437], [160, 1080]);
  const truck2X = car1X - 310;

  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sumbarTwilightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="55%" stopColor="#831843" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#sumbarTwilightSky)" />
        <circle cx="820" cy="610" r="85" fill="#fef08a" opacity="0.55" />

        <BukitBarisanValley showLandslideWarning={false} nightMode={true} />

        <Kelok9Flyover mode="complete_twilight" nightMode={true} />

        {/* Smooth Evening Traffic Gliding Over Illuminated Flyover */}
        <ValleyVehicle
          x={car1X}
          y={getViaductY(car1X) - 18}
          scale={0.5}
          rotateDeg={getViaductSlopeDeg(car1X)}
          color="#eab308"
          type="sedan"
          nightLights={true}
        />
        <ValleyVehicle
          x={truck2X}
          y={getViaductY(truck2X) - 22}
          scale={0.52}
          rotateDeg={getViaductSlopeDeg(truck2X)}
          color="#0284c7"
          type="truck"
          nightLights={true}
        />

        {/* Compact Foreground Scenic Overlook Plaza */}
        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />
        <rect x="0" y="1678" width="1080" height="22" fill="#94a3b8" stroke="#0f172a" strokeWidth="4" />

        {/* Closing Summary & CTA Architales Card (Z-Index Foreground) */}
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
            🇮🇩 MAHAKARYA REKAYASA NUSANTARA • KELOK 9
          </text>
          <text x="490" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="800" fill="#ffffff">
            1908 Jalan Sempit → 2013 Flyover 2,5 Km • Pilar 58 Meter
          </text>
          <text x="490" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="800" fill="#4ade80">
            → Box Girder Prategang Tanpa Merusak Hutan Lindung Bukit Barisan
          </text>
          <text x="490" y="194" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8">
            💬 Infrastruktur Indonesia Mana Lagi yang Wajib Dibedah Architales?
          </text>
        </g>
      </svg>

      {/* Crowd of Indonesian Engineers & Travelers Admiring Sunset Kelok 9 */}
      {[
        { x: 110, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 245, scale: 0.16, accessory: "none" as const, flipX: false, pose: "point_forward" as const },
        { x: 390, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 540, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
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
// MAIN COMPOSITION: JEMBATAN KELOK 9 (SUMATERA BARAT) EXPLAINER (TIMEFORGE)
// ============================================================================
export const JembatanKelok9Explainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16" }}>
      <Audio src={staticFile("audio/kelok_9_narasi.mp3")} />

      <CoverBadge
        label="INFRASTRUKTUR NUSANTARA"
        title="JEMBATAN LAYANG KELOK 9"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark />

      <Series>
        <Series.Sequence durationInFrames={474}>
          <Scene1JalurBelanda1908 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={496}>
          <Scene2PilarBeton58Meter />
        </Series.Sequence>
        <Series.Sequence durationInFrames={502}>
          <Scene3BoxGirderTanpaMerusakHutan />
        </Series.Sequence>
        <Series.Sequence durationInFrames={418}>
          <Scene4PemeliharaanModern />
        </Series.Sequence>
        <Series.Sequence durationInFrames={437}>
          <Scene5PenutupSenjaKelok9 />
        </Series.Sequence>
      </Series>

      <KineticSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
