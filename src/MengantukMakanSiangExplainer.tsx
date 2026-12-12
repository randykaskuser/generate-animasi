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
} from "./components/dedaun";
import type { WordCue } from "./components/dedaun/DedaunSubtitle";
import subtitlesData from "../content/mengantuk-setelah-makan/subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.totalFrames; // 2406 frames (80.2s)

// Exact narration pause midpoints locked from content/mengantuk-setelah-makan/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 742; // 0..742: Pukul 13:00 di Meja Kerja — Postprandial Somnolence (Food Coma)
const SCENE_2_START = 742;
const SCENE_2_DUR = 564; // 742..1306: Karbohidrat Sederhana, Lonjakan Gula Darah & Hormon Insulin
const SCENE_3_START = 1306;
const SCENE_3_DUR = 309; // 1306..1615: Triptofan di Otak -> Serotonin & Melatonin (Hormon Kantuk)
const SCENE_4_START = 1615;
const SCENE_4_DUR = 310; // 1615..1925: Ritme Sirkadian Alami & Afternoon Slump (13:00-15:00)
const SCENE_5_START = 1925;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 1925..2406: Bukan Malas — Tips Segar Sepanjang Sore

// ----------------------------------------------------------------------------
// SCENE 1: PUKUL 13:00 DI MEJA KERJA — POSTPRANDIAL SOMNOLENCE (0..742)
// ----------------------------------------------------------------------------
const Scene1JamSatuSiang: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Gentle drowsy head-nodding sway & rising Zzz sleep bubbles
  const nodY = Math.sin(frame * 0.08) * 6;
  const zzzRise1 = (frame * 1.4) % 140;
  const zzzRise2 = ((frame * 1.4) + 70) % 140;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="officeWallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="55%" stopColor="#fefae0" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>

          <linearGradient id="middaySkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="70%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
        </defs>

        {/* 1. Full-Canvas Indonesian Office / Study Room Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#officeWallGrad)" />
        {[125, 345, 565, 785, 985].map((wx, i) => (
          <line key={`ow-${i}`} x1={wx} y1="0" x2={wx} y2="1560" stroke="#f59e0b" strokeWidth="2.5" opacity="0.16" />
        ))}

        {/* Bright Midday Office Window on Right (X = 685..1015, Y = 455..925) */}
        <g transform="translate(685, 455)">
          <rect x="-10" y="-10" width="335" height="450" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="5" />
          <rect x="8" y="8" width="299" height="414" rx="4" fill="url(#middaySkyGrad)" />
          {/* Bright 13:00 High Sun */}
          <circle cx="235" cy="76" r="38" fill="#fef08a" />
          {/* City Buildings Silhouette Outside Office Window */}
          <rect x="28" y="255" width="58" height="167" fill="#64748b" opacity="0.65" />
          <rect x="104" y="205" width="68" height="217" fill="#475569" opacity="0.7" />
          <rect x="192" y="240" width="84" height="182" fill="#64748b" opacity="0.65" />
          <line x1="158" y1="8" x2="158" y2="422" stroke="#78350f" strokeWidth="6" />
          <line x1="8" y1="215" x2="307" y2="215" stroke="#78350f" strokeWidth="6" />
        </g>

        {/* 2. Prominent Wall Clock Pointing Straight to 13:00 (1:00 PM!) */}
        <g transform="translate(215, 585)">
          <circle cx="0" cy="0" r="82" fill="#ffffff" stroke="#78350f" strokeWidth="9" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={`clk-${deg}`}
              x1={Math.cos((deg * Math.PI) / 180) * 60}
              y1={Math.sin((deg * Math.PI) / 180) * 60}
              x2={Math.cos((deg * Math.PI) / 180) * 68}
              y2={Math.sin((deg * Math.PI) / 180) * 68}
              stroke="#475569"
              strokeWidth="3.5"
            />
          ))}
          {/* Hour hand pointing to 1 (30 deg) */}
          <line x1="0" y1="0" x2="0" y2="-40" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" transform="rotate(30)" />
          {/* Minute hand pointing to 12 (0 deg) */}
          <line x1="0" y1="0" x2="0" y2="-56" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" transform={`rotate(${(frame * 0.15) % 12})`} />
          <circle cx="0" cy="0" r="7" fill="#0f172a" />
          {/* Crisp Digital Time Pill Below Clock */}
          <rect x="-68" y="96" width="136" height="36" rx="18" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="0" y="120" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
            13:00 WIB
          </text>
        </g>

        {/* Office Corkboard / Calendar on Left Lower Wall */}
        <g transform="translate(80, 770)">
          <rect x="0" y="0" width="235" height="150" rx="8" fill="#d97706" stroke="#78350f" strokeWidth="5" />
          <rect x="20" y="20" width="76" height="86" rx="4" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
          <rect x="114" y="26" width="96" height="96" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
          <rect x="114" y="26" width="96" height="24" rx="4" fill="#dc2626" />
          <text x="162" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#1e293b">
            DEADLINE
          </text>
        </g>

        {/* 3. FLOATING "Zzz..." DROWSY BUBBLES RISING ABOVE CHARACTER'S HEAD */}
        <g id="sleepyZzzBubbles">
          <text
            x={590 + Math.sin(frame * 0.08) * 14}
            y={985 - zzzRise1}
            fontFamily="Plus Jakarta Sans"
            fontSize="44"
            fontWeight="900"
            fill="#6366f1"
            opacity={interpolate(zzzRise1, [0, 30, 110, 140], [0, 0.95, 0.8, 0])}
          >
            Zzz...
          </text>
          <text
            x={475 - Math.sin(frame * 0.08) * 12}
            y={945 - zzzRise2}
            fontFamily="Plus Jakarta Sans"
            fontSize="32"
            fontWeight="900"
            fill="#818cf8"
            opacity={interpolate(zzzRise2, [0, 30, 110, 140], [0, 0.9, 0.75, 0])}
          >
            zz..
          </text>
          {/* Compact Medical Term Badge Floating Cleanly Between Clock & Window */}
          <g transform="translate(495, 975)">
            <rect x="-185" y="-26" width="370" height="54" rx="27" fill="rgba(15, 23, 42, 0.92)" stroke="#818cf8" strokeWidth="3" />
            <text x="0" y="-2" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#a5b4fc">
              POSTPRANDIAL SOMNOLENCE 😴
            </text>
            <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#e2e8f0">
              Rasa Kantuk Berat ("Food Coma") Usai Makan
            </text>
          </g>
        </g>

        {/* 4. Dark Wood Office Floor Base (Y = 1560..1920, high contrast for DedaunSubtitle) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#291305" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#451a03" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="JAM SATU SIANG YANG BERAT"
          line1="Mata Mendadak Sayu & Fokus Buyar Tepat Setelah Makan Siang"
          line2="Bukan Kebetulan — Ini Fenomena Postprandial Somnolence"
          line3="Realita Pekerja & Pelajar • Mengapa 'Food Coma' Selalu Datang?"
          popScale={cardPop}
        />
      </svg>

      {/* Consistent Character Sitting Behind Office Desk Nodding Drowsily (top = 1075, scale = 0.72) */}
      <div
        style={{
          position: "absolute",
          left: 390,
          top: 1075 + nodY,
          zIndex: 20,
        }}
      >
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="idle" hideProps />
      </div>

      {/* FOREGROUND OFFICE DESK WITH LAPTOP FACING CHARACTER & EMPTY LUNCH BOX (tableY = 1435) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={100} width={880} tableY={1435}>
          {/* Empty Lunch Box on Left of Desk */}
          <g transform="translate(75, -36)">
            <rect x="0" y="10" width="96" height="28" rx="6" fill="#e2e8f0" stroke="#475569" strokeWidth="3" />
            <path d="M 0 10 L 82 -14 L 96 10" fill="#f8fafc" stroke="#475569" strokeWidth="2.5" />
          </g>

          {/* OPEN LAPTOP FACING THE CHARACTER (Compact lid so his entire face is clearly visible!) */}
          <g transform="translate(335, -92)">
            <rect x="0" y="0" width="210" height="86" rx="10" fill="#334155" stroke="#0f172a" strokeWidth="4.5" />
            <circle cx="105" cy="43" r="11" fill="#94a3b8" opacity="0.65" />
            <rect x="-12" y="82" width="234" height="12" rx="5" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
          </g>

          {/* Half-Empty Tall Glass of Iced Sweet Tea (Es Teh Manis) on Right */}
          <g transform="translate(690, -76)">
            <polygon points="8,0 56,0 50,76 14,76" fill="rgba(255,255,255,0.8)" stroke="#475569" strokeWidth="3" />
            <polygon points="12,32 52,32 49,74 15,74" fill="#b45309" opacity="0.88" />
            <line x1="42" y1="-16" x2="32" y2="70" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: KARBOHIDRAT SEDERHANA, GULA DARAH & LONJAKAN INSULIN (742..1306)
// ----------------------------------------------------------------------------
const Scene2LonjakanInsulin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Animated molecules surging forward along curved bloodstream vessel
  const flowOffset = (frame * 5) % 200;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="canteenWallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fed7aa" />
          </linearGradient>

          <linearGradient id="bloodVesselGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#991b1b" />
            <stop offset="50%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </linearGradient>
        </defs>

        {/* 1. Warm Indonesian Canteen / Dining Room Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#canteenWallGrad)" />
        {/* Wooden Wainscoting Lower Wall */}
        <rect x="0" y="1140" width={VIDEO_WIDTH} height="420" fill="#92400e" opacity="0.22" />
        <line x1="0" y1="1140" x2={VIDEO_WIDTH} y2="1140" stroke="#b45309" strokeWidth="5" />

        {/* 2. LIVING ARTERIAL BLOODSTREAM ARC ABOVE DINING TABLE (Y = 465..740) */}
        <g id="bloodstreamInsulinWave">
          {/* Outer Curved Blood Vessel */}
          <path
            d="M 45 645 Q 320 515 540 595 T 1035 555"
            fill="none"
            stroke="#450a0a"
            strokeWidth="104"
            strokeLinecap="round"
          />
          <path
            d="M 45 645 Q 320 515 540 595 T 1035 555"
            fill="none"
            stroke="url(#bloodVesselGrad)"
            strokeWidth="86"
            strokeLinecap="round"
          />

          {/* Flowing Glucose (Amber) & Insulin (Cyan) & Tryptophan (Purple) Particles inside Bloodstream */}
          {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
            const t = ((idx * 0.145 + flowOffset / 900) % 0.92) + 0.04;
            const mx = 75 + t * 920;
            const my = 600 - Math.sin(t * Math.PI * 2) * 32 + (idx % 2 === 0 ? -14 : 14);
            const isInsulin = idx % 3 === 1;
            const isTryptophan = idx % 3 === 2;
            return (
              <g key={`mol-${idx}`} transform={`translate(${mx}, ${my})`}>
                <circle
                  cx="0"
                  cy="0"
                  r={isTryptophan ? 18 : 15}
                  fill={isInsulin ? "#38bdf8" : isTryptophan ? "#c084fc" : "#facc15"}
                  stroke="#ffffff"
                  strokeWidth="3"
                />
                <text x="0" y="4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="10" fontWeight="900" fill="#0f172a">
                  {isInsulin ? "INS" : isTryptophan ? "TRP" : "GLU"}
                </text>
              </g>
            );
          })}

          {/* Compact Biochemical Legend Pills */}
          <g transform="translate(230, 480)">
            <rect x="-155" y="-22" width="310" height="44" rx="22" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="2.5" />
            <text x="0" y="5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#facc15">
              ⚡ LONJAKAN GULA DARAH &amp; INSULIN
            </text>
          </g>
          <g transform="translate(815, 480)">
            <rect x="-175" y="-22" width="350" height="44" rx="22" fill="rgba(15, 23, 42, 0.92)" stroke="#c084fc" strokeWidth="2.5" />
            <text x="0" y="5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#e9d5ff">
              🧬 TRIPTOFAN MELENGGANG KE OTAK
            </text>
          </g>
        </g>

        {/* 3. AUTHENTIC HEARTY INDONESIAN LUNCH PLATE & SWEET ICED TEA FLOATING ABOVE TABLE (Y = 740..1040) */}
        <g id="indonesianCarbLunch" transform="translate(540, 895)">
          {/* Dotted Ascending Biochemical Arrow from Meal to Bloodstream */}
          <line x1="0" y1="-115" x2="0" y2="-225" stroke="#dc2626" strokeWidth="5" strokeDasharray="12 8" />
          <polygon points="0,-238 -11,-214 11,-214" fill="#dc2626" />

          {/* Ceramic Dining Plate */}
          <ellipse cx="-65" cy="25" rx="180" ry="72" fill="#f8fafc" stroke="#94a3b8" strokeWidth="5" />
          <ellipse cx="-65" cy="22" rx="145" ry="52" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2.5" />
          {/* Generous White Rice Mound (Nasi Putih Porsi Besar) */}
          <path d="M -170 28 Q -110 -55 -40 28 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="3" />
          {/* Crispy Fried Chicken & Tempe Lauk */}
          <ellipse cx="18" cy="18" rx="48" ry="26" fill="#b45309" stroke="#78350f" strokeWidth="3.5" />
          <rect x="-45" y="24" width="44" height="22" rx="4" fill="#d97706" stroke="#78350f" strokeWidth="2.5" />
          {/* White Crispy Kerupuk */}
          <ellipse cx="-145" cy="-12" rx="34" ry="22" fill="#fef9c3" stroke="#d97706" strokeWidth="2.5" />

          {/* Tall Glass of Sweet Iced Tea (Es Teh Manis) Beside Plate */}
          <g transform="translate(155, -75)">
            <polygon points="0,0 74,0 64,122 10,122" fill="rgba(255,255,255,0.85)" stroke="#475569" strokeWidth="3.5" />
            <polygon points="5,22 69,22 61,118 13,118" fill="#b45309" opacity="0.9" />
            <rect x="18" y="34" width="18" height="18" rx="3" fill="#e0f2fe" opacity="0.7" />
            <rect x="40" y="42" width="16" height="16" rx="3" fill="#e0f2fe" opacity="0.7" />
            <line x1="56" y1="-26" x2="36" y2="108" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
          </g>

          {/* Compact Meal Tag Below Plate (Generous horizontal padding) */}
          <rect x="-270" y="102" width="540" height="44" rx="22" fill="rgba(15, 23, 42, 0.92)" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="0" y="129" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#fde68a">
            🍛 NASI PORSI BESAR + MINUMAN MANIS (KARBO SEDERHANA)
          </text>
        </g>

        {/* 4. Dark Wood Canteen Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#291305" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#451a03" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="KARBOHIDRAT & LONJAKAN INSULIN"
          line1="Makanan Tinggi Karbohidrat Sederhana Memicu Lonjakan Gula Darah"
          line2="Hormon Insulin Mempermudah Asam Amino Triptofan Masuk ke Otak"
          line3="Fisiologi Pencernaan • Pemicu Awal Rasa Mengantuk Siang"
          popScale={cardPop}
        />
      </svg>

      {/* Character Seated Enjoying Lunch Behind Foreground Wooden Canteen Table */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      {/* FOREGROUND WOODEN CANTEEN TABLE (Natural Occlusion @ tableY = 1435) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={120} width={840} tableY={1435}>
          {/* Plate & Spoon-Fork Setting on Desk */}
          <ellipse cx="420" cy="-6" rx="75" ry="14" fill="#f8fafc" stroke="#94a3b8" strokeWidth="3" />
          <rect x="520" y="-12" width="44" height="8" rx="3" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: TRIPTOFAN DI OTAK -> SEROTONIN & MELATONIN (1306..1615)
// ----------------------------------------------------------------------------
const Scene3SerotoninMelatonin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Tryptophan traveling up into brain and converting to Serotonin & Melatonin
  const chemFlow = (frame * 5) % 180;
  const glowPulse = 0.65 + 0.35 * Math.sin(frame * 0.16);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="brainBioBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>

          <radialGradient id="melatoninGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.65" />
            <stop offset="60%" stopColor="#6366f1" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#090d16" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. Serene Deep-Indigo Neuroscience Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#brainBioBg)" />
        <rect x="0" y="1225" width={VIDEO_WIDTH} height="335" fill="#451a03" opacity="0.45" />
        <line x1="0" y1="1225" x2={VIDEO_WIDTH} y2="1225" stroke="#92400e" strokeWidth="5" />

        {/* 2. ORGANIC ILLUSTRATED HUMAN BRAIN WITH LIVE BIOCHEMICAL CONVERSION (Y = 475..985) */}
        <g id="brainSerotoninMelatonin">
          <circle cx="540" cy="740" r="245" fill="url(#melatoninGlow)" opacity={glowPulse} />

          {/* Organic Brain Silhouette */}
          <path
            d="M 270 760 C 245 655 315 555 430 550 C 480 515 585 510 655 545 C 770 550 840 645 815 760 C 820 845 750 925 650 915 C 600 945 520 940 475 900 C 375 920 265 860 270 760 Z"
            fill="rgba(15, 23, 42, 0.9)"
            stroke="#818cf8"
            strokeWidth="5"
          />

          {/* Step 1 Node (Left): Asam Amino Triptofan Entering Brain */}
          <g transform="translate(365, 740)">
            <circle cx="0" cy="0" r="46" fill="#581c87" stroke="#c084fc" strokeWidth="4" />
            <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#f3e8ff">
              TRIPTOFAN
            </text>
            <text x="0" y="16" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="800" fill="#d8b4fe">
              Asam Amino
            </text>
          </g>

          {/* Animated Biochemical Pathway Arrow -> Serotonin */}
          <line x1="415" y1="740" x2="485" y2="740" stroke="#c084fc" strokeWidth="5" strokeDasharray="12 8" strokeDashoffset={-chemFlow} />
          <polygon points="492,740 476,731 476,749" fill="#c084fc" />

          {/* Step 2 Node (Center): SEROTONIN (Rasa Tenang & Nyaman) */}
          <g transform="translate(540, 740)">
            <circle cx="0" cy="0" r="48" fill="#065f46" stroke="#4ade80" strokeWidth="4" />
            <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#dcfce7">
              SEROTONIN
            </text>
            <text x="0" y="16" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="800" fill="#86efac">
              Rasa Nyaman
            </text>
          </g>

          {/* Animated Biochemical Pathway Arrow -> Melatonin */}
          <line x1="592" y1="740" x2="662" y2="740" stroke="#818cf8" strokeWidth="5" strokeDasharray="12 8" strokeDashoffset={-chemFlow} />
          <polygon points="670,740 654,731 654,749" fill="#818cf8" />

          {/* Step 3 Node (Right): MELATONIN (Hormon Kantuk!) */}
          <g transform="translate(722, 740)">
            <circle cx="0" cy="0" r="52" fill="#312e81" stroke="#facc15" strokeWidth="4.5" />
            <text x="0" y="-10" textAnchor="middle" fontSize="22">🌙</text>
            <text x="0" y="12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fef08a">
              MELATONIN
            </text>
            <text x="0" y="29" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="10" fontWeight="800" fill="#c7d2fe">
              Hormon Kantuk
            </text>
          </g>
        </g>

        {/* Compact Summary Pill Below Brain (@ Y = 1005, generous horizontal padding) */}
        <g transform="translate(540, 1005)">
          <rect x="-345" y="-26" width="690" height="54" rx="27" fill="rgba(15, 23, 42, 0.94)" stroke="#c084fc" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#e9d5ff">
            🧬 TRIPTOFAN → 🌿 SEROTONIN (NYAMAN) → 🌙 MELATONIN (MENGANTUK)
          </text>
        </g>

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="SEROTONIN & MELATONIN DI OTAK"
          line1="Triptofan di Otak Diubah Menjadi Serotonin yang Menenangkan"
          line2="Lalu Berubah Jadi Melatonin, Hormon Pengatur Rasa Kantuk"
          line3="Biokimia Tubuh • Mengapa Tubuh Mendadak Ingin Terlelap"
          popScale={cardPop}
        />
      </svg>

      {/* Character Feeling Sleepy Behind Office Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="idle" hideProps />
      </div>

      {/* Foreground Desk */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f" />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: RITME SIRKADIAN ALAMI & AFTERNOON SLUMP (1615..1925)
// ----------------------------------------------------------------------------
const Scene4RitmeSirkadian: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Pulsing marker highlighting the 13:00-15:00 Afternoon Slump dip on the Circadian Wave
  const slumpPulse = 1 + Math.sin(frame * 0.2) * 0.12;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          {/* Full-Day Horizon Sky transitioning from Bright Morning -> Warm Afternoon -> Deep Night */}
          <linearGradient id="circadianSkyGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="48%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>

          <linearGradient id="circadianCurveGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="48%" stopColor="#facc15" />
            <stop offset="68%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
        </defs>

        {/* 1. Full-Canvas Panoramic 24-Hour Circadian Horizon Sky Behind Office Window */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#circadianSkyGrad)" />
        {/* Dark Translucent Overlay for High Readability of Circadian Wave */}
        <rect x="0" y="405" width={VIDEO_WIDTH} height="680" fill="rgba(15, 23, 42, 0.58)" />

        {/* 2. LIVING 24-HOUR HUMAN CIRCADIAN ALERTNESS CURVE (NO PowerPoint Box!) */}
        <g id="circadianAlertnessWave">
          {/* Baseline Time Axis (08:00 -> 14:00 -> 17:00 -> 22:00) */}
          <line x1="75" y1="935" x2="1005" y2="935" stroke="rgba(255,255,255,0.35)" strokeWidth="3" strokeDasharray="8 6" />
          {[
            { x: 165, time: "08:00 PAGI ☀️" },
            { x: 485, time: "13:00–15:00 😴" },
            { x: 745, time: "17:00 SORE 🌤️" },
            { x: 945, time: "22:00 MALAM 🌙" },
          ].map((t, idx) => (
            <text
              key={`tm-${idx}`}
              x={t.x}
              y="970"
              textAnchor="middle"
              fontFamily="Plus Jakarta Sans"
              fontSize="14"
              fontWeight="900"
              fill={idx === 1 ? "#facc15" : "#e2e8f0"}
            >
              {t.time}
            </text>
          ))}

          {/* Smooth Natural Circadian Energy Wave: High Morning -> Dip @ 13:00-15:00 -> Slight Rise -> Deep Night */}
          <path
            d="M 85 740 C 165 530 285 520 365 655 C 430 765 460 845 505 845 C 565 845 635 660 745 660 C 845 660 915 805 995 905"
            fill="none"
            stroke="url(#circadianCurveGrad)"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* Morning Peak Node */}
          <circle cx="220" cy="572" r="14" fill="#4ade80" stroke="#ffffff" strokeWidth="3.5" />
          <g transform="translate(220, 512)">
            <rect x="-110" y="-20" width="220" height="38" rx="19" fill="rgba(15, 23, 42, 0.9)" stroke="#4ade80" strokeWidth="2" />
            <text x="0" y="5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#4ade80">
              PUNCAK FOKUS PAGI
            </text>
          </g>

          {/* HIGHLIGHTED AFTERNOON SLUMP DIP NODE (13:00 - 15:00) */}
          <g transform="translate(495, 845)">
            <circle cx="0" cy="0" r={38 * slumpPulse} fill="#facc15" opacity="0.28" />
            <circle cx="0" cy="0" r="18" fill="#ef4444" stroke="#facc15" strokeWidth="4.5" />
            {/* Callout Pill Pointing Cleanly Above the Dip */}
            <g transform="translate(0, -108)">
              <rect x="-195" y="-30" width="390" height="62" rx="14" fill="rgba(127, 29, 29, 0.94)" stroke="#facc15" strokeWidth="3" />
              <text x="0" y="-5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
                ⬇️ AFTERNOON SLUMP (13:00–15:00)
              </text>
              <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#fecaca">
                Penurunan Kewaspadaan Alami Jam Biologis Manusia
              </text>
            </g>
          </g>
        </g>

        {/* Lower Office Terrace Wall Frame */}
        <rect x="0" y="1085" width={VIDEO_WIDTH} height="475" fill="#fef3c7" stroke="#78350f" strokeWidth="6" />

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#291305" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#451a03" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="RITME SIRKADIAN & AFTERNOON SLUMP"
          line1="Jam Biologis Alami Manusia Mengalami Penurunan di Awal Sore"
          line2="Antara Pukul 13:00–15:00 Kewaspadaan Tubuh Turun Secara Alami"
          line3="Kronobiologi • Sinyal Alami Tubuh Meminta Jeda Sejenak"
          popScale={cardPop}
        />
      </svg>

      {/* Character Sitting Behind Desk with Water Glass */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="idle" hideProps />
      </div>

      {/* Foreground Wooden Desk */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={120} width={840} tableY={1435}>
          {/* Glass of Clear Water on Desk */}
          <g transform="translate(650, -64)">
            <polygon points="8,0 50,0 45,64 13,64" fill="rgba(224, 242, 254, 0.85)" stroke="#0284c7" strokeWidth="3" />
            <polygon points="11,20 47,20 44,62 14,62" fill="#38bdf8" opacity="0.65" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: BUKAN MALAS — TIPS SEGAR SEPANJANG SORE (1925..2406)
// ----------------------------------------------------------------------------
const Scene5TipsSegarSore: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Refreshed character taking a brisk 5-10 minute walk along the sunlit park path!
  const walkX = interpolate(frame, [0, 481], [220, 660], { extrapolateRight: "clamp" });
  const leafSway = Math.sin(frame * 0.08) * 5;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="freshParkSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="55%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
        </defs>

        {/* 1. Full-Canvas Radiant Sunlit Afternoon Park Outside Office */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1450" fill="url(#freshParkSky)" />
        <circle cx="885" cy="525" r="78" fill="#fef08a" opacity="0.88" />
        <ellipse cx="265" cy="505" rx="165" ry="36" fill="#ffffff" opacity="0.6" />

        {/* Modern Indonesian Office Building Facade in Soft Background */}
        <rect x="70" y="880" width="380" height="460" rx="8" fill="#e2e8f0" stroke="#64748b" strokeWidth="4" />
        {[0, 1, 2].map((row) => (
          <g key={`owin-${row}`}>
            <rect x="105" y={935 + row * 110} width="85" height="65" rx="4" fill="#38bdf8" opacity="0.7" />
            <rect x="215" y={935 + row * 110} width="85" height="65" rx="4" fill="#38bdf8" opacity="0.7" />
            <rect x="325" y={935 + row * 110} width="85" height="65" rx="4" fill="#38bdf8" opacity="0.7" />
          </g>
        ))}

        {/* Lush Swaying Green Park Trees & Lawns */}
        <g transform={`translate(765, 1185) rotate(${leafSway * 0.5})`}>
          <rect x="-14" y="0" width="28" height="175" fill="#78350f" />
          <circle cx="0" cy="-35" r="115" fill="#15803d" stroke="#14532d" strokeWidth="3.5" />
          <circle cx="-65" cy="12" r="78" fill="#16a34a" />
          <circle cx="65" cy="8" r="82" fill="#22c55e" />
        </g>
        <g transform={`translate(985, 1210) rotate(${-leafSway * 0.5})`}>
          <rect x="-12" y="0" width="24" height="145" fill="#78350f" />
          <circle cx="0" cy="-28" r="95" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
        </g>

        {/* Sunlit Park Lawn */}
        <rect x="0" y="1325" width={VIDEO_WIDTH} height="135" fill="#16a34a" />

        {/* 2. THREE FLOATING WELLNESS TIP BUBBLES IN THE SUNLIT SKY (Compact & Clean!) */}
        {[
          { y: 540, icon: "🥗", title: "1. Porsi Seimbang", desc: "Tambahkan sayur, serat & protein bersama nasi", stroke: "#4ade80" },
          { y: 660, icon: "💧", title: "2. Perbanyak Air Putih", desc: "Hindari minuman terlalu manis agar gula stabil", stroke: "#38bdf8" },
          { y: 780, icon: "🚶", title: "3. Jalan Ringan 5–10 Menit", desc: "Bantu pencernaan & segarkan aliran oksigen otak", stroke: "#facc15" },
        ].map((tip, i) => {
          const tipPop = spring({ frame: Math.max(0, frame - 15 - i * 16), fps, config: { damping: 14 } });
          return (
            <g key={`tip-${i}`} transform={`translate(540, ${tip.y}) scale(${tipPop})`}>
              <rect x="-320" y="-44" width="640" height="88" rx="44" fill="rgba(15, 23, 42, 0.92)" stroke={tip.stroke} strokeWidth="3.5" />
              <circle cx="-264" cy="0" r="30" fill="rgba(255,255,255,0.12)" />
              <text x="-264" y="11" textAnchor="middle" fontSize="30">{tip.icon}</text>
              <text x="-215" y="-6" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill={tip.stroke}>
                {tip.title}
              </text>
              <text x="-215" y="20" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#e2e8f0">
                {tip.desc}
              </text>
            </g>
          );
        })}

        {/* 3. Paved Park Walkway & Dark Contrast Foreground Road (Y = 1445..1920) */}
        <rect x="0" y="1445" width={VIDEO_WIDTH} height="190" fill="#d6d3d1" stroke="#78716c" strokeWidth="3" />
        {/* Dark Base Road Strip for Razor-Sharp DedaunSubtitle Readability */}
        <rect x="0" y="1635" width={VIDEO_WIDTH} height="285" fill="#0f172a" />
        {Array.from({ length: 18 }).map((_, i) => (
          <rect key={`pcb-${i}`} x={i * 60} y="1628" width="60" height="16" fill={i % 2 === 0 ? "#f8fafc" : "#1e293b"} stroke="#334155" strokeWidth="1.5" />
        ))}

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="BUKAN TANDA ANDA MALAS"
          line1="Seimbangkan Karbohidrat dengan Sayur, Protein & Air Putih"
          line2="Berjalan Ringan 5–10 Menit Kembalikan Kesegaran Sore Hari"
          line3="Tips Kesehatan Harian • Kenali Ritme Tubuh, Kerja Lebih Bugar"
          popScale={cardPop}
        />
      </svg>

      {/* Refreshed Character Walking Briskly Forward Along Sunlit Park Walkway! */}
      <div
        style={{
          position: "absolute",
          left: walkX,
          top: 1210,
          zIndex: 25,
        }}
      >
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="walk" hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (Dedaun Style / Negeri Dongeng)
// ----------------------------------------------------------------------------
export const MengantukMakanSiangExplainer: React.FC = () => {
  return (
    <DedaunSceneShell
      narrationFile="audio/mengantuk_makan_siang_narasi.mp3"
      subtitleWords={subtitlesData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="BIOLOGI & FISIOLOGI TUBUH"
      badgeTitle="KENAPA NGANTUK USAI MAKAN?"
      bgmVolume={0.14}
      sfxLayer={
        <>
          {/* Scene 1: 13:00 clock cue */}
          <SceneSfxCue from={30} sfx="stamp" volume={0.34} />

          {/* Scene 2: Glucose/insulin surge chime */}
          <SceneSfxCue from={SCENE_2_START + 40} sfx="stamp" volume={0.38} />

          {/* Scene 3: Brain Serotonin -> Melatonin biochemical chime */}
          <SceneSfxCue from={SCENE_3_START + 35} sfx="stamp" volume={0.38} />

          {/* Scene 4: Afternoon slump circadian dip cue */}
          <SceneSfxCue from={SCENE_4_START + 30} sfx="stamp" volume={0.36} />

          {/* Scene 5: Fresh sunlit afternoon wellness tips chime */}
          <SceneSfxCue from={SCENE_5_START + 20} sfx="stamp" volume={0.4} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped cleanly in <Sequence> for exact local frame sync */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1JamSatuSiang />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2LonjakanInsulin />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3SerotoninMelatonin />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4RitmeSirkadian />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5TipsSegarSore />
      </Sequence>
    </DedaunSceneShell>
  );
};
