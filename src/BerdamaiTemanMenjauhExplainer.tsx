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
  DedaunCharacter,
  DedaunForegroundDesk,
  DedaunForwardBus,
  DedaunSceneShell,
  DedaunTopInfoCard,
  SceneSfxCue,
  VehicleSfxCue,
} from "./components/dedaun";
import type { WordCue } from "./components/dedaun/DedaunSubtitle";
import subtitleData from "../content/berdamai-teman-menjauh/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 300; // 0..300
const SCENE_2_START = 300;
const SCENE_2_DUR = 329; // 300..629
const SCENE_3_START = 629;
const SCENE_3_DUR = 372; // 629..1001
const SCENE_4_START = 1001;
const SCENE_4_DUR = 358; // 1001..1359
const SCENE_5_START = 1359;
const SCENE_5_DUR = 339; // 1359..1698
const SCENE_6_START = 1698;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1698..2069

// ----------------------------------------------------------------------------
// FORWARD-FACING COMMUTER MOTORCYCLE (FACING RIGHT === TRAVEL DIRECTION)
// ----------------------------------------------------------------------------
const MotorKomuter: React.FC<{
  x: number;
  y?: number;
  wheelRot: number;
}> = ({ x, y = 1485, wheelRot }) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx="105" cy="148" rx="95" ry="12" fill="rgba(15, 23, 42, 0.42)" />
    {/* Rear Wheel */}
    <g transform={`translate(45, 118) rotate(${wheelRot})`}>
      <circle cx="0" cy="0" r="28" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
      <circle cx="0" cy="0" r="12" fill="#475569" />
      <line x1="-22" y1="0" x2="22" y2="0" stroke="#94a3b8" strokeWidth="2.5" />
    </g>
    {/* Front Wheel */}
    <g transform={`translate(168, 118) rotate(${wheelRot})`}>
      <circle cx="0" cy="0" r="28" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
      <circle cx="0" cy="0" r="12" fill="#475569" />
      <line x1="-22" y1="0" x2="22" y2="0" stroke="#94a3b8" strokeWidth="2.5" />
    </g>
    {/* Scooter Body Facing Strictly Right */}
    <path
      d="M 28 84 L 78 84 L 106 105 L 146 105 L 154 48 L 176 52 L 182 112 L 32 114 Z"
      fill="#0284c7"
      stroke="#0f172a"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    {/* Seat & Rider Silhouette with Commuter Helmet */}
    <rect x="44" y="72" width="52" height="14" rx="6" fill="#1e293b" />
    <path d="M 55 72 L 72 22 L 105 26 L 142 54" fill="none" stroke="#334155" strokeWidth="14" strokeLinecap="round" />
    <circle cx="88" cy="14" r="18" fill="#f8fafc" stroke="#0f172a" strokeWidth="3.5" />
    <rect x="94" y="8" width="14" height="10" rx="3" fill="#0f172a" />
    {/* Front Headlight on Right */}
    <rect x="172" y="58" width="14" height="16" rx="5" fill="#fef08a" stroke="#0f172a" strokeWidth="2.5" />
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: OBROLAN TANPA ALASAN DI TERAS SORE SEKOLAH / KAMPUS
// ----------------------------------------------------------------------------
const Scene1SchoolyardGather: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed pop-in so CoverBadge central card at frames 0..57 stays completely unobstructed
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const sway = Math.sin(frame * 0.08) * 6;

  return (
    <AbsoluteFill>
      {/* Full-Canvas Warm Courtyard Sky + School Pergola Backdrop */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="btSky1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1460" fill="url(#btSky1)" />

        {/* Shady Campus Building & Courtyard Veranda */}
        <rect x="65" y="960" width="950" height="440" fill="#fffbeb" stroke="#78350f" strokeWidth="4" />
        <polygon points="35,960 540,840 1045,960" fill="#c2410c" stroke="#7c2d12" strokeWidth="4" />
        {[140, 315, 675, 850].map((wx, idx) => (
          <g key={idx}>
            <rect x={wx} y="1030" width="90" height="110" rx="6" fill="#bae6fd" stroke="#78350f" strokeWidth="3.5" />
            <line x1={wx + 45} y1="1030" x2={wx + 45} y2="1140" stroke="#78350f" strokeWidth="2.5" />
          </g>
        ))}

        {/* Wooden Courtyard Pergola Beams + Flowering Bougainvillea */}
        <rect x="195" y="1140" width="24" height="280" fill="#78350f" stroke="#451a03" strokeWidth="3.5" />
        <rect x="860" y="1140" width="24" height="280" fill="#78350f" stroke="#451a03" strokeWidth="3.5" />
        <rect x="160" y="1122" width="760" height="28" rx="6" fill="#92400e" stroke="#451a03" strokeWidth="3.5" />
        <g transform={`translate(${sway}, 0)`}>
          <circle cx="235" cy="1115" r="36" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
          <circle cx="265" cy="1128" r="14" fill="#ec4899" />
          <circle cx="845" cy="1115" r="36" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
          <circle cx="818" cy="1128" r="14" fill="#f43f5e" />
        </g>

        {/* Terracotta Tiled Veranda Floor & Garden Lawn */}
        <rect x="0" y="1395" width="1080" height="525" fill="#d97706" />
        <rect x="0" y="1395" width="1080" height="32" fill="#92400e" stroke="#451a03" strokeWidth="3" />
        {Array.from({ length: 10 }).map((_, idx) => (
          <line key={idx} x1={idx * 120} y1="1427" x2={idx * 120} y2="1920" stroke="rgba(120, 53, 15, 0.25)" strokeWidth="3" />
        ))}
      </svg>

      {/* Two Friends Seated/Standing Behind Courtyard Table (occluded cleanly behind tableY=1435) */}
      <div style={{ position: "absolute", left: 325, top: 1045 }}>
        <DedaunCharacter role="sarjana" scale={0.72} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 505, top: 1045 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.72} facing="left" action="laugh" hideProps />
      </div>

      {/* Foreground Courtyard Table with Iced Tea & Fried Bananas */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <DedaunForegroundDesk
          x={245}
          width={590}
          tableY={1435}
          bodyFill="#92400e"
          panelFill="#78350f"
          trimFill="#b45309"
        >
          {/* Glasses of Iced Tea & Snack Plate on Table */}
          {[140, 225, 365, 450].map((gx, idx) => (
            <g key={idx} transform={`translate(${gx}, -48)`}>
              <rect x="-12" y="0" width="24" height="48" rx="4" fill="#fbbf24" stroke="#78350f" strokeWidth="2.5" />
              <line x1="2" y1="-16" x2="8" y2="30" stroke="#ef4444" strokeWidth="3" />
            </g>
          ))}
          <ellipse cx="295" cy="-4" rx="52" ry="12" fill="#f8fafc" stroke="#64748b" strokeWidth="2.5" />
          <circle cx="282" cy="-14" r="11" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
          <circle cx="304" cy="-16" r="11" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
        </DedaunForegroundDesk>
      </svg>

      {/* Two Friends Standing Beside Table Ends (Feet planted on veranda) */}
      <div style={{ position: "absolute", left: 45, top: 1085 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 775, top: 1085 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="left" action="proud" hideProps />
      </div>

      {/* Joyful Chat Bubbles + Delayed Z-Top Info Card */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <g opacity={interpolate(frame, [20, 45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <rect x="290" y="1025" width="188" height="44" rx="18" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
          <text x="384" y="1053" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#0369a1">
            Hahaha, besok lagi!
          </text>
          <rect x="575" y="1020" width="180" height="44" rx="18" fill="#fef08a" stroke="#ca8a04" strokeWidth="3" />
          <text x="665" y="1048" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#78350f">
            Selalu ada waktu!
          </text>
        </g>

        <g opacity={interpolate(frame, [56, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <DedaunTopInfoCard
            title="MASA SEKOLAH & KULIAH"
            line1="Mengobrol berjam-jam di teras sore tanpa alasan apa pun"
            line2="Rasanya dunia selalu punya waktu untuk tawa kita"
            line3="Babak Awal • Kehangatan Lingkar Sahabat"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: MERENCANAKAN MASA DEPAN BERSAMA DI SENJA DANAU KOTA
// ----------------------------------------------------------------------------
const Scene2FutureDreamsSunset: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const dreamShimmer = 0.65 + Math.sin(frame * 0.12) * 0.25;
  const walkOffset = interpolate(frame, [0, SCENE_2_DUR], [-30, 35], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="btSunset2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="48%" stopColor="#fdba74" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
          <linearGradient id="btLake2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1120" fill="url(#btSunset2)" />

        {/* Setting Sun over Distant Hills & Lake Reflections */}
        <circle cx="775" cy="965" r="95" fill="rgba(254, 240, 138, 0.35)" />
        <circle cx="775" cy="965" r="56" fill="#fef08a" />
        <path d="M 0 1120 Q 260 980 540 1075 T 1080 1060 L 1080 1120 Z" fill="#1e293b" opacity="0.65" />

        {/* Calm Rippling Sunset Lake */}
        <rect x="0" y="1120" width="1080" height="250" fill="url(#btLake2)" />
        {[1160, 1205, 1255, 1310].map((ly, idx) => (
          <line
            key={idx}
            x1={735 - idx * 25}
            y1={ly}
            x2={815 + idx * 25}
            y2={ly}
            stroke="#fde047"
            strokeWidth="4"
            opacity={0.75 - idx * 0.14}
          />
        ))}

        {/* Golden Constellation Dream Silhouettes floating softly in open sky */}
        <g opacity={dreamShimmer}>
          {/* Dream House Motif */}
          <g transform="translate(230, 745)" stroke="#fef08a" strokeWidth="3.5" fill="none">
            <polygon points="-38,0 0,-30 38,0" />
            <rect x="-26" y="0" width="52" height="34" />
            <text x="0" y="58" textAnchor="middle" stroke="none" fill="#fffbeb" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900">
              MIMPI BESAR
            </text>
          </g>
          {/* Graduation / Success Star Motif */}
          <g transform="translate(525, 695)" stroke="#fef08a" strokeWidth="3.5" fill="none">
            <polygon points="0,-28 8,-8 28,-8 12,5 18,25 0,13 -18,25 -12,5 -28,-8 -8,-8" />
            <text x="0" y="54" textAnchor="middle" stroke="none" fill="#fffbeb" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900">
              SUKSES BARENG
            </text>
          </g>
          <path d="M 275 745 Q 400 680 490 705" fill="none" stroke="#fef08a" strokeWidth="2.5" strokeDasharray="8 8" />
        </g>

        {/* Lakeside Promenade Railing & Brick Walkway */}
        <line x1="0" y1="1325" x2="1080" y2="1325" stroke="#78350f" strokeWidth="8" />
        {Array.from({ length: 10 }).map((_, idx) => (
          <line key={idx} x1={55 + idx * 110} y1="1325" x2={55 + idx * 110} y2="1395" stroke="#78350f" strokeWidth="6" />
        ))}
        <rect x="0" y="1395" width="1080" height="525" fill="#475569" />
        <rect x="0" y="1395" width="1080" height="24" fill="#cbd5e1" />
      </svg>

      {/* Three Best Friends Walking Happily Side-by-Side at Sunset */}
      <div style={{ position: "absolute", left: 215 + walkOffset, top: 1085 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 410 + walkOffset, top: 1085 }}>
        <DedaunCharacter role="sarjana" scale={0.69} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 605 + walkOffset, top: 1085 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.67} facing="right" action="proud" hideProps />
      </div>

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunTopInfoCard
          title="MERENCANAKAN MASA DEPAN"
          line1="Menggambar mimpi indah bersama di bawah langit senja"
          line2="Tak terbayang jarak sanggup memisahkan sahabat sedekat ini"
          line3="Janji Masa Muda • Tepi Danau Kota"
          bgColor="rgba(255, 247, 237, 0.96)"
          strokeColor="#ea580c"
          titleColor="#9a3412"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: SIMPANG JALAN KEHIDUPAN — KARIER, RANTAU & KELUARGA
// ----------------------------------------------------------------------------
const Scene3DivergingLifePaths: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const officeWalkX = interpolate(frame, [0, SCENE_3_DUR], [260, 125], {
    extrapolateRight: "clamp",
  });
  const motorX = interpolate(frame, [20, 290], [-140, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [20, 290], [0, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <rect x="0" y="0" width="1080" height="1420" fill="#bae6fd" />
        <rect x="0" y="880" width="1080" height="540" fill="#e2e8f0" />

        {/* LEFT: Glass Office Tower (Meniti Karier) */}
        <rect x="18" y="830" width="270" height="560" fill="#334155" stroke="#0f172a" strokeWidth="4" />
        <rect x="42" y="875" width="222" height="56" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="153" y="910" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#38bdf8">
          KANTOR PUSAT
        </text>
        {[965, 1055, 1145].map((wy, rIdx) => (
          <g key={rIdx}>
            <rect x="48" y={wy} width="95" height="65" fill="#7dd3fc" stroke="#0f172a" strokeWidth="3" />
            <rect x="163" y={wy} width="95" height="65" fill="#bae6fd" stroke="#0f172a" strokeWidth="3" />
          </g>
        ))}

        {/* CENTER: Open Highway Signpost (Merantau Jauh) */}
        <rect x="526" y="965" width="16" height="425" fill="#64748b" stroke="#1e293b" strokeWidth="3" />
        <rect x="425" y="950" width="220" height="60" rx="10" fill="#15803d" stroke="#ffffff" strokeWidth="4" />
        <text x="535" y="986" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#ffffff">
          MERANTAU →
        </text>

        {/* RIGHT: Cozy Warm Family Home (Membangun Keluarga Kecil) */}
        <rect x="745" y="1025" width="315" height="365" fill="#fef3c7" stroke="#78350f" strokeWidth="4" />
        <polygon points="715,1025 902,910 1090,1025" fill="#c2410c" stroke="#7c2d12" strokeWidth="4" />
        <rect x="780" y="1090" width="90" height="90" rx="6" fill="#fde047" stroke="#78350f" strokeWidth="3.5" />
        <rect x="915" y="1145" width="84" height="235" fill="#92400e" stroke="#451a03" strokeWidth="3.5" />
        {/* Tiny Cute Baby Stroller Silhouette on Right Porch */}
        <g transform="translate(690, 1340)">
          <path d="M 10 25 L 55 25 L 62 0 L 22 0 Z" fill="#ec4899" stroke="#831843" strokeWidth="3" />
          <line x1="55" y1="0" x2="72" y2="-18" stroke="#475569" strokeWidth="4" />
          <circle cx="20" cy="36" r="10" fill="#0f172a" />
          <circle cx="52" cy="36" r="10" fill="#0f172a" />
        </g>

        {/* Wide Paved Sidewalk & Crossroads Asphalt */}
        <rect x="0" y="1385" width="1080" height="75" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />
        <rect x="0" y="1460" width="1080" height="460" fill="#334155" />
        <line x1="0" y1="1585" x2="1080" y2="1585" stroke="#fef08a" strokeWidth="5" strokeDasharray="36 28" opacity="0.7" />
      </svg>

      {/* Left: Sarjana hurrying toward Office */}
      <div style={{ position: "absolute", left: officeWalkX, top: 1030 }}>
        <DedaunCharacter role="sarjana" scale={0.66} facing="left" action="carry_walk" />
      </div>

      {/* Right: Young Family standing warmly on Porch */}
      <div style={{ position: "absolute", left: 745, top: 1030 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.68} facing="left" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 850, top: 1040 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.66} facing="left" action="laugh" hideProps />
      </div>

      {/* Center Lane: Commuter Friend Riding Motorcycle Forward Toward Far Cities */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <MotorKomuter x={motorX} y={1490} wheelRot={wheelRot} />

        <DedaunTopInfoCard
          title="BABAK BARU KEHIDUPAN"
          line1="Masing-masing mulai sibuk meniti karier & merantau jauh"
          line2="Sebagian fokus membangun rumah tangga kecilnya sendiri"
          line3="Simpang Tiga • Jalan Hidup Mulai Berbeda"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: MALAM DI RUANG KERJA — PESAN SINGKAT JARANG BERBALAS
// ----------------------------------------------------------------------------
const Scene4NightUnansweredMessages: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const lampGlow = 0.8 + Math.sin(frame * 0.08) * 0.1;

  return (
    <AbsoluteFill>
      {/* Warm Cozy Night Apartment Interior */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <rect x="0" y="0" width="1080" height="1920" fill="#1e293b" />
        <rect x="0" y="1480" width="1080" height="440" fill="#451a03" />

        {/* Window Showing Quiet Starry Night Outside */}
        <rect x="650" y="540" width="340" height="390" rx="8" fill="#0f172a" stroke="#78350f" strokeWidth="10" />
        <line x1="820" y1="540" x2="820" y2="930" stroke="#78350f" strokeWidth="8" />
        <line x1="650" y1="735" x2="990" y2="735" stroke="#78350f" strokeWidth="8" />
        {/* Crescent Moon & Stars */}
        <circle cx="910" cy="635" r="32" fill="#fef08a" />
        <circle cx="924" cy="625" r="28" fill="#0f172a" />
        <circle cx="725" cy="605" r="4" fill="#ffffff" />
        <circle cx="775" cy="675" r="3" fill="#ffffff" />
        <circle cx="885" cy="815" r="3.5" fill="#fef08a" />

        {/* Wall Clock Showing Late Night (22:45) */}
        <circle cx="195" cy="660" r="64" fill="#f8fafc" stroke="#475569" strokeWidth="8" />
        <line x1="195" y1="660" x2="170" y2="635" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
        <line x1="195" y1="660" x2="195" y2="706" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
        <text x="195" y="758" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#94a3b8">
          22:45 WIB
        </text>

        {/* Warm Ambient Glow from Standing Floor Lamp */}
        <circle cx="380" cy="960" r={190 * lampGlow} fill="rgba(253, 224, 71, 0.14)" />
      </svg>

      {/* Tired Worker Seated/Standing Behind Work Desk (Natural Occlusion: tableY=1435, top=1045) */}
      <div style={{ position: "absolute", left: 315, top: 1045 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="idle" hideProps />
      </div>

      {/* Wooden Foreground Work Desk with Laptop, Coffee Mug & Smartphone */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <DedaunForegroundDesk
          x={220}
          width={640}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#b45309"
        >
          {/* Open Work Laptop */}
          <polygon points="95,-68 230,-68 242,0 82,0" fill="#334155" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="106" y="-58" width="114" height="46" fill="#38bdf8" opacity="0.7" />

          {/* Stack of Folders */}
          <rect x="275" y="-28" width="96" height="14" rx="2" fill="#94a3b8" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="280" y="-14" width="96" height="14" rx="2" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2.5" />

          {/* Mug of Coffee */}
          <rect x="415" y="-36" width="32" height="36" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" />

          {/* Glowing Smartphone Screen Resting on Desk */}
          <rect x="485" y="-92" width="110" height="92" rx="12" fill="#0f172a" stroke="#64748b" strokeWidth="3.5" />
          <rect x="495" y="-80" width="90" height="68" rx="6" fill="#1e293b" />
          <rect x="502" y="-72" width="76" height="26" rx="6" fill="#15803d" />
          <text x="540" y="-55" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="9.5" fontWeight="900" fill="#ffffff">
            Kapan ngopi?
          </text>
          <text x="540" y="-26" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="9" fontWeight="800" fill="#94a3b8">
            Dibaca • 4 hr lalu
          </text>
        </DedaunForegroundDesk>

        {/* Quiet Floating Notification Card near Smartphone (not a PowerPoint board!) */}
        <g opacity={interpolate(frame, [25, 65], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <rect x="655" y="1220" width="335" height="90" rx="18" fill="rgba(15, 23, 42, 0.94)" stroke="#64748b" strokeWidth="3" />
          <text x="822" y="1256" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
            💬 “Minggu depan ya, lagi lembur”
          </text>
          <text x="822" y="1286" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="700" fill="#94a3b8">
            Bukan lupa, hanya lelah menyita tenaga
          </text>
        </g>

        <DedaunTopInfoCard
          title="PESAN SINGKAT YANG TERTUNDA"
          line1="Ajakan kumpul sering berakhir wacana & pesan terlewat"
          line2="Bukan permusuhan, melainkan rutinitas yang melelahkan"
          line3="Realita Dewasa • Malam Hari di Meja Kerja"
          bgColor="rgba(15, 23, 42, 0.94)"
          strokeColor="#64748b"
          titleColor="#fef08a"
          line1Color="#f8fafc"
          line2Color="#cbd5e1"
          line3Color="#38bdf8"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: TAMAN PAGI TENANG — BERDAMAI DENGAN JARAK YANG SUNYI
// ----------------------------------------------------------------------------
const Scene5PeacefulAcceptance: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const leafDrop = (frame * 1.4) % 240;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="btMorn5" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1420" fill="url(#btMorn5)" />

        {/* Tranquil Neighborhood Veranda & Lush Morning Garden */}
        <rect x="0" y="1380" width="1080" height="540" fill="#e2e8f0" />
        <rect x="0" y="1430" width="1080" height="490" fill="#15803d" opacity="0.22" />
        <rect x="330" y="1365" width="420" height="45" rx="6" fill="#92400e" stroke="#451a03" strokeWidth="3.5" />

        {/* Potted Plants & Shady Garden Canopy */}
        <rect x="115" y="1285" width="52" height="95" rx="6" fill="#c2410c" stroke="#7c2d12" strokeWidth="3.5" />
        <circle cx="141" cy="1235" r="55" fill="#16a34a" stroke="#14532d" strokeWidth="3.5" />
        <rect x="910" y="1285" width="52" height="95" rx="6" fill="#c2410c" stroke="#7c2d12" strokeWidth="3.5" />
        <circle cx="936" cy="1235" r="55" fill="#16a34a" stroke="#14532d" strokeWidth="3.5" />

        {/* Soft Morning Mist Medallions showing distant friends thriving peacefully */}
        <g opacity="0.92">
          <circle cx="230" cy="760" r="105" fill="rgba(255, 255, 255, 0.85)" stroke="#0284c7" strokeWidth="4" />
          <text x="230" y="748" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#0369a1">
            💼 BABAK KARIER
          </text>
          <text x="230" y="782" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#334155">
            Fokus Bertumbuh
          </text>

          <circle cx="850" cy="760" r="105" fill="rgba(255, 255, 255, 0.85)" stroke="#16a34a" strokeWidth="4" />
          <text x="850" y="748" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#15803d">
            🏡 BABAK KELUARGA
          </text>
          <text x="850" y="782" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#334155">
            Tenang &amp; Damai
          </text>
        </g>

        {/* Drifting Morning Leaves */}
        <ellipse cx="290" cy={880 + leafDrop} rx="12" ry="6" fill="#22c55e" transform={`rotate(${frame * 2}, 290, ${880 + leafDrop})`} opacity="0.7" />
        <ellipse cx="780" cy={820 + leafDrop} rx="12" ry="6" fill="#84cc16" transform={`rotate(${-frame * 2}, 780, ${820 + leafDrop})`} opacity="0.7" />
      </svg>

      {/* Calm Protagonist Breathing Peacefully on Veranda */}
      <div style={{ position: "absolute", left: 410, top: 1085 }}>
        <DedaunCharacter role="perantau" scale={0.70} facing="right" action="proud" hideProps />
      </div>

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunTopInfoCard
          title="SENI BERDAMAI DENGAN JARAK"
          line1="Berhenti menyalahkan sunyi saat teman jarang berkabar"
          line2="Setiap orang sedang berjuang di babaknya dengan tenang"
          line3="Refleksi Kedewasaan • Halaman Pagi yang Tenang"
          bgColor="rgba(240, 253, 244, 0.96)"
          strokeColor="#16a34a"
          titleColor="#14532d"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: SALING MENDOAKAN DENGAN HATI LAPANG DI SENJA HANGAT
// ----------------------------------------------------------------------------
const Scene6DistantPrayersAndSmiles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // City bus glides smoothly forward along the golden sunset street
  const busX = interpolate(frame, [20, 260], [-360, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const busWheelRot = interpolate(frame, [20, 260], [0, 900], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lanternRise = interpolate(frame % 150, [0, 150], [0, -140]);
  const lanternOpacity = interpolate(frame % 150, [0, 30, 120, 150], [0, 1, 1, 0]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="btDusk6" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fdba74" />
            <stop offset="55%" stopColor="#fed7aa" />
            <stop offset="100%" stopColor="#fb923c" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1420" fill="url(#btDusk6)" />

        {/* Glowing Evening Sun on Horizon */}
        <circle cx="540" cy="1080" r="110" fill="rgba(254, 240, 138, 0.42)" />
        <circle cx="540" cy="1080" r="62" fill="#fef08a" />

        {/* Cozy Evening Town Boulevard Silhouette */}
        <rect x="25" y="1120" width="235" height="270" fill="#fed7aa" stroke="#78350f" strokeWidth="4" />
        <polygon points="5,1120 142,1025 280,1120" fill="#9a3412" stroke="#7c2d12" strokeWidth="4" />
        <rect x="85" y="1185" width="75" height="80" fill="#fef08a" stroke="#78350f" strokeWidth="3.5" />

        <rect x="795" y="1105" width="265" height="285" fill="#fed7aa" stroke="#78350f" strokeWidth="4" />
        <polygon points="775,1105 928,1005 1080,1105" fill="#9a3412" stroke="#7c2d12" strokeWidth="4" />
        <rect x="855" y="1175" width="80" height="85" fill="#fef08a" stroke="#78350f" strokeWidth="3.5" />

        {/* Paved Evening Sidewalk & Street */}
        <rect x="0" y="1385" width="1080" height="80" fill="#e2e8f0" stroke="#64748b" strokeWidth="3" />
        <rect x="0" y="1465" width="1080" height="455" fill="#334155" />
        <line x1="0" y1="1585" x2="1080" y2="1585" stroke="#fde047" strokeWidth="5" strokeDasharray="34 26" opacity="0.7" />
      </svg>

      {/* Foreground Protagonist Smiling Warmly at Short Kind Reply */}
      <div style={{ position: "absolute", left: 175, top: 1085 }}>
        <DedaunCharacter role="perantau" scale={0.69} facing="right" action="laugh" hideProps />
      </div>

      {/* Distant Friends Down the Avenue Waving Gently from Afar */}
      <div style={{ position: "absolute", left: 745, top: 1120 }}>
        <DedaunCharacter role="sarjana" scale={0.48} facing="left" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 830, top: 1125 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.46} facing="left" action="proud" hideProps />
      </div>

      {/* Forward Bus, Rising Prayer Sparks & Z-Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForwardBus
          x={busX}
          y={1495}
          wheelRot={busWheelRot}
          bodyFill="#0284c7"
          bannerText="LINTAS KOTA • PERSAHABATAN"
        />

        {/* Warm Chat Reply & Rising Heart Lantern Sparks */}
        <g transform="translate(360, 1085)">
          <rect x="0" y="0" width="295" height="54" rx="20" fill="#fffbeb" stroke="#ea580c" strokeWidth="3.5" />
          <text x="147" y="33" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#9a3412">
            “Sehat terus di sana ya! 🙏”
          </text>
        </g>

        <g transform={`translate(540, ${980 + lanternRise})`} opacity={lanternOpacity}>
          <path
            d="M 0 12 C -14 -4 -30 8 -18 24 L 0 42 L 18 24 C 30 8 14 -4 0 12 Z"
            fill="#f43f5e"
            stroke="#fffbeb"
            strokeWidth="2.5"
          />
        </g>

        <DedaunTopInfoCard
          title="HATI LAPANG PENUH DOA"
          line1="Persahabatan sejati tidak diukur dari seringnya bertatap muka"
          line2="Mendoakan mereka bahagia meski langkah tak lagi sejajar"
          line3="Kedewasaan Batin • Negeri Dongeng"
          bgColor="rgba(255, 247, 237, 0.96)"
          strokeColor="#ea580c"
          titleColor="#9a3412"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN COMPOSITION
// ----------------------------------------------------------------------------
export const BerdamaiTemanMenjauhExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={20} sfx="stamp" durationInFrames={55} volume={0.42} />
      <VehicleSfxCue from={660} kind="motorcycle" durationInFrames={95} volume={0.44} />
      <SceneSfxCue from={1075} sfx="stamp" durationInFrames={50} volume={0.42} />
      <SceneSfxCue from={1375} sfx="rain" durationInFrames={110} volume={0.18} />
      <SceneSfxCue from={1750} sfx="stamp" durationInFrames={55} volume={0.45} />
      <VehicleSfxCue from={1780} kind="car_pass" durationInFrames={90} volume={0.38} />
    </>
  );

  return (
    <DedaunSceneShell
      narrationFile="audio/berdamai_teman_narasi.mp3"
      subtitleWords={subtitleData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="REFLEKSI & KEDEWASAAN"
      badgeTitle="BERDAMAI DENGAN JARAK"
      bgmVolume={0.14}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1SchoolyardGather />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2FutureDreamsSunset />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3DivergingLifePaths />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4NightUnansweredMessages />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5PeacefulAcceptance />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6DistantPrayersAndSmiles />
      </Sequence>
    </DedaunSceneShell>
  );
};
