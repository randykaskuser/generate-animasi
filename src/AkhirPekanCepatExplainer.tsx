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
import subtitlesData from "../content/akhir-pekan-cepat/subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.totalFrames; // 1985 frames (66.17s)

// Exact narration pause midpoints locked from content/akhir-pekan-cepat/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 307; // 0..307: Senin Pagi Merayap vs Sabtu-Minggu Habis Sekejap
const SCENE_2_START = 307;
const SCENE_2_DUR = 389; // 307..696: Akhir Pekan Pasif — Rebahan & Scroll Ponsel Tanpa Jejak
const SCENE_3_START = 696;
const SCENE_3_DUR = 431; // 696..1127: Holiday Paradox & Memory Density (Penanda Memori Episodik)
const SCENE_4_START = 1127;
const SCENE_4_DUR = 433; // 1127..1560: Efek Retrospektif Senin — Arsip Tipis vs Arsip Padat
const SCENE_5_START = 1560;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 1560..1985: Ciptakan Pengalaman Baru Kecil di Akhir Pekan

// ----------------------------------------------------------------------------
// SCENE 1: SENIN PAGI MERAYAP VS SABTU-MINGGU HABIS SEKEJAP (0..307)
// ----------------------------------------------------------------------------
const Scene1SeninVsAkhirPekan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const mondayBadgePop = spring({ frame: Math.max(0, frame - 58), fps, config: { damping: 13, stiffness: 120 } });

  // Fast-spinning wall clock hands emphasizing how fast Saturday & Sunday fly by!
  const minuteAngle = (frame * 14) % 360;
  const hourAngle = (frame * 1.4) % 360;
  const steamFloat = Math.sin(frame * 0.14) * 5;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="mondayWallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="55%" stopColor="#fef9c3" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        </defs>

        {/* 1. Full-Canvas Monday Morning Home-Office / Study Interior */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#mondayWallGrad)" />
        {/* Warm Wooden Lower Wall Wainscoting */}
        <rect x="0" y="1165" width={VIDEO_WIDTH} height="395" fill="#92400e" opacity="0.22" />
        <line x1="0" y1="1165" x2={VIDEO_WIDTH} y2="1165" stroke="#b45309" strokeWidth="6" opacity="0.48" />

        {/* Wall Calendar Showing SEN–JUM vs SAB–MIN on Left Wall (X = 95..465, Y = 585..895) */}
        <g transform="translate(95, 585)">
          <rect x="0" y="0" width="370" height="305" rx="14" fill="#ffffff" stroke="#334155" strokeWidth="5" />
          {/* Red Calendar Header Bar */}
          <rect x="0" y="0" width="370" height="62" rx="12" fill="#dc2626" stroke="#991b1b" strokeWidth="4" />
          <circle cx="38" cy="22" r="7" fill="#fef08a" />
          <circle cx="332" cy="22" r="7" fill="#fef08a" />
          <text x="185" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#ffffff" letterSpacing="1.5">
            KALENDER PEKANAN
          </text>
          {/* Row 1: 5 Hari Kerja (Senin–Jumat) */}
          <rect x="22" y="84" width="326" height="86" rx="10" fill="#f1f5f9" stroke="#64748b" strokeWidth="3" />
          <text x="185" y="116" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#1e293b">
            SEN • SEL • RAB • KAM • JUM
          </text>
          <text x="185" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#d97706">
            🐢 Terasa Berjalan Sangat Lambat...
          </text>
          {/* Row 2: 2 Hari Libur (Sabtu–Minggu) */}
          <rect x="22" y="188" width="326" height="92" rx="10" fill="#fef2f2" stroke="#ef4444" strokeWidth="3" />
          <text x="185" y="220" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#b91c1c">
            SABTU &amp; MINGGU
          </text>
          <text x="185" y="254" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#dc2626">
            ⚡ Habis Hanya Dalam Sekejap!
          </text>
        </g>

        {/* Fast-Spinning Analog Wall Clock on Right (X = 815, Y = 825) */}
        <g transform="translate(815, 825)">
          <circle cx="0" cy="0" r="108" fill="#ffffff" stroke="#1e293b" strokeWidth="9" />
          <circle cx="0" cy="0" r="92" fill="#fefce8" stroke="#cbd5e1" strokeWidth="2.5" />
          {/* Clock Hour Ticks */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => (
            <line
              key={`ct-${i}`}
              x1="0"
              y1="-84"
              x2="0"
              y2={i % 3 === 0 ? "-70" : "-76"}
              stroke="#334155"
              strokeWidth={i % 3 === 0 ? "5" : "2.5"}
              transform={`rotate(${deg})`}
            />
          ))}
          {/* Spinning Hour & Minute Hands */}
          <line x1="0" y1="0" x2="0" y2="-48" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" transform={`rotate(${hourAngle})`} />
          <line x1="0" y1="0" x2="0" y2="-72" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" transform={`rotate(${minuteAngle})`} />
          <circle cx="0" cy="0" r="9" fill="#facc15" stroke="#0f172a" strokeWidth="3" />
        </g>

        {/* 2. FLOATING MONDAY SHOCK BADGE (Pops Cleanly After Cover Title Docks @ frame 58+) */}
        <g transform={`translate(765, 625) scale(${mondayBadgePop})`} opacity={mondayBadgePop}>
          <rect x="-215" y="-48" width="430" height="96" rx="18" fill="rgba(15, 23, 42, 0.94)" stroke="#ef4444" strokeWidth="3.5" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#facc15">
            ⏰ BARU KEDIP, UDAH SENIN LAGI!
          </text>
          <text x="0" y="22" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#fecaca">
            "Kok 48 jam akhir pekan rasanya cuma 5 menit?"
          </text>
        </g>

        {/* 3. Dark Wood Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#291305" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#451a03" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="SABTU & MINGGU HABIS SEKEJAP?"
          line1="Lima Hari Kerja Berjalan Merayap Penuh Tugas & Rutinitas"
          line2="Namun Dua Hari Akhir Pekan Rasanya Berlalu Dalam Sekejap Mata"
          line3="Realita Senin Pagi • Mengapa Persepsi Waktu Kita Bisa Berubah?"
          popScale={cardPop}
        />
      </svg>

      {/* Character Sitting Surprised Behind Monday Study Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>

      {/* FOREGROUND MONDAY DESK WITH COFFEE MUG & WORK LAPTOP (tableY = 1435) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={100} width={880} tableY={1435}>
          {/* Steaming Monday Morning Coffee Mug on Left */}
          <g transform="translate(125, -52)">
            <path d="M 8 10 L 52 10 L 46 52 L 14 52 Z" fill="#ffffff" stroke="#475569" strokeWidth="3" />
            <path d="M 52 16 Q 66 24 51 36" fill="none" stroke="#475569" strokeWidth="3.5" />
            <path d={`M 26 ${2 + steamFloat} Q 20 ${-10 + steamFloat} 28 ${-20 + steamFloat}`} fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.8" strokeLinecap="round" />
          </g>

          {/* Open Work Laptop on Right */}
          <g transform="translate(590, -76)">
            <rect x="12" y="0" width="136" height="68" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="3" />
            <rect x="20" y="8" width="120" height="52" rx="3" fill="#38bdf8" opacity="0.82" />
            <polygon points="0,68 160,68 172,78 -12,78" fill="#64748b" stroke="#1e293b" strokeWidth="2.5" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: AKHIR PEKAN PASIF — REBAHAN & SCROLL PONSEL TANPA JEJAK (307..696)
// ----------------------------------------------------------------------------
const Scene2ScrollPasif: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Continuous repetitive upward smartphone feed scrolling!
  const scrollY = (frame * 3.2) % 92;
  const duskShift = interpolate(frame, [0, 320], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="dimWeekendWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="58%" stopColor="#312e81" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>

          <linearGradient id="nightWindowGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#4338ca" />
            <stop offset="100%" stopColor="#fb923c" />
          </linearGradient>

          <clipPath id="weekendWindowClip">
            <rect x="8" y="8" width="274" height="334" rx="4" />
          </clipPath>

          <clipPath id="phoneFeedClip">
            <rect x="-102" y="-165" width="204" height="310" rx="12" />
          </clipPath>
        </defs>

        {/* 1. Dim Sunday-Evening Bedroom Wall */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#dimWeekendWall)" />
        <rect x="0" y="1195" width={VIDEO_WIDTH} height="365" fill="#451a03" opacity="0.4" />
        <line x1="0" y1="1195" x2={VIDEO_WIDTH} y2="1195" stroke="#92400e" strokeWidth="5" />

        {/* Left Clipped Window Showing Time Slipping From Afternoon to Sunday Night */}
        <g transform="translate(95, 560)">
          <rect x="-10" y="-10" width="310" height="370" rx="8" fill="#78350f" stroke="#291305" strokeWidth="5" />
          <rect x="8" y="8" width="274" height="334" rx="4" fill="url(#nightWindowGrad)" />
          <g clipPath="url(#weekendWindowClip)">
            {/* Setting Sun / Rising Crescent Moon */}
            <circle cx="195" cy={110 + duskShift * 170} r="36" fill="#fef08a" opacity={1 - duskShift * 0.5} />
            <circle cx="85" cy={95} r="24" fill="#fde047" opacity={duskShift} />
            <circle cx="96" cy={90} r="20" fill="#1e1b4b" opacity={duskShift} />
          </g>
          <line x1="145" y1="8" x2="145" y2="342" stroke="#78350f" strokeWidth="6" />
          <line x1="8" y1="175" x2="282" y2="175" stroke="#78350f" strokeWidth="6" />
          {/* Time-Slip Pill Cleanly Below Window */}
          <rect x="-20" y="378" width="330" height="46" rx="23" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
          <text x="145" y="407" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            SABTU PAGI → MINGGU MALAM!
          </text>
        </g>

        {/* 2. GLOWING ENDLESS-SCROLLING SMARTPHONE VISUAL ON RIGHT (X = 745, Y = 755) */}
        <g id="endlessScrollPhone" transform="translate(755, 745)">
          {/* Soft Blue Screen Glow Halo */}
          <circle cx="0" cy="0" r="195" fill="#38bdf8" opacity="0.14" />
          {/* Smartphone Bezel */}
          <rect x="-118" y="-190" width="236" height="380" rx="26" fill="#0f172a" stroke="#64748b" strokeWidth="5" />
          {/* Clipped Repetitive Feed Cards Scrolling Infinitely Upward */}
          <g clipPath="url(#phoneFeedClip)">
            <rect x="-102" y="-165" width="204" height="310" fill="#1e293b" />
            {[0, 1, 2, 3, 4].map((idx) => {
              const cy = -145 + idx * 92 - scrollY;
              return (
                <g key={`fd-${idx}`} transform={`translate(0, ${cy})`}>
                  <rect x="-86" y="0" width="172" height="74" rx="10" fill="#334155" stroke="#475569" strokeWidth="2.5" />
                  <rect x="-72" y="14" width="44" height="44" rx="8" fill="#64748b" />
                  <rect x="-16" y="18" width="88" height="12" rx="4" fill="#94a3b8" />
                  <rect x="-16" y="40" width="64" height="10" rx="4" fill="#64748b" />
                </g>
              );
            })}
          </g>
          {/* Caption Pill Below Phone */}
          <rect x="-175" y="206" width="350" height="46" rx="23" fill="rgba(127, 29, 29, 0.94)" stroke="#ef4444" strokeWidth="2.5" />
          <text x="0" y="235" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#fecaca">
            SCROLL MONOTON • 0 MEMORI BARU
          </text>
        </g>

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="REBAHAN & SCROLL TANPA JEJAK"
          line1="Waktu Libur Dihabiskan Hanya untuk Menggulir Layar Ponsel"
          line2="Aktivitas Pasif & Sama Persis Setiap Minggu Tanpa Hal Baru"
          line3="Ilusi Waktu • Jam Demi Jam Berlalu Begitu Saja Tanpa Bekas"
          popScale={cardPop}
        />
      </svg>

      {/* Character Looking Stunned Behind Bedroom Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="idle" hideProps />
      </div>

      {/* FOREGROUND BEDROOM DESK WITH GLOWING PHONE & SNACK BOWL */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f">
          {/* Glowing Phone on Stand on Left */}
          <g transform="translate(115, -62)">
            <rect x="0" y="0" width="42" height="62" rx="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
            <rect x="6" y="8" width="30" height="44" rx="3" fill="#38bdf8" opacity="0.85" />
          </g>
          {/* Snack Bowl on Right */}
          <g transform="translate(615, -42)">
            <path d="M 0 10 L 82 10 Q 72 42 41 42 Q 10 42 0 10 Z" fill="#facc15" stroke="#92400e" strokeWidth="3" />
            <circle cx="26" cy="8" r="8" fill="#fb923c" />
            <circle cx="44" cy="4" r="9" fill="#f97316" />
            <circle cx="60" cy="8" r="8" fill="#fb923c" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: HOLIDAY PARADOX & MEMORY DENSITY DI OTAK (696..1127)
// ----------------------------------------------------------------------------
const Scene3HolidayParadox: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.16);
  const pinPop = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 12, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="paradoxBgGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        {/* 1. Deep Twilight Cognitive Psychology Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#paradoxBgGrad)" />
        <rect x="0" y="1215" width={VIDEO_WIDTH} height="345" fill="#451a03" opacity="0.45" />
        <line x1="0" y1="1215" x2={VIDEO_WIDTH} y2="1215" stroke="#92400e" strokeWidth="5" />

        {/* 2. ORGANIC BRAIN ARCHIVE CONTRASTING WALL CLOCK VS MEMORY DENSITY (Y = 485..955) */}
        <g id="holidayParadoxBrain">
          {/* Organic Brain Silhouette */}
          <path
            d="M 205 745 C 180 628 272 516 415 512 C 482 478 618 476 692 516 C 818 522 898 626 868 755 C 868 848 788 935 675 922 C 615 955 510 950 460 908 C 345 928 200 855 205 745 Z"
            fill="rgba(15, 23, 42, 0.92)"
            stroke="#38bdf8"
            strokeWidth="5"
          />

          {/* Vertical Dashed Comparison Split Inside Brain (Starts Cleanly Below Header) */}
          <line x1="540" y1="608" x2="540" y2="920" stroke="#64748b" strokeWidth="3.5" strokeDasharray="10 8" />

          {/* LEFT SIDE OF BRAIN: ❌ BUKAN DARI JAM DINDING */}
          <g transform="translate(375, 725)">
            <circle cx="0" cy="-22" r="56" fill="#7f1d1d" stroke="#ef4444" strokeWidth="4" opacity="0.9" />
            <line x1="0" y1="-22" x2="0" y2="-54" stroke="#fecaca" strokeWidth="5" strokeLinecap="round" />
            <line x1="0" y1="-22" x2="26" y2="-10" stroke="#fecaca" strokeWidth="5" strokeLinecap="round" />
            <line x1="-46" y1="-68" x2="46" y2="24" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" />
            <text x="0" y="66" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fca5a5">
              BUKAN JAM DINDING
            </text>
            <text x="0" y="90" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#cbd5e1">
              Otak Tidak Hitung Detik
            </text>
          </g>

          {/* RIGHT SIDE OF BRAIN: ✓ KEPADATAN MEMORI EPISODIK */}
          <g transform={`translate(700, 725) scale(${pinPop})`}>
            <circle cx="0" cy="-22" r="76" fill="#facc15" opacity={0.18 * pulse} />
            <circle cx="0" cy="-22" r="58" fill="#065f46" stroke="#4ade80" strokeWidth="4" />
            {/* Glowing Episodic Memory Star Markers */}
            <circle cx="-22" cy="-34" r="11" fill="#facc15" />
            <circle cx="18" cy="-40" r="10" fill="#38bdf8" />
            <circle cx="-12" cy="-2" r="10" fill="#fb923c" />
            <circle cx="22" cy="-6" r="11" fill="#4ade80" />
            <text x="0" y="66" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
              MEMORY DENSITY ✓
            </text>
            <text x="0" y="90" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#dcfce7">
              Jumlah Memori Episodik Baru
            </text>
          </g>

          <text x="540" y="575" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#facc15">
            ⏳ HOLIDAY PARADOX
          </text>
        </g>

        {/* Generously Padded Attribution Pill Below Brain (@ Y = 1005) */}
        <g transform="translate(540, 1005)">
          <rect x="-430" y="-28" width="860" height="56" rx="28" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            🧠 HOLIDAY PARADOX • OTAK TAKAR DURASI WAKTU DARI PENANDA MEMORI BARU
          </text>
        </g>

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="HOLIDAY PARADOX & MEMORY DENSITY"
          line1="Otak Menakar Panjang Waktu yang Lewat Bukan dari Jam Dinding"
          line2="Melainkan dari Seberapa Banyak Memori Episodik Baru yang Tersimpan"
          line3="Psikologi Kognitif • Makin Banyak Hal Baru, Makin Panjang Terasanya"
          popScale={cardPop}
        />
      </svg>

      {/* Character Thinking Behind Wooden Study Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="idle" hideProps />
      </div>

      {/* FOREGROUND STUDY DESK WITH HOURGLASS & NOTEBOOK */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f">
          {/* Golden Hourglass on Left */}
          <g transform="translate(115, -72)">
            <rect x="0" y="0" width="48" height="8" rx="3" fill="#b45309" />
            <rect x="0" y="64" width="48" height="8" rx="3" fill="#b45309" />
            <polygon points="8,8 40,8 24,36" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.5" />
            <polygon points="8,64 40,64 24,36" fill="#facc15" stroke="#0284c7" strokeWidth="2.5" />
          </g>
          {/* Open Psychology Notebook on Right */}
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
// SCENE 4: EFEK RETROSPEKTIF SENIN — ARSIP TIPIS VS ARSIP PADAT (1127..1560)
// ----------------------------------------------------------------------------
const Scene4EfekRetrospektif: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Animated Retrospective Compression vs Expansion Bars!
  const barGrow = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 14, stiffness: 90 } });
  const shortBarW = interpolate(barGrow, [0, 1], [60, 290]);
  const longBarW = interpolate(barGrow, [0, 1], [60, 820]);

  const richMarkers = [
    { label: "Jalan Pagi", color: "#38bdf8" },
    { label: "Resep Baru", color: "#fb923c" },
    { label: "Taman Kota", color: "#4ade80" },
    { label: "Hobi Seru", color: "#facc15" },
    { label: "Ngobrol", color: "#c084fc" },
    { label: "Senja", color: "#f472b6" },
  ];

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="retroBgGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>
        </defs>

        {/* 1. Deep Atmospheric Study Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#retroBgGrad)" />
        <rect x="0" y="1215" width={VIDEO_WIDTH} height="345" fill="#451a03" opacity="0.45" />
        <line x1="0" y1="1215" x2={VIDEO_WIDTH} y2="1215" stroke="#92400e" strokeWidth="5" />

        {/* 2. FLOATING RETROSPECTIVE TIMELINE COMPARISON (NO POWERPOINT BOX!) */}
        {/* TRACK 1: AKHIR PEKAN PASIF (2 HARI TERASA PENDEK!) (@ Y = 580..725) */}
        <g transform="translate(115, 575)">
          <text x="0" y="0" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fca5a5">
            ❌ AKHIR PEKAN PASIF (48 JAM • REBAHAN &amp; SCROLL)
          </text>
          {/* Compressed Short Red Bar */}
          <rect x="0" y="24" width={shortBarW} height="76" rx="14" fill="rgba(127, 29, 29, 0.92)" stroke="#ef4444" strokeWidth="4" />
          <rect x="18" y="42" width="112" height="40" rx="8" fill="#475569" />
          <text x="74" y="67" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#cbd5e1">
            Rebahan
          </text>
          <rect x="148" y="42" width="118" height="40" rx="8" fill="#475569" />
          <text x="207" y="67" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#cbd5e1">
            Scroll HP
          </text>
          {/* Verdict Badge Right Next to Short Bar */}
          <rect x={shortBarW + 24} y="36" width="335" height="52" rx="26" fill="rgba(127, 29, 29, 0.95)" stroke="#facc15" strokeWidth="2.5" />
          <text x={shortBarW + 191} y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            MENOLEH DI SENIN → TERASA SINGKAT!
          </text>
        </g>

        {/* TRACK 2: AKHIR PEKAN PENUH PENANDA BARU (48 JAM TERASA PANJANG!) (@ Y = 790..945) */}
        <g transform="translate(115, 795)">
          <text x="0" y="0" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#4ade80">
            ✓ AKHIR PEKAN PENUH PENGALAMAN BARU (48 JAM SAMA!)
          </text>
          {/* Expanded Rich Emerald Bar */}
          <rect x="0" y="24" width={longBarW} height="84" rx="14" fill="rgba(6, 95, 70, 0.92)" stroke="#4ade80" strokeWidth="4" />
          {richMarkers.map((m, i) => (
            <g key={`rm-${i}`} transform={`translate(${18 + i * 132}, 44)`} opacity={barGrow}>
              <rect x="0" y="0" width="118" height="44" rx="8" fill={m.color} stroke="#0f172a" strokeWidth="2.5" />
              <text x="59" y="27" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#0f172a">
                {m.label}
              </text>
            </g>
          ))}
        </g>

        {/* Summary Pill Cleanly Centered Below Both Tracks (@ Y = 975) */}
        <g transform="translate(540, 975)">
          <rect x="-395" y="-26" width="790" height="52" rx="26" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#4ade80">
            ✨ DURASI SAMA-SAMA 48 JAM • MEMORI PADAT MEMBUATNYA TERASA JAUH LEBIH PANJANG!
          </text>
        </g>

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="MINIM PENANDA = TERASA SINGKAT"
          line1="Rutinitas Pasif Membuat Arsip Memori Akhir Pekan Sangat Tipis"
          line2="Saat Menoleh di Hari Senin, Otak Menganggap Libur Terlalu Cepat"
          line3="Persepsi Retrospektif • Pengalaman Baru Memperpanjang Ingatan Waktu"
          popScale={cardPop}
        />
      </svg>

      {/* Character Observing the Retrospective Contrast Behind Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>

      {/* FOREGROUND STUDY DESK WITH MONDAY CALENDAR & COFFEE */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f">
          {/* Small Desk Calendar ("SENIN") on Left */}
          <g transform="translate(105, -54)">
            <rect x="0" y="0" width="76" height="54" rx="6" fill="#ffffff" stroke="#334155" strokeWidth="3" />
            <rect x="0" y="0" width="76" height="18" rx="4" fill="#dc2626" />
            <text x="38" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#0f172a">
              SENIN
            </text>
          </g>
          {/* Star Memory Jar on Right */}
          <g transform="translate(615, -68)">
            <rect x="0" y="8" width="68" height="60" rx="10" fill="rgba(224,242,254,0.82)" stroke="#4ade80" strokeWidth="3" />
            <rect x="8" y="0" width="52" height="10" rx="3" fill="#d97706" />
            <circle cx="22" cy="48" r="8" fill="#facc15" />
            <circle cx="44" cy="50" r="8" fill="#38bdf8" />
            <circle cx="34" cy="34" r="8" fill="#fb923c" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: CIPTAKAN PENGALAMAN BARU KECIL DI TAMAN PAGI (1560..1985)
// ----------------------------------------------------------------------------
const Scene5PengalamanBaru: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Cheerful Weekend Scooter Rider Gliding Strictly FORWARD Left -> Right on Morning Street!
  const motoX = interpolate(frame, [10, 340], [-300, 1260], { extrapolateRight: "clamp" });
  const wheelRot = (frame * 17) % 360;
  const bubbleFloat = Math.sin(frame * 0.1) * 7;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="freshMorningParkSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="52%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        {/* 1. Fresh Bright Weekend Morning Park & Neighborhood Street */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1355" fill="url(#freshMorningParkSky)" />
        <circle cx="875" cy="645" r="88" fill="#fef08a" opacity="0.65" />

        {/* 2. FLOATING EPISODIC MEMORY IDEA BADGES IN BRIGHT MORNING SKY */}
        <g transform={`translate(265, ${565 + bubbleFloat})`}>
          <rect x="-195" y="-28" width="390" height="56" rx="28" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#dcfce7">
            🚶 COBA RUTE JALAN PAGI BARU
          </text>
        </g>

        <g transform={`translate(765, ${585 - bubbleFloat})`}>
          <rect x="-195" y="-28" width="390" height="56" rx="28" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
            🍳 MASAK RESEP BARU DI RUMAH
          </text>
        </g>

        <g transform={`translate(540, ${675 + bubbleFloat * 0.8})`}>
          <rect x="-255" y="-26" width="510" height="52" rx="26" fill="rgba(6, 95, 70, 0.94)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#ffffff">
            ✨ SATU HAL BARU = LIBUR TERASA JAUH LEBIH PANJANG!
          </text>
        </g>

        {/* 3. COZY NEIGHBORHOOD PARK TREES & LOCAL BAKERY CAFE IN BACKGROUND (Y = 850..1355) */}
        <g id="weekendMorningPark">
          {/* Lush Park Grass Rolling Hills */}
          <path d="M 0 1355 L 0 1120 Q 280 1040 540 1110 T 1080 1090 L 1080 1355 Z" fill="#16a34a" stroke="#14532d" strokeWidth="3.5" />
          {/* Cozy Neighborhood Bakery / Coffee Corner on Right */}
          <g transform="translate(650, 965)">
            <rect x="0" y="55" width="315" height="275" fill="#fef3c7" stroke="#78350f" strokeWidth="4" />
            {/* Striped Bakery Awning */}
            {Array.from({ length: 6 }).map((_, i) => (
              <rect key={`ba-${i}`} x={i * 52.5} y="48" width="52.5" height="44" fill={i % 2 === 0 ? "#dc2626" : "#ffffff"} stroke="#7f1d1d" strokeWidth="2" />
            ))}
            <rect x="36" y="128" width="115" height="115" rx="6" fill="#bae6fd" stroke="#78350f" strokeWidth="3.5" />
            <rect x="186" y="145" width="88" height="185" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="3.5" />
          </g>
          {/* Shady Park Trees on Left & Center */}
          {[120, 325].map((tx, i) => (
            <g key={`pt-${i}`} transform={`translate(${tx}, ${915 + i * 35})`}>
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
          <rect key={`pkc2-${i}`} x={i * 60} y="1628" width="60" height="16" fill={i % 2 === 0 ? "#f8fafc" : "#1e293b"} stroke="#334155" strokeWidth="1.5" />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={`pkr2-${i}`} x={i * 175 + 25} y="1775" width="95" height="10" rx="4" fill="#facc15" opacity="0.65" />
        ))}

        {/* Forward-Moving Weekend Scooter + Helmeted Rider Gliding Left -> Right! */}
        <g id="weekendScooterRider" transform={`translate(${motoX}, 1625)`}>
          <ellipse cx="95" cy="94" rx="85" ry="9" fill="rgba(0,0,0,0.45)" />
          {/* Cheerful Yellow-Jacket Rider + White Helmet */}
          <path d="M 76 16 Q 98 14 114 48 L 80 54 Z" fill="#facc15" stroke="#92400e" strokeWidth="2.5" />
          <line x1="104" y1="28" x2="136" y2="38" stroke="#eab308" strokeWidth="7" strokeLinecap="round" />
          <circle cx="90" cy="4" r="15" fill="#f8fafc" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="96" y="-2" width="11" height="8" rx="3" fill="#0f172a" />
          {/* Mint-Green Retro Scooter Body Facing Right */}
          <path d="M 28 72 L 62 72 L 96 48 L 138 48 L 160 72" fill="none" stroke="#334155" strokeWidth="7" />
          <polygon points="78,48 124,48 112,78 68,78" fill="#10b981" stroke="#065f46" strokeWidth="2.5" />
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
          title="BUAT AKHIR PEKAN LEBIH PANJANG"
          line1="Tidak Perlu Liburan Mahal ke Luar Kota untuk Merasa Puas"
          line2="Cukup Sisipkan Satu Pengalaman Baru Kecil di Setiap Akhir Pekan"
          line3="Kunci Kebahagiaan • Memori Baru Membuat Libur Lebih Menyegarkan"
          popScale={cardPop}
        />
      </svg>

      {/* Happy Character Standing Firmly on Concrete Park Sidewalk Clear Above Street */}
      <div style={{ position: "absolute", left: 385, top: 1110, zIndex: 25 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (Dedaun Style / Negeri Dongeng)
// ----------------------------------------------------------------------------
export const AkhirPekanCepatExplainer: React.FC = () => {
  return (
    <DedaunSceneShell
      narrationFile="audio/akhir_pekan_cepat_narasi.mp3"
      subtitleWords={subtitlesData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="PSIKOLOGI MEMORI & WAKTU"
      badgeTitle="KENAPA LIBUR AKHIR PEKAN TERASA CEPAT?"
      bgmVolume={0.14}
      sfxLayer={
        <>
          {/* Scene 1: Monday alarm / calendar reveal cue */}
          <SceneSfxCue from={35} sfx="stamp" volume={0.38} />

          {/* Scene 2: Passive phone scroll transition */}
          <SceneSfxCue from={SCENE_2_START + 30} sfx="stamp" volume={0.36} />

          {/* Scene 3: Holiday Paradox brain chime */}
          <SceneSfxCue from={SCENE_3_START + 35} sfx="stamp" volume={0.4} />

          {/* Scene 4: Retrospective timeline contrast */}
          <SceneSfxCue from={SCENE_4_START + 30} sfx="stamp" volume={0.4} />

          {/* Scene 5: Cheerful weekend morning scooter passing park */}
          <VehicleSfxCue from={SCENE_5_START + 25} kind="motorcycle" durationInFrames={105} volume={0.4} />
          <SceneSfxCue from={SCENE_5_START + 195} sfx="stamp" volume={0.36} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped cleanly in <Sequence> for exact local frame sync */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1SeninVsAkhirPekan />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2ScrollPasif />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3HolidayParadox />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4EfekRetrospektif />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5PengalamanBaru />
      </Sequence>
    </DedaunSceneShell>
  );
};
