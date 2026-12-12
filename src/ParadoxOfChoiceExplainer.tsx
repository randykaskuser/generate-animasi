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
  DedaunSceneShell,
  DedaunTopInfoCard,
  SceneSfxCue,
  VehicleSfxCue,
} from "./components/dedaun";
import type { WordCue } from "./components/dedaun/DedaunSubtitle";
import subtitlesData from "../content/paradox-of-choice/subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.totalFrames; // 2105 frames (70.17s)

// Exact narration pause midpoints locked from content/paradox-of-choice/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 382; // 0..382: Puluhan Menu & Ratusan Judul Film (20 Menit Berlalu!)
const SCENE_2_START = 382;
const SCENE_2_DUR = 319; // 382..701: Ujung-Ujungnya Pesan Menu Itu Lagi / Batal Nonton
const SCENE_3_START = 701;
const SCENE_3_DUR = 507; // 701..1208: Paradox of Choice & Analysis Paralysis di Otak
const SCENE_4_START = 1208;
const SCENE_4_DUR = 506; // 1208..1714: Takut Salah Pilih (FOMO) & Kurva Kepuasan Menurun
const SCENE_5_START = 1714;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 1714..2105: Solusi Tenang — Aturan 3 Opsi Terbaik

// ----------------------------------------------------------------------------
// SCENE 1: PULUHAN MENU MAKANAN & RATUSAN FILM (20 MENIT BERLALU!) (0..382)
// ----------------------------------------------------------------------------
const Scene1LautanPilihan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const timerBadgePop = spring({ frame: Math.max(0, frame - 58), fps, config: { damping: 13, stiffness: 120 } });

  const posterBlink = 0.72 + 0.28 * Math.sin(frame * 0.16);
  const posterColors = ["#ef4444", "#38bdf8", "#facc15", "#4ade80", "#c084fc", "#fb923c", "#f472b6", "#2dd4bf", "#818cf8"];

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="eveningDiningWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fed7aa" />
          </linearGradient>
        </defs>

        {/* 1. Full-Canvas Warm Evening Indonesian Living & Dining Room */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#eveningDiningWall)" />
        {/* Cozy Wooden Lower Wall Wainscoting */}
        <rect x="0" y="1165" width={VIDEO_WIDTH} height="395" fill="#92400e" opacity="0.24" />
        <line x1="0" y1="1165" x2={VIDEO_WIDTH} y2="1165" stroke="#b45309" strokeWidth="6" opacity="0.5" />

        {/* LEFT WALL: OVERWHELMING 80+ DISH RESTAURANT MENU BOARD (X = 85..475, Y = 585..925) */}
        <g transform="translate(85, 585)">
          <rect x="0" y="0" width="390" height="335" rx="14" fill="#1e293b" stroke="#78350f" strokeWidth="8" />
          <text x="195" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#facc15">
            🍽️ DAFTAR 80+ MENU
          </text>
          <line x1="28" y1="58" x2="362" y2="58" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
          {/* Dense Two-Column Overwhelming Menu Lines */}
          {[
            ["Nasi Goreng", "Ramen Pedas"],
            ["Mie Ayam", "Sate Maranggi"],
            ["Soto Betawi", "Bento Katsu"],
            ["Ayam Geprek", "Pasta Carbonara"],
            ["Bakso Urat", "Burger Keju"],
            ["Rawon Iga", "Pecel Lele"],
            ["Rendang", "Dimsum Kukus"],
          ].map((pair, ri) => (
            <g key={`mn-${ri}`} fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#e2e8f0">
              <text x="34" y={90 + ri * 32}>• {pair[0]}</text>
              <text x="206" y={90 + ri * 32}>• {pair[1]}</text>
            </g>
          ))}
        </g>

        {/* RIGHT WALL: STREAMING SMART TV FULL OF 500+ MOVIE POSTERS (X = 560..985, Y = 720..965) */}
        <g transform="translate(560, 720)">
          <rect x="0" y="0" width="425" height="245" rx="14" fill="#0f172a" stroke="#334155" strokeWidth="8" />
          <text x="212" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
            🎬 500+ JUDUL FILM MALAM INI
          </text>
          {/* 3x3 Grid of Tiny Colorful Streaming Movie Posters */}
          {posterColors.map((col, idx) => {
            const c = idx % 3;
            const r = Math.floor(idx / 3);
            return (
              <rect
                key={`mv-${idx}`}
                x={26 + c * 130}
                y={50 + r * 60}
                width="112"
                height="48"
                rx="6"
                fill={col}
                opacity={idx % 2 === 0 ? posterBlink : 0.85}
                stroke="#f8fafc"
                strokeWidth="1.5"
              />
            );
          })}
        </g>

        {/* 2. FLOATING 20-MINUTE EXHAUSTION BADGE (Pops Cleanly After Cover Title Docks @ frame 58+) */}
        <g transform={`translate(765, 625) scale(${timerBadgePop})`} opacity={timerBadgePop}>
          <rect x="-220" y="-46" width="440" height="92" rx="18" fill="rgba(15, 23, 42, 0.94)" stroke="#ef4444" strokeWidth="3.5" />
          <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17.5" fontWeight="900" fill="#facc15">
            ⏰ 20 MENIT LIHAT-LIHAT...
          </text>
          <text x="0" y="22" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#fecaca">
            Bukannya semangat, malah kelelahan sendiri!
          </text>
        </g>

        {/* 3. Dark Wood Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#291305" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#451a03" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="BANYAK PILIHAN MALAH BINGUNG?"
          line1="Puluhan Menu Makanan & Ratusan Judul Film Tersedia di Depan Mata"
          line2="Namun Setelah 20 Menit Membandingkan, Kita Justru Kelelahan Sendiri"
          line3="Realita Sehari-hari • Mengapa Opsi Melimpah Justru Menghambat Kita?"
          popScale={cardPop}
        />
      </svg>

      {/* Character Looking Overwhelmed Behind Dining/Living Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>

      {/* FOREGROUND DESK WITH THICK OPEN MENU BOOK & TV REMOTE (tableY = 1435) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={100} width={880} tableY={1435}>
          {/* Thick Open Restaurant Menu Book on Left */}
          <g transform="translate(105, -28)">
            <polygon points="0,28 85,6 85,30 0,30" fill="#fef9c3" stroke="#92400e" strokeWidth="3" />
            <polygon points="85,6 170,28 170,30 85,30" fill="#ffffff" stroke="#92400e" strokeWidth="3" />
          </g>
          {/* TV Streaming Remote Control on Right */}
          <g transform="translate(650, -34)">
            <rect x="0" y="6" width="110" height="28" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="3" />
            <circle cx="24" cy="20" r="6" fill="#ef4444" />
            <circle cx="52" cy="20" r="5" fill="#94a3b8" />
            <circle cx="72" cy="20" r="5" fill="#94a3b8" />
            <circle cx="92" cy="20" r="5" fill="#4ade80" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: BALIK KE MENU ITU-ITU LAGI / BATAL NONTON + KURIR MAKANAN (382..701)
// ----------------------------------------------------------------------------
const Scene2MenuItuLagi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Cheerful Green-Jacket Food Delivery Scooter Gliding Strictly FORWARD Left -> Right!
  const deliveryX = interpolate(frame, [10, 300], [-300, 1260], { extrapolateRight: "clamp" });
  const wheelRot = (frame * 17) % 360;
  const bubbleFloat = Math.sin(frame * 0.1) * 6;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="nightCulinarySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>
        </defs>

        {/* 1. Full-Canvas Evening Indonesian Culinary Street Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1355" fill="url(#nightCulinarySky)" />
        {/* Warm Moon & Night Stars */}
        <circle cx="885" cy="610" r="46" fill="#fef08a" opacity="0.82" />

        {/* 2. FLOATING RELATABLE THOUGHT BUBBLES IN NIGHT SKY */}
        <g transform={`translate(285, ${570 + bubbleFloat})`}>
          <rect x="-215" y="-30" width="430" height="60" rx="30" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
            🍛 "Ujung-ujungnya pesan menu itu lagi..."
          </text>
        </g>

        <g transform={`translate(680, ${675 - bubbleFloat})`}>
          <rect x="-225" y="-30" width="450" height="60" rx="30" fill="rgba(127, 29, 29, 0.94)" stroke="#ef4444" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fecaca">
            📺 "Atau tutup layar &amp; batal nonton sekalian!"
          </text>
        </g>

        {/* 3. AUTHENTIC NIGHT RESTAURANT FACADE ("WARUNG 100 MENU") (Y = 860..1355) */}
        <g id="nightRestaurantFacade">
          <rect x="100" y="925" width="880" height="430" fill="#fef3c7" stroke="#78350f" strokeWidth="4" />
          {/* Striped Warm Cafe Awning */}
          {Array.from({ length: 11 }).map((_, i) => (
            <rect key={`na-${i}`} x={100 + i * 80} y="925" width="80" height="58" fill={i % 2 === 0 ? "#dc2626" : "#fef9c3"} stroke="#7f1d1d" strokeWidth="2.5" />
          ))}
          {/* Glowing Neon Rooftop Signboard */}
          <rect x="295" y="845" width="490" height="66" rx="12" fill="#0f172a" stroke="#facc15" strokeWidth="4" />
          <text x="540" y="886" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#facc15" letterSpacing="1.5">
            WARUNG 100+ MENU
          </text>
          {/* Warm Illuminated Dining Windows */}
          <rect x="160" y="1030" width="285" height="225" rx="8" fill="#fef08a" stroke="#78350f" strokeWidth="4" opacity="0.88" />
          <rect x="635" y="1030" width="285" height="225" rx="8" fill="#fef08a" stroke="#78350f" strokeWidth="4" opacity="0.88" />
          <rect x="485" y="1065" width="110" height="290" rx="4" fill="#78350f" stroke="#451a03" strokeWidth="4" />
        </g>

        {/* 4. Concrete Restaurant Sidewalk Pavement (Y = 1355..1635) */}
        <rect x="0" y="1355" width={VIDEO_WIDTH} height="280" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />

        {/* 5. FOREGROUND NIGHT ASPHALT STREET & BLACK-WHITE CURB (Y = 1635..1920) */}
        <rect x="0" y="1635" width={VIDEO_WIDTH} height="285" fill="#0f172a" />
        {Array.from({ length: 18 }).map((_, i) => (
          <rect key={`ncb-${i}`} x={i * 60} y="1628" width="60" height="16" fill={i % 2 === 0 ? "#f8fafc" : "#1e293b"} stroke="#334155" strokeWidth="1.5" />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={`nrd-${i}`} x={i * 175 + 25} y="1775" width="95" height="10" rx="4" fill="#facc15" opacity="0.65" />
        ))}

        {/* Forward-Moving Food Delivery Scooter + Insulated Delivery Box Gliding Left -> Right! */}
        <g id="foodDeliveryScooter" transform={`translate(${deliveryX}, 1622)`}>
          <ellipse cx="95" cy="96" rx="88" ry="9" fill="rgba(0,0,0,0.45)" />
          {/* Rear Thermal Food Delivery Box */}
          <rect x="14" y="16" width="46" height="42" rx="6" fill="#16a34a" stroke="#14532d" strokeWidth="2.5" />
          {/* Green-Jacket Rider + White Helmet */}
          <path d="M 76 16 Q 98 14 114 48 L 80 54 Z" fill="#22c55e" stroke="#14532d" strokeWidth="2.5" />
          <line x1="104" y1="28" x2="136" y2="38" stroke="#16a34a" strokeWidth="7" strokeLinecap="round" />
          <circle cx="90" cy="4" r="15" fill="#f8fafc" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="96" y="-2" width="11" height="8" rx="3" fill="#0f172a" />
          {/* Scooter Frame Facing Right */}
          <path d="M 28 72 L 62 72 L 96 48 L 138 48 L 160 72" fill="none" stroke="#334155" strokeWidth="7" />
          <polygon points="78,48 124,48 112,78 68,78" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
          <circle cx="152" cy="48" r="8" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
          {/* Clockwise Rotating Wheels */}
          <g transform={`translate(34, 76) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="22" fill="#020617" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke="#94a3b8" strokeWidth="3" />
          </g>
          <g transform={`translate(154, 76) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="22" fill="#020617" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke="#94a3b8" strokeWidth="3" />
          </g>
        </g>

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="AKHIRNYA PILIH YANG ITU-ITU LAGI"
          line1="Setelah Lama Bingung Membandingkan Puluhan Opsi di Depan Mata"
          line2="Kita Malah Kembali ke Pilihan Aman atau Tidak Jadi Memilih"
          line3="Kelelahan Keputusan • Terlalu Banyak Alternatif Melumpuhkan Aksi"
          popScale={cardPop}
        />
      </svg>

      {/* Character Standing Firmly on Concrete Restaurant Sidewalk Clear Above Street */}
      <div style={{ position: "absolute", left: 385, top: 1110, zIndex: 25 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: PARADOX OF CHOICE & ANALYSIS PARALYSIS DI OTAK (701..1208)
// ----------------------------------------------------------------------------
const Scene3AnalysisParalysis: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Brain Working Memory Load Bar Filling Rapidly Into Red OVERLOAD Zone!
  const loadPct = interpolate(frame, [15, 190], [0.22, 0.98], { extrapolateRight: "clamp" });
  const shakeX = loadPct > 0.85 ? Math.sin(frame * 0.6) * 3 : 0;
  const optionTags = [
    { label: "Opsi A", x: 300, y: 655, col: "#38bdf8" },
    { label: "Opsi B", x: 420, y: 635, col: "#facc15" },
    { label: "Opsi C", x: 540, y: 650, col: "#4ade80" },
    { label: "Opsi D", x: 660, y: 635, col: "#fb923c" },
    { label: "Opsi E", x: 775, y: 660, col: "#c084fc" },
    { label: "Opsi F", x: 350, y: 725, col: "#f472b6" },
    { label: "Opsi G", x: 730, y: 725, col: "#2dd4bf" },
  ];

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="choiceBrainBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        {/* 1. Deep Twilight Cognitive Study Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#choiceBrainBg)" />
        <rect x="0" y="1215" width={VIDEO_WIDTH} height="345" fill="#451a03" opacity="0.45" />
        <line x1="0" y1="1215" x2={VIDEO_WIDTH} y2="1215" stroke="#92400e" strokeWidth="5" />

        {/* 2. ORGANIC HUMAN BRAIN OVERLOADED BY TOO MANY OPTIONS (Y = 485..955) */}
        <g id="analysisParalysisBrain" transform={`translate(${shakeX}, 0)`}>
          {/* Organic Brain Silhouette */}
          <path
            d="M 205 745 C 180 628 272 516 415 512 C 482 478 618 476 692 516 C 818 522 898 626 868 755 C 868 848 788 935 675 922 C 615 955 510 950 460 908 C 345 928 200 855 205 745 Z"
            fill="rgba(15, 23, 42, 0.92)"
            stroke={loadPct > 0.85 ? "#ef4444" : "#38bdf8"}
            strokeWidth="5"
          />

          <text x="540" y="575" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#facc15">
            ⚡ ANALYSIS PARALYSIS
          </text>

          {/* Swarming Colorful Option Bubbles Overwhelming the Mind */}
          {optionTags.map((t, i) => {
            const bob = Math.sin(frame * 0.16 + i * 1.1) * 7;
            return (
              <g key={`op-${i}`} transform={`translate(${t.x}, ${t.y + bob})`}>
                <rect x="-44" y="-18" width="88" height="36" rx="18" fill={t.col} stroke="#0f172a" strokeWidth="2.5" />
                <text x="0" y="5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#0f172a">
                  {t.label}
                </text>
              </g>
            );
          })}

          {/* Central Brain Working-Memory Capacity Meter Bar (@ Y = 790..875) */}
          <g transform="translate(540, 815)">
            <rect x="-215" y="-26" width="430" height="52" rx="14" fill="#1e293b" stroke="#64748b" strokeWidth="3.5" />
            <rect
              x="-207"
              y="-18"
              width={414 * loadPct}
              height="36"
              rx="10"
              fill={loadPct > 0.8 ? "#ef4444" : "#f59e0b"}
            />
            <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#ffffff">
              {loadPct > 0.85 ? "KAPASITAS OTAK OVERLOAD! (MACET)" : "MEMBANDINGKAN TERLALU BANYAK OPSI..."}
            </text>
          </g>
        </g>

        {/* Generously Padded Attribution Pill Below Brain (@ Y = 1005) */}
        <g transform="translate(540, 1005)">
          <rect x="-430" y="-28" width="860" height="56" rx="28" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            🧠 PARADOX OF CHOICE (BARRY SCHWARTZ) • TERLALU BANYAK OPSI BIKIN MACET
          </text>
        </g>

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="PARADOX OF CHOICE & PARALYSIS"
          line1="Otak Manusia Memiliki Batas Kapasitas Membandingkan Banyak Opsi"
          line2="Terlalu Banyak Pilihan Memicu Analysis Paralysis & Kelelahan Mental"
          line3="Psikologi Ekonomi • Alih-Alih Bebas, Kita Justru Macet Memilih"
          popScale={cardPop}
        />
      </svg>

      {/* Character Thinking Behind Wooden Study Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="idle" hideProps />
      </div>

      {/* FOREGROUND STUDY DESK WITH HOURGLASS & SCRIBBLED NOTEPAD */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f">
          {/* Hourglass on Left */}
          <g transform="translate(115, -72)">
            <rect x="0" y="0" width="48" height="8" rx="3" fill="#b45309" />
            <rect x="0" y="64" width="48" height="8" rx="3" fill="#b45309" />
            <polygon points="8,8 40,8 24,36" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.5" />
            <polygon points="8,64 40,64 24,36" fill="#ef4444" stroke="#0284c7" strokeWidth="2.5" />
          </g>
          {/* Open Comparison Notepad on Right */}
          <g transform="translate(575, -24)">
            <polygon points="0,24 68,8 68,28 0,28" fill="#fef9c3" stroke="#92400e" strokeWidth="3" />
            <polygon points="68,8 136,24 136,28 68,28" fill="#ffffff" stroke="#92400e" strokeWidth="3" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: TAKUT SALAH PILIH (FOMO) & KEPUASAN MALAH MENURUN (1208..1714)
// ----------------------------------------------------------------------------
const Scene4FomoKepuasanTurun: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Animated Glowing Satisfaction Curve: Peaks at 3-5 Options, Drops Sharply at 50+ Options!
  const curveGrow = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 14, stiffness: 85 } });
  const peakY = interpolate(curveGrow, [0, 1], [955, 645]);
  const dropY = interpolate(curveGrow, [0, 1], [955, 910]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="fomoBgGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>

          <linearGradient id="satisfactionFill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4ade80" stopOpacity="0.48" />
            <stop offset="45%" stopColor="#facc15" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0.38" />
          </linearGradient>
        </defs>

        {/* 1. Deep Indigo Psychology Study Room */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#fomoBgGrad)" />
        <rect x="0" y="1215" width={VIDEO_WIDTH} height="345" fill="#451a03" opacity="0.45" />
        <line x1="0" y1="1215" x2={VIDEO_WIDTH} y2="1215" stroke="#92400e" strokeWidth="5" />

        {/* 2. FLOATING SATISFACTION VS NUMBER OF CHOICES CURVE (NO POWERPOINT BOX!) */}
        <g id="satisfactionCurve">
          {/* Baseline X-Axis (Y = 985) */}
          <line x1="115" y1="985" x2="965" y2="985" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />

          {/* Smooth Curve Area & Stroke */}
          <path
            d={`M 125 940 C 210 910 285 ${peakY} 385 ${peakY} C 520 ${peakY} 660 855 945 ${dropY} L 945 985 L 125 985 Z`}
            fill="url(#satisfactionFill)"
          />
          <path
            d={`M 125 940 C 210 910 285 ${peakY} 385 ${peakY} C 520 ${peakY} 660 855 945 ${dropY}`}
            fill="none"
            stroke="#facc15"
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* Golden Optimal Peak Marker at 3–5 Pilihan */}
          <line x1="385" y1={peakY} x2="385" y2="985" stroke="#4ade80" strokeWidth="3.5" strokeDasharray="8 6" opacity="0.8" />
          <circle cx="385" cy={peakY} r="14" fill="#4ade80" stroke="#065f46" strokeWidth="4" />

          {/* Red FOMO Drop Marker at 50+ Pilihan */}
          <circle cx="885" cy={dropY - 6} r="14" fill="#ef4444" stroke="#7f1d1d" strokeWidth="4" />

          {/* Peak Badge Cleanly Above Optimal Summit (@ Y = 545) */}
          <g transform="translate(385, 545)">
            <rect x="-215" y="-40" width="430" height="80" rx="16" fill="rgba(6, 95, 70, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
            <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
              ⭐ 3–5 PILIHAN = KEPUASAN PUNCAK!
            </text>
            <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#dcfce7">
              Mudah Dibandingkan • Tenang &amp; Puas
            </text>
          </g>

          {/* Red FOMO Regret Badge Cleanly Floating Over Right Plunge (@ Y = 775) */}
          <g transform="translate(760, 770)">
            <rect x="-205" y="-42" width="410" height="84" rx="16" fill="rgba(127, 29, 29, 0.95)" stroke="#ef4444" strokeWidth="3.5" />
            <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="900" fill="#facc15">
              📉 50+ OPSI → FOMO &amp; KEPUASAN TURUN!
            </text>
            <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#fecaca">
              "Jangan-jangan pilihan lain tadi lebih enak?"
            </text>
          </g>

          {/* Baseline Option Count Labels (Y = 1025) */}
          <text x="160" y="1025" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#94a3b8">
            1 Opsi
          </text>
          <text x="385" y="1028" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
            3–5 Opsi (Ideal!)
          </text>
          <text x="665" y="1025" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#94a3b8">
            20 Opsi
          </text>
          <text x="895" y="1028" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#f87171">
            50+ Opsi
          </text>
        </g>

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="FOMO & KEPUASAN MALAH MENURUN"
          line1="Lautan Opsi Memicu Rasa Takut Salah Pilih pada Pilihan Lain"
          line2="Meski Akhirnya Memilih, Pikiran Terus Membayangkan Opsi Lain"
          line3="Anticipated Regret • Semakin Banyak Opsi, Semakin Mudah Menyesal"
          popScale={cardPop}
        />
      </svg>

      {/* Character Reflecting Behind Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>

      {/* FOREGROUND STUDY DESK WITH TWO CONTRASTING CHOICE BOXES */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f">
          <g transform="translate(95, -48)">
            <rect x="0" y="0" width="96" height="48" rx="8" fill="#065f46" stroke="#4ade80" strokeWidth="3" />
            <text x="48" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#dcfce7">
              OPSI A
            </text>
          </g>
          <g transform="translate(605, -48)">
            <rect x="0" y="0" width="96" height="48" rx="8" fill="#7f1d1d" stroke="#ef4444" strokeWidth="3" />
            <text x="48" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#fecaca">
              OPSI B?
            </text>
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: SOLUSI TENANG — ATURAN 3 OPSI TERBAIK (1714..2105)
// ----------------------------------------------------------------------------
const Scene5AturanTigaOpsi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const leafSway = Math.sin(frame * 0.07) * 5;
  const glowPulse = 0.65 + 0.35 * Math.sin(frame * 0.14);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="calmChoiceWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="55%" stopColor="#fefae0" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>

          <linearGradient id="calmChoiceSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="70%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <clipPath id="choiceWindowClip">
            <rect x="8" y="8" width="299" height="414" rx="4" />
          </clipPath>
        </defs>

        {/* 1. Full-Canvas Sunlit Peaceful Home Room */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#calmChoiceWall)" />
        {/* Warm Diagonal Sunlight Beam From Right Window */}
        <polygon points="685,495 1000,495 540,1560 110,1560" fill="#fef08a" opacity="0.24" />
        {/* Cozy Wooden Lower Wall Wainscoting */}
        <rect x="0" y="1175" width={VIDEO_WIDTH} height="385" fill="#d97706" opacity="0.16" />
        <line x1="0" y1="1175" x2={VIDEO_WIDTH} y2="1175" stroke="#b45309" strokeWidth="5" opacity="0.46" />

        {/* Cozy Wooden Wall Shelf on Left with Books & Plant */}
        <g transform="translate(85, 1020)">
          <rect x="0" y="70" width="380" height="16" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
          <rect x="28" y="14" width="26" height="56" rx="3" fill="#0284c7" stroke="#0c4a6e" strokeWidth="2" />
          <rect x="58" y="20" width="24" height="50" rx="3" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
          <rect x="86" y="10" width="28" height="60" rx="3" fill="#d97706" stroke="#78350f" strokeWidth="2" />
          <polygon points="282,36 334,36 326,70 290,70" fill="#c2410c" stroke="#7c2d12" strokeWidth="2.5" />
          <ellipse cx="308" cy="24" rx="28" ry="18" fill="#15803d" />
          <ellipse cx="308" cy="18" rx="18" ry="13" fill="#22c55e" />
        </g>

        {/* Open Sunlit Window on Right (Strictly Clipped Inside Wooden Frame!) */}
        <g transform="translate(680, 490)">
          <rect x="-10" y="-10" width="335" height="450" rx="8" fill="#92400e" stroke="#451a03" strokeWidth="5" />
          <rect x="8" y="8" width="299" height="414" rx="4" fill="url(#calmChoiceSky)" />
          <g clipPath="url(#choiceWindowClip)">
            <circle cx="235" cy="82" r="40" fill="#fef08a" />
            <g transform={`translate(95, 405) rotate(${leafSway})`}>
              <ellipse cx="0" cy="-65" rx="75" ry="92" fill="#16a34a" opacity="0.88" />
              <ellipse cx="95" cy="-35" rx="68" ry="80" fill="#22c55e" opacity="0.88" />
            </g>
          </g>
          <line x1="158" y1="8" x2="158" y2="422" stroke="#92400e" strokeWidth="6" />
          <line x1="8" y1="215" x2="307" y2="215" stroke="#92400e" strokeWidth="6" />
        </g>

        {/* 2. RADIANT "ATURAN 3 OPSI" EMBLEM FLOATING IN SUNLIT AIR (Left-Center) */}
        <g transform="translate(345, 705)">
          <circle cx="0" cy="0" r="110" fill="#fde047" opacity={0.36 * glowPulse} />
          <circle cx="0" cy="0" r="78" fill="#0f172a" stroke="#4ade80" strokeWidth="5" />
          <text x="0" y="-12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="28" fontWeight="900" fill="#4ade80">
            1 • 2 • 3
          </text>
          <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#fef08a">
            ATURAN 3 OPSI
          </text>
          <text x="0" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12.5" fontWeight="800" fill="#bae6fd">
            PILIH &amp; NIKMATI ✓
          </text>
        </g>

        <g transform="translate(345, 895)">
          <rect x="-275" y="-27" width="550" height="54" rx="27" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#4ade80">
            ✨ BATASI 3 OPSI TERBAIK • KEPUTUSAN TENANG &amp; LEBIH PUAS
          </text>
        </g>

        {/* 3. Dark Wood Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#291305" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#451a03" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="RAHASIA MEMILIH DENGAN TENANG"
          line1="Saring Puluhan Pilihan Menjadi Cukup Tiga Opsi Terbaik Saja"
          line2="Begitu Keputusan Diambil, Nikmati Sepenuhnya Tanpa Menoleh Lagi"
          line3="Kunci Kepuasan • Membatasi Pilihan Justru Membebaskan Pikiran"
          popScale={cardPop}
        />
      </svg>

      {/* Calm, Smiling Character Behind Morning/Evening Home Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      {/* FOREGROUND DESK WITH WARM TEA MUG, NEAT 3-ITEM LIST & STEAMING MEAL BOWL */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={110} width={860} tableY={1435}>
          {/* Steaming Warm Tea Mug on Left */}
          <g transform="translate(95, -42)">
            <path d="M 8 8 L 46 8 L 40 36 L 14 36 Z" fill="#ffffff" stroke="#475569" strokeWidth="3" />
            <path d="M 46 13 Q 60 20 46 28" fill="none" stroke="#475569" strokeWidth="3.5" />
            <path d="M 22 -4 Q 16 -16 24 -26" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.75" strokeLinecap="round" />
          </g>
          {/* Open Neat 3-Option Checklist in Center */}
          <g transform="translate(310, -24)">
            <polygon points="0,24 115,8 115,28 0,28" fill="#fef9c3" stroke="#92400e" strokeWidth="3" />
            <polygon points="115,8 230,24 230,28 115,28" fill="#ffffff" stroke="#92400e" strokeWidth="3" />
          </g>
          {/* Warm Meal Bowl Chosen Happily on Right */}
          <g transform="translate(635, -48)">
            <path d="M 0 12 L 96 12 Q 86 48 48 48 Q 10 48 0 12 Z" fill="#0284c7" stroke="#0c4a6e" strokeWidth="3" />
            <ellipse cx="48" cy="12" rx="46" ry="8" fill="#fef3c7" stroke="#92400e" strokeWidth="2" />
            <path d="M 34 -4 Q 28 -16 36 -26" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.8" strokeLinecap="round" />
            <path d="M 58 -2 Q 64 -14 56 -24" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.75" strokeLinecap="round" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (Dedaun Style / Negeri Dongeng)
// ----------------------------------------------------------------------------
export const ParadoxOfChoiceExplainer: React.FC = () => {
  return (
    <DedaunSceneShell
      narrationFile="audio/paradox_of_choice_narasi.mp3"
      subtitleWords={subtitlesData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="PSIKOLOGI KEPUTUSAN"
      badgeTitle="KENAPA BANYAK PILIHAN BIKIN BINGUNG?"
      bgmVolume={0.14}
      sfxLayer={
        <>
          {/* Scene 1: Menu & streaming overload cue */}
          <SceneSfxCue from={35} sfx="stamp" volume={0.36} />

          {/* Scene 2: Food delivery scooter gliding past restaurant */}
          <VehicleSfxCue from={SCENE_2_START + 25} kind="motorcycle" durationInFrames={105} volume={0.4} />
          <SceneSfxCue from={SCENE_2_START + 135} sfx="stamp" volume={0.38} />

          {/* Scene 3: Analysis Paralysis brain overload alert */}
          <SceneSfxCue from={SCENE_3_START + 40} sfx="stamp" volume={0.4} />

          {/* Scene 4: Satisfaction drop & FOMO curve cue */}
          <SceneSfxCue from={SCENE_4_START + 30} sfx="stamp" volume={0.38} />

          {/* Scene 5: Calm Rule-of-3 closure */}
          <SceneSfxCue from={SCENE_5_START + 25} sfx="stamp" volume={0.36} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped cleanly in <Sequence> for exact local frame sync */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1LautanPilihan />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2MenuItuLagi />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3AnalysisParalysis />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4FomoKepuasanTurun />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5AturanTigaOpsi />
      </Sequence>
    </DedaunSceneShell>
  );
};
