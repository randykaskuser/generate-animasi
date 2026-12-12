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
import subtitleData from "../content/jembatan-mahkota-2/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pauses (82.90s total = 2487 frames)
const SCENE_1_START = 0;
const SCENE_1_DUR = 374; // 0..374
const SCENE_2_START = 374;
const SCENE_2_DUR = 414; // 374..788
const SCENE_3_START = 788;
const SCENE_3_DUR = 431; // 788..1219
const SCENE_4_START = 1219;
const SCENE_4_DUR = 414; // 1219..1633
const SCENE_5_START = 1633;
const SCENE_5_DUR = 356; // 1633..1989
const SCENE_6_START = 1989;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1989..2487

// ----------------------------------------------------------------------------
// COMMENT STICKER FOR EXPLICITLY REQUESTED USER @islandjoka3897
// Placed cleanly at top=745px so CoverBadge (470..710) & TopInfoCard (168..373) stay clear!
// ----------------------------------------------------------------------------
const CommentSticker: React.FC<{
  frame: number;
  username: string;
  comment: string;
  likes?: string;
}> = ({ frame, username, comment, likes = "2.4K" }) => {
  const pop = spring({
    frame,
    fps: 30,
    config: { damping: 14, stiffness: 120 },
  });
  const floatY = Math.sin(frame / 12) * 4;
  const opacity = interpolate(frame, [0, 10, 275, 310], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (opacity <= 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: "738px",
        left: "55px",
        right: "55px",
        transform: `translateY(${floatY}px) scale(${pop})`,
        opacity,
        zIndex: 88,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "20px",
          padding: "16px 22px",
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.55), 0 0 0 2px rgba(255, 255, 255, 0.9)",
          display: "flex",
          alignItems: "center",
          gap: "16px",
          fontFamily: "'Plus Jakarta Sans', 'Segoe UI', sans-serif",
        }}
      >
        <div
          style={{
            width: "54px",
            height: "54px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #0284c7, #0369a1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ffffff",
            fontWeight: 900,
            fontSize: "24px",
            flexShrink: 0,
          }}
        >
          I
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "3px" }}>
            <span style={{ fontSize: "19px", fontWeight: 800, color: "#0f172a" }}>
              {username}
            </span>
            <span style={{ fontSize: "13px", fontWeight: 700, color: "#64748b" }}>
              • Penonton Setia Kaltim
            </span>
          </div>
          <div style={{ fontSize: "21px", fontWeight: 800, color: "#1e293b", lineHeight: 1.25 }}>
            {`"${comment}"`}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" }}>
          <span style={{ fontSize: "22px", color: "#ef4444" }}>❤️</span>
          <span style={{ fontSize: "13px", fontWeight: 700, color: "#64748b" }}>{likes}</span>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// SHARED SAMARINDA MAHAKAM RIVERBACKDROP & COMPACT PIER TERRACE (Y >= 1710)
// ----------------------------------------------------------------------------
const MahakamRiverBackdrop: React.FC<{ warmDusk?: boolean }> = ({
  warmDusk = false,
}) => {
  const frame = useCurrentFrame();
  const riverShift = (frame * 1.6) % 120;

  return (
    <g>
      <defs>
        <linearGradient id="m2Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080d18" />
          <stop offset="55%" stopColor={warmDusk ? "#1e1b2e" : "#0f172a"} />
          <stop offset="100%" stopColor={warmDusk ? "#3b2824" : "#1e3a5f"} />
        </linearGradient>
        <linearGradient id="mahakamWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0369a1" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="1080" height="1710" fill="url(#m2Sky)" />
      {/* Subtle Engineering Blueprint Grid */}
      {Array.from({ length: 10 }).map((_, idx) => (
        <line
          key={`m2vg-${idx}`}
          x1={idx * 108}
          y1="0"
          x2={idx * 108}
          y2="1710"
          stroke="rgba(56, 189, 248, 0.05)"
          strokeWidth="1.5"
        />
      ))}
      {Array.from({ length: 14 }).map((_, idx) => (
        <line
          key={`m2hg-${idx}`}
          x1="0"
          y1={idx * 120}
          x2="1080"
          y2={idx * 120}
          stroke="rgba(56, 189, 248, 0.05)"
          strokeWidth="1.5"
        />
      ))}

      {/* Samarinda Hills & Lush Borneo Forest Horizon */}
      <path
        d="M 0 1320 Q 220 1235 450 1300 T 1080 1280 L 1080 1420 L 0 1420 Z"
        fill="#14532d"
        opacity="0.65"
      />

      {/* Sungai Kapih (Left Bank) & Simpang Pasir Palaran (Right Bank) */}
      <polygon points="0,1365 215,1365 180,1710 0,1710" fill="#15803d" stroke="#14532d" strokeWidth="3.5" />
      <polygon points="1080,1365 865,1365 900,1710 1080,1710" fill="#15803d" stroke="#14532d" strokeWidth="3.5" />

      {/* Broad Flowing Sungai Mahakam */}
      <rect x="175" y="1395" width="730" height="315" fill="url(#mahakamWater)" />
      {[1445, 1525, 1615].map((wy, idx) => (
        <line
          key={`mw-${idx}`}
          x1="195"
          y1={wy}
          x2="885"
          y2={wy}
          stroke="#7dd3fc"
          strokeWidth="3"
          strokeDasharray="28 32"
          strokeDashoffset={-riverShift}
          opacity="0.45"
        />
      ))}

      {/* Compact Foreground Pier Observation Deck Floor (Y = 1710..1920, 210px height) */}
      <rect x="0" y="1710" width="1080" height="210" fill="#1e293b" stroke="#475569" strokeWidth="4" />
      <rect x="0" y="1710" width="1080" height="14" fill="#38bdf8" opacity="0.35" />
      {Array.from({ length: 9 }).map((_, idx) => (
        <line key={`m2fl-${idx}`} x1={idx * 120} y1="1724" x2={idx * 120} y2="1920" stroke="#334155" strokeWidth="3" />
      ))}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SIGNATURE JEMBATAN MAHKOTA II CABLE-STAYED STRUCTURE (TWIN 78M PYLONS)
// ----------------------------------------------------------------------------
const Mahkota2BridgeStructure: React.FC<{
  deckY?: number;
  pylonTopY?: number;
  gapProgress?: number; // 1 = fully closed deck, <1 = under construction split
  highlightPylons?: boolean;
  showTraffic?: boolean;
}> = ({
  deckY = 1235,
  pylonTopY = 910,
  gapProgress = 1,
  highlightPylons = false,
  showTraffic = true,
}) => {
  const frame = useCurrentFrame();
  const pylonXs = [310, 770];
  const centerGapHalf = (1 - gapProgress) * 145;

  return (
    <g>
      {/* Twin Concrete 78M Pylons seated on riverbank/shallow edge (CENTER RIVER 100% OPEN!) */}
      {pylonXs.map((px, pIdx) => (
        <g key={`m2p-${pIdx}`}>
          {/* Pile Cap & Lower Substructure */}
          <rect x={px - 28} y="1405" width="56" height="45" rx="4" fill="#64748b" stroke="#0f172a" strokeWidth="3" />
          {/* Twin Tapered Concrete H-Pylon Columns rising from pile cap to pylonTopY */}
          <polygon
            points={`${px - 20},1405 ${px - 6},1405 ${px - 3},${pylonTopY} ${px - 13},${pylonTopY}`}
            fill="#f8fafc"
            stroke={highlightPylons ? "#facc15" : "#334155"}
            strokeWidth="3"
          />
          <polygon
            points={`${px + 6},1405 ${px + 20},1405 ${px + 13},${pylonTopY} ${px + 3},${pylonTopY}`}
            fill="#f8fafc"
            stroke={highlightPylons ? "#facc15" : "#334155"}
            strokeWidth="3"
          />
          {/* Pylon Cross-Struts */}
          <rect x={px - 14} y={pylonTopY + 35} width="28" height="14" fill="#e2e8f0" stroke="#334155" strokeWidth="2.5" />
          <rect x={px - 18} y={deckY + 18} width="36" height="16" fill="#cbd5e1" stroke="#334155" strokeWidth="2.5" />

          {/* Aviation Beacon Light on Pylon Peak */}
          <circle cx={px} cy={pylonTopY - 6} r="5" fill="#facc15" />

          {/* Symmetrical Semi-Fan Steel Stay Cables (Cantilever-aware!) */}
          {Array.from({ length: 8 }).map((_, cIdx) => {
            const ay = pylonTopY + 28 + cIdx * 24;
            const reach = 38 + cIdx * 22;
            const leftTargetX = px - reach;
            const rightTargetX = px + reach;
            const attachLeft =
              pIdx === 0 || leftTargetX >= 540 + centerGapHalf;
            const attachRight =
              pIdx === 1 || rightTargetX <= 540 - centerGapHalf;
            return (
              <g key={`m2c-${pIdx}-${cIdx}`}>
                {attachLeft && (
                  <line
                    x1={px - 6}
                    y1={ay}
                    x2={leftTargetX}
                    y2={deckY - 4}
                    stroke={highlightPylons ? "#fef08a" : "#bae6fd"}
                    strokeWidth="2"
                  />
                )}
                {attachRight && (
                  <line
                    x1={px + 6}
                    y1={ay}
                    x2={rightTargetX}
                    y2={deckY - 4}
                    stroke={highlightPylons ? "#fef08a" : "#bae6fd"}
                    strokeWidth="2"
                  />
                )}
              </g>
            );
          })}
        </g>
      ))}

      {/* Road Deck Spanning 1,428m (Split in center if under construction gapProgress < 1) */}
      <rect
        x="0"
        y={deckY - 6}
        width={540 - centerGapHalf}
        height="18"
        fill="#e2e8f0"
        stroke="#0f172a"
        strokeWidth="3.5"
      />
      <rect
        x={540 + centerGapHalf}
        y={deckY - 6}
        width={540 - centerGapHalf}
        height="18"
        fill="#e2e8f0"
        stroke="#0f172a"
        strokeWidth="3.5"
      />

      {/* Forward-Facing City Cars Gliding Left-to-Right When Bridge Is Complete */}
      {showTraffic &&
        gapProgress >= 0.99 &&
        [
          { spd: 4.5, off: 60, col: "#facc15" },
          { spd: 3.4, off: 480, col: "#38bdf8" },
          { spd: 4.1, off: 860, col: "#ef4444" },
        ].map((car, idx) => {
          const cx = ((frame * car.spd + car.off) % 1220) - 80;
          return (
            <g key={`mcar-${idx}`} transform={`translate(${cx}, ${deckY - 18})`}>
              <path d="M 2 10 L 8 2 L 24 2 L 32 8 L 38 9 L 38 14 L 2 14 Z" fill={car.col} stroke="#0f172a" strokeWidth="1.8" />
              <rect x="35" y="10" width="4" height="3" fill="#fef08a" />
              <circle cx="10" cy="14" r="3.5" fill="#0f172a" />
              <circle cx="30" cy="14" r="3.5" fill="#0f172a" />
            </g>
          );
        })}
    </g>
  );
};

// Proportional Engineer Stickman Helper (scale <= 0.16, strictly grounded at Y = 1715)
const KaltimEngineer: React.FC<{
  x: number;
  footY?: number;
  scale?: number;
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  flipX?: boolean;
}> = ({
  x,
  footY = 1715,
  scale = 0.15,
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
// SCENE 1: HOOK — STIKER KOMENTAR @islandjoka3897 & JEMBATAN MAHKOTA II
// ----------------------------------------------------------------------------
const Scene1CommentHookMahkota2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed pop-in so CoverBadge central badge at frames 0..57 stays completely clear
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MahakamRiverBackdrop warmDusk />
        {/* Pylons peak at Y = 935, completely clear of CoverBadge (470..710) & CommentSticker (738..880) */}
        <Mahkota2BridgeStructure deckY={1245} pylonTopY={935} showTraffic />
      </svg>

      {/* EXPLICITLY REQUESTED COMMENT STICKER @islandjoka3897 (floats cleanly at top 738px!) */}
      <CommentSticker
        frame={frame}
        username="@islandjoka3897"
        comment="Bedah Jembatan Mahkota II di Samarinda dong Min!"
        likes="2.4K"
      />

      <KaltimEngineer x={175} scale={0.15} pose="point_forward" face="confident" />
      <KaltimEngineer x={905} scale={0.15} pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card (delayed until CoverBadge docks at frame 58) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g opacity={interpolate(frame, [56, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <TimeForgeTopInfoCard
            category="REKAYASA JEMBATAN KALTIM"
            title="JEMBATAN MAHKOTA II (SAMARINDA)"
            chips={[
              { label: "LOKASI", value: "Sungai Mahakam, Kaltim" },
              { label: "TIPE STRUKTUR", value: "Cable-Stayed Modern", color: "#facc15" },
              { label: "PROYEK", value: "Belasan Tahun Tuntas", color: "#38bdf8" },
            ]}
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: SEJARAH PEMBANGUNAN (2002) — SUNGAI KAPIH <-> SIMPANG PASIR PALARAN
// ----------------------------------------------------------------------------
const Scene2HistoryKapihPalaran: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const arcProgress = interpolate(frame, [25, 220], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MahakamRiverBackdrop />
        <Mahkota2BridgeStructure deckY={1235} pylonTopY={910} showTraffic />

        {/* Geographical Connection Callouts: Sungai Kapih <-> Simpang Pasir, Palaran */}
        <g transform="translate(155, 1315)">
          <rect x="-125" y="-54" width="250" height="58" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="-28" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
            SUNGAI KAPIH
          </text>
          <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="800" fill="#e2e8f0">
            Samarinda Ilir • Mulai 2002
          </text>
        </g>

        <g transform="translate(925, 1315)">
          <rect x="-125" y="-54" width="250" height="58" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-28" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            SIMPANG PASIR
          </text>
          <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="800" fill="#e2e8f0">
            Palaran • Jalur Logistik Baru
          </text>
        </g>

        {/* Animated Connection Route Sweep above Mahakam */}
        <path
          d="M 155 1210 Q 540 1075 925 1210"
          fill="none"
          stroke="#facc15"
          strokeWidth="5"
          strokeDasharray="860"
          strokeDashoffset={860 * (1 - arcProgress)}
        />
        <rect x="370" y="755" width="340" height="48" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3" />
        <text x="540" y="785" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
          MEMECAH KEMACETAN KOTA SAMARINDA
        </text>
      </svg>

      <KaltimEngineer x={175} scale={0.15} pose="point_forward" face="confident" />
      <KaltimEngineer x={905} scale={0.15} pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="SEJARAH PEMBANGUNAN"
          title="KONEKTIVITAS KAPIH – PALARAN"
          chips={[
            { label: "MULAI DIBANGUN", value: "Tahun 2002" },
            { label: "PENGHUBUNG", value: "Sungai Kapih – Palaran", color: "#facc15" },
            { label: "TUJUAN UTAMA", value: "Urai Macet & Logistik", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: PENYESUAIAN KONSTRUKSI PANJANG & RESMI DIBUKA 2017 (1.428 M)
// ----------------------------------------------------------------------------
const Scene3ConstructionClosure2017: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Balanced Cantilever segments close smoothly in center by frame 230 -> Opened 2017!
  const closureProgress = interpolate(frame, [15, 225], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isOpened = closureProgress >= 0.99;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MahakamRiverBackdrop />
        <Mahkota2BridgeStructure
          deckY={1235}
          pylonTopY={910}
          gapProgress={closureProgress}
          showTraffic={isOpened}
        />

        {/* Animated Timeline Milestone Gauge (2002 ----> 2017) */}
        <g transform="translate(140, 795)">
          <line x1="0" y1="0" x2="800" y2="0" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
          <line x1="0" y1="0" x2={800 * closureProgress} y2="0" stroke={isOpened ? "#4ade80" : "#facc15"} strokeWidth="8" strokeLinecap="round" />
          <circle cx="0" cy="0" r="14" fill="#facc15" stroke="#0f172a" strokeWidth="3" />
          <text x="0" y="-24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
            2002
          </text>
          <circle cx="800" cy="0" r="14" fill={isOpened ? "#4ade80" : "#64748b"} stroke="#0f172a" strokeWidth="3" />
          <text x="800" y="-24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill={isOpened ? "#4ade80" : "#94a3b8"}>
            2017 RESMI DIBUKA!
          </text>
        </g>

        {/* Full 1.428 Meter Bridge Length Ruler */}
        <line x1="25" y1="1155" x2="1055" y2="1155" stroke="#38bdf8" strokeWidth="3.5" />
        <rect x="375" y="1126" width="330" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3" />
        <text x="540" y="1154" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#38bdf8">
          PANJANG TOTAL: 1.428 METER
        </text>
      </svg>

      <KaltimEngineer x={190} scale={0.15} pose="proud" face="determined" />
      <KaltimEngineer x={890} scale={0.15} pose="point_forward" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="PENYEMPURNAAN & PERESMIAN"
          title="1.428 M TUNTAS PADA TAHUN 2017"
          chips={[
            { label: "PROSES UJI", value: "Uji Beban & Penyesuaian" },
            { label: "PANJANG JEMBATAN", value: "1.428 Meter", color: "#38bdf8" },
            { label: "RESMI BEROPERASI", value: "Tahun 2017", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: ARSITEKTUR CABLE-STAYED — DUA MENARA PILON 78 M & KABEL BAJA RAKSASA
// ----------------------------------------------------------------------------
const Scene4Pylons78mCableStayed: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const tensionPulse = 0.65 + Math.sin(frame * 0.16) * 0.3;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MahakamRiverBackdrop />

        {/* Monumental Architectural Close-Up on Twin-Column 78M Concrete Pylon */}
        <g transform="translate(540, 0)">
          {/* Deep Riverbank Pier Foundation & Pile Cap */}
          <rect x="-68" y="1425" width="136" height="285" fill="#475569" stroke="#0f172a" strokeWidth="4" />
          <rect x="-85" y="1395" width="170" height="40" rx="6" fill="#94a3b8" stroke="#0f172a" strokeWidth="3.5" />

          {/* Tall Twin Concrete Pylon Columns (78 Meter) */}
          <polygon points="-58,1395 -24,1395 -16,660 -38,660" fill="#f8fafc" stroke="#0f172a" strokeWidth="4" />
          <polygon points="24,1395 58,1395 38,660 16,660" fill="#f8fafc" stroke="#0f172a" strokeWidth="4" />
          {/* Horizontal Upper & Lower Concrete Tie Beams */}
          <rect x="-36" y="750" width="72" height="26" fill="#cbd5e1" stroke="#0f172a" strokeWidth="3" />
          <rect x="-46" y="1095" width="92" height="28" fill="#cbd5e1" stroke="#0f172a" strokeWidth="3" />

          {/* 12 High-Tension Steel Stay Cables per Side holding Deck cleanly */}
          {Array.from({ length: 12 }).map((_, cIdx) => {
            const anchorY = 695 + cIdx * 32;
            const reachX = 95 + cIdx * 38;
            return (
              <g key={`c78-${cIdx}`}>
                <line
                  x1="-22"
                  y1={anchorY}
                  x2={-reachX}
                  y2="1225"
                  stroke="#facc15"
                  strokeWidth="3"
                  opacity={tensionPulse}
                />
                <line
                  x1="22"
                  y1={anchorY}
                  x2={reachX}
                  y2="1225"
                  stroke="#facc15"
                  strokeWidth="3"
                  opacity={tensionPulse}
                />
              </g>
            );
          })}

          {/* Elevated Composite Steel Roadway Deck */}
          <rect x="-540" y="1225" width="1080" height="26" fill="#e2e8f0" stroke="#0f172a" strokeWidth="4" />
          <line x1="-540" y1="1225" x2="540" y2="1225" stroke="#38bdf8" strokeWidth="3.5" />

          {/* 78 Meter Vertical Elevation Ruler */}
          <line x1="255" y1="660" x2="255" y2="1425" stroke="#facc15" strokeWidth="4" strokeDasharray="8 6" />
          <line x1="235" y1="660" x2="275" y2="660" stroke="#facc15" strokeWidth="4" />
          <line x1="235" y1="1425" x2="275" y2="1425" stroke="#facc15" strokeWidth="4" />
          <rect x="275" y="965" width="205" height="62" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="377" y="993" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#facc15">
            TINGGI: 78 METER
          </text>
          <text x="377" y="1015" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#e2e8f0">
            PILON BETON CABLE-STAYED
          </text>
        </g>
      </svg>

      <KaltimEngineer x={175} scale={0.15} pose="point_forward" face="determined" />
      <KaltimEngineer x={905} scale={0.15} pose="proud" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="ARSITEKTUR CABLE-STAYED"
          title="DUA MENARA PILON BETON 78 METER"
          chips={[
            { label: "SISTEM STRUKTUR", value: "Kabel Pancang Modern" },
            { label: "PILON KEMBAR", value: "Beton Setinggi 78 M", color: "#facc15" },
            { label: "PENOPANG DEK", value: "Puluhan Kabel Baja", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: TENGAH SUNGAI BEBAS PILAR — KAPAL TONGKANG RAKSASA MELINTAS AMAN
// ----------------------------------------------------------------------------
const Scene5OpenRiverShipClearance: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Giant Kalimantan Coal Barge + Tugboat moving STRICTLY FORWARD left-to-right under clear span!
  const bargeX = interpolate(frame, [10, 330], [-360, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MahakamRiverBackdrop />
        {/* Elevated Bridge Deck & Pylons showing wide unobstructed center channel! */}
        <Mahkota2BridgeStructure deckY={1085} pylonTopY={775} showTraffic />

        {/* Clear Center Navigation Channel Highlight (Bebas Pilar di Tengah Sungai!) */}
        <rect
          x="335"
          y="1105"
          width="410"
          height="285"
          fill="rgba(74, 222, 128, 0.08)"
          stroke="#4ade80"
          strokeWidth="3.5"
          strokeDasharray="12 8"
        />
        <rect x="360" y="1130" width="360" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3" />
        <text x="540" y="1158" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
          ✓ TENGAH SUNGAI BEBAS PILAR
        </text>

        {/* Forward-Facing Tugboat & Coal Barge Sailing Left-to-Right Beneath Center Span */}
        <g transform={`translate(${bargeX}, 1455)`}>
          {/* Trailing Coal Barge (on Left) */}
          <polygon points="0,30 220,30 205,72 15,72" fill="#334155" stroke="#0f172a" strokeWidth="3.5" />
          {/* Heap of Kalimantan Coal */}
          <polygon points="20,30 65,4 155,4 200,30" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
          {/* Tow Cable */}
          <line x1="220" y1="52" x2="255" y2="52" stroke="#cbd5e1" strokeWidth="3" />
          {/* Forward Tugboat (on Right facing STRICTLY RIGHT!) */}
          <path d="M 255 32 L 340 32 L 358 48 L 340 72 L 260 72 Z" fill="#dc2626" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="282" y="2" width="42" height="30" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="3" />
          <rect x="292" y="8" width="24" height="12" fill="#38bdf8" />
          {/* Wake Ripples behind barge */}
          <line x1="-55" y1="68" x2="-5" y2="68" stroke="#bae6fd" strokeWidth="3.5" strokeDasharray="16 10" />
        </g>
      </svg>

      <KaltimEngineer x={145} scale={0.15} pose="point_forward" face="confident" />
      <KaltimEngineer x={935} scale={0.15} pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="KEUNGGULAN NAVIGASI SUNGAI"
          title="AMAN UNTUK TONGKANG & KAPAL BESAR"
          chips={[
            { label: "ALUR TENGAH", value: "100% Bebas Tiang Pilar", color: "#4ade80" },
            { label: "LINTAS SUNGAI", value: "Tongkang Batu Bara Aman", color: "#facc15" },
            { label: "KEUNTUNGAN", value: "Nol Risiko Tabrak Pilar", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: PEMELIHARAAN SENSOR BEBAN MODERN & TRANSISI KE JEMBATAN MAHULU
// ----------------------------------------------------------------------------
const Scene6SensorsAndMahuluTransition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Switch cleanly at local frame 278 (global 2267, when narration says "Nah, lanjut di video berikutnya... Jembatan Mahulu!")
  const isMahuluPreview = frame >= 278;
  const sensorPulse = interpolate(frame % 75, [0, 75], [8, 42]);
  const sensorOp = interpolate(frame % 75, [0, 75], [0.9, 0]);
  const slideUp = spring({
    frame: Math.max(0, frame - 278),
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MahakamRiverBackdrop warmDusk={isMahuluPreview} />

        {!isMahuluPreview ? (
          <g>
            {/* Active Structural Health Sensors on Mahkota II */}
            <Mahkota2BridgeStructure deckY={1235} pylonTopY={910} highlightPylons showTraffic />

            {/* Cable Tension Telemetry on Left Pylon */}
            <g transform="translate(310, 1065)">
              <circle cx="0" cy="0" r={sensorPulse} fill="none" stroke="#4ade80" strokeWidth="3" opacity={sensorOp} />
              <circle cx="0" cy="0" r="10" fill="#4ade80" />
              <rect x="-125" y="-74" width="250" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="2.5" />
              <text x="0" y="-46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#4ade80">
                TEGANGAN KABEL: OPTIMAL
              </text>
            </g>

            {/* Load Cell Sensor on Center Span Deck */}
            <g transform="translate(540, 1235)">
              <circle cx="0" cy="0" r={sensorPulse} fill="none" stroke="#38bdf8" strokeWidth="3" opacity={sensorOp} />
              <circle cx="0" cy="0" r="10" fill="#38bdf8" />
              <rect x="-130" y="34" width="260" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="2.5" />
              <text x="0" y="62" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#38bdf8">
                SENSOR BEBAN REAL-TIME ✓
              </text>
            </g>
          </g>
        ) : (
          /* Clean Architectural Transition Teasing Twin Brother: Jembatan Mahulu (Steel Through-Arch Samarinda!) */
          <g transform={`translate(0, ${(1 - slideUp) * 140})`} opacity={slideUp}>
            {/* Iconic Mahulu Curved Tied-Arch Steel Bridge Silhouette */}
            <path
              d="M 190 1245 Q 540 835 890 1245"
              fill="none"
              stroke="#facc15"
              strokeWidth="22"
            />
            <path
              d="M 210 1245 Q 540 875 870 1245"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="10"
            />
            {/* Vertical Hanger Suspenders */}
            {Array.from({ length: 13 }).map((_, idx) => {
              const hx = 260 + idx * 46;
              const archRatio = Math.sin(((hx - 190) / 700) * Math.PI);
              const hy = 1245 - archRatio * 205;
              return (
                <line key={`mh-${idx}`} x1={hx} y1={hy} x2={hx} y2="1245" stroke="#bae6fd" strokeWidth="3" />
              );
            })}
            {/* Concrete Piers & Roadway Deck */}
            <rect x="200" y="1245" width="38" height="235" fill="#cbd5e1" stroke="#0f172a" strokeWidth="3.5" />
            <rect x="842" y="1245" width="38" height="235" fill="#cbd5e1" stroke="#0f172a" strokeWidth="3.5" />
            <rect x="0" y="1235" width="1080" height="22" fill="#f8fafc" stroke="#0f172a" strokeWidth="3.5" />

            <rect x="285" y="845" width="510" height="58" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3.5" />
            <text x="540" y="881" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#facc15">
              EPISODE BERIKUTNYA: JEMBATAN MAHULU →
            </text>
          </g>
        )}
      </svg>

      <KaltimEngineer x={175} scale={0.15} pose="proud" face="confident" />
      <KaltimEngineer x={905} scale={0.15} pose="point_forward" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category={isMahuluPreview ? "SEGERA HADIR" : "PEMELIHARAAN MODERN"}
          title={isMahuluPreview ? "NEXT: JEMBATAN MAHULU SAMARINDA" : "SENSOR BEBAN & PERAWATAN KABEL"}
          chips={
            isMahuluPreview
              ? [
                  { label: "KEMBARAN KOTA", value: "Jembatan Mahulu" },
                  { label: "LOKASI", value: "Samarinda, Kaltim", color: "#38bdf8" },
                  { label: "LANJUT", value: "Video Berikutnya!", color: "#facc15" },
                ]
              : [
                  { label: "INSPEKSI", value: "Ketegangan Kabel & Karat" },
                  { label: "TEKNOLOGI", value: "Sensor Beban Real-Time", color: "#38bdf8" },
                  { label: "KONDISI", value: "Terjaga Optimal", color: "#4ade80" },
                ]
          }
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN COMPOSITION
// ----------------------------------------------------------------------------
export const JembatanMahkota2Explainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={15} sfx="stamp" durationInFrames={60} volume={0.48} />
      <SceneSfxCue from={815} sfx="construction" durationInFrames={130} volume={0.44} />
      <SceneSfxCue from={1015} sfx="stamp" durationInFrames={60} volume={0.5} />
      <VehicleSfxCue from={1685} kind="car_pass" durationInFrames={95} volume={0.38} />
      <VehicleSfxCue from={1765} kind="horn" durationInFrames={65} volume={0.32} />
      <SceneSfxCue from={2020} sfx="stamp" durationInFrames={60} volume={0.48} />
      <SceneSfxCue from={2270} sfx="stamp" durationInFrames={65} volume={0.52} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/mahkota2_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="REKAYASA JEMBATAN KALTIM"
      badgeTitle="JEMBATAN MAHKOTA II"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1CommentHookMahkota2 />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2HistoryKapihPalaran />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3ConstructionClosure2017 />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4Pylons78mCableStayed />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5OpenRiverShipClearance />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6SensorsAndMahuluTransition />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
