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
import subtitleData from "../content/jakarta-international-stadium/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked to narration pauses (88.93s = 2668 frames, 1m29s!)
const SCENE_1_START = 0;
const SCENE_1_DUR = 363; // 0..363
const SCENE_2_START = 363;
const SCENE_2_DUR = 473; // 363..836
const SCENE_3_START = 836;
const SCENE_3_DUR = 477; // 836..1313
const SCENE_4_START = 1313;
const SCENE_4_DUR = 464; // 1313..1777
const SCENE_5_START = 1777;
const SCENE_5_DUR = 457; // 1777..2234
const SCENE_6_START = 2234;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 2234..2668

// ----------------------------------------------------------------------------
// COMMENT STICKER FOR EXPLICITLY REQUESTED USER @sellyselly1090
// Placed cleanly at top=738px (clear of CoverBadge 470..710 & TopInfoCard 168..373)
// ----------------------------------------------------------------------------
const CommentSticker: React.FC<{
  frame: number;
  username: string;
  comment: string;
  likes?: string;
}> = ({ frame, username, comment, likes = "3.2K" }) => {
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
            background: "linear-gradient(135deg, #ea580c, #c2410c)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ffffff",
            fontWeight: 900,
            fontSize: "24px",
            flexShrink: 0,
          }}
        >
          S
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "3px" }}>
            <span style={{ fontSize: "19px", fontWeight: 800, color: "#0f172a" }}>
              {username}
            </span>
            <span style={{ fontSize: "13px", fontWeight: 700, color: "#64748b" }}>
              • Penonton Setia Jakarta
            </span>
          </div>
          <div style={{ fontSize: "22px", fontWeight: 800, color: "#1e293b", lineHeight: 1.25 }}>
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
// SHARED NORTH JAKARTA SKYLINE BACKDROP & COMPACT STADIUM CONCOURSE (Y>=1710)
// ----------------------------------------------------------------------------
const JakartaStadiumBackdrop: React.FC<{ warmGlow?: boolean }> = ({
  warmGlow = false,
}) => (
  <g>
    <defs>
      <linearGradient id="jisSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#080d18" />
        <stop offset="55%" stopColor={warmGlow ? "#1f182a" : "#0f172a"} />
        <stop offset="100%" stopColor={warmGlow ? "#3b2314" : "#1e293b"} />
      </linearGradient>
    </defs>

    <rect x="0" y="0" width="1080" height="1710" fill="url(#jisSky)" />
    {/* Subtle Architectural Blueprint Grid */}
    {Array.from({ length: 10 }).map((_, idx) => (
      <line
        key={`jvg-${idx}`}
        x1={idx * 108}
        y1="0"
        x2={idx * 108}
        y2="1710"
        stroke="rgba(251, 146, 60, 0.05)"
        strokeWidth="1.5"
      />
    ))}
    {Array.from({ length: 14 }).map((_, idx) => (
      <line
        key={`jhg-${idx}`}
        x1="0"
        y1={idx * 120}
        x2="1080"
        y2={idx * 120}
        stroke="rgba(251, 146, 60, 0.05)"
        strokeWidth="1.5"
      />
    ))}

    {/* Distant North Jakarta City Skyline Silhouette */}
    <path
      d="M 0 1710 L 0 1440 L 85 1440 L 85 1365 L 175 1365 L 175 1465 L 905 1465 L 905 1380 L 995 1380 L 995 1445 L 1080 1445 L 1080 1710 Z"
      fill="#111827"
    />

    {/* Compact Stadium Plaza Concrete Floor (Y = 1710..1920, 210px height) */}
    <rect x="0" y="1710" width="1080" height="210" fill="#1e293b" stroke="#475569" strokeWidth="4" />
    <rect x="0" y="1710" width="1080" height="14" fill="#fb923c" opacity="0.35" />
    {Array.from({ length: 9 }).map((_, idx) => (
      <line key={`jfl-${idx}`} x1={idx * 120} y1="1724" x2={idx * 120} y2="1920" stroke="#334155" strokeWidth="3" />
    ))}
  </g>
);

// ----------------------------------------------------------------------------
// SIGNATURE JIS ORANGE-WHITE LATTICE STADIUM BOWL & RETRACTABLE ROOF
// ----------------------------------------------------------------------------
const JisMonumentalBowl: React.FC<{
  roofOpenProgress?: number; // 0 = closed tight, 1 = wide open
  baseY?: number;
}> = ({ roofOpenProgress = 0.6, baseY = 1660 }) => {
  const slideOffset = roofOpenProgress * 125;
  const bowlTopY = baseY - 470;

  return (
    <g>
      {/* Sweeping Exterior Lattice Bowl Silhouette (Signature Orange-White Facade) */}
      <path
        d={`M 75 ${baseY} L 115 ${bowlTopY + 95} Q 540 ${bowlTopY + 35} 965 ${bowlTopY + 95} L 1005 ${baseY} Z`}
        fill="#f8fafc"
        stroke="#ea580c"
        strokeWidth="5"
      />
      {/* Diagonal Structural Diamond Lattice Facade Pattern */}
      {Array.from({ length: 11 }).map((_, idx) => {
        const lx = 135 + idx * 78;
        return (
          <g key={`lat-${idx}`}>
            <line x1={lx} y1={bowlTopY + 95} x2={lx - 35} y2={baseY} stroke="#f97316" strokeWidth="3.5" opacity="0.72" />
            <line x1={lx - 35} y1={bowlTopY + 95} x2={lx} y2={baseY} stroke="#f97316" strokeWidth="3.5" opacity="0.72" />
          </g>
        );
      })}
      {/* Concourse Orange Accent Ring Band */}
      <path
        d={`M 95 ${baseY - 125} Q 540 ${baseY - 160} 985 ${baseY - 125}`}
        fill="none"
        stroke="#ea580c"
        strokeWidth="14"
      />

      {/* Emerald FIFA Pitch Glow peeking inside Bowl */}
      <ellipse cx="540" cy={bowlTopY + 115} rx="310" ry="38" fill="#16a34a" opacity="0.45" />

      {/* Outer Fixed Parabolic Steel Perimeter Roof Truss */}
      <path
        d={`M 95 ${bowlTopY + 100} Q 540 ${bowlTopY - 65} 985 ${bowlTopY + 100}`}
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="22"
      />

      {/* Sliding Motorized Retractable Roof Leaves (Left & Right Opening Symmetrically!) */}
      <rect
        x={335 - slideOffset}
        y={bowlTopY + 25}
        width="205"
        height="34"
        rx="6"
        fill="#38bdf8"
        stroke="#0f172a"
        strokeWidth="3.5"
      />
      <rect
        x={540 + slideOffset}
        y={bowlTopY + 25}
        width="205"
        height="34"
        rx="6"
        fill="#38bdf8"
        stroke="#0f172a"
        strokeWidth="3.5"
      />

      {/* Stadium Entrance Arch Gateways at Plinth Base */}
      {[295, 540, 785].map((gx, idx) => (
        <rect key={idx} x={gx - 42} y={baseY - 75} width="84" height="75" rx="8" fill="#0f172a" stroke="#fb923c" strokeWidth="3.5" />
      ))}
    </g>
  );
};

// Proportional Stickman Engineer Helper (scale <= 0.16, feet planted at Y = 1715)
const JakartaEngineer: React.FC<{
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
// SCENE 1: HOOK @sellyselly1090 ("JIS") & ATAP BUKA-TUTUP RAKSASA
// ----------------------------------------------------------------------------
const Scene1CommentHookJis: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed pop-in so CoverBadge at frames 0..57 stays completely unobstructed
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Animated retractable roof smoothly opening & closing right below comment sticker!
  const roofOpen = 0.5 + Math.sin(frame * 0.08) * 0.45;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <JakartaStadiumBackdrop warmGlow />
        {/* Peak well clear below CommentSticker (top 738..878) */}
        <JisMonumentalBowl roofOpenProgress={roofOpen} baseY={1660} />
      </svg>

      {/* EXPLICITLY REQUESTED COMMENT STICKER @sellyselly1090 */}
      <CommentSticker
        frame={frame}
        username="@sellyselly1090"
        comment="JIS"
        likes="3.2K"
      />

      <JakartaEngineer x={175} scale={0.15} pose="point_forward" face="confident" />
      <JakartaEngineer x={905} scale={0.15} pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g opacity={interpolate(frame, [56, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <TimeForgeTopInfoCard
            category="REKAYASA STADION DUNIA"
            title="JAKARTA INTERNATIONAL STADIUM (JIS)"
            chips={[
              { label: "LOKASI", value: "Tanjung Priok, Jakut" },
              { label: "KAPASITAS", value: "82.000 Penonton", color: "#fb923c" },
              { label: "BERAT ATAP", value: "3.900 Ton Baja", color: "#38bdf8" },
            ]}
            accentColor="#fb923c"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: SEJARAH (2019 EKS TAMAN BMW) & SKALA 3 TINGKAT TRIBUN 82.000 KURSI
// ----------------------------------------------------------------------------
const Scene2HistoryTamanBmwThreeTiers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const tierReveal = interpolate(frame, [15, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <JakartaStadiumBackdrop />

        {/* Cross-Section Bowl Cutaway Showing 3 FIFA-Standard Steep Spectator Tiers */}
        <g transform="translate(540, 0)">
          {/* Turf Ground Pitch at Center */}
          <rect x="-250" y="1595" width="500" height="45" fill="#16a34a" stroke="#f8fafc" strokeWidth="3" />
          <line x1="0" y1="1595" x2="0" y2="1640" stroke="#ffffff" strokeWidth="3" />

          {/* Left & Right Concrete Tiered Stands (Tingkat 1, 2, 3) */}
          {[
            { label: "TRIBUN 1", yTop: 1445, xOff: 255, col: "#fb923c" },
            { label: "TRIBUN 2", yTop: 1255, xOff: 325, col: "#38bdf8" },
            { label: "TRIBUN 3", yTop: 1065, xOff: 395, col: "#facc15" },
          ].map((t, idx) => {
            const visible = tierReveal > idx * 0.28;
            if (!visible) return null;
            return (
              <g key={t.label}>
                {/* Stepped Spectator Bowl Stands */}
                <polygon
                  points={`${-t.xOff},${t.yTop} ${-t.xOff + 75},${t.yTop + 140} ${-t.xOff + 75},${t.yTop + 185} ${-t.xOff},${t.yTop + 45}`}
                  fill="#475569"
                  stroke={t.col}
                  strokeWidth="3.5"
                />
                <polygon
                  points={`${t.xOff},${t.yTop} ${t.xOff - 75},${t.yTop + 140} ${t.xOff - 75},${t.yTop + 185} ${t.xOff},${t.yTop + 45}`}
                  fill="#475569"
                  stroke={t.col}
                  strokeWidth="3.5"
                />
                <rect x="-110" y={t.yTop - 8} width="220" height="36" rx="8" fill="rgba(15, 23, 42, 0.9)" stroke={t.col} strokeWidth="2.5" />
                <text x="0" y={t.yTop + 16} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill={t.col}>
                  {t.label} (STANDAR FIFA)
                </text>
              </g>
            );
          })}

          {/* Historic 2019 Transformation Tag */}
          <rect x="-245" y="795" width="490" height="52" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="827" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
            EKS TAMAN BMW (2019) → STADION TERBESAR RI
          </text>
        </g>
      </svg>

      <JakartaEngineer x={155} scale={0.15} pose="point_forward" face="confident" />
      <JakartaEngineer x={925} scale={0.15} pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="SEJARAH & SKALA PROYEK"
          title="EKS TAMAN BMW • 82.000 PENONTON"
          chips={[
            { label: "DIBANGUN", value: "Tahun 2019 (Jakut)" },
            { label: "KAPASITAS", value: "82.000 Kursi", color: "#fb923c" },
            { label: "DESAIN", value: "3 Tingkat Tanpa Lintasan", color: "#4ade80" },
          ]}
          accentColor="#fb923c"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: REKOR MURI — HEAVY LIFTING 3.900 TON DENGAN 16 DONGKAK HIDROLIK (70M)
// ----------------------------------------------------------------------------
const Scene3HeavyLifting16Jacks70m: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Lift massive 3.900-ton roof truss from ground assembly (Y=1440) straight up to 70m roof height (Y=890)!
  const liftProgress = interpolate(frame, [45, 345], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const trussY = interpolate(liftProgress, [0, 1], [1425, 895]);
  const locked = liftProgress >= 0.99;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <JakartaStadiumBackdrop />

        {/* Twin Super-Columns Supporting Top Hydraulic Strand Jacks */}
        {[175, 905].map((cx, idx) => (
          <g key={`scol-${idx}`}>
            <rect x={cx - 32} y="820" width="64" height="890" fill="#475569" stroke="#0f172a" strokeWidth="4" />
            {/* 16 Red Hydraulic Lifting Strand Jacks Cluster at Top */}
            <rect x={cx - 45} y="795" width="90" height="36" rx="6" fill="#dc2626" stroke="#facc15" strokeWidth="3" />
            {/* Vertical High-Tensile Steel Strand Lifting Cables */}
            <line x1={cx - 18} y1="831" x2={cx - 18} y2={trussY} stroke="#facc15" strokeWidth="4" strokeDasharray="8 6" />
            <line x1={cx + 18} y1="831" x2={cx + 18} y2={trussY} stroke="#facc15" strokeWidth="4" strokeDasharray="8 6" />
          </g>
        ))}

        {/* MASSIVE 3.900-TON MAIN ROOF STEEL SPACE-FRAME RISING SERENTAK! */}
        <g transform={`translate(0, ${trussY})`}>
          <rect x="195" y="0" width="690" height="86" rx="8" fill="#e2e8f0" stroke="#0f172a" strokeWidth="4.5" />
          {/* Internal Steel Space-Frame Diagonal Web Truss */}
          {Array.from({ length: 12 }).map((_, wIdx) => (
            <g key={`tr-${wIdx}`}>
              <line x1={215 + wIdx * 55} y1="8" x2={270 + wIdx * 55} y2="78" stroke="#fb923c" strokeWidth="4" />
              <line x1={270 + wIdx * 55} y1="8" x2={215 + wIdx * 55} y2="78" stroke="#0284c7" strokeWidth="3.5" />
            </g>
          ))}
          <rect x="330" y="18" width="420" height="48" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="540" y="49" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#facc15">
            RANGKA ATAP UTAMA: 3.900 TON ↑
          </text>
        </g>

        {/* 70 Meter Elevation Blueprint Ruler + MURI Award Seal upon Lock! */}
        <line x1="975" y1="895" x2="975" y2="1685" stroke="#38bdf8" strokeWidth="4" strokeDasharray="8 6" />
        <rect x="655" y="725" width="315" height="46" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3" />
        <text x="812" y="754" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
          16 DONGKRAK → 70 METER
        </text>

        {locked && (
          <g transform="translate(540, 1215)">
            <rect x="-185" y="-34" width="370" height="62" rx="14" fill="rgba(20, 83, 45, 0.95)" stroke="#4ade80" strokeWidth="4" />
            <text x="0" y="5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#86efac">
              🏆 REKOR MURI PENGANGKATAN ATAP!
            </text>
          </g>
        )}
      </svg>

      <JakartaEngineer x={145} scale={0.15} pose="proud" face="determined" />
      <JakartaEngineer x={935} scale={0.15} pose="point_forward" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="HEAVY LIFTING EKSTREM"
          title="3.900 TON DIANGKAT KE 70 METER"
          chips={[
            { label: "BEBAN ATAP", value: "3.900 Ton Baja Utama" },
            { label: "ALAT PENGANGKAT", value: "16 Dongkrak Hidrolik", color: "#fb923c" },
            { label: "CAPAIAN", value: "Rekor MURI • 70 Meter", color: "#4ade80" },
          ]}
          accentColor="#fb923c"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: RETRACTABLE ROOF OTOMATIS & RUMPUT HIBRIDA (95% ALAMI + 5% SINTETIS)
// ----------------------------------------------------------------------------
const Scene4RetractableAndHybridTurf: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // First 220 frames: sunny open retractable roof nourishing grass; then closes tightly as rain pours!
  const isRaining = frame >= 220;
  const closeRatio = interpolate(frame, [205, 290], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slideOffset = closeRatio * 185;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <JakartaStadiumBackdrop />

        {/* Upper Mechanized Retractable Roof Rails & Motor Leaves */}
        <rect x="65" y="810" width="950" height="22" rx="4" fill="#475569" stroke="#cbd5e1" strokeWidth="3" />
        <rect
          x={325 - slideOffset}
          y="788"
          width="215"
          height="52"
          rx="8"
          fill="#38bdf8"
          stroke="#0f172a"
          strokeWidth="4"
        />
        <rect
          x={540 + slideOffset}
          y="788"
          width="215"
          height="52"
          rx="8"
          fill="#38bdf8"
          stroke="#0f172a"
          strokeWidth="4"
        />
        <rect x="335" y="715" width="410" height="44" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="540" y="743" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
          {isRaining ? "HUJAN TURUN → ATAP MENUTUP OTOMATIS" : "CUACA CERAH → ATAP MEMBUKA (SINAR MATAHARI)"}
        </text>

        {/* Sunbeams OR Rain Drops above Roof */}
        {!isRaining ? (
          <polygon points="390,832 690,832 790,1410 290,1410" fill="rgba(254, 240, 138, 0.14)" />
        ) : (
          <g opacity="0.55">
            {Array.from({ length: 16 }).map((_, idx) => {
              const rx = 85 + idx * 62;
              const ry = 590 + ((frame * 14 + idx * 45) % 195);
              return <line key={idx} x1={rx} y1={ry} x2={rx - 10} y2={ry + 32} stroke="#bae6fd" strokeWidth="3" />;
            })}
          </g>
        )}

        {/* Hybrid Pitch Soil & Multi-Layer Drainage Cross-Section (Y = 1410..1710) */}
        <rect x="135" y="1410" width="810" height="58" fill="#16a34a" stroke="#14532d" strokeWidth="4" />
        {/* Individual Vertical Natural + Blue Synthetic Stitch Fibers */}
        {Array.from({ length: 24 }).map((_, gIdx) => {
          const gx = 165 + gIdx * 32;
          const isSynth = gIdx % 5 === 0;
          return (
            <line
              key={`gf-${gIdx}`}
              x1={gx}
              y1="1412"
              x2={gx}
              y2="1376"
              stroke={isSynth ? "#38bdf8" : "#4ade80"}
              strokeWidth={isSynth ? "5" : "4"}
              strokeLinecap="round"
            />
          );
        })}
        {/* Drainage Sand, Gravel & Subdrain Perforated Pipes */}
        <rect x="135" y="1468" width="810" height="75" fill="#d97706" stroke="#78350f" strokeWidth="3.5" />
        <rect x="135" y="1543" width="810" height="167" fill="#334155" stroke="#0f172a" strokeWidth="4" />
        {[260, 445, 635, 820].map((px, idx) => (
          <circle key={`dr-${idx}`} cx={px} cy="1615" r="24" fill="#0284c7" stroke="#bae6fd" strokeWidth="4" />
        ))}

        <rect x="275" y="1290" width="530" height="52" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3" />
        <text x="540" y="1322" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
          RUMPUT HIBRIDA: 95% ALAMI + 5% SINTETIS
        </text>
      </svg>

      <JakartaEngineer x={115} scale={0.14} pose="point_forward" face="confident" />
      <JakartaEngineer x={965} scale={0.14} pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TEKNOLOGI ARENA FIFA"
          title="ATAP OTOMATIS & RUMPUT HIBRIDA"
          chips={[
            { label: "ATAP STADION", value: "Retractable Motor Rel", color: "#38bdf8" },
            { label: "LAPANGAN", value: "95% Alami + 5% Sintetis", color: "#4ade80" },
            { label: "BAWAH TANAH", value: "Pipa Drainase Cepat", color: "#fb923c" },
          ]}
          accentColor="#fb923c"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: PENYEMPURNAAN AKSES JALAN, JPO & TRANSPORTASI UMUM
// ----------------------------------------------------------------------------
const Scene5AccessUpgradesAndJpo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // TransJakarta Electric Bus gliding forward cleanly along widened JIS avenue!
  const busX = interpolate(frame, [20, 380], [-360, 1160], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [20, 380], [0, 1080], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <JakartaStadiumBackdrop />

        {/* JIS Eastern Gate Facade on Left & Transit Station on Right */}
        <rect x="25" y="1065" width="320" height="445" fill="#f8fafc" stroke="#ea580c" strokeWidth="4.5" />
        <rect x="65" y="1115" width="240" height="58" rx="8" fill="#ea580c" />
        <text x="185" y="1152" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#ffffff">
          GERBANG PENONTON JIS
        </text>

        <rect x="755" y="1145" width="295" height="365" fill="#1e3a8a" stroke="#38bdf8" strokeWidth="4" />
        <rect x="785" y="1185" width="235" height="52" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="902" y="1217" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#38bdf8">
          HALTE TRANSJAKARTA / KRL
        </text>

        {/* Newly Built Elevated JPO Skybridge Linking Stadium & Public Transit */}
        <rect x="285" y="1140" width="510" height="44" rx="8" fill="#e2e8f0" stroke="#fb923c" strokeWidth="4" />
        <line x1="385" y1="1184" x2="385" y2="1510" stroke="#94a3b8" strokeWidth="14" />
        <line x1="695" y1="1184" x2="695" y2="1510" stroke="#94a3b8" strokeWidth="14" />
        <rect x="365" y="1065" width="350" height="42" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
        <text x="540" y="1092" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
          JPO PENGHUBUNG TERINTEGRASI ✓
        </text>

        {/* Widened Multi-Lane JIS Boulevard Roadway (Y = 1510..1710) */}
        <rect x="0" y="1510" width="1080" height="200" fill="#334155" stroke="#475569" strokeWidth="3.5" />
        <line x1="0" y1="1610" x2="1080" y2="1610" stroke="#f8fafc" strokeWidth="5" strokeDasharray="36 28" />

        {/* Forward-Facing TransJakarta Bus Moving Left-to-Right */}
        <g transform={`translate(${busX}, 1505)`}>
          <path d="M 10 34 L 278 34 L 325 88 L 335 155 L 10 155 Z" fill="#0284c7" stroke="#0f172a" strokeWidth="5" />
          <rect x="30" y="54" width="66" height="48" rx="6" fill="#e0f2fe" />
          <rect x="112" y="54" width="66" height="48" rx="6" fill="#e0f2fe" />
          <polygon points="196,54 256,54 298,102 196,102" fill="#bae6fd" />
          <rect x="35" y="114" width="225" height="24" rx="5" fill="#0f172a" stroke="#facc15" strokeWidth="2" />
          <text x="147" y="131" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fef08a">
            TRANSJAKARTA → JIS
          </text>
          <rect x="316" y="114" width="19" height="20" rx="4" fill="#fef08a" />
          <g transform={`translate(84, 155) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="30" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
          </g>
          <g transform={`translate(264, 155) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="30" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
          </g>
        </g>
      </svg>

      {/* Proportional Spectators on Elevated JPO & Ground Concourse */}
      <JakartaEngineer x={495} footY={1142} scale={0.13} pose="point_forward" face="confident" />
      <JakartaEngineer x={155} scale={0.15} pose="proud" face="confident" />
      <JakartaEngineer x={925} scale={0.15} pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="PENYEMPURNAAN INFRASTRUKTUR"
          title="AKSES GERBANG, JPO & TRANSIT"
          chips={[
            { label: "PELEBARAN JALAN", value: "Gerbang Penonton Luas" },
            { label: "AKSES PEJALAN", value: "JPO Penghubung Aman", color: "#facc15" },
            { label: "TRANSPORTASI", value: "Koneksi Bus & Kereta", color: "#38bdf8" },
          ]}
          accentColor="#fb923c"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: PERAWATAN RUMPUT, DRAINASE & CTA PENUTUP ARCHITALES
// ----------------------------------------------------------------------------
const Scene6TurfCareAndCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Switch cleanly at local frame 261 (global 2495, synced to "Nah sobat, stadion ikonik mana lagi...")
  const isCtaPhase = frame >= 261;
  const growRigX = interpolate(Math.sin(frame * 0.03), [-1, 1], [320, 760]);
  const ctaPop = spring({
    frame: Math.max(0, frame - 261),
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <JakartaStadiumBackdrop warmGlow={isCtaPhase} />
        <JisMonumentalBowl roofOpenProgress={0.85} baseY={1660} />

        {/* Mobile Turf Grow-Light Rig over Pitch when caring for grass */}
        {!isCtaPhase ? (
          <g transform={`translate(${growRigX}, 1215)`}>
            <rect x="-110" y="0" width="220" height="22" rx="4" fill="#e2e8f0" stroke="#0f172a" strokeWidth="3" />
            <polygon points="-95,22 95,22 130,150 -130,150" fill="rgba(250, 204, 21, 0.25)" />
            <rect x="-125" y="-54" width="250" height="40" rx="8" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="2.5" />
            <text x="0" y="-28" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#4ade80">
              GROW-LIGHT &amp; DRAINASE AKTIF ✓
            </text>
          </g>
        ) : (
          <g transform={`translate(540, 825) scale(${ctaPop})`}>
            <rect x="-320" y="-44" width="640" height="106" rx="18" fill="rgba(15, 23, 42, 0.95)" stroke="#fb923c" strokeWidth="4" />
            <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#facc15">
              STADION IKONIK MANA LAGI?
            </text>
            <text x="0" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#e2e8f0">
              TULIS REQUEST KAMU DI KOLOM KOMENTAR! 👇
            </text>
          </g>
        )}
      </svg>

      <JakartaEngineer x={175} scale={0.15} pose="proud" face="confident" />
      <JakartaEngineer x={905} scale={0.15} pose="point_forward" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category={isCtaPhase ? "THE ARCHITALES CTA" : "PEMELIHARAAN ARENA"}
          title={isCtaPhase ? "REQUEST STADION BERIKUTNYA!" : "PERAWATAN DRAINASE & RUMPUT"}
          chips={
            isCtaPhase
              ? [
                  { label: "IKON INDONESIA", value: "JIS Jakarta (82K)", color: "#fb923c" },
                  { label: "BERIKUTNYA", value: "GBK / San Siro / Camp Nou?", color: "#38bdf8" },
                  { label: "KOMENTAR", value: "Usulkan Sekarang! 👇", color: "#facc15" },
                ]
              : [
                  { label: "DRAINASE", value: "Bebas Genangan Hujan" },
                  { label: "TEKNOLOGI", value: "Grow-Light & Pangkas", color: "#facc15" },
                  { label: "STANDAR", value: "Rumput FIFA Grade-A", color: "#4ade80" },
                ]
          }
          accentColor="#fb923c"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN COMPOSITION
// ----------------------------------------------------------------------------
export const JakartaInternationalStadiumExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={15} sfx="stamp" durationInFrames={60} volume={0.48} />
      <SceneSfxCue from={880} sfx="construction" durationInFrames={160} volume={0.5} />
      <SceneSfxCue from={1185} sfx="stamp" durationInFrames={65} volume={0.54} />
      <SceneSfxCue from={1535} sfx="rain" durationInFrames={130} volume={0.18} />
      <VehicleSfxCue from={1840} kind="car_pass" durationInFrames={95} volume={0.44} />
      <SceneSfxCue from={2500} sfx="stamp" durationInFrames={65} volume={0.5} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/jis_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="REKAYASA STADION DUNIA"
      badgeTitle="STADION JIS JAKARTA"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1CommentHookJis />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2HistoryTamanBmwThreeTiers />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3HeavyLifting16Jacks70m />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4RetractableAndHybridTurf />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5AccessUpgradesAndJpo />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6TurfCareAndCta />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
