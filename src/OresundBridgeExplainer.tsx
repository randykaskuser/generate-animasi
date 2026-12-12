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
import subtitlesData from "../content/oresund-bridge/subtitles.json";

export const VIDEO_FPS = subtitlesData.fps; // 30
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.durationFrames; // 2916 frames (96.70s)

// Exact narration pause midpoints locked from content/oresund-bridge/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 694; // 0..694: Jalur 3-in-1 Penghubung Denmark & Swedia (1995–2000, 16 KM)
const SCENE_2_START = 694;
const SCENE_2_DUR = 651; // 694..1345: Alasan Teknis — Bandara Kopenhagen & Arus Es Laut Baltik
const SCENE_3_START = 1345;
const SCENE_3_DUR = 568; // 1345..1913: Pulau Buatan Peberholm (4 KM) & Terowongan Drogden (4 KM)
const SCENE_4_START = 1913;
const SCENE_4_DUR = 567; // 1913..2480: Struktur Dek Ganda (Tol Atas + Rel Kereta Bawah) & Uji Badai
const SCENE_5_START = 2480;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 2480..2916: Senja Skandinavia & Pemeliharaan Terpadu

// ----------------------------------------------------------------------------
// PROPORTIONAL NORDIC ENGINEER / TRAVELER FIGURE (Stickman scale 0.138..0.152)
// ----------------------------------------------------------------------------
interface OresundFigureProps {
  x: number;
  footY?: number;
  scale?: number;
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  accessory?: "hard_hat" | "headband" | "none";
  flipX?: boolean;
  zIndex?: number;
}

const OresundFigure: React.FC<OresundFigureProps> = ({
  x,
  footY = 1708,
  scale = 0.146,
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
// AUTHENTIC REAL-LIFE ØRESUND CABLE-STAYED BRIDGE ARCHITECTURE
// Twin 204m Concrete H-Pylons, Harp Stay Cables & Dark Steel Double-Deck Truss
// ----------------------------------------------------------------------------
const OresundBridgeStructure: React.FC<{
  deckY?: number;
  waterY?: number;
  sunsetMode?: boolean;
  beaconPulse?: number;
}> = ({ deckY = 1140, waterY = 1355, sunsetMode = false, beaconPulse = 0.85 }) => {
  const pylonColor = sunsetMode ? "#fef3c7" : "#e2e8f0";
  const pylonStroke = sunsetMode ? "#78350f" : "#334155";
  const cableColor = sunsetMode ? "#fde047" : "#cbd5e1";

  const leftPylonX = 295;
  const rightPylonX = 765;
  const pylonTopY = deckY - 375;

  return (
    <g id="oresundBridgeArchitecture">
      {/* 1. HARP-PATTERN PARALLEL DIAGONAL STAY CABLES */}
      {[leftPylonX, rightPylonX].map((px, pi) => (
        <g key={`cables-${pi}`} stroke={cableColor} strokeWidth="2.8" opacity={sunsetMode ? 0.88 : 0.82}>
          {[0, 1, 2, 3, 4, 5].map((ci) => {
            const anchorY = pylonTopY + 38 + ci * 36;
            const spanOffset = 52 + ci * 38;
            return (
              <g key={`cb-${pi}-${ci}`}>
                <line x1={px - 10} y1={anchorY} x2={px - spanOffset} y2={deckY} />
                <line x1={px + 10} y1={anchorY} x2={px + spanOffset} y2={deckY} />
              </g>
            );
          })}
        </g>
      ))}

      {/* 2. TWIN ICONIC 204-METER CONCRETE "H"-SHAPED PYLONS */}
      {[leftPylonX, rightPylonX].map((px, i) => (
        <g key={`pylon-${i}`} transform={`translate(${px}, 0)`}>
          {/* Heavy Marine Concrete Caisson Pier Footing in Water */}
          <rect x="-36" y={waterY - 22} width="72" height="44" rx="5" fill="#475569" stroke="#0f172a" strokeWidth="3" />
          {/* Twin Tapering High-Rise Concrete Legs */}
          <polygon
            points={`-26,${waterY - 20} -8,${waterY - 20} -5,${pylonTopY} -16,${pylonTopY}`}
            fill={pylonColor}
            stroke={pylonStroke}
            strokeWidth="3"
          />
          <polygon
            points={`8,${waterY - 20} 26,${waterY - 20} 16,${pylonTopY} 5,${pylonTopY}`}
            fill={pylonColor}
            stroke={pylonStroke}
            strokeWidth="3"
          />
          {/* Lower Deck Cross-Beam & Upper H-Tie Beam */}
          <rect x="-24" y={deckY + 46} width="48" height="16" fill={pylonColor} stroke={pylonStroke} strokeWidth="2.5" />
          <rect x="-18" y={pylonTopY + 120} width="36" height="14" fill={pylonColor} stroke={pylonStroke} strokeWidth="2.5" />
          {/* Red Aviation Obstruction Beacon Atop 204m Pylon */}
          <circle cx="0" cy={pylonTopY - 8} r="5.5" fill="#ef4444" opacity={beaconPulse} />
          <circle cx="0" cy={pylonTopY - 8} r="14" fill="#ef4444" opacity={beaconPulse * 0.28} />
        </g>
      ))}

      {/* 3. ICONIC DOUBLE-DECK WARREN STEEL TRUSS GIRDER (UPPER HIGHWAY + LOWER RAIL) */}
      <g id="oresundDoubleDeck">
        {/* Upper 4-Lane Highway Deck (E20 Motorway) */}
        <rect x="0" y={deckY - 10} width={VIDEO_WIDTH} height="16" fill="#64748b" stroke="#0f172a" strokeWidth="2.5" />
        {/* Lower 2-Track High-Speed Railway Deck */}
        <rect x="0" y={deckY + 38} width={VIDEO_WIDTH} height="14" fill="#334155" stroke="#0f172a" strokeWidth="2.5" />
        {/* Signature Dark Steel Diagonal Warren Truss Webbing Between Decks */}
        {Array.from({ length: 18 }).map((_, i) => {
          const x0 = i * 60;
          return (
            <g key={`wt-${i}`} stroke={sunsetMode ? "#cbd5e1" : "#1e293b"} strokeWidth="3.5" opacity="0.88">
              <line x1={x0} y1={deckY + 6} x2={x0 + 30} y2={deckY + 38} />
              <line x1={x0 + 30} y1={deckY + 38} x2={x0 + 60} y2={deckY + 6} />
            </g>
          );
        })}
      </g>
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: JALUR 3-IN-1 PENGHUBUNG DENMARK & SWEDIA (1995–2000, 16 KM) (0..694)
// ----------------------------------------------------------------------------
const Scene1PenghubungDuaNegara: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const countryPop = spring({ frame: Math.max(0, frame - 58), fps, config: { damping: 14, stiffness: 120 } });

  // Sleek European Car on Upper Highway + Express Train on Lower Deck Moving Strictly FORWARD Left -> Right!
  const carX = interpolate(frame, [20, 420], [-180, 1240], { extrapolateRight: "clamp" });
  const trainX = interpolate(frame, [80, 560], [-340, 1240], { extrapolateRight: "clamp" });
  const waveShift = Math.sin(frame * 0.08) * 12;
  const beaconPulse = 0.5 + 0.5 * Math.sin(frame * 0.22);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="nordicDaySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="58%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#e0f2fe" />
          </linearGradient>

          <linearGradient id="oresundStraitSea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="55%" stopColor="#0c4a6e" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>
        </defs>

        {/* 1. Crisp Scandinavian Maritime Sky & Øresund Strait Waters */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1360" fill="url(#nordicDaySky)" />
        <rect x="0" y="1355" width={VIDEO_WIDTH} height="345" fill="url(#oresundStraitSea)" />

        {/* Shimmering Baltic Sea Waves */}
        {[1395, 1455, 1525, 1605].map((wy, i) => (
          <g key={`sw-${i}`} transform={`translate(${i % 2 === 0 ? waveShift : -waveShift}, 0)`} opacity="0.32">
            <line x1="60" y1={wy} x2="260" y2={wy} stroke="#7dd3fc" strokeWidth="4" strokeLinecap="round" />
            <line x1="420" y1={wy + 6} x2="670" y2={wy + 6} stroke="#bae6fd" strokeWidth="4" strokeLinecap="round" />
            <line x1="810" y1={wy - 4} x2="1010" y2={wy - 4} stroke="#7dd3fc" strokeWidth="4" strokeLinecap="round" />
          </g>
        ))}

        {/* 2. AUTHENTIC ØRESUND BRIDGE WITH 204m TWIN H-PYLONS */}
        <OresundBridgeStructure deckY={1140} waterY={1355} beaconPulse={beaconPulse} />

        {/* Forward-Moving Highway Car on Upper Deck (Y = 1106) */}
        <g transform={`translate(${carX}, 1106)`}>
          <path d="M 8 24 L 16 10 L 58 10 L 74 20 L 88 22 L 88 28 L 8 28 Z" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
          <rect x="22" y="13" width="32" height="9" rx="2" fill="#bae6fd" />
          <circle cx="24" cy="28" r="6" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="72" cy="28" r="6" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
        </g>

        {/* Forward-Moving Øresundståg Train Inside Lower Railway Deck (Y = 1152) */}
        <g transform={`translate(${trainX}, 1152)`}>
          <path d="M 0 2 L 220 2 Q 242 4 250 18 L 250 24 L 0 24 Z" fill="#f8fafc" stroke="#1e293b" strokeWidth="2" />
          <rect x="0" y="15" width="246" height="5" fill="#0284c7" />
          {[16, 54, 92, 130, 168].map((wx, i) => (
            <rect key={`tw-${i}`} x={wx} y="6" width="24" height="7" rx="1.5" fill="#fef08a" />
          ))}
        </g>

        {/* 3. COUNTRY ENDPOINT CALLOUTS (Pops Cleanly AFTER Cover Title Docks @ frame 58+) */}
        <g transform={`translate(205, 585) scale(${countryPop})`} opacity={countryPop}>
          <rect x="-145" y="-32" width="290" height="64" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            🇸🇪 MALMÖ, SWEDIA
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#bae6fd">
            Jembatan Kabel Pancang 7,8 KM
          </text>
        </g>

        <g transform={`translate(875, 585) scale(${countryPop})`} opacity={countryPop}>
          <rect x="-150" y="-32" width="300" height="64" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
            🇩🇰 KOPENHAGEN, DENMARK
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#4ade80">
            Pulau 4 KM + Terowongan 4 KM
          </text>
        </g>

        {/* 3-in-1 Summary Pill Safely ABOVE All Stickman Heads (@ Y = 1472) */}
        <g transform="translate(540, 1472)">
          <rect x="-365" y="-23" width="730" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            TOTAL 16 KM • JEMBATAN 7,8 KM + PULAU PEBERHOLM 4 KM + TEROWONGAN 4 KM
          </text>
        </g>

        {/* 4. Foreground Maritime Viewing Promenade (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="DENMARK – SWEDIA • 16 KM"
          title="JEMBATAN ØRESUND"
          chips={[
            { label: "Konstruksi", value: "1995 – 2000", color: "#facc15" },
            { label: "Tinggi Pilon", value: "204 Meter", color: "#38bdf8" },
            { label: "Konsep Unik", value: "Jembatan + Pulau + Tunnel", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Nordic Civil Engineers Surveying the Strait */}
      <OresundFigure x={140} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <OresundFigure x={300} footY={1708} scale={0.148} pose="proud" face="confident" accessory="hard_hat" />
      <OresundFigure x={465} footY={1708} scale={0.145} pose="point_forward" face="confident" accessory="none" />
      <OresundFigure x={640} footY={1708} scale={0.148} pose="proud" face="determined" accessory="hard_hat" flipX />
      <OresundFigure x={805} footY={1708} scale={0.148} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <OresundFigure x={945} footY={1708} scale={0.145} pose="proud" face="confident" accessory="none" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: ALASAN TEKNIS — BANDARA KOPENHAGEN & ARUS ES LAUT BALTIK (694..1345)
// ----------------------------------------------------------------------------
const Scene2AlasanTerowongan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Commercial Jetliner Descending/Taking Off FORWARD Left -> Right Over Submerged Drogden Tunnel!
  const jetX = interpolate(frame, [20, 440], [-180, 1240], { extrapolateRight: "clamp" });
  const jetY = interpolate(frame, [20, 440], [835, 650], { extrapolateRight: "clamp" });
  // Baltic Ice Floes Drifting Smoothly Over the Submerged Tunnel!
  const iceDrift = (frame * 1.9) % 240;
  const warnPulse = 0.55 + 0.45 * Math.sin(frame * 0.22);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="aviationSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>

          <linearGradient id="balticWaterGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>
        </defs>

        {/* 1. Aviation Approach Sky Over Copenhagen Coast (Y = 0..1070) */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1075" fill="url(#aviationSkyGrad)" />

        {/* Red Dashed "HYPOTHETICAL 204m PYLON HAZARD" Ghost Outline Showing Collision Risk! */}
        <g id="ghostPylonHazard" transform="translate(525, 1070)" opacity={0.45 + 0.35 * warnPulse}>
          <polygon points="-24,0 -8,0 -5,-325 -15,-325" fill="none" stroke="#ef4444" strokeWidth="4" strokeDasharray="10 6" />
          <polygon points="8,0 24,0 15,-325 5,-325" fill="none" stroke="#ef4444" strokeWidth="4" strokeDasharray="10 6" />
          {/* Big Red Cross Indicating Pylon Prohibited Near Copenhagen Airport */}
          <line x1="-48" y1="-265" x2="48" y2="-165" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" />
          <line x1="48" y1="-265" x2="-48" y2="-165" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" />
        </g>

        {/* Flight Corridor Safe Trajectory Line + Forward-Flying Commercial Jetliner */}
        <line x1="40" y1="845" x2="1040" y2="630" stroke="#4ade80" strokeWidth="3.5" strokeDasharray="14 10" opacity="0.7" />
        <g transform={`translate(${jetX}, ${jetY}) rotate(-11) scale(0.9)`}>
          <polygon points="-92,-4 -120,-48 -90,-48 -68,-4" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
          <path d="M -100 -6 L 76 -14 Q 112 -12 122 2 Q 110 12 70 12 L -100 8 Z" fill="#f8fafc" stroke="#334155" strokeWidth="2.8" />
          <line x1="-82" y1="2" x2="76" y2="2" stroke="#0284c7" strokeWidth="4" />
          <polygon points="86,-10 106,-6 100,0 82,-2" fill="#0f172a" />
          <polygon points="-22,2 32,2 -14,26 -46,24" fill="#cbd5e1" stroke="#475569" strokeWidth="2.5" />
        </g>

        {/* Copenhagen Airport Runway & Control Tower Silhouette on Far Right Coast */}
        <g transform="translate(865, 1020)">
          <rect x="0" y="20" width="215" height="35" fill="#334155" stroke="#0f172a" strokeWidth="3" />
          <rect x="135" y="-65" width="16" height="85" fill="#e2e8f0" stroke="#334155" strokeWidth="2.5" />
          <polygon points="124,-65 162,-65 170,-88 116,-88" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="108" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#facc15">
            BANDARA CPH
          </text>
        </g>

        {/* Reason 1 Callout Card (Upper Left @ Y = 565) */}
        <g transform="translate(285, 565)">
          <rect x="-215" y="-42" width="430" height="84" rx="14" fill="rgba(127, 29, 29, 0.94)" stroke="#ef4444" strokeWidth="3" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            ✈️ ALASAN 1: JALUR PESAWAT BANDARA CPH
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#fecaca">
            Pilon 204 Meter Berbahaya bagi Lepas Landas!
          </text>
        </g>

        {/* Reason 2 Callout Card (Upper Right @ Y = 565) */}
        <g transform="translate(805, 565)">
          <rect x="-205" y="-42" width="410" height="84" rx="14" fill="rgba(12, 74, 110, 0.94)" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#38bdf8">
            🧊 ALASAN 2: ARUS &amp; ES LAUT BALTIK
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#dcfce7">
            Tanpa Pilar Laut • Air &amp; Bongkahan Es Lancar!
          </text>
        </g>

        {/* 2. BALTIC STRAIT WATERS WITH FLOATING SEA-ICE FLOES & CLEAR SHIPPING LANE (Y = 1070..1310) */}
        <rect x="0" y="1070" width={VIDEO_WIDTH} height="240" fill="url(#balticWaterGrad)" />
        <line x1="0" y1="1070" x2={VIDEO_WIDTH} y2="1070" stroke="#7dd3fc" strokeWidth="5" />

        {/* Drifting Baltic Ice Floes Passing Freely Over the Submerged Tunnel */}
        {[80, 320, 560, 800].map((ix, i) => {
          const xPos = ((ix + iceDrift) % 1080) - 40;
          return (
            <g key={`ice-${i}`} transform={`translate(${xPos}, 1076)`}>
              <polygon points="-44,4 -28,-12 24,-10 46,4 32,14 -34,14" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2.5" />
            </g>
          );
        })}

        {/* Smooth Unobstructed Baltic Current Flow Arrows */}
        {[1165, 1235].map((cy, i) => (
          <g key={`cur-${i}`} opacity="0.72">
            <line x1="110" y1={cy} x2="940" y2={cy} stroke="#7dd3fc" strokeWidth="5" strokeDasharray="24 14" strokeLinecap="round" />
            <polygon points={`960,${cy} 934,${cy - 10} 934,${cy + 10}`} fill="#7dd3fc" />
          </g>
        ))}

        {/* 3. SEABED & SUBMERGED DROGDEN TUNNEL SAFELY BURIED BELOW SHIPPING LANE (Y = 1310..1700) */}
        <rect x="0" y="1310" width={VIDEO_WIDTH} height="390" fill="#1c1917" stroke="#44403c" strokeWidth="3.5" />
        {/* Buried Concrete Tunnel Profile */}
        <rect x="65" y="1345" width="950" height="78" rx="8" fill="#334155" stroke="#4ade80" strokeWidth="4" />
        <rect x="85" y="1362" width="910" height="44" rx="4" fill="#0f172a" />
        <text x="540" y="1390" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
          ✓ TEROWONGAN BAWAH LAUT DROGDEN (4 KM) • LANGIT &amp; LAUT 100% BEBAS HAMBATAN!
        </text>

        {/* Bottom Explanation Pill Safely ABOVE All Stickman Heads (@ Y = 1480) */}
        <g transform="translate(540, 1480)">
          <rect x="-345" y="-23" width="690" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            SOLUSI CERDAS: TENGGELAMKAN JALUR KE DASAR LAUT DI SISI DENMARK
          </text>
        </g>

        {/* 4. Foreground Coastal Engineering Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="ALASAN TEKNIS KRUSIAL"
          title="KENAPA JADI TEROWONGAN?"
          chips={[
            { label: "Aviasi", value: "Aman bagi Bandara CPH", color: "#facc15" },
            { label: "Hidrologi", value: "Arus Es Baltik Lancar", color: "#38bdf8" },
            { label: "Pelayaran", value: "Jalur Kapal Bebas", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Aviation & Hydrological Engineers */}
      <OresundFigure x={165} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <OresundFigure x={355} footY={1708} scale={0.148} pose="shocked" face="shocked" accessory="hard_hat" />
      <OresundFigure x={540} footY={1708} scale={0.146} pose="proud" face="confident" accessory="hard_hat" />
      <OresundFigure x={735} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" flipX />
      <OresundFigure x={915} footY={1708} scale={0.146} pose="proud" face="confident" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: PULAU PEBERHOLM (4 KM) & 20 SEGMEN TEROWONGAN DROGDEN (1345..1913)
// ----------------------------------------------------------------------------
const Scene3PeberholmDrogden: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Catamaran Barge Lowering Massive 55,000-Ton Concrete Tunnel Segment into Seabed Trench!
  const dropProgress = interpolate(frame, [20, 260], [0, 1], { extrapolateRight: "clamp" });
  const segmentY = interpolate(dropProgress, [0, 1], [1075, 1300]);
  const lockedGlow = dropProgress > 0.92 ? 1 : 0;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="marineBuildSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="58%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>

          <linearGradient id="drogdenWaterGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>
        </defs>

        {/* 1. Marine Construction Sky & Øresund Sea Cutaway */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="910" fill="url(#marineBuildSky)" />
        <rect x="0" y="905" width={VIDEO_WIDTH} height="430" fill="url(#drogdenWaterGrad)" />
        <line x1="0" y1="905" x2={VIDEO_WIDTH} y2="905" stroke="#7dd3fc" strokeWidth="5" />

        {/* 2. ARTIFICIAL TRANSITION ISLAND "PEBERHOLM" (4 KM) ON LEFT SIDE */}
        <g id="peberholmIsland">
          <polygon points="0,875 340,875 430,1335 0,1335" fill="#64748b" stroke="#1e293b" strokeWidth="4" />
          {/* Natural Wild Nordic Grass Cap on Peberholm */}
          <rect x="0" y="852" width="335" height="26" rx="4" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
          {/* Descending Highway/Rail Portal Ramp Plunging From Peberholm Into Sea */}
          <polygon points="180,878 335,878 445,1300 325,1300" fill="#334155" stroke="#facc15" strokeWidth="3.5" />
          <rect x="20" y="750" width="290" height="66" rx="14" fill="rgba(6, 95, 70, 0.94)" stroke="#4ade80" strokeWidth="3" />
          <text x="165" y="778" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#4ade80">
            🌿 PULAU PEBERHOLM (4 KM)
          </text>
          <text x="165" y="802" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#dcfce7">
            Titik Transisi Jembatan → Terowongan
          </text>
        </g>

        {/* 3. GIANT FLOATING CATAMARAN IMMERSION BARGE LOWERING CONCRETE TUNNEL TUBE */}
        <g id="immersionCraneBarge" transform="translate(690, 905)">
          {/* Twin Heavy Steel Pontoons */}
          <polygon points="-175,0 175,0 158,38 -158,38" fill="#ea580c" stroke="#7c2d12" strokeWidth="3.5" />
          <rect x="-175" y="-22" width="350" height="24" fill="#334155" stroke="#0f172a" strokeWidth="3" />
          {/* Giant Yellow Steel Gantry Crane Frame */}
          <rect x="-118" y="-145" width="22" height="125" fill="#facc15" stroke="#78350f" strokeWidth="3" />
          <rect x="96" y="-145" width="22" height="125" fill="#facc15" stroke="#78350f" strokeWidth="3" />
          <rect x="-132" y="-165" width="264" height="24" rx="4" fill="#eab308" stroke="#78350f" strokeWidth="3" />
          {/* Steel Lowering Cables Extending Down to Precast Concrete Segment */}
          <line x1="-88" y1="-140" x2="-88" y2={segmentY - 905} stroke="#e2e8f0" strokeWidth="4" />
          <line x1="88" y1="-140" x2="88" y2={segmentY - 905} stroke="#e2e8f0" strokeWidth="4" />
        </g>

        {/* Barge Spec Callout Card (Upper Right @ Y = 580) */}
        <g transform="translate(760, 580)">
          <rect x="-235" y="-42" width="470" height="84" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            TEROWONGAN DROGDEN • IMMERSED TUBE
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#38bdf8">
            20 Segmen Beton Raksasa (55.000 Ton / Segmen!)
          </text>
        </g>

        {/* 4. DREDGED SEABED TRENCH & CONNECTED TUNNEL SEGMENTS (Y = 1335..1700) */}
        <rect x="0" y="1335" width={VIDEO_WIDTH} height="365" fill="#1c1917" stroke="#44403c" strokeWidth="3.5" />

        {/* Already-Installed Concrete Segment #1 Connected to Peberholm */}
        <rect x="345" y="1300" width="215" height="92" rx="6" fill="#94a3b8" stroke="#1e293b" strokeWidth="3.5" />
        <rect x="360" y="1316" width="185" height="60" rx="3" fill="#0f172a" />
        <text x="452" y="1352" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
          SEGMEN #1 ✓
        </text>

        {/* ACTIVELY LOWERING CONCRETE TUNNEL SEGMENT #2 (Dropping Smoothly Into Trench!) */}
        <g transform={`translate(572, ${segmentY})`}>
          <rect x="0" y="0" width="236" height="92" rx="6" fill="#cbd5e1" stroke={lockedGlow ? "#4ade80" : "#facc15"} strokeWidth="4.5" />
          <rect x="16" y="16" width="204" height="60" rx="3" fill="#0f172a" />
          <text x="118" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            SEGMEN #2 (176 M)
          </text>
          <text x="118" y="64" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12.5" fontWeight="800" fill="#38bdf8">
            {lockedGlow ? "✓ TERKUNCI KEDAP AIR!" : "↓ DITURUNKAN KE PARIT LAUT"}
          </text>
        </g>

        {/* Already-Installed Concrete Segment #3 Heading to Denmark */}
        <rect x="820" y="1300" width="230" height="92" rx="6" fill="#94a3b8" stroke="#1e293b" strokeWidth="3.5" />
        <rect x="835" y="1316" width="200" height="60" rx="3" fill="#0f172a" />
        <text x="935" y="1352" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
          → KOPENHAGEN 🇩🇰
        </text>

        {/* Bottom Explanation Pill Safely ABOVE All Stickman Heads (@ Y = 1480) */}
        <g transform="translate(540, 1480)">
          <rect x="-355" y="-23" width="710" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            20 SEGMEN BETON PRACETAK DISAMBUNG KEDAP AIR DI PARIT DASAR LAUT
          </text>
        </g>

        {/* 5. Foreground Marine Construction Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="KONSTRUKSI BAWAH LAUT"
          title="PEBERHOLM & DROGDEN TUNNEL"
          chips={[
            { label: "Pulau Buatan", value: "Peberholm 4 km", color: "#4ade80" },
            { label: "Terowongan", value: "Drogden 4 km", color: "#38bdf8" },
            { label: "Struktur", value: "20 Segmen Beton", color: "#facc15" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Marine Construction Engineers */}
      <OresundFigure x={155} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <OresundFigure x={345} footY={1708} scale={0.148} pose="lunge_action" face="determined" accessory="hard_hat" />
      <OresundFigure x={540} footY={1708} scale={0.146} pose="proud" face="confident" accessory="hard_hat" />
      <OresundFigure x={735} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" flipX />
      <OresundFigure x={920} footY={1708} scale={0.146} pose="proud" face="confident" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: STRUKTUR DEK GANDA (TOL ATAS + KERETA BAWAH) & UJI BADAI (1913..2480)
// ----------------------------------------------------------------------------
const Scene4DekGandaBadai: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Upper Highway Cars & Lower Express Train Moving Strictly FORWARD Left -> Right Inside Truss!
  const topCarX = interpolate(frame, [10, 320], [-140, 1200], { extrapolateRight: "clamp" });
  const lowTrainX = interpolate(frame, [20, 380], [-360, 1220], { extrapolateRight: "clamp" });

  // Real Structural Tremor / North Sea Storm Load Simulation (Rule #7: computeSeismicSimulation + SeismicFaultWave!)
  const seismic = computeSeismicSimulation(frame, 180, 440, 0, 9);
  const trussFlexDeg = seismic.active
    ? Math.sin((frame - 180) * 0.45) * 1.4 * (1 - seismic.progress * 0.4)
    : 0;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="stormNorthSeaBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0c4a6e" />
          </linearGradient>
        </defs>

        {/* 1. Dramatic North Sea Structural Stress Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1430" fill="url(#stormNorthSeaBg)" />

        {/* Animated Wind Gale Gust Lines Sweeping Across Upper Sky */}
        {seismic.active &&
          [710, 775, 845].map((wy, i) => {
            const wx = ((frame * 24 + i * 260) % 1200) - 180;
            return (
              <line
                key={`wg-${i}`}
                x1={wx}
                y1={wy}
                x2={wx + 185}
                y2={wy}
                stroke="#7dd3fc"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.55"
              />
            );
          })}

        {/* 2. MAGNIFIED DOUBLE-DECK WARREN STEEL TRUSS CUTAWAY (Y = 820..1260) */}
        <g transform={`translate(${seismic.quakeX}, ${seismic.quakeY}) rotate(${trussFlexDeg}, 540, 1080)`}>
          {/* Diagonal Steel Stay Cables Anchoring Truss to Pylons Above */}
          {[140, 360, 720, 940].map((cx, i) => (
            <line key={`sc-${i}`} x1={cx} y1="885" x2={cx < 540 ? 45 : 1035} y2="625" stroke="#facc15" strokeWidth="5" opacity="0.82" />
          ))}

          {/* UPPER DECK: 4-LANE MOTORWAY E20 (Y = 885..925) */}
          <rect x="40" y="885" width="1000" height="40" rx="4" fill="#475569" stroke="#facc15" strokeWidth="3.5" />
          <line x1="65" y1="905" x2="1015" y2="905" stroke="#f8fafc" strokeWidth="3.5" strokeDasharray="24 16" opacity="0.85" />

          {/* Forward-Moving Highway SUV Driving Left -> Right on Upper Deck */}
          <g transform={`translate(${topCarX}, 832)`}>
            <path d="M 8 44 L 22 14 L 106 14 L 138 32 L 166 36 L 166 50 L 8 50 Z" fill="#facc15" stroke="#78350f" strokeWidth="3" />
            <rect x="30" y="20" width="44" height="16" rx="3" fill="#bae6fd" />
            <polygon points="82,20 112,20 128,36 82,36" fill="#bae6fd" />
            <circle cx="42" cy="50" r="11" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
            <circle cx="136" cy="50" r="11" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
          </g>

          {/* MASSIVE STEEL WARREN TRUSS BOX CHAMBER (Y = 925..1210) */}
          <rect x="40" y="925" width="1000" height="285" fill="rgba(15, 23, 42, 0.72)" stroke="#94a3b8" strokeWidth="4" />

          {/* Forward-Moving High-Speed Øresundståg Train Inside Lower Deck (Y = 1105) */}
          <g transform={`translate(${lowTrainX}, 1112)`}>
            <path d="M 0 8 L 315 8 Q 345 10 358 34 L 358 68 L 0 68 Z" fill="#f8fafc" stroke="#1e293b" strokeWidth="3.5" />
            <rect x="0" y="46" width="354" height="12" fill="#0284c7" />
            {[24, 82, 140, 198, 256].map((wx, i) => (
              <rect key={`ltw-${i}`} x={wx} y="18" width="42" height="20" rx="3" fill="#fef08a" stroke="#1e293b" strokeWidth="2" />
            ))}
            <polygon points="312,14 342,18 352,36 312,36" fill="#0f172a" />
          </g>

          {/* Heavy Diagonal Warren Steel Truss Bracing Beams */}
          {Array.from({ length: 8 }).map((_, i) => {
            const x0 = 40 + i * 125;
            return (
              <g key={`btr-${i}`} stroke="#cbd5e1" strokeWidth="8" opacity="0.82">
                <line x1={x0} y1="925" x2={x0 + 62.5} y2="1210" />
                <line x1={x0 + 62.5} y1="1210" x2={x0 + 125} y2="925" />
              </g>
            );
          })}

          {/* LOWER DECK: 2-TRACK ELECTRIFIED RAILWAY BED (Y = 1185..1225) */}
          <rect x="40" y="1185" width="1000" height="38" rx="4" fill="#334155" stroke="#38bdf8" strokeWidth="3.5" />

          {/* Structural Concrete Support Piers Seated Below */}
          {[245, 835].map((px, i) => (
            <rect key={`sp-${i}`} x={px - 36} y="1223" width="72" height="215" fill="#475569" stroke="#0f172a" strokeWidth="3.5" />
          ))}

          {/* Emerald Structural Damping Arcs During Active Storm/Tremor */}
          {seismic.active && (
            <g opacity="0.9">
              <path d="M 110 960 Q 82 1065 110 1170" fill="none" stroke="#4ade80" strokeWidth="6" strokeLinecap="round" />
              <path d="M 970 960 Q 998 1065 970 1170" fill="none" stroke="#4ade80" strokeWidth="6" strokeLinecap="round" />
            </g>
          )}
        </g>

        {/* 3. TOP ENGINEERING CALLOUT CARDS (@ Y = 575) */}
        <g transform="translate(275, 575)">
          <rect x="-210" y="-42" width="420" height="84" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            🚗 DEK ATAS: JALAN TOL 4 LAJUR
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#38bdf8">
            🚆 DEK BAWAH: REL KERETA KECEPATAN TINGGI
          </text>
        </g>

        <g transform="translate(805, 575)">
          <rect x="-210" y="-42" width="420" height="84" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke={seismic.active ? "#ef4444" : "#4ade80"} strokeWidth="3.5" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill={seismic.active ? "#f87171" : "#4ade80"}>
            {seismic.active ? "🌬️ UJI BADAI & GETARAN LAUT UTARA!" : "STRUKTUR WARREN TRUSS BAJA"}
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#e2e8f0">
            Kaku, Stabil &amp; Tahan Beban Dinamis Berat!
          </text>
        </g>

        {/* 4. SEABED FOUNDATION & REAL SEISMIC / STORM VIBRATION WAVE (Y = 1430..1700) */}
        <rect x="0" y="1430" width={VIDEO_WIDTH} height="270" fill="#1c1917" stroke="#44403c" strokeWidth="3.5" />
        <SeismicFaultWave
          y={1575}
          frame={frame}
          active={seismic.active}
          dustExpand={seismic.dustExpand}
          dustPositionsX={[245, 540, 835]}
        />

        {/* Bottom Explanation Pill Safely ABOVE All Stickman Heads (@ Y = 1480) */}
        <g transform="translate(540, 1480)">
          <rect x="-350" y="-23" width="700" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
            RANGKA BAJA DUA TINGKAT • SATUKAN TOL &amp; KERETA DALAM SATU STRUKTUR
          </text>
        </g>

        {/* 5. Foreground Maintenance Deck Strip (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="REKAYASA DEK GANDA"
          title="TOL ATAS & KERETA BAWAH"
          chips={[
            { label: "Dek Atas", value: "Jalan Tol 4 Lajur", color: "#facc15" },
            { label: "Dek Bawah", value: "2 Jalur Kereta Api", color: "#38bdf8" },
            { label: "Ketahanan", value: "Anti Badai Laut Utara", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Structural & Railway Maintenance Engineers */}
      <OresundFigure x={145} footY={1708} scale={0.148} pose={seismic.active ? "shocked" : "point_forward"} face={seismic.active ? "shocked" : "determined"} accessory="hard_hat" />
      <OresundFigure x={325} footY={1708} scale={0.148} pose="lunge_action" face="determined" accessory="hard_hat" />
      <OresundFigure x={520} footY={1708} scale={0.146} pose="point_forward" face="confident" accessory="hard_hat" />
      <OresundFigure x={720} footY={1708} scale={0.148} pose="lunge_action" face="determined" accessory="hard_hat" flipX />
      <OresundFigure x={910} footY={1708} scale={0.146} pose={seismic.active ? "shocked" : "proud"} face={seismic.active ? "shocked" : "confident"} accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: SENJA SKANDINAVIA & PEMELIHARAAN TERPADU (2480..2916)
// ----------------------------------------------------------------------------
const Scene5SenjaSkandinavia: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Simultaneous Highway Car & Express Train Gliding Strictly FORWARD Left -> Right at Sunset!
  const carX = interpolate(frame, [10, 340], [-140, 1240], { extrapolateRight: "clamp" });
  const trainX = interpolate(frame, [20, 360], [-320, 1240], { extrapolateRight: "clamp" });
  const beaconPulse = 0.55 + 0.45 * Math.sin(frame * 0.22);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="nordicSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="36%" stopColor="#831843" />
            <stop offset="72%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <linearGradient id="nordicSunsetSea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7c2d12" />
            <stop offset="42%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>

          <linearGradient id="sunsetHeadlight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Radiant Scandinavian Sunset Sky Over Øresund Strait */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1355" fill="url(#nordicSunsetSky)" />
        <circle cx="540" cy="1030" r="140" fill="#fef08a" opacity="0.38" />
        <circle cx="540" cy="1030" r="82" fill="#fde047" opacity="0.58" />

        {/* Sunset Sea Waters & Golden Reflections (Y = 1355..1700) */}
        <rect x="0" y="1355" width={VIDEO_WIDTH} height="345" fill="url(#nordicSunsetSea)" />
        <ellipse cx="540" cy="1405" rx="235" ry="18" fill="#fef08a" opacity="0.32" />

        {/* 2. ILLUMINATED ØRESUND BRIDGE AT SCANDINAVIAN TWILIGHT */}
        <OresundBridgeStructure deckY={1140} waterY={1355} sunsetMode beaconPulse={beaconPulse} />

        {/* Forward-Moving Highway Car with Headlight Beam on Upper Deck */}
        <g transform={`translate(${carX}, 1106)`}>
          <polygon points="88,20 155,10 155,30 88,26" fill="url(#sunsetHeadlight)" />
          <path d="M 8 24 L 16 10 L 58 10 L 74 20 L 88 22 L 88 28 L 8 28 Z" fill="#f8fafc" stroke="#1e293b" strokeWidth="2" />
          <rect x="22" y="13" width="32" height="9" rx="2" fill="#fef08a" />
          <circle cx="24" cy="28" r="6" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="72" cy="28" r="6" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
        </g>

        {/* Forward-Moving Illuminated Express Train on Lower Deck */}
        <g transform={`translate(${trainX}, 1152)`}>
          <polygon points="248,14 335,4 335,26 248,22" fill="url(#sunsetHeadlight)" />
          <path d="M 0 2 L 220 2 Q 242 4 250 18 L 250 24 L 0 24 Z" fill="#f8fafc" stroke="#1e293b" strokeWidth="2" />
          <rect x="0" y="15" width="246" height="5" fill="#0284c7" />
          {[16, 54, 92, 130, 168].map((wx, i) => (
            <rect key={`stw-${i}`} x={wx} y="6" width="24" height="7" rx="1.5" fill="#fef08a" />
          ))}
        </g>

        {/* Maintenance & Unity Pill Cleanly Centered Above Crowd (@ Y = 1472) */}
        <g transform="translate(540, 1472)">
          <rect x="-350" y="-23" width="700" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            SIMBOL PERSATUAN SKANDINAVIA • SENSOR KABEL &amp; REL TERPANTAU 24 JAM
          </text>
        </g>

        {/* 3. Foreground Malmö Bayfront Viewing Promenade (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="0" y1="1702" x2={VIDEO_WIDTH} y2="1702" stroke="#facc15" strokeWidth="4" strokeDasharray="16 12" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="PEMELIHARAAN TERPADU"
          title="SIMBOL PERSATUAN NORDIK"
          chips={[
            { label: "Monitoring", value: "Sensor Kabel & Rel", color: "#facc15" },
            { label: "Terowongan", value: "Ventilasi 24 Jam", color: "#38bdf8" },
            { label: "Dampak", value: "Denmark ↔ Swedia", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Crowd of Scandinavian Engineers & Travelers Admiring Sunset */}
      <OresundFigure x={100} footY={1708} scale={0.145} pose="proud" face="confident" accessory="hard_hat" />
      <OresundFigure x={225} footY={1708} scale={0.148} pose="point_forward" face="confident" accessory="none" />
      <OresundFigure x={355} footY={1708} scale={0.142} pose="proud" face="confident" accessory="hard_hat" />
      <OresundFigure x={485} footY={1708} scale={0.148} pose="point_forward" face="determined" accessory="hard_hat" />
      <OresundFigure x={620} footY={1708} scale={0.146} pose="proud" face="confident" accessory="none" flipX />
      <OresundFigure x={755} footY={1708} scale={0.15} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <OresundFigure x={880} footY={1708} scale={0.144} pose="proud" face="confident" accessory="none" flipX />
      <OresundFigure x={985} footY={1708} scale={0.146} pose="proud" face="confident" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (TimeForge Style / The Architales)
// ----------------------------------------------------------------------------
export const OresundBridgeExplainer: React.FC = () => {
  return (
    <TimeForgeSceneShell
      narrationFile="audio/oresund_bridge_narasi.mp3"
      subtitleWords={subtitlesData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="DENMARK – SWEDIA • SKANDINAVIA"
      badgeTitle="JEMBATAN ØRESUND"
      bgmVolume={0.15}
      sfxLayer={
        <>
          {/* Scene 1: Bridge reveal + train/car crossing */}
          <SceneSfxCue from={25} sfx="stamp" volume={0.38} />
          <VehicleSfxCue from={105} kind="car_pass" durationInFrames={110} volume={0.42} />

          {/* Scene 2: Copenhagen Airport flight corridor & Baltic sea ice reveal */}
          <VehicleSfxCue from={SCENE_2_START + 40} kind="car_pass" durationInFrames={105} volume={0.38} />
          <SceneSfxCue from={SCENE_2_START + 170} sfx="stamp" volume={0.4} />

          {/* Scene 3: Catamaran crane lowering 55,000-ton concrete Drogden tunnel segment */}
          <SceneSfxCue from={SCENE_3_START + 20} sfx="construction" durationInFrames={150} volume={0.46} />
          <SceneSfxCue from={SCENE_3_START + 245} sfx="stamp" volume={0.42} />

          {/* Scene 4: Double-deck truss storm & tremor simulation */}
          <VehicleSfxCue from={SCENE_4_START + 25} kind="car_pass" durationInFrames={105} volume={0.4} />
          <SceneSfxCue from={SCENE_4_START + 180} sfx="earthquake" durationInFrames={165} volume={0.55} />

          {/* Scene 5: Sunset train & car crossing Øresund Bridge */}
          <VehicleSfxCue from={SCENE_5_START + 30} kind="car_pass" durationInFrames={110} volume={0.42} />
          <SceneSfxCue from={SCENE_5_START + 250} sfx="stamp" volume={0.38} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped cleanly in <Sequence> for exact local frame sync */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1PenghubungDuaNegara />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2AlasanTerowongan />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3PeberholmDrogden />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4DekGandaBadai />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5SenjaSkandinavia />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
