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
import subtitleData from "../content/marina-bay-sands/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 359; // 0..359
const SCENE_2_START = 359;
const SCENE_2_DUR = 343; // 359..702
const SCENE_3_START = 702;
const SCENE_3_DUR = 411; // 702..1113
const SCENE_4_START = 1113;
const SCENE_4_DUR = 347; // 1113..1460
const SCENE_5_START = 1460;
const SCENE_5_DUR = 462; // 1460..1922
const SCENE_6_START = 1922;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1922..2289

// ----------------------------------------------------------------------------
// PROPORTIONAL ENGINEER FIGURE WRAPPER (Stickman scale 0.135..0.15)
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
  footY = 1705,
  scale = 0.145,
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
// SHARED MARINA BAY TWILIGHT SKYLINE & WATERFRONT WATER (Y >= 1705)
// ----------------------------------------------------------------------------
const MarinaBayTwilightBackdrop: React.FC<{
  nightMode?: boolean;
  showBayReflections?: boolean;
}> = ({ nightMode = false, showBayReflections = true }) => {
  const frame = useCurrentFrame();
  const waterShift = ((frame * 1.8) % 80);

  return (
    <g>
      <defs>
        <linearGradient id="mbsSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#030712" />
          <stop offset="50%" stopColor={nightMode ? "#0f172a" : "#1e1b4b"} />
          <stop offset="100%" stopColor={nightMode ? "#1e293b" : "#4338ca"} />
        </linearGradient>
        <linearGradient id="mbsWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0c4a6e" />
          <stop offset="50%" stopColor="#0369a1" />
          <stop offset="100%" stopColor="#082f49" />
        </linearGradient>
        <linearGradient id="towerGlass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>

      {/* Sky Canvas */}
      <rect x="0" y="0" width="1080" height="1705" fill="url(#mbsSky)" />

      {/* Blueprint Grid Lines */}
      {Array.from({ length: 10 }).map((_, idx) => (
        <line
          key={`mbs-vg-${idx}`}
          x1={idx * 108}
          y1="0"
          x2={idx * 108}
          y2="1705"
          stroke="rgba(56, 189, 248, 0.05)"
          strokeWidth="1.5"
        />
      ))}
      {Array.from({ length: 14 }).map((_, idx) => (
        <line
          key={`mbs-hg-${idx}`}
          x1="0"
          y1={idx * 120}
          x2="1080"
          y2={idx * 120}
          stroke="rgba(56, 189, 248, 0.05)"
          strokeWidth="1.5"
        />
      ))}

      {/* Distant Singapore Central Business District Skyline Silhouettes */}
      <g opacity="0.38">
        <rect x="40" y="1280" width="110" height="425" fill="#1e293b" />
        <polygon points="40,1280 95,1210 150,1280" fill="#334155" />
        <rect x="180" y="1320" width="95" height="385" fill="#0f172a" />
        <rect x="820" y="1260" width="125" height="445" fill="#1e293b" />
        <rect x="965" y="1300" width="90" height="405" fill="#0f172a" />
      </g>

      {/* Marina Bay Waterfront Promenade Boardwalk (Y = 1705..1755) */}
      <rect x="0" y="1705" width="1080" height="50" fill="#78350f" stroke="#451a03" strokeWidth="3" />
      <line x1="0" y1="1705" x2="1080" y2="1705" stroke="#facc15" strokeWidth="4" />
      {Array.from({ length: 18 }).map((_, idx) => (
        <line
          key={`plank-${idx}`}
          x1={idx * 60 + 10}
          y1="1705"
          x2={idx * 60 + 10}
          y2="1755"
          stroke="#451a03"
          strokeWidth="2.5"
        />
      ))}

      {/* Marina Bay Water Body (Y = 1755..1920) */}
      <rect x="0" y="1755" width="1080" height="165" fill="url(#mbsWater)" />
      {showBayReflections &&
        Array.from({ length: 16 }).map((_, i) => (
          <ellipse
            key={`wave-${i}`}
            cx={(i * 72 + waterShift) % 1080}
            cy={1775 + (i % 4) * 32}
            rx="24"
            ry="4"
            fill="#bae6fd"
            opacity="0.5"
          />
        ))}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SINGLE FULL-GLASS MARINA BAY SANDS TOWER COMPONENT (55 Floors, Full Curtain Wall)
// ----------------------------------------------------------------------------
const MarinaBaySingleTower: React.FC<{
  xBaseLeft: number;
  xBaseRight: number;
  xTopLeft: number;
  xTopRight: number;
  topY?: number;
  baseY?: number;
  sway?: number;
  towerNum: number;
}> = ({
  xBaseLeft,
  xBaseRight,
  xTopLeft,
  xTopRight,
  topY = 718,
  baseY = 1705,
  sway = 0,
  towerNum,
}) => {
  const numFloors = 54;
  const floorHeight = (baseY - topY) / numFloors; // ~18.27px per floor
  const ctrlX = (xBaseLeft + xTopLeft) / 2 + 10;
  const ctrlY = (baseY + topY) / 2;

  // Solid full-width glass tower boundary
  const towerPath = `M ${xTopLeft} ${topY} L ${xTopRight} ${topY} L ${xBaseRight} ${baseY} L ${xBaseLeft} ${baseY} Q ${ctrlX} ${ctrlY} ${xTopLeft} ${topY} Z`;

  // Soaring glazed atrium geometry between the two legs (floors 1-23)
  const atriumTopY = 1270;
  const atriumMidX = (xTopLeft + xTopRight) / 2;

  return (
    <g transform={`translate(${sway}, 0)`}>
      {/* 1. SOLID FULL GLASS TOWER BODY (No empty hole / No open sky) */}
      <path
        d={towerPath}
        fill="url(#towerGlassFront)"
        stroke="#0f172a"
        strokeWidth="3.5"
      />

      {/* 2. Soft Glossy Reflection Gradient Layer */}
      <path
        d={towerPath}
        fill="url(#glassReflectionGleam)"
        opacity={0.35}
      />

      {/* 3. Soaring Multi-Story Glazed Atrium between Legs (Floors 1-23) */}
      <path
        d={`M ${atriumMidX - 32} ${atriumTopY} L ${atriumMidX + 32} ${atriumTopY} L ${xBaseRight - 45} ${baseY} L ${xBaseLeft + 45} ${baseY} Z`}
        fill="url(#atriumGlassGlow)"
      />
      {/* Internal Diagrid Space-Frame Trusses in Atrium */}
      {[0, 1, 2, 3, 4, 5, 6].map((k) => {
        const y1 = atriumTopY + k * 60;
        const y2 = y1 + 60;
        if (y2 > baseY) return null;
        return (
          <g key={`truss-${towerNum}-${k}`} opacity={0.32}>
            <line x1={atriumMidX - 30} y1={y1} x2={atriumMidX + 30} y2={y2} stroke="#ffffff" strokeWidth="1.5" />
            <line x1={atriumMidX + 30} y1={y1} x2={atriumMidX - 30} y2={y2} stroke="#ffffff" strokeWidth="1.5" />
          </g>
        );
      })}

      {/* 4. 55 Continuous Horizontal Floor Slabs (Spandrel Lines from Ground to Roof) */}
      {Array.from({ length: numFloors }).map((_, i) => {
        const fY = topY + i * floorHeight;
        const p = (fY - topY) / (baseY - topY);
        const curLeftX = xTopLeft + (xBaseLeft - xTopLeft) * Math.pow(p, 1.25);
        const curRightX = xTopRight;
        return (
          <line
            key={`fl-${towerNum}-${i}`}
            x1={curLeftX}
            y1={fY}
            x2={curRightX}
            y2={fY}
            stroke="rgba(255, 255, 255, 0.45)"
            strokeWidth="1.5"
          />
        );
      })}

      {/* 5. Vertical Curtain-Wall Mullions across Tower Width */}
      {[0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 0.84, 0.94].map((ratio, mIdx) => {
        const mTopX = xTopLeft + (xTopRight - xTopLeft) * ratio;
        const mBaseX = xBaseLeft + (xBaseRight - xBaseLeft) * ratio;
        return (
          <line
            key={`mull-${towerNum}-${mIdx}`}
            x1={mTopX}
            y1={topY}
            x2={mBaseX}
            y2={baseY}
            stroke="rgba(15, 23, 42, 0.28)"
            strokeWidth="1.5"
          />
        );
      })}

      {/* 6. Mechanical Penthouse Level at Tower Crown */}
      <rect
        x={xTopLeft + 10}
        y={topY - 8}
        width={xTopRight - xTopLeft - 20}
        height="12"
        fill="#334155"
        stroke="#0f172a"
        strokeWidth="2"
      />
    </g>
  );
};

// ----------------------------------------------------------------------------
// FULL 3-TOWER MARINA BAY SANDS VECTOR COMPONENT (Matching Real-Life Architecture)
// ----------------------------------------------------------------------------
const MarinaBaySandsComplex: React.FC<{
  swayTower1?: number;
  swayTower2?: number;
  swayTower3?: number;
  showInfinityWater?: boolean;
  showLaserBeams?: boolean;
  scale?: number;
  yOffset?: number;
}> = ({
  swayTower1 = 0,
  swayTower2 = 0,
  swayTower3 = 0,
  showInfinityWater = false,
  showLaserBeams = false,
  scale = 1,
  yOffset = 0,
}) => {
  const frame = useCurrentFrame();

  return (
    <g transform={`translate(0, ${yOffset}) scale(${scale})`}>
      <defs>
        {/* Full-coverage deep cyan-blue architectural glass curtain wall */}
        <linearGradient id="towerGlassFront" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0c4a6e" />
          <stop offset="12%" stopColor="#0284c7" />
          <stop offset="35%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#bae6fd" />
          <stop offset="72%" stopColor="#0284c7" />
          <stop offset="88%" stopColor="#0369a1" />
          <stop offset="100%" stopColor="#082f49" />
        </linearGradient>

        {/* Diagonal Soft White Glossy Sheen */}
        <linearGradient id="glassReflectionGleam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.45)" />
          <stop offset="35%" stopColor="rgba(255,255,255,0.05)" />
          <stop offset="65%" stopColor="rgba(56,189,248,0.2)" />
          <stop offset="100%" stopColor="rgba(2,132,199,0.35)" />
        </linearGradient>

        {/* Warm Golden Glow Inside Grand Atrium Lobby */}
        <linearGradient id="atriumGlassGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(254, 240, 138, 0.05)" />
          <stop offset="45%" stopColor="rgba(254, 240, 138, 0.25)" />
          <stop offset="100%" stopColor="rgba(250, 204, 21, 0.45)" />
        </linearGradient>

        {/* Sleek Titanium Composite Metallic Panels on SkyPark Hull */}
        <linearGradient id="skyparkHullGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="30%" stopColor="#e2e8f0" />
          <stop offset="70%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>

      {/* ---------------- THREE FULL-GLASS MAJESTIC TOWERS ---------------- */}
      {/* TOWER 1 (West Tower): Width 190px, 26° Sloping West Leg, Solid Full Glass */}
      <MarinaBaySingleTower
        towerNum={1}
        xTopLeft={195}
        xTopRight={385}
        xBaseLeft={145}
        xBaseRight={385}
        topY={718}
        baseY={1705}
        sway={swayTower1}
      />

      {/* TOWER 2 (Center Tower): Width 190px, Sloping West Leg, Solid Full Glass */}
      <MarinaBaySingleTower
        towerNum={2}
        xTopLeft={445}
        xTopRight={635}
        xBaseLeft={410}
        xBaseRight={635}
        topY={718}
        baseY={1705}
        sway={swayTower2}
      />

      {/* TOWER 3 (East Tower): Width 190px, Sloping West Leg, Solid Full Glass */}
      <MarinaBaySingleTower
        towerNum={3}
        xTopLeft={695}
        xTopRight={885}
        xBaseLeft={670}
        xBaseRight={885}
        topY={718}
        baseY={1705}
        sway={swayTower3}
      />

      {/* ---------------- 340-METER CANTILEVERED SKYPARK SHIP HULL ---------------- */}
      <g id="skyparkHullGroup">
        {/* SkyPark Hull Underside Shadow */}
        <ellipse cx="530" cy="728" rx="430" ry="10" fill="rgba(15, 23, 42, 0.35)" />

        {/* Main Sleek Boat Hull (Cantilever tip at X=75, stern at X=965) */}
        <path
          d="M 75 680 Q 120 718 200 726 L 880 726 Q 930 720 965 688 L 965 670 L 75 670 Z"
          fill="url(#skyparkHullGrad)"
          stroke="#0f172a"
          strokeWidth="3.5"
        />
        {/* Horizontal Composite Fascia Groove Line */}
        <path d="M 78 688 Q 130 716 210 722 L 880 722 Q 930 716 962 688" stroke="#64748b" strokeWidth="2" fill="none" />

        {/* Cantilever Observation Deck Glass Safety Balustrade (Left 65m Prow) */}
        <rect x="75" y="660" width="125" height="12" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" opacity={0.85} />
        {/* Tiny Sightseers on Observation Deck Tip */}
        {[88, 108, 128, 150].map((vx, idx) => (
          <g key={`vis-${idx}`} transform={`translate(${vx}, 652)`}>
            <circle cx="0" cy="0" r="3" fill="#facc15" />
            <line x1="0" y1="3" x2="0" y2="10" stroke="#0f172a" strokeWidth="2" />
          </g>
        ))}

        {/* 150m Infinity Pool (Front Edge Spanning Tower 1 & Tower 2, X=200..590) */}
        <rect x="200" y="664" width="390" height="10" rx="3" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
        {showInfinityWater && (
          <g>
            <line x1="200" y1="668" x2="590" y2="668" stroke="#ffffff" strokeWidth="2.5" opacity={0.9} />
            {/* Shimmering pool light reflections */}
            {Array.from({ length: 8 }).map((_, pIdx) => (
              <ellipse key={`sp-${pIdx}`} cx={220 + pIdx * 46} cy="668" rx="8" ry="1.5" fill="#e0f2fe" />
            ))}
          </g>
        )}
        {/* Poolside Sun Loungers & White Parasols */}
        {[240, 310, 380, 450, 520].map((ux, idx) => (
          <g key={`para-${idx}`} transform={`translate(${ux}, 652)`}>
            <line x1="0" y1="0" x2="0" y2="14" stroke="#64748b" strokeWidth="2" />
            <polygon points="-8,3 0,-4 8,3" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
          </g>
        ))}

        {/* Lush SkyPark Tropical Forest & Gardens (Right Section, X=600..950) */}
        {[615, 665, 715, 765, 815, 865, 915].map((tx, idx) => (
          <g key={`palm-${idx}`} transform={`translate(${tx}, 666)`}>
            <line x1="0" y1="0" x2="0" y2="12" stroke="#78350f" strokeWidth="2.5" />
            <circle cx="0" cy="-6" r="10" fill="#15803d" />
            <circle cx="4" cy="-8" r="7" fill="#22c55e" />
          </g>
        ))}

        {/* Rooftop Restaurant Pavilion (CE LA VI / Ku De Ta at Stern) */}
        <g transform="translate(900, 646)">
          <polygon points="0,20 18,0 36,20" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
          <rect x="6" y="10" width="24" height="10" fill="#dc2626" />
        </g>

        {/* SkyPark Night Wonder Full Laser Beams */}
        {showLaserBeams && (
          <g opacity="0.7">
            <line
              x1="120"
              y1="675"
              x2="0"
              y2="100"
              stroke="#22c55e"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1="540"
              y1="675"
              x2={540 + Math.sin(frame * 0.1) * 320}
              y2="50"
              stroke="#38bdf8"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1="880"
              y1="675"
              x2="1080"
              y2="120"
              stroke="#e11d48"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>
        )}
      </g>

      {/* ---------------- WATERFRONT FOREGROUND ELEMENTS (Matching Image 1) ---------------- */}
      {/* 1. Iconic ArtScience Museum (White Lotus Flower on the Left) */}
      <g id="artScienceMuseum" transform="translate(60, 1610)">
        {/* Reflection in pool */}
        <ellipse cx="65" cy="85" rx="55" ry="8" fill="rgba(14, 165, 233, 0.35)" />
        {/* Lotus Bowl Base */}
        <path
          d="M 15 75 Q 65 92 115 75 L 122 55 Q 65 62 8 55 Z"
          fill="#e2e8f0"
          stroke="#0f172a"
          strokeWidth="3"
        />
        {/* 8 Radiating White Lotus Petals of Varying Heights */}
        {[
          { x: 18, h: 42, rot: -28 },
          { x: 32, h: 54, rot: -18 },
          { x: 48, h: 64, rot: -8 },
          { x: 65, h: 70, rot: 0 },
          { x: 82, h: 64, rot: 8 },
          { x: 98, h: 54, rot: 18 },
          { x: 112, h: 42, rot: 28 },
        ].map((pet, pIdx) => (
          <g key={`petal-${pIdx}`} transform={`translate(${pet.x}, 58) rotate(${pet.rot})`}>
            {/* White petal shell */}
            <path
              d={`M -7 0 Q 0 ${-pet.h} 7 0 Z`}
              fill="#ffffff"
              stroke="#0f172a"
              strokeWidth="2.5"
            />
            {/* Skylight slit at petal tip */}
            <line x1="0" y1={-pet.h + 4} x2="0" y2={-pet.h + 16} stroke="#38bdf8" strokeWidth="2.5" />
          </g>
        ))}
        {/* Museum Plaque */}
        <text x="65" y="80" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="9" fontWeight="900" fill="#0369a1">
          ARTSCIENCE
        </text>
      </g>

      {/* 2. The Shoppes at Marina Bay Sands Modern Wave Glass Canopies along Waterfront */}
      <g id="shoppesWaveCanopy" transform="translate(180, 1650)">
        {/* Undulating Glass Wave Canopy Roof */}
        <path
          d="M 0 35 Q 80 10 160 35 Q 240 10 320 35 Q 400 10 480 35 Q 560 10 640 35 Q 700 15 740 35 L 740 55 L 0 55 Z"
          fill="rgba(56, 189, 248, 0.45)"
          stroke="#0284c7"
          strokeWidth="3"
        />
        {/* White Diagrid Space-Frame Trusses supporting canopy */}
        {Array.from({ length: 12 }).map((_, cIdx) => (
          <line
            key={`canopy-col-${cIdx}`}
            x1={cIdx * 62 + 20}
            y1="25"
            x2={cIdx * 62 + 20}
            y2="55"
            stroke="#ffffff"
            strokeWidth="2.5"
          />
        ))}
        {/* Warm Retail Shop Lights glowing underneath */}
        {Array.from({ length: 10 }).map((_, sIdx) => (
          <rect
            key={`store-${sIdx}`}
            x={sIdx * 72 + 15}
            y="42"
            width="48"
            height="13"
            rx="2"
            fill="#fef08a"
            opacity="0.85"
          />
        ))}
      </g>
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: TIGA MENARA MIRING 55 LANTAI & TAMAN LANGIT SKYPARK (2006–2010)
// ----------------------------------------------------------------------------
const Scene1MBSOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed card pop-in until frame 58 so CoverBadge landing zone is clean
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MarinaBayTwilightBackdrop nightMode={false} />
        <MarinaBaySandsComplex
          swayTower1={0}
          swayTower2={0}
          swayTower3={0}
          showInfinityWater={true}
          showLaserBeams={false}
        />

        {/* Top Info Card in Front */}
        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <TimeForgeTopInfoCard
            category="ARSITEKTUR & TEKNIK SIPIL"
            title="MARINA BAY SANDS (2010)"
            chips={[
              { label: "TINGGI / LANTAI", value: "200 m (55 Lantai)", color: "#38bdf8" },
              { label: "ARSITEK", value: "Moshe Safdie", color: "#facc15" },
              { label: "PANJANG SKYPARK", value: "340 Meter (3 Menara)", color: "#4ade80" },
            ]}
            popScale={infoPop}
          />
        </g>
      </svg>

      {/* Proportional Architects on the Marina Waterfront Promenade */}
      <EngineerFigure x={265} footY={1705} scale={0.145} accessory="hard_hat" pose="point_forward" face="confident" />
      <EngineerFigure x={815} footY={1705} scale={0.145} accessory="none" pose="proud" face="determined" flipX={true} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: PONDASI DIAFRAGMA DI ATAS TANAH REKLAMASI LUNAK
// ----------------------------------------------------------------------------
const Scene2DiaphragmWallFoundation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Piling rig vertical drilling motion
  const drillY = Math.sin(frame * 0.6) * 14;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MarinaBayTwilightBackdrop nightMode={false} showBayReflections={false} />

        {/* Underground Cross-Section Cutaway of Reclaimed Soft Marine Clay (Y = 880..1705) */}
        <g transform="translate(110, 820)">
          {/* Layer 1: Reclaimed Soil & Marine Clay (Soft Mud) */}
          <rect x="0" y="240" width="860" height="280" fill="#78350f" stroke="#451a03" strokeWidth="4" />
          <text x="430" y="380" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#fde68a">
            LAPISAN LUMPUR LAUT LUNAK (MARINE CLAY)
          </text>

          {/* Layer 2: Hard Bedrock (Old Alluvium) */}
          <rect x="0" y="520" width="860" height="365" fill="#334155" stroke="#1e293b" strokeWidth="4" />
          <text x="430" y="700" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#38bdf8">
            BATUAN DASAR KERAS (OLD ALLUVIUM)
          </text>

          {/* 50-Meter Circular Diaphragm Walls Holding Ocean Seawater Pressure */}
          <rect x="110" y="100" width="45" height="580" fill="#94a3b8" stroke="#1e293b" strokeWidth="4" />
          <rect x="705" y="100" width="45" height="580" fill="#94a3b8" stroke="#1e293b" strokeWidth="4" />
          <text x="430" y="160" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#facc15">
            DINDING DIAFRAGMA BETON SEDALAM 50 METER
          </text>

          {/* Heavy Concrete Bored Piles Anchored Deep in Bedrock */}
          {[220, 340, 460, 580].map((px, idx) => (
            <g key={`pile-${idx}`}>
              <rect x={px} y="240" width="34" height="560" fill="#cbd5e1" stroke="#475569" strokeWidth="3" />
              {/* Pile anchor teeth */}
              <polygon points={`${px - 6},800 ${px + 40},800 ${px + 17},835`} fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
            </g>
          ))}

          {/* Heavy Construction Drill Crane Rig Operating */}
          <g transform={`translate(280, ${60 + drillY})`}>
            <rect x="0" y="0" width="18" height="180" fill="#f59e0b" stroke="#78350f" strokeWidth="3" />
            <polygon points="-8,180 26,180 9,215" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
          </g>
        </g>

        <TimeForgeTopInfoCard
          category="REKAYASA GEOTEKNIK EKSTREM"
          title="PONDASI TANAH REKLAMASI"
          chips={[
            { label: "KEDALAMAN", value: "Dinding 50 Meter", color: "#38bdf8" },
            { label: "PENCEGAHAN", value: "Tahan Rembesan Air Laut", color: "#facc15" },
            { label: "PANCANG", value: "Ribuan Tiang Bored Pile", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      <EngineerFigure x={260} footY={1705} scale={0.145} accessory="hard_hat" pose="point_forward" face="determined" />
      <EngineerFigure x={830} footY={1705} scale={0.145} accessory="hard_hat" pose="lunge_action" face="confident" flipX={true} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: REKAYASA KAKI MENARA MIRING 26° MENYATU DI LANTAI 23
// ----------------------------------------------------------------------------
const Scene3LeaningTowersAtrium: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Post-tensioning cable strain glow pulse
  const cableTension = 0.6 + 0.4 * Math.sin(frame * 0.18);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MarinaBayTwilightBackdrop nightMode={false} />

        {/* Detailed Schematic Zoom-in of Tower Leaning Geometry */}
        <g transform="translate(190, 680)">
          {/* Ground Footing */}
          <rect x="-40" y="1025" width="780" height="25" fill="#334155" stroke="#facc15" strokeWidth="2" />

          {/* West Leg Leaning at 26 Degrees */}
          <path
            d="M 20 1025 Q 120 480 300 0 L 360 0 Q 180 480 90 1025 Z"
            fill="url(#towerGlass)"
            stroke="#0f172a"
            strokeWidth="4"
          />

          {/* East Upright Straight Leg */}
          <path
            d="M 370 1025 L 370 0 L 440 0 L 440 1025 Z"
            fill="url(#towerGlass)"
            stroke="#0f172a"
            strokeWidth="4"
          />

          {/* Converged Floor 23 Junction Point */}
          <rect x="290" y="480" width="160" height="32" rx="4" fill="#facc15" stroke="#ca8a04" strokeWidth="3" />
          <text x="370" y="502" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#451a03">
            LANTAI 23 (MENYATU)
          </text>

          {/* Heavy Post-Tensioning Cables Holding the 26-Degree Sloping Leg */}
          {[180, 280, 380, 480].map((cy, idx) => (
            <g key={`cable-${idx}`}>
              <line
                x1={90 + idx * 45}
                y1={1025 - idx * 130}
                x2={370}
                y2={480}
                stroke="#ef4444"
                strokeWidth={3 + cableTension * 2}
                strokeDasharray="10 6"
              />
            </g>
          ))}

          {/* Degree Callout Badge */}
          <g transform="translate(10, 680)">
            <rect x="0" y="0" width="195" height="52" rx="10" fill="#0f172a" stroke="#ef4444" strokeWidth="3" />
            <text x="97" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#f87171">
              KEMIRINGAN 26° EKSTREM
            </text>
          </g>

          {/* Tension Cable Badge */}
          <g transform="translate(480, 380)">
            <rect x="0" y="0" width="220" height="52" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
            <text x="110" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
              KABEL PRATEGANG BAJA
            </text>
          </g>
        </g>

        <TimeForgeTopInfoCard
          category="REKAYASA GEOMETRI MENARA"
          title="MENYATU DI LANTAI 23"
          chips={[
            { label: "SUDUT MIRING", value: "26 Derajat (Ekstrem)", color: "#ef4444" },
            { label: "PENOPANG", value: "Kabel Baja Prategang", color: "#38bdf8" },
            { label: "TITIK TEMU", value: "Lantai 23 Kunci Beban", color: "#facc15" },
          ]}
          popScale={infoPop}
        />
      </svg>

      <EngineerFigure x={220} footY={1705} scale={0.145} accessory="hard_hat" pose="point_forward" face="confident" />
      <EngineerFigure x={840} footY={1705} scale={0.145} accessory="hard_hat" pose="proud" face="determined" flipX={true} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: MENGANGKAT 14 SEGMEN BAJA SKYPARK DI KETINGGIAN 200 METER
// ----------------------------------------------------------------------------
const Scene4StrandJackSkyParkLift: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Steel bridge segment lifted up by strand jacks from 1100 to 710
  const liftY = interpolate(frame, [25, 230], [1050, 705], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cablesVisible = frame < 235;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MarinaBayTwilightBackdrop nightMode={false} />

        {/* Top 55-Floor Tower Tops Supporting Strand Jacks */}
        <g transform="translate(0, 0)">
          {/* Tower 1 Top */}
          <rect x="235" y="700" width="70" height="420" fill="url(#towerGlass)" stroke="#0f172a" strokeWidth="3" />
          {/* Tower 2 Top */}
          <rect x="505" y="700" width="70" height="420" fill="url(#towerGlass)" stroke="#0f172a" strokeWidth="3" />
          {/* Tower 3 Top */}
          <rect x="775" y="700" width="70" height="420" fill="url(#towerGlass)" stroke="#0f172a" strokeWidth="3" />

          {/* Heavy Hydraulic Strand Jack Cranes at Tower Crowns */}
          {[270, 540, 810].map((jx, idx) => (
            <g key={`jack-${idx}`} transform={`translate(${jx}, 680)`}>
              <rect x="-18" y="-35" width="36" height="35" rx="4" fill="#f59e0b" stroke="#78350f" strokeWidth="3" />
              <circle cx="0" cy="-18" r="8" fill="#451a03" />
            </g>
          ))}

          {/* Strand Jack Cables Hanging Down to the Rising Steel Truss Segment */}
          {cablesVisible && (
            <g>
              <line x1="270" y1="680" x2="270" y2={liftY} stroke="#facc15" strokeWidth="4" strokeDasharray="8 6" />
              <line x1="540" y1="680" x2="540" y2={liftY} stroke="#facc15" strokeWidth="4" strokeDasharray="8 6" />
              <line x1="810" y1="680" x2="810" y2={liftY} stroke="#facc15" strokeWidth="4" strokeDasharray="8 6" />
            </g>
          )}

          {/* Massive 14-Segment Steel Truss SkyPark Bridge Moving Upwards */}
          <g transform={`translate(0, ${liftY - 705})`}>
            {/* The 340-meter Boat-Shaped Segment Truss */}
            <path
              d="M 55 700 Q 140 685 240 685 L 870 685 Q 980 690 1015 725 L 890 735 L 140 735 Q 90 735 55 700 Z"
              fill="#e2e8f0"
              stroke="#0f172a"
              strokeWidth="4"
            />
            {/* Steel Truss Cross Bracing Pattern */}
            {Array.from({ length: 14 }).map((_, i) => (
              <line
                key={`truss-${i}`}
                x1={120 + i * 62}
                y1="688"
                x2={150 + i * 62}
                y2="732"
                stroke="#64748b"
                strokeWidth="2.5"
              />
            ))}

            {/* 65-Meter Cantilever Badge */}
            <g transform="translate(65, 620)">
              <rect x="0" y="0" width="220" height="48" rx="8" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
              <text x="110" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
                KANTILEVER 65 METER MELAYANG
              </text>
            </g>
          </g>

          {/* 7,000 Ton Steel Callout Badge */}
          <g transform="translate(385, 960)">
            <rect x="0" y="0" width="310" height="52" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
            <text x="155" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#38bdf8">
              14 SEGMEN BAJA (7.000 TON)
            </text>
          </g>
        </g>

        <TimeForgeTopInfoCard
          category="PENGANGKATAN EKSTREM 200 M"
          title="STRAND-JACK SKYPARK LIFT"
          chips={[
            { label: "BOBOT TOTAL", value: "7.000 Ton Segmen Baja", color: "#facc15" },
            { label: "KETINGGIAN", value: "200 Meter di Atas Teluk", color: "#38bdf8" },
            { label: "KANTILEVER", value: "65 Meter Tanpa Penopang", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      <EngineerFigure x={240} footY={1705} scale={0.145} accessory="hard_hat" pose="lunge_action" face="determined" />
      <EngineerFigure x={820} footY={1705} scale={0.145} accessory="hard_hat" pose="point_forward" face="confident" flipX={true} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: EMPAT BANTALAN SENDI GERAK & DONGKRAK KOLAM RENANG INFINITY
// ----------------------------------------------------------------------------
const Scene5MovementJointsAndInfinityJacks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Wind-induced independent tower sway (+/- 8px)
  const sway1 = Math.sin(frame * 0.12) * 8;
  const sway2 = Math.sin(frame * 0.12 + 1.8) * 8;
  const sway3 = Math.sin(frame * 0.12 + 3.6) * 8;


  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MarinaBayTwilightBackdrop nightMode={false} />

        {/* Detailed Cutaway of SkyPark Underside & Movement Joint Bearings */}
        <g transform="translate(100, 680)">
          {/* SkyPark Deck Top Plate */}
          <rect x="0" y="0" width="880" height="38" rx="6" fill="#e2e8f0" stroke="#0f172a" strokeWidth="4" />

          {/* 150m Infinity Pool Cutaway with Perfectly Level Waterline */}
          <rect x="40" y="-75" width="480" height="75" rx="6" fill="rgba(14, 165, 233, 0.35)" stroke="#0284c7" strokeWidth="3" />
          <line x1="40" y1="-35" x2="520" y2="-35" stroke="#38bdf8" strokeWidth="4" />
          <text x="280" y="-48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
            KOLAM INFINITY 150 M (AIR TETAP RATA)
          </text>

          {/* Matrix of Leveling Screw Jacks Underneath Pool */}
          {[90, 180, 270, 360, 450].map((jx, idx) => (
            <g key={`jack-${idx}`} transform={`translate(${jx}, -2)`}>
              {/* Hydraulic cylinder base */}
              <rect x="-14" y="0" width="28" height="42" fill="#f59e0b" stroke="#78350f" strokeWidth="2.5" />
              {/* Rotating screw thread adjusting level */}
              <rect x="-8" y="42" width="16" height="32" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
              <line x1="-8" y1="52" x2="8" y2="52" stroke="#475569" strokeWidth="2" />
              <line x1="-8" y1="62" x2="8" y2="62" stroke="#475569" strokeWidth="2" />
            </g>
          ))}

          {/* Four Movement Joints (Expansion Bearings) Under the SkyPark Bridge */}
          <g transform="translate(0, 115)">
            {[180, 390, 600, 780].map((mx, idx) => (
              <g key={`joint-${idx}`} transform={`translate(${mx}, 0)`}>
                {/* Upper steel plate */}
                <rect x="-35" y="0" width="70" height="14" fill="#334155" stroke="#0f172a" strokeWidth="2" />
                {/* PTFE Sliding Teflon Bearing Pad */}
                <rect x="-28" y="14" width="56" height="18" fill="#facc15" stroke="#ca8a04" strokeWidth="2.5" />
                {/* Lower steel plate resting on Tower crown */}
                <rect x="-35" y="32" width="70" height="14" fill="#334155" stroke="#0f172a" strokeWidth="2" />
                {/* Bi-directional motion arrows */}
                <text x="0" y="65" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
                  ← 500 mm →
                </text>
              </g>
            ))}
          </g>

          {/* Movement Joint Badge */}
          <g transform="translate(560, -75)">
            <rect x="0" y="0" width="290" height="68" rx="10" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
            <text x="145" y="28" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
              4 BANTALAN SENDI GERAK
            </text>
            <text x="145" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#ffffff">
              Menara Bebas Goyang Tanpa Retak
            </text>
          </g>
        </g>

        {/* Marina Bay Sands Background Towers Swaying Slightly */}
        <g transform="translate(0, 180) scale(0.88)">
          <MarinaBaySandsComplex
            swayTower1={sway1}
            swayTower2={sway2}
            swayTower3={sway3}
            showInfinityWater={true}
          />
        </g>

        <TimeForgeTopInfoCard
          category="PEREDAM GERAK & HIDROLIK"
          title="SENDI GERAK & DONGKRAK"
          chips={[
            { label: "BANTALAN", value: "4 Sendi Ekspansi Geser", color: "#facc15" },
            { label: "TOLERANSI", value: "Goyangan Hingga 500 mm", color: "#38bdf8" },
            { label: "KOLAM RENANG", value: "500+ Dongkrak Leveling", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      <EngineerFigure x={260} footY={1705} scale={0.145} accessory="hard_hat" pose="point_forward" face="confident" />
      <EngineerFigure x={820} footY={1705} scale={0.145} accessory="hard_hat" pose="proud" face="determined" flipX={true} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: IKON REKAYASA MODERN YANG MENGUBAH DUNIA (MALAM HARI DENGAN LASER)
// ----------------------------------------------------------------------------
const Scene6NightWonderFullLegacy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Luxury boat / ferry moving across the bay from left to right
  const boatX = interpolate(frame, [0, 367], [-180, 1150], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MarinaBayTwilightBackdrop nightMode={true} />
        <MarinaBaySandsComplex
          swayTower1={0}
          swayTower2={0}
          swayTower3={0}
          showInfinityWater={true}
          showLaserBeams={true}
        />

        {/* Tourist Water Taxi / Ferry Sailing Across Marina Bay */}
        <g transform={`translate(${boatX}, 1765)`}>
          <polygon points="0,35 120,35 140,0 20,0" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="35" y="-22" width="75" height="22" rx="4" fill="#0284c7" />
          <circle cx="55" cy="-10" r="6" fill="#fef08a" />
          <circle cx="75" cy="-10" r="6" fill="#fef08a" />
          <circle cx="95" cy="-10" r="6" fill="#fef08a" />
        </g>

        {/* Milestone Achievement Badge */}
        <g transform="translate(540, 1180)">
          <rect x="-240" y="-35" width="480" height="70" rx="14" fill="#0f172a" stroke="#facc15" strokeWidth="3.5" />
          <text x="0" y="-5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#facc15">
            MAHAKARYA SIPIL DUNIA • SELESAI 2010
          </text>
          <text x="0" y="22" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#4ade80">
            Tiga Menara Miring &amp; SkyPark Menentang Gravitasi ✓
          </text>
        </g>

        <TimeForgeTopInfoCard
          category="LEGASI ARSITEKTUR DUNIA"
          title="TRIUMF REKAYASA MODERN"
          chips={[
            { label: "STATUS", value: "Ikon Global Singapura", color: "#facc15" },
            { label: "INVENTIF", value: "Struktur Gravitasi Ekstrem", color: "#38bdf8" },
            { label: "KETAHANAN", value: "Teruji Angin & Gempa", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      <EngineerFigure x={260} footY={1705} scale={0.145} accessory="hard_hat" pose="proud" face="confident" />
      <EngineerFigure x={820} footY={1705} scale={0.145} accessory="none" pose="point_forward" face="confident" flipX={true} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const MarinaBaySandsExplainer: React.FC = () => {
  const words = subtitleData.words as KineticWord[];

  return (
    <TimeForgeSceneShell
      narrationFile="audio/mbs_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="KEAJAIBAN REKAYASA MODERN"
      badgeTitle="MARINA BAY SANDS (2010)"
      bgmVolume={0.16}
      sfxLayer={
        <>
          <SceneSfxCue from={30} durationInFrames={75} sfx="stamp" volume={0.25} />
          <SceneSfxCue from={SCENE_2_START + 25} durationInFrames={120} sfx="construction" volume={0.42} />
          <SceneSfxCue from={SCENE_3_START + 90} durationInFrames={65} sfx="stamp" volume={0.28} />
          <SceneSfxCue from={SCENE_4_START + 35} durationInFrames={130} sfx="construction" volume={0.38} />
          <SceneSfxCue from={SCENE_5_START + 40} durationInFrames={80} sfx="stamp" volume={0.26} />
          <VehicleSfxCue from={SCENE_6_START + 45} durationInFrames={110} kind="car_pass" volume={0.2} />
          <SceneSfxCue from={SCENE_6_START + 240} durationInFrames={65} sfx="stamp" volume={0.22} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1MBSOverview />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2DiaphragmWallFoundation />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3LeaningTowersAtrium />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4StrandJackSkyParkLift />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5MovementJointsAndInfinityJacks />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6NightWonderFullLegacy />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
