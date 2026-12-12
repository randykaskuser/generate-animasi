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
import subtitlesData from "../content/satu-komentar-negatif/subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.totalFrames; // 2109 frames (70.30s)

// Exact narration pause midpoints locked from content/satu-komentar-negatif/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 337; // 0..337: 10 Pujian Tulus vs 1 Komentar Meremehkan
const SCENE_2_START = 337;
const SCENE_2_DUR = 378; // 337..715: Malam Tiba — 10 Pujian Lenyap, 1 Kritik Terus Berputar
const SCENE_3_START = 715;
const SCENE_3_DUR = 485; // 715..1200: Neurosains dACC — Luka Sosial Memicu Area Sakit Fisik
const SCENE_4_START = 1200;
const SCENE_4_DUR = 473; // 1200..1673: Alarm Purba Amigdala & Timbangan 1 Kritik > 10 Pujian
const SCENE_5_START = 1673;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 1673..2109: Tarik Napas & Beri Ruang pada 10 Kebaikan

// ----------------------------------------------------------------------------
// SCENE 1: 10 PUJIAN TULUS VS 1 KOMENTAR MEREMEHKAN (0..337)
// ----------------------------------------------------------------------------
const Scene1SepuluhPujianSatuKritik: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const criticPop = spring({ frame: Math.max(0, frame - 58), fps, config: { damping: 12, stiffness: 130 } });

  const shakeX = frame > 68 ? Math.sin(frame * 0.45) * 2.8 : 0;
  const steamFloat = Math.sin(frame * 0.14) * 5;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="studioWarmWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fed7aa" />
          </linearGradient>
        </defs>

        {/* 1. Full-Canvas Warm Afternoon Home Workspace */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#studioWarmWall)" />
        {/* Cozy Wooden Lower Wall Wainscoting */}
        <rect x="0" y="1165" width={VIDEO_WIDTH} height="395" fill="#92400e" opacity="0.24" />
        <line x1="0" y1="1165" x2={VIDEO_WIDTH} y2="1165" stroke="#b45309" strokeWidth="6" opacity="0.5" />

        {/* LEFT WALL: WARM PRAISE BOARD WITH 10 SINCERE APPRECIATIONS (X = 85..495, Y = 580..915) */}
        <g transform="translate(85, 580)">
          <rect x="0" y="0" width="410" height="330" rx="16" fill="#064e3b" stroke="#4ade80" strokeWidth="6" />
          <text x="205" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17.5" fontWeight="900" fill="#fef08a">
            👍 10 APRESIASI TULUS HARI INI
          </text>
          <line x1="28" y1="58" x2="382" y2="58" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
          {[
            ["✓ Keren banget!", "✓ Rapi sekali!"],
            ["✓ Sangat membantu", "✓ Luar biasa!"],
            ["✓ Terima kasih ya!", "✓ Kerja hebat!"],
            ["✓ Inspiratif!", "✓ Salut sama kamu"],
            ["✓ Mantap hasilnya!", "✓ Bangga deh!"],
          ].map((pair, ri) => (
            <g key={`pr-${ri}`} fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#dcfce7">
              <text x="34" y={92 + ri * 46}>{pair[0]}</text>
              <text x="215" y={92 + ri * 46}>{pair[1]}</text>
            </g>
          ))}
        </g>

        {/* RIGHT WALL: WOODEN SHELF WITH POTTED PLANT */}
        <g transform="translate(615, 795)">
          <rect x="-15" y="140" width="380" height="18" rx="5" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="28" y="158" width="14" height="32" fill="#451a03" />
          <rect x="305" y="158" width="14" height="32" fill="#451a03" />
          {/* Framed Motivation Note & Potted Monstera */}
          <rect x="30" y="54" width="96" height="86" rx="6" fill="#fef9c3" stroke="#78350f" strokeWidth="4" />
          <text x="78" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#15803d">
            10/10 ⭐
          </text>
          <g transform="translate(215, 36)">
            <polygon points="12,48 76,48 68,104 20,104" fill="#c2410c" stroke="#7c2d12" strokeWidth="3" />
            <ellipse cx="44" cy="28" rx="38" ry="28" fill="#15803d" />
            <ellipse cx="24" cy="38" rx="24" ry="18" fill="#22c55e" />
          </g>
        </g>

        {/* 2. PIERCING RED SINGLE CRITICISM CARD (Pops Cleanly After Cover Title Docks @ frame 58+) */}
        <g transform={`translate(${760 + shakeX}, 645) scale(${criticPop})`} opacity={criticPop}>
          <rect x="-220" y="-54" width="440" height="108" rx="18" fill="rgba(127, 29, 29, 0.96)" stroke="#ef4444" strokeWidth="4" />
          <text x="0" y="-14" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#facc15">
            💬 1 KOMENTAR MEREMEHKAN:
          </text>
          <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#fecaca">
            "Biasa aja ah, kurang bagus hasilnya..."
          </text>
        </g>

        {/* 3. Dark Wood Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#291305" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#451a03" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="10 PUJIAN KALAH OLEH 1 KRITIK"
          line1="Sepuluh Apresiasi Tulus Diterima Sepanjang Hari dengan Bangga"
          line2="Namun Satu Komentar Meremehkan Langsung Meruntuhkan Suasana Hati"
          line3="Realita Emosi • Mengapa Satu Kalimat Tajam Terasa Jauh Lebih Berat?"
          popScale={cardPop}
        />
      </svg>

      {/* Character Feeling Hurt Behind Wooden Study Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>

      {/* FOREGROUND WORKSPACE DESK WITH COFFEE MUG & LAPTOP (tableY = 1435) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={100} width={880} tableY={1435}>
          {/* Steaming Coffee Mug on Left */}
          <g transform="translate(125, -52)">
            <path d="M 8 10 L 52 10 L 46 52 L 14 52 Z" fill="#ffffff" stroke="#475569" strokeWidth="3" />
            <path d="M 52 16 Q 66 24 51 36" fill="none" stroke="#475569" strokeWidth="3.5" />
            <path d={`M 26 ${2 + steamFloat} Q 20 ${-10 + steamFloat} 28 ${-20 + steamFloat}`} fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.8" strokeLinecap="round" />
          </g>
          {/* Open Work Laptop on Right */}
          <g transform="translate(590, -76)">
            <rect x="12" y="0" width="136" height="68" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="3" />
            <rect x="20" y="8" width="120" height="52" rx="3" fill="#ef4444" opacity="0.72" />
            <polygon points="0,68 160,68 172,78 -12,78" fill="#64748b" stroke="#1e293b" strokeWidth="2.5" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: MALAM TIBA — 10 PUJIAN LENYAP, 1 KRITIK BERPUTAR TERUS (337..715)
// ----------------------------------------------------------------------------
const Scene2MalamTerganggu: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const echoPulse = 0.65 + 0.35 * Math.sin(frame * 0.18);
  const floatY = Math.sin(frame * 0.12) * 8;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="midnightBedroomWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="58%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>

          <linearGradient id="midnightSkyWindow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#020617" />
            <stop offset="65%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>

          <clipPath id="midnightWindowClip">
            <rect x="8" y="8" width="274" height="334" rx="4" />
          </clipPath>
        </defs>

        {/* 1. Quiet Midnight Bedroom Wall */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#midnightBedroomWall)" />
        <rect x="0" y="1195" width={VIDEO_WIDTH} height="365" fill="#451a03" opacity="0.4" />
        <line x1="0" y1="1195" x2={VIDEO_WIDTH} y2="1195" stroke="#92400e" strokeWidth="5" />

        {/* Left Clipped Window Showing Quiet Starry Midnight Sky */}
        <g transform="translate(95, 560)">
          <rect x="-10" y="-10" width="310" height="370" rx="8" fill="#78350f" stroke="#291305" strokeWidth="5" />
          <rect x="8" y="8" width="274" height="334" rx="4" fill="url(#midnightSkyWindow)" />
          <g clipPath="url(#midnightWindowClip)">
            {/* Crescent Moon & Twinkling Night Stars */}
            <circle cx="95" cy="95" r="32" fill="#fef08a" />
            <circle cx="110" cy="86" r="28" fill="#090d16" />
            {[175, 215, 245, 65, 195].map((sx, i) => (
              <circle key={`ms-${i}`} cx={sx} cy={55 + i * 48} r="3.5" fill="#fef08a" opacity={0.45 + 0.5 * ((i + 1) % 2)} />
            ))}
          </g>
          <line x1="145" y1="8" x2="145" y2="342" stroke="#78350f" strokeWidth="6" />
          <line x1="8" y1="175" x2="282" y2="175" stroke="#78350f" strokeWidth="6" />
          {/* Midnight Time Pill Below Window */}
          <rect x="-15" y="378" width="320" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="145" y="407" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#bae6fd">
            ⏰ 01:30 WIB • BELUM BISA TIDUR
          </text>
        </g>

        {/* 2. ECHOING RED NEGATIVE COMMENT LOOPING IN MIDNIGHT AIR (Right @ X = 740, Y = 720) */}
        <g transform={`translate(745, ${715 + floatY})`}>
          {/* Pulsing Red Stress Rings */}
          <circle cx="0" cy="0" r="185" fill="#ef4444" opacity={0.14 * echoPulse} />
          <circle cx="0" cy="0" r="135" fill="#ef4444" opacity={0.18 * echoPulse} />

          {/* Stacked Repeating Echo Bubbles */}
          <rect x="-210" y="-115" width="420" height="72" rx="18" fill="rgba(127, 29, 29, 0.95)" stroke="#ef4444" strokeWidth="3.5" />
          <text x="0" y="-73" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef08a">
            🔁 "Biasa aja ah, kurang bagus..."
          </text>

          <rect x="-195" y="-22" width="390" height="68" rx="18" fill="rgba(127, 29, 29, 0.85)" stroke="#f87171" strokeWidth="3" />
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#fecaca">
            "Apa hasil kerjaku memang seburuk itu?"
          </text>

          {/* Faded Tiny Praise Counter Showing 10 Praises Forgotten */}
          <rect x="-185" y="74" width="370" height="50" rx="25" fill="rgba(15, 23, 42, 0.88)" stroke="#475569" strokeWidth="2.5" />
          <text x="0" y="105" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#94a3b8">
            10 Pujian Hangat Tadi Seolah Lenyap...
          </text>
        </g>

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="TERNGIANG SEPANJANG MALAM"
          line1="Saat Malam Tiba, Kesepuluh Pujian Hangat Seolah Lenyap Begitu Saja"
          line2="Justru Satu Kalimat Negatif Terus Berputar & Mengganggu Tidur Kita"
          line3="Ruminasi Emosional • Mengapa Otak Sulit Melupakan Satu Kritik?"
          popScale={cardPop}
        />
      </svg>

      {/* Character Looking Worried Behind Midnight Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="idle" hideProps />
      </div>

      {/* FOREGROUND BEDROOM DESK WITH DIGITAL CLOCK (01:30) & PHONE */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f">
          {/* Glowing Red Digital Alarm Clock (01:30) on Left */}
          <g transform="translate(95, -46)">
            <rect x="0" y="0" width="106" height="46" rx="8" fill="#0f172a" stroke="#ef4444" strokeWidth="3" />
            <text x="53" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#f87171">
              01:30
            </text>
          </g>
          {/* Dim Smartphone Lying on Right */}
          <g transform="translate(615, -24)">
            <rect x="0" y="8" width="96" height="16" rx="6" fill="#1e293b" stroke="#64748b" strokeWidth="2.5" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: NEUROSAINS dACC — LUKA SOSIAL MEMICU AREA SAKIT FISIK (715..1200)
// ----------------------------------------------------------------------------
const Scene3NeurosainsDACC: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.18);
  const travel = (frame * 0.025) % 1;
  // Converging pain pulses traveling into central dACC (540, 710)
  const leftX = interpolate(travel, [0, 1], [320, 540]);
  const leftY = interpolate(travel, [0, 1], [785, 710]);
  const rightX = interpolate(travel, [0, 1], [760, 540]);
  const rightY = interpolate(travel, [0, 1], [785, 710]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="daccBgGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        {/* 1. Cozy Twilight Neuroscience Study Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#daccBgGrad)" />
        <rect x="0" y="1215" width={VIDEO_WIDTH} height="345" fill="#451a03" opacity="0.45" />
        <line x1="0" y1="1215" x2={VIDEO_WIDTH} y2="1215" stroke="#92400e" strokeWidth="5" />

        {/* 2. ORGANIC HUMAN BRAIN HIGHLIGHTING CENTRAL dACC PAIN CORTEX (Y = 485..955) */}
        <g id="daccPainBrain">
          {/* Organic Brain Silhouette */}
          <path
            d="M 205 745 C 180 628 272 516 415 512 C 482 478 618 476 692 516 C 818 522 898 626 868 755 C 868 848 788 935 675 922 C 615 955 510 950 460 908 C 345 928 200 855 205 745 Z"
            fill="rgba(15, 23, 42, 0.92)"
            stroke="#38bdf8"
            strokeWidth="5"
          />

          <text x="540" y="568" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#facc15">
            ⚡ AREA OTAK PEMROSES RASA SAKIT YANG SAMA!
          </text>

          {/* Converging Neural Pathways Into Central dACC */}
          <line x1="320" y1="785" x2="540" y2="710" stroke="#facc15" strokeWidth="5" strokeDasharray="10 6" opacity="0.88" />
          <line x1="760" y1="785" x2="540" y2="710" stroke="#ef4444" strokeWidth="5" strokeDasharray="10 6" opacity="0.88" />

          {/* Animated Traveling Pain Impulses */}
          <circle cx={leftX} cy={leftY} r="10" fill="#fef08a" stroke="#b45309" strokeWidth="2.5" />
          <circle cx={rightX} cy={rightY} r="10" fill="#fca5a5" stroke="#dc2626" strokeWidth="2.5" />

          {/* CENTRAL GLOWING dACC CORTEX NODE */}
          <g transform="translate(540, 710)">
            <circle cx="0" cy="0" r="82" fill="#ef4444" opacity={0.26 * pulse} />
            <circle cx="0" cy="0" r="60" fill="#7f1d1d" stroke="#f87171" strokeWidth="4.5" />
            <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fef08a">
              dACC
            </text>
            <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#fecaca">
              Pusat Rasa Sakit
            </text>
          </g>

          {/* LEFT INPUT PILL: PHYSICAL PAIN */}
          <g transform="translate(325, 815)">
            <rect x="-105" y="-32" width="210" height="64" rx="14" fill="#854d0e" stroke="#facc15" strokeWidth="3" />
            <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#fef08a">
              🩹 SAKIT FISIK
            </text>
            <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12.5" fontWeight="800" fill="#fde68a">
              Terjatuh / Tergores
            </text>
          </g>

          {/* RIGHT INPUT PILL: SOCIAL CRITICISM */}
          <g transform="translate(755, 815)">
            <rect x="-105" y="-32" width="210" height="64" rx="14" fill="#7f1d1d" stroke="#ef4444" strokeWidth="3" />
            <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#fecaca">
              💬 KRITIK TAJAM
            </text>
            <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12.5" fontWeight="800" fill="#fca5a5">
              Penolakan Sosial
            </text>
          </g>
        </g>

        {/* Generously Padded Attribution Pill Below Brain (@ Y = 1005) */}
        <g transform="translate(540, 1005)">
          <rect x="-430" y="-28" width="860" height="56" rx="28" fill="rgba(15, 23, 42, 0.94)" stroke="#f87171" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#fecaca">
            🧠 DORSAL ANTERIOR CINGULATE CORTEX (dACC) • LUKA SOSIAL TERASA MENUSUK FISIK
          </text>
        </g>

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="LUKA SOSIAL = RASA SAKIT FISIK"
          line1="Kritik & Penolakan Mengaktifkan Dorsal Anterior Cingulate Cortex"
          line2="Bagian Otak yang Sama Persis yang Memproses Rasa Sakit Fisik"
          line3="Neurosains Emosi • Itulah Sebabnya Komentar Tajam Terasa Menusuk"
          popScale={cardPop}
        />
      </svg>

      {/* Character Studying dACC Brain Diagram Behind Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="idle" hideProps />
      </div>

      {/* FOREGROUND STUDY DESK WITH WARM TEA & OPEN NEUROSCIENCE JOURNAL */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f">
          <g transform="translate(105, -42)">
            <path d="M 8 8 L 46 8 L 40 36 L 14 36 Z" fill="#ffffff" stroke="#475569" strokeWidth="3" />
            <path d="M 46 13 Q 60 20 46 28" fill="none" stroke="#475569" strokeWidth="3.5" />
          </g>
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
// SCENE 4: ALARM PURBA AMIGDALA & TIMBANGAN 1 KRITIK > 10 PUJIAN (1200..1673)
// ----------------------------------------------------------------------------
const Scene4AlarmAmigdala: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Emotional balance scale tips sharply downward toward the Single Negative Comment!
  const tiltDeg = interpolate(frame, [20, 140], [0, 14], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="amygdalaScaleBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>
        </defs>

        {/* 1. Deep Atmospheric Psychology Study Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#amygdalaScaleBg)" />
        <circle cx="540" cy="820" r="335" fill="#6366f1" opacity="0.14" />
        <rect x="0" y="1210" width={VIDEO_WIDTH} height="350" fill="#451a03" opacity="0.46" />
        <line x1="0" y1="1210" x2={VIDEO_WIDTH} y2="1210" stroke="#92400e" strokeWidth="5" />

        {/* 2. LIVE EMOTIONAL BALANCE SCALE OF THE AMYGDALA (Zero Beam Overlap!) */}
        <g id="amygdalaWeightScale" transform="translate(540, 815)">
          {/* Sturdy Central Brass Fulcrum Pillar */}
          <polygon points="-45,215 45,215 14,-30 -14,-30" fill="#d97706" stroke="#78350f" strokeWidth="4" />
          <rect x="-115" y="210" width="230" height="24" rx="6" fill="#b45309" stroke="#451a03" strokeWidth="3.5" />

          {/* Tilting Golden Scale Beam */}
          <g transform={`rotate(${tiltDeg})`}>
            <rect x="-345" y="-12" width="690" height="24" rx="10" fill="#facc15" stroke="#78350f" strokeWidth="4" />
            <circle cx="0" cy="0" r="22" fill="#fef08a" stroke="#78350f" strokeWidth="4" />

            {/* LEFT PAN (FLOATING LIGHT & HIGH): 10 SINCERE PRAISES */}
            <g transform={`translate(-310, 12) rotate(${-tiltDeg})`}>
              <line x1="0" y1="0" x2="-65" y2="105" stroke="#cbd5e1" strokeWidth="3.5" />
              <line x1="0" y1="0" x2="65" y2="105" stroke="#cbd5e1" strokeWidth="3.5" />
              <path d="M -95 105 L 95 105 Q 0 140 -95 105 Z" fill="#4ade80" stroke="#14532d" strokeWidth="3.5" />
              {/* Green Praise Card Cleanly Cleared Above Beam */}
              <line x1="0" y1="-16" x2="0" y2="-54" stroke="#4ade80" strokeWidth="3" strokeDasharray="5 4" />
              <rect x="-165" y="-172" width="306" height="118" rx="16" fill="rgba(6, 95, 70, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
              <text x="-12" y="-135" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef08a">
                👍 10 PUJIAN TULUS
              </text>
              <text x="-12" y="-105" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#dcfce7">
                Sinyal Otak: Aman &amp; Nyaman
              </text>
              <text x="-12" y="-73" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
                Cepat Berlalu di Memori ✨
              </text>
            </g>

            {/* RIGHT PAN (WEIGHED DOWN HEAVILY): 1 NEGATIVE COMMENT TRIGGERING AMYGDALA ALARM! */}
            <g transform={`translate(310, 12) rotate(${-tiltDeg})`}>
              <line x1="0" y1="0" x2="-65" y2="105" stroke="#cbd5e1" strokeWidth="3.5" />
              <line x1="0" y1="0" x2="65" y2="105" stroke="#cbd5e1" strokeWidth="3.5" />
              <path d="M -95 105 L 95 105 Q 0 140 -95 105 Z" fill="#ef4444" stroke="#7f1d1d" strokeWidth="3.5" />
              {/* Heavy Amygdala Alarm Card Raised Cleanly Above Tilted Beam */}
              <line x1="0" y1="-16" x2="0" y2="-76" stroke="#ef4444" strokeWidth="3" strokeDasharray="5 4" />
              <rect x="-132" y="-194" width="318" height="118" rx="16" fill="rgba(127, 29, 29, 0.95)" stroke="#ef4444" strokeWidth="4" />
              <text x="27" y="-157" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
                ⚠️ 1 KOMENTAR NEGATIF
              </text>
              <text x="27" y="-127" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#fecaca">
                Alarm Amigdala: Ancaman Penolakan!
              </text>
              <text x="27" y="-95" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#fca5a5">
                Terkunci Sangat Dalam! 🚨
              </text>
            </g>
          </g>
        </g>

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="ALARM PURBA AMIGDALA DI OTAK"
          line1="Amigdala Mengunci Kritik Lebih Dalam Demi Kewaspadaan Bertahan Hidup"
          line2="Penolakan Kelompok Dianggap Ancaman Bahaya oleh Otak Purba Manusia"
          line3="Psikologi Evolusi • Satu Ancaman Terasa Lebih Berat dari Sepuluh Pujian"
          popScale={cardPop}
        />
      </svg>

      {/* Character Observing the Amygdala Scale Behind Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>

      {/* FOREGROUND STUDY DESK WITH GREEN PRAISE CARD VS RED WARNING CARD */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f">
          <g transform="translate(95, -48)">
            <rect x="0" y="0" width="108" height="48" rx="8" fill="#065f46" stroke="#4ade80" strokeWidth="3" />
            <text x="54" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#dcfce7">
              10 PUJIAN
            </text>
          </g>
          <g transform="translate(595, -48)">
            <rect x="0" y="0" width="108" height="48" rx="8" fill="#7f1d1d" stroke="#ef4444" strokeWidth="3" />
            <text x="54" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#fecaca">
              1 KRITIK
            </text>
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: TARIK NAPAS & BERI RUANG PADA 10 APRESIASI TULUS (1673..2109)
// ----------------------------------------------------------------------------
const Scene5HatiTenang: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Cheerful Morning Commuter Sedan Gliding Strictly FORWARD Left -> Right Past Sunlit Park!
  const carX = interpolate(frame, [10, 350], [-320, 1260], { extrapolateRight: "clamp" });
  const wheelRot = (frame * 16) % 360;
  const bubbleFloat = Math.sin(frame * 0.1) * 7;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="calmMorningSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="52%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        {/* 1. Fresh Bright Morning Park & Peaceful Neighborhood Avenue */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1355" fill="url(#calmMorningSky)" />
        <circle cx="875" cy="645" r="88" fill="#fef08a" opacity="0.68" />

        {/* 2. FLOATING WARM SELF-COMPASSION REMINDER BADGES IN MORNING SKY */}
        <g transform={`translate(265, ${565 + bubbleFloat})`}>
          <rect x="-195" y="-28" width="390" height="56" rx="28" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#bae6fd">
            🌿 ITU HANYA ALARM PURBA OTAK
          </text>
        </g>

        <g transform={`translate(765, ${585 - bubbleFloat})`}>
          <rect x="-195" y="-28" width="390" height="56" rx="28" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
            💛 HARGAI 10 APRESIASI TULUSMU
          </text>
        </g>

        <g transform={`translate(540, ${675 + bubbleFloat * 0.8})`}>
          <rect x="-265" y="-26" width="530" height="52" rx="26" fill="rgba(6, 95, 70, 0.94)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#ffffff">
            ✨ TARIK NAPAS • AMBIL SARINYA, LEPASKAN LUKANYA!
          </text>
        </g>

        {/* 3. LUSH MORNING PARK HILLS, TREES & COZY COFFEE CORNER (Y = 850..1355) */}
        <g id="peacefulMorningPark">
          <path d="M 0 1355 L 0 1120 Q 280 1040 540 1110 T 1080 1090 L 1080 1355 Z" fill="#16a34a" stroke="#14532d" strokeWidth="3.5" />
          {/* Warm Morning Cafe on Right */}
          <g transform="translate(650, 965)">
            <rect x="0" y="55" width="315" height="275" fill="#fef3c7" stroke="#78350f" strokeWidth="4" />
            {Array.from({ length: 6 }).map((_, i) => (
              <rect key={`ma-${i}`} x={i * 52.5} y="48" width="52.5" height="44" fill={i % 2 === 0 ? "#0284c7" : "#ffffff"} stroke="#0c4a6e" strokeWidth="2" />
            ))}
            <rect x="36" y="128" width="115" height="115" rx="6" fill="#bae6fd" stroke="#78350f" strokeWidth="3.5" />
            <rect x="186" y="145" width="88" height="185" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="3.5" />
          </g>
          {/* Shady Park Trees on Left */}
          {[120, 325].map((tx, i) => (
            <g key={`mt-${i}`} transform={`translate(${tx}, ${915 + i * 35})`}>
              <rect x="-14" y="135" width="28" height="255" fill="#78350f" stroke="#451a03" strokeWidth="3" />
              <ellipse cx="0" cy="95" rx="86" ry="70" fill="#15803d" stroke="#14532d" strokeWidth="3.5" />
              <ellipse cx="-35" cy="128" rx="56" ry="44" fill="#22c55e" />
              <ellipse cx="42" cy="126" rx="58" ry="46" fill="#16a34a" />
            </g>
          ))}
        </g>

        {/* 4. Clean Park Sidewalk Pavement (Y = 1355..1635) */}
        <rect x="0" y="1355" width={VIDEO_WIDTH} height="280" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />

        {/* 5. FOREGROUND ASPHALT STREET & BLACK-WHITE CURB (Y = 1635..1920) */}
        <rect x="0" y="1635" width={VIDEO_WIDTH} height="285" fill="#0f172a" />
        {Array.from({ length: 18 }).map((_, i) => (
          <rect key={`cmcb-${i}`} x={i * 60} y="1628" width="60" height="16" fill={i % 2 === 0 ? "#f8fafc" : "#1e293b"} stroke="#334155" strokeWidth="1.5" />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={`cmrd-${i}`} x={i * 175 + 25} y="1775" width="95" height="10" rx="4" fill="#facc15" opacity="0.65" />
        ))}

        {/* Forward-Moving Sky-Blue Morning Sedan Car Gliding Left -> Right! */}
        <g id="morningSedanCar" transform={`translate(${carX}, 1615)`}>
          <ellipse cx="128" cy="108" rx="122" ry="11" fill="rgba(0,0,0,0.45)" />
          {/* Sleek Sedan Body Facing Right */}
          <path
            d="M 14 92 L 24 54 L 58 22 L 154 22 L 198 54 L 244 62 L 244 92 Z"
            fill="#0284c7"
            stroke="#0c4a6e"
            strokeWidth="3.5"
          />
          {/* Cabin Windows */}
          <polygon points="66,30 108,30 108,54 44,54" fill="#bae6fd" stroke="#0c4a6e" strokeWidth="2.5" />
          <polygon points="118,30 150,30 184,54 118,54" fill="#e0f2fe" stroke="#0c4a6e" strokeWidth="2.5" />
          {/* Front Headlight on Right */}
          <rect x="234" y="68" width="12" height="14" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
          {/* Clockwise Rotating Wheels */}
          <g transform={`translate(62, 94) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="23" fill="#020617" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke="#94a3b8" strokeWidth="3" />
          </g>
          <g transform={`translate(194, 94) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="23" fill="#020617" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke="#94a3b8" strokeWidth="3" />
          </g>
        </g>

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="BERI RUANG PADA 10 KEBAIKAN"
          line1="Sadari Bahwa Rasa Perih Itu Hanyalah Alarm Purba Otak yang Peka"
          line2="Jangan Biarkan Satu Komentar Menghapus Sepuluh Apresiasi Tulus"
          line3="Ketenangan Batin • Terima Masukan Baik & Rayakan Pencapaianmu"
          popScale={cardPop}
        />
      </svg>

      {/* Peaceful Smiling Character Standing Firmly on Concrete Park Sidewalk */}
      <div style={{ position: "absolute", left: 385, top: 1110, zIndex: 25 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (Dedaun Style / Negeri Dongeng)
// ----------------------------------------------------------------------------
export const SatuKomentarNegatifExplainer: React.FC = () => {
  return (
    <DedaunSceneShell
      narrationFile="audio/satu_komentar_negatif_narasi.mp3"
      subtitleWords={subtitlesData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="NEUROSAINS & EMOSI"
      badgeTitle="KENAPA 1 KRITIK KALAHKAN 10 PUJIAN?"
      bgmVolume={0.14}
      sfxLayer={
        <>
          {/* Scene 1: Harsh comment notification cue */}
          <SceneSfxCue from={62} sfx="stamp" volume={0.38} />

          {/* Scene 2: Midnight rumination echo cue */}
          <SceneSfxCue from={SCENE_2_START + 30} sfx="stamp" volume={0.36} />

          {/* Scene 3: dACC physical-social pain cortex reveal */}
          <SceneSfxCue from={SCENE_3_START + 35} sfx="stamp" volume={0.4} />

          {/* Scene 4: Amygdala emotional weight scale tip */}
          <SceneSfxCue from={SCENE_4_START + 35} sfx="stamp" volume={0.4} />

          {/* Scene 5: Calm morning sedan passing park */}
          <VehicleSfxCue from={SCENE_5_START + 25} kind="car_pass" durationInFrames={105} volume={0.4} />
          <SceneSfxCue from={SCENE_5_START + 195} sfx="stamp" volume={0.36} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped cleanly in <Sequence> for exact local frame sync */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1SepuluhPujianSatuKritik />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2MalamTerganggu />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3NeurosainsDACC />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4AlarmAmigdala />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5HatiTenang />
      </Sequence>
    </DedaunSceneShell>
  );
};
