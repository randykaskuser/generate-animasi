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
import subtitlesData from "../content/suami-diam-pulang-kerja/subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.totalFrames; // 2026 frames (67.53s)

// Exact narration pause midpoints locked from content/suami-diam-pulang-kerja/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 351; // 0..351: Suami Pulang Kerja Naik Motor ke Rumah, Istri Menunggu Cerita
const SCENE_2_START = 351;
const SCENE_2_DUR = 388; // 351..739: Salah Paham — Diam Bukan Marah/Dingin, Tapi Pemulihan
const SCENE_3_START = 739;
const SCENE_3_DUR = 561; // 739..1300: Compartmentalization & Stress Recovery Mode (Turunkan Kortisol)
const SCENE_4_START = 1300;
const SCENE_4_DUR = 402; // 1300..1702: Pria (Keheningan) vs Wanita (Berbagi Cerita / Oksitosin)
const SCENE_5_START = 1702;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 1702..2026: Jeda 15 Menit -> Hadir Hangat 100%

// ----------------------------------------------------------------------------
// SCENE 1: SUAMI PULANG KERJA NAIK MOTOR KE RUMAH DI SORE HARI (0..351)
// ----------------------------------------------------------------------------
const Scene1PulangKerja: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Husband riding motorcycle FORWARD Left -> Right toward home gate!
  const motoX = interpolate(frame, [10, 320], [-280, 740], { extrapolateRight: "clamp" });
  const wheelRot = (frame * 16) % 360;
  const bubbleFloat = Math.sin(frame * 0.1) * 6;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="duskHomeSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ea580c" />
            <stop offset="52%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
        </defs>

        {/* 1. Full-Canvas Warm Afternoon Indonesian Neighborhood */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1355" fill="url(#duskHomeSky)" />
        <circle cx="215" cy="765" r="95" fill="#fef08a" opacity="0.45" />

        {/* 2. COZY INDONESIAN HOME WITH TERRACOTTA ROOF & WARM WINDOWS (Right Side) */}
        <g id="indonesianFamilyHome" transform="translate(520, 885)">
          <polygon points="0,105 510,105 450,0 60,0" fill="#b45309" stroke="#7c2d12" strokeWidth="4" />
          <rect x="30" y="105" width="450" height="365" fill="#fef9c3" stroke="#92400e" strokeWidth="4" />
          <rect x="75" y="165" width="135" height="125" rx="6" fill="#fef08a" stroke="#78350f" strokeWidth="3.5" />
          <rect x="265" y="195" width="110" height="275" rx="4" fill="#78350f" stroke="#451a03" strokeWidth="4" />
          {/* Warm Porch Lamp */}
          <circle cx="235" cy="185" r="16" fill="#fef08a" stroke="#d97706" strokeWidth="3" />
        </g>

        {/* Thought Bubbles Contrasting Wife's Excitement vs Husband's Quietness */}
        <g transform={`translate(285, ${575 + bubbleFloat})`}>
          <rect x="-200" y="-30" width="400" height="60" rx="30" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
            💬 Istri: "Hari ini aku mau cerita banyak!"
          </text>
        </g>

        <g transform={`translate(765, ${675 - bubbleFloat})`}>
          <rect x="-195" y="-30" width="390" height="60" rx="30" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#bae6fd">
            😶 Suami: "...Diam &amp; menatap kosong..."
          </text>
        </g>

        {/* 3. Home Sidewalk Pavement (Y = 1355..1635) */}
        <rect x="0" y="1355" width={VIDEO_WIDTH} height="280" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />

        {/* 4. FOREGROUND ASPHALT STREET & BLACK-WHITE CURB (Y = 1635..1920) */}
        <rect x="0" y="1635" width={VIDEO_WIDTH} height="285" fill="#0f172a" />
        {Array.from({ length: 18 }).map((_, i) => (
          <rect key={`hcb-${i}`} x={i * 60} y="1628" width="60" height="16" fill={i % 2 === 0 ? "#f8fafc" : "#1e293b"} stroke="#334155" strokeWidth="1.5" />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={`hrd-${i}`} x={i * 175 + 25} y="1775" width="95" height="10" rx="4" fill="#facc15" opacity="0.65" />
        ))}

        {/* Forward-Moving Husband Motorcycle Gliding Left -> Right */}
        <g id="husbandCommuteMoto" transform={`translate(${motoX}, 1625)`}>
          <ellipse cx="95" cy="94" rx="85" ry="9" fill="rgba(0,0,0,0.45)" />
          <path d="M 76 16 Q 98 14 114 48 L 80 54 Z" fill="#334155" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="104" y1="28" x2="136" y2="38" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
          <circle cx="90" cy="4" r="15" fill="#f8fafc" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="96" y="-2" width="11" height="8" rx="3" fill="#0f172a" />
          <path d="M 28 72 L 62 72 L 96 48 L 138 48 L 160 72" fill="none" stroke="#334155" strokeWidth="7" />
          <polygon points="78,48 124,48 112,78 68,78" fill="#0284c7" stroke="#0c4a6e" strokeWidth="2.5" />
          <circle cx="152" cy="48" r="8" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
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
          title="DIAM SAAT BARU PULANG KERJA"
          line1="Istri Menunggu Seharian untuk Bercerita Panjang Lebar di Rumah"
          line2="Suami Justru Lebih Banyak Diam & Menatap Kosong Sejenak"
          line3="Realita Rumah Tangga • Mengapa Suami Butuh Jeda Hening?"
          popScale={cardPop}
        />
      </svg>

      {/* Character Standing on Home Sidewalk */}
      <div style={{ position: "absolute", left: 385, top: 1110, zIndex: 25 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="idle" hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: SALAH PAHAM — DIAM BUKAN MARAH, TAPI PEMULIHAN (351..739)
// ----------------------------------------------------------------------------
const Scene2BukanMarah: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="livingRoomEvening" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="58%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>

        {/* 1. Quiet Evening Living Room Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#livingRoomEvening)" />
        <rect x="0" y="1195" width={VIDEO_WIDTH} height="365" fill="#451a03" opacity="0.4" />
        <line x1="0" y1="1195" x2={VIDEO_WIDTH} y2="1195" stroke="#92400e" strokeWidth="5" />

        {/* 2. LEFT CARD: MISINTERPRETATION (COLD / ANGRY) */}
        <g transform="translate(285, 720)">
          <rect x="-195" y="-120" width="390" height="240" rx="20" fill="rgba(127, 29, 29, 0.92)" stroke="#ef4444" strokeWidth="4" />
          <text x="0" y="-72" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16.5" fontWeight="900" fill="#facc15">
            ❌ SERING DISALAHARTIKAN
          </text>
          <text x="0" y="-26" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="28" fontWeight="900" fill="#fecaca">
            "Marah / Dingin?"
          </text>
          <text x="0" y="25" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#fecaca">
            Padahal bukan tidak peduli
          </text>
          <text x="0" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#fecaca">
            atau kesal pada pasangan!
          </text>
        </g>

        {/* 3. RIGHT CARD: REALITY (RECOVERY PROCESS) */}
        <g transform="translate(795, 720)">
          <rect x="-195" y="-120" width="390" height="240" rx="20" fill="rgba(6, 95, 70, 0.94)" stroke="#4ade80" strokeWidth="4" />
          <text x="0" y="-72" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16.5" fontWeight="900" fill="#4ade80">
            ✓ FAKTA DI KEPALANYA
          </text>
          <text x="0" y="-26" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="26" fontWeight="900" fill="#fef08a">
            "Reset &amp; Pulih"
          </text>
          <text x="0" y="25" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#dcfce7">
            Otak sedang menurunkan beban
          </text>
          <text x="0" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#dcfce7">
            stres kerja seharian penuh!
          </text>
        </g>

        {/* 4. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="BUKAN MARAH ATAU DINGIN"
          line1="Sikap Diam Suami Sering Disalahartikan sebagai Tidak Peduli"
          line2="Padahal di Dalam Kepalanya Sedang Terjadi Proses Pemulihan"
          line3="Empati Pasangan • Memahami Apa yang Terjadi di Balik Keheningan"
          popScale={cardPop}
        />
      </svg>

      {/* Character Behind Living Room Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="idle" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f" />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: COMPARTMENTALIZATION & STRESS RECOVERY MODE (739..1300)
// ----------------------------------------------------------------------------
const Scene3Compartmentalization: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Cortisol stress level dropping smoothly during silent recovery mode!
  const cortisolDrop = interpolate(frame, [20, 260], [0.92, 0.24], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="compartBgGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        {/* 1. Deep Twilight Neuroscience Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#compartBgGrad)" />
        <rect x="0" y="1215" width={VIDEO_WIDTH} height="345" fill="#451a03" opacity="0.45" />
        <line x1="0" y1="1215" x2={VIDEO_WIDTH} y2="1215" stroke="#92400e" strokeWidth="5" />

        {/* 2. ORGANIC BRAIN WITH COMPARTMENTALIZED BOXES ("PEKERJA" -> "SUAMI") */}
        <g id="compartmentalizedBrain">
          <path
            d="M 205 745 C 180 628 272 516 415 512 C 482 478 618 476 692 516 C 818 522 898 626 868 755 C 868 848 788 935 675 922 C 615 955 510 950 460 908 C 345 928 200 855 205 745 Z"
            fill="rgba(15, 23, 42, 0.92)"
            stroke="#38bdf8"
            strokeWidth="5"
          />

          <text x="540" y="568" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#facc15">
            🧠 COMPARTMENTALIZATION
          </text>

          {/* LEFT BOX: KOTAK PEKERJAAN (CLOSING) */}
          <g transform="translate(365, 705)">
            <rect x="-112" y="-58" width="224" height="116" rx="16" fill="#334155" stroke="#94a3b8" strokeWidth="3.5" />
            <text x="0" y="-12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="900" fill="#e2e8f0">
              💼 KOTAK PEKERJA
            </text>
            <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#facc15">
              Ditutup &amp; Diredam...
            </text>
          </g>

          {/* RIGHT BOX: KOTAK SUAMI / AYAH (OPENING) */}
          <g transform="translate(715, 705)">
            <rect x="-112" y="-58" width="224" height="116" rx="16" fill="#065f46" stroke="#4ade80" strokeWidth="3.5" />
            <text x="0" y="-12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="900" fill="#fef08a">
              🏠 KOTAK SUAMI
            </text>
            <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#4ade80">
              Siap Hadir Hangat ✓
            </text>
          </g>

          {/* CORTISOL DROP METER AT BOTTOM OF BRAIN */}
          <g transform="translate(540, 845)">
            <rect x="-215" y="-22" width="430" height="44" rx="12" fill="#1e293b" stroke="#64748b" strokeWidth="3" />
            <rect x="-207" y="-14" width={414 * cortisolDrop} height="28" rx="8" fill={cortisolDrop > 0.5 ? "#ef4444" : "#4ade80"} />
            <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#ffffff">
              HORMON STRES KORTISOL: {cortisolDrop > 0.5 ? "MENURUN..." : "TENANG & PULIH ✓"}
            </text>
          </g>
        </g>

        {/* Attribution Pill Below Brain (@ Y = 1005) */}
        <g transform="translate(540, 1005)">
          <rect x="-425" y="-28" width="850" height="56" rx="28" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            STRESS RECOVERY MODE • KEHENINGAN MENURUNKAN KORTISOL SEBELUM BERPINDAH PERAN
          </text>
        </g>

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="COMPARTMENTALIZATION DI OTAK"
          line1="Otak Pria Memproses Masalah Secara Terpisah per Kotak Peran"
          line2="Keheningan Menurunkan Hormon Stres Kortisol Sebelum Pindah Peran"
          line3="Neurosains Perilaku • Mengosongkan Pikiran dari Beban Pekerjaan"
          popScale={cardPop}
        />
      </svg>

      {/* Character Behind Study Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="idle" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f" />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: PERBEDAAN CARA PULIH — KEHENINGAN VS OKSITOSIN (1300..1702)
// ----------------------------------------------------------------------------
const Scene4PerbedaanPulih: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="genderRecoveryBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>
        </defs>

        {/* 1. Deep Atmospheric Psychology Study Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#genderRecoveryBg)" />
        <rect x="0" y="1215" width={VIDEO_WIDTH} height="345" fill="#451a03" opacity="0.45" />
        <line x1="0" y1="1215" x2={VIDEO_WIDTH} y2="1215" stroke="#92400e" strokeWidth="5" />

        {/* 2. SIDE-BY-SIDE RECOVERY MODE COMPARISON */}
        {/* LEFT: PRIA -> KEHENINGAN SEJENAK */}
        <g transform="translate(285, 725)">
          <rect x="-195" y="-125" width="390" height="250" rx="20" fill="rgba(12, 74, 110, 0.94)" stroke="#38bdf8" strokeWidth="4" />
          <text x="0" y="-75" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#38bdf8">
            👨 OTAK PRIA PULIH LEWAT:
          </text>
          <text x="0" y="-26" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="28" fontWeight="900" fill="#fef08a">
            🤫 KEHENINGAN
          </text>
          <text x="0" y="25" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#bae6fd">
            Menarik diri sejenak untuk
          </text>
          <text x="0" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#bae6fd">
            menurunkan hormon kortisol!
          </text>
        </g>

        {/* RIGHT: WANITA -> BERBAGI CERITA (OKSITOSIN) */}
        <g transform="translate(795, 725)">
          <rect x="-195" y="-125" width="390" height="250" rx="20" fill="rgba(6, 95, 70, 0.94)" stroke="#4ade80" strokeWidth="4" />
          <text x="0" y="-75" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
            👩 OTAK WANITA PULIH LEWAT:
          </text>
          <text x="0" y="-26" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="26" fontWeight="900" fill="#fef08a">
            💬 BERBAGI CERITA
          </text>
          <text x="0" y="25" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#dcfce7">
            Melepas hormon oksitosin agar
          </text>
          <text x="0" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#dcfce7">
            merasa tenang &amp; terhubung!
          </text>
        </g>

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="BERBEDA CARA MEMULIHKAN STRES"
          line1="Otak Wanita Pulih Lewat Berbagi Cerita yang Memicu Oksitosin"
          line2="Otak Pria Pulih Lewat Keheningan Sejenak untuk Menurunkan Kortisol"
          line3="Saling Memahami • Berbeda Cara Pulih, Bukan Berbeda Rasa Sayang"
          popScale={cardPop}
        />
      </svg>

      {/* Character Behind Study Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f" />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: JEDA HENING 15 MENIT -> HADIR 100% HANGAT DI KELUARGA (1702..2026)
// ----------------------------------------------------------------------------
const Scene5HadirHangat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const leafSway = Math.sin(frame * 0.07) * 5;
  const glowPulse = 0.65 + 0.35 * Math.sin(frame * 0.14);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="warmFamilyRoom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="55%" stopColor="#fefae0" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>

          <linearGradient id="warmFamilyWindow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="70%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <clipPath id="familyWindowClip">
            <rect x="8" y="8" width="299" height="414" rx="4" />
          </clipPath>
        </defs>

        {/* 1. Full-Canvas Warm Evening Family Dining Room */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#warmFamilyRoom)" />
        <polygon points="685,495 1000,495 540,1560 110,1560" fill="#fef08a" opacity="0.24" />
        <rect x="0" y="1175" width={VIDEO_WIDTH} height="385" fill="#d97706" opacity="0.16" />
        <line x1="0" y1="1175" x2={VIDEO_WIDTH} y2="1175" stroke="#b45309" strokeWidth="5" opacity="0.46" />

        {/* Cozy Wall Shelf on Left */}
        <g transform="translate(85, 1020)">
          <rect x="0" y="70" width="380" height="16" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
          <rect x="28" y="14" width="26" height="56" rx="3" fill="#0284c7" stroke="#0c4a6e" strokeWidth="2" />
          <rect x="58" y="20" width="24" height="50" rx="3" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
          <polygon points="282,36 334,36 326,70 290,70" fill="#c2410c" stroke="#7c2d12" strokeWidth="2.5" />
          <ellipse cx="308" cy="24" rx="28" ry="18" fill="#15803d" />
        </g>

        {/* Clipped Window on Right */}
        <g transform="translate(680, 490)">
          <rect x="-10" y="-10" width="335" height="450" rx="8" fill="#92400e" stroke="#451a03" strokeWidth="5" />
          <rect x="8" y="8" width="299" height="414" rx="4" fill="url(#warmFamilyWindow)" />
          <g clipPath="url(#familyWindowClip)">
            <circle cx="235" cy="82" r="40" fill="#fef08a" />
            <g transform={`translate(95, 405) rotate(${leafSway})`}>
              <ellipse cx="0" cy="-65" rx="75" ry="92" fill="#16a34a" opacity="0.88" />
              <ellipse cx="95" cy="-35" rx="68" ry="80" fill="#22c55e" opacity="0.88" />
            </g>
          </g>
          <line x1="158" y1="8" x2="158" y2="422" stroke="#92400e" strokeWidth="6" />
          <line x1="8" y1="215" x2="307" y2="215" stroke="#92400e" strokeWidth="6" />
        </g>

        {/* 2. RADIANT 15-MINUTE BRIDGE EMBLEM */}
        <g transform="translate(345, 705)">
          <circle cx="0" cy="0" r="110" fill="#fde047" opacity={0.36 * glowPulse} />
          <circle cx="0" cy="0" r="78" fill="#0f172a" stroke="#4ade80" strokeWidth="5" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#4ade80">
            15 MENIT
          </text>
          <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#fef08a">
            JEDA HENING
          </text>
          <text x="0" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12.5" fontWeight="800" fill="#bae6fd">
            HADIR 100% ✓
          </text>
        </g>

        <g transform="translate(345, 895)">
          <rect x="-275" y="-27" width="550" height="54" rx="27" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#4ade80">
            💛 JEDA 15 MENIT = JEMBATAN HADIR HANGAT UNTUK KELUARGA
          </text>
        </g>

        {/* 3. Dark Wood Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#291305" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#451a03" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="JEDA 15 MENIT UNTUK KELUARGA"
          line1="Memberi Jeda Hening 15 Menit Saat Baru Pulang Bukanlah Menjauh"
          line2="Melainkan Jembatan Agar Suami Siap Hadir 100% dengan Hati Hangat"
          line3="Harmoni Rumah Tangga • Saling Mengerti Cara Otak Memulihkan Diri"
          popScale={cardPop}
        />
      </svg>

      {/* Smiling Character Behind Warm Family Dining Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      {/* FOREGROUND DINING TABLE WITH TWO WARM TEA MUGS */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={110} width={860} tableY={1435}>
          <g transform="translate(135, -42)">
            <path d="M 8 8 L 46 8 L 40 36 L 14 36 Z" fill="#ffffff" stroke="#475569" strokeWidth="3" />
            <path d="M 46 13 Q 60 20 46 28" fill="none" stroke="#475569" strokeWidth="3.5" />
          </g>
          <g transform="translate(650, -42)">
            <path d="M 8 8 L 46 8 L 40 36 L 14 36 Z" fill="#fef3c7" stroke="#92400e" strokeWidth="3" />
            <path d="M 46 13 Q 60 20 46 28" fill="none" stroke="#92400e" strokeWidth="3.5" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (Dedaun Style / Negeri Dongeng)
// ----------------------------------------------------------------------------
export const SuamiDiamPulangKerjaExplainer: React.FC = () => {
  return (
    <DedaunSceneShell
      narrationFile="audio/suami_diam_pulang_kerja_narasi.mp3"
      subtitleWords={subtitlesData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="PSIKOLOGI HUBUNGAN"
      badgeTitle="KENAPA SUAMI DIAM SAAT PULANG KERJA?"
      bgmVolume={0.14}
      sfxLayer={
        <>
          {/* Scene 1: Husband commuting home on motorcycle */}
          <VehicleSfxCue from={20} kind="motorcycle" durationInFrames={105} volume={0.4} />
          <SceneSfxCue from={145} sfx="stamp" volume={0.36} />

          {/* Scene 2: Misunderstanding vs recovery reveal */}
          <SceneSfxCue from={SCENE_2_START + 30} sfx="stamp" volume={0.38} />

          {/* Scene 3: Compartmentalization & cortisol drop */}
          <SceneSfxCue from={SCENE_3_START + 35} sfx="stamp" volume={0.4} />

          {/* Scene 4: Male vs Female stress recovery */}
          <SceneSfxCue from={SCENE_4_START + 30} sfx="stamp" volume={0.38} />

          {/* Scene 5: Warm 15-minute bridge closure */}
          <SceneSfxCue from={SCENE_5_START + 25} sfx="stamp" volume={0.36} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped cleanly in <Sequence> for exact local frame sync */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1PulangKerja />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2BukanMarah />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3Compartmentalization />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4PerbedaanPulih />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5HadirHangat />
      </Sequence>
    </DedaunSceneShell>
  );
};
