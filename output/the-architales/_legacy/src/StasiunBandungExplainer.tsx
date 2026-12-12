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
import kineticSubtitlesData from "../content/stasiun-bandung/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 1852; // 60.74s @ 30 FPS + 30f padding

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
            fontSize={chip.value.length > 20 ? 15.5 : 18}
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
// AUTHENTIC STASIUN BANDUNG ART DECO TROPIS FACADE (F.J.L. GHIJSELS 1928)
// Stepped cream Art Deco tower, horizontal rain eaves (luifel), geometric glass!
// ============================================================================
const StasiunBandungHallSelatan: React.FC<{
  yBase?: number;
  scale?: number;
}> = ({ yBase = 1700, scale = 1 }) => {
  return (
    <g transform={`translate(540, ${yBase}) scale(${scale})`}>
      {/* Curved Steel-Truss Overkapping Peeking Behind Heritage Facade */}
      <path
        d="M -420 -310 Q 0 -510 420 -310 Z"
        fill="#334155"
        stroke="#0f172a"
        strokeWidth="5"
      />
      {[-280, -160, 0, 160, 280].map((rx) => (
        <line
          key={`ov-r-${rx}`}
          x1={rx}
          y1="-400"
          x2={rx}
          y2="-310"
          stroke="#64748b"
          strokeWidth="3.5"
        />
      ))}

      {/* Main Cream-White Art Deco Station Hall Body */}
      <rect
        x="-460"
        y="-310"
        width="920"
        height="310"
        fill="#fffbeb"
        stroke="#0f172a"
        strokeWidth="5.5"
      />
      {/* Dark Granite Base Plinth */}
      <rect
        x="-465"
        y="-34"
        width="930"
        height="34"
        fill="#475569"
        stroke="#0f172a"
        strokeWidth="4.5"
      />

      {/* Horizontal Cantilevered Concrete Tropical Rain Canopies ("Luifel") */}
      <rect x="-478" y="-220" width="956" height="22" rx="4" fill="#cbd5e1" stroke="#0f172a" strokeWidth="4.5" />
      <rect x="-478" y="-122" width="956" height="18" rx="4" fill="#94a3b8" stroke="#0f172a" strokeWidth="4" />

      {/* Left & Right Wing Tropical Transom Vents & Geometric Glass Windows */}
      {[-395, -310, -225, 225, 310, 395].map((wx, idx) => (
        <g key={`bw-${idx}`} transform={`translate(${wx}, -290)`}>
          <rect x="-24" y="10" width="48" height="48" rx="4" fill="#0284c7" stroke="#0f172a" strokeWidth="3" />
          <line x1="-24" y1="34" x2="24" y2="34" stroke="#fde047" strokeWidth="2.5" />
          <rect x="-24" y="185" width="48" height="72" rx="4" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
        </g>
      ))}

      {/* Iconic Central Stepped Vertical Art Deco Gable Pavilion + Station Clock */}
      <g transform="translate(-145, -455)">
        <rect x="42" y="-36" width="206" height="40" fill="#fef3c7" stroke="#0f172a" strokeWidth="4.5" />
        <rect x="18" y="4" width="254" height="48" fill="#fffbeb" stroke="#0f172a" strokeWidth="5" />
        <rect x="0" y="52" width="290" height="369" fill="#fefce8" stroke="#0f172a" strokeWidth="5.5" />

        {/* Vertical Art Deco Fin Ribs */}
        <rect x="12" y="25" width="16" height="395" fill="#d97706" stroke="#0f172a" strokeWidth="3" />
        <rect x="262" y="25" width="16" height="395" fill="#d97706" stroke="#0f172a" strokeWidth="3" />

        {/* "STASIUN BANDUNG" Plaque & Heritage Clock */}
        <circle cx="145" cy="-16" r="24" fill="#ffffff" stroke="#0f172a" strokeWidth="4" />
        <line x1="145" y1="-16" x2="145" y2="-30" stroke="#0f172a" strokeWidth="3" />
        <line x1="145" y1="-16" x2="157" y2="-12" stroke="#ef4444" strokeWidth="3" />

        <rect x="42" y="12" width="206" height="34" rx="6" fill="#0f172a" stroke="#facc15" strokeWidth="2.5" />
        <text
          x="145"
          y="35"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans"
          fontSize="16"
          fontWeight="900"
          fill="#fde047"
        >
          STASIUN BANDUNG
        </text>

        {/* Tall Geometric Art Deco Stained Glass Window Trio Above Canopy */}
        <g transform="translate(55, 72)">
          <rect x="0" y="0" width="50" height="145" fill="#0284c7" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="65" y="0" width="50" height="145" fill="#facc15" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="130" y="0" width="50" height="145" fill="#16a34a" stroke="#0f172a" strokeWidth="3.5" />
          <polygon points="0,72 25,22 50,72 25,122" fill="#f59e0b" opacity="0.7" />
          <polygon points="65,72 90,22 115,72 90,122" fill="#ef4444" opacity="0.7" />
          <polygon points="130,72 155,22 180,72 155,122" fill="#38bdf8" opacity="0.7" />
        </g>

        {/* Main Shaded Entrance Doors */}
        <rect x="48" y="340" width="194" height="80" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
        <line x1="145" y1="340" x2="145" y2="420" stroke="#94a3b8" strokeWidth="4" />
      </g>
    </g>
  );
};

// ============================================================================
// SCENE 1 (0 - 464f | 464f): SEJARAH 1884 PRIANGAN & ART DECO 1928 GHIJSELS
// ============================================================================
const Scene1Sejarah1884DanGhijsels1928: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const revealChips = interpolate(frame, [45, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.14} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="bandungDawnSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#0c4a6e" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#bandungDawnSky)" />

        {/* Priangan Highland Mountain Silhouettes On Horizon */}
        <path
          d="M 0 1420 Q 220 1210 460 1350 T 1080 1260 L 1080 1700 L 0 1700 Z"
          fill="#1e3a5f"
          opacity="0.6"
        />
        <circle cx="540" cy="885" r="185" fill="#fef08a" opacity="0.24" />

        {/* Architectural & Historical Milestones Revealed Below CoverBadge */}
        <g opacity={revealChips}>
          <g transform="translate(80, 745)">
            <rect x="0" y="0" width="420" height="92" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#fde047" strokeWidth="3.5" />
            <text x="210" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
              🚂 DIBUKA 1884 • JALUR PRIANGAN
            </text>
            <text x="210" y="72" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="800" fill="#e2e8f0">
              Penghubung Utama Pegunungan Priangan
            </text>
          </g>
          <g transform="translate(580, 745)">
            <rect x="0" y="0" width="420" height="92" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3.5" />
            <text x="210" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#38bdf8">
              🏛️ RENOVASI 1928 • F.J.L. GHIJSELS
            </text>
            <text x="210" y="72" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="800" fill="#e2e8f0">
              Arsitektur Art Deco Tropis Ikonik
            </text>
          </g>
        </g>

        {/* Authentic Stasiun Bandung Hall Selatan Facade */}
        <StasiunBandungHallSelatan yBase={1700} scale={0.96} />

        {/* Station Plaza Ground (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="ARSITEKTUR & SEJARAH INDONESIA (1884–1928)"
          title="STASIUN KERETA API BANDUNG"
          accentColor="#f59e0b"
          chips={[
            { label: "DIBANGUN", value: "1884 (PRIANGAN)", color: "#fde047" },
            { label: "RENOVASI BESAR", value: "1928 • F.J.L. GHIJSELS", color: "#38bdf8" },
            { label: "GAYA IKONIK", value: "ART DECO TROPIS", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Station Architects, Dutch Engineers & Priangan Crew (8 Characters) */}
      {[
        { x: 95, scale: 0.14, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 220, scale: 0.16, accessory: "colonial_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 345, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 475, scale: 0.16, accessory: "colonial_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 605, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 735, scale: 0.15, accessory: "headband" as const, flipX: true, pose: "proud" as const },
        { x: 860, scale: 0.16, accessory: "colonial_hat" as const, flipX: true, pose: "proud" as const },
        { x: 975, scale: 0.14, accessory: "hard_hat" as const, flipX: true, pose: "lunge_action" as const },
      ].map((p, idx) => (
        <div
          key={`s1-g-${idx}`}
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
// SCENE 2 (464 - 861f | 397f): ATAP KANOPI BAJA BENTANG LEBAR OVERKAPPING
// Melindungi banyak jalur peron sekaligus dari hujan lebat pegunungan!
// ============================================================================
const Scene2OverkappingBajaHujanPegunungan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  // Historic train cruising forward left-to-right safely dry beneath the overkapping roof!
  const trainX = interpolate(frame, [0, 397], [45, 520], {
    extrapolateRight: "clamp",
  });
  const rainCycle = (frame * 24) % 450;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.1} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Stormy Priangan Mountain Rain Sky Behind Open Station Hall */}
        <rect x="0" y="0" width="1080" height="1700" fill="#0f172a" />

        {/* Heavy Rain Streaks ONLY OUTSIDE Left & Right Overkapping Roof Edges */}
        <g stroke="#7dd3fc" strokeWidth="3.5" opacity="0.65">
          {[45, 95, 975, 1025].map((rx, idx) =>
            [0, 1, 2, 3].map((row) => {
              const ry = 460 + ((rainCycle + row * 120 + idx * 55) % 980);
              return (
                <line
                  key={`rain-${idx}-${row}`}
                  x1={rx}
                  y1={ry}
                  x2={rx - 12}
                  y2={ry + 38}
                />
              );
            })
          )}
        </g>

        {/* GIANT ARCHED RIVETED STEEL-TRUSS OVERKAPPING SPANNING WIDE PLATFORMS */}
        <path
          d="M 55 965 Q 540 380 1025 965 L 1025 1480 L 55 1480 Z"
          fill="#1e293b"
          opacity="0.72"
        />
        {[0, 1, 2, 3].map((archIdx) => {
          const inset = archIdx * 65;
          return (
            <g key={`bandung-truss-${archIdx}`}>
              <path
                d={`M ${40 + inset} ${990 + archIdx * 18} Q 540 ${380 + archIdx * 75} ${1040 - inset} ${990 + archIdx * 18}`}
                fill="none"
                stroke="#94a3b8"
                strokeWidth={16 - archIdx * 3}
              />
              <path
                d={`M ${55 + inset} ${990 + archIdx * 18} Q 540 ${412 + archIdx * 75} ${1025 - inset} ${990 + archIdx * 18}`}
                fill="none"
                stroke="#facc15"
                strokeWidth="3"
                strokeDasharray="16 10"
              />
            </g>
          );
        })}

        {/* Outer Steel Support Columns (Zero Central Column Blocking Tracks!) */}
        <rect x="30" y="945" width="44" height="535" fill="#475569" stroke="#0f172a" strokeWidth="5" />
        <rect x="1006" y="945" width="44" height="535" fill="#475569" stroke="#0f172a" strokeWidth="5" />

        {/* Platform Track Deck & Dry Island Platforms (Y: 1465..1700) */}
        <rect x="0" y="1465" width="1080" height="235" fill="#334155" stroke="#0f172a" strokeWidth="5" />
        {[1515, 1585].map((ry) => (
          <line key={`track-${ry}`} x1="0" y1={ry} x2="1080" y2={ry} stroke="#94a3b8" strokeWidth="6" />
        ))}

        {/* Forward-Moving Classic Priangan Locomotive Train (Headlamp on RIGHT!) */}
        <g transform={`translate(${trainX}, 1210)`}>
          <rect x="0" y="30" width="460" height="215" rx="14" fill="#b45309" stroke="#0f172a" strokeWidth="5.5" />
          <polygon points="410,30 460,30 488,165 488,245 410,245" fill="#dc2626" stroke="#0f172a" strokeWidth="5.5" />
          {/* Train Windows */}
          {[32, 118, 204, 290].map((wx) => (
            <rect key={`tw-${wx}`} x={wx} y="62" width="62" height="58" rx="6" fill="#fef08a" stroke="#0f172a" strokeWidth="3.5" />
          ))}
          <rect x="422" y="65" width="46" height="62" rx="6" fill="#bae6fd" stroke="#0f172a" strokeWidth="3.5" />
          {/* Forward Headlight Beam on RIGHT */}
          <rect x="476" y="185" width="16" height="24" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
          <polygon points="492,197 595,168 595,226" fill="#fef08a" opacity="0.3" />
          {[68, 165, 315, 425].map((wh) => (
            <circle key={`wh-${wh}`} cx={wh} cy="252" r="24" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4.5" />
          ))}
        </g>

        {/* Banner Highlighting Weather Protection */}
        <g transform="translate(215, 685)">
          <rect x="0" y="0" width="650" height="72" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="4" />
          <text x="325" y="45" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#bbf7d0">
            ☂️ PERON KERING TERLINDUNGI DARI HUJAN LEBAT PEGUNUNGAN!
          </text>
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="STRUKTUR PERON BENTANG LEBAR"
          title="KANOPI BAJA OVERKAPPING"
          accentColor="#38bdf8"
          chips={[
            { label: "IKLIM BANDUNG", value: "HUJAN LEBAT PEGUNUNGAN", color: "#38bdf8" },
            { label: "STRUKTUR", value: "RANGKA BAJA MELENGKUNG", color: "#fde047" },
            { label: "MANFAAT", value: "NAUNGI BANYAK JALUR REL", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Dry Passengers & Railway Engineers On Platform Edge (8 Characters) */}
      {[
        { x: 95, scale: 0.14, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 225, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 355, scale: 0.16, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 485, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "point_forward" as const },
        { x: 605, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
        { x: 735, scale: 0.15, accessory: "none" as const, flipX: true, pose: "point_forward" as const },
        { x: 860, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
        { x: 980, scale: 0.14, accessory: "none" as const, flipX: true, pose: "point_forward" as const },
      ].map((p, idx) => (
        <div
          key={`s2-p-${idx}`}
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
// SCENE 3 (861 - 1183f | 322f): SIRKULASI UDARA TINGGI & KACA PATRI GEOMETRIS
// Aula utama menjulang mengalirkan udara panas alami + bias cahaya kaca patri!
// ============================================================================
const Scene3SirkulasiTropisDanKacaPatri: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const airOffset = (frame * 5) % 120;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Interior Cream-Stone High Ceiling Tropical Station Hall */}
        <rect x="0" y="0" width="1080" height="1700" fill="#fef3c7" stroke="#0f172a" strokeWidth="6" />
        <rect x="0" y="420" width="1080" height="150" fill="#78350f" stroke="#0f172a" strokeWidth="5" />

        {/* HIGH TRANSOM LOUVER VENTS AT TOP ("SIRKULASI UDARA TINGGI") */}
        {[120, 320, 760, 960].map((vx, idx) => (
          <g key={`vent-${idx}`} transform={`translate(${vx - 65}, 455)`}>
            <rect x="0" y="0" width="130" height="82" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
            {[18, 38, 58].map((ly) => (
              <line key={`lv-${ly}`} x1="12" y1={ly} x2="118" y2={ly} stroke="#bae6fd" strokeWidth="4" />
            ))}
          </g>
        ))}

        {/* GRAND ART DECO GEOMETRIC STAINED-GLASS WALL CENTERPIECE */}
        <g transform="translate(275, 645)">
          <rect x="0" y="0" width="530" height="630" rx="18" fill="#0f172a" stroke="#78350f" strokeWidth="10" />
          {/* Three Radiant Stained-Glass Vertical Panels With Chevron Geometric Diamonds */}
          {[
            { x: 24, bg: "#0284c7", accent: "#facc15" },
            { x: 192, bg: "#16a34a", accent: "#fde047" },
            { x: 360, bg: "#ea580c", accent: "#38bdf8" },
          ].map((col, idx) => (
            <g key={`sg-${idx}`} transform={`translate(${col.x}, 24)`}>
              <rect x="0" y="0" width="146" height="582" fill={col.bg} stroke="#fef08a" strokeWidth="4" />
              {[80, 230, 380, 510].map((dy, j) => (
                <polygon
                  key={`dm-${j}`}
                  points={`73,${dy - 58} 135,${dy} 73,${dy + 58} 11,${dy}`}
                  fill={col.accent}
                  stroke="#0f172a"
                  strokeWidth="3"
                  opacity="0.88"
                />
              ))}
            </g>
          ))}
        </g>

        {/* Sunbeam Refraction Rays Coming Through Stained Glass */}
        <polygon points="320,1275 760,1275 940,1700 140,1700" fill="#fde047" opacity="0.16" />

        {/* Animated Upward Warm-Air Exhaust Arrows ("UDARA PANAS MENGALIR KE ATAS") */}
        {[155, 925].map((ax, idx) => (
          <g key={`air-${idx}`}>
            <line
              x1={ax}
              y1="1490"
              x2={ax}
              y2="555"
              stroke="#0284c7"
              strokeWidth="6"
              strokeDasharray="24 16"
              strokeDashoffset={airOffset}
            />
            <polygon points={`${ax - 16},575 ${ax},535 ${ax + 16},575`} fill="#0284c7" />
          </g>
        ))}

        {/* Side Informational Callouts */}
        <g transform="translate(38, 920)">
          <rect x="0" y="0" width="215" height="125" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3.5" />
          <text x="107" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#38bdf8">
            🌬️ HAWA SEJUK
          </text>
          <text x="107" y="84" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#e2e8f0">
            Udara Panas Mengalir Ke Atas
          </text>
        </g>
        <g transform="translate(825, 920)">
          <rect x="0" y="0" width="215" height="125" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3.5" />
          <text x="107" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#fde047">
            🌈 KACA PATRI
          </text>
          <text x="107" y="84" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#fef3c7">
            Geometris Art Deco 1928
          </text>
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#475569" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="KENYAMANAN AULA UTAMA TROPIS"
          title="SIRKULASI TINGGI & KACA PATRI"
          accentColor="#f59e0b"
          chips={[
            { label: "PENGHAWAAN", value: "VENTILASI SILANG TINGGI", color: "#38bdf8" },
            { label: "PENCAHAYAAN", value: "KACA PATRI GEOMETRIS", color: "#fde047" },
            { label: "IKLIM", value: "SEJUK ALAMI DI TROPIS", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Visitors & Architects Admiring Stained Glass & Breezy Hall (8 Characters) */}
      {[
        { x: 105, scale: 0.14, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 235, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 375, scale: 0.16, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 525, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 665, scale: 0.15, accessory: "none" as const, flipX: true, pose: "proud" as const },
        { x: 805, scale: 0.16, accessory: "headband" as const, flipX: true, pose: "point_forward" as const },
        { x: 945, scale: 0.14, accessory: "none" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s3-v-${idx}`}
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
// SCENE 4 (1183 - 1478f | 295f): REVITALISASI MODERN — SKYBRIDGE & KERETA FEEDER
// Penataan modern tanpa merusak bangunan cagar budaya 1928 utamanya!
// ============================================================================
const Scene4RevitalisasiSkybridgeDanFeeder: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  // Sleek aerodynamic Feeder Train gliding cleanly left-to-right (forward!)
  const feederX = interpolate(frame, [0, 295], [-260, 720], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#bae6fd", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="modernBandungSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="65%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#modernBandungSky)" />
        <circle cx="885" cy="510" r="76" fill="#fde047" opacity="0.68" />

        {/* Intact Heritage 1928 Hall Preserved Untouched In Background Left */}
        <g transform="translate(-145, 0)">
          <StasiunBandungHallSelatan yBase={1505} scale={0.62} />
        </g>

        {/* Elevated Modern Enclosed Steel-Glass SKYBRIDGE Crossing Cleanly Overhead */}
        <g transform="translate(145, 895)">
          <rect x="260" y="110" width="26" height="500" fill="#475569" stroke="#0f172a" strokeWidth="4" />
          <rect x="640" y="110" width="26" height="500" fill="#475569" stroke="#0f172a" strokeWidth="4" />
          <rect x="0" y="0" width="890" height="112" rx="14" fill="#f8fafc" stroke="#0284c7" strokeWidth="5" />
          <rect x="25" y="20" width="840" height="58" rx="8" fill="#0ea5e9" opacity="0.72" />
          <rect x="215" y="-44" width="460" height="42" rx="10" fill="#0f172a" stroke="#4ade80" strokeWidth="3" />
          <text x="445" y="-17" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
            🌉 SKYBRIDGE MODERN • TANPA MERUSAK CAGAR BUDAYA!
          </text>
        </g>

        {/* High-Speed Concrete Rail Track Deck */}
        <rect x="0" y="1505" width="1080" height="195" fill="#475569" stroke="#0f172a" strokeWidth="5" />
        <line x1="0" y1="1585" x2="1080" y2="1585" stroke="#e2e8f0" strokeWidth="6" />

        {/* SLEEK STREAMLINED KERETA CEPAT / FEEDER MOVING FORWARD RIGHT */}
        <g transform={`translate(${feederX}, 1410)`}>
          <path
            d="M 10 25 L 440 25 Q 525 25 565 135 L 565 170 L 10 170 Z"
            fill="#f8fafc"
            stroke="#0f172a"
            strokeWidth="5"
          />
          <rect x="10" y="92" width="535" height="22" fill="#dc2626" />
          {[42, 132, 222, 312].map((fx) => (
            <rect key={`fw-${fx}`} x={fx} y="48" width="68" height="36" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          ))}
          {/* Aerodynamic Cockpit Windshield On RIGHT Nose */}
          <polygon points="415,38 485,38 525,84 415,84" fill="#0284c7" stroke="#0f172a" strokeWidth="3" />
          <circle cx="545" cy="135" r="10" fill="#fef08a" stroke="#0f172a" strokeWidth="2.5" />
          <text x="200" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#0f172a">
            🚄 KERETA FEEDER BANDUNG
          </text>
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="REVITALISASI KAWASAN TRANSPORTASI"
          title="SKYBRIDGE & INTEGRASI FEEDER"
          accentColor="#22c55e"
          chips={[
            { label: "AKSES BARU", value: "SKYBRIDGE PENUMPANG", color: "#38bdf8" },
            { label: "INTEGRASI", value: "KERETA CEPAT / FEEDER", color: "#fde047" },
            { label: "PRINSIP UTAMA", value: "CAGAR BUDAYA TETAP UTUH", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Modern Engineers & Commuters On Station Plaza (8 Characters) */}
      {[
        { x: 95, scale: 0.14, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 225, scale: 0.15, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 375, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 525, scale: 0.16, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 665, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 815, scale: 0.15, accessory: "none" as const, flipX: true, pose: "proud" as const },
        { x: 955, scale: 0.14, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
      ].map((p, idx) => (
        <div
          key={`s4-m-${idx}`}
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
// SCENE 5 (1478 - 1852f | 374f): PENUTUP & CTA — WARISAN PRIANGAN MASA DEPAN
// ============================================================================
const Scene5PenutupIkonPrianganAbadi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="bandungSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#9a3412" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#bandungSunsetSky)" />
        <circle cx="540" cy="835" r="195" fill="#fef08a" opacity="0.34" />

        {/* Gleaming Preserved 1928 Stasiun Bandung Art Deco Hall */}
        <StasiunBandungHallSelatan yBase={1700} scale={0.96} />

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
            🚆 STASIUN BANDUNG • HARMONI ART DECO &amp; TRANSPORTASI MODERN
          </text>
          <text x="490" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#ffffff">
            1884 Priangan • 1928 F.J.L. Ghijsels • Overkapping &amp; Kaca Patri
          </text>
          <text x="490" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#4ade80">
            → Revitalisasi Skybridge &amp; Integrasi Feeder Tanpa Merusak Cagar Budaya
          </text>
          <text x="490" y="194" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8">
            💬 Stasiun Ikonik Nusantara Mana Lagi yang Wajib Dibedah Architales?
          </text>
        </g>
      </svg>

      {/* Crowd of Passengers, Historians & Engineers Admiring Heritage Station */}
      {[
        { x: 105, scale: 0.15, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 240, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 380, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 525, scale: 0.16, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 670, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 810, scale: 0.16, accessory: "headband" as const, flipX: true, pose: "proud" as const },
        { x: 945, scale: 0.14, accessory: "none" as const, flipX: true, pose: "proud" as const },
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
// MAIN COMPOSITION: STASIUN KERETA API BANDUNG (TIMEFORGE STYLE)
// ============================================================================
export const StasiunBandungExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16" }}>
      <Audio src={staticFile("audio/stasiun_bandung_narasi.mp3")} />

      <CoverBadge
        label="ARSITEKTUR KERETA API"
        title="STASIUN ART DECO TROPIS!"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark />

      <Series>
        <Series.Sequence durationInFrames={464}>
          <Scene1Sejarah1884DanGhijsels1928 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={397}>
          <Scene2OverkappingBajaHujanPegunungan />
        </Series.Sequence>
        <Series.Sequence durationInFrames={322}>
          <Scene3SirkulasiTropisDanKacaPatri />
        </Series.Sequence>
        <Series.Sequence durationInFrames={295}>
          <Scene4RevitalisasiSkybridgeDanFeeder />
        </Series.Sequence>
        <Series.Sequence durationInFrames={374}>
          <Scene5PenutupIkonPrianganAbadi />
        </Series.Sequence>
      </Series>

      <KineticSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
