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
import subtitleData from "../content/jembatan-barito/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 342; // 0..342
const SCENE_2_START = 342;
const SCENE_2_DUR = 366; // 342..708
const SCENE_3_START = 708;
const SCENE_3_DUR = 323; // 708..1031
const SCENE_4_START = 1031;
const SCENE_4_DUR = 282; // 1031..1313
const SCENE_5_START = 1313;
const SCENE_5_DUR = 304; // 1313..1617
const SCENE_6_START = 1617;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1617..2002

// ----------------------------------------------------------------------------
// PROPORTIONAL ENGINEER FIGURE WRAPPER (1000x1600 Stickman -> scale 0.135..0.15)
// ----------------------------------------------------------------------------
const BaritoEngineer: React.FC<{
  x: number;
  footY?: number;
  scale?: number;
  accessory?: "hard_hat" | "none";
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  flipX?: boolean;
}> = ({
  x,
  footY = 1145,
  scale = 0.138,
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
// SHARED BARITO RIVER & GEOLOGICAL STRATA BACKDROP
// Water (Y=1410..1535) -> Soft Mud Strata (Y=1535..1705) -> Hard Bedrock (Y>=1705)
// ----------------------------------------------------------------------------
const BaritoRiverBackdrop: React.FC<{
  highlightMud?: boolean;
  sunsetWarm?: boolean;
}> = ({ highlightMud = false, sunsetWarm = false }) => {
  const frame = useCurrentFrame();
  const rippleShift = (frame * 1.4) % 90;

  return (
    <g>
      <defs>
        <linearGradient id="brSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090d16" />
          <stop offset="55%" stopColor={sunsetWarm ? "#1e1b2e" : "#0f172a"} />
          <stop offset="100%" stopColor={sunsetWarm ? "#431407" : "#1e293b"} />
        </linearGradient>
        <linearGradient id="brRiver" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0369a1" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </linearGradient>
      </defs>

      {/* Twilight Sky */}
      <rect x="0" y="0" width="1080" height="1410" fill="url(#brSky)" />

      {/* Engineering Elevation Gridlines */}
      {Array.from({ length: 10 }).map((_, idx) => (
        <line
          key={`brvg-${idx}`}
          x1={idx * 108}
          y1="0"
          x2={idx * 108}
          y2="1410"
          stroke="rgba(56, 189, 248, 0.05)"
          strokeWidth="1.5"
        />
      ))}
      {Array.from({ length: 12 }).map((_, idx) => (
        <line
          key={`brhg-${idx}`}
          x1="0"
          y1={idx * 120}
          x2="1080"
          y2={idx * 120}
          stroke="rgba(56, 189, 248, 0.05)"
          strokeWidth="1.5"
        />
      ))}

      {/* Distant Kalimantan Riverbank Jungle */}
      <path
        d="M 0 1355 Q 130 1285 260 1350 Q 420 1395 660 1380 Q 870 1295 1080 1345 L 1080 1410 L 0 1410 Z"
        fill="#14532d"
        opacity="0.78"
      />

      {/* Barito River Flowing Water Cross-Section (Y = 1410..1545) */}
      <rect x="0" y="1410" width="1080" height="135" fill="url(#brRiver)" />
      {Array.from({ length: 10 }, (_, i) => (
        <path
          key={`rip-${i}`}
          d={`M ${i * 120 - rippleShift} 1445 Q ${i * 120 + 30 - rippleShift} 1438 ${i * 120 + 60 - rippleShift} 1445`}
          fill="none"
          stroke="#7dd3fc"
          strokeWidth="2.5"
          opacity="0.55"
        />
      ))}

      {/* Soft River Mud Layer (Lapisan Lumpur Lunak Dalam: Y = 1545..1705) */}
      <rect
        x="0"
        y="1545"
        width="1080"
        height="160"
        fill={highlightMud ? "#78350f" : "#451a03"}
      />
      <path d="M 0 1545 Q 270 1532 540 1545 T 1080 1545" fill="none" stroke="#d97706" strokeWidth="3" />
      <text
        x="540"
        y="1635"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans"
        fontSize="18"
        fontWeight="900"
        fill={highlightMud ? "#fde047" : "rgba(253, 224, 71, 0.55)"}
      >
        LAPISAN LUMPUR LUNAK SUNGAI BARITO (25–40 METER)
      </text>

      {/* Hard Bedrock Soil Stratum (Lapisan Tanah Keras: Y = 1705..1920) */}
      <rect x="0" y="1705" width="1080" height="215" fill="#1e293b" />
      <line x1="0" y1="1705" x2="1080" y2="1705" stroke="#4ade80" strokeWidth="3.5" />
      <text x="540" y="1748" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
        LAPISAN TANAH KERAS / BEDROCK STABIL
      </text>

      {/* Compact Left & Right Concrete Embankment Abutment Piers */}
      <rect x="0" y="1160" width="150" height="545" fill="#334155" stroke="#475569" strokeWidth="3" />
      <rect x="930" y="1160" width="150" height="545" fill="#334155" stroke="#475569" strokeWidth="3" />
    </g>
  );
};

// ----------------------------------------------------------------------------
// REAL-LIFE JEMBATAN BARITO SUSPENSION BRIDGE SILHOUETTE
// ----------------------------------------------------------------------------
const JembatanBaritoMonument: React.FC<{
  showPiles?: boolean;
  pileDepth?: number; // 0..1 from deck down to bedrock Y=1810
  highlightAnchors?: boolean;
  highlightHangers?: boolean;
  forceArrowAnim?: number;
}> = ({
  showPiles = true,
  pileDepth = 1,
  highlightAnchors = false,
  highlightHangers = false,
  forceArrowAnim = 0,
}) => {
  const towerXs = [335, 745];
  const deckY = 1145;
  const saddleY = 695;

  // Compute parabolic main cable Y between towers for hanger lengths
  const getHangerTopY = (hx: number): number => {
    if (hx < 335) {
      const t = (hx - 105) / (335 - 105);
      return 1165 - t * (1165 - saddleY);
    }
    if (hx > 745) {
      const t = (975 - hx) / (975 - 745);
      return 1165 - t * (1165 - saddleY);
    }
    const u = (hx - 540) / 205; // -1..1
    return 1075 - u * u * (1075 - saddleY);
  };

  const hangerXs = [
    155, 195, 235, 275, 385, 425, 465, 505, 540, 575, 615, 655, 695, 805, 845,
    885, 925,
  ];

  return (
    <g>
      {/* 1. Deep Steel Pipe Piles Driven Down Through Mud Into Hard Stratum */}
      {showPiles &&
        towerXs.map((tx, idx) => {
          const bottomY = interpolate(pileDepth, [0, 1], [1410, 1815]);
          return (
            <g key={`piles-${idx}`}>
              {/* Pier Concrete Cap Above Water */}
              <rect x={tx - 46} y={deckY + 35} width="92" height="235" fill="#64748b" stroke="#0f172a" strokeWidth="3.5" />
              {/* Clusters of Large-Diameter Steel Pipe Piles */}
              {[-28, 0, 28].map((ox, j) => (
                <rect
                  key={`pp-${idx}-${j}`}
                  x={tx + ox - 9}
                  y="1410"
                  width="18"
                  height={Math.max(0, bottomY - 1410)}
                  fill="#94a3b8"
                  stroke="#0f172a"
                  strokeWidth="2.5"
                />
              ))}
            </g>
          );
        })}

      {/* 2. Massive Reinforced Concrete Anchorage Blocks at Both Riverbanks */}
      {[38, 938].map((ax, idx) => (
        <g key={`anc-${idx}`}>
          <polygon
            points={
              idx === 0
                ? `${ax},${deckY + 12} ${ax + 98},${deckY + 12} ${ax + 112},${deckY + 145} ${ax - 8},${deckY + 145}`
                : `${ax + 6},${deckY + 12} ${ax + 104},${deckY + 12} ${ax + 112},${deckY + 145} ${ax - 8},${deckY + 145}`
            }
            fill={highlightAnchors ? "#f59e0b" : "#94a3b8"}
            stroke={highlightAnchors ? "#fef08a" : "#1e293b"}
            strokeWidth={highlightAnchors ? "5" : "3.5"}
          />
          <text
            x={ax + 52}
            y={deckY + 95}
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="13"
            fontWeight="900"
            fill="#0f172a"
          >
            ANGKUR
          </text>
        </g>
      ))}

      {/* 3. Twin Crimson-Red Portal Steel Suspension Towers */}
      {towerXs.map((tx, idx) => (
        <g key={`tw-${idx}`}>
          {/* Tower Legs */}
          <rect x={tx - 32} y={saddleY} width="22" height={deckY + 40 - saddleY} fill="#dc2626" stroke="#450a0a" strokeWidth="3" />
          <rect x={tx + 10} y={saddleY} width="22" height={deckY + 40 - saddleY} fill="#dc2626" stroke="#450a0a" strokeWidth="3" />
          {/* Horizontal Steel Cross-Struts */}
          {[720, 860, 1005].map((sy, j) => (
            <rect key={`st-${idx}-${j}`} x={tx - 28} y={sy} width="56" height="20" fill="#fef3c7" stroke="#7f1d1d" strokeWidth="2.5" />
          ))}
          <circle cx={tx} cy={saddleY} r="10" fill="#facc15" />
        </g>
      ))}

      {/* 4. Parabolic Main Steel Suspension Cables */}
      <path
        d={`M 105 1165 L 335 ${saddleY} Q 540 1465 745 ${saddleY} L 975 1165`}
        fill="none"
        stroke="#facc15"
        strokeWidth="7"
        strokeLinejoin="round"
      />
      <path
        d={`M 105 1165 L 335 ${saddleY} Q 540 1465 745 ${saddleY} L 975 1165`}
        fill="none"
        stroke="#fef08a"
        strokeWidth="2.5"
        strokeDasharray="16 14"
        strokeDashoffset={forceArrowAnim}
      />

      {/* 5. Vertical Steel Suspender / Hanger Cables */}
      {hangerXs.map((hx, idx) => (
        <line
          key={`hg-${idx}`}
          x1={hx}
          y1={getHangerTopY(hx)}
          x2={hx}
          y2={deckY}
          stroke={highlightHangers ? "#38bdf8" : "#cbd5e1"}
          strokeWidth={highlightHangers ? "4" : "2.5"}
        />
      ))}

      {/* 6. Asphalt Deck & Steel Stiffening Truss Girder Under Deck */}
      <rect x="0" y={deckY} width="1080" height="16" fill="#0f172a" />
      <rect x="0" y={deckY + 16} width="1080" height="24" fill="rgba(220, 38, 38, 0.25)" stroke="#dc2626" strokeWidth="3" />
      {Array.from({ length: 24 }, (_, i) => (
        <path
          key={`trs-${i}`}
          d={`M ${i * 45} ${deckY + 40} L ${i * 45 + 22.5} ${deckY + 16} L ${i * 45 + 45} ${deckY + 40}`}
          fill="none"
          stroke="#fca5a5"
          strokeWidth="2.5"
        />
      ))}
    </g>
  );
};

// ----------------------------------------------------------------------------
// FORWARD-FACING CARGO TRUCK & COAL BARGE (NEVER MOVE BACKWARD!)
// ----------------------------------------------------------------------------
const ForwardBridgeTruck: React.FC<{ x: number; y?: number; wheelRot: number }> = ({
  x,
  y = 1145,
  wheelRot,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <polygon points="36,-22 105,-34 105,-4 36,-8" fill="#fef08a" opacity="0.22" />
    <rect x="-52" y="-44" width="58" height="34" rx="4" fill="#0284c7" stroke="#0f172a" strokeWidth="2.5" />
    <path d="M 8 -40 L 28 -40 L 38 -22 L 38 -10 L 8 -10 Z" fill="#facc15" stroke="#0f172a" strokeWidth="2.5" />
    {[-32, 22].map((wx, i) => (
      <g key={`tw-${i}`} transform={`translate(${wx}, -8) rotate(${wheelRot})`}>
        <circle cx="0" cy="0" r="8" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
      </g>
    ))}
  </g>
);

const BaritoCoalBarge: React.FC<{ x: number; y?: number }> = ({ x, y = 1410 }) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Tugboat Leading Right */}
    <path d="M 75 0 L 145 0 L 160 -24 L 85 -24 Z" fill="#dc2626" stroke="#0f172a" strokeWidth="2.5" />
    <rect x="95" y="-46" width="32" height="22" rx="3" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
    {/* Tow Line + Loaded Coal Barge */}
    <line x1="25" y1="-10" x2="78" y2="-10" stroke="#facc15" strokeWidth="3" />
    <path d="M -145 0 L 35 0 L 45 -26 L -155 -26 Z" fill="#334155" stroke="#0f172a" strokeWidth="3" />
    <polygon points="-135,-26 -65,-52 -5,-52 25,-26" fill="#0f172a" />
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: IKON JEMBATAN GANTUNG 1.082 METER DI BARITO KUALA
// ----------------------------------------------------------------------------
const Scene1IconicBarito: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed card pop-in so CoverBadge frames 0..57 remain clear sky
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const rulerProg = interpolate(frame, [62, 185], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const truckX = interpolate(frame, [0, 342], [60, 1010]);
  const bargeX = interpolate(frame, [10, 342], [220, 820]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BaritoRiverBackdrop sunsetWarm />
        <JembatanBaritoMonument />

        <ForwardBridgeTruck x={truckX} wheelRot={frame * 12} />
        <BaritoCoalBarge x={bargeX} />

        {/* Live 1.082-Meter Total Span Dimension Calliper */}
        <g opacity={rulerProg}>
          <line
            x1={540 - 440 * rulerProg}
            y1="615"
            x2={540 + 440 * rulerProg}
            y2="615"
            stroke="#facc15"
            strokeWidth="4"
            strokeDasharray="10 6"
          />
          <rect x="385" y="555" width="310" height="52" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="540" y="588" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#facc15">
            PANJANG TOTAL: {Math.round(1082 * rulerProg)} METER
          </text>
        </g>
      </svg>

      <BaritoEngineer x={75} footY={1145} scale={0.14} pose="point_forward" />
      <BaritoEngineer x={1005} footY={1145} scale={0.14} pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <TimeForgeTopInfoCard
            category="REKAYASA NUSANTARA"
            title="JEMBATAN BARITO (KALIMANTAN SELATAN)"
            chips={[
              { label: "DIRESMIKAN", value: "Tahun 1997 (Batola)" },
              { label: "PANJANG BENTANG", value: "1.082 Meter (Gantung)", color: "#facc15" },
              { label: "PENGHUBUNG", value: "Jalur Trans-Kalimantan", color: "#4ade80" },
            ]}
            accentColor="#facc15"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: 1997 — TANTANGAN DASAR SUNGAI LUMPUR LUNAK AMAT DALAM
// ----------------------------------------------------------------------------
const Scene2SoftMudChallenge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const sinkPulse = Math.sin(frame * 0.16) * 8;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BaritoRiverBackdrop highlightMud={true} />
        <JembatanBaritoMonument showPiles={false} />

        {/* Warning Indicators Showing Unstable Deep Mud Layer Under Riverbed */}
        {[335, 745].map((tx, idx) => (
          <g key={`mud-${idx}`} transform={`translate(${tx}, ${1565 + sinkPulse})`}>
            <path d="M 0 -45 L 0 28" stroke="#ef4444" strokeWidth="6" />
            <polygon points="-16,20 16,20 0,46" fill="#ef4444" />
            <rect x="-120" y="-105" width="240" height="52" rx="12" fill="rgba(127, 29, 29, 0.92)" stroke="#ef4444" strokeWidth="3" />
            <text x="0" y="-73" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef08a">
              ⚠ RISIKO AMBLAS LUMPUR
            </text>
          </g>
        ))}

        {/* Historical Inauguration Milestone Tag */}
        <g transform="translate(320, 560)">
          <rect x="0" y="0" width="440" height="72" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#fb923c" strokeWidth="3" />
          <text x="220" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fb923c">
            REKOR NASIONAL TAHUN 1997
          </text>
          <text x="220" y="56" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#ffffff">
            Jembatan Gantung Terpanjang di RI Kala Itu
          </text>
        </g>
      </svg>

      <BaritoEngineer x={75} footY={1145} scale={0.145} pose="shocked" face="shocked" />
      <BaritoEngineer x={1005} footY={1145} scale={0.145} pose="point_forward" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TANTANGAN GEOTEKNIK 1997"
          title="SUNGAI LEBAR & LUMPUR LUNAK DALAM"
          chips={[
            { label: "REKOR 1997", value: "Terpanjang di Indonesia" },
            { label: "KONDISI DASAR", value: "Endapan Lumpur Lunak", color: "#f87171" },
            { label: "RISIKO UTAMA", value: "Pondasi Rawan Amblas", color: "#fb923c" },
          ]}
          accentColor="#fb923c"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: PEMANCANGAN PIPA BAJA BERDIAMETER BESAR HINGGA TANAH KERAS
// ----------------------------------------------------------------------------
const Scene3SteelPipePileDriving: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const pileProgress = interpolate(frame, [20, 210], [0.1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hammerStroke = frame < 210 ? Math.abs(Math.sin(frame * 0.45)) * 28 : 0;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BaritoRiverBackdrop />
        <JembatanBaritoMonument showPiles={true} pileDepth={pileProgress} />

        {/* Hydraulic Pile Drivers Operating Over Both Pier Caissons */}
        {[335, 745].map((tx, idx) => (
          <g key={`drv-${idx}`} transform={`translate(${tx}, ${1290 - hammerStroke})`}>
            <rect x="-32" y="-58" width="64" height="58" rx="6" fill="#facc15" stroke="#431407" strokeWidth="3.5" />
            <text x="0" y="-22" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#431407">
              PALU BAJA
            </text>
          </g>
        ))}

        {/* Bedrock Lock Badge Once Pipes Penetrate Below Y=1705 */}
        {pileProgress > 0.85 && (
          <g transform="translate(540, 1815)">
            <rect x="-245" y="-32" width="490" height="58" rx="14" fill="rgba(15, 23, 42, 0.95)" stroke="#4ade80" strokeWidth="3.5" />
            <text x="0" y="3" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
              ✓ TIANG PANCANG PIPA BAJA MENANCAP TANAH KERAS!
            </text>
          </g>
        )}
      </svg>

      <BaritoEngineer x={75} footY={1145} scale={0.145} pose="lunge_action" />
      <BaritoEngineer x={1005} footY={1145} scale={0.145} pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="REKAYASA FONDASI DALAM"
          title="TIANG PANCANG PIPA BAJA RAKSASA"
          chips={[
            { label: "MATERIAL PANCANG", value: "Pipa Baja Diameter Besar" },
            { label: "PENETRASI", value: "Tembus Lapisan Lumpur", color: "#38bdf8" },
            { label: "TUMPUAN AKHIR", value: "Tanah Keras Anti Amblas", color: "#4ade80" },
          ]}
          accentColor="#38bdf8"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: BLOK ANGKUR BETON RAKSASA & TARIKAN KABEL UTAMA MENARA
// ----------------------------------------------------------------------------
const Scene4AnchorageBlockMechanics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const cableDash = -(frame * 4) % 60;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BaritoRiverBackdrop sunsetWarm />
        <JembatanBaritoMonument highlightAnchors={true} forceArrowAnim={cableDash} />

        {/* Callout Banners Over Both Bank Concrete Anchorage Blocks */}
        <g transform="translate(205, 845)">
          <rect x="-145" y="-38" width="290" height="72" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#f59e0b" strokeWidth="3.5" />
          <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            BLOK ANGKUR BETON BARAT
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="700" fill="#ffffff">
            Menahan Tarikan 2 Kabel Utama
          </text>
        </g>

        <g transform="translate(875, 845)">
          <rect x="-145" y="-38" width="290" height="72" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#f59e0b" strokeWidth="3.5" />
          <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            BLOK ANGKUR BETON TIMUR
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="700" fill="#ffffff">
            Menyeimbangkan Pilon Baja
          </text>
        </g>
      </svg>

      <BaritoEngineer x={75} footY={1145} scale={0.145} pose="point_forward" />
      <BaritoEngineer x={1005} footY={1145} scale={0.145} pose="point_forward" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="SISTEM PENAHAN TARIKAN"
          title="BLOK ANGKUR BETON & 2 KABEL UTAMA"
          chips={[
            { label: "UJUNG DARATAN", value: "Blok Angkur Beton Masif", color: "#f59e0b" },
            { label: "PENGGANTUNG", value: "2 Kabel Baja Utama", color: "#facc15" },
            { label: "MENARA PILON", value: "Portal Baja Puluhan Meter", color: "#f87171" },
          ]}
          accentColor="#f59e0b"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: KABEL PENGGANTUNG HANGER, DEK RANGKA BAJA & KAPAL TONGKANG
// ----------------------------------------------------------------------------
const Scene5HangerDeckAndBarges: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const bargeX = interpolate(frame, [0, 304], [240, 815]);
  const truckX = interpolate(frame, [20, 290], [80, 990]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BaritoRiverBackdrop />
        <JembatanBaritoMonument highlightHangers={true} forceArrowAnim={-(frame * 3.5) % 60} />

        <ForwardBridgeTruck x={truckX} wheelRot={frame * 11} />
        <BaritoCoalBarge x={bargeX} />

        <rect x="330" y="965" width="420" height="58" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3.5" />
        <text x="540" y="1001" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#38bdf8">
          KABEL HANGER MENOPANG DEK RANGKA BAJA ✓
        </text>
      </svg>

      <BaritoEngineer x={75} footY={1145} scale={0.145} pose="proud" />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="STRUKTUR GANTUNG & LALU LINTAS"
          title="KABEL HANGER & ALUR KAPAL TONGKANG"
          chips={[
            { label: "KABEL VERTIKAL", value: "Suspender / Hanger Baja", color: "#38bdf8" },
            { label: "DEK JEMBATAN", value: "Rangka Baja Kaku", color: "#fca5a5" },
            { label: "RUANG BAWAH", value: "Aman untuk Kapal Tongkang", color: "#4ade80" },
          ]}
          accentColor="#38bdf8"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: PEMELIHARAAN PENGENCANGAN HANGER & PELAPISAN ULANG ASPAL DEK BAJA
// ----------------------------------------------------------------------------
const Scene6HangerAndAsphaltMaintenance: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const paverX = interpolate(frame, [20, 290], [220, 840], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BaritoRiverBackdrop sunsetWarm />
        <JembatanBaritoMonument highlightHangers={true} />

        {/* Fresh Dark Resurfaced Asphalt Strip Trailing Behind Asphalt Paver Roller */}
        <rect x="190" y="1142" width={Math.max(0, paverX - 190)} height="10" fill="#090d16" stroke="#facc15" strokeWidth="1.5" />

        {/* Animated Asphalt Resurfacing Roller Moving Forward on Bridge Deck */}
        <g transform={`translate(${paverX}, 1143)`}>
          <rect x="-34" y="-30" width="52" height="24" rx="4" fill="#eab308" stroke="#431407" strokeWidth="2.5" />
          <circle cx="24" cy="-9" r="11" fill="#334155" stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="-22" cy="-8" r="9" fill="#0f172a" />
        </g>

        {/* Maintenance Checklist Banner */}
        <rect x="280" y="965" width="520" height="62" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
        <text x="540" y="1003" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
          ✓ KALIBRASI HANGER &amp; LAPIS ULANG ASPAL DEK BAJA
        </text>
      </svg>

      <BaritoEngineer x={75} footY={1145} scale={0.145} pose="proud" />
      <BaritoEngineer x={1005} footY={1145} scale={0.145} pose="point_forward" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="PEMELIHARAAN & RENOVASI KINI"
          title="PERAWATAN RUTIN JEMBATAN BARITO"
          chips={[
            { label: "KABEL HANGER", value: "Pengencangan & Cek Baja", color: "#38bdf8" },
            { label: "LANTAI DEK", value: "Pelapisan Ulang Aspal", color: "#facc15" },
            { label: "FUNGSI VITAL", value: "Logistik Kalsel–Kalteng", color: "#4ade80" },
          ]}
          accentColor="#4ade80"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN COMPOSITION
// ----------------------------------------------------------------------------
export const JembatanBaritoExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={25} durationInFrames={60} sfx="stamp" volume={0.48} />
      <VehicleSfxCue from={95} durationInFrames={115} kind="car_pass" volume={0.35} />
      <SceneSfxCue from={730} durationInFrames={180} sfx="construction" volume={0.48} />
      <SceneSfxCue from={930} durationInFrames={55} sfx="stamp" volume={0.48} />
      <SceneSfxCue from={1060} durationInFrames={80} sfx="stamp" volume={0.44} />
      <VehicleSfxCue from={1380} durationInFrames={120} kind="car_pass" volume={0.34} />
      <SceneSfxCue from={1650} durationInFrames={130} sfx="construction" volume={0.42} />
      <SceneSfxCue from={1865} durationInFrames={60} sfx="stamp" volume={0.5} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/barito_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="REKAYASA JEMBATAN"
      badgeTitle="JEMBATAN BARITO (1997)"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1IconicBarito />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2SoftMudChallenge />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3SteelPipePileDriving />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4AnchorageBlockMechanics />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5HangerDeckAndBarges />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6HangerAndAsphaltMaintenance />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
