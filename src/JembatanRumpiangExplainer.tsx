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
import subtitleData from "../content/jembatan-rumpiang/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 366; // 0..366
const SCENE_2_START = 366;
const SCENE_2_DUR = 359; // 366..725
const SCENE_3_START = 725;
const SCENE_3_DUR = 378; // 725..1103
const SCENE_4_START = 1103;
const SCENE_4_DUR = 410; // 1103..1513
const SCENE_5_START = 1513;
const SCENE_5_DUR = 330; // 1513..1843
const SCENE_6_START = 1843;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1843..2247

// ----------------------------------------------------------------------------
// PROPORTIONAL ENGINEER FIGURE WRAPPER (1000x1600 Stickman -> scale 0.135..0.15)
// ----------------------------------------------------------------------------
const RumpiangEngineer: React.FC<{
  x: number;
  footY?: number;
  scale?: number;
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  flipX?: boolean;
}> = ({
  x,
  footY = 1150,
  scale = 0.138,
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
        accessory="hard_hat"
        pose={pose}
        face={face}
        prop="none"
        flipX={flipX}
      />
    </div>
  );
};

// ----------------------------------------------------------------------------
// SHARED MARABAHAN SWIFT BARITO RIVER & DEEP PEAT SWAMP STRATA BACKDROP
// Water (1410..1545) -> Deep Peat Bog (1545..1705) -> Hard Bedrock (1705..1920)
// ----------------------------------------------------------------------------
const MarabahanPeatRiverBackdrop: React.FC<{
  sunsetWarm?: boolean;
  highlightPeat?: boolean;
}> = ({ sunsetWarm = false, highlightPeat = false }) => {
  const frame = useCurrentFrame();
  const swiftFlow = (frame * 2.4) % 90;

  return (
    <g>
      <defs>
        <linearGradient id="rpSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090d16" />
          <stop offset="55%" stopColor={sunsetWarm ? "#1e1b2e" : "#0f172a"} />
          <stop offset="100%" stopColor={sunsetWarm ? "#431407" : "#1e293b"} />
        </linearGradient>
        <linearGradient id="rpWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect x="0" y="0" width="1080" height="1410" fill="url(#rpSky)" />

      {/* Engineering Structural Elevation Grid */}
      {Array.from({ length: 10 }).map((_, idx) => (
        <line
          key={`rpvg-${idx}`}
          x1={idx * 108}
          y1="0"
          x2={idx * 108}
          y2="1410"
          stroke="rgba(250, 204, 21, 0.05)"
          strokeWidth="1.5"
        />
      ))}
      {Array.from({ length: 12 }).map((_, idx) => (
        <line
          key={`rphg-${idx}`}
          x1="0"
          y1={idx * 120}
          x2="1080"
          y2={idx * 120}
          stroke="rgba(250, 204, 21, 0.05)"
          strokeWidth="1.5"
        />
      ))}

      {/* Marabahan Kalimantan Riverbank Forest Silhouette */}
      <path
        d="M 0 1355 Q 150 1295 310 1355 Q 540 1395 770 1355 Q 925 1295 1080 1345 L 1080 1410 L 0 1410 Z"
        fill="#14532d"
        opacity="0.72"
      />

      {/* Swift-Flowing Barito River Current */}
      <rect x="0" y="1410" width="1080" height="135" fill="url(#rpWater)" />
      {Array.from({ length: 10 }, (_, i) => (
        <path
          key={`flw-${i}`}
          d={`M ${i * 120 - swiftFlow} 1448 Q ${i * 120 + 28 - swiftFlow} 1440 ${i * 120 + 56 - swiftFlow} 1448`}
          fill="none"
          stroke="#7dd3fc"
          strokeWidth="3"
          opacity="0.62"
        />
      ))}

      {/* Deep Peat Swamp Soil Stratum (Rawa Gambut Dalam) */}
      <rect
        x="0"
        y="1545"
        width="1080"
        height="160"
        fill={highlightPeat ? "#573218" : "#3a2210"}
      />
      <text
        x="540"
        y="1635"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans"
        fontSize="17"
        fontWeight="900"
        fill={highlightPeat ? "#facc15" : "rgba(253, 224, 71, 0.55)"}
      >
        LAPISAN TANAH RAWA GAMBUT DALAM SUNGAI BARITO
      </text>

      {/* Hard Bedrock Soil Base (Y = 1705..1920) */}
      <rect x="0" y="1705" width="1080" height="215" fill="#1e293b" />
      <line x1="0" y1="1705" x2="1080" y2="1705" stroke="#4ade80" strokeWidth="3.5" />
      <text x="540" y="1748" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
        TANAH KERAS PENUMPU PIPA PANCANG BAJA
      </text>

      {/* Left & Right Concrete Approach Abutment Piers */}
      <rect x="0" y="1165" width="145" height="540" fill="#334155" stroke="#475569" strokeWidth="3" />
      <rect x="935" y="1165" width="145" height="540" fill="#334155" stroke="#475569" strokeWidth="3" />
    </g>
  );
};

// ----------------------------------------------------------------------------
// REAL-LIFE JEMBATAN RUMPIANG (RED STEEL ARCH TRUSS BRIDGE OVER RIVER PIERS)
// ----------------------------------------------------------------------------
const RumpiangArchMonument: React.FC<{
  pileDepth?: number;
  archAssemblyProg?: number; // 0..1 symmetrical inward cantilever growth
  showCantileverTiebacks?: boolean;
  showFenders?: boolean;
  forceArrowAnim?: number;
  antiRustCoatProgress?: number; // 0 = weathered gray/rusty patches -> 1 = vivid coated crimson
}> = ({
  pileDepth = 1,
  archAssemblyProg = 1,
  showCantileverTiebacks = false,
  showFenders = true,
  forceArrowAnim = 0,
  antiRustCoatProgress = 1,
}) => {
  const deckY = 1150;
  const leftPierX = 285;
  const rightPierX = 795;
  const span = rightPierX - leftPierX; // 510px -> represents 200m arch span!
  const archTopY = 745;

  // Parabolic Arch Curve Y(x) across span [285..795]
  const getArchY = (x: number): number => {
    const u = (x - 540) / (span / 2); // -1..1
    return archTopY + u * u * (deckY - archTopY);
  };

  // How far inward each cantilever arm reaches (0..0.5 of full span)
  const armReach = span * 0.5 * archAssemblyProg;
  const leftTipX = leftPierX + armReach;
  const rightTipX = rightPierX - armReach;

  const sampleX = [320, 360, 405, 450, 495, 540, 585, 630, 675, 720, 760];
  const archColor = antiRustCoatProgress < 0.4 ? "#94a3b8" : "#dc2626";

  return (
    <g>
      {/* 1. Large-Diameter Steel Pipe Piles Driven Deep Through Peat Into Hard Strata */}
      {[leftPierX, rightPierX].map((px, idx) => {
        const bottomY = interpolate(pileDepth, [0, 1], [1410, 1815]);
        return (
          <g key={`pil-${idx}`}>
            {/* Steel Pipe Piles */}
            {[-28, 0, 28].map((ox, j) => (
              <rect
                key={`sp-${idx}-${j}`}
                x={px + ox - 9}
                y="1410"
                width="18"
                height={Math.max(0, bottomY - 1410)}
                fill="#94a3b8"
                stroke="#0f172a"
                strokeWidth="2.5"
              />
            ))}
            {/* Concrete River Pier Column */}
            <rect x={px - 44} y={deckY} width="88" height="275" fill="#64748b" stroke="#0f172a" strokeWidth="3.5" />

            {/* Yellow-Black Fender Protection Dolphin Collar Around Waterline Pier */}
            {showFenders && (
              <g>
                <rect
                  x={px - 58}
                  y="1385"
                  width="116"
                  height="36"
                  rx="6"
                  fill="#facc15"
                  stroke="#0f172a"
                  strokeWidth="3.5"
                />
                {[-38, -12, 14, 38].map((fx, k) => (
                  <rect key={`fnd-${k}`} x={px + fx - 5} y="1385" width="10" height="36" fill="#0f172a" />
                ))}
              </g>
            )}
          </g>
        );
      })}

      {/* 2. Continuous Bridge Road Deck (Completed Approach + Central Cantilever Deck) */}
      <rect x="0" y={deckY} width="1080" height="16" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
      <rect x="0" y={deckY + 16} width="1080" height="14" fill="#475569" />

      {/* 3. Towering Overhead Crimson Steel Arch Truss Ribs (Balanced Cantilever Symmetric!) */}
      <g>
        {/* Left Cantilever Arch Segment */}
        <path
          d={Array.from({ length: 12 }, (_, i) => {
            const x = leftPierX + (i / 11) * (leftTipX - leftPierX);
            const y = getArchY(x);
            return `${i === 0 ? "M" : "L"} ${x} ${y}`;
          }).join(" ")}
          fill="none"
          stroke={archColor}
          strokeWidth="18"
          strokeLinecap="round"
        />
        {/* Outer Parallel Top Chord for Steel Arch Truss Depth */}
        <path
          d={Array.from({ length: 12 }, (_, i) => {
            const x = leftPierX + (i / 11) * (leftTipX - leftPierX);
            const y = getArchY(x) - 24;
            return `${i === 0 ? "M" : "L"} ${x} ${y}`;
          }).join(" ")}
          fill="none"
          stroke="#fca5a5"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Right Cantilever Arch Segment */}
        <path
          d={Array.from({ length: 12 }, (_, i) => {
            const x = rightPierX - (i / 11) * (rightPierX - rightTipX);
            const y = getArchY(x);
            return `${i === 0 ? "M" : "L"} ${x} ${y}`;
          }).join(" ")}
          fill="none"
          stroke={archColor}
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d={Array.from({ length: 12 }, (_, i) => {
            const x = rightPierX - (i / 11) * (rightPierX - rightTipX);
            const y = getArchY(x) - 24;
            return `${i === 0 ? "M" : "L"} ${x} ${y}`;
          }).join(" ")}
          fill="none"
          stroke="#fca5a5"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Vertical Steel Hanger Cables Connecting Assembled Arch Portions to Deck */}
        {sampleX.map((hx, idx) => {
          const assembled = hx <= leftTipX || hx >= rightTipX;
          if (!assembled) return null;
          return (
            <line
              key={`rph-${idx}`}
              x1={hx}
              y1={getArchY(hx)}
              x2={hx}
              y2={deckY}
              stroke="#e2e8f0"
              strokeWidth="3.5"
            />
          );
        })}

        {/* Animated Structural Load Force Flow Along Full Arch Curve */}
        {forceArrowAnim !== 0 && (
          <path
            d={`M ${leftPierX} ${deckY} Q 540 ${archTopY - 265} ${rightPierX} ${deckY}`}
            fill="none"
            stroke="#facc15"
            strokeWidth="4"
            strokeDasharray="16 14"
            strokeDashoffset={forceArrowAnim}
          />
        )}
      </g>

      {/* 4. Optional Temporary Balanced Cantilever Erection Towers & Tieback Cables */}
      {showCantileverTiebacks && (
        <g>
          {[leftPierX, rightPierX].map((px, idx) => {
            const tipX = idx === 0 ? leftTipX : rightTipX;
            const anchorX = idx === 0 ? 75 : 1005;
            return (
              <g key={`tie-${idx}`}>
                <rect x={px - 10} y="655" width="20" height="495" fill="#facc15" stroke="#431407" strokeWidth="2.5" />
                <line x1={px} y1="675" x2={tipX} y2={getArchY(tipX)} stroke="#38bdf8" strokeWidth="4" strokeDasharray="8 6" />
                <line x1={px} y1="675" x2={anchorX} y2={deckY} stroke="#38bdf8" strokeWidth="4" />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

// ----------------------------------------------------------------------------
// FORWARD-FACING CARGO TRUCK & COAL BARGE (NEVER MOVE BACKWARD!)
// ----------------------------------------------------------------------------
const RumpiangForwardTruck: React.FC<{ x: number; y?: number; wheelRot: number }> = ({
  x,
  y = 1150,
  wheelRot,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <polygon points="34,-20 98,-32 98,-4 34,-8" fill="#fef08a" opacity="0.22" />
    <rect x="-48" y="-42" width="54" height="32" rx="4" fill="#ea580c" stroke="#0f172a" strokeWidth="2.5" />
    <path d="M 8 -38 L 26 -38 L 36 -20 L 36 -10 L 8 -10 Z" fill="#facc15" stroke="#0f172a" strokeWidth="2.5" />
    {[-28, 22].map((wx, i) => (
      <circle key={`rtw-${i}`} cx={wx} cy="-8" r="8" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" transform={`rotate(${wheelRot}, ${wx}, -8)`} />
    ))}
  </g>
);

const RumpiangCoalBarge: React.FC<{ x: number; y?: number }> = ({
  x,
  y = 1410,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <path d="M 70 0 L 138 0 L 152 -22 L 80 -22 Z" fill="#dc2626" stroke="#0f172a" strokeWidth="2.5" />
    <rect x="90" y="-44" width="30" height="22" rx="3" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
    <line x1="25" y1="-10" x2="74" y2="-10" stroke="#facc15" strokeWidth="3" />
    <path d="M -135 0 L 32 0 L 42 -24 L -145 -24 Z" fill="#334155" stroke="#0f172a" strokeWidth="3" />
    <polygon points="-125,-24 -60,-48 -5,-48 22,-24" fill="#0f172a" />
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: IKON JEMBATAN RUMPIANG 753 M DI MARABAHAN, BARITO KUALA
// ----------------------------------------------------------------------------
const Scene1IconicRumpiang: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed card pop-in until frame 58 so CoverBadge frames 0..57 remain clear sky
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const rulerProg = interpolate(frame, [62, 185], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MarabahanPeatRiverBackdrop sunsetWarm />
        <RumpiangArchMonument />

        <RumpiangForwardTruck x={interpolate(frame, [0, 366], [70, 995])} wheelRot={frame * 11} />
        <RumpiangCoalBarge x={interpolate(frame, [10, 366], [355, 725])} />

        {/* Live 753-Meter Total Span Dimension Calliper */}
        <g opacity={rulerProg}>
          <line
            x1={540 - 440 * rulerProg}
            y1="625"
            x2={540 + 440 * rulerProg}
            y2="625"
            stroke="#facc15"
            strokeWidth="4"
            strokeDasharray="10 6"
          />
          <rect x="375" y="562" width="330" height="54" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="540" y="596" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#facc15">
            PANJANG TOTAL: {Math.round(753 * rulerProg)} METER
          </text>
        </g>
      </svg>

      <RumpiangEngineer x={72} scale={0.138} pose="point_forward" />
      <RumpiangEngineer x={1008} scale={0.138} pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <TimeForgeTopInfoCard
            category="REKAYASA JEMBATAN KALSEL"
            title="JEMBATAN RUMPIANG (MARABAHAN)"
            chips={[
              { label: "DIBANGUN", value: "2003–2008 (Barito Kuala)" },
              { label: "PANJANG TOTAL", value: "753 Meter", color: "#facc15" },
              { label: "LENGKUNG UTAMA", value: "200 m Steel Arch Truss", color: "#f87171" },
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
// SCENE 2: PENGECORAN PILAR TENGAH SUNGAI & PIPA PANCANG RAWA GAMBUT DALAM
// ----------------------------------------------------------------------------
const Scene2PeatAndRiverPiles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const pileProgress = interpolate(frame, [20, 215], [0.1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hammerStroke = frame < 215 ? Math.abs(Math.sin(frame * 0.45)) * 28 : 0;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MarabahanPeatRiverBackdrop highlightPeat={true} />
        <RumpiangArchMonument pileDepth={pileProgress} archAssemblyProg={0} showFenders={false} />

        {/* Hydraulic Pile Hammers Driving Steel Pipe Piles Through Deep Peat Bog */}
        {[285, 795].map((px, idx) => (
          <g key={`rdrv-${idx}`} transform={`translate(${px}, ${1125 - hammerStroke})`}>
            <rect x="-34" y="-56" width="68" height="56" rx="6" fill="#facc15" stroke="#431407" strokeWidth="3.5" />
            <text x="0" y="-22" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#431407">
              PANCANG
            </text>
          </g>
        ))}

        {pileProgress > 0.85 && (
          <g transform="translate(540, 1815)">
            <rect x="-250" y="-32" width="500" height="58" rx="14" fill="rgba(15, 23, 42, 0.95)" stroke="#4ade80" strokeWidth="3.5" />
            <text x="0" y="3" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
              ✓ PIPA BAJA BESAR MENEMBUS RAWA GAMBUT KE TANAH KERAS!
            </text>
          </g>
        )}
      </svg>

      <RumpiangEngineer x={72} scale={0.14} pose="lunge_action" />
      <RumpiangEngineer x={1008} scale={0.14} pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="FONDASI RAWA GAMBUT & ARUS DERAS"
          title="TIANG PANCANG PIPA BAJA BESAR"
          chips={[
            { label: "MASA BANGUN", value: "Tahun 2003–2008" },
            { label: "MEDAN SUNGAI", value: "Arus Deras + Gambut Dalam", color: "#fb923c" },
            { label: "SOLUSI FONDASI", value: "Pipa Baja Diameter Besar", color: "#4ade80" },
          ]}
          accentColor="#fb923c"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: RANGKA BAJA PELENGKUNG (STEEL ARCH TRUSS) BENTANG 200 METER
// ----------------------------------------------------------------------------
const Scene3SteelArchTrussLoad: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const flowOffset = -(frame * 4) % 60;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MarabahanPeatRiverBackdrop sunsetWarm />
        <RumpiangArchMonument forceArrowAnim={flowOffset} />

        {/* 200-Meter Main Arch Span Dimension Bracket */}
        <line x1="285" y1="685" x2="795" y2="685" stroke="#38bdf8" strokeWidth="4" strokeDasharray="10 6" />
        <rect x="360" y="615" width="360" height="58" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3.5" />
        <text x="540" y="651" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#38bdf8">
          BENTANG PELENGKUNG UTAMA: 200 METER ✓
        </text>
      </svg>

      <RumpiangEngineer x={72} scale={0.14} pose="point_forward" />
      <RumpiangEngineer x={1008} scale={0.14} pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="SISTEM STRUKTUR UTAMA"
          title="RANGKA BAJA PELENGKUNG (STEEL ARCH)"
          chips={[
            { label: "BENTANG TENGAH", value: "200 Meter Bebas Pilar", color: "#38bdf8" },
            { label: "STRUKTUR IKONIK", value: "Lengkung Baja Merah", color: "#f87171" },
            { label: "PENYALURAN GAYA", value: "Efisien Ke 2 Pilar Sungai", color: "#4ade80" },
          ]}
          accentColor="#f87171"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: METODE KANTILEVER BERIMBANG (BALANCED CANTILEVER) DARI KEDUA MENARA
// ----------------------------------------------------------------------------
const Scene4BalancedCantileverAssembly: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const archBuild = interpolate(frame, [20, 290], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MarabahanPeatRiverBackdrop />

        <RumpiangArchMonument
          archAssemblyProg={archBuild}
          showCantileverTiebacks={true}
        />

        {/* Balanced Cantilever Assembly Callout */}
        <rect x="275" y="545" width="530" height="68" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3.5" />
        <text x="540" y="575" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
          PERAKITAN KANTILEVER BERIMBANG (BALANCED CANTILEVER)
        </text>
        <text x="540" y="601" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#38bdf8">
          {archBuild > 0.94
            ? "✓ KEDUA BELAH LENGKUNG BERTEMU PRESISI DI PUNCAK TENGAH!"
            : "Dirakit Simetris Dari 2 Sisi Menara Ditahan Kabel Pengimbang..."}
        </text>
      </svg>

      <RumpiangEngineer x={72} scale={0.14} pose="point_forward" />
      <RumpiangEngineer x={1008} scale={0.14} pose="point_forward" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="METODE KONSTRUKSI AKURAT"
          title="KANTILEVER BERIMBANG (BALANCED CANTILEVER)"
          chips={[
            { label: "POLA RAKIT", value: "Simetris 2 Sisi Menara", color: "#facc15" },
            { label: "PENAHAN SEMENTARA", value: "Kabel Tieback Pengimbang", color: "#38bdf8" },
            { label: "PERTEMUAN AKHIR", value: "Kunci Presisi Di Tengah", color: "#4ade80" },
          ]}
          accentColor="#facc15"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: BEBAS PERANCAH TENGAH — PELAYARAN KAPAL TONGKANG LANCAR
// ----------------------------------------------------------------------------
const Scene5ClearBargeChannel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const bargeX = interpolate(frame, [0, 330], [345, 735]);
  const truckX = interpolate(frame, [20, 315], [75, 995]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MarabahanPeatRiverBackdrop sunsetWarm />
        <RumpiangArchMonument />

        <RumpiangForwardTruck x={truckX} wheelRot={frame * 11} />
        <RumpiangCoalBarge x={bargeX} />

        {/* Highlight Open Shipping Clearance Under Center Span */}
        <line x1="335" y1="1195" x2="335" y2="1405" stroke="#4ade80" strokeWidth="3" strokeDasharray="8 6" />
        <line x1="745" y1="1195" x2="745" y2="1405" stroke="#4ade80" strokeWidth="3" strokeDasharray="8 6" />
        <rect x="330" y="1235" width="420" height="58" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
        <text x="540" y="1271" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
          BEBAS PERANCAH • ALUR TONGKANG LANCAR ✓
        </text>
      </svg>

      <RumpiangEngineer x={72} scale={0.14} pose="proud" />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="SOLUSI LALU LINTAS SUNGAI"
          title="TANPA MENYUMBAT JALUR KAPAL TONGKANG"
          chips={[
            { label: "ALUR TENGAH", value: "Bebas Tiang Perancah", color: "#4ade80" },
            { label: "ANGKUTAN SUNGAI", value: "Kapal Tongkang Lancar", color: "#38bdf8" },
            { label: "OPERASI KONSTRUKSI", value: "Aman Selama & Pasca Rakit" },
          ]}
          accentColor="#4ade80"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: SISTEM FENDER PELINDUNG PILAR & PERAWATAN LAPISAN ANTI KARAT
// ----------------------------------------------------------------------------
const Scene6FenderAndAntiRustCare: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const coatProgress = interpolate(frame, [20, 210], [0.2, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MarabahanPeatRiverBackdrop sunsetWarm />
        <RumpiangArchMonument showFenders={true} antiRustCoatProgress={coatProgress} />

        {/* Callout Badges Highlighting Both River Pier Fenders & Arch Coating */}
        <g transform="translate(285, 1315)">
          <rect x="-155" y="-38" width="310" height="62" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3.5" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            FENDER PELINDUNG PILAR
          </text>
          <text x="0" y="15" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="700" fill="#ffffff">
            Menangkis Benturan Kapal Tongkang
          </text>
        </g>

        <g transform="translate(540, 685)">
          <rect x="-220" y="-34" width="440" height="64" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
          <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
            ✓ PELAPISAN CAT ANTI KARAT MODERN RANGKA BAJA
          </text>
          <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#e2e8f0">
            Tahan Korosi Kelembapan Sungai Tropis Barito
          </text>
        </g>
      </svg>

      <RumpiangEngineer x={72} scale={0.14} pose="proud" />
      <RumpiangEngineer x={1008} scale={0.14} pose="point_forward" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="PEMELIHARAAN INFRASTRUKTUR"
          title="FENDER PILAR & CAT ANTI KARAT MODERN"
          chips={[
            { label: "PENGAMAN PILAR", value: "Sistem Fender Anti Bentur", color: "#facc15" },
            { label: "PROTEKSI BAJA", value: "Lapisan Cat Anti Karat", color: "#f87171" },
            { label: "DAYA TAHAN", value: "Prima Di Iklim Tropis", color: "#4ade80" },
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
export const JembatanRumpiangExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={25} durationInFrames={60} sfx="stamp" volume={0.48} />
      <VehicleSfxCue from={95} durationInFrames={115} kind="car_pass" volume={0.32} />
      <SceneSfxCue from={395} durationInFrames={180} sfx="construction" volume={0.48} />
      <SceneSfxCue from={620} durationInFrames={55} sfx="stamp" volume={0.46} />
      <SceneSfxCue from={1145} durationInFrames={180} sfx="construction" volume={0.45} />
      <SceneSfxCue from={1405} durationInFrames={55} sfx="stamp" volume={0.48} />
      <VehicleSfxCue from={1555} durationInFrames={120} kind="car_pass" volume={0.34} />
      <SceneSfxCue from={1875} durationInFrames={130} sfx="construction" volume={0.4} />
      <SceneSfxCue from={2085} durationInFrames={60} sfx="stamp" volume={0.48} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/rumpiang_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="REKAYASA JEMBATAN"
      badgeTitle="JEMBATAN RUMPIANG (2008)"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1IconicRumpiang />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2PeatAndRiverPiles />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3SteelArchTrussLoad />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4BalancedCantileverAssembly />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5ClearBargeChannel />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6FenderAndAntiRustCare />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
