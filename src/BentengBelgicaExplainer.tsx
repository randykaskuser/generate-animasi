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
  SeismicFaultWave,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
} from "./components/timeforge/TimeForgeTemplates";
import type { KineticWord } from "./components/timeforge/KineticSubtitle";
import subtitleData from "../content/benteng-belgica/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 331; // 0..331
const SCENE_2_START = 331;
const SCENE_2_DUR = 407; // 331..738
const SCENE_3_START = 738;
const SCENE_3_DUR = 393; // 738..1131
const SCENE_4_START = 1131;
const SCENE_4_DUR = 335; // 1131..1466
const SCENE_5_START = 1466;
const SCENE_5_DUR = 389; // 1466..1855
const SCENE_6_START = 1855;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1855..2214

// ----------------------------------------------------------------------------
// PROPORTIONAL HUMAN FIGURE WRAPPER (1000x1600 Stickman -> scale 0.135..0.15)
// ----------------------------------------------------------------------------
const BelgicaFigure: React.FC<{
  x: number;
  footY?: number;
  scale?: number;
  accessory?: "colonial_hat" | "headband" | "hard_hat" | "none";
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  flipX?: boolean;
}> = ({
  x,
  footY = 1710,
  scale = 0.145,
  accessory = "none",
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
// SHARED BANDA NEIRA VOLCANIC & HARBOR BACKDROP + COMPACT HILLTOP PLINTH (Y>=1705)
// ----------------------------------------------------------------------------
const BandaNeiraBackdrop: React.FC<{
  showVolcanoAndSea?: boolean;
  sunsetWarmth?: number;
}> = ({ showVolcanoAndSea = true, sunsetWarmth = 0.7 }) => (
  <g>
    <defs>
      <linearGradient id="bbSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#090d16" />
        <stop offset="55%" stopColor={sunsetWarmth > 0.6 ? "#1e1b2e" : "#0f172a"} />
        <stop offset="100%" stopColor={sunsetWarmth > 0.6 ? "#7c2d12" : "#1e293b"} />
      </linearGradient>
      <linearGradient id="bbCoralWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="55%" stopColor="#e2e8f0" />
        <stop offset="100%" stopColor="#cbd5e1" />
      </linearGradient>
    </defs>

    <rect x="0" y="0" width="1080" height="1705" fill="url(#bbSky)" />

    {/* Blueprint Structural Gridlines */}
    {Array.from({ length: 10 }).map((_, idx) => (
      <line
        key={`bbvg-${idx}`}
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
        key={`bbhg-${idx}`}
        x1="0"
        y1={idx * 120}
        x2="1080"
        y2={idx * 120}
        stroke="rgba(56, 189, 248, 0.05)"
        strokeWidth="1.5"
      />
    ))}

    {/* Distant Gunung Api Banda Volcano Cone & Banda Sea */}
    {showVolcanoAndSea && (
      <g>
        <polygon points="-25,1525 185,1125 235,1125 465,1525" fill="#1e293b" opacity="0.82" />
        <rect x="0" y="1520" width="1080" height="185" fill="#0369a1" opacity="0.55" />
        {/* Lush Nutmeg Hills Climbing Up to Fort Belgica Ridge */}
        <path d="M 0 1635 Q 240 1545 540 1595 T 1080 1565 L 1080 1705 L 0 1705 Z" fill="#14532d" opacity="0.88" />
      </g>
    )}

    {/* Compact Fort Hilltop Limestone Courtyard Floor (Y = 1705..1920) */}
    <rect x="0" y="1705" width="1080" height="215" fill="#1c1917" />
    {Array.from({ length: 12 }, (_, i) => (
      <line
        key={`bbt-${i}`}
        x1={i * 95}
        y1="1705"
        x2={i * 95 - 30}
        y2="1920"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="2"
      />
    ))}
    <line x1="0" y1="1705" x2="1080" y2="1705" stroke="#facc15" strokeWidth="3" />
  </g>
);

// ----------------------------------------------------------------------------
// REAL-LIFE BENTENG BELGICA SILHOUETTE (WHITE CORAL WALLS + 5 PENTAGONAL BASTIONS)
// ----------------------------------------------------------------------------
const BentengBelgicaMonument: React.FC<{
  cx?: number;
  baseY?: number;
  scale?: number;
  weatheredState?: number; // 0 = restored pristine, 1 = pre-1990s eroded cracks/missing caps
  bedrockAnchor?: boolean;
}> = ({
  cx = 540,
  baseY = 1705,
  scale = 1,
  weatheredState = 0,
  bedrockAnchor = false,
}) => (
  <g transform={`translate(${cx}, ${baseY}) scale(${scale})`}>
    {/* Hilltop Stone Retaining Foundation */}
    <polygon points="-440,0 -400,-125 400,-125 440,0" fill="#475569" stroke="#0f172a" strokeWidth="4" />

    {/* Outer Low Curtain Wall (Layer 1 Pentagon Flank) */}
    <rect x="-355" y="-295" width="710" height="170" fill="url(#bbCoralWall)" stroke="#334155" strokeWidth="4" />
    {/* Arched Colonial Coral Entrance Portal */}
    <path d="M -38 -125 L -38 -215 A 38 38 0 0 1 38 -215 L 38 -125 Z" fill="#1e293b" stroke="#92400e" strokeWidth="4" />

    {/* Inner Taller Core Curtain Wall (Layer 2 Double Defense) */}
    <rect x="-225" y="-475" width="450" height="180" fill="#cbd5e1" stroke="#334155" strokeWidth="4" />

    {/* Five Signature Cylindrical Bastion Watchtowers */}
    {[-365, -195, 0, 195, 365].map((bx, idx) => {
      const isInner = idx === 1 || idx === 2 || idx === 3;
      const topY = isInner ? -615 : -435;
      const towerW = isInner ? 64 : 74;
      const h = -125 - topY;
      return (
        <g key={`bast-${idx}`} transform={`translate(${bx}, 0)`}>
          <rect
            x={-towerW / 2}
            y={topY}
            width={towerW}
            height={h}
            rx="4"
            fill={isInner ? "#f8fafc" : "#e2e8f0"}
            stroke="#334155"
            strokeWidth="3.5"
          />
          {/* Bastion Observation Slits */}
          <rect x="-5" y={topY + 26} width="10" height="32" rx="3" fill="#1e293b" />
          {/* Dark Slate Conical Bastion Roof (Missing if weathered in pre-1990s!) */}
          {weatheredState < 0.5 && (
            <g>
              <polygon
                points={`${-towerW / 2 - 12},${topY} ${towerW / 2 + 12},${topY} 0,${topY - 95}`}
                fill="#7c2d12"
                stroke="#431407"
                strokeWidth="3"
              />
              <circle cx="0" cy={topY - 102} r="6" fill="#facc15" />
            </g>
          )}
          {/* Masonry Cracks & Vegetation Moss in Weathered State */}
          {weatheredState >= 0.3 && (
            <g opacity={weatheredState}>
              <path d={`M -12 ${topY + 45} L 6 ${topY + 85} L -8 ${topY + 125}`} fill="none" stroke="#1e293b" strokeWidth="4" />
              <ellipse cx="0" cy={topY + 5} rx={towerW / 2} ry="12" fill="#166534" />
            </g>
          )}
        </g>
      );
    })}

    {/* Optional Seismic Bedrock Stability Anchors (Scene 6) */}
    {bedrockAnchor && (
      <g>
        {[-320, 0, 320].map((ax, i) => (
          <line key={`anch-${i}`} x1={ax} y1="0" x2={ax} y2="115" stroke="#4ade80" strokeWidth="8" strokeDasharray="10 6" />
        ))}
      </g>
    )}
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: MAHKOTA BATU NUSANTARA DI BUKIT BANDA NEIRA
// ----------------------------------------------------------------------------
const Scene1BandaCrownFort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delay pop-in until frame 58 so CoverBadge frames 0..57 stay clear twilight sky
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const shipX = interpolate(frame, [10, 320], [560, 955]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BandaNeiraBackdrop sunsetWarmth={0.85} />

        {/* Spice Ship Sailing Forward Across Distant Banda Harbor */}
        <g transform={`translate(${shipX}, 1525)`}>
          <path d="M -55 0 L 55 0 L 72 -24 L -68 -24 Z" fill="#78350f" stroke="#0f172a" strokeWidth="2.5" />
          <polygon points="-10,-24 -10,-78 24,-34" fill="#fef3c7" stroke="#78350f" strokeWidth="2" />
        </g>

        <BentengBelgicaMonument cx={540} baseY={1705} scale={0.94} />

        <rect x="85" y="1065" width="215" height="58" rx="12" fill="rgba(15, 23, 42, 0.92)" stroke="#fb923c" strokeWidth="3" />
        <text x="192" y="1101" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fde047">
          GUNUNG API BANDA ▲
        </text>
      </svg>

      {/* Proportional Courtyard Historians */}
      <BelgicaFigure x={135} scale={0.135} accessory="none" pose="point_forward" />
      <BelgicaFigure x={945} scale={0.135} accessory="none" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <TimeForgeTopInfoCard
            category="BENTENG BERSEJARAH MALUKU"
            title="BENTENG BELGICA (BANDA NEIRA)"
            chips={[
              { label: "DIDIRIKAN", value: "Tahun 1611 (Renov 1672)" },
              { label: "BENTUK UNIK", value: "Segi Lima Berlapis Dua", color: "#facc15" },
              { label: "JULUKAN", value: "Mahkota Batu Nusantara", color: "#4ade80" },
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
// SCENE 2: SEJARAH 1611 (PALA DUNIA) & RENOVASI BESAR 1672
// ----------------------------------------------------------------------------
const Scene2SpiceHistory1611To1672: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const eraShift = interpolate(frame, [60, 260], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BandaNeiraBackdrop sunsetWarmth={0.75} />
        <BentengBelgicaMonument cx={540} baseY={1705} scale={0.88} />

        {/* Historical Timeline Banner Over Banda Hill */}
        <g transform="translate(115, 535)">
          <rect x="0" y="0" width="850" height="175" rx="18" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="3.5" />
          <text x="425" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
            JEJAK KEKUASAAN PALA DUNIA: 1611 → 1672
          </text>
          <rect x="65" y="74" width="720" height="22" rx="11" fill="#1e293b" />
          <rect x="65" y="74" width={720 * eraShift} height="22" rx="11" fill="#fb923c" />
          <text x="65" y="136" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#38bdf8">
            1611 M • Pos Awal Pengawas Pala VOC
          </text>
          <text x="785" y="136" textAnchor="end" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
            1672 M • Renovasi Besar Segi Lima
          </text>
        </g>
      </svg>

      {/* Historical VOC Engineer & Local Spice Workers */}
      <BelgicaFigure x={155} scale={0.145} accessory="colonial_hat" pose="point_forward" />
      <BelgicaFigure x={925} scale={0.145} accessory="headband" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="SEJARAH KEPULAUAN REMPAH"
          title="1611 PENGAWAS PALA → RENOVASI 1672"
          chips={[
            { label: "TAHUN AWAL", value: "1611 M (Atas Bukit Banda)" },
            { label: "KOMODITAS", value: "Monopoli Pala Dunia", color: "#fb923c" },
            { label: "RENOVASI BESAR", value: "1672 M (Segi Lima 2 Lapis)", color: "#4ade80" },
          ]}
          accentColor="#fb923c"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: DESAIN SEGI LIMA BERLAPIS DUA & 5 BASTION TANPA TITIK BUTA
// ----------------------------------------------------------------------------
const Scene3PentagonalNoBlindSpot: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Outer & Inner Regular Pentagon Vertices Around Center (540, 1085)
  const getPentagonPoints = (r: number) =>
    Array.from({ length: 5 }, (_, i) => {
      const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      return [Math.cos(ang) * r, Math.sin(ang) * r];
    });

  const outerPts = getPentagonPoints(265);
  const innerPts = getPentagonPoints(165);
  const sweepPulse = 0.25 + Math.abs(Math.sin(frame * 0.1)) * 0.22;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BandaNeiraBackdrop showVolcanoAndSea={false} sunsetWarmth={0.45} />

        {/* Live 360-Degree Overhead Tactical Defense Diagram in Open Sky */}
        <g transform="translate(540, 1085)">
          {/* Overlapping Cannon Fire Arc Cones From Each of 5 Bastions (ZERO Blind Spots!) */}
          {outerPts.map(([px, py], i) => {
            const baseDeg = (-90 + i * 72);
            const rSpan = 420;
            const a1 = ((baseDeg - 52) * Math.PI) / 180;
            const a2 = ((baseDeg + 52) * Math.PI) / 180;
            return (
              <polygon
                key={`fire-${i}`}
                points={`${px},${py} ${px + Math.cos(a1) * rSpan},${py + Math.sin(a1) * rSpan} ${px + Math.cos(a2) * rSpan},${py + Math.sin(a2) * rSpan}`}
                fill="#ef4444"
                opacity={sweepPulse}
                stroke="#facc15"
                strokeWidth="2"
                strokeDasharray="8 8"
              />
            );
          })}

          {/* Layer 1 Outer Low Curtain Pentagon */}
          <polygon
            points={outerPts.map((p) => p.join(",")).join(" ")}
            fill="rgba(56, 189, 248, 0.14)"
            stroke="#38bdf8"
            strokeWidth="5"
          />

          {/* Layer 2 Inner High Core Pentagon */}
          <polygon
            points={innerPts.map((p) => p.join(",")).join(" ")}
            fill="rgba(250, 204, 21, 0.18)"
            stroke="#facc15"
            strokeWidth="5"
          />

          {/* Five Corner Bastion Turrets */}
          {outerPts.map(([px, py], i) => (
            <g key={`bs-${i}`} transform={`translate(${px}, ${py})`}>
              <circle cx="0" cy="0" r="24" fill="#facc15" stroke="#0f172a" strokeWidth="4" />
              <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#0f172a">
                B{i + 1}
              </text>
            </g>
          ))}

          <rect x="-185" y="-42" width="370" height="84" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
          <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
            SEGI LIMA 2 LAPIS • 5 BASTION
          </text>
          <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#ffffff">
            Jangkauan Meriam 360° Tanpa Titik Buta ✓
          </text>
        </g>
      </svg>

      <BelgicaFigure x={125} scale={0.14} accessory="colonial_hat" pose="point_forward" />
      <BelgicaFigure x={955} scale={0.14} accessory="colonial_hat" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="DESAIN PERTAHANAN BENTENG"
          title="PENTAGONAL 2 LAPIS & 5 BASTION"
          chips={[
            { label: "DINDING LUAR/DALAM", value: "Desain Segi Lima 2 Lapis", color: "#38bdf8" },
            { label: "MENARA SUDUT", value: "5 Bastion Simetris", color: "#facc15" },
            { label: "KEUNGGULAN TAKTIS", value: "0° Titik Buta Meriam", color: "#4ade80" },
          ]}
          accentColor="#38bdf8"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: BATU KARANG LAUT, ANDESIT & PEREKAT KAPUR BAKAR TANPA SEMEN
// ----------------------------------------------------------------------------
const Scene4CoralAndLimeMortar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const mortarSpread = interpolate(frame, [25, 190], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BandaNeiraBackdrop sunsetWarmth={0.65} />

        {/* Live Masonry Cross-Section of Coral + Andesite Blocks on Hilltop */}
        <g transform="translate(540, 1215)">
          {/* Banner Header */}
          <rect x="-320" y="-445" width="640" height="72" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-402" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#facc15">
            SPESI KAPUR BAKAR + PASIR (TANPA SEMEN MODERN)
          </text>

          {/* Left Masonry Block: Pale Porous Marine Coral Stone */}
          <g transform="translate(-195, -95)">
            <rect x="-155" y="-110" width="310" height="220" rx="14" fill="#fef3c7" stroke="#92400e" strokeWidth="4" />
            {[-95, -45, 20, 85, -70, 55].map((cx, i) => (
              <circle key={`cr-${i}`} cx={cx} cy={i % 2 === 0 ? -45 : 45} r="8" fill="#d97706" opacity="0.45" />
            ))}
            <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#78350f">
              BATU KARANG LAUT
            </text>
            <text x="0" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#92400e">
              Berpori Ringan &amp; Kuat
            </text>
          </g>

          {/* Right Masonry Block: Volcanic Andesite Stone */}
          <g transform="translate(195, -95)">
            <rect x="-155" y="-110" width="310" height="220" rx="14" fill="#475569" stroke="#cbd5e1" strokeWidth="4" />
            <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#ffffff">
              BATU ANDESIT LOKAL
            </text>
            <text x="0" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#cbd5e1">
              Batuan Beku Vulkanik Keras
            </text>
          </g>

          {/* Glowing Natural Lime Mortar Seam Sealing Both Stones Together */}
          <rect
            x="-42"
            y={-215 + (1 - mortarSpread) * 200}
            width="84"
            height={240 * mortarSpread}
            rx="8"
            fill="#f8fafc"
            stroke="#38bdf8"
            strokeWidth="3.5"
          />

          <rect x="-285" y="165" width="570" height="78" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
          <text x="0" y="198" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
            ✓ PEREKAT ALAMI: KAPUR BAKAR + PASIR PULAU BANDA
          </text>
          <text x="0" y="226" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#ffffff">
            Mengeras sempurna &amp; tahan korosi garam laut berabad-abad
          </text>
        </g>
      </svg>

      <BelgicaFigure x={125} scale={0.145} accessory="headband" pose="lunge_action" />
      <BelgicaFigure x={955} scale={0.145} accessory="headband" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TEKNOLOGI MATERIAL TRADISIONAL"
          title="BATU KARANG LAUT, ANDESIT & KAPUR BAKAR"
          chips={[
            { label: "BATUAN UTAMA", value: "Karang Laut + Andesit" },
            { label: "PEREKAT ALAMI", value: "Kapur Bakar & Pasir", color: "#38bdf8" },
            { label: "KEUNGGULAN", value: "Tanpa Semen Modern • Awet", color: "#4ade80" },
          ]}
          accentColor="#38bdf8"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: PEMUGARAN MENYELURUH ERA 1990-AN MENGEMBALIKAN WUJUD ASLI
// ----------------------------------------------------------------------------
const Scene5Restoration1990s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const weatheredState = interpolate(frame, [25, 220], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BandaNeiraBackdrop sunsetWarmth={0.8} />

        <BentengBelgicaMonument
          cx={540}
          baseY={1705}
          scale={0.92}
          weatheredState={weatheredState}
        />

        {/* Steel Restoration Scaffolding Framing Bastions While Roofs Return */}
        {weatheredState > 0.1 && (
          <g opacity={weatheredState} stroke="#38bdf8" strokeWidth="4">
            <line x1="165" y1="1265" x2="165" y2="1705" />
            <line x1="915" y1="1265" x2="915" y2="1705" />
            <line x1="150" y1="1385" x2="930" y2="1385" strokeDasharray="10 8" />
          </g>
        )}

        <rect x="275" y="545" width="530" height="62" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
        <text x="540" y="582" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
          {weatheredState < 0.25
            ? "✓ PEMUGARAN ERA 1990-AN: BENTENG UTUH KEMBALI!"
            : "PROYEK PEMUGARAN MENYELURUH ERA 1990-AN..."}
        </text>
      </svg>

      {/* Modern Indonesian Conservation Engineers Restoring Banda Fort */}
      <BelgicaFigure x={125} scale={0.145} accessory="hard_hat" pose="point_forward" />
      <BelgicaFigure x={955} scale={0.145} accessory="hard_hat" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="PELESTARIAN CAGAR BUDAYA"
          title="PEMUGARAN MENYELURUH ERA 1990-AN"
          chips={[
            { label: "MASA PEMUGARAN", value: "Era 1990-an (Menyeluruh)" },
            { label: "FOKUS PERBAIKAN", value: "Dinding & 5 Menara Sudut", color: "#38bdf8" },
            { label: "HASIL KINI", value: "Wujud Asli 1672 Utuh", color: "#4ade80" },
          ]}
          accentColor="#4ade80"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: BERDIRI UTUH MENGHADAPI KAWASAN RAWAN GEMPA MALUKU
// ----------------------------------------------------------------------------
const Scene6MalukuQuakeResilience: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const waveActive = frame >= 30 && frame < 245;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BandaNeiraBackdrop sunsetWarmth={0.5} />

        <BentengBelgicaMonument
          cx={540}
          baseY={1705}
          scale={0.92}
          bedrockAnchor={true}
        />

        {/* Built-in TimeForge Seismic Fault Wave Along Maluku Hilltop Base */}
        <SeismicFaultWave y={1712} frame={frame} active={waveActive} dustExpand={0} />

        <rect x="270" y="545" width="540" height="62" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
        <text x="540" y="582" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
          ✓ TANGGUH BERDIRI UTUH DI ZONA GEMPA MALUKU
        </text>
      </svg>

      <BelgicaFigure x={135} scale={0.145} accessory="hard_hat" pose="proud" />
      <BelgicaFigure x={945} scale={0.145} accessory="hard_hat" pose="point_forward" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="KETANGGUHAN ZONA GEMPA MALUKU"
          title="KOKOH MENANTANG GUNCANGAN ALAM"
          chips={[
            { label: "FONDASI BUKIT", value: "Batu Solid Kepulauan Banda" },
            { label: "REDAM GEMPA", value: "Dinding Tebal Kapur Elastis", color: "#38bdf8" },
            { label: "STATUS WARISAN", value: "Ikon Sejarah Pala Abadi", color: "#4ade80" },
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
export const BentengBelgicaExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={25} durationInFrames={60} sfx="stamp" volume={0.48} />
      <SceneSfxCue from={360} durationInFrames={120} sfx="construction" volume={0.38} />
      <SceneSfxCue from={765} durationInFrames={55} sfx="stamp" volume={0.45} />
      <SceneSfxCue from={1160} durationInFrames={120} sfx="construction" volume={0.44} />
      <SceneSfxCue from={1500} durationInFrames={130} sfx="construction" volume={0.44} />
      <SceneSfxCue from={1885} durationInFrames={150} sfx="earthquake" volume={0.42} />
      <SceneSfxCue from={2055} durationInFrames={60} sfx="stamp" volume={0.48} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/benteng_belgica_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="ARSITEKTUR BENTENG"
      badgeTitle="BENTENG BELGICA (1611)"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1BandaCrownFort />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2SpiceHistory1611To1672 />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3PentagonalNoBlindSpot />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4CoralAndLimeMortar />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5Restoration1990s />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6MalukuQuakeResilience />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
