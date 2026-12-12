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
import subtitlesData from "../content/lagu-lama-nostalgia/subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.totalFrames; // 1799 frames (59.97s)

// Exact narration pause midpoints locked from content/lagu-lama-nostalgia/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 230; // 0..230: Sore Hari di Sudut Warung Kopi & Lagu Lama Terputar
const SCENE_2_START = 230;
const SCENE_2_DUR = 328; // 230..558: Seketika Terlempar ke Suasana Sore Masa Sekolah
const SCENE_3_START = 558;
const SCENE_3_DUR = 454; // 558..1012: Neurosains MEAMs — Medial Prefrontal Cortex & Amigdala
const SCENE_4_START = 1012;
const SCENE_4_DUR = 454; // 1012..1466: Reminiscence Bump — Puncak Memori Usia 15–25 Tahun
const SCENE_5_START = 1466;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 1466..1799: Mesin Waktu Emosional di Sore Hangat

// ----------------------------------------------------------------------------
// SCENE 1: SORE HARI DI SUDUT WARUNG KOPI & RADIO MEMUTAR LAGU LAMA (0..230)
// ----------------------------------------------------------------------------
const Scene1WarungSore: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const songBadgePop = spring({ frame: Math.max(0, frame - 58), fps, config: { damping: 13, stiffness: 120 } });

  // Floating golden music notes drifting smoothly out of the retro radio!
  const noteCycle = (frame * 2.4) % 130;
  const noteSway = Math.sin(frame * 0.14) * 14;
  const leafSway = Math.sin(frame * 0.08) * 4;
  const steamFloat = Math.sin(frame * 0.15) * 6;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="warungSoreWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fed7aa" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>

          <linearGradient id="soreWindowSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9a3412" />
            <stop offset="48%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <clipPath id="warungWindowClip">
            <rect x="8" y="8" width="274" height="344" rx="4" />
          </clipPath>
        </defs>

        {/* 1. Full-Canvas Warm Afternoon Indonesian Warung Kopi Interior */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#warungSoreWall)" />
        {/* Warm Sunset Light Beam Slanting From Left Window */}
        <polygon points="95,560 385,560 760,1560 220,1560" fill="#fef08a" opacity="0.22" />
        {/* Cozy Wooden Wainscoting Along Lower Warung Wall */}
        <rect x="0" y="1165" width={VIDEO_WIDTH} height="395" fill="#92400e" opacity="0.25" />
        <line x1="0" y1="1165" x2={VIDEO_WIDTH} y2="1165" stroke="#b45309" strokeWidth="6" opacity="0.52" />

        {/* Wooden Afternoon Window on Left Looking Out to Golden Dusk */}
        <g transform="translate(85, 560)">
          <rect x="-10" y="-10" width="310" height="380" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="5" />
          <rect x="8" y="8" width="274" height="344" rx="4" fill="url(#soreWindowSky)" />
          <g clipPath="url(#warungWindowClip)">
            <circle cx="195" cy="195" r="46" fill="#fef08a" opacity="0.88" />
            <g transform={`translate(75, 345) rotate(${leafSway})`}>
              <ellipse cx="0" cy="-65" rx="75" ry="88" fill="#14532d" opacity="0.85" />
              <ellipse cx="95" cy="-42" rx="64" ry="72" fill="#166534" opacity="0.85" />
            </g>
          </g>
          <line x1="145" y1="8" x2="145" y2="352" stroke="#78350f" strokeWidth="6" />
          <line x1="8" y1="180" x2="282" y2="180" stroke="#78350f" strokeWidth="6" />
        </g>

        {/* Wooden Wall Shelf on Right Holding Vintage Retro Radio & Potted Plant */}
        <g transform="translate(615, 795)">
          {/* Shelf Plank & Support Brackets */}
          <rect x="-15" y="140" width="390" height="18" rx="5" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="28" y="158" width="14" height="32" fill="#451a03" />
          <rect x="315" y="158" width="14" height="32" fill="#451a03" />

          {/* Classic Vintage Wooden Radio Playing Old School Song */}
          <g transform="translate(30, 32)">
            {/* Antenna */}
            <line x1="168" y1="0" x2="205" y2="-65" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="205" cy="-65" r="5" fill="#94a3b8" />
            {/* Radio Body */}
            <rect x="0" y="0" width="195" height="108" rx="14" fill="#92400e" stroke="#451a03" strokeWidth="4" />
            {/* Speaker Grille on Left */}
            <rect x="16" y="18" width="92" height="72" rx="8" fill="#451a03" />
            {[28, 42, 56, 70, 82].map((gy, i) => (
              <line key={`rg-${i}`} x1="24" y1={gy} x2="100" y2={gy} stroke="#d97706" strokeWidth="3" opacity="0.7" />
            ))}
            {/* Warm Illuminated Tuning Dial on Right */}
            <rect x="118" y="20" width="62" height="28" rx="4" fill="#fef08a" stroke="#451a03" strokeWidth="2" />
            <line x1="146" y1="22" x2="146" y2="46" stroke="#dc2626" strokeWidth="3" />
            <circle cx="134" cy="72" r="12" fill="#facc15" stroke="#451a03" strokeWidth="2.5" />
            <circle cx="166" cy="72" r="12" fill="#facc15" stroke="#451a03" strokeWidth="2.5" />
          </g>

          {/* Small Potted Warung Plant Beside Radio */}
          <g transform="translate(260, 56)">
            <polygon points="10,36 68,36 60,84 18,84" fill="#c2410c" stroke="#7c2d12" strokeWidth="3" />
            <ellipse cx="39" cy="22" rx="34" ry="24" fill="#15803d" />
            <ellipse cx="22" cy="30" rx="22" ry="16" fill="#22c55e" />
          </g>
        </g>

        {/* Animated Floating Golden Musical Notes Rising From Retro Radio */}
        <g opacity={interpolate(noteCycle, [0, 20, 105, 130], [0, 0.95, 0.9, 0])}>
          <text
            x={735 + noteSway}
            y={805 - noteCycle}
            fontFamily="Plus Jakarta Sans"
            fontSize="44"
            fontWeight="900"
            fill="#d97706"
          >
            ♪
          </text>
          <text
            x={665 - noteSway * 0.8}
            y={765 - ((noteCycle + 55) % 130)}
            fontFamily="Plus Jakarta Sans"
            fontSize="38"
            fontWeight="900"
            fill="#b45309"
          >
            ♫
          </text>
        </g>

        {/* 2. NOSTALGIC SONG PLAYING BADGE (Appears Cleanly After Cover Title Docks @ frame 58+) */}
        <g transform={`translate(725, 650) scale(${songBadgePop})`} opacity={songBadgePop}>
          <rect x="-245" y="-52" width="490" height="104" rx="18" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3.5" />
          <text x="0" y="-12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#facc15">
            🎵 LAGU MASA SEKOLAH TERPUTAR...
          </text>
          <text x="0" y="22" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#fde68a">
            "Eh, ini kan lagu favorit waktu zaman sekolah dulu!"
          </text>
        </g>

        {/* 3. Dark Wood Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#291305" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#451a03" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="LAGU LAMA DI SORE HARI"
          line1="Duduk Santai di Sudut Warung Kopi Menjelang Senja"
          line2="Tiba-Tiba Sebuah Lagu Lawas Masa Sekolah Terputar Pelan"
          line3="Realita Nostalgia • Seketika Hati Terasa Hangat & Berdesir"
          popScale={cardPop}
        />
      </svg>

      {/* Character Listening Nostalgically Behind Wooden Warung Counter */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      {/* FOREGROUND WOODEN WARUNG COUNTER WITH STEAMING KOPI TUBRUK & CASSETTE (tableY = 1435) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={100} width={880} tableY={1435}>
          {/* Steaming Warm Ceramic Coffee Glass on Left */}
          <g transform="translate(135, -62)">
            <polygon points="8,14 58,14 52,62 14,62" fill="#fef3c7" stroke="#78350f" strokeWidth="3" />
            <polygon points="11,26 55,26 50,59 16,59" fill="#451a03" />
            <path d="M 56 22 Q 70 30 55 44" fill="none" stroke="#78350f" strokeWidth="3.5" />
            <path d={`M 24 ${4 + steamFloat} Q 18 ${-10 + steamFloat} 26 ${-22 + steamFloat}`} fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.8" strokeLinecap="round" />
            <path d={`M 40 ${2 - steamFloat * 0.6} Q 46 ${-12 - steamFloat * 0.6} 38 ${-24 - steamFloat * 0.6}`} fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.7" strokeLinecap="round" />
          </g>

          {/* Retro Cassette Tape Resting on Right Side of Counter */}
          <g transform="translate(640, -48)">
            <rect x="0" y="0" width="112" height="48" rx="6" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
            <rect x="10" y="7" width="92" height="16" rx="2" fill="#facc15" />
            <circle cx="34" cy="32" r="8" fill="#ffffff" stroke="#475569" strokeWidth="2" />
            <circle cx="78" cy="32" r="8" fill="#ffffff" stroke="#475569" strokeWidth="2" />
            <rect x="44" y="28" width="24" height="8" rx="2" fill="#0f172a" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: SEKETIKA TERLEMPAR KE SUASANA SORE MASA SEKOLAH (230..558)
// ----------------------------------------------------------------------------
const Scene2SuasanaSekolah: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Classic Indonesian Sky-Blue Angkot Driving Strictly FORWARD Left -> Right Past School Gate!
  const angkotX = interpolate(frame, [10, 310], [-360, 1260], { extrapolateRight: "clamp" });
  const wheelRot = (frame * 16) % 360;
  const flagWave = Math.sin(frame * 0.18) * 6;
  const bubbleFloat = Math.sin(frame * 0.1) * 7;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="schoolSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ea580c" />
            <stop offset="48%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
        </defs>

        {/* 1. Nostalgic Golden-Hour Afternoon Sky */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1355" fill="url(#schoolSunsetSky)" />
        <circle cx="845" cy="795" r="105" fill="#fef08a" opacity="0.48" />

        {/* 2. FLOATING GOLDEN MEMORY BUBBLES IN AFTERNOON SKY (Well-Spaced, Zero Overlap) */}
        <g transform={`translate(245, ${565 + bubbleFloat})`}>
          <rect x="-180" y="-28" width="360" height="56" rx="28" fill="rgba(15, 23, 42, 0.9)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="900" fill="#fef08a">
            👥 WAJAH TEMAN LAMA
          </text>
        </g>

        <g transform={`translate(760, ${585 - bubbleFloat})`}>
          <rect x="-220" y="-28" width="440" height="56" rx="28" fill="rgba(15, 23, 42, 0.9)" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="900" fill="#bae6fd">
            🎒 BAU SERAGAM &amp; HUJAN SORE
          </text>
        </g>

        <g transform={`translate(490, ${675 + bubbleFloat * 0.8})`}>
          <rect x="-205" y="-26" width="410" height="52" rx="26" fill="rgba(15, 23, 42, 0.9)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#dcfce7">
            ♪ PULANG SEKOLAH BERTAHUN LALU ♪
          </text>
        </g>

        {/* 3. AUTHENTIC INDONESIAN SCHOOL BUILDING FACADE (Y = 855..1355) */}
        <g id="indonesianSchoolBuilding">
          {/* Terracotta Tiled Hip Roof (Genteng Merah Sekolah) */}
          <polygon points="150,975 990,975 925,860 215,860" fill="#b45309" stroke="#7c2d12" strokeWidth="4" />
          {[888, 916, 944].map((ry, i) => (
            <line key={`rt-${i}`} x1={200 - i * 16} y1={ry} x2={940 + i * 16} y2={ry} stroke="#7c2d12" strokeWidth="2.5" opacity="0.55" />
          ))}
          {/* Cream School Building Walls */}
          <rect x="180" y="975" width="780" height="380" fill="#fef9c3" stroke="#92400e" strokeWidth="3.5" />
          {/* Classroom Green Wooden Louver Windows */}
          {[245, 420, 625, 790].map((wx, i) => (
            <g key={`sw-${i}`} transform={`translate(${wx}, 1035)`}>
              <rect x="0" y="0" width="110" height="140" rx="4" fill="#065f46" stroke="#78350f" strokeWidth="4" />
              <rect x="10" y="10" width="90" height="120" fill="#bae6fd" opacity="0.72" />
              <line x1="55" y1="10" x2="55" y2="130" stroke="#78350f" strokeWidth="3.5" />
              <line x1="10" y1="70" x2="100" y2="70" stroke="#78350f" strokeWidth="3.5" />
            </g>
          ))}
          {/* School Name Signboard Above Corridor */}
          <rect x="465" y="965" width="210" height="44" rx="8" fill="#1e3a8a" stroke="#facc15" strokeWidth="3" />
          <text x="570" y="993" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#ffffff">
            SMA KENANGAN
          </text>
          {/* Shady Schoolyard Tree on Far Left */}
          <g transform="translate(85, 920)">
            <rect x="-14" y="155" width="28" height="280" fill="#78350f" stroke="#451a03" strokeWidth="3" />
            <ellipse cx="0" cy="110" rx="85" ry="72" fill="#15803d" stroke="#14532d" strokeWidth="3.5" />
            <ellipse cx="-35" cy="145" rx="58" ry="48" fill="#16a34a" />
            <ellipse cx="45" cy="140" rx="60" ry="50" fill="#22c55e" />
          </g>
          {/* Flagpole with Waving Merah-Putih Flag on Right Courtyard */}
          <g transform="translate(940, 795)">
            <line x1="0" y1="0" x2="0" y2="560" stroke="#e2e8f0" strokeWidth="6" />
            <path
              d={`M 3 12 Q 44 ${4 + flagWave} 84 14 L 84 40 Q 44 ${30 + flagWave} 3 38 Z`}
              fill="#dc2626"
              stroke="#991b1b"
              strokeWidth="1.5"
            />
            <path
              d={`M 3 38 Q 44 ${30 + flagWave} 84 40 L 84 66 Q 44 ${56 + flagWave} 3 64 Z`}
              fill="#ffffff"
              stroke="#94a3b8"
              strokeWidth="1.5"
            />
          </g>
        </g>

        {/* 4. School Sidewalk Pavement (Y = 1355..1635) */}
        <rect x="0" y="1355" width={VIDEO_WIDTH} height="280" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />

        {/* 5. FOREGROUND ASPHALT STREET & BLACK-WHITE CURB (Y = 1635..1920) */}
        <rect x="0" y="1635" width={VIDEO_WIDTH} height="285" fill="#0f172a" />
        {Array.from({ length: 18 }).map((_, i) => (
          <rect key={`scb-${i}`} x={i * 60} y="1628" width="60" height="16" fill={i % 2 === 0 ? "#f8fafc" : "#1e293b"} stroke="#334155" strokeWidth="1.5" />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={`srd-${i}`} x={i * 175 + 25} y="1775" width="95" height="10" rx="4" fill="#facc15" opacity="0.65" />
        ))}

        {/* Forward-Moving Classic Sky-Blue Indonesian Angkot Gliding Left -> Right! */}
        <g id="passingSchoolAngkot" transform={`translate(${angkotX}, 1602)`}>
          <ellipse cx="140" cy="134" rx="135" ry="12" fill="rgba(0,0,0,0.45)" />
          {/* Classic Minibus Body Facing Right */}
          <path
            d="M 16 116 L 16 34 Q 16 18 36 18 L 218 18 Q 248 18 264 56 L 274 72 L 274 116 Z"
            fill="#0284c7"
            stroke="#0c4a6e"
            strokeWidth="3.5"
          />
          {/* White Roof & Yellow Route Stripe */}
          <rect x="18" y="68" width="254" height="14" fill="#facc15" />
          {/* Passenger & Driver Windshield Windows */}
          <rect x="34" y="30" width="70" height="32" rx="4" fill="#bae6fd" stroke="#0c4a6e" strokeWidth="2.5" />
          <rect x="116" y="30" width="70" height="32" rx="4" fill="#bae6fd" stroke="#0c4a6e" strokeWidth="2.5" />
          <polygon points="198,30 238,30 256,62 198,62" fill="#e0f2fe" stroke="#0c4a6e" strokeWidth="2.5" />
          {/* Headlight on Right Front */}
          <rect x="266" y="84" width="10" height="16" rx="3" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
          {/* Clockwise Rotating Front & Rear Wheels */}
          <g transform={`translate(66, 118) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="24" fill="#020617" stroke="#cbd5e1" strokeWidth="4.5" />
            <line x1="-14" y1="0" x2="14" y2="0" stroke="#94a3b8" strokeWidth="3.5" />
          </g>
          <g transform={`translate(222, 118) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="24" fill="#020617" stroke="#cbd5e1" strokeWidth="4.5" />
            <line x1="-14" y1="0" x2="14" y2="0" stroke="#94a3b8" strokeWidth="3.5" />
          </g>
        </g>

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="KENANGAN SEKOLAH HIDUP KEMBALI"
          line1="Dalam Sekejap, Wajah Teman & Bau Seragam Terasa Nyata Lagi"
          line2="Suasana Sore Bertahun Lalu Berputar Jelas di Kepala Kita"
          line3="Kilas Balik Instan • Mengapa Musik Sebegitu Kuatnya Memicu Memori?"
          popScale={cardPop}
        />
      </svg>

      {/* Character Standing Firmly on Concrete School Sidewalk Clear Above Passing Angkot */}
      <div style={{ position: "absolute", left: 385, top: 1110, zIndex: 25 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: NEUROSAINS MEAMs — MEDIAL PREFRONTAL CORTEX & AMIGDALA (558..1012)
// ----------------------------------------------------------------------------
const Scene3NeurosainsMEAMs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.16);
  const travel = (frame * 0.025) % 1;
  // Moving neural spark between mPFC (340, 685) -> Amigdala (540, 815) -> Hipokampus (725, 705)
  const sparkX1 = interpolate(travel, [0, 1], [340, 540]);
  const sparkY1 = interpolate(travel, [0, 1], [685, 815]);
  const sparkX2 = interpolate(travel, [0, 1], [540, 725]);
  const sparkY2 = interpolate(travel, [0, 1], [815, 705]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="meamsBgGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        {/* 1. Cozy Twilight Neuroscience Room Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#meamsBgGrad)" />
        <rect x="0" y="1215" width={VIDEO_WIDTH} height="345" fill="#451a03" opacity="0.45" />
        <line x1="0" y1="1215" x2={VIDEO_WIDTH} y2="1215" stroke="#92400e" strokeWidth="5" />

        {/* 2. ORGANIC HUMAN BRAIN WITH 3 GLOWING MUSICAL-MEMORY CIRCUITS (Y = 485..955) */}
        <g id="meamsBrainCircuit">
          {/* Organic Brain Silhouette */}
          <path
            d="M 210 745 C 185 630 275 518 415 515 C 480 480 615 478 690 518 C 815 524 895 628 865 755 C 865 848 785 935 675 922 C 615 955 510 950 460 908 C 345 928 205 855 210 745 Z"
            fill="rgba(15, 23, 42, 0.92)"
            stroke="#38bdf8"
            strokeWidth="5"
          />

          {/* Glowing Neural Pathways Linking mPFC <-> Amigdala <-> Hipokampus */}
          <path d="M 340 685 Q 435 765 540 815" fill="none" stroke="#facc15" strokeWidth="5" strokeDasharray="10 6" opacity="0.88" />
          <path d="M 540 815 Q 640 775 725 705" fill="none" stroke="#f87171" strokeWidth="5" strokeDasharray="10 6" opacity="0.88" />
          <path d="M 340 685 Q 535 615 725 705" fill="none" stroke="#4ade80" strokeWidth="4" strokeDasharray="8 6" opacity="0.7" />

          {/* Traveling Glowing Musical Impulse Sparks */}
          <circle cx={sparkX1} cy={sparkY1} r="10" fill="#fef08a" stroke="#d97706" strokeWidth="2.5" />
          <circle cx={sparkX2} cy={sparkY2} r="10" fill="#fca5a5" stroke="#dc2626" strokeWidth="2.5" />

          {/* NODE 1: MEDIAL PREFRONTAL CORTEX (mPFC) — IDENTITAS DIRI */}
          <g transform="translate(340, 685)">
            <circle cx="0" cy="0" r="72" fill="#facc15" opacity={0.22 * pulse} />
            <circle cx="0" cy="0" r="54" fill="#854d0e" stroke="#facc15" strokeWidth="4" />
            <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef08a">
              mPFC
            </text>
            <text x="0" y="17" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#fde68a">
              Identitas Diri
            </text>
          </g>

          {/* NODE 2: AMIGDALA — PUSAT EMOSI */}
          <g transform="translate(540, 815)">
            <circle cx="0" cy="0" r="70" fill="#ef4444" opacity={0.24 * pulse} />
            <circle cx="0" cy="0" r="54" fill="#7f1d1d" stroke="#f87171" strokeWidth="4" />
            <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#fecaca">
              AMIGDALA
            </text>
            <text x="0" y="17" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#fca5a5">
              Pusat Emosi
            </text>
          </g>

          {/* NODE 3: HIPOKAMPUS — ARSIP KENANGAN */}
          <g transform="translate(725, 705)">
            <circle cx="0" cy="0" r="70" fill="#4ade80" opacity={0.22 * pulse} />
            <circle cx="0" cy="0" r="54" fill="#065f46" stroke="#4ade80" strokeWidth="4" />
            <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12.5" fontWeight="900" fill="#dcfce7">
              HIPOKAMPUS
            </text>
            <text x="0" y="17" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#86efac">
              Arsip Memori
            </text>
          </g>

          {/* Top Musical Note Trigger Entering Brain */}
          <text x="540" y="575" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="34" fontWeight="900" fill="#facc15">
            ♪ ♫ MEAMs ♫ ♪
          </text>
        </g>

        {/* Generously Padded Attribution Pill Below Brain (@ Y = 1005) */}
        <g transform="translate(540, 1005)">
          <rect x="-430" y="-28" width="860" height="56" rx="28" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            🧠 MEAMs • MUSIK HUBUNGKAN mPFC (IDENTITAS DIRI) &amp; AMIGDALA (EMOSI)
          </text>
        </g>

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="MUSIC-EVOKED MEMORIES (MEAMs)"
          line1="Musik Diproses oleh Medial Prefrontal Cortex (Identitas Diri)"
          line2="Terhubung Langsung ke Amigdala sebagai Pusat Emosi Manusia"
          line3="Neurosains Musik • Memori Emosional Aktif Seketika Tanpa Usaha"
          popScale={cardPop}
        />
      </svg>

      {/* Character Studying Musical Brain Circuit Behind Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="idle" hideProps />
      </div>

      {/* FOREGROUND STUDY DESK WITH RETRO CASSETTE & HEADPHONES */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f">
          {/* Vintage Cassette Tape on Left */}
          <g transform="translate(95, -46)">
            <rect x="0" y="0" width="104" height="46" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
            <rect x="10" y="7" width="84" height="14" rx="2" fill="#facc15" />
            <circle cx="32" cy="31" r="7" fill="#ffffff" />
            <circle cx="72" cy="31" r="7" fill="#ffffff" />
          </g>
          {/* Retro Over-Ear Headphones on Right */}
          <g transform="translate(610, -56)">
            <path d="M 14 48 Q 14 4 50 4 Q 86 4 86 48" fill="none" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
            <rect x="4" y="34" width="18" height="26" rx="8" fill="#facc15" stroke="#78350f" strokeWidth="2.5" />
            <rect x="78" y="34" width="18" height="26" rx="8" fill="#facc15" stroke="#78350f" strokeWidth="2.5" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: REMINISCENCE BUMP — PUNCAK MEMORI USIA 15–25 TAHUN (1012..1466)
// ----------------------------------------------------------------------------
const Scene4ReminiscenceBump: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Animated Growth of the Golden Reminiscence Bump Hill!
  const bumpGrow = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 14, stiffness: 85 } });
  const peakY = interpolate(bumpGrow, [0, 1], [955, 640]);
  const noteDrift = Math.sin(frame * 0.14) * 10;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="bumpBgGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>

          <linearGradient id="goldenBumpFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#facc15" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* 1. Deep Atmospheric Twilight Psychology Study Room */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#bumpBgGrad)" />
        <circle cx="435" cy="740" r="290" fill="#f59e0b" opacity="0.12" />
        <rect x="0" y="1215" width={VIDEO_WIDTH} height="345" fill="#451a03" opacity="0.45" />
        <line x1="0" y1="1215" x2={VIDEO_WIDTH} y2="1215" stroke="#92400e" strokeWidth="5" />

        {/* 2. DIRECT ORGANIC LIFESPAN "REMINISCENCE BUMP" CURVE FLOATING IN SPACE */}
        <g id="reminiscenceBumpCurve">
          {/* Baseline Timeline Axis (Y = 985) */}
          <line x1="110" y1="985" x2="970" y2="985" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />

          {/* Glowing Golden Area Under Reminiscence Bump Curve */}
          <path
            d={`M 120 985 C 215 980 285 ${peakY} 435 ${peakY} C 565 ${peakY} 615 885 735 895 C 835 902 900 885 955 865 L 955 985 Z`}
            fill="url(#goldenBumpFill)"
          />
          {/* Bold Glowing Golden Curve Stroke */}
          <path
            d={`M 120 985 C 215 980 285 ${peakY} 435 ${peakY} C 565 ${peakY} 615 885 735 895 C 835 902 900 885 955 865`}
            fill="none"
            stroke="#facc15"
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* Glowing Vertical Peak Indicator Dashed Line at Age 15–25 */}
          <line x1="435" y1={peakY} x2="435" y2="985" stroke="#fef08a" strokeWidth="3.5" strokeDasharray="8 6" opacity="0.8" />
          <circle cx="435" cy={peakY} r="14" fill="#fef08a" stroke="#b45309" strokeWidth="4" />

          {/* Floating Musical Notes Rising Directly Above the 15–25 Peak */}
          <text x={365 + noteDrift} y={peakY - 22} fontFamily="Plus Jakarta Sans" fontSize="34" fontWeight="900" fill="#fde047">
            ♪
          </text>
          <text x={495 - noteDrift} y={peakY - 16} fontFamily="Plus Jakarta Sans" fontSize="32" fontWeight="900" fill="#4ade80">
            ♫
          </text>

          {/* Peak Highlight Badge Floating Cleanly Above the Golden Summit (@ Y = 545) */}
          <g transform="translate(465, 545)">
            <rect x="-265" y="-44" width="530" height="88" rx="18" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3.5" />
            <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#facc15">
              ⭐ REMINISCENCE BUMP (USIA 15–25 TH)
            </text>
            <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#dcfce7">
              Masa Remaja &amp; Awal Dewasa • Jati Diri Terbentuk Paling Kuat!
            </text>
          </g>

          {/* Contrast Callout on Lower Right Ordinary Memory Curve (@ Y = 810) */}
          <g transform="translate(800, 815)">
            <rect x="-155" y="-32" width="310" height="64" rx="14" fill="rgba(15, 23, 42, 0.9)" stroke="#38bdf8" strokeWidth="2.5" />
            <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#38bdf8">
              MEMORI DEWASA BIASA
            </text>
            <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12.5" fontWeight="800" fill="#cbd5e1">
              Lebih Mudah Memudar Seiring Waktu
            </text>
          </g>

          {/* Clean Age Labels Along Baseline (Y = 1022) */}
          <text x="155" y="1025" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#94a3b8">
            Usia 5 Th
          </text>
          <text x="435" y="1028" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#facc15">
            15–25 Th (Puncak!)
          </text>
          <text x="725" y="1025" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#94a3b8">
            Usia 40 Th
          </text>
          <text x="920" y="1025" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#94a3b8">
            60+ Th
          </text>
        </g>

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="FENOMENA REMINISCENCE BUMP"
          line1="Otak Mengunci Memori Terkuat di Usia Remaja hingga Awal Dewasa"
          line2="Saat Jati Diri Terbentuk, Lagu Sekolah Menempel Jauh Lebih Dalam"
          line3="Memori Jangka Panjang • Bertahan Jauh Lebih Lama dari Ingatan Biasa"
          popScale={cardPop}
        />
      </svg>

      {/* Character Reflecting Warmly Behind Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      {/* FOREGROUND STUDY DESK WITH PHOTO ALBUM & VINYL SLEEVE */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f">
          {/* Open School Memory Photo Album on Left */}
          <g transform="translate(85, -36)">
            <rect x="0" y="0" width="118" height="36" rx="4" fill="#fef3c7" stroke="#92400e" strokeWidth="3" />
            <rect x="12" y="7" width="38" height="22" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="1.5" />
            <rect x="64" y="7" width="40" height="22" fill="#f97316" stroke="#7c2d12" strokeWidth="1.5" />
          </g>
          {/* Classic Vinyl Disc Peeking Out of Sleeve on Right */}
          <g transform="translate(615, -52)">
            <circle cx="62" cy="26" r="24" fill="#0f172a" stroke="#475569" strokeWidth="2.5" />
            <circle cx="62" cy="26" r="8" fill="#facc15" />
            <rect x="0" y="0" width="52" height="52" rx="4" fill="#b45309" stroke="#451a03" strokeWidth="3" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: MESIN WAKTU EMOSIONAL DI SORE YANG HANGAT (1466..1799)
// ----------------------------------------------------------------------------
const Scene5MesinWaktuEmosional: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const leafSway = Math.sin(frame * 0.07) * 5;
  const glowPulse = 0.65 + 0.35 * Math.sin(frame * 0.14);
  const reelSpin = (frame * 8) % 360;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="warmSunsetHomeWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>

          <linearGradient id="nostalgiaSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c2410c" />
            <stop offset="52%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <clipPath id="nostalgiaWindowClip">
            <rect x="8" y="8" width="299" height="414" rx="4" />
          </clipPath>
        </defs>

        {/* 1. Full-Canvas Golden Late-Afternoon Home Study Room */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#warmSunsetHomeWall)" />
        {/* Warm Golden Sunset Beams Slanting Diagonally From Right Window */}
        <polygon points="685,495 1000,495 540,1560 110,1560" fill="#fde047" opacity="0.24" />
        {/* Cozy Wooden Wall Wainscoting */}
        <rect x="0" y="1175" width={VIDEO_WIDTH} height="385" fill="#b45309" opacity="0.18" />
        <line x1="0" y1="1175" x2={VIDEO_WIDTH} y2="1175" stroke="#b45309" strokeWidth="5" opacity="0.48" />

        {/* Cozy Wooden Wall Shelf on Left with Cassette Stack & Potted Plant */}
        <g transform="translate(85, 1020)">
          <rect x="0" y="70" width="380" height="16" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
          <rect x="28" y="16" width="26" height="54" rx="3" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
          <rect x="58" y="22" width="24" height="48" rx="3" fill="#0284c7" stroke="#0c4a6e" strokeWidth="2" />
          <rect x="86" y="12" width="28" height="58" rx="3" fill="#d97706" stroke="#78350f" strokeWidth="2" />
          <polygon points="282,36 334,36 326,70 290,70" fill="#c2410c" stroke="#7c2d12" strokeWidth="2.5" />
          <ellipse cx="308" cy="24" rx="28" ry="18" fill="#15803d" />
          <ellipse cx="308" cy="18" rx="18" ry="13" fill="#22c55e" />
        </g>

        {/* Open Golden Sunset Window on Right (Strictly Clipped Inside Wooden Frame!) */}
        <g transform="translate(680, 490)">
          <rect x="-10" y="-10" width="335" height="450" rx="8" fill="#92400e" stroke="#451a03" strokeWidth="5" />
          <rect x="8" y="8" width="299" height="414" rx="4" fill="url(#nostalgiaSunsetSky)" />
          <g clipPath="url(#nostalgiaWindowClip)">
            <circle cx="220" cy="145" r="46" fill="#fef08a" opacity="0.9" />
            <g transform={`translate(95, 405) rotate(${leafSway})`}>
              <ellipse cx="0" cy="-65" rx="75" ry="92" fill="#15803d" opacity="0.9" />
              <ellipse cx="95" cy="-35" rx="68" ry="80" fill="#16a34a" opacity="0.9" />
            </g>
          </g>
          <line x1="158" y1="8" x2="158" y2="422" stroke="#92400e" strokeWidth="6" />
          <line x1="8" y1="215" x2="307" y2="215" stroke="#92400e" strokeWidth="6" />
        </g>

        {/* 2. RADIANT NOSTALGIA EMBLEM FLOATING IN GOLDEN AFTERNOON AIR (Left-Center) */}
        <g transform="translate(345, 710)">
          <circle cx="0" cy="0" r="110" fill="#fde047" opacity={0.36 * glowPulse} />
          <circle cx="0" cy="0" r="78" fill="#0f172a" stroke="#facc15" strokeWidth="5" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="28" fontWeight="900" fill="#facc15">
            🎵
          </text>
          <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#fef08a">
            MESIN WAKTU
          </text>
          <text x="0" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#4ade80">
            EMOSIONAL
          </text>
        </g>

        <g transform="translate(345, 895)">
          <rect x="-275" y="-27" width="550" height="54" rx="27" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#fef08a">
            ✨ LAGU LAMA MENJAGA HANGATNYA MASA LALU TETAP HIDUP
          </text>
        </g>

        {/* 3. Dark Wood Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#291305" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#451a03" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="MESIN WAKTU EMOSIONAL TERJUJUR"
          line1="Lagu Lama Bukan Sekadar Susunan Nada & Melodi Biasa"
          line2="Ia Menjaga Potongan Hangat Masa Lalu Tetap Hidup Selamanya"
          line3="Keajaiban Nostalgia • Setiap Nada Menyimpan Cerita Hidup Kita"
          popScale={cardPop}
        />
      </svg>

      {/* Smiling Character Behind Warm Afternoon Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      {/* FOREGROUND AFTERNOON DESK WITH WARM TEA MUG, OPEN DIARY & SPINNING CASSETTE PLAYER */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={110} width={860} tableY={1435}>
          {/* Steaming Warm Tea Mug on Left */}
          <g transform="translate(95, -42)">
            <path d="M 8 8 L 46 8 L 40 36 L 14 36 Z" fill="#ffffff" stroke="#475569" strokeWidth="3" />
            <path d="M 46 13 Q 60 20 46 28" fill="none" stroke="#475569" strokeWidth="3.5" />
            <path d="M 22 -4 Q 16 -16 24 -26" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.75" strokeLinecap="round" />
          </g>
          {/* Open Memory Journal in Center */}
          <g transform="translate(310, -24)">
            <polygon points="0,24 115,8 115,28 0,28" fill="#fef9c3" stroke="#92400e" strokeWidth="3" />
            <polygon points="115,8 230,24 230,28 115,28" fill="#ffffff" stroke="#92400e" strokeWidth="3" />
          </g>
          {/* Retro Cassette Player with Spinning Spools on Right */}
          <g transform="translate(625, -58)">
            <rect x="0" y="0" width="124" height="58" rx="8" fill="#1e293b" stroke="#facc15" strokeWidth="3" />
            <rect x="14" y="12" width="96" height="32" rx="4" fill="#334155" />
            <g transform={`translate(42, 28) rotate(${reelSpin})`}>
              <circle cx="0" cy="0" r="10" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
              <line x1="-7" y1="0" x2="7" y2="0" stroke="#0f172a" strokeWidth="2.5" />
            </g>
            <g transform={`translate(82, 28) rotate(${reelSpin})`}>
              <circle cx="0" cy="0" r="10" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
              <line x1="-7" y1="0" x2="7" y2="0" stroke="#0f172a" strokeWidth="2.5" />
            </g>
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (Dedaun Style / Negeri Dongeng)
// ----------------------------------------------------------------------------
export const LaguLamaNostalgiaExplainer: React.FC = () => {
  return (
    <DedaunSceneShell
      narrationFile="audio/lagu_lama_nostalgia_narasi.mp3"
      subtitleWords={subtitlesData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="NEUROSAINS & NOSTALGIA"
      badgeTitle="KENAPA LAGU LAMA BIKIN NOSTALGIA?"
      bgmVolume={0.14}
      sfxLayer={
        <>
          {/* Scene 1: Retro radio click & warm song cue */}
          <SceneSfxCue from={35} sfx="stamp" volume={0.36} />

          {/* Scene 2: Classic Indonesian angkot passing school gate */}
          <VehicleSfxCue from={SCENE_2_START + 25} kind="car_pass" durationInFrames={105} volume={0.4} />
          <SceneSfxCue from={SCENE_2_START + 135} sfx="stamp" volume={0.38} />

          {/* Scene 3: MEAMs brain neural connection chime */}
          <SceneSfxCue from={SCENE_3_START + 35} sfx="stamp" volume={0.38} />

          {/* Scene 4: Reminiscence Bump curve highlight */}
          <SceneSfxCue from={SCENE_4_START + 30} sfx="stamp" volume={0.4} />

          {/* Scene 5: Warm afternoon nostalgia closure */}
          <SceneSfxCue from={SCENE_5_START + 25} sfx="stamp" volume={0.36} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped cleanly in <Sequence> for exact local frame sync */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1WarungSore />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2SuasanaSekolah />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3NeurosainsMEAMs />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4ReminiscenceBump />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5MesinWaktuEmosional />
      </Sequence>
    </DedaunSceneShell>
  );
};
