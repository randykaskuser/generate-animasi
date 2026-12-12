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
  VehicleSfxCue,
} from "./components/timeforge/TimeForgeTemplates";
import type { KineticWord } from "./components/timeforge/KineticSubtitle";
import subtitleData from "../content/taipei-101/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 311; // 0..311
const SCENE_2_START = 311;
const SCENE_2_DUR = 359; // 311..670
const SCENE_3_START = 670;
const SCENE_3_DUR = 367; // 670..1037
const SCENE_4_START = 1037;
const SCENE_4_DUR = 289; // 1037..1326
const SCENE_5_START = 1326;
const SCENE_5_DUR = 358; // 1326..1684
const SCENE_6_START = 1684;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1684..2063

// ----------------------------------------------------------------------------
// PROPORTIONAL ENGINEER FIGURE WRAPPER (1000x1600 Stickman -> scale 0.135..0.15)
// ----------------------------------------------------------------------------
const TaipeiEngineer: React.FC<{
  x: number;
  footY?: number;
  scale?: number;
  accessory?: "hard_hat" | "none";
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  flipX?: boolean;
}> = ({
  x,
  footY = 1710,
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
// SHARED TAIPEI XINYI SKYLINE & BASIN BACKDROP + COMPACT PLAZA FLOOR (Y >= 1705)
// ----------------------------------------------------------------------------
const TaipeiBasinBackdrop: React.FC<{
  stormSky?: boolean;
  showTraffic?: boolean;
}> = ({ stormSky = false, showTraffic = false }) => {
  const frame = useCurrentFrame();
  const shuttleX = ((frame * 4.5 + 140) % 1300) - 220;

  return (
    <g>
      <defs>
        <linearGradient id="tpeSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080d18" />
          <stop offset="55%" stopColor={stormSky ? "#1e1b4b" : "#0f172a"} />
          <stop offset="100%" stopColor={stormSky ? "#334155" : "#1e293b"} />
        </linearGradient>
        <linearGradient id="tpeBambooGlass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0369a1" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </linearGradient>
        <radialGradient id="goldDamperGlow" cx="0.38" cy="0.35" r="0.65">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="55%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#a16207" />
        </radialGradient>
      </defs>

      {/* Sky */}
      <rect x="0" y="0" width="1080" height="1705" fill="url(#tpeSky)" />

      {/* Engineering Structural Elevation Grid */}
      {Array.from({ length: 10 }).map((_, idx) => (
        <line
          key={`tpvg-${idx}`}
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
          key={`tphg-${idx}`}
          x1="0"
          y1={idx * 120}
          x2="1080"
          y2={idx * 120}
          stroke="rgba(56, 189, 248, 0.05)"
          strokeWidth="1.5"
        />
      ))}

      {/* Distant Yangmingshan Ridge & Xinyi Urban Towers */}
      <path d="M 0 1485 Q 240 1395 540 1465 T 1080 1435 L 1080 1705 L 0 1705 Z" fill="#1e293b" opacity="0.6" />
      {[
        { x: 45, w: 92, h: 365 },
        { x: 155, w: 78, h: 285 },
        { x: 845, w: 86, h: 315 },
        { x: 948, w: 96, h: 395 },
      ].map((b, i) => (
        <g key={`city-${i}`} opacity="0.72">
          <rect x={b.x} y={1705 - b.h} width={b.w} height={b.h} fill="#1e293b" stroke="#334155" strokeWidth="2.5" />
          <rect x={b.x + 14} y={1705 - b.h + 24} width={b.w - 28} height="12" fill="#facc15" opacity="0.45" />
        </g>
      ))}

      {/* Compact Xinyi Boulevard Ground Deck (Y = 1705..1920) */}
      <rect x="0" y="1705" width="1080" height="215" fill="#0f172a" />
      <line x1="0" y1="1705" x2="1080" y2="1705" stroke="#38bdf8" strokeWidth="3" />
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={`rd-${i}`} x={i * 120 + 18} y="1785" width="64" height="10" rx="3" fill="#475569" />
      ))}

      {/* Optional Forward-Moving Taipei City Shuttle Along Xinyi Road */}
      {showTraffic && (
        <g transform={`translate(${shuttleX}, 1742)`}>
          <polygon points="62,-16 145,-28 145,0 62,-4" fill="#fef08a" opacity="0.22" />
          <rect x="-65" y="-34" width="130" height="30" rx="6" fill="#0284c7" stroke="#f8fafc" strokeWidth="2" />
          <circle cx="-40" cy="-2" r="7" fill="#334155" />
          <circle cx="40" cy="-2" r="7" fill="#334155" />
        </g>
      )}
    </g>
  );
};

// ----------------------------------------------------------------------------
// REAL-LIFE TAIPEI 101 (8 STACKED BAMBOO SEGMENTS + COINS + SPIRE + DAMPER VIEW)
// ----------------------------------------------------------------------------
const Taipei101Monument: React.FC<{
  cx?: number;
  baseY?: number;
  scale?: number;
  swayDeg?: number;
  damperAngleDeg?: number;
  showDamperXray?: boolean;
  showMegacolumns?: boolean;
  showSensors?: boolean;
}> = ({
  cx = 540,
  baseY = 1705,
  scale = 1,
  swayDeg = 0,
  damperAngleDeg = 0,
  showDamperXray = false,
  showMegacolumns = false,
  showSensors = false,
}) => {
  const frame = useCurrentFrame();
  const pulse = 0.65 + Math.sin(frame * 0.2) * 0.35;

  // 8 iconic outward-flaring bamboo modules stacked above the tapered podium base
  const segments = Array.from({ length: 8 }, (_, idx) => {
    const segBottomY = -210 - idx * 96;
    const segTopY = segBottomY - 92;
    const halfBot = 104 - idx * 3;
    const halfTop = 122 - idx * 3;
    return { idx, segBottomY, segTopY, halfBot, halfTop };
  });

  return (
    <g transform={`translate(${cx}, ${baseY}) scale(${scale}) rotate(${swayDeg}, 0, 0)`}>
      {/* Wide Tapered Podium Base (Floors 1–25) */}
      <polygon
        points="-175,0 -115,-215 115,-215 175,0"
        fill="url(#tpeBambooGlass)"
        stroke="#bae6fd"
        strokeWidth="3.5"
      />

      {/* Decorative Golden Ruyi Coin Emblem at Center Podium Transition */}
      <circle cx="0" cy="-212" r="22" fill="#facc15" stroke="#78350f" strokeWidth="3" />
      <rect x="-7" y="-219" width="14" height="14" fill="#0c4a6e" />

      {/* 8 Outward-Flaring Pagoda Bamboo Nodes */}
      {segments.map((s) => (
        <g key={`bmb-${s.idx}`}>
          <polygon
            points={`${-s.halfBot},${s.segBottomY} ${s.halfBot},${s.segBottomY} ${s.halfTop},${s.segTopY} ${-s.halfTop},${s.segTopY}`}
            fill="url(#tpeBambooGlass)"
            stroke="#7dd3fc"
            strokeWidth="3"
          />
          {/* Corner Ruyi Scroll Brackets on Each Bamboo Node */}
          <circle cx={-s.halfTop + 6} cy={s.segTopY + 8} r="7" fill="#facc15" />
          <circle cx={s.halfTop - 6} cy={s.segTopY + 8} r="7" fill="#facc15" />
        </g>
      ))}

      {/* Stepped Pinnacle Tower & 508m Antenna Spire */}
      <polygon points="-64,-982 64,-982 42,-1065 -42,-1065" fill="#0ea5e9" stroke="#bae6fd" strokeWidth="3" />
      <rect x="-12" y="-1145" width="24" height="82" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2.5" />
      <line x1="0" y1="-1145" x2="0" y2="-1225" stroke="#facc15" strokeWidth="5" />
      <circle cx="0" cy="-1232" r="7" fill="#ef4444" opacity={pulse} />

      {/* Optional Cutaway Highlight: 8 Concrete-Filled Steel Megacolumns */}
      {showMegacolumns && (
        <g>
          {[-78, -28, 28, 78].map((mx, i) => (
            <rect
              key={`mc-${i}`}
              x={mx - 8}
              y="-975"
              width="16"
              height="975"
              fill="#facc15"
              stroke="#0f172a"
              strokeWidth="2.5"
              opacity="0.92"
            />
          ))}
        </g>
      )}

      {/* Optional X-Ray View of 660-Ton Gold Tuned Mass Damper (Floors 87–92: Top Two Bamboo Segments) */}
      {showDamperXray && (
        <g transform="translate(0, -875)">
          <rect x="-82" y="-75" width="164" height="125" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="3.5" />
          <g transform={`rotate(${damperAngleDeg}, 0, -68)`}>
            <line x1="-18" y1="-68" x2="-8" y2="8" stroke="#cbd5e1" strokeWidth="3.5" />
            <line x1="18" y1="-68" x2="8" y2="8" stroke="#cbd5e1" strokeWidth="3.5" />
            <circle cx="0" cy="14" r="26" fill="url(#goldDamperGlow)" stroke="#78350f" strokeWidth="3" />
          </g>
        </g>
      )}

      {/* Optional Modern Seismic Accelerometers Along Building Spine */}
      {showSensors && (
        <g>
          {[-260, -455, -650, -845, -1025].map((sy, i) => (
            <g key={`sn-${i}`} transform={`translate(0, ${sy})`}>
              <circle cx="0" cy="0" r="18" fill="rgba(74, 222, 128, 0.25)" opacity={pulse} />
              <circle cx="0" cy="0" r="7" fill="#4ade80" stroke="#ffffff" strokeWidth="2" />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: IKON 508 METER (101 LANTAI) DESAIN RUAS BAMBU C.Y. LEE
// ----------------------------------------------------------------------------
const Scene1IconicTaipei101: React.FC = () => {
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
  const heightPx = 1175 * rulerProg;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <TaipeiBasinBackdrop showTraffic={true} />
        <Taipei101Monument cx={505} baseY={1705} scale={0.96} />

        {/* Live 508-Meter Height Engineering Dimension Ruler */}
        <g opacity={rulerProg > 0.05 ? 1 : 0}>
          <line
            x1="815"
            y1="1705"
            x2="815"
            y2={1705 - heightPx}
            stroke="#facc15"
            strokeWidth="4"
            strokeDasharray="10 6"
          />
          <line x1="795" y1="1705" x2="835" y2="1705" stroke="#facc15" strokeWidth="4" />
          <line x1="795" y1={1705 - heightPx} x2="835" y2={1705 - heightPx} stroke="#facc15" strokeWidth="4" />
          <rect x="755" y={1705 - heightPx / 2 - 42} width="265" height="84" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="887" y={1705 - heightPx / 2 - 8} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#94a3b8">
            101 LANTAI • C.Y. LEE
          </text>
          <text x="887" y={1705 - heightPx / 2 + 24} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#facc15">
            {Math.round(508 * rulerProg)} METER
          </text>
        </g>
      </svg>

      <TaipeiEngineer x={175} scale={0.14} pose="point_forward" />
      <TaipeiEngineer x={895} scale={0.14} pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <TimeForgeTopInfoCard
            category="REKAYASA PENCAKAR LANGIT"
            title="TAIPEI 101 (TAIPEI, TAIWAN)"
            chips={[
              { label: "DIBANGUN", value: "1999–2004 (C.Y. Lee)" },
              { label: "KETINGGIAN", value: "508 Meter (101 Lantai)", color: "#facc15" },
              { label: "INSPIRASI BENTUK", value: "8 Ruas Batang Bambu", color: "#4ade80" },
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
// SCENE 2: SEJARAH 1999–2004 DI ZONA GEMPA DAHSYAT & ANGIN TOPAN PASIFIK
// ----------------------------------------------------------------------------
const Scene2TyphoonAndQuakeZone: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const windShift = (frame * 14) % 420;
  const gustTilt = Math.sin(frame * 0.25) * 1.4;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <TaipeiBasinBackdrop stormSky={true} />
        <Taipei101Monument cx={540} baseY={1705} scale={0.92} swayDeg={gustTilt} />

        {/* Dynamic Pacific Typhoon Wind Streamlines Striking Tower */}
        {[690, 865, 1045, 1225].map((wy, idx) => (
          <g key={`wnd-${idx}`} opacity="0.82">
            <path
              d={`M ${65 + windShift} ${wy} Q ${195 + windShift} ${wy - 22} ${325 + windShift} ${wy}`}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <polygon points={`${325 + windShift},${wy - 12} ${352 + windShift},${wy} ${325 + windShift},${wy + 12}`} fill="#38bdf8" />
          </g>
        ))}

        {/* Seismic Fault Wave Below Foundation */}
        <SeismicFaultWave y={1712} frame={frame} active={true} dustExpand={0} />

        <rect x="65" y="765" width="335" height="68" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="3" />
        <text x="232" y="796" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
          💨 ANGIN TOPAN SAMUDRA PASIFIK
        </text>
        <text x="232" y="820" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="700" fill="#ffffff">
          Hantaman Angin Kencang &amp; Gempa Bumi
        </text>
      </svg>

      <TaipeiEngineer x={135} scale={0.14} pose="shocked" face="shocked" />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TANTANGAN EKSTREM TAIWAN"
          title="DIBANGUN 1999–2004 DI ZONA BENCANA"
          chips={[
            { label: "MASA KONSTRUKSI", value: "Tahun 1999–2004" },
            { label: "ANCAMAN UDARA", value: "Topan Pasifik Kencang", color: "#38bdf8" },
            { label: "ANCAMAN BUMI", value: "Gempa Tektonik Aktif", color: "#f87171" },
          ]}
          accentColor="#fb923c"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: DELAPAN PILAR KOLOM SUPER (MEGACOLUMNS) BETON BERKEKUATAN TINGGI
// ----------------------------------------------------------------------------
const Scene3ConcreteMegacolumns: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const pourHeight = interpolate(frame, [20, 220], [180, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <TaipeiBasinBackdrop />
        <Taipei101Monument cx={540} baseY={1705} scale={0.94} showMegacolumns={true} />

        {/* Live Concrete Core Fill Gauge Inside Central Tower Spine */}
        <g transform="translate(835, 1185)">
          <rect x="-145" y="-125" width="290" height="190" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3.5" />
          <text x="0" y="-88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            8 PILAR MEGACOLUMNS
          </text>
          <text x="0" y="-58" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#ffffff">
            Baja + Beton Kuat Tekan Tinggi
          </text>
          <rect x="-110" y="-25" width="220" height="22" rx="11" fill="#1e293b" />
          <rect x="-110" y="-25" width={220 * (pourHeight / 960)} height="22" rx="11" fill="#4ade80" />
          <text x="0" y="28" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            ✓ RANGKA BAJA TERKUNCI KOKOH
          </text>
        </g>
      </svg>

      <TaipeiEngineer x={145} scale={0.145} pose="point_forward" />
      <TaipeiEngineer x={935} scale={0.145} pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="STRUKTUR TULANG PUNGGUNG"
          title="8 PILAR KOLOM SUPER (MEGACOLUMNS)"
          chips={[
            { label: "JUMLAH PILAR", value: "8 Kolom Super Perimeter", color: "#facc15" },
            { label: "MATERIAL ISI", value: "Beton Kekuatan Tinggi" },
            { label: "STABILITAS", value: "Tahan Gaya Lentur Menara", color: "#4ade80" },
          ]}
          accentColor="#facc15"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: BANDUL BAJA BERLAPIS EMAS 660 TON DI LANTAI 87–92
// ----------------------------------------------------------------------------
const Scene4GoldPendulumFloor87To92: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const gentleSwing = Math.sin(frame * 0.08) * 4;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <TaipeiBasinBackdrop />

        {/* Oversized Close-Up Structural Atrium: Floors 87 to 92 (Directly Inside Bamboo Tower Framing) */}
        <g transform="translate(540, 1145)">
          {/* Flanking Emerald-Blue Taipei 101 Exterior Structural Steel Trusses */}
          <rect x="-390" y="-515" width="32" height="1075" fill="#0284c7" stroke="#bae6fd" strokeWidth="3" />
          <rect x="358" y="-515" width="32" height="1075" fill="#0284c7" stroke="#bae6fd" strokeWidth="3" />
          {/* Floor 92 Ceiling Anchor Beam & Floor 87 Atrium Deck */}
          <rect x="-390" y="-420" width="780" height="36" fill="#334155" stroke="#facc15" strokeWidth="3" />
          <rect x="-390" y="365" width="780" height="36" fill="#334155" stroke="#38bdf8" strokeWidth="3" />
          <text x="-350" y="-396" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            LANTAI 92 (TITIK GANTUNG)
          </text>
          <text x="-350" y="390" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
            LANTAI 87 (DEK PEREDAM HIDROLIK)
          </text>

          {/* Suspended 660-Ton Gold-Plated Steel Sphere Pendulum */}
          <g transform={`translate(0, -384) rotate(${gentleSwing}, 0, 0)`}>
            {[-95, -45, 45, 95].map((cx, i) => (
              <line key={`cbl-${i}`} x1={cx * 0.45} y1="0" x2={cx * 0.72} y2="395" stroke="#e2e8f0" strokeWidth="7" />
            ))}
            <circle cx="0" cy="445" r="145" fill="url(#goldDamperGlow)" stroke="#78350f" strokeWidth="6" />
            <text x="0" y="438" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="28" fontWeight="900" fill="#451a03">
              660 TON
            </text>
            <text x="0" y="472" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#78350f">
              TUNED MASS DAMPER (Ø 5,5 M)
            </text>
          </g>

          {/* Lower Radial Hydraulic Bumper Cylinders Beneath Sphere */}
          <line x1="-265" y1="365" x2="-115" y2="155" stroke="#94a3b8" strokeWidth="16" strokeLinecap="round" />
          <line x1="265" y1="365" x2="115" y2="155" stroke="#94a3b8" strokeWidth="16" strokeLinecap="round" />
        </g>
      </svg>

      <TaipeiEngineer x={115} scale={0.14} pose="point_forward" />
      <TaipeiEngineer x={965} scale={0.14} pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="JANTUNG PENYEIMBANG GEDUNG"
          title="BANDUL EMAS 660 TON (LANTAI 87–92)"
          chips={[
            { label: "POSISI PASANG", value: "Lantai 87 Hingga 92", color: "#38bdf8" },
            { label: "BERAT BANDUL", value: "660 Ton Baja Lapis Emas", color: "#facc15" },
            { label: "PEREDAM", value: "Silinder Hidrolik Radial" },
          ]}
          accentColor="#facc15"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: MEKANISME COUNTER-SWAY — AYUN BERLAWANAN ARAH, REDAM 40% GOYANGAN
// ----------------------------------------------------------------------------
const Scene5CounterSwayDamping: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Strong rhythmic oscillation: building tilts slightly -> gold pendulum counters opposite!
  const wave = Math.sin(frame * 0.16);
  const towerTilt = wave * 2.6;
  const pendulumCounterTilt = -wave * 17;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <TaipeiBasinBackdrop stormSky={true} />

        <Taipei101Monument
          cx={540}
          baseY={1705}
          scale={0.93}
          swayDeg={towerTilt}
          damperAngleDeg={pendulumCounterTilt}
          showDamperXray={true}
        />

        {/* Dynamic Force Comparison Plaques on Left & Right */}
        <g transform="translate(185, 815)">
          <rect x="-145" y="-42" width="290" height="84" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3.5" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
            GEDUNG MIRING TERKENA ANGIN
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#ffffff">
            Gaya Dorong Eksternal →
          </text>
        </g>

        <g transform="translate(885, 815)">
          <rect x="-145" y="-42" width="290" height="84" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3.5" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            BANDUL AYUN BERLAWANAN
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#4ade80">
            ← Redam Goyangan 40% ✓
          </text>
        </g>
      </svg>

      <TaipeiEngineer x={145} scale={0.14} pose="point_forward" />
      <TaipeiEngineer x={935} scale={0.14} pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="MEKANISME COUNTER-SWAY"
          title="AYUN BERLAWANAN REDAM 40% GOYANGAN"
          chips={[
            { label: "ARAH AYUNAN", value: "Berlawanan Gerak Gedung", color: "#facc15" },
            { label: "PENYERAPAN ENERGI", value: "8 Silinder Hidrolik" },
            { label: "EFEK REDUKSI", value: "Goyangan Turun 40%", color: "#4ade80" },
          ]}
          accentColor="#4ade80"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: PEMELIHARAAN SENSOR SEISMIK MODERN & KETAHANAN KOKOH
// ----------------------------------------------------------------------------
const Scene6SeismicSensorsMaintenance: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const waveActive = frame >= 30 && frame < 235;
  const microWave = waveActive ? Math.sin(frame * 0.25) * 1.1 : 0;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <TaipeiBasinBackdrop showTraffic={true} />

        <Taipei101Monument
          cx={540}
          baseY={1705}
          scale={0.93}
          swayDeg={microWave}
          damperAngleDeg={-microWave * 6}
          showDamperXray={true}
          showSensors={true}
        />

        <SeismicFaultWave y={1712} frame={frame} active={waveActive} dustExpand={0} />

        <rect x="275" y="1575" width="530" height="62" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
        <text x="540" y="1613" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
          ✓ SENSOR SEISMIK &amp; KABEL BANDUL TERPANTAU 24 JAM
        </text>
      </svg>

      <TaipeiEngineer x={145} scale={0.145} accessory="hard_hat" pose="point_forward" />
      <TaipeiEngineer x={935} scale={0.145} accessory="hard_hat" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="PEMELIHARAAN SISTEM MODERN"
          title="SENSOR SEISMIK NONSTOP TAIPEI 101"
          chips={[
            { label: "JARINGAN MONITOR", value: "Sensor Gempa & Angin", color: "#38bdf8" },
            { label: "CEK BERKALA", value: "Kabel Gantung & Hidrolik" },
            { label: "KETANGGUHAN", value: "Aman bagi Ribuan Penghuni", color: "#4ade80" },
          ]}
          accentColor="#38bdf8"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN COMPOSITION
// ----------------------------------------------------------------------------
export const Taipei101Explainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={25} durationInFrames={60} sfx="stamp" volume={0.48} />
      <VehicleSfxCue from={90} durationInFrames={115} kind="car_pass" volume={0.3} />
      <SceneSfxCue from={345} durationInFrames={130} sfx="rain" volume={0.22} />
      <SceneSfxCue from={465} durationInFrames={130} sfx="earthquake" volume={0.38} />
      <SceneSfxCue from={700} durationInFrames={120} sfx="construction" volume={0.42} />
      <SceneSfxCue from={1070} durationInFrames={55} sfx="stamp" volume={0.46} />
      <SceneSfxCue from={1360} durationInFrames={120} sfx="construction" volume={0.36} />
      <SceneSfxCue from={1715} durationInFrames={140} sfx="earthquake" volume={0.34} />
      <SceneSfxCue from={1915} durationInFrames={60} sfx="stamp" volume={0.48} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/taipei_101_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="PENCAPAIAN REKAYASA"
      badgeTitle="TAIPEI 101 (508 METER)"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1IconicTaipei101 />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2TyphoonAndQuakeZone />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3ConcreteMegacolumns />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4GoldPendulumFloor87To92 />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5CounterSwayDamping />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6SeismicSensorsMaintenance />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
