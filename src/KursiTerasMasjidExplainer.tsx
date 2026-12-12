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
  DedaunSceneShell,
  DedaunTopInfoCard,
  SceneSfxCue,
  VehicleSfxCue,
} from "./components/dedaun";
import type { WordCue } from "./components/dedaun/DedaunSubtitle";
import subtitleData from "../content/kursi-teras-masjid/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 401; // 0..401: Matahari sore ... kesibukan kota.
const SCENE_2_START = 401;
const SCENE_2_DUR = 472; // 401..873: Pintu aula serambi ... menuruni undakan teras masjid.
const SCENE_3_START = 873;
const SCENE_3_DUR = 494; // 873..1367: Di sudut serambi ... melepas penat.
const SCENE_4_START = 1367;
const SCENE_4_DUR = 410; // 1367..1777: Tidak ada obrolan berat ... segala ketegangan hari ini.
const SCENE_5_START = 1777;
const SCENE_5_DUR = 421; // 1777..2198: Saat langit kian temaram ... azan pertama berkumandang.
const SCENE_6_START = 2198;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 2198..2651: Terkadang penawar lelah ... hati yang damai.

// ----------------------------------------------------------------------------
// SHARED COMMUNITY MOSQUE ARCHITECTURE & COURTYARD (Full Canvas 1080x1920)
// ----------------------------------------------------------------------------
const MosqueCourtyardBackdrop: React.FC<{
  twilightPhase?: "afternoon" | "sunset" | "dusk" | "night";
  showBench?: boolean;
  showBedug?: boolean;
  lampOn?: boolean;
}> = ({
  twilightPhase = "sunset",
  showBench = true,
  showBedug = true,
  lampOn = false,
}) => {
  const frame = useCurrentFrame();
  const treeSway = Math.sin(frame * 0.04) * 8;

  // Sky Gradients based on twilight progression
  const skyGrads = {
    afternoon: { top: "#38bdf8", mid: "#fde047", bot: "#fed7aa" },
    sunset: { top: "#ea580c", mid: "#f97316", bot: "#fef08a" },
    dusk: { top: "#312e81", mid: "#6366f1", bot: "#f97316" },
    night: { top: "#0f172a", mid: "#1e1b4b", bot: "#3730a3" },
  };
  const sky = skyGrads[twilightPhase];

  return (
    <g>
      <defs>
        <linearGradient id="mosqueSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky.top} />
          <stop offset="60%" stopColor={sky.mid} />
          <stop offset="100%" stopColor={sky.bot} />
        </linearGradient>

        <radialGradient id="lampGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#facc15" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="domeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#047857" />
          <stop offset="50%" stopColor="#065f46" />
          <stop offset="100%" stopColor="#064e3b" />
        </linearGradient>

        <linearGradient id="marbleTile" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
      </defs>

      {/* 1. Dramatic Indonesian Sky */}
      <rect x="0" y="0" width="1080" height="1420" fill="url(#mosqueSky)" />

      {/* Sun or Soft Crescent Moon */}
      {twilightPhase === "sunset" && (
        <circle cx="210" cy="530" r="62" fill="#fffbeb" opacity="0.9" />
      )}
      {(twilightPhase === "dusk" || twilightPhase === "night") && (
        <g opacity={0.88}>
          <circle cx="870" cy="480" r="32" fill="#fef08a" />
          <circle cx="882" cy="472" r="28" fill={sky.top} />
        </g>
      )}

      {/* 2. Distant Coconut & Mango Trees Silhouettes */}
      <g transform={`translate(${treeSway}, 0)`}>
        {/* Mango Tree foliage behind mosque */}
        <circle cx="940" cy="620" r="110" fill="#14532d" opacity="0.6" />
        <circle cx="880" cy="570" r="95" fill="#166534" opacity="0.7" />
        <circle cx="120" cy="640" r="130" fill="#14532d" opacity="0.5" />
      </g>

      {/* 3. Authentic Indonesian Mosque Main Hall & Green Dome */}
      <g id="mosqueMainBuilding">
        {/* Main Mosque Wall (Cream Pastel with Green Trim) */}
        <rect x="180" y="520" width="720" height="680" fill="#fefce8" stroke="#1e293b" strokeWidth="6" />

        {/* Emerald Green Central Onion Dome */}
        <path
          d="M 390 520 Q 380 410 490 350 Q 540 310 540 280 Q 540 310 590 350 Q 700 410 690 520 Z"
          fill="url(#domeGrad)"
          stroke="#064e3b"
          strokeWidth="6"
        />
        {/* Crescent Star Finial on Dome Apex */}
        <line x1="540" y1="280" x2="540" y2="240" stroke="#facc15" strokeWidth="6" />
        <circle cx="540" cy="235" r="16" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />

        {/* Small Minaret with Loudspeaker (TOA) at Top Right */}
        <rect x="830" y="410" width="75" height="420" fill="#f1f5f9" stroke="#1e293b" strokeWidth="5" />
        <polygon points="815,410 867,360 920,410" fill="#047857" stroke="#064e3b" strokeWidth="4" />
        {/* Two Classic White TOA Horn Speakers */}
        <polygon points="825,395 780,385 780,415" fill="#f8fafc" stroke="#334155" strokeWidth="3" />
        <polygon points="910,395 955,385 955,415" fill="#f8fafc" stroke="#334155" strokeWidth="3" />

        {/* Mosque Name Banner Plaque */}
        <rect x="360" y="550" width="360" height="58" rx="14" fill="#065f46" stroke="#facc15" strokeWidth="4" />
        <text x="540" y="588" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#fef08a">
          MASJID AL-IKHLAS • RW 04
        </text>

        {/* Three Islamic Arched Entrances to Main Prayer Hall */}
        {[260, 480, 700].map((dx, idx) => (
          <g key={`door-${idx}`}>
            <path
              d={`M ${dx} 750 Q ${dx + 60} 670 ${dx + 120} 750 L ${dx + 120} 1200 L ${dx} 1200 Z`}
              fill="#1e293b"
              stroke="#0f172a"
              strokeWidth="4"
            />
            {/* Wooden louvered doors slightly ajar */}
            <rect x={dx + 10} y="760" width="46" height="430" fill="#78350f" stroke="#451a03" strokeWidth="3" />
            <rect x={dx + 64} y="760" width="46" height="430" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          </g>
        ))}

        {/* Mosque Front Porch Pillars (Tiang Serambi Masjid) */}
        {[210, 420, 660, 870].map((px, idx) => (
          <g key={`pillar-${idx}`}>
            <rect x={px} y="700" width="36" height="500" fill="#ecfdf5" stroke="#059669" strokeWidth="3.5" />
            <rect x={px - 8} y="688" width="52" height="20" rx="4" fill="#047857" stroke="#064e3b" strokeWidth="3" />
            <rect x={px - 8} y="1185" width="52" height="20" rx="4" fill="#047857" stroke="#064e3b" strokeWidth="3" />
          </g>
        ))}

        {/* Porch Warm Lanterns Hanging from Eaves */}
        {[315, 540, 765].map((lx, idx) => (
          <g key={`lantern-${idx}`}>
            <line x1={lx} y1="695" x2={lx} y2="745" stroke="#334155" strokeWidth="3" />
            <circle cx={lx} cy="755" r="16" fill={lampOn ? "#fef08a" : "#cbd5e1"} stroke="#0f172a" strokeWidth="3" />
            {lampOn && <circle cx={lx} cy="755" r="70" fill="url(#lampGlow)" pointerEvents="none" />}
          </g>
        ))}
      </g>

      {/* 4. Serambi Porch Floor, Threshold & Clean Tiled Courtyard (Y = 1200..1920) */}
      <g id="courtyardGround">
        {/* Serambi Marbel Platform (Y = 1200..1520) */}
        <rect x="0" y="1200" width="1080" height="320" fill="url(#marbleTile)" stroke="#334155" strokeWidth="4" />
        {/* Tile grid lines */}
        {Array.from({ length: 9 }).map((_, idx) => (
          <line key={`tg-${idx}`} x1={idx * 135} y1="1200" x2={idx * 135} y2="1520" stroke="#cbd5e1" strokeWidth="2" />
        ))}
        <line x1="0" y1="1360" x2="1080" y2="1360" stroke="#cbd5e1" strokeWidth="2" />

        {/* Holy Boundary Strip (BATAS SUCI — LEPAS SANDAL) */}
        <rect x="0" y="1510" width="1080" height="30" fill="#dc2626" stroke="#991b1b" strokeWidth="2" />
        <text x="540" y="1531" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#ffffff" letterSpacing="4">
          — BATAS SUCI • HARAP MELEPAS ALAS KAKI —
        </text>

        {/* Lower Courtyard Paving & Stone Steps (Y = 1540..1920) */}
        <rect x="0" y="1540" width="1080" height="380" fill="#94a3b8" />
        <rect x="0" y="1540" width="1080" height="28" fill="#64748b" stroke="#334155" strokeWidth="2" />
        {/* Paving block herringbone pattern */}
        {Array.from({ length: 11 }).map((_, idx) => (
          <line key={`pv-${idx}`} x1={idx * 110} y1="1568" x2={idx * 110} y2="1920" stroke="#475569" strokeWidth="2" strokeDasharray="16,8" />
        ))}
      </g>

      {/* 5. Traditional Bedug on Wooden Frame (Left Porch Corner) */}
      {showBedug && (
        <g id="traditionalBedug" transform="translate(60, 1260)">
          {/* Wooden Stand A-Frame */}
          <polygon points="20,180 35,60 55,60 40,180" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <polygon points="160,180 145,60 125,60 140,180" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="25" y="115" width="130" height="16" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />

          {/* Large Cowhide Bedug Barrel */}
          <ellipse cx="90" cy="95" rx="68" ry="46" fill="#b45309" stroke="#451a03" strokeWidth="4" />
          {/* Bedug Drumhead (White Leather Membrane) */}
          <ellipse cx="50" cy="95" rx="22" ry="42" fill="#fef3c7" stroke="#78350f" strokeWidth="3.5" />
          {/* Metal Tacks around Drumhead rim */}
          {Array.from({ length: 12 }).map((_, idx) => {
            const ang = (idx / 12) * Math.PI * 2;
            const tx = 50 + Math.cos(ang) * 16;
            const ty = 95 + Math.sin(ang) * 34;
            return <circle key={`tack-${idx}`} cx={tx} cy={ty} r="2.5" fill="#451a03" />;
          })}
          {/* Wooden Drum Mallet Hanging */}
          <line x1="85" y1="80" x2="105" y2="135" stroke="#451a03" strokeWidth="5" />
          <circle cx="107" cy="138" r="8" fill="#78350f" stroke="#451a03" strokeWidth="2" />
        </g>
      )}

      {/* 6. Iconic Long Teak Wood Porch Bench (Kursi Kayu Teras Masjid) */}
      {showBench && (
        <g id="longTeakBench" transform="translate(290, 1345)">
          {/* Shadow underneath bench */}
          <ellipse cx="270" cy="165" rx="280" ry="16" fill="rgba(15, 23, 42, 0.28)" />

          {/* Wooden Bench Backrest Slat Rails */}
          <rect x="20" y="20" width="500" height="14" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="3" />
          <rect x="20" y="55" width="500" height="14" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="3" />
          {/* Vertical slats */}
          {[60, 115, 170, 225, 280, 335, 390, 445].map((sx, idx) => (
            <rect key={`slat-${idx}`} x={sx} y="20" width="16" height="70" fill="#78350f" stroke="#451a03" strokeWidth="2.5" />
          ))}

          {/* Solid Bench Seat Board (Plank Kayu Tebal) */}
          <rect x="0" y="85" width="540" height="26" rx="6" fill="#b45309" stroke="#451a03" strokeWidth="3.5" />

          {/* Sturdy Wood Bench Legs & Crossbars */}
          <rect x="35" y="110" width="22" height="60" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="480" y="110" width="22" height="60" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="258" y="110" width="22" height="60" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <line x1="35" y1="145" x2="502" y2="145" stroke="#451a03" strokeWidth="4" />

          {/* Striped Green Enamel Tea Pot & Mug on Far Right of Bench */}
          <g transform="translate(435, 45)">
            <rect x="0" y="14" width="32" height="28" rx="4" fill="#15803d" stroke="#14532d" strokeWidth="2" />
            <path d="M 0 16 L 32 16 L 24 6 L 8 6 Z" fill="#166534" />
            <path d="M 32 20 Q 44 26 32 36" fill="none" stroke="#14532d" strokeWidth="3" />
            {/* Small enamel cup */}
            <rect x="42" y="24" width="18" height="18" rx="3" fill="#f8fafc" stroke="#15803d" strokeWidth="2" />
          </g>
        </g>
      )}

      {/* 7. Row of Colorful Sandals Neatly Arranged below the Threshold */}
      <g id="neatSandals" transform="translate(320, 1530)">
        {[
          { x: 20, col: "#38bdf8" },
          { x: 80, col: "#22c55e" },
          { x: 140, col: "#f97316" },
          { x: 200, col: "#a855f7" },
          { x: 260, col: "#ef4444" },
          { x: 380, col: "#64748b" },
          { x: 440, col: "#0f172a" },
        ].map((s, idx) => (
          <g key={`sandals-${idx}`} transform={`translate(${s.x}, 0)`}>
            {/* Left sandal */}
            <rect x="0" y="0" width="16" height="34" rx="8" fill={s.col} stroke="#1e293b" strokeWidth="2" />
            <line x1="8" y1="10" x2="3" y2="22" stroke="#ffffff" strokeWidth="2" />
            <line x1="8" y1="10" x2="13" y2="22" stroke="#ffffff" strokeWidth="2" />
            {/* Right sandal */}
            <rect x="22" y="0" width="16" height="34" rx="8" fill={s.col} stroke="#1e293b" strokeWidth="2" />
            <line x1="30" y1="10" x2="25" y2="22" stroke="#ffffff" strokeWidth="2" />
            <line x1="30" y1="10" x2="35" y2="22" stroke="#ffffff" strokeWidth="2" />
          </g>
        ))}
      </g>
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: MATAHARI SORE DI PELATARAN MASJID KAMPUNG (0..401)
// ----------------------------------------------------------------------------
const Scene1AfternoonArrival: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Citizen strolling peacefully toward the mosque
  const walkX = interpolate(frame, [0, 400], [980, 720], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MosqueCourtyardBackdrop twilightPhase="afternoon" showBench showBedug lampOn={false} />
      </svg>

      {/* Elder with Sarung & Peci walking serenely along courtyard */}
      <div style={{ position: "absolute", left: walkX, top: 1110 }}>
        <DedaunCharacter role="rakyat_jelata" scale={0.72} facing="left" action="walk" />
      </div>

      {/* Z-Top SVG Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunTopInfoCard
          title="KETENANGAN SENJA DI PELATARAN MASJID"
          line1="Matahari sore perlahan memancarkan semburat jingga hangat"
          line2="Angin sejuk menyapa pelataran yang bersih dan menenangkan"
          line3="Pelataran Masjid Lingkungan • Jeda dari Hiruk Pikuk Kota"
          bgColor="rgba(254, 250, 224, 0.96)"
          strokeColor="#d97706"
          titleColor="#92400e"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: CERIA LANGKAH ANAK-ANAK SELESAI MENGAJI (401..873)
// ----------------------------------------------------------------------------
const Scene2ChildrenGoingHome: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Children stepping down from porch toward front yard
  const child1X = interpolate(frame, [0, 470], [380, 160], { extrapolateRight: "clamp" });
  const child2X = interpolate(frame, [0, 470], [480, 290], { extrapolateRight: "clamp" });
  const child3X = interpolate(frame, [0, 470], [580, 420], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MosqueCourtyardBackdrop twilightPhase="sunset" showBench showBedug lampOn={false} />
      </svg>

      {/* Children holding Iqro smiling and walking in groups */}
      <div style={{ position: "absolute", left: child1X, top: 1180 }}>
        <DedaunCharacter role="murid" scale={0.56} facing="left" action="carry_walk" />
      </div>
      <div style={{ position: "absolute", left: child2X, top: 1195 }}>
        <DedaunCharacter role="murid" scale={0.52} facing="left" action="walk" />
      </div>
      <div style={{ position: "absolute", left: child3X, top: 1180 }}>
        <DedaunCharacter role="murid" scale={0.55} facing="left" action="laugh" />
      </div>

      {/* Iqro Books in Kids' Hands + Z-Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Iqro Book held by child 1 */}
        <g transform={`translate(${child1X + 50}, 1250)`}>
          <rect x="0" y="0" width="34" height="44" rx="4" fill="#047857" stroke="#064e3b" strokeWidth="2.5" />
          <rect x="4" y="6" width="26" height="32" rx="3" fill="#fef08a" />
          <text x="17" y="27" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#065f46">
            IQRO
          </text>
        </g>

        <DedaunTopInfoCard
          title="CERIA LANGKAH ANAK-ANAK MENGAJI"
          line1="Pintu serambi terbuka menyambut kepulangan santri cilik"
          line2="Mendekap buku Iqro dengan senyum riang menuruni undakan"
          line3="TPA Sore • Wajah Berseri Menyongsong Waktu Pulang"
          bgColor="rgba(254, 250, 224, 0.96)"
          strokeColor="#16a34a"
          titleColor="#14532d"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: BANGKU KAYU JATI PANJANG DI SERAMBI (873..1367)
// ----------------------------------------------------------------------------
const Scene3EldersTakingSeats: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Bapak walking onto porch to sit down
  const bapakX = interpolate(frame, [0, 220], [860, 680], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        {/* Render mosque porch backdrop without bench first so elders can sit */}
        <MosqueCourtyardBackdrop twilightPhase="sunset" showBench={false} showBedug lampOn={false} />
      </svg>

      {/* Elder 1 already seated on bench (Natural Occlusion behind bench) */}
      <div style={{ position: "absolute", left: 340, top: 1045 }}>
        <DedaunCharacter role="nenek" scale={0.7} facing="right" action="idle" />
      </div>

      {/* Elder 2 (Worker/Bapak) sitting relaxed */}
      <div style={{ position: "absolute", left: 510, top: 1045 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.7} facing="left" action="idle" />
      </div>

      {/* Elder 3 walking up the steps carrying sarung */}
      <div style={{ position: "absolute", left: bapakX, top: 1110 }}>
        <DedaunCharacter role="rakyat_jelata" scale={0.72} facing="left" action="walk" />
      </div>

      {/* Teak Bench Rendered IN FRONT of Characters for Natural Leg Occlusion */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g id="benchFrontOcclusion" transform="translate(290, 1345)">
          <ellipse cx="270" cy="165" rx="280" ry="16" fill="rgba(15, 23, 42, 0.28)" />
          {/* Bench Board Front Lip */}
          <rect x="0" y="85" width="540" height="26" rx="6" fill="#b45309" stroke="#451a03" strokeWidth="3.5" />
          {/* Legs */}
          <rect x="35" y="110" width="22" height="60" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="480" y="110" width="22" height="60" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="258" y="110" width="22" height="60" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <line x1="35" y1="145" x2="502" y2="145" stroke="#451a03" strokeWidth="4" />
          {/* Teapot */}
          <g transform="translate(435, 45)">
            <rect x="0" y="14" width="32" height="28" rx="4" fill="#15803d" stroke="#14532d" strokeWidth="2" />
            <path d="M 0 16 L 32 16 L 24 6 L 8 6 Z" fill="#166534" />
            <path d="M 32 20 Q 44 26 32 36" fill="none" stroke="#14532d" strokeWidth="3" />
            <rect x="42" y="24" width="18" height="18" rx="3" fill="#f8fafc" stroke="#15803d" strokeWidth="2" />
          </g>
        </g>

        {/* Z-Top Info Card */}
        <DedaunTopInfoCard
          title="BANGKU KAYU JATI DI SERAMBI"
          line1="Di sudut serambi berubin dingin, bangku kayu tak pernah sepi"
          line2="Para bapak dan sesepuh duduk bersandar melepas penat seharian"
          line3="Batas Suci Terjaga • Sandal Tertata Rapi di Undakan"
          bgColor="rgba(254, 250, 224, 0.96)"
          strokeColor="#b45309"
          titleColor="#78350f"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: PERCAKAPAN HANGAT & SAPAAN GUYUB (1367..1777)
// ----------------------------------------------------------------------------
const Scene4WarmNeighborlyChat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Chat bubbles appearing in succession
  const bubble1Pop = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 14, stiffness: 120 } });
  const bubble2Pop = spring({ frame: Math.max(0, frame - 90), fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MosqueCourtyardBackdrop twilightPhase="sunset" showBench={false} showBedug lampOn={false} />
      </svg>

      {/* Neighbors sitting side by side laughing and nodding */}
      <div style={{ position: "absolute", left: 340, top: 1045 }}>
        <DedaunCharacter role="nenek" scale={0.7} facing="right" action="laugh" />
      </div>
      <div style={{ position: "absolute", left: 510, top: 1045 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.7} facing="left" action="laugh" />
      </div>
      <div style={{ position: "absolute", left: 690, top: 1045 }}>
        <DedaunCharacter role="rakyat_jelata" scale={0.7} facing="left" action="idle" />
      </div>

      {/* Front Bench Occlusion */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g id="benchFrontOcclusion" transform="translate(290, 1345)">
          <rect x="0" y="85" width="540" height="26" rx="6" fill="#b45309" stroke="#451a03" strokeWidth="3.5" />
          <rect x="35" y="110" width="22" height="60" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="480" y="110" width="22" height="60" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="258" y="110" width="22" height="60" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <line x1="35" y1="145" x2="502" y2="145" stroke="#451a03" strokeWidth="4" />
        </g>

        {/* Comic/Chat Bubbles with Warm Indonesian Phrases */}
        <g transform={`translate(330, 960) scale(${bubble1Pop})`}>
          <rect x="0" y="0" width="240" height="62" rx="16" fill="#ffffff" stroke="#059669" strokeWidth="3" />
          <polygon points="40,62 55,78 68,62" fill="#ffffff" stroke="#059669" strokeWidth="3" />
          <rect x="42" y="60" width="24" height="4" fill="#ffffff" />
          <text x="120" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#065f46">
            "Alhamdulillah sehat, Kang!"
          </text>
        </g>

        <g transform={`translate(550, 930) scale(${bubble2Pop})`}>
          <rect x="0" y="0" width="250" height="62" rx="16" fill="#ffffff" stroke="#d97706" strokeWidth="3" />
          <polygon points="180,62 195,78 208,62" fill="#ffffff" stroke="#d97706" strokeWidth="3" />
          <rect x="182" y="60" width="24" height="4" fill="#ffffff" />
          <text x="125" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#92400e">
            "Seger bener angin sore niki..."
          </text>
        </g>

        {/* Z-Top Info Card */}
        <DedaunTopInfoCard
          title="SAPAAN TULUS TANPA SEKAT DUNIAWI"
          line1="Tak ada obrolan berat tentang beban kerja atau kepenatan hidup"
          line2="Sapaan tulus dan senyum ramah mencairkan segala ketegangan"
          line3="Guyub Rukun Warga • Bertukar Cerita Ringan Menjelang Malam"
          bgColor="rgba(254, 250, 224, 0.96)"
          strokeColor="#d97706"
          titleColor="#92400e"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: KETENANGAN BATIN MENJELANG MAGHRIB & LAMPU MENYALA (1777..2198)
// ----------------------------------------------------------------------------
const Scene5DuskGlowAndBedug: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Clock near entrance counting down to Maghrib (18:02)
  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MosqueCourtyardBackdrop twilightPhase="dusk" showBench={false} showBedug lampOn={true} />
      </svg>

      {/* Serene Residents Sitting Together in Peaceful Contemplation */}
      <div style={{ position: "absolute", left: 340, top: 1045 }}>
        <DedaunCharacter role="nenek" scale={0.7} facing="right" action="idle" />
      </div>
      <div style={{ position: "absolute", left: 510, top: 1045 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.7} facing="right" action="idle" />
      </div>
      <div style={{ position: "absolute", left: 690, top: 1045 }}>
        <DedaunCharacter role="rakyat_jelata" scale={0.7} facing="left" action="idle" />
      </div>

      {/* Front Bench Occlusion */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g id="benchFrontOcclusion" transform="translate(290, 1345)">
          <rect x="0" y="85" width="540" height="26" rx="6" fill="#b45309" stroke="#451a03" strokeWidth="3.5" />
          <rect x="35" y="110" width="22" height="60" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="480" y="110" width="22" height="60" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="258" y="110" width="22" height="60" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <line x1="35" y1="145" x2="502" y2="145" stroke="#451a03" strokeWidth="4" />
        </g>

        {/* Digital Clock Plaque: WAKTU MAGHRIB 18:02 WIB */}
        <g transform="translate(385, 625)">
          <rect x="0" y="0" width="310" height="54" rx="12" fill="#0f172a" stroke="#22c55e" strokeWidth="3.5" />
          <text x="155" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#4ade80">
            WAKTU SHOLAT • MAGHRIB 18:02
          </text>
        </g>

        {/* Z-Top Info Card */}
        <DedaunTopInfoCard
          title="SAAT LANGIT TEMARAM DAN LAMPU MENYALA"
          line1="Lampu gantung serambi berpendar keemasan menyinari lantai teras"
          line2="Warga duduk berdampingan menanti ketukan bedug dan azan maghrib"
          line3="Suasana Hening Syahdu • Menyerap Kesejukan Senja yang Damai"
          bgColor="rgba(254, 250, 224, 0.96)"
          strokeColor="#6366f1"
          titleColor="#312e81"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: PESAN REFLEKSI & KEDAMAIAN HATI (2198..2651)
// ----------------------------------------------------------------------------
const Scene6MoralReflection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Resident standing up and gently walking toward main door to pray
  const standX = interpolate(frame, [0, 320], [680, 520], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MosqueCourtyardBackdrop twilightPhase="night" showBench={false} showBedug lampOn={true} />
      </svg>

      {/* Elders getting ready to enter the prayer hall */}
      <div style={{ position: "absolute", left: 340, top: 1045 }}>
        <DedaunCharacter role="nenek" scale={0.7} facing="right" action="proud" />
      </div>
      <div style={{ position: "absolute", left: standX, top: 1085 }}>
        <DedaunCharacter role="rakyat_jelata" scale={0.72} facing="left" action="walk" />
      </div>

      {/* Front Bench Occlusion */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g id="benchFrontOcclusion" transform="translate(290, 1345)">
          <rect x="0" y="85" width="540" height="26" rx="6" fill="#b45309" stroke="#451a03" strokeWidth="3.5" />
          <rect x="35" y="110" width="22" height="60" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="480" y="110" width="22" height="60" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="258" y="110" width="22" height="60" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <line x1="35" y1="145" x2="502" y2="145" stroke="#451a03" strokeWidth="4" />
        </g>

        {/* Z-Top Info Card */}
        <DedaunTopInfoCard
          title="PENAWAR LELAH TERBAIK DI SERAMBI MASJID"
          line1="Bukan tempat mewah yang menyembuhkan kepenatan hidup"
          line2="Melainkan jeda sejenak untuk duduk bersama dan bersyukur"
          line3="Serambi Sederhana • Menyambut Senja dengan Hati yang Damai"
          bgColor="rgba(254, 250, 224, 0.96)"
          strokeColor="#059669"
          titleColor="#065f46"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const KursiTerasMasjidExplainer: React.FC = () => {
  const words = subtitleData.words as WordCue[];

  return (
    <DedaunSceneShell
      narrationFile="audio/masjid_maghrib_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="KEHANGATAN LOKAL & KELUARGA"
      badgeTitle="KURSI TERAS MASJID"
      bgmVolume={0.14}
      sfxLayer={
        <>
          <SceneSfxCue from={25} durationInFrames={60} sfx="stamp" volume={0.18} />
          <VehicleSfxCue from={SCENE_2_START + 45} durationInFrames={80} kind="motorcycle" volume={0.15} />
          <SceneSfxCue from={SCENE_3_START + 35} durationInFrames={60} sfx="stamp" volume={0.18} />
          <SceneSfxCue from={SCENE_4_START + 30} durationInFrames={60} sfx="stamp" volume={0.18} />
          <SceneSfxCue from={SCENE_5_START + 40} durationInFrames={75} sfx="stamp" volume={0.22} />
          <VehicleSfxCue from={SCENE_6_START + 35} durationInFrames={90} kind="car_pass" volume={0.15} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1AfternoonArrival />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2ChildrenGoingHome />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3EldersTakingSeats />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4WarmNeighborlyChat />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5DuskGlowAndBedug />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6MoralReflection />
      </Sequence>
    </DedaunSceneShell>
  );
};
