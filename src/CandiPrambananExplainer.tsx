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
import kineticSubtitlesData from "../content/candi-prambanan/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 1936; // 63.52s @ 30 FPS + 30f padding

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
// AUTHENTIC JAVANESE HINDU ANDESITE TEMPLE SPIRE (PRAMBANAN SHIKARA PROFILE)
// Stepped terraces, miniature corner ratna finials, carved niches & stairways!
// Height at scale 1.0 = ~820px from y=0 upward (-820 apex ratna)
// ============================================================================
const AndesiteCandiTower: React.FC<{
  x: number;
  yBase: number;
  scale?: number;
  highlightTiers?: boolean;
  cracked?: boolean;
  tintColor?: string;
}> = ({
  x,
  yBase,
  scale = 1,
  highlightTiers = false,
  cracked = false,
  tintColor,
}) => {
  const stoneMain = tintColor || "#475569";
  const stoneDark = "#1e293b";
  const stoneLight = "#64748b";
  const accent = highlightTiers ? "#facc15" : "#0f172a";

  // 5 diminishing stepped roof tiers above temple body
  const roofTiers = [
    { y: -395, w: 230, h: 66 },
    { y: -468, w: 185, h: 62 },
    { y: -538, w: 145, h: 58 },
    { y: -604, w: 108, h: 54 },
    { y: -666, w: 74, h: 50 },
  ];

  return (
    <g transform={`translate(${x}, ${yBase}) scale(${scale})`}>
      {/* 1. KAKI CANDI (Stepped Broad Bhurloka Base Plinth) */}
      <rect
        x="-175"
        y="-62"
        width="350"
        height="62"
        rx="4"
        fill={stoneDark}
        stroke={accent}
        strokeWidth="4.5"
      />
      <rect
        x="-152"
        y="-132"
        width="304"
        height="72"
        rx="4"
        fill={stoneMain}
        stroke={accent}
        strokeWidth="4.5"
      />
      {/* Balustrade Cornice Molding */}
      <rect
        x="-160"
        y="-146"
        width="320"
        height="16"
        rx="3"
        fill={stoneLight}
        stroke="#0f172a"
        strokeWidth="3.5"
      />

      {/* 2. TUBUH CANDI (Carved Main Sanctuary Body + Recessed Niches) */}
      <rect
        x="-130"
        y="-395"
        width="260"
        height="250"
        rx="4"
        fill={stoneMain}
        stroke={accent}
        strokeWidth="5"
      />
      {/* Side Carved Relung Niches */}
      <rect
        x="-108"
        y="-345"
        width="44"
        height="135"
        rx="4"
        fill={stoneDark}
        stroke="#0f172a"
        strokeWidth="3.5"
      />
      <rect
        x="64"
        y="-345"
        width="44"
        height="135"
        rx="4"
        fill={stoneDark}
        stroke="#0f172a"
        strokeWidth="3.5"
      />

      {/* Central Carved Portal + Makara Entrance Stairway */}
      <rect
        x="-42"
        y="-355"
        width="84"
        height="210"
        rx="4"
        fill={stoneDark}
        stroke="#0f172a"
        strokeWidth="4"
      />
      <polygon
        points="-50,-355 0,-408 50,-355"
        fill={stoneLight}
        stroke="#0f172a"
        strokeWidth="4"
      />
      <rect x="-24" y="-305" width="48" height="160" fill="#090d16" />
      {/* Front Stepped Temple Staircase Leading Up To Portal */}
      <polygon
        points="-45,0 45,0 30,-145 -30,-145"
        fill={stoneLight}
        stroke="#0f172a"
        strokeWidth="4"
      />
      {[-28, -58, -88, -118].map((sy, idx) => (
        <line
          key={`st-${idx}`}
          x1={-40 + idx * 3}
          y1={sy}
          x2={40 - idx * 3}
          y2={sy}
          stroke="#0f172a"
          strokeWidth="3"
        />
      ))}

      {/* 3. ATAP BERTINGKAT / SHIKARA (5 Stepped Tiers + Corner Ratna Spires) */}
      {roofTiers.map((tier, idx) => {
        const halfW = tier.w / 2;
        return (
          <g key={`tier-${idx}`}>
            <rect
              x={-halfW}
              y={tier.y - tier.h}
              width={tier.w}
              height={tier.h}
              rx="4"
              fill={idx % 2 === 0 ? stoneMain : stoneDark}
              stroke={accent}
              strokeWidth="4"
            />
            {/* Miniature Corner Ratna Finials Flanking Each Terrace */}
            <polygon
              points={`${-halfW - 6},${tier.y - tier.h} ${-halfW + 6},${tier.y - tier.h - 28} ${-halfW + 18},${tier.y - tier.h}`}
              fill={stoneLight}
              stroke="#0f172a"
              strokeWidth="2.5"
            />
            <polygon
              points={`${halfW - 18},${tier.y - tier.h} ${halfW - 6},${tier.y - tier.h - 28} ${halfW + 6},${tier.y - tier.h}`}
              fill={stoneLight}
              stroke="#0f172a"
              strokeWidth="2.5"
            />
          </g>
        );
      })}

      {/* 4. PUNCAK MAHKOTA RATNA UTAMA (47M Apex) */}
      <polygon
        points="-26,-716 0,-820 26,-716"
        fill="#64748b"
        stroke={accent}
        strokeWidth="4"
      />
      <circle cx="0" cy="-765" r="14" fill="#94a3b8" stroke="#0f172a" strokeWidth="3" />

      {/* Subtle Shaken Stones Highlighted Only During 2006 Earthquake Moment */}
      {cracked && (
        <g stroke="#ef4444" strokeWidth="4" fill="none">
          <path d="M -90 -520 L -72 -480 L -88 -440" />
          <path d="M 65 -420 L 84 -375 L 68 -335" />
          <rect
            x="64"
            y="-642"
            width="34"
            height="24"
            fill="#b91c1c"
            stroke="#fecaca"
            strokeWidth="2.5"
            transform="rotate(14 81 -630)"
          />
        </g>
      )}
    </g>
  );
};

// ============================================================================
// FULL TRIMURTI COMPLEX SILHOUETTE (BRAHMA - SIWA 47M - WISNU)
// ============================================================================
const PrambananTrimurtiComplex: React.FC<{
  yBase?: number;
  showHeightGauge?: boolean;
  cracked?: boolean;
  tintColor?: string;
}> = ({
  yBase = 1700,
  showHeightGauge = false,
  cracked = false,
  tintColor,
}) => (
  <g>
    {/* Distant Flanking Candi Brahma (Left, ~33m) & Candi Wisnu (Right, ~33m) */}
    <AndesiteCandiTower
      x={235}
      yBase={yBase}
      scale={0.68}
      tintColor={tintColor}
    />
    <AndesiteCandiTower
      x={845}
      yBase={yBase}
      scale={0.68}
      tintColor={tintColor}
    />

    {/* Towering Central Candi Siwa (47 Meters Tall!) */}
    <AndesiteCandiTower
      x={540}
      yBase={yBase}
      scale={1.0}
      cracked={cracked}
      tintColor={tintColor}
    />

    {/* Optional Vertical Dimension Gauge Showing 47 Meters */}
    {showHeightGauge && (
      <g transform={`translate(765, ${yBase - 820})`}>
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="820"
          stroke="#fde047"
          strokeWidth="4.5"
          strokeDasharray="10 8"
        />
        <line x1="-18" y1="0" x2="18" y2="0" stroke="#fde047" strokeWidth="4.5" />
        <line x1="-18" y1="820" x2="18" y2="820" stroke="#fde047" strokeWidth="4.5" />
        <rect
          x="18"
          y="235"
          width="215"
          height="78"
          rx="14"
          fill="rgba(15, 23, 42, 0.94)"
          stroke="#fde047"
          strokeWidth="3.5"
        />
        <text
          x="125"
          y="269"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans"
          fontSize="20"
          fontWeight="900"
          fill="#fde047"
        >
          CANDI SIWA
        </text>
        <text
          x="125"
          y="297"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans"
          fontSize="18"
          fontWeight="900"
          fill="#ffffff"
        >
          TINGGI 47 METER
        </text>
      </g>
    )}
  </g>
);

// ============================================================================
// SCENE 1 (0 - 461f | 461f): ABAD KE-9 MASEHI • CANDI SIWA 47 METER
// ============================================================================
const Scene1KemegahanAbad9RakaiPikatan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.14} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="mataramTwilightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#7c2d12" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        {/* Warm Mataram Twilight Sky */}
        <rect x="0" y="0" width="1080" height="1700" fill="url(#mataramTwilightSky)" />

        {/* Distant Gunungan Merapi Volcano Silhouette on Horizon */}
        <polygon
          points="720,1700 945,1210 1160,1700"
          fill="#451a03"
          opacity="0.58"
        />
        <circle cx="540" cy="840" r="190" fill="#fef08a" opacity="0.22" />

        {/* Towering Trimurti Prambanan Complex (Brahma - Siwa 47m - Wisnu) */}
        <PrambananTrimurtiComplex yBase={1700} showHeightGauge />

        {/* Historic Temple Label Pills For Brahma & Wisnu */}
        <g transform="translate(85, 1085)">
          <rect x="0" y="0" width="215" height="44" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="#fb923c" strokeWidth="3" />
          <text x="107" y="29" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fed7aa">
            CANDI BRAHMA
          </text>
        </g>
        <g transform="translate(780, 1085)">
          <rect x="0" y="0" width="215" height="44" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="#fb923c" strokeWidth="3" />
          <text x="107" y="29" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fed7aa">
            CANDI WISNU
          </text>
        </g>

        {/* Compact Volcanic Andesite Temple Courtyard Floor (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />
        <rect x="0" y="1680" width="1080" height="24" fill="#64748b" stroke="#0f172a" strokeWidth="4" />

        <TopInfoCard
          category="MAHAKARYA MATARAM KUNO (ABAD KE-9 M)"
          title="CANDI PRAMBANAN • YOGYAKARTA – JATENG"
          accentColor="#f59e0b"
          chips={[
            { label: "PEMRAKARSA", value: "RAKAI PIKATAN", color: "#fde047" },
            { label: "DINASTI", value: "WANGSA SANJAYA", color: "#fb923c" },
            { label: "PUNCAK SIWA", value: "TINGGI 47 METER", color: "#38bdf8" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Multi-Layered Crowd of Mataram Kuno Nobles & Artisans (9 Characters, proportional scale 0.14..0.17) */}
      {[
        { x: 95, scale: 0.14, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 215, scale: 0.16, accessory: "turban" as const, flipX: false, pose: "point_forward" as const },
        { x: 335, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "lunge_action" as const },
        { x: 465, scale: 0.16, accessory: "turban" as const, flipX: false, pose: "hold_weapon" as const },
        { x: 605, scale: 0.16, accessory: "headband" as const, flipX: true, pose: "point_forward" as const },
        { x: 735, scale: 0.15, accessory: "turban" as const, flipX: true, pose: "proud" as const },
        { x: 855, scale: 0.16, accessory: "headband" as const, flipX: true, pose: "lunge_action" as const },
        { x: 970, scale: 0.14, accessory: "headband" as const, flipX: true, pose: "point_forward" as const },
      ].map((p, idx) => (
        <div
          key={`s1-m-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman
            scale={p.scale}
            flipX={p.flipX}
            pose={p.pose}
            accessory={p.accessory}
            face="determined"
            prop={p.pose === "hold_weapon" ? "keris" : "none"}
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (461 - 875f | 414f): INTERLOCKING & PASAK BATU TANPA SEMEN
// X-Ray irisan balok batu andesit saling mengunci + pasak batu presisi!
// ============================================================================
const Scene2InterlockingPasakBatu: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const lockSpring = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: { damping: 12, stiffness: 90 },
  });
  const pinSpring = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const upperBlockY = interpolate(lockSpring, [0, 1], [-175, 0]);
  const pinSlideY = interpolate(pinSpring, [0, 1], [-235, 0]);
  const pulse = 0.65 + Math.sin(frame * 0.2) * 0.35;

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617", overflow: "hidden" }}>
      <SpeedLines intensity={0.12} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <pattern id="prambananGrid" width="38" height="38" patternUnits="userSpaceOnUse">
            <path d="M 38 0 L 0 0 0 38" fill="none" stroke="rgba(56, 189, 248, 0.14)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="#0f172a" />
        <rect x="0" y="0" width="1080" height="1700" fill="url(#prambananGrid)" />

        {/* ZERO CEMENT ENGINEERING PILL AT TOP CENTER */}
        <g transform="translate(340, 445)">
          <rect x="0" y="0" width="400" height="62" rx="16" fill="#450a0a" stroke="#ef4444" strokeWidth="4" />
          <text x="200" y="39" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#fecaca">
            🚫 0% SEMEN PEREKAT!
          </text>
        </g>

        {/* CENTER X-RAY: GIANT ANDESITE INTERLOCKING + STONE DOWEL PIN ("PASAK BATU") */}
        <g transform="translate(540, 1020)">
          {/* LOWER VOLCANIC ANDESITE BLOCK WITH CARVED MORTISE RECESS */}
          <path
            d="M -270 10 L -85 10 L -60 72 L 60 72 L 85 10 L 270 10 L 270 215 L -270 215 Z"
            fill="#334155"
            stroke="#94a3b8"
            strokeWidth="5"
          />
          {/* Deep Vertical Mortise Slot In Center For Pasak Batu */}
          <rect
            x="-22"
            y="72"
            width="44"
            height="112"
            rx="4"
            fill="#020617"
            stroke="#facc15"
            strokeWidth="3"
          />
          <text x="-165" y="135" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#cbd5e1">
            BATU ANDESIT BAWAH
          </text>

          {/* UPPER VOLCANIC ANDESITE BLOCK SLIDING DOWN TO INTERLOCK TIGHTLY */}
          <g transform={`translate(0, ${upperBlockY})`}>
            <path
              d="M -270 -205 L 270 -205 L 270 10 L 85 10 L 60 72 L -60 72 L -85 10 L -270 10 Z"
              fill="#475569"
              stroke="#e2e8f0"
              strokeWidth="5"
            />
            {/* Pasak Batu Channel Aligned Through Upper Block */}
            <rect
              x="-22"
              y="-145"
              width="44"
              height="217"
              fill="#020617"
              stroke="#38bdf8"
              strokeWidth="3"
            />
            <text x="165" y="-95" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef08a">
              TAKIK EKOR BURUNG
            </text>
          </g>

          {/* STONE DOWEL PIN ("PASAK BATU") LOCKING VERTICAL AXIS */}
          <g transform={`translate(0, ${pinSlideY})`}>
            <rect
              x="-16"
              y="-128"
              width="32"
              height="290"
              rx="6"
              fill="#facc15"
              stroke="#0f172a"
              strokeWidth="4"
            />
            <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#0f172a" transform="rotate(-90 0 18)">
              PASAK BATU
            </text>
          </g>
        </g>

        {/* Left Engineering Label: Anti-Slide Interlocking */}
        <g transform="translate(55, 680)">
          <rect x="0" y="0" width="320" height="145" rx="18" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="4" />
          <text x="160" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8">
            🧩 TEKNIK INTERLOCKING
          </text>
          <text x="160" y="86" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#ffffff">
            Sambungan Ekor Burung
          </text>
          <text x="160" y="118" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="800" fill="#bae6fd">
            Tahan Pergeseran Horizontal
          </text>
          <line x1="160" y1="145" x2="365" y2="335" stroke="#38bdf8" strokeWidth="4" strokeDasharray="10 6" opacity={pulse} />
        </g>

        {/* Right Engineering Label: Pasak Batu Stabilization */}
        <g transform="translate(705, 680)">
          <rect x="0" y="0" width="320" height="145" rx="18" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="4" />
          <text x="160" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fde047">
            📌 KUNCI PASAK BATU
          </text>
          <text x="160" y="86" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#ffffff">
            Menyatukan Lapisan Batu
          </text>
          <text x="160" y="118" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="800" fill="#4ade80">
            Lentur Redam Guncangan Gempa
          </text>
          <line x1="160" y1="145" x2="-155" y2="275" stroke="#facc15" strokeWidth="4" strokeDasharray="10 6" opacity={pulse} />
        </g>

        {/* Bottom Summary Banner Above Floor */}
        <g transform="translate(185, 1345)">
          <rect x="0" y="0" width="710" height="72" rx="16" fill="#14532d" stroke="#4ade80" strokeWidth="4" />
          <text x="355" y="45" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#bbf7d0">
            🔒 TERKUNCI MEKANIS PRESISI — STABIL TANPA SEMEN!
          </text>
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="REKAYASA SAMBUNGAN BATU ANDESIT"
          title="INTERLOCKING & PASAK BATU"
          accentColor="#38bdf8"
          chips={[
            { label: "MATERIAL", value: "RIBUAN BATU ANDESIT", color: "#cbd5e1" },
            { label: "PEREKAT", value: "0% SEMEN (KUNCIAN)", color: "#f87171" },
            { label: "PENGUNCI", value: "TAKIK + PASAK BATU", color: "#fde047" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Stonemasons & Engineers Demonstrating Mechanical Lock (9 Characters) */}
      {[
        { x: 95, scale: 0.14, accessory: "headband" as const, flipX: false, pose: "point_forward" as const },
        { x: 215, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 345, scale: 0.16, accessory: "headband" as const, flipX: false, pose: "lunge_action" as const },
        { x: 475, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 605, scale: 0.16, accessory: "headband" as const, flipX: true, pose: "proud" as const },
        { x: 735, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "lunge_action" as const },
        { x: 855, scale: 0.16, accessory: "headband" as const, flipX: true, pose: "point_forward" as const },
        { x: 970, scale: 0.14, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s2-p-${idx}`}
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
// SCENE 3 (875 - 1252f | 377f): STRUKTUR TERAS BERUNDAK PENAHAN BEBAN
// Gaya berat vertikal puluhan ribu ton disalurkan bertahap ke kaki candi yang lebar!
// ============================================================================
const Scene3TerasBerundakBebanVertikal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const loadFlow = (frame * 5) % 120;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="loadSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e3a5f" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#loadSky)" />

        {/* Candi Siwa Structural Cutaway Highlighting Stepped Terraces */}
        <AndesiteCandiTower
          x={540}
          yBase={1620}
          scale={1.12}
          highlightTiers
        />

        {/* Broad Load Distribution Foundation Bed Beneath Stepped Base */}
        <rect
          x="195"
          y="1620"
          width="690"
          height="80"
          fill="#78350f"
          stroke="#fde047"
          strokeWidth="4"
        />
        <text x="540" y="1668" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fde047">
          FONDASI BATU LEBAR MENAHAN GAYA VERTIKAL SECARA MERATA
        </text>

        {/* Animated Fanning Compression Arrows From Narrow Apex Out To Wide Base */}
        {[-1, -0.5, 0, 0.5, 1].map((dir, idx) => {
          const yStart = 840;
          const xStart = 540 + dir * 24;
          const yEnd = 1585;
          const xEnd = 540 + dir * 215;
          return (
            <g key={`force-${idx}`} opacity="0.88">
              <line
                x1={xStart}
                y1={yStart}
                x2={xEnd}
                y2={yEnd}
                stroke="#facc15"
                strokeWidth="5"
                strokeDasharray="18 14"
                strokeDashoffset={-loadFlow}
              />
              <circle cx={xEnd} cy={yEnd} r="8" fill="#4ade80" />
            </g>
          );
        })}

        {/* Three Structural Layer Labels Flanking Candi Siwa */}
        <g transform="translate(55, 695)">
          <rect x="0" y="0" width="280" height="96" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#fde047" strokeWidth="3.5" />
          <text x="140" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
            1. PUNCAK RATNA
          </text>
          <text x="140" y="74" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#e2e8f0">
            Ramping &amp; Beban Ringan
          </text>
        </g>

        <g transform="translate(745, 920)">
          <rect x="0" y="0" width="285" height="96" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#fb923c" strokeWidth="3.5" />
          <text x="142" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fb923c">
            2. TERAS BERUNDAK
          </text>
          <text x="142" y="74" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#e2e8f0">
            Melebar Menyalurkan Beban
          </text>
        </g>

        <g transform="translate(55, 1140)">
          <rect x="0" y="0" width="280" height="106" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
          <text x="140" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#4ade80">
            3. KAKI CANDI LEBAR
          </text>
          <text x="140" y="76" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#bbf7d0">
            Anti-Amblas Puluhan Ribu Ton
          </text>
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="DISTRIBUSI GAYA BERAT PIRAMIDAL"
          title="STRUKTUR TERAS BERUNDAK 47M"
          accentColor="#f59e0b"
          chips={[
            { label: "BEBAN TOTAL", value: "PULUHAN RIBU TON", color: "#fb923c" },
            { label: "GEOMETRI", value: "MELEBAR DI DASAR", color: "#fde047" },
            { label: "PRINSIP FISIKA", value: "DISTRIBUSI GAYA MERATA", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Engineers Measuring Stepped Plinth Force Vectors (8 Characters) */}
      {[
        { x: 110, scale: 0.14, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 245, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 380, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 540, scale: 0.16, accessory: "turban" as const, flipX: false, pose: "proud" as const },
        { x: 695, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 830, scale: 0.15, accessory: "headband" as const, flipX: true, pose: "proud" as const },
        { x: 960, scale: 0.14, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
      ].map((p, idx) => (
        <div
          key={`s3-e-${idx}`}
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
// SCENE 4 (1252 - 1617f | 365f): GEMPA YOGYA 2006 & PEMUGARAN MODERN
// Pemindaian struktur batu presisi + perkuatan fondasi modern pasca gempa!
// ============================================================================
const Scene4Gempa2006DanPemugaranModern: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });

  // First 95 frames: Earthquake tremor simulation; Frame 95..365: Laser 3D scan & foundation reinforcement!
  const isQuaking = frame < 95;
  const quakeX = isQuaking ? Math.sin(frame * 1.4) * 5 : 0;
  const scanBeamY = interpolate(Math.sin(frame * 0.08), [-1, 1], [860, 1480]);
  const reinforceReveal = interpolate(frame, [95, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="restoreSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isQuaking ? "#450a0a" : "#0369a1"} />
            <stop offset="70%" stopColor={isQuaking ? "#7c2d12" : "#bae6fd"} />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1510" fill="url(#restoreSky)" />

        {/* Subsurface Cutaway Zone (Y: 1510..1700) Showing Modern Foundation Reinforcement */}
        <rect x="0" y="1510" width="1080" height="190" fill="#78350f" stroke="#451a03" strokeWidth="5" />

        {/* Seismic Wave Ring During Early Quake Phase */}
        {isQuaking && (
          <g transform="translate(540, 1525)">
            <ellipse cx="0" cy="0" rx={240 + (frame % 30) * 14} ry={34 + (frame % 30) * 2} fill="none" stroke="#ef4444" strokeWidth="5" opacity="0.85" />
          </g>
        )}

        {/* Candi Siwa + Shaken Blocks Moving Cleanly During Phase 1 -> Restored During Phase 2 */}
        <g transform={`translate(${quakeX}, 0)`}>
          <AndesiteCandiTower
            x={540}
            yBase={1510}
            scale={0.86}
            cracked={isQuaking}
          />
        </g>

        {/* Subsurface Modern Concrete & Micro-Pile Foundation Reinforcement Under Temple Base */}
        <g opacity={reinforceReveal}>
          <rect x="330" y="1510" width="420" height="42" rx="6" fill="#0284c7" stroke="#38bdf8" strokeWidth="4" />
          {[365, 450, 540, 630, 715].map((px) => (
            <rect
              key={`pile-${px}`}
              x={px - 10}
              y="1552"
              width="20"
              height="125"
              rx="4"
              fill="#38bdf8"
              stroke="#0f172a"
              strokeWidth="3"
            />
          ))}
          <rect x="345" y="1645" width="390" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3" />
          <text x="540" y="1674" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
            🔩 PERKUATAN FONDASI MODERN TAHAN GEMPA ✓
          </text>
        </g>

        {/* Tall Yellow Conservation Scaffolding & Cyan 3D Laser Scan Sweep */}
        <g opacity={reinforceReveal}>
          {/* Scaffolding Towers */}
          {[310, 365, 715, 770].map((sx) => (
            <line key={`p-sc-${sx}`} x1={sx} y1="785" x2={sx} y2="1510" stroke="#eab308" strokeWidth="7" />
          ))}
          {[940, 1130, 1320].map((sy) => (
            <g key={`p-plt-${sy}`}>
              <rect x="295" y={sy} width="90" height="14" fill="#b45309" stroke="#0f172a" strokeWidth="2.5" />
              <rect x="695" y={sy} width="90" height="14" fill="#b45309" stroke="#0f172a" strokeWidth="2.5" />
            </g>
          ))}

          {/* Glowing Laser 3D Scanner Plane Across Candi Siwa */}
          <line x1="250" y1={scanBeamY} x2="830" y2={scanBeamY} stroke="#22d3ee" strokeWidth="6" />
          <rect x="250" y={scanBeamY - 18} width="580" height="36" fill="#22d3ee" opacity="0.22" />
          <rect x="45" y={scanBeamY - 26} width="245" height="52" rx="12" fill="rgba(15, 23, 42, 0.95)" stroke="#22d3ee" strokeWidth="3" />
          <text x="167" y={scanBeamY + 7} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#67e8f9">
            📡 SCAN BATU 3D ✓
          </text>
        </g>

        {/* Status Pill Above Temple */}
        <g transform="translate(205, 425)">
          <rect
            x="0"
            y="0"
            width="670"
            height="62"
            rx="14"
            fill="rgba(15, 23, 42, 0.95)"
            stroke={isQuaking ? "#ef4444" : "#22d3ee"}
            strokeWidth="4"
          />
          <text
            x="335"
            y="39"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="20"
            fontWeight="900"
            fill={isQuaking ? "#fca5a5" : "#67e8f9"}
          >
            {isQuaking
              ? "🌋 GEMPA BESAR YOGYAKARTA 2006 (BATU TERGESER!)"
              : "🔬 PEMINDAIAN 3D & PERKUATAN FONDASI MODERN"}
          </text>
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="PEMUGARAN PASCA GEMPA YOGYA 2006"
          title="TEKNOLOGI PEMINDAIAN & FONDASI"
          accentColor="#22c55e"
          chips={[
            { label: "INSIDEN", value: "GEMPA YOGYA 2006", color: "#f87171" },
            { label: "PEMETAAN", value: "SCAN STRUKTUR BATU", color: "#38bdf8" },
            { label: "PERKUATAN", value: "FONDASI MODERN KOKOH", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Conservation Team & Structural Laser Crew (8 Characters) */}
      {[
        { x: 95, scale: 0.14, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 225, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 375, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 525, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 665, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 815, scale: 0.15, accessory: "headband" as const, flipX: true, pose: "proud" as const },
        { x: 955, scale: 0.14, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
      ].map((p, idx) => (
        <div
          key={`s4-c-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman
            scale={p.scale}
            flipX={p.flipX}
            pose={p.pose}
            accessory={p.accessory}
            face={isQuaking ? "shocked" : "confident"}
          />
        </div>
      ))}

      {/* Foreground Scanner Console & Blueprint Table (Modesty Panel Covers Waist/Legs Cleanly) */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
        <g transform="translate(320, 1660)">
          <rect x="24" y="26" width="392" height="78" fill="#334155" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="44" y="38" width="352" height="52" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="3" />
          <rect x="18" y="26" width="24" height="108" fill="#0f172a" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="398" y="26" width="24" height="108" fill="#0f172a" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="0" y="0" width="440" height="28" rx="6" fill="#475569" stroke="#0f172a" strokeWidth="5" />
          <rect x="145" y="-42" width="150" height="42" rx="4" fill="#0284c7" stroke="#22d3ee" strokeWidth="3" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1617 - 1936f | 319f): PENUTUP & CTA — WARISAN ABADI NUSANTARA
// ============================================================================
const Scene5PenutupWarisanAbadiPrambanan: React.FC = () => {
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
          <linearGradient id="prambananSunriseSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#9a3412" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#prambananSunriseSky)" />
        <polygon points="730,1700 950,1220 1160,1700" fill="#451a03" opacity="0.52" />
        <circle cx="540" cy="790" r="185" fill="#fef08a" opacity="0.32" />

        {/* Full Restored Prambanan Trimurti Complex */}
        <PrambananTrimurtiComplex yBase={1700} />

        {/* Compact Stone Temple Lawn (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#14532d" stroke="#0f172a" strokeWidth="6" />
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
            🛕 CANDI PRAMBANAN • KEAJAIBAN TEKNIK ABAD KE-9 M
          </text>
          <text x="490" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#ffffff">
            Rakai Pikatan • Siwa 47M • Interlocking &amp; Pasak Batu Tanpa Semen
          </text>
          <text x="490" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#4ade80">
            → Teras Berundak + Pemugaran Scan 3D Pasca Gempa 2006
          </text>
          <text x="490" y="194" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8">
            💬 Candi atau Mahakarya Nusantara Mana Lagi yang Wajib Dibedah Architales?
          </text>
        </g>
      </svg>

      {/* Crowd of Visitors, Historians & Engineers Admiring Prambanan */}
      {[
        { x: 105, scale: 0.15, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 240, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 380, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 525, scale: 0.16, accessory: "turban" as const, flipX: false, pose: "proud" as const },
        { x: 670, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 810, scale: 0.16, accessory: "headband" as const, flipX: true, pose: "proud" as const },
        { x: 945, scale: 0.14, accessory: "none" as const, flipX: true, pose: "proud" as const },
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
// MAIN COMPOSITION: CANDI PRAMBANAN (YOGYAKARTA - JAWA TENGAH) (TIMEFORGE STYLE)
// ============================================================================
export const CandiPrambananExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16" }}>
      <Audio src={staticFile("audio/candi_prambanan_narasi.mp3")} />

      <CoverBadge
        label="MAHAKARYA NUSANTARA"
        title="CANDI 47M TANPA SEMEN!"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark />

      <Series>
        <Series.Sequence durationInFrames={461}>
          <Scene1KemegahanAbad9RakaiPikatan />
        </Series.Sequence>
        <Series.Sequence durationInFrames={414}>
          <Scene2InterlockingPasakBatu />
        </Series.Sequence>
        <Series.Sequence durationInFrames={377}>
          <Scene3TerasBerundakBebanVertikal />
        </Series.Sequence>
        <Series.Sequence durationInFrames={365}>
          <Scene4Gempa2006DanPemugaranModern />
        </Series.Sequence>
        <Series.Sequence durationInFrames={319}>
          <Scene5PenutupWarisanAbadiPrambanan />
        </Series.Sequence>
      </Series>

      <KineticSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
