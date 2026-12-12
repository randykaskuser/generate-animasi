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
import subtitleData from "../content/jembatan-siak/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 572; // 0..572: Di atas aliran Sungai Siak ... selembayung khas Melayu.
const SCENE_2_START = 572;
const SCENE_2_DUR = 615; // 572..1187: Membangun jembatan megah ... lapisan tanah keras di dasar sungai.
const SCENE_3_START = 1187;
const SCENE_3_DUR = 603; // 1187..1790: Sebagai urat nadi transportasi ... tetap melintas leluasa di bawahnya.
const SCENE_4_START = 1790;
const SCENE_4_DUR = 522; // 1790..2312: Kekuatan jembatan ini bertumpu ... langsung ke pilar fondasi sungai.
const SCENE_5_START = 2312;
const SCENE_5_DUR = 546; // 2312..2858: Keunikan lain jembatan ini ... getaran pilon secara waktu nyata.
const SCENE_6_START = 2858;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 2858..3380: Kini Jembatan Siak bukan sekadar ... sipil modern bangsa Indonesia.

// ----------------------------------------------------------------------------
// PROPORTIONAL ENGINEER FIGURE (Stickman scale 0.14..0.155)
// ----------------------------------------------------------------------------
const EngineerFigure: React.FC<{
  x: number;
  footY?: number;
  scale?: number;
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  accessory?: "hard_hat" | "headband" | "none";
  flipX?: boolean;
}> = ({
  x,
  footY = 1710,
  scale = 0.145,
  pose = "proud",
  face = "confident",
  accessory = "hard_hat",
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
        zIndex: 40,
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
// SHARED BACKDROP: SUNGAI SIAK & RIAU TROPICAL SKY (Full Canvas 1080x1920)
// ----------------------------------------------------------------------------
const SiakRiverBackdrop: React.FC<{
  nightMode?: boolean;
  waterLevelY?: number;
}> = ({ nightMode = false, waterLevelY = 1420 }) => {
  const frame = useCurrentFrame();
  const waveOffset = Math.sin(frame * 0.05) * 8;
  const cloudDrift = (frame * 0.4) % 1200;

  return (
    <g>
      <defs>
        <linearGradient id="siakDaySky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="55%" stopColor="#38bdf8" />
          <stop offset="85%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#fef08a" />
        </linearGradient>

        <linearGradient id="siakNightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090d16" />
          <stop offset="60%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e1b4b" />
        </linearGradient>

        {/* Sungai Siak: Iconic Dark Amber Peat-Water (Air Gambut Khas Riau) */}
        <linearGradient id="siakPeatWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={nightMode ? "#1c1917" : "#451a03"} />
          <stop offset="45%" stopColor={nightMode ? "#0c0a09" : "#291305"} />
          <stop offset="100%" stopColor={nightMode ? "#000000" : "#140702"} />
        </linearGradient>

        <radialGradient id="siakSun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fffbeb" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky Canvas */}
      <rect
        x="0"
        y="0"
        width={VIDEO_WIDTH}
        height={waterLevelY}
        fill={nightMode ? "url(#siakNightSky)" : "url(#siakDaySky)"}
      />

      {/* Tropical Morning Sun or Night Crescent Moon */}
      {!nightMode ? (
        <g>
          <circle cx="240" cy="520" r="75" fill="url(#siakSun)" />
          <circle cx="240" cy="520" r="32" fill="#fffbeb" />
        </g>
      ) : (
        <g opacity={0.9}>
          <circle cx="880" cy="480" r="34" fill="#fef08a" />
          <circle cx="894" cy="470" r="30" fill="#090d16" />
        </g>
      )}

      {/* Drifting Clouds */}
      {!nightMode && (
        <g opacity={0.65} transform={`translate(${cloudDrift - 400}, 0)`}>
          <ellipse cx="300" cy="460" rx="140" ry="28" fill="#ffffff" />
          <ellipse cx="380" cy="445" rx="90" ry="32" fill="#ffffff" />
          <ellipse cx="880" cy="510" rx="160" ry="34" fill="#ffffff" />
        </g>
      )}

      {/* Distant Lush Mangrove & Palm Forest Riverbanks */}
      <g opacity={nightMode ? 0.4 : 0.85}>
        <path
          d="M 0 1420 Q 200 1380 480 1410 Q 750 1370 1080 1420 L 1080 1440 L 0 1440 Z"
          fill={nightMode ? "#064e3b" : "#14532d"}
        />
        {/* Palm tree silhouettes on far banks */}
        {[80, 220, 890, 1010].map((px, idx) => (
          <g key={`palm-${idx}`} transform={`translate(${px}, 1370)`}>
            <line x1="0" y1="50" x2="0" y2="0" stroke="#064e3b" strokeWidth="4" />
            <path d="M 0 0 Q -25 -20 -40 -10 M 0 0 Q 25 -20 40 -10 M 0 0 Q 0 -35 0 -45" stroke="#166534" strokeWidth="3" fill="none" />
          </g>
        ))}
      </g>

      {/* Sungai Siak Water Surface (Y = 1420..1920) */}
      <rect
        x="0"
        y={waterLevelY}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT - waterLevelY}
        fill="url(#siakPeatWater)"
      />

      {/* Peat-Water Surface Shimmer Ripples */}
      <g opacity={0.35} transform={`translate(${waveOffset}, 0)`}>
        {Array.from({ length: 8 }).map((_, idx) => (
          <line
            key={`wave-${idx}`}
            x1="0"
            y1={waterLevelY + 25 + idx * 55}
            x2={VIDEO_WIDTH}
            y2={waterLevelY + 25 + idx * 55}
            stroke={nightMode ? "#38bdf8" : "#fef08a"}
            strokeWidth="2.5"
            strokeDasharray="45,35,70,25"
          />
        ))}
      </g>

      {/* Inspection Riverbank Promenade & Rails (Y = 1680..1920) */}
      <rect x="0" y="1680" width={VIDEO_WIDTH} height="240" fill="#334155" stroke="#1e293b" strokeWidth="4" />
      <rect x="0" y="1680" width={VIDEO_WIDTH} height="22" fill="#64748b" />
      <line x1="0" y1="1680" x2={VIDEO_WIDTH} y2="1680" stroke="#facc15" strokeWidth="4" strokeDasharray="30,20" />
      {/* Promenade Safety Railing */}
      {Array.from({ length: 12 }).map((_, idx) => (
        <line key={`rail-${idx}`} x1={idx * 98 + 20} y1="1640" x2={idx * 98 + 20} y2="1680" stroke="#94a3b8" strokeWidth="3.5" />
      ))}
      <line x1="0" y1="1640" x2={VIDEO_WIDTH} y2="1640" stroke="#cbd5e1" strokeWidth="4" />
    </g>
  );
};

// ----------------------------------------------------------------------------
// DETAILED JEMBATAN SIAK CABLE-STAYED STRUCTURE
// Includes Twin 80m Diamond Pylons, Traditional Selembayung Melayu Crowns,
// Diagonal Stay-Cables, 1.196m Deck Girder, River Piers, and Observation Lift!
// ----------------------------------------------------------------------------
const JembatanSiakStructure: React.FC<{
  deckY?: number;
  highlightCables?: boolean;
  highlightFoundation?: boolean;
  showLift?: boolean;
  liftProgress?: number; // 0 = at deck, 1 = at top tower
  illuminatedNight?: boolean;
}> = ({
  deckY = 1180,
  highlightCables = false,
  highlightFoundation = false,
  showLift = true,
  liftProgress = 0.5,
  illuminatedNight = false,
}) => {
  // Pylon centers: Pylon 1 = 340, Pylon 2 = 740
  // Pylon Top Y = 560 (80m high relative to river pier at Y=1420)
  const p1X = 340;
  const p2X = 740;
  const pylonTopY = 560;

  const cableColor = highlightCables ? "#facc15" : illuminatedNight ? "#38bdf8" : "#e2e8f0";
  const cableWidth = highlightCables ? 3.5 : 2;

  // Lift capsule position moving between deck (Y=1150) and observation deck (Y=630)
  const liftY = interpolate(liftProgress, [0, 1], [1150, 640]);

  return (
    <g id="jembatanSiakComplete">
      {/* 1. Heavy Reinforced Concrete River Piers (Pier 1 & Pier 2) */}
      {[p1X, p2X].map((px, idx) => (
        <g key={`pier-${idx}`}>
          {/* Pier Cap */}
          <rect
            x={px - 85}
            y={deckY + 18}
            width="170"
            height="55"
            rx="8"
            fill={highlightFoundation ? "#fbbf24" : "#475569"}
            stroke="#0f172a"
            strokeWidth="4"
          />
          {/* Submerged Pier Body into Sungai Siak */}
          <polygon
            points={`${px - 75},${deckY + 70} ${px + 75},${deckY + 70} ${px + 90},1420 ${px - 90},1420`}
            fill="#334155"
            stroke="#0f172a"
            strokeWidth="4.5"
          />
          {/* Waterline Fender Guard to protect from ship collision */}
          <rect x={px - 105} y="1395" width="210" height="30" rx="6" fill="#1e293b" stroke="#facc15" strokeWidth="2.5" />
          <line x1={px - 105} y1="1410" x2={px + 105} y2="1410" stroke="#facc15" strokeWidth="3" strokeDasharray="16,10" />
        </g>
      ))}

      {/* 2. Symmetrical Diagonal Stay-Cables (Anyaman Kabel Pancang Baja) */}
      <g id="stayCablesGroup">
        {/* Pylon 1 Stay Cables (Front Span and Back Span) */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const anchorY = pylonTopY + 50 + i * 22;
          const leftDeckX = p1X - 35 - (7 - i) * 36;
          const rightDeckX = p1X + 35 + (7 - i) * 26;
          return (
            <g key={`c1-${i}`}>
              <line x1={p1X - 18} y1={anchorY} x2={leftDeckX} y2={deckY} stroke={cableColor} strokeWidth={cableWidth} opacity={0.9} />
              <line x1={p1X + 18} y1={anchorY} x2={rightDeckX} y2={deckY} stroke={cableColor} strokeWidth={cableWidth} opacity={0.9} />
            </g>
          );
        })}

        {/* Pylon 2 Stay Cables (Front Span and Back Span) */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const anchorY = pylonTopY + 50 + i * 22;
          const leftDeckX = p2X - 35 - (7 - i) * 26;
          const rightDeckX = p2X + 35 + (7 - i) * 36;
          return (
            <g key={`c2-${i}`}>
              <line x1={p2X - 18} y1={anchorY} x2={leftDeckX} y2={deckY} stroke={cableColor} strokeWidth={cableWidth} opacity={0.9} />
              <line x1={p2X + 18} y1={anchorY} x2={rightDeckX} y2={deckY} stroke={cableColor} strokeWidth={cableWidth} opacity={0.9} />
            </g>
          );
        })}
      </g>

      {/* 3. Twin 80m Pylon Towers with Riau Architecture & Selembayung Melayu */}
      {[p1X, p2X].map((px, idx) => (
        <g key={`pylon-${idx}`}>
          {/* Lower Legs Converging (Kaki Pilon Bawah) */}
          <polygon
            points={`${px - 65},${deckY + 20} ${px - 32},${pylonTopY + 220} ${px - 14},${pylonTopY + 220} ${px - 45},${deckY + 20}`}
            fill="#e2e8f0"
            stroke="#0f172a"
            strokeWidth="4"
          />
          <polygon
            points={`${px + 65},${deckY + 20} ${px + 32},${pylonTopY + 220} ${px + 14},${pylonTopY + 220} ${px + 45},${deckY + 20}`}
            fill="#e2e8f0"
            stroke="#0f172a"
            strokeWidth="4"
          />

          {/* Lower Crossbeam (Balok Pengikat Bawah di Bawah Lantai) */}
          <rect x={px - 58} y={deckY - 10} width="116" height="24" rx="4" fill="#facc15" stroke="#78350f" strokeWidth="3" />

          {/* Upper Vertical Mast Shaft (Tiang Pilon Atas Tempat Angkur Kabel) */}
          <rect
            x={px - 28}
            y={pylonTopY + 30}
            width="56"
            height="195"
            fill={illuminatedNight ? "#f8fafc" : "#ffffff"}
            stroke="#0f172a"
            strokeWidth="4.5"
          />
          {/* Melayu Yellow Gold Center Striping */}
          <rect x={px - 8} y={pylonTopY + 35} width="16" height="185" fill="#facc15" />

          {/* Observation Deck / Sky Restaurant Capsule at 73m Level */}
          <g transform={`translate(${px}, ${pylonTopY + 65})`}>
            <ellipse cx="0" cy="0" rx="46" ry="18" fill="#1e293b" stroke="#facc15" strokeWidth="3" />
            <rect x="-42" y="-12" width="84" height="22" rx="6" fill="#0284c7" stroke="#0f172a" strokeWidth="2" opacity={0.85} />
            <text x="0" y="4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="10" fontWeight="900" fill="#fef08a">
              GARDU 73M
            </text>
          </g>

          {/* Pylon Crown Dome (Kubah Melayu & Ornamen Selembayung / Pucuk Rebung) */}
          <g transform={`translate(${px}, ${pylonTopY})`}>
            {/* Crown Base Pedestal */}
            <rect x="-34" y="0" width="68" height="28" rx="6" fill="#047857" stroke="#064e3b" strokeWidth="3" />
            <rect x="-30" y="4" width="60" height="20" fill="#facc15" />

            {/* Traditional Melayu Roof Finial / Selembayung Horns */}
            {/* Left Wing Horn Horn */}
            <path
              d="M -22 10 Q -45 -15 -62 -38 Q -50 -25 -32 -8 Z"
              fill="#facc15"
              stroke="#854d0e"
              strokeWidth="2.5"
            />
            {/* Right Wing Horn */}
            <path
              d="M 22 10 Q 45 -15 62 -38 Q 50 -25 32 -8 Z"
              fill="#facc15"
              stroke="#854d0e"
              strokeWidth="2.5"
            />
            {/* Central Pucuk Rebung Needle */}
            <polygon points="-8,8 0,-32 8,8" fill="#facc15" stroke="#78350f" strokeWidth="2.5" />
            <circle cx="0" cy="-35" r="5" fill="#047857" stroke="#facc15" strokeWidth="1.5" />
          </g>

          {/* Glass Observation Lift Guide Rail & Moving Capsule */}
          {showLift && (
            <g id={`liftShaft-${idx}`}>
              <line x1={px + 28} y1={deckY} x2={px + 28} y2={pylonTopY + 70} stroke="#475569" strokeWidth="3" />
              {/* Lift Capsule */}
              <g transform={`translate(${px + 20}, ${liftY})`}>
                <rect x="0" y="0" width="22" height="34" rx="6" fill="#0284c7" stroke="#facc15" strokeWidth="2" />
                <rect x="3" y="4" width="16" height="18" rx="3" fill="#e0f2fe" opacity={0.9} />
                <circle cx="11" cy="27" r="3" fill="#ef4444" />
              </g>
            </g>
          )}
        </g>
      ))}

      {/* 4. Continuous Steel-Concrete Girder Road Deck (1.196m Total Crossing) */}
      <g id="bridgeRoadDeck">
        {/* Main Deck Truss Girder Thickness */}
        <rect x="0" y={deckY} width={VIDEO_WIDTH} height="32" rx="4" fill="#0f172a" stroke="#334155" strokeWidth="3" />
        {/* Asphalt Road Surface */}
        <rect x="0" y={deckY + 4} width={VIDEO_WIDTH} height="12" fill="#1e293b" />
        {/* Yellow Safety Curb & Crash Barrier */}
        <line x1="0" y1={deckY} x2={VIDEO_WIDTH} y2={deckY} stroke="#facc15" strokeWidth="4" />
        <line x1="0" y1={deckY + 16} x2={VIDEO_WIDTH} y2={deckY + 16} stroke="#facc15" strokeWidth="2" strokeDasharray="24,18" />

        {/* Passing Bridge Traffic Vehicles */}
        <g id="bridgeTraffic">
          {/* White Sedan moving right */}
          <rect x="210" y={deckY - 14} width="48" height="14" rx="3" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.5" />
          <polygon points={`218,${deckY - 14} 225,${deckY - 22} 245,${deckY - 22} 252,${deckY - 14}`} fill="#38bdf8" stroke="#0f172a" strokeWidth="1" />
          {/* Red Truck moving left */}
          <rect x="520" y={deckY - 24} width="72" height="24" rx="3" fill="#dc2626" stroke="#0f172a" strokeWidth="2" />
          <rect x="520" y={deckY - 32} width="28" height="32" rx="4" fill="#b91c1c" stroke="#0f172a" strokeWidth="2" />
        </g>
      </g>
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: OVERVIEW JEMBATAN SIAK & SELEMBAYUNG MELAYU (0..572)
// ----------------------------------------------------------------------------
const Scene1SiakBridgeOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Smooth lift ride upward
  const liftProg = interpolate(frame, [0, 500], [0.1, 0.95], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <SiakRiverBackdrop nightMode={false} />
        <JembatanSiakStructure liftProgress={liftProg} />
      </svg>

      {/* Chief Civil Engineer Standing on Riverbank with Hardhat & Blueprint */}
      <EngineerFigure x={140} footY={1680} scale={0.145} pose="proud" face="confident" />
      <EngineerFigure x={860} footY={1680} scale={0.14} pose="point_forward" face="determined" flipX={true} />

      {/* Z-Top SVG Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="IKON INFRASTRUKTUR NUSANTARA"
          title="JEMBATAN SIAK (2002–2007)"
          chips={[
            { label: "PANJANG TOTAL", value: "1.196 METER", color: "#38bdf8" },
            { label: "TINGGI PILON", value: "80 METER", color: "#facc15" },
            { label: "ARSITEKTUR", value: "SELEMBAYUNG RIAU", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: TANTANGAN FONDASI DI SUNGAI TERDALAM INDONESIA (572..1187)
// ----------------------------------------------------------------------------
const Scene2DeepestRiverFoundation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Piling hammer driving steel casing downward with rhythmic bounce
  const hammerDrop = (frame % 30 < 6) ? 14 : 0;
  const pileDepthProgress = interpolate(frame, [0, 600], [0, 1], { extrapolateRight: "clamp" });
  const casingTipY = 1620 + pileDepthProgress * 150;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        {/* Riverbank and Geological Soil Cutaway View */}
        <SiakRiverBackdrop nightMode={false} waterLevelY={820} />

        {/* Geological Cutaway of Riverbed Stratigraphy below Y=820 */}
        <g id="geologicalCutaway">
          {/* Sungai Siak Deep Water Column (20-30 Meters Depth) */}
          <rect x="0" y="820" width={VIDEO_WIDTH} height="440" fill="#291305" opacity={0.9} />
          {/* Water Depth Indicator Banner */}
          <line x1="120" y1="840" x2="120" y2="1240" stroke="#facc15" strokeWidth="4" />
          <polygon points="112,845 120,830 128,845" fill="#facc15" />
          <polygon points="112,1235 120,1250 128,1235" fill="#facc15" />
          <rect x="135" y="1010" width="280" height="52" rx="8" fill="#0f172a" stroke="#facc15" strokeWidth="2.5" />
          <text x="275" y="1042" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef08a">
            KEDALAMAN AIR: 20–30 METER
          </text>

          {/* Soft Organic Riverbed Silt/Mud Stratum (Lumpur Lunak Gambut) */}
          <rect x="0" y="1260" width={VIDEO_WIDTH} height="280" fill="#713f12" stroke="#451a03" strokeWidth="3" />
          <text x="275" y="1390" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fed7aa">
            LAPISAN LUMPUR SUNGAI LUNAK (25 M)
          </text>

          {/* Hard Dense Bearing Sand/Rock Layer (Tanah Keras Daya Dukung Tinggi) */}
          <rect x="0" y="1540" width={VIDEO_WIDTH} height="380" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
          <line x1="0" y1="1540" x2={VIDEO_WIDTH} y2="1540" stroke="#22c55e" strokeWidth="4" />
          <text x="275" y="1610" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
            LAPISAN TANAH KERAS (DAYA DUKUNG AKHIR)
          </text>
        </g>

        {/* Heavy Floating Piling Barge (Ponton Pancang Terapung) on Water */}
        <g id="pilingBarge" transform="translate(480, 740)">
          {/* Steel Hull Barge */}
          <polygon points="20,80 500,80 480,130 40,130" fill="#475569" stroke="#0f172a" strokeWidth="4" />
          <rect x="60" y="55" width="110" height="30" rx="4" fill="#334155" stroke="#0f172a" strokeWidth="2" />
          <text x="115" y="75" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#f8fafc">
            PONTON PANCANG
          </text>

          {/* Piling Derrick Crane Mast */}
          <polygon points="270,80 300,-280 320,-280 350,80" fill="#f59e0b" stroke="#78350f" strokeWidth="4" />
          <line x1="285" y1="20" x2="335" y2="-180" stroke="#78350f" strokeWidth="3" />
          <line x1="335" y1="20" x2="285" y2="-180" stroke="#78350f" strokeWidth="3" />

          {/* Hydraulic Impact Hammer Assembly */}
          <g transform={`translate(285, ${-180 + hammerDrop})`}>
            <rect x="0" y="0" width="50" height="75" rx="6" fill="#dc2626" stroke="#0f172a" strokeWidth="3" />
            <text x="25" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#ffffff">
              HAMMER
            </text>
          </g>

          {/* Massive Steel Pipe Piles (Diameter 1.2m Casing) Penetrating Deep Bed */}
          {[275, 335].map((pipeX, idx) => (
            <g key={`pipe-${idx}`}>
              <rect
                x={pipeX - 16}
                y="5"
                width="32"
                height={casingTipY - 740}
                fill="#94a3b8"
                stroke="#0f172a"
                strokeWidth="3"
              />
              {/* Friction ridges */}
              {Array.from({ length: 8 }).map((_, rIdx) => (
                <line
                  key={`fr-${rIdx}`}
                  x1={pipeX - 16}
                  y1={120 + rIdx * 80}
                  x2={pipeX + 16}
                  y2={120 + rIdx * 80}
                  stroke="#475569"
                  strokeWidth="2.5"
                />
              ))}
            </g>
          ))}
        </g>
      </svg>

      {/* Geotechnical Engineer on riverbank checking pile driving log */}
      <EngineerFigure x={820} footY={1710} scale={0.145} pose="proud" face="determined" flipX={true} />

      {/* Z-Top SVG Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TANTANGAN GEOTEKNIK EKSTREM"
          title="FONDASI DI DASAR SUNGAI TERDALAM"
          chips={[
            { label: "KEDALAMAN AIR", value: "20–30 METER", color: "#facc15" },
            { label: "PIPA BAJA", value: "DIAMETER 1,2 M", color: "#38bdf8" },
            { label: "LAPISAN KERAS", value: "PENETRASI > 50 M", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: RUANG BEBAS NAVIGASI 23 METER UNTUK TANKER MINYAK (1187..1790)
// ----------------------------------------------------------------------------
const Scene3VerticalClearanceTanker: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Large Oil Tanker sailing right through the center navigation span
  const tankerX = interpolate(frame, [0, 600], [-350, 650], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <SiakRiverBackdrop nightMode={false} waterLevelY={1360} />
        <JembatanSiakStructure deckY={1050} />

        {/* 23m Vertical Clearance Dimension Gauge between Water & Deck */}
        <g id="clearanceGauge" transform="translate(540, 1050)">
          {/* Vertical measurement arrow (Deck Y=1050 down to Water Y=1360 = 310px) */}
          <line x1="0" y1="25" x2="0" y2="305" stroke="#facc15" strokeWidth="4.5" />
          <polygon points="-8,35 0,15 8,35" fill="#facc15" />
          <polygon points="-8,295 0,315 8,295" fill="#facc15" />

          {/* Clearance Badge */}
          <rect x="-175" y="130" width="350" height="54" rx="10" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="163" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef08a">
            ↕ CLEARANCE 23 M (PASANG TERTINGGI)
          </text>
        </g>

        {/* Large Oil Tanker (Kapal Tanker Minyak Riau) passing safely underneath */}
        <g id="oilTankerShip" transform={`translate(${tankerX}, 1280)`}>
          {/* Ship Wake Wave */}
          <ellipse cx="260" cy="85" rx="180" ry="14" fill="rgba(255,255,255,0.4)" />

          {/* Red/Black Tanker Steel Hull */}
          <path d="M 0 50 L 320 50 L 360 20 L 390 20 L 410 50 L 390 85 L 30 85 Z" fill="#b91c1c" stroke="#0f172a" strokeWidth="4" />
          <rect x="40" y="25" width="270" height="25" fill="#1e293b" />
          {/* Tanker Pipe Manifolds & Oil Storage Domes */}
          {[90, 160, 230].map((mx, idx) => (
            <ellipse key={`tk-${idx}`} cx={mx} cy="32" rx="24" ry="10" fill="#64748b" stroke="#334155" strokeWidth="2" />
          ))}
          {/* Bridge Superstructure & Funnel on Stern */}
          <rect x="45" y="-30" width="60" height="55" rx="4" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
          <rect x="55" y="-18" width="40" height="12" fill="#38bdf8" />
          <polygon points="50,-30 65,-55 80,-55 75,-30" fill="#dc2626" stroke="#0f172a" strokeWidth="2" />

          {/* Tanker Name Tag */}
          <text x="200" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#fef08a">
            RIAU PETROLEUM CARRIER
          </text>
        </g>
      </svg>

      {/* Port Marine Inspector on walkway */}
      <EngineerFigure x={860} footY={1710} scale={0.145} pose="point_forward" face="confident" flipX={true} />

      {/* Z-Top SVG Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="NAVIGASI URAT NADI SUNGAI"
          title="RUANG BEBAS VERTIKAL 23 METER"
          chips={[
            { label: "RUANG BEBAS", value: "23 METER (HWL)", color: "#facc15" },
            { label: "KAPASITAS KAPAL", value: "TANKER & TONKANG", color: "#38bdf8" },
            { label: "LEBAR BENTANG", value: "LELUASA DI TENGAH", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: SISTEM KABEL PANCANG & DISTRIBUSI BEBAN EKSTREM (1790..2312)
// ----------------------------------------------------------------------------
const Scene4CableStayedForceDistribution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Pulsing tensile load arrows along cables
  const pulse = Math.sin(frame * 0.15) * 0.2 + 0.8;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <SiakRiverBackdrop nightMode={false} />
        <JembatanSiakStructure highlightCables={true} />

        {/* Tensile Vector Arrows along Stay-Cables */}
        <g id="forceVectors" opacity={pulse}>
          {/* Tension load vectors flowing up to Pylon 1 */}
          <line x1="220" y1="1170" x2="310" y2="760" stroke="#facc15" strokeWidth="5" strokeDasharray="14,10" />
          <line x1="460" y1="1170" x2="365" y2="760" stroke="#facc15" strokeWidth="5" strokeDasharray="14,10" />

          {/* Tension load vectors flowing up to Pylon 2 */}
          <line x1="620" y1="1170" x2="715" y2="760" stroke="#facc15" strokeWidth="5" strokeDasharray="14,10" />
          <line x1="860" y1="1170" x2="765" y2="760" stroke="#facc15" strokeWidth="5" strokeDasharray="14,10" />

          {/* Compression Vectors down Pylon to River Foundation */}
          <line x1="340" y1="780" x2="340" y2="1360" stroke="#22c55e" strokeWidth="6" strokeDasharray="16,8" />
          <line x1="740" y1="780" x2="740" y2="1360" stroke="#22c55e" strokeWidth="6" strokeDasharray="16,8" />
        </g>

        {/* Structural Load Flow Annotation Box */}
        <g transform="translate(290, 890)">
          <rect x="0" y="0" width="500" height="74" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="250" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef08a">
            DISTRIBUSI TEGANGAN KABEL PANCANG
          </text>
          <text x="250" y="58" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#cbd5e1">
            Beban Lantai → Tarik Kabel Baja → Tekan Pilon → Fondasi Sungai
          </text>
        </g>
      </svg>

      {/* Structural Engineer Analyzing Vector Loads */}
      <EngineerFigure x={130} footY={1680} scale={0.145} pose="proud" face="determined" />
      <EngineerFigure x={870} footY={1680} scale={0.14} pose="point_forward" face="confident" flipX={true} />

      {/* Z-Top SVG Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="REKAYASA KABEL PANCANG MODERN"
          title="DISTRIBUSI BEBAN & KEKUATAN TARIK"
          chips={[
            { label: "TIPE STRUKTUR", value: "CABLE-STAYED", color: "#38bdf8" },
            { label: "LEBAR LANTAI", value: "16,95 METER", color: "#facc15" },
            { label: "BEBAN DINAMIS", value: "ANGIN & GEMPA", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: LIFT WISATA PILON & PEMANTAUAN SENSOR SHMS (2312..2858)
// ----------------------------------------------------------------------------
const Scene5ObservationLiftAndSensors: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Lift riding dynamically to 73m observation deck
  const liftCycle = (frame % 180) / 180;
  const currentLiftProgress = Math.sin(liftCycle * Math.PI);

  // Digital sensor readings fluctuating realistically
  const cableTensionKN = Math.round(2450 + Math.sin(frame * 0.2) * 45);
  const windSpeedKmh = Math.round(28 + Math.cos(frame * 0.15) * 6);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <SiakRiverBackdrop nightMode={false} />
        <JembatanSiakStructure liftProgress={currentLiftProgress} showLift={true} />

        {/* Real-Time Structural Health Monitoring System (SHMS) Interface Box */}
        <g id="shmsDashboard" transform="translate(100, 780)">
          {/* Main Monitor Bezel */}
          <rect x="0" y="0" width="460" height="230" rx="16" fill="rgba(15, 23, 42, 0.96)" stroke="#0284c7" strokeWidth="4" />
          <rect x="15" y="15" width="430" height="38" rx="8" fill="#0369a1" />
          <text x="230" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#f8fafc">
            SISTEM SENSOR KESEHATAN STRUKTUR (SHMS)
          </text>

          {/* Sensor 1: Cable Load Cell Sensor */}
          <g transform="translate(30, 75)">
            <rect x="0" y="0" width="185" height="65" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
            <text x="12" y="24" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="800" fill="#94a3b8">
              TEGANGAN KABEL #04
            </text>
            <text x="12" y="52" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#38bdf8">
              {cableTensionKN} kN
            </text>
          </g>

          {/* Sensor 2: Pylon Anemometer Wind Velocity */}
          <g transform="translate(245, 75)">
            <rect x="0" y="0" width="185" height="65" rx="8" fill="#1e293b" stroke="#22c55e" strokeWidth="2" />
            <text x="12" y="24" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="800" fill="#94a3b8">
              KECEPATAN ANGIN PILON
            </text>
            <text x="12" y="52" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#4ade80">
              {windSpeedKmh} km/jam
            </text>
          </g>

          {/* Lift Status Indicator */}
          <g transform="translate(30, 155)">
            <rect x="0" y="0" width="400" height="52" rx="8" fill="#1e293b" stroke="#facc15" strokeWidth="2" />
            <circle cx="25" cy="26" r="8" fill="#22c55e" />
            <text x="45" y="32" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#fef08a">
              STATUS LIFT PILON: BEROPERASI AKTIF (KETINGGIAN 73 M)
            </text>
          </g>
        </g>
      </svg>

      {/* Maintenance Engineer with Diagnostic Tablet */}
      <EngineerFigure x={760} footY={1710} scale={0.145} pose="proud" face="determined" flipX={true} />

      {/* Z-Top SVG Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="FITUR UNIK & PEMELIHARAAN CERDAS"
          title="LIFT WISATA 73M & SENSOR WAKTU NYATA"
          chips={[
            { label: "LIFT PILON", value: "RESTO & GARDU PANDANG", color: "#facc15" },
            { label: "SENSOR KABEL", value: "LOAD CELL REAL-TIME", color: "#38bdf8" },
            { label: "MONITORING", value: "KEANDALAN JANGKA PANJANG", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: CAHAYA MALAM, WARISAN SULTAN & KEBANGGAAN RIAU (2858..3380)
// ----------------------------------------------------------------------------
const Scene6NightIlluminationLegacy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Floating reflection rays on dark river water
  const glowPulse = Math.sin(frame * 0.08) * 0.15 + 0.85;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <SiakRiverBackdrop nightMode={true} />
        <JembatanSiakStructure illuminatedNight={true} liftProgress={0.8} />

        {/* Golden & Blue Architectural Lighting Beams Reflecting on Sungai Siak */}
        <g id="nightLightRays" opacity={glowPulse}>
          {/* Pylon 1 Golden Floodlight */}
          <polygon points="340,560 210,1420 470,1420" fill="url(#pylonGoldBeam)" opacity={0.35} />
          {/* Pylon 2 Cyan Floodlight */}
          <polygon points="740,560 610,1420 870,1420" fill="url(#pylonCyanBeam)" opacity={0.35} />
        </g>

        {/* Gradients for Night Floodlights */}
        <defs>
          <linearGradient id="pylonGoldBeam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#facc15" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="pylonCyanBeam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Commemorative Plaque on Promenade */}
        <g transform="translate(340, 1540)">
          <rect x="0" y="0" width="400" height="74" rx="12" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="200" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef08a">
            KEMAJUAN PERADABAN RIAU
          </text>
          <text x="200" y="58" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#93c5fd">
            Harmoni Warisan Melayu &amp; Keberanian Rekayasa Sipil
          </text>
        </g>
      </svg>

      {/* Proud Citizen & Engineer on Promenade looking up at the illuminated bridge */}
      <EngineerFigure x={220} footY={1710} scale={0.145} pose="point_forward" face="confident" />
      <EngineerFigure x={820} footY={1710} scale={0.145} pose="proud" face="confident" flipX={true} />

      {/* Z-Top SVG Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="WARISAN SEJARAH & KEBANGGAAN BANGSA"
          title="SIMBOL KEMAKMURAN NEGERI ISTANA"
          chips={[
            { label: "KONEKTIVITAS", value: "MENGHAPUS ISOLASI FERI", color: "#38bdf8" },
            { label: "WARISAN", value: "MARWAH SULTANAH LATIFAH", color: "#facc15" },
            { label: "MAHAKARYA", value: "SIPIL MODERN NUSANTARA", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const JembatanSiakExplainer: React.FC = () => {
  const words = subtitleData.words as KineticWord[];

  return (
    <TimeForgeSceneShell
      narrationFile="audio/siak_bridge_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="IKON INFRASTRUKTUR NUSANTARA"
      badgeTitle="JEMBATAN SIAK (2007)"
      bgmVolume={0.16}
      sfxLayer={
        <>
          <SceneSfxCue from={25} durationInFrames={70} sfx="stamp" volume={0.22} />
          <SceneSfxCue from={SCENE_2_START + 30} durationInFrames={120} sfx="construction" volume={0.4} />
          <VehicleSfxCue from={SCENE_3_START + 40} durationInFrames={110} kind="car_pass" volume={0.22} />
          <SceneSfxCue from={SCENE_4_START + 30} durationInFrames={70} sfx="stamp" volume={0.24} />
          <SceneSfxCue from={SCENE_5_START + 35} durationInFrames={75} sfx="stamp" volume={0.25} />
          <VehicleSfxCue from={SCENE_6_START + 40} durationInFrames={100} kind="car_pass" volume={0.2} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1SiakBridgeOverview />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2DeepestRiverFoundation />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3VerticalClearanceTanker />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4CableStayedForceDistribution />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5ObservationLiftAndSensors />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6NightIlluminationLegacy />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
