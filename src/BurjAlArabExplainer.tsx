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
import subtitleData from "../content/burj-al-arab/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 720; // 0..720: Menjulang 321m di lepas pantai Jumeirah... tidak menutupi kehangatan pantai.
const SCENE_2_START = 720;
const SCENE_2_DUR = 724; // 720..1444: Tantangan pertama pulau reklamasi rendah... blok beton berongga Stabit...
const SCENE_3_START = 1444;
const SCENE_3_DUR = 713; // 1444..2157: Di dasar laut... 250 tiang beton 43 meter... gaya gesek kulit (skin friction)...
const SCENE_4_START = 2157;
const SCENE_4_DUR = 657; // 2157..2814: Untuk menghadapi badai gurun Shamal... eksoskeleton bow trusses... atrium 182 meter...
const SCENE_5_START = 2814;
const SCENE_5_DUR = 729; // 2814..3543: Ikon layar kapal dhow... layar ganda Teflon PTFE... helipad 210m & Al Muntaha...
const SCENE_6_START = 3543;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 3543..4212: Proteksi katodik korosi laut... warisan ikon abadi Dubai.

// ----------------------------------------------------------------------------
// PROPORTIONAL ENGINEER FIGURE (Stickman scale 0.135..0.15)
// ----------------------------------------------------------------------------
const EngineerFigure: React.FC<{
  x: number;
  footY?: number;
  scale?: number;
  accessory?: "hard_hat" | "headband" | "none";
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  flipX?: boolean;
}> = ({
  x,
  footY = 1675,
  scale = 0.142,
  accessory = "hard_hat",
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
        zIndex: 6,
      }}
    >
      <Stickman
        scale={scale}
        accessory={accessory}
        pose={pose}
        face={face}
        prop="none"
        flipX={flipX}
      />
    </div>
  );
};

// ----------------------------------------------------------------------------
// DUBAI COASTAL BACKDROP & PERSIAN GULF (Water Y >= 1710)
// ----------------------------------------------------------------------------
interface CoastalBackdropProps {
  timeOfDay?: "day" | "sunset" | "night" | "sandstorm";
  seaLevelY?: number;
}

const CoastalBackdrop: React.FC<CoastalBackdropProps> = ({
  timeOfDay = "day",
  seaLevelY = 1710,
}) => {
  const frame = useCurrentFrame();
  const waveShift = (frame * 1.6) % 90;

  const skyGrads = {
    day: { top: "#0284c7", mid: "#38bdf8", bot: "#bae6fd" },
    sunset: { top: "#0f172a", mid: "#c2410c", bot: "#facc15" },
    night: { top: "#030712", mid: "#0f172a", bot: "#1e1b4b" },
    sandstorm: { top: "#78350f", mid: "#b45309", bot: "#fde68a" },
  };

  const sky = skyGrads[timeOfDay];

  return (
    <g id="coastalBackdrop">
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky.top} />
          <stop offset="60%" stopColor={sky.mid} />
          <stop offset="100%" stopColor={sky.bot} />
        </linearGradient>

        <linearGradient id="gulfWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="40%" stopColor="#0369a1" />
          <stop offset="100%" stopColor="#075985" />
        </linearGradient>

        {/* Shimmering Sail Facade Gradient */}
        <linearGradient id="ptfeSailGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#f8fafc" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.88" />
        </linearGradient>

        {/* Steel Bow Truss White Metallic Gradient */}
        <linearGradient id="bowTrussGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>

        {/* Sun Heat Waves */}
        <radialGradient id="desertSunAura" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 1. Sky Canvas */}
      <rect x="0" y="0" width="1080" height={seaLevelY} fill="url(#skyGrad)" />

      {/* Blueprint Grid Overlay */}
      {Array.from({ length: 11 }).map((_, idx) => (
        <line
          key={`tf-bg-v-${idx}`}
          x1={idx * 108}
          y1="0"
          x2={idx * 108}
          y2={seaLevelY}
          stroke="rgba(255, 255, 255, 0.04)"
          strokeWidth="1.2"
        />
      ))}
      {Array.from({ length: 15 }).map((_, idx) => (
        <line
          key={`tf-bg-h-${idx}`}
          x1="0"
          y1={idx * 115}
          x2="1080"
          y2={idx * 115}
          stroke="rgba(255, 255, 255, 0.04)"
          strokeWidth="1.2"
        />
      ))}

      {/* Distant Dubai Coastline & Palm Beach Silhouette */}
      <g opacity="0.35">
        <path
          d={`M 820 ${seaLevelY} L 850 ${seaLevelY - 45} L 960 ${seaLevelY - 40} L 1080 ${seaLevelY - 20} L 1080 ${seaLevelY} Z`}
          fill="#d97706"
        />
        {/* Palm tree silhouettes on coast */}
        <line x1="890" y1={seaLevelY - 42} x2="890" y2={seaLevelY - 110} stroke="#78350f" strokeWidth="4" />
        <ellipse cx="890" cy={seaLevelY - 115} rx="30" ry="12" fill="#15803d" />
        <line x1="970" y1={seaLevelY - 40} x2="970" y2={seaLevelY - 120} stroke="#78350f" strokeWidth="4.5" />
        <ellipse cx="970" cy={seaLevelY - 125} rx="36" ry="14" fill="#166534" />
      </g>

      {/* 2. Arabian Gulf Turquoise Sea (Y >= seaLevelY) */}
      <rect x="0" y={seaLevelY} width="1080" height={1920 - seaLevelY} fill="url(#gulfWater)" />

      {/* Animated Wave Surface Lines */}
      {Array.from({ length: 8 }).map((_, i) => {
        const wy = seaLevelY + 18 + i * 26;
        return (
          <path
            key={`wave-${i}`}
            d={`M -100 ${wy} Q ${180 + waveShift} ${wy - 7} ${460 + waveShift} ${wy} T ${1020 + waveShift} ${wy} T 1200 ${wy}`}
            fill="none"
            stroke="rgba(255, 255, 255, 0.22)"
            strokeWidth="2.5"
          />
        );
      })}
    </g>
  );
};

// ----------------------------------------------------------------------------
// FULL-SCALE ARCHITECTURAL MODEL: BURJ AL ARAB (321m Sail Tower & Island)
// Base Island: X = 250..810, Y = 1675..1710
// Tower Spire: Top needle @ Y = 455, Height = 1220px on canvas
// ----------------------------------------------------------------------------
interface BurjAlArabModelProps {
  showIslandCore?: boolean;
  highlightStabitBlocks?: boolean;
  highlightFrictionPiles?: boolean;
  highlightExoskeleton?: boolean;
  highlightTeflonSail?: boolean;
  highlightHelipad?: boolean;
  nightLighting?: boolean;
  windStormActive?: boolean;
}

const BurjAlArabModel: React.FC<BurjAlArabModelProps> = ({
  highlightStabitBlocks = false,
  highlightFrictionPiles = false,
  highlightExoskeleton = false,
  highlightTeflonSail = false,
  highlightHelipad = false,
  nightLighting = false,
}) => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.14) * 0.12 + 0.88;

  return (
    <g id="burjAlArabStructure">
      {/* =================================================================== */}
      {/* 1. SUBSEA FOUNDATION & 250 FRICTION PILES (Y = 1710..1915)         */}
      {/* =================================================================== */}
      {highlightFrictionPiles && (
        <g id="frictionPilesLayer">
          {/* Subsea sandy soil cutaway */}
          <rect x="230" y="1710" width="620" height="205" fill="rgba(180, 83, 9, 0.48)" stroke="#d97706" strokeWidth="2.5" />

          {/* Subsurface geological label */}
          <rect x="310" y="1718" width="460" height="28" rx="6" fill="#0f172a" stroke="#facc15" strokeWidth="1.5" />
          <text x="540" y="1737" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fef08a">
            LAPISAN PASIR KARBONAT DASAR LAUT (-43 METER)
          </text>

          {/* 250 Concrete Friction Piles (14 representative vertical shafts) */}
          {Array.from({ length: 14 }).map((_, pIdx) => {
            const px = 265 + pIdx * 42;
            return (
              <g key={`pile-${pIdx}`}>
                {/* Concrete Pile Shaft */}
                <rect x={px} y="1752" width="16" height="125" rx="3" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
                {/* Upward Skin Friction Vectors */}
                <line x1={px - 4} y1="1870" x2={px - 4} y2="1760" stroke="#facc15" strokeWidth="2.5" strokeDasharray="5 3" />
                <line x1={px + 20} y1="1870" x2={px + 20} y2="1760" stroke="#facc15" strokeWidth="2.5" strokeDasharray="5 3" />
                {/* Arrowheads */}
                <polygon points={`${px - 4},1755 ${px - 8},1765 ${px},1765`} fill="#facc15" />
                <polygon points={`${px + 20},1755 ${px + 16},1765 ${px + 24},1765`} fill="#facc15" />
              </g>
            );
          })}

          {/* Bottom Summary Badge */}
          <rect x="290" y="1882" width="500" height="30" rx="6" fill="#0f172a" stroke="#facc15" strokeWidth="2" />
          <text x="540" y="1902" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#facc15">
            TOTAL 250 TIANG BETON 43M • GAYA GESEK KULIT PASIR
          </text>
        </g>
      )}

      {/* =================================================================== */}
      {/* 2. TRIANGULAR ARTIFICIAL ISLAND & STABIT ARMOR SEAWALL             */}
      {/* Island Platform at Y = 1675..1710 (Low: 7.5m above sea level)      */}
      {/* =================================================================== */}
      <g id="artificialIsland">
        {/* Core Sand & Rockfill Island Base */}
        <polygon
          points="250,1710 310,1675 770,1675 830,1710"
          fill="#78350f"
          stroke="#451a03"
          strokeWidth="3"
        />
        {/* Reinforced Concrete Ground Slab / Promenade */}
        <rect x="300" y="1670" width="480" height="12" rx="3" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />

        {/* 280m Causeway Bridge to Jumeirah Coast on the right */}
        <g id="causewayBridge">
          <path d="M 770 1676 Q 920 1686 1080 1713" stroke="#64748b" strokeWidth="12" fill="none" />
          <path d="M 770 1674 Q 920 1684 1080 1711" stroke="#0f172a" strokeWidth="8" fill="none" />
          <path d="M 770 1674 Q 920 1684 1080 1711" stroke="#facc15" strokeWidth="1.5" strokeDasharray="8 6" fill="none" />
          {/* Bridge supporting piers */}
          <rect x="835" y="1684" width="12" height="28" fill="#475569" />
          <rect x="925" y="1690" width="12" height="26" fill="#475569" />
          <rect x="1015" y="1698" width="12" height="24" fill="#475569" />
        </g>

        {/* Hollow Stabit Concrete Armor Units (Pemecah Ombak Berongga) */}
        <g id="stabitArmorUnits">
          {/* Left armored slope */}
          {[-35, -20, -5, 10, 25, 40].map((dx, idx) => {
            const bx = 250 + dx;
            const by = 1708 - (idx % 2) * 12;
            return (
              <g key={`stabit-l-${idx}`} transform={`translate(${bx}, ${by})`}>
                <polygon
                  points="-11,-9 11,-9 15,9 -15,9"
                  fill={highlightStabitBlocks ? "#38bdf8" : "#94a3b8"}
                  stroke="#1e293b"
                  strokeWidth="2"
                />
                <circle cx="0" cy="0" r="4.5" fill="#0f172a" />
              </g>
            );
          })}

          {/* Right armored slope */}
          {[0, 15, 30, 45, 60].map((dx, idx) => {
            const bx = 760 + dx;
            const by = 1695 + (idx % 2) * 8;
            return (
              <g key={`stabit-r-${idx}`} transform={`translate(${bx}, ${by})`}>
                <polygon
                  points="-11,-9 11,-9 15,9 -15,9"
                  fill={highlightStabitBlocks ? "#38bdf8" : "#94a3b8"}
                  stroke="#1e293b"
                  strokeWidth="2"
                />
                <circle cx="0" cy="0" r="4.5" fill="#0f172a" />
              </g>
            );
          })}
        </g>
      </g>

      {/* =================================================================== */}
      {/* 3. TOWER SUPERSTRUCTURE: TWIN CONCRETE MASTS & 182M CENTRAL ATRIUM */}
      {/* =================================================================== */}
      <g id="towerSuperstructure">
        {/* Central Core Atrium Glass & Glow (World's Tallest 182m Atrium) */}
        <polygon
          points="510,610 570,610 620,1670 460,1670"
          fill={nightLighting ? "rgba(250, 204, 21, 0.45)" : "rgba(56, 189, 248, 0.28)"}
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="1.5"
        />
        {/* Atrium Horizontal Floor Slabs */}
        {Array.from({ length: 24 }).map((_, fIdx) => (
          <line
            key={`atrium-fl-${fIdx}`}
            x1={470 + fIdx * 2}
            y1={660 + fIdx * 41}
            x2={610 - fIdx * 2}
            y2={660 + fIdx * 41}
            stroke="rgba(255, 255, 255, 0.35)"
            strokeWidth="1.2"
          />
        ))}

        {/* Slanted Curved Concrete Back Mast (Twin triangular structural legs) */}
        {/* Left concrete leg */}
        <path
          d="M 525 575 C 510 900 480 1350 440 1670 L 490 1670 C 530 1350 550 900 545 575 Z"
          fill="#f1f5f9"
          stroke="#475569"
          strokeWidth="3"
        />
        {/* Right concrete leg */}
        <path
          d="M 555 575 C 565 900 620 1350 670 1670 L 620 1670 C 580 1350 550 900 535 575 Z"
          fill="#e2e8f0"
          stroke="#475569"
          strokeWidth="3"
        />

        {/* =============================================================== */}
        {/* 4. THE ICONIC FRONT BILLOWING SAIL (Double-Skin PTFE Teflon)     */}
        {/* Arcs gracefully outward from mast to X=310, down to base        */}
        {/* =============================================================== */}
        <g id="teflonSailFacade">
          <path
            d="M 536 575 C 310 820 290 1320 440 1670 L 515 1670 C 375 1320 395 820 536 575 Z"
            fill={highlightTeflonSail ? "rgba(254, 240, 138, 0.95)" : "url(#ptfeSailGrad)"}
            stroke={highlightTeflonSail ? "#facc15" : "#cbd5e1"}
            strokeWidth={highlightTeflonSail ? 4 : 2.5}
            filter={highlightTeflonSail ? "drop-shadow(0 0 16px rgba(250, 204, 21, 0.6))" : undefined}
          />

          {/* Vertical Teflon Rib Tension Cables */}
          {[-25, -10, 5, 20, 35].map((off, rIdx) => (
            <path
              key={`sail-rib-${rIdx}`}
              d={`M ${536 + off * 0.3} 585 C ${330 + off} 840 ${310 + off} 1330 ${460 + off * 1.2} 1668`}
              fill="none"
              stroke={highlightTeflonSail ? "#d97706" : "rgba(100, 116, 139, 0.45)"}
              strokeWidth="2"
            />
          ))}

          {/* Horizontal wind bracing cross-cables across sail */}
          {Array.from({ length: 12 }).map((_, hIdx) => {
            const hy = 720 + hIdx * 75;
            return (
              <line
                key={`sail-hc-${hIdx}`}
                x1={330 + (hIdx < 6 ? hIdx * 6 : (12 - hIdx) * 12)}
                y1={hy}
                x2={490 + (hIdx * 2)}
                y2={hy}
                stroke="rgba(148, 163, 184, 0.5)"
                strokeWidth="1.5"
              />
            );
          })}
        </g>

        {/* =============================================================== */}
        {/* 5. MASSIVE EXTERNAL STEEL BOW TRUSSES (Exoskeleton Diagrid)      */}
        {/* Interlocking K-trusses connecting mast to curved bow chord       */}
        {/* =============================================================== */}
        <g id="exoskeletonBowTrusses">
          {/* Left massive curved bow truss */}
          <path
            d="M 536 575 C 440 920 400 1340 435 1670"
            fill="none"
            stroke={highlightExoskeleton ? "#38bdf8" : "url(#bowTrussGrad)"}
            strokeWidth={highlightExoskeleton ? 14 : 11}
            strokeLinecap="round"
          />
          {/* Right massive curved bow truss */}
          <path
            d="M 545 575 C 690 920 745 1340 705 1670"
            fill="none"
            stroke={highlightExoskeleton ? "#38bdf8" : "url(#bowTrussGrad)"}
            strokeWidth={highlightExoskeleton ? 14 : 11}
            strokeLinecap="round"
          />

          {/* Diagrid Diagonal Cross-Members (Chevron Trusses) */}
          {[
            { my: 680, ty: 750, by: 830 },
            { my: 830, ty: 920, by: 1010 },
            { my: 1010, ty: 1110, by: 1210 },
            { my: 1210, ty: 1320, by: 1430 },
            { my: 1430, ty: 1540, by: 1650 },
          ].map((seg, dIdx) => {
            const rightChordX = 660 + (dIdx <= 2 ? dIdx * 24 : (4 - dIdx) * 18);
            return (
              <g key={`diagrid-${dIdx}`}>
                {/* Upper truss to right chord */}
                <line
                  x1={560}
                  y1={seg.my}
                  x2={rightChordX}
                  y2={seg.ty}
                  stroke={highlightExoskeleton ? "#38bdf8" : "#94a3b8"}
                  strokeWidth={highlightExoskeleton ? 7 : 5}
                />
                {/* Lower truss from right chord back to mast */}
                <line
                  x1={rightChordX}
                  y1={seg.ty}
                  x2={560}
                  y2={seg.by}
                  stroke={highlightExoskeleton ? "#38bdf8" : "#94a3b8"}
                  strokeWidth={highlightExoskeleton ? 7 : 5}
                />
                {/* Horizontal tie */}
                <line
                  x1={560}
                  y1={seg.ty}
                  x2={rightChordX}
                  y2={seg.ty}
                  stroke={highlightExoskeleton ? "#38bdf8" : "#64748b"}
                  strokeWidth={highlightExoskeleton ? 5 : 3.5}
                />
              </g>
            );
          })}
        </g>

        {/* =============================================================== */}
        {/* 6. CANTILEVERED HELIPAD (Elev 210m @ Y = 840) & AL MUNTAHA (200m) */}
        {/* =============================================================== */}
        {/* Left Cantilever: Circular Helipad Hovering in Mid-Air */}
        <g
          id="cantileverHelipad"
          transform="translate(240, 835)"
          filter={highlightHelipad ? "drop-shadow(0 0 14px rgba(56, 189, 248, 0.8))" : undefined}
        >
          {/* Slender Cantilever Support Steel Struts from Tower Mast */}
          <line x1="210" y1="20" x2="80" y2="12" stroke="#64748b" strokeWidth="6" />
          <line x1="210" y1="50" x2="80" y2="16" stroke="#475569" strokeWidth="5" />
          <line x1="160" y1="20" x2="80" y2="14" stroke="#94a3b8" strokeWidth="4" />

          {/* Circular Landing Pad Disc */}
          <ellipse cx="60" cy="12" rx="64" ry="16" fill="#1e293b" stroke={highlightHelipad ? "#38bdf8" : "#ffffff"} strokeWidth="3" />
          <ellipse cx="60" cy="12" rx="46" ry="11" fill="none" stroke="#facc15" strokeWidth="2.5" />
          <text x="60" y="17" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#ffffff">
            H
          </text>
          {/* Perimeter Aviation Warning Lights */}
          <circle cx="2" cy="12" r="3.5" fill="#ef4444" />
          <circle cx="118" cy="12" r="3.5" fill="#22c55e" />
        </g>

        {/* Right Cantilever: Al Muntaha Panoramic Restaurant Protruding 27m */}
        <g id="alMuntahaRestaurant" transform="translate(620, 875)">
          {/* Cantilever Steel Box Girder */}
          <polygon points="0,15 130,10 130,38 0,42" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          {/* Floor to Ceiling Panoramic Glass Windows */}
          <polygon points="10,18 125,14 125,34 10,38" fill="rgba(56, 189, 248, 0.85)" />
          {/* Structural Cantilever Truss Bracket Below */}
          <polygon points="0,42 120,40 0,78" fill="#334155" stroke="#1e293b" strokeWidth="2" />
        </g>

        {/* =============================================================== */}
        {/* 7. SPIRE & 321M PINNACLE MAST NEEDLE                             */}
        {/* =============================================================== */}
        <g id="towerSpireNeedle">
          {/* Crown Arch */}
          <path d="M 525 575 L 540 495 L 555 575 Z" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
          {/* Needle Spire reaching to Y = 450 */}
          <line x1="540" y1="495" x2="540" y2="450" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
          <line x1="540" y1="450" x2="540" y2="430" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
          {/* Red Aviation Warning Beacon at 321m */}
          <circle cx="540" cy="430" r={3.5 * pulse} fill="#ef4444" />
        </g>
      </g>
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: KEMEGAHAN IKON LAYAR DHOW DI TELUK PERSIA (0..720)
// ----------------------------------------------------------------------------
const Scene1DhowSailIntroduction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const carX = interpolate(frame, [0, 720], [1050, 780], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <CoastalBackdrop timeOfDay="day" seaLevelY={1710} />
        <BurjAlArabModel />

        {/* VIP Car Moving on the 280m Causeway Bridge towards the Island */}
        <g transform={`translate(${carX}, 1680)`}>
          <rect x="0" y="0" width="38" height="12" rx="3" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1" />
          <circle cx="8" cy="12" r="4" fill="#0f172a" />
          <circle cx="30" cy="12" r="4" fill="#0f172a" />
          {/* Headlights */}
          <polygon points="0,6 -25,2 -25,10" fill="rgba(254, 240, 138, 0.45)" />
        </g>

        {/* Dimension & Offshore Distance Callout Markers (Flanking Spire symmetrically at Y = 520) */}
        <g transform="translate(100, 520)">
          <rect x="0" y="0" width="290" height="64" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <text x="145" y="27" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#94a3b8">
            KETINGGIAN TOWER
          </text>
          <text x="145" y="51" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#38bdf8">
            321 METER (IKON DUNIA)
          </text>
        </g>

        <g transform="translate(680, 520)">
          <rect x="0" y="0" width="290" height="64" rx="14" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="145" y="27" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#94a3b8">
            JARAK KE PANTAI JUMEIRAH
          </text>
          <text x="145" y="51" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#facc15">
            280 METER LEPAS PANTAI
          </text>
        </g>

        <TimeForgeTopInfoCard
          category="SEJARAH & ARSITEKTUR IKONIK"
          title="BURJ AL ARAB (DUBAI, UAE)"
          chips={[
            { label: "KETINGGIAN", value: "321 Meter (56 Lantai)", color: "#38bdf8" },
            { label: "PULAU BUATAN", value: "280 M Lepas Pantai", color: "#facc15" },
            { label: "BENTUK ARSITEKTUR", value: "Layar Kapal Dhow Arab", color: "#4ade80" },
          ]}
          accentColor="#38bdf8"
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Engineering Crew on the Coast & Island (Stickman scale 0.14) */}
      <EngineerFigure x={340} footY={1670} scale={0.142} pose="proud" accessory="hard_hat" />
      <EngineerFigure x={390} footY={1670} scale={0.138} pose="point_forward" accessory="hard_hat" flipX={true} />
      <EngineerFigure x={690} footY={1670} scale={0.14} pose="proud" accessory="none" />
      <EngineerFigure x={740} footY={1670} scale={0.142} pose="point_forward" accessory="hard_hat" flipX={true} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: PULAU REKLAMASI RENDAH & BLOK PEMECAH OMBAK STABIT (720..1444)
// ----------------------------------------------------------------------------
const Scene2StabitArmorReclamation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // 5-meter ocean storm surge crashing against Stabit seawall
  const stormSurge = Math.sin(frame * 0.18) * 22;
  const energyLoss = interpolate(frame, [0, 400], [100, 15], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <CoastalBackdrop timeOfDay="sunset" seaLevelY={1710} />
        <BurjAlArabModel showIslandCore={true} highlightStabitBlocks={true} />

        {/* Dynamic Storm Waves Crashing against Hollow Stabit Concrete Seawall */}
        <g id="stormWaveSimulation">
          <path
            d={`M 0 1710 Q 140 ${1670 + stormSurge} 260 1705 Q 310 ${1685 - stormSurge * 0.5} 350 1710`}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="8"
            opacity="0.85"
          />
          {/* Sea foam spray */}
          <circle cx="255" cy={1690 + stormSurge * 0.3} r="18" fill="rgba(255,255,255,0.7)" />
          <circle cx="280" cy={1685 + stormSurge * 0.4} r="14" fill="rgba(255,255,255,0.6)" />
          <circle cx="235" cy={1700} r="12" fill="rgba(255,255,255,0.5)" />
        </g>

        {/* Detailed Stabit Hollow Armor Unit Close-Up Callout Box */}
        <g transform="translate(90, 740)">
          <rect x="0" y="0" width="370" height="200" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3.5" />
          <text x="185" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            BLOK BETON BERONGGA STABIT
          </text>

          {/* Stabit Unit Geometric Diagram */}
          <g transform="translate(185, 95)">
            <polygon points="-50,-35 50,-35 65,35 -65,35" fill="#334155" stroke="#38bdf8" strokeWidth="3" />
            <circle cx="0" cy="0" r="18" fill="#0f172a" stroke="#facc15" strokeWidth="2.5" />
            <path d="M -30 0 L 30 0" stroke="#facc15" strokeWidth="2.5" />
            <path d="M 0 -22 L 0 22" stroke="#facc15" strokeWidth="2.5" />
          </g>

          <text x="185" y="160" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#cbd5e1">
            Menyerap &amp; Memecah Turbulensi Ombak 5M
          </text>
          <text x="185" y="184" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            Energi Teredam: {Math.round(100 - energyLoss)}% Terdisipasi
          </text>
        </g>

        {/* Island Low Elevation Callout Badge at Top Right (Y = 520) */}
        <g transform="translate(680, 520)">
          <rect x="0" y="0" width="300" height="68" rx="14" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="150" y="27" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#94a3b8">
            ELEVASI PULAU DARI AIR
          </text>
          <text x="150" y="53" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#facc15">
            HANYA 7.5 M (EFEK TERAPUNG)
          </text>
        </g>

        <TimeForgeTopInfoCard
          category="TANTANGAN REKLAMASI LAUT"
          title="BLOK BERONGGA STABIT"
          chips={[
            { label: "ELEVASI PULAU", value: "7.5 Meter (Sangat Rendah)", color: "#facc15" },
            { label: "BLOK BETON", value: "Stabit Berpori Berongga", color: "#38bdf8" },
            { label: "EFISIENSI REDAMAN", value: "85% Energi Ombak Lenyap", color: "#4ade80" },
          ]}
          accentColor="#facc15"
          popScale={infoPop}
        />
      </svg>

      {/* Construction Engineers Inspecting Seawall & Placing Armor Units */}
      <EngineerFigure x={340} footY={1670} scale={0.14} pose="point_forward" accessory="hard_hat" />
      <EngineerFigure x={390} footY={1670} scale={0.145} pose="lunge_action" accessory="hard_hat" flipX={true} />
      <EngineerFigure x={700} footY={1670} scale={0.138} pose="proud" accessory="hard_hat" />
      <EngineerFigure x={750} footY={1670} scale={0.142} pose="point_forward" accessory="hard_hat" flipX={true} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: FONDASI 250 TIANG PANCANG GESEK KULIT / SKIN FRICTION (1444..2157)
// ----------------------------------------------------------------------------
const Scene3SkinFrictionPiles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const pileProgress = interpolate(frame, [0, 450], [0.2, 1.0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <CoastalBackdrop timeOfDay="day" seaLevelY={1710} />
        <BurjAlArabModel highlightFrictionPiles={true} />

        {/* Geotechnical Subsurface Cross-Section Diagram */}
        <g transform="translate(80, 740)">
          <rect x="0" y="0" width="390" height="215" rx="16" fill="rgba(15, 23, 42, 0.95)" stroke="#facc15" strokeWidth="3.5" />
          <text x="195" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            PRINSIP GAYA GESEK KULIT (SKIN FRICTION)
          </text>
          <line x1="20" y1="46" x2="370" y2="46" stroke="#334155" strokeWidth="2" />

          {/* Geological Layers Legend */}
          <rect x="25" y="60" width="340" height="32" rx="6" fill="#0284c7" opacity="0.6" />
          <text x="195" y="81" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#ffffff">
            Kedalaman Laut: 7 - 10 Meter
          </text>

          <rect x="25" y="100" width="340" height="52" rx="6" fill="#b45309" opacity="0.75" />
          <text x="195" y="122" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fef08a">
            Lapisan Pasir Karbonat (-43 Meter)
          </text>
          <text x="195" y="142" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="700" fill="#fef3c7">
            Gesekan Butiran Pasir Menahan Beban 321M
          </text>

          <rect x="25" y="160" width="340" height="36" rx="6" fill="#dc2626" opacity="0.85" />
          <text x="195" y="183" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#ffffff">
            ⚠️ TANPA MENYENTUH BATUAN DASAR
          </text>
        </g>

        {/* Live Load Resistance Metric Display at Top Right (Y = 520) */}
        <g transform="translate(650, 520)">
          <rect x="0" y="0" width="340" height="110" rx="16" fill="rgba(15, 23, 42, 0.95)" stroke="#38bdf8" strokeWidth="3.5" />
          <text x="170" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#94a3b8">
            DAYA DUKUNG TIANG PANCANG
          </text>
          <text x="170" y="62" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#38bdf8">
            250 TIANG BETON
          </text>
          <text x="170" y="90" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#4ade80">
            Penetrasi: {Math.round(43 * pileProgress)}m / 43m • Stabil 100%
          </text>
        </g>

        <TimeForgeTopInfoCard
          category="REKAYASA GEOTEKNIK EKSTREM"
          title="250 TIANG GESEK KULIT"
          chips={[
            { label: "BATUAN DASAR", value: "Nol (Hanya Pasir Laut)", color: "#ef4444" },
            { label: "JUMLAH TIANG", value: "250 Tiang Beton 43 Meter", color: "#38bdf8" },
            { label: "MEKANISME DAYA", value: "Skin Friction Pasir Padat", color: "#facc15" },
          ]}
          accentColor="#facc15"
          popScale={infoPop}
        />
      </svg>

      {/* Geotechnical Drilling Engineers on the Foundation */}
      <EngineerFigure x={340} footY={1670} scale={0.145} pose="lunge_action" accessory="hard_hat" />
      <EngineerFigure x={390} footY={1670} scale={0.14} pose="point_forward" accessory="hard_hat" flipX={true} />
      <EngineerFigure x={700} footY={1670} scale={0.142} pose="proud" accessory="hard_hat" />
      <EngineerFigure x={750} footY={1670} scale={0.138} pose="point_forward" accessory="hard_hat" flipX={true} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: RANGKA BAJA EKSOSKELETAL DIAGRID & PENAHAN BADAI GURUN (2157..2814)
// ----------------------------------------------------------------------------
const Scene4ExoskeletonWindStorm: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Shamal Desert Wind Particle Streamers
  const windStream = (frame * 18) % 1080;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <CoastalBackdrop timeOfDay="sandstorm" seaLevelY={1710} />
        <BurjAlArabModel highlightExoskeleton={true} windStormActive={true} />

        {/* Shamal Wind Speed & Sand Streamlines */}
        <g id="shamalWindStreamers" opacity="0.65">
          {Array.from({ length: 9 }).map((_, wIdx) => {
            const wy = 580 + wIdx * 110;
            const wx = (windStream + wIdx * 130) % 1200 - 100;
            return (
              <g key={`wind-${wIdx}`}>
                <line x1={wx} y1={wy} x2={wx + 220} y2={wy + 15} stroke="#fde68a" strokeWidth="4" strokeDasharray="14 8" />
                <circle cx={wx + 220} cy={wy + 15} r="3" fill="#facc15" />
              </g>
            );
          })}
        </g>

        {/* Exoskeleton Diagrid Architecture Diagram */}
        <g transform="translate(80, 740)">
          <rect x="0" y="0" width="390" height="205" rx="16" fill="rgba(15, 23, 42, 0.95)" stroke="#38bdf8" strokeWidth="3.5" />
          <text x="195" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
            EKSOSKELETON BOW TRUSSES
          </text>
          <line x1="20" y1="46" x2="370" y2="46" stroke="#334155" strokeWidth="2" />

          {/* Diagrid Load Transfer Callouts */}
          <text x="30" y="78" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#ffffff">
            • Rangka busur baja melengkung di luar gedung
          </text>
          <text x="30" y="108" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#ffffff">
            • Salurkan gaya geser angin gurun ke fondasi
          </text>
          <text x="30" y="138" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#facc15">
            • Bentang 85 meter tanpa satu pun pilar dalam
          </text>

          <rect x="30" y="154" width="330" height="36" rx="6" fill="#0369a1" />
          <text x="195" y="177" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#ffffff">
            ATRIUM TERTINGGI DI DUNIA: 182 METER
          </text>
        </g>

        {/* Shamal Wind Load Gauge at Top Right (Y = 520) */}
        <g transform="translate(660, 520)">
          <rect x="0" y="0" width="330" height="110" rx="16" fill="rgba(15, 23, 42, 0.95)" stroke="#f97316" strokeWidth="3.5" />
          <text x="165" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fca5a5">
            GAYA ANGIN GURUN SHAMAL
          </text>
          <text x="165" y="64" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#f97316">
            160 KM/JAM
          </text>
          <text x="165" y="90" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#4ade80">
            Defleksi Terkendali &lt; 30 cm ⚡
          </text>
        </g>

        <TimeForgeTopInfoCard
          category="STRUKTUR EKSOSKELETON"
          title="RANGKA BAJA BOW TRUSSES"
          chips={[
            { label: "BEBAN ANGIN", value: "Badai Gurun Shamal", color: "#f97316" },
            { label: "RANGKA EKSTERNAL", value: "Bow Trusses Diagrid Baja", color: "#38bdf8" },
            { label: "ATRIUM TERBUKA", value: "Tinggi 182 M Tanpa Kolom", color: "#4ade80" },
          ]}
          accentColor="#38bdf8"
          popScale={infoPop}
        />
      </svg>

      {/* Structural Engineers Inspecting Deflection Sensors */}
      <EngineerFigure x={340} footY={1670} scale={0.145} pose="lunge_action" face="determined" accessory="hard_hat" />
      <EngineerFigure x={390} footY={1670} scale={0.14} pose="point_forward" accessory="hard_hat" flipX={true} />
      <EngineerFigure x={700} footY={1670} scale={0.142} pose="proud" accessory="hard_hat" />
      <EngineerFigure x={750} footY={1670} scale={0.138} pose="lunge_action" accessory="hard_hat" flipX={true} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: LAYAR DINDING GANDA FIBERGLASS BERLAPIS TEFLON (2814..3543)
// ----------------------------------------------------------------------------
const Scene5TeflonSailAndCantilever: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Solar heat reflection rays
  const sunPulse = Math.sin(frame * 0.16) * 12 + 65;
  const heliX = interpolate(frame, [0, 400], [170, 230], { extrapolateRight: "clamp" });
  const heliBladeRot = (frame * 45) % 360;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <CoastalBackdrop timeOfDay="day" seaLevelY={1710} />
        <BurjAlArabModel highlightTeflonSail={true} highlightHelipad={true} />

        {/* Blazing Arabian Sun with Reflecting Ray Beams */}
        <g id="blazingDesertSun" transform="translate(170, 560)">
          <circle cx="0" cy="0" r={sunPulse} fill="url(#desertSunAura)" />
          <circle cx="0" cy="0" r="30" fill="#facc15" />
          {/* Incident sun rays */}
          <line x1="25" y1="25" x2="220" y2="180" stroke="#facc15" strokeWidth="4" strokeDasharray="10 6" />
          <line x1="35" y1="0" x2="240" y2="120" stroke="#facc15" strokeWidth="4" strokeDasharray="10 6" />
          {/* Reflected heat rays bouncing off Teflon Sail! */}
          <line x1="220" y1="180" x2="160" y2="280" stroke="#ef4444" strokeWidth="5" strokeDasharray="8 6" />
          <line x1="240" y1="120" x2="210" y2="20" stroke="#ef4444" strokeWidth="5" strokeDasharray="8 6" />
        </g>

        {/* Helicopter Hovering near Cantilevered Helipad */}
        <g transform={`translate(${heliX}, 800)`}>
          {/* Helicopter Body */}
          <ellipse cx="25" cy="18" rx="28" ry="14" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.5" />
          {/* Rotor blade spinning */}
          <line
            x1={25 - Math.cos((heliBladeRot * Math.PI) / 180) * 38}
            y1={4}
            x2={25 + Math.cos((heliBladeRot * Math.PI) / 180) * 38}
            y2={4}
            stroke="#ffffff"
            strokeWidth="3.5"
          />
          <line x1="25" y1="4" x2="25" y2="10" stroke="#94a3b8" strokeWidth="3" />
          {/* Tail boom */}
          <line x1="-3" y1="16" x2="-35" y2="12" stroke="#0f172a" strokeWidth="4" />
          <ellipse cx="-35" cy="12" rx="4" ry="10" fill="#38bdf8" />
          <line x1="12" y1="32" x2="38" y2="32" stroke="#475569" strokeWidth="2.5" />
        </g>

        {/* Teflon & Cantilever Technical Callout Box */}
        <g transform="translate(80, 800)">
          <rect x="0" y="0" width="390" height="195" rx="16" fill="rgba(15, 23, 42, 0.95)" stroke="#facc15" strokeWidth="3.5" />
          <text x="195" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            LAYAR GANDA PTFE &amp; KANTILEVER
          </text>
          <line x1="20" y1="46" x2="370" y2="46" stroke="#334155" strokeWidth="2" />

          <text x="30" y="76" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#ffffff">
            • Serat kaca dinding ganda dilapisi Teflon PTFE
          </text>
          <text x="30" y="104" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#4ade80">
            • Memantulkan &gt; 70% radiasi panas gurun Dubai
          </text>
          <text x="30" y="132" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#ffffff">
            • Meneruskan cahaya alami lembut ke atrium
          </text>
          <text x="30" y="162" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#38bdf8">
            • Helipad melayang 210M &amp; Al Muntaha 200M
          </text>
        </g>

        <TimeForgeTopInfoCard
          category="INOVASI MATERIAL & KANTILEVER"
          title="LAYAR PTFE & HELIPAD 210 M"
          chips={[
            { label: "MATERIAL FASAD", value: "Double-Skin PTFE Teflon", color: "#facc15" },
            { label: "REFLEKSI TERMAL", value: "Tolak 70%+ Panas Gurun", color: "#38bdf8" },
            { label: "KANTILEVER", value: "Helipad 210m & Al Muntaha", color: "#4ade80" },
          ]}
          accentColor="#facc15"
          popScale={infoPop}
        />
      </svg>

      {/* Engineers & Spectators spread naturally on Island Boardwalk */}
      <EngineerFigure x={340} footY={1670} scale={0.142} pose="proud" accessory="hard_hat" />
      <EngineerFigure x={390} footY={1670} scale={0.138} pose="point_forward" accessory="none" flipX={true} />
      <EngineerFigure x={700} footY={1670} scale={0.14} pose="proud" accessory="hard_hat" />
      <EngineerFigure x={750} footY={1670} scale={0.138} pose="point_forward" accessory="hard_hat" flipX={true} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: PEMELIHARAAN KOROSI LAUT & WARISAN IKON DUNIA (3543..4212)
// ----------------------------------------------------------------------------
const Scene6CathodicMaintenanceAndLegacy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Shifting Night Illumination Beams on Sail
  const beamAngle = Math.sin(frame * 0.08) * 18;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <CoastalBackdrop timeOfDay="night" seaLevelY={1710} />
        <BurjAlArabModel nightLighting={true} />

        {/* Spectacular Night Architectural Laser Beams illuminating the Sail */}
        <g id="nightLightBeams" opacity="0.6">
          <polygon
            points={`540,1670 ${320 + beamAngle},680 ${440 + beamAngle},640 560,1670`}
            fill="rgba(56, 189, 248, 0.35)"
          />
          <polygon
            points={`540,1670 ${620 - beamAngle},660 ${740 - beamAngle},700 560,1670`}
            fill="rgba(168, 85, 247, 0.28)"
          />
        </g>

        {/* Technical Rope Access Maintenance Abseiler Technician on Sail */}
        <g transform="translate(390, 980)">
          {/* Vertical safety ropes */}
          <line x1="12" y1="-280" x2="12" y2="120" stroke="#e2e8f0" strokeWidth="1.8" />
          {/* Technician silhouette */}
          <circle cx="12" cy="0" r="7" fill="#facc15" />
          <rect x="7" y="7" width="10" height="18" rx="3" fill="#dc2626" />
          <line x1="7" y1="25" x2="3" y2="40" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="17" y1="25" x2="21" y2="40" stroke="#0f172a" strokeWidth="2.5" />
        </g>

        {/* Cathodic Protection System Schematic Card at Top Right (Y = 520) */}
        <g transform="translate(630, 520)">
          <rect x="0" y="0" width="370" height="205" rx="16" fill="rgba(15, 23, 42, 0.95)" stroke="#38bdf8" strokeWidth="3.5" />
          <text x="185" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
            PROTEKSI KATODIK &amp; PERAWATAN
          </text>
          <line x1="20" y1="46" x2="350" y2="46" stroke="#334155" strokeWidth="2" />

          <text x="25" y="76" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#ffffff">
            • Anoda korban lindungi 250 tiang baja laut
          </text>
          <text x="25" y="104" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#4ade80">
            • Cegah korosi galvanik dari salinitas Teluk
          </text>
          <text x="25" y="132" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#ffffff">
            • Pembersihan fasad Teflon berkala
          </text>

          <rect x="25" y="152" width="320" height="38" rx="8" fill="#1e293b" stroke="#facc15" strokeWidth="2" />
          <text x="185" y="177" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#facc15">
            IKON REKAYASA ABADI DUBAI 🌟
          </text>
        </g>

        <TimeForgeTopInfoCard
          category="PEMELIHARAAN & WARISAN DUNIA"
          title="IKON REKAYASA ABADI DUBAI"
          chips={[
            { label: "PROTEKSI LAUT", value: "Sistem Katodik Anti-Karat", color: "#38bdf8" },
            { label: "PERAWATAN FASAD", value: "Teknisi Tali Profesional", color: "#facc15" },
            { label: "STATUS DUNIA", value: "Hotel Ikonik Abad 21", color: "#4ade80" },
          ]}
          accentColor="#38bdf8"
          popScale={infoPop}
        />
      </svg>

      {/* Celebrating Crowd & Engineering Team on Jumeirah Boardwalk */}
      <EngineerFigure x={340} footY={1670} scale={0.142} pose="proud" accessory="none" />
      <EngineerFigure x={390} footY={1670} scale={0.138} pose="point_forward" accessory="none" flipX={true} />
      <EngineerFigure x={690} footY={1670} scale={0.14} pose="proud" accessory="hard_hat" />
      <EngineerFigure x={740} footY={1670} scale={0.142} pose="point_forward" accessory="hard_hat" flipX={true} />
      <EngineerFigure x={790} footY={1670} scale={0.138} pose="proud" accessory="none" />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MASTER EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const BurjAlArabExplainer: React.FC = () => {
  const words = subtitleData.words as KineticWord[];

  return (
    <TimeForgeSceneShell
      narrationFile="audio/burj_al_arab_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="KEAJAIBAN REKAYASA & ARSITEKTUR"
      badgeTitle="BURJ AL ARAB: LAYAR DHOW DUBAI"
      bgmVolume={0.15}
      sfxLayer={
        <>
          <SceneSfxCue from={20} durationInFrames={70} sfx="stamp" volume={0.2} />
          <VehicleSfxCue from={140} durationInFrames={90} kind="car_pass" volume={0.15} />
          <SceneSfxCue from={SCENE_2_START + 25} durationInFrames={90} sfx="rain" volume={0.22} />
          <SceneSfxCue from={SCENE_2_START + 120} durationInFrames={80} sfx="construction" volume={0.18} />
          <SceneSfxCue from={SCENE_3_START + 30} durationInFrames={80} sfx="construction" volume={0.24} />
          <SceneSfxCue from={SCENE_4_START + 25} durationInFrames={90} sfx="rain" volume={0.22} />
          <VehicleSfxCue from={SCENE_5_START + 40} durationInFrames={90} kind="car_pass" volume={0.15} />
          <SceneSfxCue from={SCENE_6_START + 30} durationInFrames={70} sfx="stamp" volume={0.2} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1DhowSailIntroduction />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2StabitArmorReclamation />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3SkinFrictionPiles />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4ExoskeletonWindStorm />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5TeflonSailAndCantilever />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6CathodicMaintenanceAndLegacy />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
