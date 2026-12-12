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
import kineticSubtitlesData from "../content/stasiun-tanjung-priok/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 2148; // 70.60s @ 30 FPS

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// REUSABLE COMPONENT: DETAILED STASIUN TANJUNG PRIOK ART DECO FACADE
// Symmetrical White Art Deco / Neoklasik Indische Building by Ir. C.W. Koch,
// Grand Central Arched Portal with Stained-Glass Lunette, Twin Colonnaded
// Wings, Doric Pilasters, Monumental Stairs, and Rear Steel Overkapping Roof!
// ============================================================================
const StasiunTanjungPriokBuilding: React.FC<{
  yOffset?: number;
  isConstruction?: boolean;
}> = ({ yOffset = 580, isConstruction = false }) => {
  const wallFill = isConstruction ? "#cbd5e1" : "#f8fafc";
  const trimFill = isConstruction ? "#94a3b8" : "#e2e8f0";
  const accentGold = "#f59e0b";

  return (
    <g transform={`translate(40, ${yOffset})`}>
      {/* Rear Curved Steel Overkapping Roof Rising Behind the Main Facade */}
      <path
        d="M 80 210 Q 500 -30 920 210 Z"
        fill="#334155"
        stroke="#0f172a"
        strokeWidth="5"
      />
      {[160, 260, 360, 460, 540, 640, 740, 840].map((rx) => (
        <line
          key={`roof-rib-${rx}`}
          x1={rx}
          y1="95"
          x2={rx}
          y2="210"
          stroke="#64748b"
          strokeWidth="3.5"
        />
      ))}

      {/* LEFT & RIGHT SYMMETRICAL ART DECO WINGS (Width: 1000px total) */}
      <rect
        x="20"
        y="210"
        width="960"
        height="340"
        fill={wallFill}
        stroke="#0f172a"
        strokeWidth="5.5"
      />

      {/* Horizontal Art Deco Cornice & Roof Parapet */}
      <rect
        x="5"
        y="182"
        width="990"
        height="32"
        rx="4"
        fill={trimFill}
        stroke="#0f172a"
        strokeWidth="5"
      />

      {/* Left Wing Colonnade & Arched Windows (X: 45 to 315) */}
      {[55, 145, 235].map((wx, idx) => (
        <g key={`lwin-${idx}`} transform={`translate(${wx}, 255)`}>
          {/* Vertical Art Deco Fluted Pilasters */}
          <rect x="-14" y="-30" width="12" height="295" fill={trimFill} stroke="#0f172a" strokeWidth="3" />
          {/* Tall Arched Colonial Window */}
          <path
            d="M 5 220 L 5 55 A 32 32 0 0 1 69 55 L 69 220 Z"
            fill="#1e293b"
            stroke="#0f172a"
            strokeWidth="4"
          />
          {/* Window Mullion Grid */}
          <line x1="37" y1="25" x2="37" y2="220" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="5" y1="95" x2="69" y2="95" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="5" y1="155" x2="69" y2="155" stroke="#94a3b8" strokeWidth="2.5" />
        </g>
      ))}

      {/* Right Wing Colonnade & Arched Windows (X: 685 to 955) */}
      {[695, 785, 875].map((wx, idx) => (
        <g key={`rwin-${idx}`} transform={`translate(${wx}, 255)`}>
          <rect x="-14" y="-30" width="12" height="295" fill={trimFill} stroke="#0f172a" strokeWidth="3" />
          <path
            d="M 5 220 L 5 55 A 32 32 0 0 1 69 55 L 69 220 Z"
            fill="#1e293b"
            stroke="#0f172a"
            strokeWidth="4"
          />
          <line x1="37" y1="25" x2="37" y2="220" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="5" y1="95" x2="69" y2="95" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="5" y1="155" x2="69" y2="155" stroke="#94a3b8" strokeWidth="2.5" />
        </g>
      ))}

      {/* ================================================================== */}
      {/* GRAND CENTRAL ARCHED ENTRANCE PAVILION (X: 330 to 670)             */}
      {/* ================================================================== */}
      <g transform="translate(330, 85)">
        {/* Stepped Art Deco Crown Pediment */}
        <polygon
          points="30,95 70,25 270,25 310,95"
          fill={wallFill}
          stroke="#0f172a"
          strokeWidth="5"
        />
        <rect
          x="0"
          y="95"
          width="340"
          height="370"
          fill={wallFill}
          stroke="#0f172a"
          strokeWidth="5.5"
        />

        {/* Twin Corner Art Deco Towers with Vertical Finials */}
        <rect x="-18" y="65" width="42" height="400" fill={trimFill} stroke="#0f172a" strokeWidth="4.5" />
        <rect x="316" y="65" width="42" height="400" fill={trimFill} stroke="#0f172a" strokeWidth="4.5" />
        <rect x="-10" y="38" width="26" height="28" fill={accentGold} stroke="#0f172a" strokeWidth="3.5" />
        <rect x="324" y="38" width="26" height="28" fill={accentGold} stroke="#0f172a" strokeWidth="3.5" />

        {/* Station Nameplate Banner on Central Pediment */}
        <rect x="45" y="48" width="250" height="36" rx="6" fill="#0f172a" stroke={accentGold} strokeWidth="3" />
        <text
          x="170"
          y="72"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans"
          fontSize="16"
          fontWeight="900"
          fill="#fef08a"
        >
          STASIUN TANJUNG PRIOK
        </text>

        {/* Giant Central Arched Portal & Stained-Glass Radial Lunette */}
        <path
          d="M 55 465 L 55 235 A 115 115 0 0 1 285 235 L 285 465 Z"
          fill="#0f172a"
          stroke="#334155"
          strokeWidth="6"
        />
        {/* Semi-Circular Radial Stained Glass Lunette Window */}
        <path
          d="M 68 235 A 102 102 0 0 1 272 235 Z"
          fill="#0284c7"
          stroke="#fef08a"
          strokeWidth="4"
        />
        {/* Radial Sunburst Mullions in Lunette */}
        <line x1="170" y1="235" x2="170" y2="133" stroke="#fef08a" strokeWidth="3" />
        <line x1="170" y1="235" x2="100" y2="162" stroke="#fef08a" strokeWidth="3" />
        <line x1="170" y1="235" x2="240" y2="162" stroke="#fef08a" strokeWidth="3" />
        <path d="M 115 235 A 55 55 0 0 1 225 235" fill="none" stroke="#fef08a" strokeWidth="3" />

        {/* Warm Interior Chandelier Glow Inside Main Hall */}
        <rect x="75" y="255" width="190" height="210" fill="#1e293b" />
        <circle cx="170" cy="300" r="24" fill="#fde047" opacity="0.85" />
        <line x1="135" y1="255" x2="135" y2="465" stroke="#475569" strokeWidth="4" />
        <line x1="205" y1="255" x2="205" y2="465" stroke="#475569" strokeWidth="4" />
      </g>

      {/* ================================================================== */}
      {/* MONUMENTAL WIDE ENTRANCE STAIRS & PODIUM BASE                      */}
      {/* ================================================================== */}
      <g transform="translate(0, 550)">
        <rect x="0" y="0" width="1000" height="26" fill="#cbd5e1" stroke="#0f172a" strokeWidth="4.5" />
        <rect x="-15" y="26" width="1030" height="26" fill="#94a3b8" stroke="#0f172a" strokeWidth="4.5" />
        <rect x="-30" y="52" width="1060" height="28" fill="#64748b" stroke="#0f172a" strokeWidth="4.5" />
      </g>
    </g>
  );
};

// ============================================================================
// SCENE 1 (0 - 565f | 565f): HOOK — KEMEGAHAN STASIUN TERBESAR DI ASIA TENGGARA
// ============================================================================
const Scene1HookKemegahan1925: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  // Vintage 1925 automobile driving forward (left-to-right) in front of the station plaza
  const carX = interpolate(frame, [0, 565], [-180, 1140]);
  const wheelRot = frame * 10;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0c4a6e", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="priokCoastalSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="55%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        </defs>

        {/* Coastal North Jakarta Sky */}
        <rect x="0" y="0" width="1080" height="1260" fill="url(#priokCoastalSky)" />

        {/* Distant Tanjung Priok Harbour Cranes & Steamships on Horizon */}
        <g transform="translate(50, 980)" opacity="0.45" fill="#1e293b">
          <polygon points="0,120 35,0 55,0 20,120" />
          <line x1="45" y1="10" x2="140" y2="-35" stroke="#1e293b" strokeWidth="6" />
          <polygon points="880,120 915,0 935,0 900,120" />
          <line x1="925" y1="10" x2="830" y2="-35" stroke="#1e293b" strokeWidth="6" />
        </g>

        {/* STASIUN TANJUNG PRIOK GRAND ART DECO FACADE (Y=580..1210) */}
        <StasiunTanjungPriokBuilding yOffset={580} />

        {/* Underground Mystery Teaser Strip Below Station Plaza (Y=1210..1680) */}
        <rect x="0" y="1210" width="1080" height="490" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        {/* Cobblestone Station Forecourt Plaza */}
        {[1280, 1360, 1440, 1520, 1600].map((py) => (
          <line key={py} x1="0" y1={py} x2="1080" y2={py} stroke="#475569" strokeWidth="3" strokeDasharray="36 24" />
        ))}

        {/* Subsurface X-Ray Peek of the Secret Underground Bunker */}
        <g transform="translate(290, 1310)">
          <rect
            x="0"
            y="0"
            width="500"
            height="145"
            rx="16"
            fill="#0f172a"
            stroke="#facc15"
            strokeWidth="4"
            strokeDasharray="12 6"
          />
          <text x="250" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#facc15">
            🔍 DI BAWAH LANTAI STASIUN:
          </text>
          <text x="250" y="90" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#38bdf8">
            BUNKER RAHASIA &amp; 4.000 TIANG PANCANG!
          </text>
          <text x="250" y="122" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#cbd5e1">
            Luas Kompleks: 46.930 m² • 8 Jalur Rel
          </text>
        </g>

        {/* Compact Bottom Roadway (Y: 1680 to 1920) */}
        <rect x="0" y="1680" width="1080" height="240" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1800" x2="1080" y2="1800" stroke="#facc15" strokeWidth="5" strokeDasharray="42 30" />

        {/* Vintage 1925 Automobile Moving Forward (Left-to-Right, Headlights on Right) */}
        <g transform={`translate(${carX}, 1625)`}>
          <path
            d="M 15 55 L 40 15 L 145 15 L 165 55 L 210 55 L 210 92 L 10 92 L 10 55 Z"
            fill="#78350f"
            stroke="#0f172a"
            strokeWidth="4.5"
          />
          <rect x="52" y="24" width="40" height="28" rx="4" fill="#bae6fd" stroke="#0f172a" strokeWidth="3" />
          <rect x="102" y="24" width="40" height="28" rx="4" fill="#bae6fd" stroke="#0f172a" strokeWidth="3" />
          {/* Front Headlight on Right */}
          <circle cx="212" cy="68" r="9" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
          <polygon points="220,68 285,48 285,88" fill="#fef08a" opacity="0.3" />
          {/* Rotating Spoked Wheels */}
          <g transform={`translate(52, 92) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="24" fill="#1e293b" stroke="#facc15" strokeWidth="4" />
            <line x1="-18" y1="0" x2="18" y2="0" stroke="#facc15" strokeWidth="3" />
            <line x1="0" y1="-18" x2="0" y2="18" stroke="#facc15" strokeWidth="3" />
          </g>
          <g transform={`translate(168, 92) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="24" fill="#1e293b" stroke="#facc15" strokeWidth="4" />
            <line x1="-18" y1="0" x2="18" y2="0" stroke="#facc15" strokeWidth="3" />
            <line x1="0" y1="-18" x2="0" y2="18" stroke="#facc15" strokeWidth="3" />
          </g>
        </g>

        {/* Top Info Container Rendered in Foreground Layer (Y=168..395) */}
        <g transform={`translate(65, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="950"
            height="215"
            rx="24"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#facc15"
            strokeWidth="5"
          />
          <text x="475" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="23" fontWeight="900" fill="#facc15">
            🏛️ STASIUN TANJUNG PRIOK (DIBANGUN 1914 • DIRESMIKAN 1925)
          </text>
          <text x="475" y="104" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#ffffff">
            Stasiun Kereta Api Termegah di Asia Tenggara pada Masanya
          </text>
          <text x="475" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="800" fill="#38bdf8">
            Gaya Art Deco Karya Ir. C.W. Koch (Staatsspoorwegen / SS)
          </text>
          <text x="475" y="186" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="700" fill="#4ade80">
            Menghubungkan Pelabuhan Utama Hindia Belanda dengan Pusat Batavia
          </text>
        </g>
      </svg>

      {/* Proportional Crowd of Engineers, Officials & Passengers on Forecourt Plaza */}
      {[
        { x: 105, y: 1685, scale: 0.16, accessory: "colonial_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 225, y: 1695, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
        { x: 365, y: 1685, scale: 0.17, accessory: "headband" as const, flipX: true, pose: "point_forward" as const },
        { x: 715, y: 1685, scale: 0.17, accessory: "colonial_hat" as const, flipX: false, pose: "proud" as const },
        { x: 845, y: 1695, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 965, y: 1690, scale: 0.15, accessory: "none" as const, flipX: false, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s1-p-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: p.y - 1460 * p.scale,
          }}
        >
          <Stickman
            scale={p.scale}
            flipX={p.flipX}
            pose={p.pose}
            accessory={p.accessory}
            face="confident"
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (565 - 1010f | 445f): FONDASI 4.000 TIANG PANCANG KAYU DI RAWA PESISIR
// ============================================================================
const Scene2FondasiEmpatRibuTiangPancang: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  // Steam Pile-Driver Hammer pounding rhythmically
  const hammerY = Math.abs(Math.sin(frame * 0.22)) * 55;
  const steamScale = 0.7 + Math.sin(frame * 0.18) * 0.25;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* 1914 Coastal Construction Sky */}
        <rect x="0" y="0" width="1080" height="1060" fill="#1e293b" />

        {/* Station Superstructure Under Construction (Y=450..1060) */}
        <StasiunTanjungPriokBuilding yOffset={450} isConstruction={true} />

        {/* 1914 Steam Pile-Driver Rig (Mesin Pancang Uap) on Left */}
        <g transform="translate(85, 560)">
          <polygon points="0,500 45,0 85,0 130,500" fill="none" stroke="#f59e0b" strokeWidth="10" />
          {/* Steam Boiler Cylinder */}
          <rect x="-25" y="370" width="85" height="125" rx="12" fill="#334155" stroke="#0f172a" strokeWidth="5" />
          <circle cx="18" cy="340" r={28 * steamScale} fill="#e2e8f0" opacity="0.65" />
          {/* Falling Pile Hammer */}
          <rect
            x="35"
            y={120 + hammerY}
            width="60"
            height="58"
            rx="6"
            fill="#ef4444"
            stroke="#fef08a"
            strokeWidth="4"
          />
        </g>

        {/* ================================================================== */}
        {/* X-RAY SUBSURFACE CUTAWAY: COASTAL SWAMP & 4.000 TIMBER PILES       */}
        {/* ================================================================== */}
        <rect x="0" y="1060" width="1080" height="640" fill="#292524" stroke="#facc15" strokeWidth="5" />
        {/* Waterlogged Coastal Swamp Mud Layers */}
        <rect x="0" y="1065" width="1080" height="220" fill="#1c1917" opacity="0.85" />
        <rect x="0" y="1285" width="1080" height="220" fill="#44403c" opacity="0.85" />

        {/* Dense Forest of 4,000 Vertical Timber & Concrete Friction Piles */}
        {Array.from({ length: 18 }).map((_, i) => {
          const px = 70 + i * 55;
          return (
            <g key={`pile-${i}`} transform={`translate(${px}, 1070)`}>
              <rect
                x="0"
                y="0"
                width="24"
                height="410"
                fill={i % 2 === 0 ? "#b45309" : "#94a3b8"}
                stroke="#0f172a"
                strokeWidth="3"
              />
              <polygon
                points="0,410 12,445 24,410"
                fill={i % 2 === 0 ? "#92400e" : "#64748b"}
                stroke="#0f172a"
                strokeWidth="3"
              />
            </g>
          );
        })}

        {/* Subsurface Technical Callout Banner */}
        <g transform="translate(150, 1210)">
          <rect x="0" y="0" width="780" height="125" rx="18" fill="rgba(15, 23, 42, 0.94)" stroke="#f59e0b" strokeWidth="4.5" />
          <text x="390" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fef08a">
            🪵 ±4.000 TIANG PANCANG KAYU &amp; BETON DI DALAM LUMPUR RAWA
          </text>
          <text x="390" y="90" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="800" fill="#38bdf8">
            Ditanam dengan Mesin Uap &amp; 1.700 Tenaga Kerja agar Stasiun Tidak Ambles!
          </text>
        </g>

        {/* Compact Foreground Engineering Deck (Y: 1700 to 1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        {/* Top Info Container Rendered in Foreground Layer (Y=168..375) */}
        <g transform={`translate(65, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="950"
            height="195"
            rx="24"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#38bdf8"
            strokeWidth="5"
          />
          <text x="475" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="23" fontWeight="900" fill="#38bdf8">
            ⚙️ REKAYasa FONDASI RAWA PESISIR (ARSITEK IR. C.W. KOCH)
          </text>
          <text x="475" y="104" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#ffffff">
            Tanah pesisir Tanjung Priok yang lunak dan berair diperkuat dengan
          </text>
          <text x="475" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#fde047">
            ribuan tiang pancang rapat sebelum lantai beton stasiun dicor di atasnya.
          </text>
        </g>
      </svg>

      {/* Ir. C.W. Koch & Construction Crew Standing Behind the Blueprint Table */}
      {[
        { x: 135, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 255, scale: 0.16, accessory: "headband" as const, flipX: true, pose: "proud" as const },
        { x: 405, scale: 0.18, accessory: "colonial_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 585, scale: 0.18, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 725, scale: 0.16, accessory: "headband" as const, flipX: false, pose: "point_forward" as const },
        { x: 885, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s2-p-${idx}`}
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
          />
        </div>
      ))}

      {/* Foreground Blueprint Table Rendered AFTER Stickman with Front Modesty Panel */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform="translate(310, 1625)">
          <rect x="24" y="26" width="412" height="90" fill="#92400e" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="44" y="42" width="372" height="58" rx="4" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="18" y="26" width="24" height="145" fill="#78350f" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="418" y="26" width="24" height="145" fill="#78350f" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="0" y="0" width="460" height="28" rx="6" fill="#b45309" stroke="#0f172a" strokeWidth="5" />
          <rect x="75" y="-15" width="310" height="15" rx="4" fill="#38bdf8" stroke="#0f172a" strokeWidth="3" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (1010 - 1390f | 380f): ATAP BAJA LENGKUNG OVERKAPPING & KRL PERTAMA 1925
// ============================================================================
const Scene3OverkappingDanKrlPertama1925: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  // 1925 Electric Train (ESS 3200) moving forward (right-to-left) under the Overkapping
  const trainX = interpolate(frame, [0, 380], [540, 80], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16", overflow: "hidden" }}>
      <SpeedLines intensity={0.12} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Interior Perspective of the Giant Curved Steel Truss Overkapping */}
        <rect x="0" y="0" width="1080" height="1700" fill="#0f172a" />

        {/* Skylight Daylight Streaming Through Overkapping Glass Roof */}
        <path
          d="M 40 960 Q 540 310 1040 960 Z"
          fill="#1e3a8a"
          opacity="0.55"
        />

        {/* Concentric Arched Steel Trusses of the Overkapping (Bentang Tanpa Tiang Tengah) */}
        {[0, 1, 2, 3].map((archIdx) => {
          const inset = archIdx * 65;
          return (
            <g key={`arch-${archIdx}`}>
              <path
                d={`M ${40 + inset} ${1020 + archIdx * 20} Q 540 ${320 + archIdx * 75} ${1040 - inset} ${1020 + archIdx * 20}`}
                fill="none"
                stroke="#94a3b8"
                strokeWidth={18 - archIdx * 3}
              />
              <path
                d={`M ${55 + inset} ${1020 + archIdx * 20} Q 540 ${355 + archIdx * 75} ${1025 - inset} ${1020 + archIdx * 20}`}
                fill="none"
                stroke="#facc15"
                strokeWidth="3"
                strokeDasharray="16 10"
              />
            </g>
          );
        })}

        {/* Side Steel Columns Supporting the Overkapping */}
        <rect x="30" y="960" width="44" height="580" fill="#475569" stroke="#0f172a" strokeWidth="5" />
        <rect x="1006" y="960" width="44" height="580" fill="#475569" stroke="#0f172a" strokeWidth="5" />

        {/* Overhead Electric Catenary Wires (Listrik Aliran Atas 1925) */}
        <line x1="80" y1="1060" x2="1000" y2="1060" stroke="#fde047" strokeWidth="4" />
        <line x1="80" y1="1085" x2="1000" y2="1085" stroke="#38bdf8" strokeWidth="3" strokeDasharray="12 8" />

        {/* 8-Track Island Platforms & Rails */}
        <rect x="0" y="1420" width="1080" height="280" fill="#334155" stroke="#0f172a" strokeWidth="5" />
        {[1480, 1540, 1600, 1660].map((ry, idx) => (
          <g key={`rail-${idx}`}>
            <line x1="0" y1={ry} x2="1080" y2={ry} stroke="#94a3b8" strokeWidth="6" />
            <line x1="0" y1={ry + 16} x2="1080" y2={ry + 16} stroke="#64748b" strokeWidth="4" strokeDasharray="24 18" />
          </g>
        ))}

        {/* HISTORIC 1925 ELECTRIC TRAIN (ESS 3200 / KRL PERTAMA HINDIA BELANDA) MOVING FORWARD LEFTWARDS */}
        <g transform={`translate(${trainX}, 1150)`}>
          {/* Pantograph Touching Overhead Electric Wire */}
          <polygon
            points="160,0 130,-42 160,-84 190,-42"
            fill="none"
            stroke="#facc15"
            strokeWidth="5"
          />
          {/* Electric Spark at Catenary Contact */}
          <circle cx="160" cy="-84" r="10" fill="#fef08a" />

          {/* Main Carriage Body */}
          <rect
            x="0"
            y="0"
            width="440"
            height="215"
            rx="18"
            fill="#15803d"
            stroke="#0f172a"
            strokeWidth="6"
          />
          <rect x="0" y="115" width="440" height="28" fill="#facc15" />
          {/* Front Windshield & Windows */}
          <rect x="18" y="32" width="52" height="65" rx="6" fill="#bae6fd" stroke="#0f172a" strokeWidth="4" />
          {[95, 165, 235, 305, 365].map((wx) => (
            <rect key={wx} x={wx} y="32" width="52" height="65" rx="6" fill="#fef9c3" stroke="#0f172a" strokeWidth="4" />
          ))}
          {/* Front Headlight on Left (Forward Direction) */}
          <circle cx="8" cy="165" r="14" fill="#fef08a" stroke="#0f172a" strokeWidth="4" />
          <polygon points="0,165 -110,125 -110,205" fill="#fef08a" opacity="0.32" />
          {/* Steel Bogie Wheels */}
          {[65, 145, 295, 375].map((whx) => (
            <circle key={whx} cx={whx} cy="225" r="24" fill="#1e293b" stroke="#cbd5e1" strokeWidth="5" />
          ))}
          <text x="235" y="182" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#ffffff">
            KERETA LISTRIK PERTAMA • 6 APRIL 1925
          </text>
        </g>

        {/* Compact Foreground Platform Floor (Y: 1700 to 1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#475569" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1712" x2="1080" y2="1712" stroke="#facc15" strokeWidth="8" />

        {/* Top Info Container Rendered in Foreground Layer (Y=168..375) */}
        <g transform={`translate(65, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="950"
            height="195"
            rx="24"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#facc15"
            strokeWidth="5"
          />
          <text x="475" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="23" fontWeight="900" fill="#facc15">
            🏗️ STRUKTUR BAJA LENGKUNG &quot;OVERKAPPING&quot; (8 JALUR REL)
          </text>
          <text x="475" y="104" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#ffffff">
            Atap lengkung rangka baja bentang lebar tanpa tiang penyangga tengah,
          </text>
          <text x="475" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#4ade80">
            saksi sejarah beroperasinya KRL pertama di Indonesia tahun 1925! ⚡
          </text>
        </g>
      </svg>

      {/* Stationmaster, Engineers & Passengers on Foreground Platform */}
      {[120, 270, 440, 640, 810, 950].map((px, idx) => (
        <div
          key={`s3-p-${idx}`}
          style={{
            position: "absolute",
            left: px - 500 * 0.16,
            top: 1745 - 1460 * 0.16,
          }}
        >
          <Stickman
            scale={0.16}
            flipX={px < 540}
            pose={idx % 2 === 0 ? "point_forward" : "proud"}
            accessory={idx % 2 === 0 ? "colonial_hat" : "hard_hat"}
            face="confident"
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1390 - 1710f | 320f): BUNKER RAHASIA BAWAH TANAH & LORONG LOGISTIK
// ============================================================================
const Scene4BunkerRahasiaBawahTanah: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  const lightFlicker = 0.7 + Math.sin(frame * 0.2) * 0.2;

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Upper Level: Stasiun Tanjung Priok Main Hall Above Ground (Y=400..1020) */}
        <rect x="0" y="0" width="1080" height="1020" fill="#1e293b" />
        <StasiunTanjungPriokBuilding yOffset={400} />

        {/* Ground Level Divider Slab */}
        <rect x="0" y="1020" width="1080" height="36" fill="#facc15" stroke="#0f172a" strokeWidth="5" />
        <text x="540" y="1045" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#0f172a">
          ⬇️ POTONGAN BAWAH TANAH: BUNKER BETON BERTULANG STASIUN TANJUNG PRIOK ⬇️
        </text>

        {/* ================================================================== */}
        {/* LOWER LEVEL (Y=1056..1700): SECRET REINFORCED CONCRETE BUNKER      */}
        {/* ================================================================== */}
        <rect x="0" y="1056" width="1080" height="644" fill="#1c1917" />
        {/* Thick Reinforced Concrete Bunker Chamber */}
        <rect
          x="70"
          y="1100"
          width="940"
          height="560"
          rx="18"
          fill="#0f172a"
          stroke="#64748b"
          strokeWidth="18"
        />

        {/* Concrete Pillars & Arched Bunker Ceiling */}
        {[280, 540, 800].map((bx) => (
          <g key={`bcol-${bx}`}>
            <rect x={bx - 22} y="1110" width="44" height="540" fill="#334155" stroke="#020617" strokeWidth="4" />
            <circle cx={bx} cy="1165" r="18" fill="#fef08a" opacity={lightFlicker} />
            <polygon
              points={`${bx},1165 ${bx - 110},1640 ${bx + 110},1640`}
              fill="#fef08a"
              opacity={lightFlicker * 0.14}
            />
          </g>
        ))}

        {/* Heavy Arched Steel Vault / Bunker Blast Door on Left */}
        <g transform="translate(115, 1310)">
          <path
            d="M 0 330 L 0 85 A 65 65 0 0 1 130 85 L 130 330 Z"
            fill="#475569"
            stroke="#020617"
            strokeWidth="6"
          />
          <circle cx="65" cy="195" r="28" fill="#ef4444" stroke="#fef08a" strokeWidth="4" />
          <line x1="45" y1="195" x2="85" y2="195" stroke="#fef08a" strokeWidth="4" />
          <line x1="65" y1="175" x2="65" y2="215" stroke="#fef08a" strokeWidth="4" />
        </g>

        {/* Emergency Logistics Crates & Supplies Inside Bunker */}
        <g transform="translate(615, 1460)">
          <rect x="0" y="80" width="110" height="95" rx="6" fill="#b45309" stroke="#020617" strokeWidth="4" />
          <rect x="120" y="80" width="110" height="95" rx="6" fill="#92400e" stroke="#020617" strokeWidth="4" />
          <rect x="55" y="-10" width="110" height="90" rx="6" fill="#d97706" stroke="#020617" strokeWidth="4" />
          <text x="110" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
            LOGISTIK
          </text>
        </g>

        {/* Bunker Callout Badge */}
        <g transform="translate(310, 1200)">
          <rect x="0" y="0" width="460" height="105" rx="16" fill="#450a0a" stroke="#ef4444" strokeWidth="4" />
          <text x="230" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fca5a5">
            🛡️ BUNKER PERLINDUNGAN &amp; LOGISTIK
          </text>
          <text x="230" y="78" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#fef08a">
            Dinding Beton Tebal di Bawah Sayap Stasiun
          </text>
        </g>

        {/* Compact Foreground Floor (Y: 1700 to 1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        {/* Top Info Container Rendered in Foreground Layer (Y=168..375) */}
        <g transform={`translate(65, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="950"
            height="195"
            rx="24"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#ef4444"
            strokeWidth="5"
          />
          <text x="475" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#fca5a5">
            🔦 MISTERI BUNKER RAHASIA DI BAWAH STASIUN TANJUNG PRIOK
          </text>
          <text x="475" y="104" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#ffffff">
            Tepat di bawah lantai utamanya tersembunyi ruang bunker beton bertulang
          </text>
          <text x="475" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#fde047">
            untuk penyimpanan logistik darurat &amp; perlindungan di dekat pelabuhan.
          </text>
        </g>
      </svg>

      {/* Heritage Researchers & Engineers Inspecting the Bunker */}
      {[160, 340, 520, 740, 900].map((px, idx) => (
        <div
          key={`s4-p-${idx}`}
          style={{
            position: "absolute",
            left: px - 500 * 0.16,
            top: 1745 - 1460 * 0.16,
          }}
        >
          <Stickman
            scale={0.16}
            flipX={px < 540}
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
// SCENE 5 (1710 - 2148f | 438f): PEMUGARAN CAGAR BUDAYA PT KAI, KRL MODERN & CTA
// ============================================================================
const Scene5PemugaranCagarBudayaDanCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  // Modern KRL Commuter Line moving forward (left-to-right) along the restored station
  const krlX = interpolate(frame, [0, 438], [60, 560], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="priokGoldenSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        {/* Majestic Golden-Hour Sky Over Restored Stasiun Tanjung Priok */}
        <rect x="0" y="0" width="1080" height="1260" fill="url(#priokGoldenSky)" />

        {/* RESTORED GLEAMING WHITE ART DECO STASIUN TANJUNG PRIOK (Y=580..1210) */}
        <StasiunTanjungPriokBuilding yOffset={580} isConstruction={false} />

        {/* Modern KRL Commuter Line Track & Train Moving Forward Rightwards (Y=1260..1460) */}
        <rect x="0" y="1220" width="1080" height="480" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1465" x2="1080" y2="1465" stroke="#94a3b8" strokeWidth="6" />

        <g transform={`translate(${krlX}, 1265)`}>
          <rect
            x="0"
            y="0"
            width="440"
            height="175"
            rx="20"
            fill="#f8fafc"
            stroke="#0f172a"
            strokeWidth="5.5"
          />
          {/* Iconic Red & Yellow KRL Commuter Line Livery Stripes */}
          <rect x="0" y="95" width="440" height="26" fill="#dc2626" />
          <rect x="0" y="121" width="440" height="14" fill="#facc15" />
          {[30, 105, 180, 255, 330].map((wx) => (
            <rect key={wx} x={wx} y="28" width="56" height="52" rx="8" fill="#0ea5e9" stroke="#0f172a" strokeWidth="3.5" />
          ))}
          {/* Front Windshield & Headlight on Right (Forward Direction) */}
          <rect x="395" y="28" width="35" height="52" rx="6" fill="#38bdf8" stroke="#0f172a" strokeWidth="3.5" />
          <circle cx="434" cy="148" r="10" fill="#fef08a" />
          <polygon points="440,148 530,120 530,175" fill="#fef08a" opacity="0.35" />
          {[65, 145, 295, 375].map((whx) => (
            <circle key={whx} cx={whx} cy="185" r="20" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
          ))}
          <text x="215" y="114" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#ffffff">
            KRL COMMUTER LINE • TANJUNG PRIOK
          </text>
        </g>

        {/* Heritage Restoration Timeline Badges */}
        <g transform="translate(65, 1515)">
          <rect x="0" y="0" width="950" height="140" rx="20" fill="rgba(15, 23, 42, 0.95)" stroke="#4ade80" strokeWidth="4" />
          <text x="475" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#4ade80">
            ✨ PEMUGARAN CAGAR BUDAYA OLEH PT KAI (2008–2009 &amp; REVITALISASI KRL)
          </text>
          <text x="475" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#ffffff">
            Mengembalikan Keaslian Fasad Art Deco Putih, Aula Overkapping &amp; Layanan Komuter
          </text>
          <text x="475" y="120" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
            💬 Stasiun atau Bangunan Bersejarah Mana Lagi yang Wajib Dibedah Architales?
          </text>
        </g>

        {/* Compact Foreground Plaza (Y: 1700 to 1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        {/* Top Info Container Rendered in Foreground Layer (Y=168..385) */}
        <g transform={`translate(65, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="950"
            height="205"
            rx="24"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#facc15"
            strokeWidth="5"
          />
          <text x="475" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="23" fontWeight="900" fill="#fef08a">
            🏆 BANGKIT KEMBALI SEBAGAI CAGAR BUDAYA KEBANGGAAN JAKARTA
          </text>
          <text x="475" y="104" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="800" fill="#ffffff">
            Dari 4.000 Tiang Pancang Rawa (1914) → KRL Pertama (1925) →
          </text>
          <text x="475" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#38bdf8">
            Dipugar PT KAI &amp; Kembali Melayani Ribuan Penumpang Masa Kini!
          </text>
        </g>
      </svg>

      {/* Crowd of Commuters, Heritage Architects & KAI Engineers on Plaza */}
      {[105, 235, 375, 535, 685, 835, 955].map((px, idx) => (
        <div
          key={`s5-p-${idx}`}
          style={{
            position: "absolute",
            left: px - 500 * 0.16,
            top: 1745 - 1460 * 0.16,
          }}
        >
          <Stickman
            scale={0.16}
            flipX={px < 540}
            pose={idx % 2 === 0 ? "proud" : "point_forward"}
            accessory={idx % 3 === 0 ? "hard_hat" : idx % 3 === 1 ? "headband" : "none"}
            face="confident"
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: STASIUN TANJUNG PRIOK EXPLAINER (TIMEFORGE STYLE)
// ============================================================================
export const StasiunTanjungPriokExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#020617" }}>
      <Audio src={staticFile("audio/stasiun_tanjung_priok_narasi.mp3")} />

      <CoverBadge
        label="SEJARAH & REKAYASA STASIUN"
        title="STASIUN TANJUNG PRIOK JAKARTA"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark />

      <Series>
        <Series.Sequence durationInFrames={565}>
          <Scene1HookKemegahan1925 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={445}>
          <Scene2FondasiEmpatRibuTiangPancang />
        </Series.Sequence>
        <Series.Sequence durationInFrames={380}>
          <Scene3OverkappingDanKrlPertama1925 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={320}>
          <Scene4BunkerRahasiaBawahTanah />
        </Series.Sequence>
        <Series.Sequence durationInFrames={438}>
          <Scene5PemugaranCagarBudayaDanCTA />
        </Series.Sequence>
      </Series>

      <KineticSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
