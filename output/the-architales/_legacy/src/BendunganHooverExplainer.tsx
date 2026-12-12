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
import subtitleData from "../content/bendungan-hoover/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 393; // 0..393
const SCENE_2_START = 393;
const SCENE_2_DUR = 365; // 393..758
const SCENE_3_START = 758;
const SCENE_3_DUR = 354; // 758..1112
const SCENE_4_START = 1112;
const SCENE_4_DUR = 367; // 1112..1479
const SCENE_5_START = 1479;
const SCENE_5_DUR = 360; // 1479..1839
const SCENE_6_START = 1839;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1839..2216

// ----------------------------------------------------------------------------
// SHARED BLACK CANYON RED-VOLCANIC GORGE BACKDROP & COMPACT FLOOR (Y >= 1710)
// ----------------------------------------------------------------------------
const BlackCanyonBackdrop: React.FC<{ warmGlow?: boolean }> = ({
  warmGlow = false,
}) => (
  <g>
    <defs>
      <linearGradient id="bhSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#080d18" />
        <stop offset="55%" stopColor={warmGlow ? "#1e1b2e" : "#0f172a"} />
        <stop offset="100%" stopColor={warmGlow ? "#431407" : "#1e293b"} />
      </linearGradient>
      <linearGradient id="canyonRockLeft" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#7c2d12" />
        <stop offset="100%" stopColor="#431407" />
      </linearGradient>
      <linearGradient id="canyonRockRight" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9a3412" />
        <stop offset="100%" stopColor="#431407" />
      </linearGradient>
    </defs>

    <rect x="0" y="0" width="1080" height="1710" fill="url(#bhSky)" />
    {/* Blueprint Structural Grid */}
    {Array.from({ length: 10 }).map((_, idx) => (
      <line
        key={`bhvg-${idx}`}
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
        key={`bhhg-${idx}`}
        x1="0"
        y1={idx * 120}
        x2="1080"
        y2={idx * 120}
        stroke="rgba(251, 146, 60, 0.05)"
        strokeWidth="1.5"
      />
    ))}

    {/* Steep Rugged Black Canyon Cliffs (Nevada Left / Arizona Right) */}
    <polygon
      points="0,785 215,835 315,1235 365,1710 0,1710"
      fill="url(#canyonRockLeft)"
      stroke="#292524"
      strokeWidth="4"
    />
    <polygon
      points="1080,785 865,835 765,1235 715,1710 1080,1710"
      fill="url(#canyonRockRight)"
      stroke="#292524"
      strokeWidth="4"
    />

    {/* Compact Observation Canyon Terrace Floor (Y = 1710..1920, 210px height) */}
    <rect x="0" y="1710" width="1080" height="210" fill="#1e293b" stroke="#475569" strokeWidth="4" />
    <rect x="0" y="1710" width="1080" height="14" fill="#fb923c" opacity="0.35" />
    {Array.from({ length: 9 }).map((_, idx) => (
      <line key={`bhfl-${idx}`} x1={idx * 120} y1="1724" x2={idx * 120} y2="1920" stroke="#334155" strokeWidth="3" />
    ))}
  </g>
);

// Proportional Stickman Engineer Helper (scale <= 0.16, strictly grounded at Y = 1715)
const CanyonEngineer: React.FC<{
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
// SCENE 1: 1931–1936 — BENDUNGAN HOOVER 221 M DI BLACK CANYON SUNGAI COLORADO
// ----------------------------------------------------------------------------
const Scene1BlackCanyonHoover: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed pop-in so frames 0..57 behind CoverBadge remain clear sky
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const rulerProg = interpolate(frame, [68, 175], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const car1X = ((frame * 4.4 + 220) % 720) + 180;
  const car2X = ((frame * 3.2 + 490) % 720) + 180;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BlackCanyonBackdrop warmGlow />

        {/* Calm Blue Lake Mead Reservoir behind Dam Crest */}
        <path d="M 195 835 Q 540 800 885 835 L 865 925 Q 540 895 215 925 Z" fill="#0ea5e9" stroke="#bae6fd" strokeWidth="3" />

        {/* Iconic Art Deco Cylindrical Intake Towers behind Dam Face */}
        {[290, 395, 685, 790].map((tx, idx) => (
          <g key={`it-${idx}`}>
            <rect x={tx - 16} y="785" width="32" height="115" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="3" />
            <rect x={tx - 20} y="772" width="40" height="16" rx="3" fill="#f8fafc" stroke="#334155" strokeWidth="2.5" />
          </g>
        ))}

        {/* Sweeping Concave/Convex Concrete Wall of Hoover Dam (221M) */}
        <path
          d="M 185 885 Q 540 965 895 885 L 775 1595 Q 540 1635 305 1595 Z"
          fill="#e2e8f0"
          stroke="#475569"
          strokeWidth="5"
        />
        {/* Vertical Concrete Buttress Ribs on Downstream Face */}
        {[345, 445, 540, 635, 735].map((rx, idx) => (
          <line key={`dr-${idx}`} x1={rx} y1="935" x2={rx} y2="1595" stroke="#94a3b8" strokeWidth="3.5" opacity="0.6" />
        ))}

        {/* Crest Highway Deck (US-93) + Forward-Facing Vehicles Crossing Dam */}
        <path
          d="M 175 885 Q 540 965 905 885"
          fill="none"
          stroke="#f8fafc"
          strokeWidth="16"
        />
        {[car1X, car2X].map((cx, idx) => {
          const t = (cx - 180) / 720;
          const cy = 885 + Math.sin(t * Math.PI) * 38;
          return (
            <g key={`hc-${idx}`} transform={`translate(${cx}, ${cy - 14})`}>
              <rect x="0" y="0" width="26" height="10" rx="3" fill={idx === 0 ? "#ef4444" : "#facc15"} stroke="#0f172a" strokeWidth="1.5" />
              <rect x="23" y="3" width="4" height="4" fill="#fef08a" />
            </g>
          );
        })}

        {/* Turquoise Regulated Tailwater Flow Out of Powerhouse Base */}
        <rect x="295" y="1585" width="490" height="125" fill="#0284c7" />

        {/* Vertical 221-Meter Height Dimension Ruler */}
        <g opacity={rulerProg}>
          <line x1="540" y1="910" x2="540" y2={910 + 685 * rulerProg} stroke="#facc15" strokeWidth="4" strokeDasharray="8 6" />
          <rect x="415" y="1195" width="250" height="62" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="540" y="1223" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#facc15">
            TINGGI: 221 METER
          </text>
          <text x="540" y="1245" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#e2e8f0">
            BLACK CANYON • 1931–1936
          </text>
        </g>
      </svg>

      <CanyonEngineer x={175} scale={0.15} pose="point_forward" face="confident" />
      <CanyonEngineer x={905} scale={0.15} pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g opacity={interpolate(frame, [56, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <TimeForgeTopInfoCard
            category="REKAYASA BENDUNGAN DUNIA"
            title="BENDUNGAN HOOVER (1931–1936)"
            chips={[
              { label: "LOKASI", value: "Black Canyon (NV–AZ)" },
              { label: "TINGGI DINDING", value: "221 Meter", color: "#facc15" },
              { label: "MISI UTAMA", value: "Jinakkan Sungai Colorado", color: "#38bdf8" },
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
// SCENE 2: PENGALIHAN SUNGAI — 4 TEROWONGAN RAKSASA TEMBUS DINDING GUNUNG
// ----------------------------------------------------------------------------
const Scene2FourDiversionTunnels: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const flowDash = -(frame * 5.2);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BlackCanyonBackdrop />

        {/* Dry Cofferdammed Colorado Riverbed at Center (Menunggu Pengecoran Fondasi) */}
        <rect x="335" y="1265" width="410" height="445" fill="#78350f" opacity="0.55" />
        <rect x="345" y="1355" width="390" height="58" rx="12" fill="rgba(20, 83, 45, 0.94)" stroke="#4ade80" strokeWidth="3" />
        <text x="540" y="1390" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#86efac">
          DASAR NGARAI KERING UNTUK FONDASI ✓
        </text>

        {/* 4 Giant Concrete-Lined Diversion Tunnels Bored Through Left & Right Canyon Rock! */}
        {/* 2 Left Nevada Cliff Tunnels */}
        <path d="M 390 795 C 125 895, 115 1395, 345 1625" fill="none" stroke="#0f172a" strokeWidth="36" />
        <path d="M 390 795 C 125 895, 115 1395, 345 1625" fill="none" stroke="#0284c7" strokeWidth="22" />
        <path d="M 390 795 C 125 895, 115 1395, 345 1625" fill="none" stroke="#bae6fd" strokeWidth="5" strokeDasharray="18 22" strokeDashoffset={flowDash} />

        <path d="M 435 835 C 215 955, 205 1365, 395 1605" fill="none" stroke="#0f172a" strokeWidth="32" />
        <path d="M 435 835 C 215 955, 205 1365, 395 1605" fill="none" stroke="#0284c7" strokeWidth="18" />
        <path d="M 435 835 C 215 955, 205 1365, 395 1605" fill="none" stroke="#bae6fd" strokeWidth="4" strokeDasharray="16 20" strokeDashoffset={flowDash} />

        {/* 2 Right Arizona Cliff Tunnels */}
        <path d="M 690 795 C 955 895, 965 1395, 735 1625" fill="none" stroke="#0f172a" strokeWidth="36" />
        <path d="M 690 795 C 955 895, 965 1395, 735 1625" fill="none" stroke="#0284c7" strokeWidth="22" />
        <path d="M 690 795 C 955 895, 965 1395, 735 1625" fill="none" stroke="#bae6fd" strokeWidth="5" strokeDasharray="18 22" strokeDashoffset={flowDash} />

        <path d="M 645 835 C 865 955, 875 1365, 685 1605" fill="none" stroke="#0f172a" strokeWidth="32" />
        <path d="M 645 835 C 865 955, 875 1365, 685 1605" fill="none" stroke="#0284c7" strokeWidth="18" />
        <path d="M 645 835 C 865 955, 875 1365, 685 1605" fill="none" stroke="#bae6fd" strokeWidth="4" strokeDasharray="16 20" strokeDashoffset={flowDash} />

        {/* Upstream River Intake Pool */}
        <ellipse cx="540" cy="795" rx="195" ry="44" fill="#0ea5e9" stroke="#bae6fd" strokeWidth="3" />

        <rect x="295" y="1015" width="490" height="52" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
        <text x="540" y="1047" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
          4 TEROWONGAN RAKSASA MENEMBUS BATU GUNUNG
        </text>
      </svg>

      <CanyonEngineer x={175} scale={0.15} pose="point_forward" face="determined" />
      <CanyonEngineer x={905} scale={0.15} pose="proud" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="PENGALIHAN SUNGAI"
          title="4 TEROWONGAN MENEMBUS GUNUNG"
          chips={[
            { label: "JUMLAH SALURAN", value: "4 Terowongan Raksasa" },
            { label: "METODE BOR", value: "Tembus Dinding Batu", color: "#fb923c" },
            { label: "HASIL", value: "Dasar Ngarai Mengering", color: "#4ade80" },
          ]}
          accentColor="#fb923c"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: DESAIN ARCH-GRAVITY DAM (ALAS 200 M) MENYALURKAN BEBAN KE TEBING
// ----------------------------------------------------------------------------
const Scene3ArchGravityMechanics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const flowDash = -(frame * 4.2);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BlackCanyonBackdrop />

        {/* Architectural Overhead/Profile Mechanics of Arch-Gravity Dam pressing into Canyon Cliffs */}
        {/* Upstream Lake Mead Water Pressing Downward Against Convex Concrete Arch */}
        <path d="M 185 755 L 895 755 L 895 1035 Q 540 935 185 1035 Z" fill="#0284c7" opacity="0.82" />

        {/* Convex Concrete Arch Curve (Thinner crest -> 200M Thick Base!) */}
        <path
          d="M 175 1035 Q 540 925 905 1035 L 865 1355 Q 540 1235 215 1355 Z"
          fill="#e2e8f0"
          stroke="#facc15"
          strokeWidth="5"
        />
        <text x="540" y="1145" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#0f172a">
          ARCH-GRAVITY DAM (ALAS 200 M)
        </text>

        {/* Animated Hydraulic Force Vectors Redirecting Outward into Black Canyon Cliffs! */}
        {[340, 440, 540, 640, 740].map((fx, idx) => (
          <line
            key={`wf-${idx}`}
            x1={fx}
            y1="820"
            x2={fx}
            y2="985"
            stroke="#bae6fd"
            strokeWidth="5"
            strokeDasharray="12 10"
            strokeDashoffset={flowDash}
          />
        ))}
        {/* Curved Compression Thrust Lines Pressing Into Left & Right Rock Walls */}
        <path
          d="M 540 1075 Q 320 1085 145 1215"
          fill="none"
          stroke="#ef4444"
          strokeWidth="6"
          strokeDasharray="16 14"
          strokeDashoffset={flowDash}
        />
        <path
          d="M 540 1075 Q 760 1085 935 1215"
          fill="none"
          stroke="#ef4444"
          strokeWidth="6"
          strokeDasharray="16 14"
          strokeDashoffset={flowDash}
        />

        {/* Base Wedge Thickness Dimension Callout (200 Meter Thick Base!) */}
        <line x1="365" y1="1505" x2="715" y2="1505" stroke="#facc15" strokeWidth="5" />
        <line x1="365" y1="1485" x2="365" y2="1525" stroke="#facc15" strokeWidth="5" />
        <line x1="715" y1="1485" x2="715" y2="1525" stroke="#facc15" strokeWidth="5" />
        <rect x="385" y="1535" width="310" height="46" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
        <text x="540" y="1564" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
          TEBAL ALAS BETON: 200 METER
        </text>
      </svg>

      <CanyonEngineer x={175} scale={0.15} pose="proud" face="determined" />
      <CanyonEngineer x={905} scale={0.15} pose="point_forward" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="DESAIN STRUKTUR"
          title="LENGKUNG GRAVITASI (ALAS 200 M)"
          chips={[
            { label: "BENTUK", value: "Lengkung Ke Hulu" },
            { label: "TEBAL ALAS", value: "200 Meter Beton Masif", color: "#fb923c" },
            { label: "MEKANIKA", value: "Beban Menekan Tebing", color: "#4ade80" },
          ]}
          accentColor="#fb923c"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: PENGECORAN BLOK KOLOM TERPISAH CEGAH PENDINGINAN 125 TAHUN
// ----------------------------------------------------------------------------
const Scene4InterlockingConcreteBlocks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const pouredCount = Math.floor(
    interpolate(frame, [10, 260], [4, 24], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const bucketY = 740 + Math.abs(Math.sin(frame * 0.08)) * 120;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BlackCanyonBackdrop />

        {/* Overhead Highline Construction Cableway & Concrete Pouring Bucket */}
        <line x1="85" y1="735" x2="995" y2="735" stroke="#facc15" strokeWidth="4" />
        <line x1="540" y1="735" x2="540" y2={bucketY} stroke="#cbd5e1" strokeWidth="3.5" />
        <polygon points={`515,${bucketY} 565,${bucketY} 555,${bucketY + 46} 525,${bucketY + 46}`} fill="#fb923c" stroke="#0f172a" strokeWidth="3" />

        {/* Checkerboard Interlocking Concrete Column Blocks rising Row by Row! */}
        {Array.from({ length: 4 }).map((_, row) =>
          Array.from({ length: 6 }).map((__, col) => {
            const idx = (3 - row) * 6 + col;
            if (idx >= pouredCount) return null;
            const bx = 270 + col * 90;
            const by = 1140 + row * 110;
            const isWarm = idx >= pouredCount - 3;
            return (
              <rect
                key={`blk-${row}-${col}`}
                x={bx}
                y={by}
                width="84"
                height="104"
                rx="4"
                fill={isWarm ? "#fb923c" : "#cbd5e1"}
                stroke="#0f172a"
                strokeWidth="3.5"
              />
            );
          }),
        )}

        {/* Why Solid Pour Fails Warning Callout vs Column Blocks Solution */}
        <rect x="65" y="795" width="335" height="92" rx="12" fill="rgba(127, 29, 29, 0.94)" stroke="#ef4444" strokeWidth="3" />
        <text x="232" y="832" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fca5a5">
          TUANGAN UTUH = 125 TAHUN DINGIN
        </text>
        <text x="232" y="864" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#fecaca">
          ✗ Panas Kimia Bikin Beton Retak Hancur
        </text>

        <rect x="680" y="795" width="335" height="92" rx="12" fill="rgba(20, 83, 45, 0.94)" stroke="#4ade80" strokeWidth="3" />
        <text x="847" y="832" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#86efac">
          BLOK KOLOM TERPISAH ✓
        </text>
        <text x="847" y="864" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#dcfce7">
          Antisipasi Retak Susut &amp; Panas
        </text>
      </svg>

      <CanyonEngineer x={155} scale={0.15} pose="point_forward" face="determined" />
      <CanyonEngineer x={925} scale={0.15} pose="proud" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TEKNIK PENGECORAN"
          title="RIBUAN BLOK KOLOM TERPISAH"
          chips={[
            { label: "JIKA UTUH", value: "125 Tahun Baru Dingin", color: "#ef4444" },
            { label: "SOLUSI", value: "Blok Kolom Terpisah", color: "#facc15" },
            { label: "MANFAAT", value: "Mencegah Retak Hancur", color: "#4ade80" },
          ]}
          accentColor="#fb923c"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: JARINGAN PIPA AIR ES PENDINGIN DI DALAM BLOK BETON
// ----------------------------------------------------------------------------
const Scene5IceWaterCoolingPipes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const coolRatio = interpolate(frame, [20, 260], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flowDash = -(frame * 5.2);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BlackCanyonBackdrop />

        {/* Cross-Section Cutaway of Active Concrete Block Cooling Rapidly */}
        <g transform="translate(540, 1185)">
          {/* Concrete Block transitioning from hot amber to cooled grey-blue */}
          <rect
            x="-235"
            y="-235"
            width="470"
            height="470"
            rx="16"
            fill={coolRatio < 0.45 ? "#f97316" : coolRatio < 0.78 ? "#94a3b8" : "#cbd5e1"}
            stroke="#38bdf8"
            strokeWidth="6"
          />

          {/* Embedded Serpentine Icy-Water Steel Cooling Pipe Loops inside Concrete */}
          <path
            d="M -290 -165 L 175 -165 Q 205 -165 205 -135 Q 205 -105 175 -105 L -175 -105 Q -205 -105 -205 -75 Q -205 -45 -175 -45 L 175 -45 Q 205 -45 205 -15 Q 205 15 175 15 L -175 15 Q -205 15 -205 45 Q -205 75 -175 75 L 175 75 Q 205 75 205 105 Q 205 135 175 135 L -290 135"
            fill="none"
            stroke="#0f172a"
            strokeWidth="26"
            strokeLinejoin="round"
          />
          <path
            d="M -290 -165 L 175 -165 Q 205 -165 205 -135 Q 205 -105 175 -105 L -175 -105 Q -205 -105 -205 -75 Q -205 -45 -175 -45 L 175 -45 Q 205 -45 205 -15 Q 205 15 175 15 L -175 15 Q -205 15 -205 45 Q -205 75 -175 75 L 175 75 Q 205 75 205 105 Q 205 135 175 135 L -290 135"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="14"
            strokeDasharray="24 18"
            strokeDashoffset={flowDash}
            strokeLinejoin="round"
          />

          {/* Ice Plant Feed Tag on Left */}
          <rect x="-435" y="-215" width="215" height="62" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3" />
          <text x="-327" y="-187" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
            ❄ PIPA AIR ES MASUK
          </text>
          <text x="-327" y="-165" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#e2e8f0">
            Ratusan KM Pipa Baja
          </text>

          <rect x="-185" y="255" width="370" height="46" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="284" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
            PADAT MERATA DALAM HITUNGAN BULAN ✓
          </text>
        </g>
      </svg>

      <CanyonEngineer x={175} scale={0.15} pose="proud" face="confident" />
      <CanyonEngineer x={905} scale={0.15} pose="point_forward" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="PENDINGINAN AKTIF"
          title="PIPA AIR ES DI DALAM BETON"
          chips={[
            { label: "JARINGAN", value: "Ratusan KM Pipa Baja" },
            { label: "MEDIA PENDINGIN", value: "Aliran Air Es Aktif", color: "#38bdf8" },
            { label: "HASIL AKHIR", value: "Kuat Dalam Hitungan Bulan", color: "#4ade80" },
          ]}
          accentColor="#fb923c"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: PEMELIHARAAN 17 TURBIN PEMBANGKIT HIDROELEKTRIK HINGGA KINI
// ----------------------------------------------------------------------------
const Scene6HydroTurbinePowerhouse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const turbineSpin = frame * 14;
  const flowDash = -(frame * 5.8);
  const pulse = interpolate(frame % 60, [0, 60], [0, 1]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <BlackCanyonBackdrop warmGlow />

        {/* Powerhouse Hydroelectric Cutaway at Hoover Dam Base */}
        <rect x="215" y="1095" width="650" height="615" fill="#1e293b" stroke="#64748b" strokeWidth="5" />
        <rect x="195" y="835" width="690" height="190" fill="#0284c7" stroke="#bae6fd" strokeWidth="3.5" />

        {/* Steep Steel Penstock Water Chutes Driving Spinning Turbines */}
        {[385, 695].map((tx, idx) => (
          <g key={`tb-${idx}`}>
            <line x1={tx} y1="995" x2={tx} y2="1425" stroke="#0f172a" strokeWidth="44" />
            <line x1={tx} y1="995" x2={tx} y2="1425" stroke="#0ea5e9" strokeWidth="26" />
            <line x1={tx} y1="995" x2={tx} y2="1425" stroke="#e0f2fe" strokeWidth="6" strokeDasharray="16 18" strokeDashoffset={flowDash} />

            {/* Spinning Hydro Turbine Wheel */}
            <g transform={`translate(${tx}, 1455) rotate(${turbineSpin})`}>
              <circle cx="0" cy="0" r="68" fill="#334155" stroke="#facc15" strokeWidth="5" />
              {[0, 45, 90, 135].map((deg) => (
                <line
                  key={deg}
                  x1={-56 * Math.cos((deg * Math.PI) / 180)}
                  y1={-56 * Math.sin((deg * Math.PI) / 180)}
                  x2={56 * Math.cos((deg * Math.PI) / 180)}
                  y2={56 * Math.sin((deg * Math.PI) / 180)}
                  stroke="#fb923c"
                  strokeWidth="7"
                />
              ))}
              <circle cx="0" cy="0" r="18" fill="#facc15" />
            </g>

            {/* Electric Power Line Upward to Canyon Rim Transmission Towers */}
            <line x1={tx} y1="1385" x2={tx} y2="1125" stroke="#facc15" strokeWidth="5" strokeDasharray="12 10" />
            <circle cx={tx} cy={1385 - pulse * 240} r="9" fill="#fde047" />
          </g>
        ))}

        {/* Clean Powerhouse Banner Badge */}
        <rect x="330" y="1145" width="420" height="58" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
        <text x="540" y="1181" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#facc15">
          ⚡ 17 TURBIN HIDROELEKTRIK AKTIF ✓
        </text>
      </svg>

      {/* Powerhouse Maintenance Engineers */}
      <CanyonEngineer x={175} scale={0.15} pose="proud" face="confident" />
      <CanyonEngineer x={905} scale={0.15} pose="point_forward" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="PEMELIHARAAN ENERGI KINI"
          title="17 TURBIN PEMBANGKIT LISTRIK"
          chips={[
            { label: "KAPASITAS", value: "17 Generator Turbin" },
            { label: "PEMANTAUAN", value: "Sensor Struktur & Pipa", color: "#38bdf8" },
            { label: "MANFAAT", value: "Listrik Jutaan Warga AS", color: "#4ade80" },
          ]}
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
export const BendunganHooverExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={15} sfx="stamp" durationInFrames={60} volume={0.48} />
      <VehicleSfxCue from={75} kind="car_pass" durationInFrames={95} volume={0.38} />
      <SceneSfxCue from={425} sfx="construction" durationInFrames={130} volume={0.48} />
      <SceneSfxCue from={1515} sfx="rain" durationInFrames={130} volume={0.18} />
      <SceneSfxCue from={1875} sfx="stamp" durationInFrames={65} volume={0.5} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/hoover_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="REKAYASA BENDUNGAN DUNIA"
      badgeTitle="BENDUNGAN HOOVER"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1BlackCanyonHoover />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2FourDiversionTunnels />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3ArchGravityMechanics />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4InterlockingConcreteBlocks />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5IceWaterCoolingPipes />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6HydroTurbinePowerhouse />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
