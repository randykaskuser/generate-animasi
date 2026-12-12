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
import subtitlesData from "../content/ujung-lidah-lethologica/subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.totalFrames; // 1883 frames (62.77s)

// Exact narration pause midpoints locked from content/ujung-lidah-lethologica/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 328; // 0..328: Lagi Asyik Bercerita, Mendadak Lupa Nama di Ujung Lidah
const SCENE_2_START = 328;
const SCENE_2_DUR = 444; // 328..772: Makin Dipaksa Makin Buntu, 10 Menit Kemudian Muncul Sendiri
const SCENE_3_START = 772;
const SCENE_3_DUR = 433; // 772..1205: Tip-of-the-Tongue (TOT) / Lethologica — Makna Ada, Bunyi Tersendat
const SCENE_4_START = 1205;
const SCENE_4_DUR = 378; // 1205..1583: Efek Blocking — Jalur Kata Mirip Memblokir Kata Benar
const SCENE_5_START = 1583;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 1583..1883: Pikiran Santai -> Sumbatan Mereda

// ----------------------------------------------------------------------------
// SCENE 1: LAGI ASYIK BERCERITA, MENDADAK LUPA KATA DI UJUNG LIDAH (0..328)
// ----------------------------------------------------------------------------
const Scene1AsyikBercerita: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const freezePop = spring({ frame: Math.max(0, frame - 58), fps, config: { damping: 12, stiffness: 130 } });

  const bob = Math.sin(frame * 0.14) * 6;
  const steamFloat = Math.sin(frame * 0.14) * 5;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="cafeChatWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fed7aa" />
          </linearGradient>
        </defs>

        {/* 1. Full-Canvas Warm Indonesian Living / Cafe Chat Room */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#cafeChatWall)" />
        <rect x="0" y="1165" width={VIDEO_WIDTH} height="395" fill="#92400e" opacity="0.24" />
        <line x1="0" y1="1165" x2={VIDEO_WIDTH} y2="1165" stroke="#b45309" strokeWidth="6" opacity="0.5" />

        {/* Left Wall: Fluent Storytelling Speech Bubble Suddenly Freezing */}
        <g transform={`translate(285, ${715 + bob})`}>
          <rect x="-200" y="-115" width="400" height="230" rx="22" fill="#0f172a" stroke="#38bdf8" strokeWidth="5" />
          <text x="0" y="-65" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#38bdf8">
            💬 LAGI ASYIK BERCERITA...
          </text>
          <text x="0" y="-22" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#e2e8f0">
            "Eh, kamu tahu kan aktor yang
          </text>
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#e2e8f0">
            main di film itu... namanya..."
          </text>
          <rect x="-125" y="34" width="250" height="46" rx="12" fill="#7f1d1d" stroke="#ef4444" strokeWidth="3" />
          <text x="0" y="63" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
            ??? (DI UJUNG LIDAH!)
          </text>
        </g>

        {/* Right Wall: Wooden Shelf with Potted Plant */}
        <g transform="translate(615, 795)">
          <rect x="-15" y="140" width="380" height="18" rx="5" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="28" y="158" width="14" height="32" fill="#451a03" />
          <rect x="305" y="158" width="14" height="32" fill="#451a03" />
          <rect x="30" y="54" width="96" height="86" rx="6" fill="#fef9c3" stroke="#78350f" strokeWidth="4" />
          <text x="78" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#d97706">
            ?!
          </text>
          <g transform="translate(215, 36)">
            <polygon points="12,48 76,48 68,104 20,104" fill="#c2410c" stroke="#7c2d12" strokeWidth="3" />
            <ellipse cx="44" cy="28" rx="38" ry="28" fill="#15803d" />
            <ellipse cx="24" cy="38" rx="24" ry="18" fill="#22c55e" />
          </g>
        </g>

        {/* 2. FLOATING TIP-OF-THE-TONGUE ALERT BADGE (Pops Cleanly After Cover Title Docks @ frame 58+) */}
        <g transform={`translate(760, 645) scale(${freezePop})`} opacity={freezePop}>
          <rect x="-220" y="-50" width="440" height="100" rx="18" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3.5" />
          <text x="0" y="-12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#facc15">
            😶 MENDADAK BERHENTI!
          </text>
          <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#fde68a">
            "Padahal sangat akrab... tapi lupa namanya!"
          </text>
        </g>

        {/* 3. Dark Wood Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#291305" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#451a03" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="KATA TERASA DI UJUNG LIDAH"
          line1="Sedang Asyik Bercerita Lancar, Tiba-Tiba Mendadak Berhenti"
          line2="Lupa Nama Aktor, Judul Lagu, atau Kata yang Sebenarnya Akrab"
          line3="Realita Sehari-hari • Rasanya Sudah Dekat, Tapi Susah Keluar!"
          popScale={cardPop}
        />
      </svg>

      {/* Character Looking Stunned Behind Wooden Table */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>

      {/* FOREGROUND TABLE WITH COFFEE MUG & OPEN NOTEBOOK (tableY = 1435) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={100} width={880} tableY={1435}>
          <g transform="translate(125, -52)">
            <path d="M 8 10 L 52 10 L 46 52 L 14 52 Z" fill="#ffffff" stroke="#475569" strokeWidth="3" />
            <path d="M 52 16 Q 66 24 51 36" fill="none" stroke="#475569" strokeWidth="3.5" />
            <path d={`M 26 ${2 + steamFloat} Q 20 ${-10 + steamFloat} 28 ${-20 + steamFloat}`} fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.8" strokeLinecap="round" />
          </g>
          <g transform="translate(615, -24)">
            <polygon points="0,24 68,8 68,28 0,28" fill="#fef9c3" stroke="#92400e" strokeWidth="3" />
            <polygon points="68,8 136,24 136,28 68,28" fill="#ffffff" stroke="#92400e" strokeWidth="3" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: MAKIN DIPAKSA MAKIN BUNTU, 10 MENIT KEMUDIAN MUNCUL (328..772)
// ----------------------------------------------------------------------------
const Scene2SepuluhMenitKemudian: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Phase 1 (0..220): Panic forcing = stuck! Phase 2 (220..444): 10 mins later, relaxed = AHA!
  const relaxed = frame >= 220;
  const ahaPop = spring({ frame: Math.max(0, frame - 220), fps, config: { damping: 12, stiffness: 120 } });
  const shakeX = !relaxed ? Math.sin(frame * 0.5) * 3 : 0;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="contrastTimeBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="58%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>

        {/* 1. Deep Twilight Study Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#contrastTimeBg)" />
        <rect x="0" y="1195" width={VIDEO_WIDTH} height="365" fill="#451a03" opacity="0.4" />
        <line x1="0" y1="1195" x2={VIDEO_WIDTH} y2="1195" stroke="#92400e" strokeWidth="5" />

        {/* 2. LEFT CARD: PANIC FORCING = DEAD END (X = 285, Y = 720) */}
        <g transform={`translate(${285 + shakeX}, 720)`}>
          <rect x="-195" y="-125" width="390" height="250" rx="20" fill="rgba(127, 29, 29, 0.92)" stroke="#ef4444" strokeWidth="4" />
          <text x="0" y="-75" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#facc15">
            😣 SAAT DIPAKSA INGAT
          </text>
          <text x="0" y="-32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="42" fontWeight="900" fill="#fecaca">
            🔒 BUNTU!
          </text>
          <text x="0" y="25" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#fecaca">
            Makin keras memeras otak,
          </text>
          <text x="0" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#fecaca">
            kata justru makin macet!
          </text>
        </g>

        {/* 3. RIGHT CARD: 10 MINUTES LATER WHEN RELAXED = AHA! (X = 795, Y = 720) */}
        <g transform={`translate(795, 720) scale(${relaxed ? ahaPop : 0.92})`} opacity={relaxed ? 1 : 0.42}>
          <rect x="-195" y="-125" width="390" height="250" rx="20" fill="rgba(6, 95, 70, 0.94)" stroke="#4ade80" strokeWidth="4" />
          <text x="0" y="-75" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
            ⏰ 10 MENIT KEMUDIAN...
          </text>
          <text x="0" y="-28" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="38" fontWeight="900" fill="#fef08a">
            💡 AHA! KETEMU!
          </text>
          <text x="0" y="25" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#dcfce7">
            Saat sudah tidak dipikirkan,
          </text>
          <text x="0" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#dcfce7">
            namanya muncul begitu saja!
          </text>
        </g>

        {/* 4. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="MAKIN DIPAKSA, MAKIN BUNTU"
          line1="Semakin Keras Memeras Otak, Kata Itu Justru Semakin Sulit Diingat"
          line2="Sepuluh Menit Kemudian Saat Santai, Kata Itu Muncul Begitu Saja"
          line3="Paradoks Ingatan • Mengapa Otak Bekerja Lebih Baik Saat Rileks?"
          popScale={cardPop}
        />
      </svg>

      {/* Character Behind Study Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action={relaxed ? "proud" : "shocked"} hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f">
          <g transform="translate(95, -46)">
            <rect x="0" y="0" width="116" height="46" rx="8" fill="#0f172a" stroke={relaxed ? "#4ade80" : "#ef4444"} strokeWidth="3" />
            <text x="58" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill={relaxed ? "#4ade80" : "#f87171"}>
              {relaxed ? "+10 MNT" : "00:00"}
            </text>
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: TIP-OF-THE-TONGUE (TOT) / LETHOLOGICA DI OTAK (772..1205)
// ----------------------------------------------------------------------------
const Scene3Lethologica: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.16);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="totBrainBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        {/* 1. Deep Twilight Cognitive Science Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#totBrainBg)" />
        <rect x="0" y="1215" width={VIDEO_WIDTH} height="345" fill="#451a03" opacity="0.45" />
        <line x1="0" y1="1215" x2={VIDEO_WIDTH} y2="1215" stroke="#92400e" strokeWidth="5" />

        {/* 2. ORGANIC BRAIN SPLIT: MEANING FOUND ✓ VS SOUND/PRONUNCIATION STUCK 🔒 */}
        <g id="totBrainDiagram">
          <path
            d="M 205 745 C 180 628 272 516 415 512 C 482 478 618 476 692 516 C 818 522 898 626 868 755 C 868 848 788 935 675 922 C 615 955 510 950 460 908 C 345 928 200 855 205 745 Z"
            fill="rgba(15, 23, 42, 0.92)"
            stroke="#38bdf8"
            strokeWidth="5"
          />

          <text x="540" y="572" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#facc15">
            🧠 LETHOLOGICA (TOT PHENOMENON)
          </text>

          {/* Dashed Connection Between Meaning Node & Sound Node */}
          <line x1="365" y1="740" x2="715" y2="740" stroke="#facc15" strokeWidth="5" strokeDasharray="10 8" />
          {/* Bottleneck Icon in Middle */}
          <circle cx="540" cy="740" r="24" fill="#7f1d1d" stroke="#ef4444" strokeWidth="3.5" />
          <text x="540" y="747" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fef08a">
            ✕
          </text>

          {/* LEFT NODE: MAKNA KATA DITEMUKAN ✓ */}
          <g transform="translate(365, 740)">
            <circle cx="0" cy="0" r="82" fill="#4ade80" opacity={0.2 * pulse} />
            <circle cx="0" cy="0" r="64" fill="#065f46" stroke="#4ade80" strokeWidth="4" />
            <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
              MAKNA KATA
            </text>
            <text x="0" y="16" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#4ade80">
              DITEMUKAN ✓
            </text>
          </g>

          {/* RIGHT NODE: BUNYI / PELAFALAN TERSENDAT */}
          <g transform="translate(715, 740)">
            <circle cx="0" cy="0" r="82" fill="#ef4444" opacity={0.2 * pulse} />
            <circle cx="0" cy="0" r="64" fill="#7f1d1d" stroke="#f87171" strokeWidth="4" />
            <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
              BUNYI KATA
            </text>
            <text x="0" y="16" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#fca5a5">
              TERSENDAT 🔒
            </text>
          </g>
        </g>

        {/* Generously Padded Attribution Pill Below Brain (@ Y = 1005) */}
        <g transform="translate(540, 1005)">
          <rect x="-430" y="-28" width="860" height="56" rx="28" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            TIP-OF-THE-TONGUE • MAKNA SUDAH ADA, AKSES BUNYI KATA SEDANG MACET
          </text>
        </g>

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="TIP-OF-THE-TONGUE (LETHOLOGICA)"
          line1="Memori Tentang Makna & Ciri Kata Sebenarnya Sudah Ditemukan Otak"
          line2="Namun Akses Menuju Bunyi atau Pelafalan Katanya Sedang Tersendat"
          line3="Psikologi Kognitif • Terasa Sangat Dekat, Tapi Belum Bisa Terucap"
          popScale={cardPop}
        />
      </svg>

      {/* Character Studying Brain Diagram Behind Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="idle" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f">
          <g transform="translate(95, -48)">
            <rect x="0" y="0" width="112" height="48" rx="8" fill="#065f46" stroke="#4ade80" strokeWidth="3" />
            <text x="56" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#dcfce7">
              MAKNA ✓
            </text>
          </g>
          <g transform="translate(595, -48)">
            <rect x="0" y="0" width="112" height="48" rx="8" fill="#7f1d1d" stroke="#ef4444" strokeWidth="3" />
            <text x="56" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#fecaca">
              BUNYI 🔒
            </text>
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: EFEK BLOCKING — JALUR KATA MIRIP MEMBLOKIR KATA BENAR (1205..1583)
// ----------------------------------------------------------------------------
const Scene4EfekBlocking: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.2);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="blockingBgGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>
        </defs>

        {/* 1. Deep Atmospheric Psychology Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#blockingBgGrad)" />
        <rect x="0" y="1215" width={VIDEO_WIDTH} height="345" fill="#451a03" opacity="0.45" />
        <line x1="0" y1="1215" x2={VIDEO_WIDTH} y2="1215" stroke="#92400e" strokeWidth="5" />

        {/* 2. NEURAL BLOCKING DIAGRAM: WRONG SIMILAR WORDS BLOCKING THE TARGET WORD */}
        {/* Top Row: Panicked Wrong Similar Words ("Blocking" Noise) */}
        {[
          { label: "Kata Mirip A ❌", x: 245, y: 615 },
          { label: "Kata Mirip B ❌", x: 540, y: 585 },
          { label: "Kata Mirip C ❌", x: 835, y: 615 },
        ].map((w, i) => (
          <g key={`bw-${i}`} transform={`translate(${w.x}, ${w.y})`}>
            <rect x="-118" y="-32" width="236" height="64" rx="16" fill="rgba(127, 29, 29, 0.95)" stroke="#ef4444" strokeWidth="3.5" />
            <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fecaca">
              {w.label}
            </text>
            <line x1="0" y1="32" x2="0" y2="108" stroke="#ef4444" strokeWidth="5" strokeDasharray="8 6" opacity={pulse} />
          </g>
        ))}

        {/* Red Neural Roadblock Bar */}
        <g transform="translate(540, 755)">
          <rect x="-320" y="-26" width="640" height="52" rx="26" fill="#991b1b" stroke="#facc15" strokeWidth="3.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
            🚧 EFEK BLOCKING: JALUR KATA BENAR TERTUTUP!
          </text>
        </g>

        {/* Bottom Locked Target Word Waiting Underneath */}
        <g transform="translate(540, 885)">
          <rect x="-185" y="-36" width="370" height="72" rx="16" fill="rgba(6, 95, 70, 0.72)" stroke="#4ade80" strokeWidth="3" strokeDasharray="8 6" />
          <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
            ✓ KATA YANG SEBENARNYA DICARI
          </text>
          <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#dcfce7">
            Menunggu Sumbatan Saraf Mereda...
          </text>
        </g>

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="EFEK BLOCKING SAAT PANIK"
          line1="Memaksa Otak Secara Panik Justru Mengaktifkan Kata Mirip yang Salah"
          line2="Jalur Kata Salah Ini Memblokir Akses Menuju Kata yang Tepat"
          line3="Sumbatan Saraf • Semakin Dipaksa, Semakin Tebal Penghalangnya"
          popScale={cardPop}
        />
      </svg>

      {/* Character Feeling Blocked Behind Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f" />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: BERHENTI MEMAKSA & PIKIRAN SANTAI -> MUNCUL OTOMATIS (1583..1883)
// ----------------------------------------------------------------------------
const Scene5PikiranSantai: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Relaxed Morning Bicycle / Scooter Gliding Forward Left -> Right Past Park!
  const motoX = interpolate(frame, [10, 290], [-300, 1260], { extrapolateRight: "clamp" });
  const wheelRot = (frame * 16) % 360;
  const bubbleFloat = Math.sin(frame * 0.1) * 7;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="totCalmSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="52%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        {/* 1. Fresh Bright Morning Park & Neighborhood Street */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1355" fill="url(#totCalmSky)" />
        <circle cx="875" cy="645" r="88" fill="#fef08a" opacity="0.68" />

        {/* 2. FLOATING "AHA!" RELIEF BADGES IN BRIGHT SKY */}
        <g transform={`translate(265, ${565 + bubbleFloat})`}>
          <rect x="-195" y="-28" width="390" height="56" rx="28" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#bae6fd">
            😌 BERHENTI MEMAKSA OTAK
          </text>
        </g>

        <g transform={`translate(765, ${585 - bubbleFloat})`}>
          <rect x="-195" y="-28" width="390" height="56" rx="28" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
            💡 SUMBATAN SARAF MEREDA!
          </text>
        </g>

        <g transform={`translate(540, ${675 + bubbleFloat * 0.8})`}>
          <rect x="-255" y="-26" width="510" height="52" rx="26" fill="rgba(6, 95, 70, 0.94)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#ffffff">
            ✨ KATA YANG DICARI MUNCUL OTOMATIS DENGAN SENDIRINYA!
          </text>
        </g>

        {/* 3. LUSH PARK TREES & COZY CORNER CAFE (Y = 850..1355) */}
        <g id="calmParkScene">
          <path d="M 0 1355 L 0 1120 Q 280 1040 540 1110 T 1080 1090 L 1080 1355 Z" fill="#16a34a" stroke="#14532d" strokeWidth="3.5" />
          <g transform="translate(650, 965)">
            <rect x="0" y="55" width="315" height="275" fill="#fef3c7" stroke="#78350f" strokeWidth="4" />
            {Array.from({ length: 6 }).map((_, i) => (
              <rect key={`ca-${i}`} x={i * 52.5} y="48" width="52.5" height="44" fill={i % 2 === 0 ? "#0284c7" : "#ffffff"} stroke="#0c4a6e" strokeWidth="2" />
            ))}
            <rect x="36" y="128" width="115" height="115" rx="6" fill="#bae6fd" stroke="#78350f" strokeWidth="3.5" />
            <rect x="186" y="145" width="88" height="185" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="3.5" />
          </g>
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
          <rect key={`tcb-${i}`} x={i * 60} y="1628" width="60" height="16" fill={i % 2 === 0 ? "#f8fafc" : "#1e293b"} stroke="#334155" strokeWidth="1.5" />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={`trd-${i}`} x={i * 175 + 25} y="1775" width="95" height="10" rx="4" fill="#facc15" opacity="0.65" />
        ))}

        {/* Forward-Moving Morning Scooter Gliding Left -> Right */}
        <g id="calmMorningScooter" transform={`translate(${motoX}, 1625)`}>
          <ellipse cx="95" cy="94" rx="85" ry="9" fill="rgba(0,0,0,0.45)" />
          <path d="M 76 16 Q 98 14 114 48 L 80 54 Z" fill="#0284c7" stroke="#0c4a6e" strokeWidth="2.5" />
          <line x1="104" y1="28" x2="136" y2="38" stroke="#0369a1" strokeWidth="7" strokeLinecap="round" />
          <circle cx="90" cy="4" r="15" fill="#f8fafc" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="96" y="-2" width="11" height="8" rx="3" fill="#0f172a" />
          <path d="M 28 72 L 62 72 L 96 48 L 138 48 L 160 72" fill="none" stroke="#334155" strokeWidth="7" />
          <polygon points="78,48 124,48 112,78 68,78" fill="#f59e0b" stroke="#78350f" strokeWidth="2.5" />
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
          title="SANTAI & KATA MUNCUL OTOMATIS"
          line1="Begitu Kita Berhenti Memaksa dan Pikiran Kembali Rileks"
          line2="Sumbatan Saraf Mereda sehingga Jalur Memori Terbuka Kembali"
          line3="Solusi Sederhana • Alihkan Perhatian Sejenak, Biarkan Otak Bekerja"
          popScale={cardPop}
        />
      </svg>

      {/* Happy Character Standing Firmly on Concrete Park Sidewalk */}
      <div style={{ position: "absolute", left: 385, top: 1110, zIndex: 25 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (Dedaun Style / Negeri Dongeng)
// ----------------------------------------------------------------------------
export const UjungLidahLethologicaExplainer: React.FC = () => {
  return (
    <DedaunSceneShell
      narrationFile="audio/ujung_lidah_lethologica_narasi.mp3"
      subtitleWords={subtitlesData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="NEUROSAINS & MEMORI"
      badgeTitle="KENAPA KATA DI UJUNG LIDAH SUSAH DIINGAT?"
      bgmVolume={0.14}
      sfxLayer={
        <>
          {/* Scene 1: Sudden word freeze cue */}
          <SceneSfxCue from={60} sfx="stamp" volume={0.38} />

          {/* Scene 2: 10 minutes later AHA! moment */}
          <SceneSfxCue from={SCENE_2_START + 225} sfx="stamp" volume={0.4} />

          {/* Scene 3: TOT / Lethologica brain split */}
          <SceneSfxCue from={SCENE_3_START + 35} sfx="stamp" volume={0.38} />

          {/* Scene 4: Blocking effect neural roadblock */}
          <SceneSfxCue from={SCENE_4_START + 30} sfx="stamp" volume={0.4} />

          {/* Scene 5: Calm morning scooter passing park */}
          <VehicleSfxCue from={SCENE_5_START + 25} kind="motorcycle" durationInFrames={105} volume={0.4} />
          <SceneSfxCue from={SCENE_5_START + 170} sfx="stamp" volume={0.36} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped cleanly in <Sequence> for exact local frame sync */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1AsyikBercerita />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2SepuluhMenitKemudian />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3Lethologica />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4EfekBlocking />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5PikiranSantai />
      </Sequence>
    </DedaunSceneShell>
  );
};
