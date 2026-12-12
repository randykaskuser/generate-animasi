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
import subtitleData from "../content/jembatan-mahulu/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked to narration pauses (82.03s = 2461 frames, 1m22s!)
const SCENE_1_START = 0;
const SCENE_1_DUR = 400; // 0..400
const SCENE_2_START = 400;
const SCENE_2_DUR = 385; // 400..785
const SCENE_3_START = 785;
const SCENE_3_DUR = 366; // 785..1151
const SCENE_4_START = 1151;
const SCENE_4_DUR = 404; // 1151..1555
const SCENE_5_START = 1555;
const SCENE_5_DUR = 379; // 1555..1934
const SCENE_6_START = 1934;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1934..2461

// ----------------------------------------------------------------------------
// COMMENT STICKER FOR EXPLICITLY REQUESTED USER @islandjoka3897 (PART 2)
// Placed cleanly at top=738px (clear of CoverBadge 470..710 & TopInfoCard 168..373)
// ----------------------------------------------------------------------------
const CommentSticker: React.FC<{
  frame: number;
  username: string;
  comment: string;
  likes?: string;
}> = ({ frame, username, comment, likes = "2.8K" }) => {
  const pop = spring({
    frame,
    fps: 30,
    config: { damping: 14, stiffness: 120 },
  });
  const floatY = Math.sin(frame / 12) * 4;
  const opacity = interpolate(frame, [0, 10, 290, 325], [0, 1, 1, 0], {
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
            background: "linear-gradient(135deg, #dc2626, #991b1b)",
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
              • Bagian 2 Samarinda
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
// SHARED MAHAKAM ULU RIVER BACKDROP & COMPACT TERRACE FLOOR (Y >= 1710)
// ----------------------------------------------------------------------------
const MahuluRiverBackdrop: React.FC<{ warmGlow?: boolean }> = ({
  warmGlow = false,
}) => {
  const frame = useCurrentFrame();
  const riverShift = (frame * 1.6) % 120;

  return (
    <g>
      <defs>
        <linearGradient id="muSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080d18" />
          <stop offset="55%" stopColor={warmGlow ? "#1f182a" : "#0f172a"} />
          <stop offset="100%" stopColor={warmGlow ? "#3d2424" : "#1e3a5f"} />
        </linearGradient>
        <linearGradient id="muWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0369a1" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="1080" height="1710" fill="url(#muSky)" />
      {/* Subtle Engineering Blueprint Grid */}
      {Array.from({ length: 10 }).map((_, idx) => (
        <line
          key={`muvg-${idx}`}
          x1={idx * 108}
          y1="0"
          x2={idx * 108}
          y2="1710"
          stroke="rgba(248, 113, 113, 0.05)"
          strokeWidth="1.5"
        />
      ))}
      {Array.from({ length: 14 }).map((_, idx) => (
        <line
          key={`muhg-${idx}`}
          x1="0"
          y1={idx * 120}
          x2="1080"
          y2={idx * 120}
          stroke="rgba(248, 113, 113, 0.05)"
          strokeWidth="1.5"
        />
      ))}

      {/* Samarinda Hills Horizon */}
      <path
        d="M 0 1320 Q 260 1245 540 1310 T 1080 1280 L 1080 1420 L 0 1420 Z"
        fill="#14532d"
        opacity="0.62"
      />

      {/* Loa Buah (North/Left Bank) & Sengkotek (South/Right Bank) */}
      <polygon points="0,1365 215,1365 180,1710 0,1710" fill="#15803d" stroke="#14532d" strokeWidth="3.5" />
      <polygon points="1080,1365 865,1365 900,1710 1080,1710" fill="#15803d" stroke="#14532d" strokeWidth="3.5" />

      {/* Broad Sungai Mahakam */}
      <rect x="175" y="1395" width="730" height="315" fill="url(#muWater)" />
      {[1445, 1525, 1615].map((wy, idx) => (
        <line
          key={`muw-${idx}`}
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

      {/* Compact Observation Terrace Floor (Y = 1710..1920, 210px height) */}
      <rect x="0" y="1710" width="1080" height="210" fill="#1e293b" stroke="#475569" strokeWidth="4" />
      <rect x="0" y="1710" width="1080" height="14" fill="#ef4444" opacity="0.35" />
      {Array.from({ length: 9 }).map((_, idx) => (
        <line key={`mufl-${idx}`} x1={idx * 120} y1="1724" x2={idx * 120} y2="1920" stroke="#334155" strokeWidth="3" />
      ))}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SIGNATURE RED STEEL ARCH TRUSS STRUCTURE OF JEMBATAN MAHULU (789 M, ARCH 200 M)
// ----------------------------------------------------------------------------
const MahuluSteelArchBridge: React.FC<{
  deckY?: number;
  archPeakDelta?: number;
  archAssembly?: number; // 0..1 progressive steel truss erection
  freshPaintRed?: boolean;
  showFenders?: boolean;
  showHeavyTrucks?: boolean;
}> = ({
  deckY = 1235,
  archPeakDelta = 265,
  archAssembly = 1,
  freshPaintRed = false,
  showFenders = true,
  showHeavyTrucks = true,
}) => {
  const frame = useCurrentFrame();
  const steelMain = freshPaintRed ? "#ef4444" : "#dc2626";
  const steelTrim = freshPaintRed ? "#fca5a5" : "#b91c1c";

  const spanLeft = 225;
  const spanRight = 855;
  const hangerCount = 13;

  return (
    <g>
      {/* Main Riverbank Concrete Piers supporting the 200m Red Steel Arch */}
      {[spanLeft, spanRight].map((px, idx) => (
        <g key={`mup-${idx}`}>
          <rect x={px - 22} y={deckY + 12} width="44" height={1595 - deckY} fill="#cbd5e1" stroke="#334155" strokeWidth="3.5" />
          {/* Heavy Black & Yellow Protective River Fender Dolphins against Barges */}
          {showFenders && (
            <g transform={`translate(${px}, 1415)`}>
              <rect x="-42" y="0" width="84" height="32" rx="6" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
              <line x1="-26" y1="0" x2="-26" y2="32" stroke="#facc15" strokeWidth="4" />
              <line x1="0" y1="0" x2="0" y2="32" stroke="#facc15" strokeWidth="4" />
              <line x1="26" y1="0" x2="26" y2="32" stroke="#facc15" strokeWidth="4" />
            </g>
          )}
        </g>
      ))}

      {/* Secondary Approach Spans (Total 789 M) */}
      {[105, 975].map((ax, idx) => (
        <rect key={`muap-${idx}`} x={ax - 14} y={deckY + 12} width="28" height={1495 - deckY} fill="#94a3b8" stroke="#334155" strokeWidth="3" />
      ))}

      {/* Continuous Roadway Steel Box-Girder Deck */}
      <rect x="0" y={deckY - 6} width="1080" height="20" fill="#e2e8f0" stroke="#0f172a" strokeWidth="3.5" />

      {/* Iconic Crimson-Red Double-Rib Steel Arch Truss spanning 200m center */}
      <g opacity={Math.min(1, archAssembly * 1.4)}>
        {/* Vertical Hanger Suspender Rods dropping from Arch to Deck */}
        {Array.from({ length: hangerCount }).map((_, idx) => {
          const ratio = (idx + 1) / (hangerCount + 1);
          const hx = spanLeft + ratio * (spanRight - spanLeft);
          const archCurve = Math.sin(ratio * Math.PI);
          const archY = deckY - archCurve * archPeakDelta;
          const visible = ratio <= archAssembly;
          if (!visible) return null;
          return (
            <g key={`muh-${idx}`}>
              <line x1={hx} y1={archY + 16} x2={hx} y2={deckY - 6} stroke="#cbd5e1" strokeWidth="3.5" />
              {/* Truss Web Diagonal X-bracing between outer & inner arch chords */}
              <line x1={hx - 14} y1={archY - 12} x2={hx + 14} y2={archY + 14} stroke={steelTrim} strokeWidth="3.5" />
            </g>
          );
        })}

        {/* Upper & Lower Crimson-Red Steel Arch Chords */}
        <path
          d={`M ${spanLeft} ${deckY - 6} Q 540 ${deckY - 2 * archPeakDelta} ${spanRight} ${deckY - 6}`}
          fill="none"
          stroke={steelMain}
          strokeWidth="16"
          strokeDasharray="1100"
          strokeDashoffset={1100 * (1 - archAssembly)}
        />
        <path
          d={`M ${spanLeft + 18} ${deckY - 6} Q 540 ${deckY - 2 * (archPeakDelta - 28)} ${spanRight - 18} ${deckY - 6}`}
          fill="none"
          stroke={steelTrim}
          strokeWidth="9"
          strokeDasharray="1100"
          strokeDashoffset={1100 * (1 - archAssembly)}
        />
      </g>

      {/* Forward-Facing Heavy Logistics Cargo Trucks Crossing Deck Left-to-Right */}
      {showHeavyTrucks &&
        archAssembly >= 0.99 &&
        [
          { spd: 3.6, off: 40, col: "#facc15" },
          { spd: 3.0, off: 540, col: "#38bdf8" },
        ].map((trk, idx) => {
          const tx = ((frame * trk.spd + trk.off) % 1260) - 90;
          const rot = frame * trk.spd * 7;
          return (
            <g key={`mtrk-${idx}`} transform={`translate(${tx}, ${deckY - 28})`}>
              {/* Cargo Container Trailer on Left */}
              <rect x="0" y="2" width="46" height="18" rx="2" fill={trk.col} stroke="#0f172a" strokeWidth="2" />
              {/* Forward Cab Facing STRICTLY RIGHT */}
              <path d="M 48 6 L 62 6 L 68 13 L 68 20 L 48 20 Z" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
              <rect x="64" y="14" width="5" height="4" fill="#fef08a" />
              <g transform={`translate(12, 21) rotate(${rot})`}>
                <circle cx="0" cy="0" r="4.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1" />
              </g>
              <g transform={`translate(36, 21) rotate(${rot})`}>
                <circle cx="0" cy="0" r="4.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1" />
              </g>
              <g transform={`translate(58, 21) rotate(${rot})`}>
                <circle cx="0" cy="0" r="4.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1" />
              </g>
            </g>
          );
        })}
    </g>
  );
};

// Proportional Stickman Engineer Helper (scale <= 0.16, strictly grounded at Y = 1715)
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
// SCENE 1: HOOK @islandjoka3897 & RANGKA LENGKUNG MERAH JEMBATAN MAHULU
// ----------------------------------------------------------------------------
const Scene1CommentHookMahulu: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed pop so CoverBadge at frames 0..57 stays completely clear
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MahuluRiverBackdrop warmGlow />
        {/* Peak sits cleanly below CommentSticker (top 738..880) */}
        <MahuluSteelArchBridge deckY={1255} archPeakDelta={265} freshPaintRed />
      </svg>

      {/* EXPLICITLY REQUESTED COMMENT STICKER @islandjoka3897 */}
      <CommentSticker
        frame={frame}
        username="@islandjoka3897"
        comment="Lanjut bedah kembarannya Jembatan Mahulu Min!"
        likes="2.8K"
      />

      <KaltimEngineer x={175} scale={0.15} pose="point_forward" face="confident" />
      <KaltimEngineer x={905} scale={0.15} pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g opacity={interpolate(frame, [56, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <TimeForgeTopInfoCard
            category="REKAYASA JEMBATAN KALTIM"
            title="JEMBATAN MAHULU (MAHAKAM ULU)"
            chips={[
              { label: "LOKASI", value: "Samarinda, Kaltim" },
              { label: "IKON VISUAL", value: "Lengkung Baja Merah", color: "#ef4444" },
              { label: "FUNGSI UTAMA", value: "Jalur Angkutan Berat", color: "#facc15" },
            ]}
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: SEJARAH 2006–2009 & JALUR LINGKAR LUAR LOA BUAH – SENGKOTEK
// ----------------------------------------------------------------------------
const Scene2HistoryLoaBuahSengkotek: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const timelineProgress = interpolate(frame, [20, 220], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MahuluRiverBackdrop />
        <MahuluSteelArchBridge deckY={1235} archPeakDelta={265} />

        {/* Geographical Bank Markers: Loa Buah <-> Sengkotek */}
        <g transform="translate(155, 1320)">
          <rect x="-125" y="-54" width="250" height="58" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="-28" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
            LOA BUAH (UTARA)
          </text>
          <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="800" fill="#e2e8f0">
            Jalur Lingkar Luar • 2006
          </text>
        </g>

        <g transform="translate(925, 1320)">
          <rect x="-125" y="-54" width="250" height="58" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-28" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            SENGKOTEK (SELATAN)
          </text>
          <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="800" fill="#e2e8f0">
            Akses Tol &amp; Pelabuhan
          </text>
        </g>

        {/* Construction Progress Timeline 2006 ----> 2009 */}
        <g transform="translate(190, 810)">
          <line x1="0" y1="0" x2="700" y2="0" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
          <line x1="0" y1="0" x2={700 * timelineProgress} y2="0" stroke="#4ade80" strokeWidth="8" strokeLinecap="round" />
          <circle cx="0" cy="0" r="14" fill="#facc15" stroke="#0f172a" strokeWidth="3" />
          <text x="0" y="-24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
            MULAI 2006
          </text>
          <circle cx="700" cy="0" r="14" fill={timelineProgress >= 0.95 ? "#4ade80" : "#64748b"} stroke="#0f172a" strokeWidth="3" />
          <text x="700" y="-24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
            DIRESMIKAN 2009 ✓
          </text>
        </g>
      </svg>

      <KaltimEngineer x={175} scale={0.15} pose="point_forward" face="confident" />
      <KaltimEngineer x={905} scale={0.15} pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="SEJARAH PEMBANGUNAN"
          title="JALUR LINGKAR LUAR (2006–2009)"
          chips={[
            { label: "LINI MASA", value: "2006 – Resmi 2009" },
            { label: "PENGHUBUNG", value: "Loa Buah – Sengkotek", color: "#4ade80" },
            { label: "STATUS", value: "Ring Road Samarinda", color: "#facc15" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: SOLUSI LOGISTIK — TRUK TONASE BESAR TIDAK MASUK PUSAT KOTA
// ----------------------------------------------------------------------------
const Scene3HeavyTruckBypass: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MahuluRiverBackdrop />

        {/* Background Silhouette of Congested Downtown Samarinda Protected from Heavy Trucks */}
        <g opacity="0.65" transform="translate(690, 795)">
          <rect x="0" y="0" width="335" height="190" rx="12" fill="rgba(15, 23, 42, 0.88)" stroke="#38bdf8" strokeWidth="3" />
          <rect x="28" y="42" width="44" height="90" fill="#475569" />
          <rect x="85" y="24" width="52" height="108" fill="#64748b" />
          <rect x="150" y="52" width="46" height="80" fill="#475569" />
          <text x="167" y="165" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#86efac">
            PUSAT KOTA BEBAS TRUK BERAT ✓
          </text>
        </g>

        <MahuluSteelArchBridge deckY={1235} archPeakDelta={265} showHeavyTrucks />

        <rect x="75" y="830" width="380" height="52" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
        <text x="265" y="862" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
          TULANG PUNGGUNG LOGISTIK KALTIM →
        </text>
      </svg>

      <KaltimEngineer x={175} scale={0.15} pose="proud" face="confident" />
      <KaltimEngineer x={905} scale={0.15} pose="point_forward" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="FUNGSI TRANSPORTASI"
          title="PENGURAI KEMACETAN KOTA"
          chips={[
            { label: "MUATAN UTAMA", value: "Truk Batu Bara & Logistik" },
            { label: "DAMPAK POSITIF", value: "Pusat Kota Tidak Padat", color: "#4ade80" },
            { label: "PERAN", value: "Urat Nadi Ekonomi Kaltim", color: "#facc15" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: KONSTRUKSI STEEL ARCH TRUSS (PANJANG 789 M, BENTANG TENGAH 200 M)
// ----------------------------------------------------------------------------
const Scene4SteelArchTrussAssembly: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const archBuild = interpolate(frame, [10, 240], [0.05, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MahuluRiverBackdrop />
        <MahuluSteelArchBridge
          deckY={1235}
          archPeakDelta={295}
          archAssembly={archBuild}
          freshPaintRed
        />

        {/* Blueprint Span Rulers: 200m Main Arch & 789m Total Length */}
        <line x1="225" y1="840" x2="855" y2="840" stroke="#facc15" strokeWidth="4" />
        <line x1="225" y1="820" x2="225" y2="860" stroke="#facc15" strokeWidth="4" />
        <line x1="855" y1="820" x2="855" y2="860" stroke="#facc15" strokeWidth="4" />
        <rect x="355" y="812" width="370" height="46" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
        <text x="540" y="841" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
          BENTANG TENGAH: 200 METER (ARCH TRUSS)
        </text>

        <line x1="25" y1="1300" x2="1055" y2="1300" stroke="#38bdf8" strokeWidth="3.5" />
        <rect x="380" y="1272" width="320" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3" />
        <text x="540" y="1300" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#38bdf8">
          PANJANG TOTAL: 789 METER
        </text>
      </svg>

      <KaltimEngineer x={175} scale={0.15} pose="point_forward" face="determined" />
      <KaltimEngineer x={905} scale={0.15} pose="proud" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TEKNIK STRUKTUR"
          title="RANGKA BAJA PELENGKUNG 789 M"
          chips={[
            { label: "SISTEM RANGKA", value: "Steel Arch Truss" },
            { label: "BENTANG UTAMA", value: "200 Meter Lengkung", color: "#ef4444" },
            { label: "PANJANG TOTAL", value: "789 Meter", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: DISTRIBUSI BEBAN LENGKUNG KE TEPI & RUANG PELAYARAN 21 M
// ----------------------------------------------------------------------------
const Scene5ArchLoadAndShipPassage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const flowDash = -(frame * 4.5);
  // Giant Kalimantan Coal Barge + Tugboat sailing smoothly left-to-right under 21m arch clearance!
  const bargeX = interpolate(frame, [10, 350], [-360, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MahuluRiverBackdrop />
        <MahuluSteelArchBridge deckY={1135} archPeakDelta={265} freshPaintRed />

        {/* Dynamic Load Force Distribution Arrows Along Red Arch Thrust Lines toward Shoreline Piers */}
        <path
          d="M 540 870 Q 340 945 225 1135 L 225 1410"
          fill="none"
          stroke="#facc15"
          strokeWidth="5"
          strokeDasharray="16 14"
          strokeDashoffset={flowDash}
        />
        <path
          d="M 540 870 Q 740 945 855 1135 L 855 1410"
          fill="none"
          stroke="#facc15"
          strokeWidth="5"
          strokeDasharray="16 14"
          strokeDashoffset={flowDash}
        />

        {/* Vertical Clearance Gauge (21 Meter above Mahakam River!) */}
        <line x1="540" y1="1150" x2="540" y2="1405" stroke="#4ade80" strokeWidth="4" strokeDasharray="8 6" />
        <rect x="370" y="1165" width="340" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3" />
        <text x="540" y="1193" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
          RUANG BEBAS KAPAL: 21 METER ✓
        </text>

        {/* Forward-Facing Coal Barge + Tugboat Passing Safely Under Main Arch Span */}
        <g transform={`translate(${bargeX}, 1455)`}>
          <polygon points="0,30 220,30 205,72 15,72" fill="#334155" stroke="#0f172a" strokeWidth="3.5" />
          <polygon points="20,30 65,4 155,4 200,30" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="220" y1="52" x2="255" y2="52" stroke="#cbd5e1" strokeWidth="3" />
          <path d="M 255 32 L 340 32 L 358 48 L 340 72 L 260 72 Z" fill="#dc2626" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="282" y="2" width="42" height="30" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="3" />
          <rect x="292" y="8" width="24" height="12" fill="#38bdf8" />
        </g>
      </svg>

      <KaltimEngineer x={145} scale={0.15} pose="proud" face="determined" />
      <KaltimEngineer x={935} scale={0.15} pose="point_forward" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="MEKANIKA LENGKUNG"
          title="TEKANAN DISALURKAN KE FONDASI TEPI"
          chips={[
            { label: "ALUR GAYA", value: "Lengkung → Pilar Tepi" },
            { label: "TINGGI BEBAS", value: "21 Meter Di Atas Sungai", color: "#4ade80" },
            { label: "NAVIGASI", value: "Tongkang Lewat Aman", color: "#facc15" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: FENDER PELINDUNG PILAR, CAT ANTI-KARAT & CTA KOTA SAMARINDA
// ----------------------------------------------------------------------------
const Scene6FendersPaintAndCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Phase 1 (0..315, global 1934..2249): Pillar Fender Protection + Anti-Rust Repainting
  // Phase 2 (315..527, global 2249..2461): Interactive Mahkota II vs Mahulu Viewer Poll!
  const isPollPhase = frame >= 315;
  const pollPop = spring({
    frame: Math.max(0, frame - 315),
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const shieldPulse = 0.65 + Math.sin(frame * 0.2) * 0.3;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MahuluRiverBackdrop warmGlow={isPollPhase} />
        <MahuluSteelArchBridge deckY={1235} archPeakDelta={265} freshPaintRed showFenders />

        {/* Highlight Protective River Fender Shields around Left & Right Piers */}
        {[225, 855].map((fx, idx) => (
          <g key={`fnd-${idx}`} transform={`translate(${fx}, 1430)`}>
            <ellipse cx="0" cy="0" rx="68" ry="28" fill="none" stroke="#facc15" strokeWidth="4" opacity={shieldPulse} />
            <rect x="-110" y="-70" width="220" height="38" rx="8" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
            <text x="0" y="-45" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#facc15">
              FENDER PELINDUNG PILAR ✓
            </text>
          </g>
        ))}

        {/* Phase 1: Anti-Corrosion Red Steel Paint Tag; Phase 2: Interactive Twin Poll Badges */}
        {!isPollPhase ? (
          <g transform="translate(540, 825)">
            <rect x="-185" y="-26" width="370" height="50" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#ef4444" strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fca5a5">
              PERAWATAN CAT ANTI-KARAT BERKALA
            </text>
          </g>
        ) : (
          <g transform={`translate(540, 800) scale(${pollPop})`}>
            {/* Compact Comparison Choice Badges (strictly under PowerPoint limit, floating seamlessly!) */}
            <rect x="-440" y="-40" width="380" height="120" rx="16" fill="rgba(15, 23, 42, 0.95)" stroke="#38bdf8" strokeWidth="4" />
            <text x="-250" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#38bdf8">
              MAHKOTA II
            </text>
            <text x="-250" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#e2e8f0">
              Cable-Stayed • 1.428 M
            </text>

            <rect x="60" y="-40" width="380" height="120" rx="16" fill="rgba(15, 23, 42, 0.95)" stroke="#ef4444" strokeWidth="4" />
            <text x="250" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#ef4444">
              JEMBATAN MAHULU
            </text>
            <text x="250" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#e2e8f0">
              Steel Arch • 789 M
            </text>

            <text x="0" y="26" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="26" fontWeight="900" fill="#facc15">
              VS
            </text>
          </g>
        )}
      </svg>

      <KaltimEngineer x={175} scale={0.15} pose="proud" face="confident" />
      <KaltimEngineer x={905} scale={0.15} pose="point_forward" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category={isPollPhase ? "DISKUSI WARGA SAMARINDA" : "RENOVASI & PERAWATAN"}
          title={isPollPhase ? "PALING SERING LEWAT MANA?" : "FENDER KUAT & CAT ANTI-KARAT"}
          chips={
            isPollPhase
              ? [
                  { label: "PILIHAN 1", value: "Mahkota II (Kabel)", color: "#38bdf8" },
                  { label: "PILIHAN 2", value: "Mahulu (Lengkung)", color: "#ef4444" },
                  { label: "TULIS DI", value: "Kolom Komentar! 👇", color: "#facc15" },
                ]
              : [
                  { label: "PROTEKSI PILAR", value: "Fender Anti-Benturan" },
                  { label: "RANGKA BAJA", value: "Cat Anti-Karat Merah", color: "#ef4444" },
                  { label: "KEAMANAN", value: "Siap Hadapi Arus Padat", color: "#4ade80" },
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
export const JembatanMahuluExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={15} sfx="stamp" durationInFrames={60} volume={0.48} />
      <VehicleSfxCue from={820} kind="car_pass" durationInFrames={95} volume={0.44} />
      <SceneSfxCue from={1185} sfx="construction" durationInFrames={135} volume={0.48} />
      <VehicleSfxCue from={1610} kind="car_pass" durationInFrames={95} volume={0.4} />
      <VehicleSfxCue from={1690} kind="horn" durationInFrames={65} volume={0.32} />
      <SceneSfxCue from={1980} sfx="construction" durationInFrames={110} volume={0.44} />
      <SceneSfxCue from={2255} sfx="stamp" durationInFrames={65} volume={0.5} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/mahulu_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="REKAYASA JEMBATAN KALTIM"
      badgeTitle="JEMBATAN MAHULU"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1CommentHookMahulu />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2HistoryLoaBuahSengkotek />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3HeavyTruckBypass />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4SteelArchTrussAssembly />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5ArchLoadAndShipPassage />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6FendersPaintAndCta />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
