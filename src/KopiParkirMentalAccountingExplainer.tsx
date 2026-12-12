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
import subtitlesData from "../content/kopi-vs-parkir-mental-accounting/subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.totalFrames; // 2179 frames (72.63s)

// Exact narration pause midpoints locked from content/kopi-vs-parkir-mental-accounting/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 179; // 0..179: Kafe Estetik — Santai Bayar Es Kopi Rp40.000
const SCENE_2_START = 179;
const SCENE_2_DUR = 497; // 179..676: Parkiran Depan — Tarif Naik Rp1.000 Langsung Kesal!
const SCENE_3_START = 676;
const SCENE_3_DUR = 455; // 676..1131: Mental Accounting — Kotak-Kotak Emosional di Otak
const SCENE_4_START = 1131;
const SCENE_4_DUR = 653; // 1131..1784: Pain of Paying — Dopamin Hadiah vs Friction Cost
const SCENE_5_START = 1784;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 1784..2179: Bijak Kelola Dompet & Kepala Dingin

// ----------------------------------------------------------------------------
// SCENE 1: KAFE ESTETIK — SANTAI BAYAR ES KOPI RP40.000 (0..179)
// ----------------------------------------------------------------------------
const Scene1KafeEstetik: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const qrisPop = spring({ frame: Math.max(0, frame - 28), fps, config: { damping: 12, stiffness: 130 } });
  const sparkleFloat = Math.sin(frame * 0.14) * 8;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="cafeWallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fed7aa" />
          </linearGradient>

          <radialGradient id="edisonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. Full-Canvas Cozy Aesthetic Indonesian Coffee Shop Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#cafeWallGrad)" />
        {/* Warm Brick Accent Wall Stripes */}
        {[120, 340, 560, 780, 980].map((wx, i) => (
          <line key={`cw-${i}`} x1={wx} y1="0" x2={wx} y2="1560" stroke="#d97706" strokeWidth="2.5" opacity="0.16" />
        ))}

        {/* Hanging Warm Edison Cafe Lamps */}
        {[240, 540, 840].map((lx, i) => (
          <g key={`ed-${i}`} transform={`translate(${lx}, 420)`}>
            <line x1="0" y1="-20" x2="0" y2="80" stroke="#1e293b" strokeWidth="4" />
            <circle cx="0" cy="105" r="78" fill="url(#edisonGlow)" />
            <path d="M -28 96 Q 0 70 28 96 Z" fill="#1e293b" />
            <circle cx="0" cy="104" r="14" fill="#fef08a" stroke="#d97706" strokeWidth="2.5" />
          </g>
        ))}

        {/* Aesthetic Cafe Chalkboard Menu on Back Wall (X = 110..560, Y = 580..875) */}
        <g transform="translate(105, 585)">
          <rect x="0" y="0" width="435" height="270" rx="14" fill="#1e293b" stroke="#78350f" strokeWidth="9" />
          <text x="217" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fef08a" letterSpacing="2">
            ☕ MENU KOPI SENJA
          </text>
          <line x1="34" y1="68" x2="401" y2="68" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
          <text x="38" y="114" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#f8fafc">
            Es Kopi Susu Aren
          </text>
          <text x="396" y="114" textAnchor="end" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#4ade80">
            Rp40.000
          </text>
          <text x="38" y="162" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#f8fafc">
            Caramel Macchiato
          </text>
          <text x="396" y="162" textAnchor="end" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde68a">
            Rp45.000
          </text>
          <text x="38" y="210" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#f8fafc">
            Matcha Oat Latte
          </text>
          <text x="396" y="210" textAnchor="end" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde68a">
            Rp42.000
          </text>
        </g>

        {/* Warm Wooden Cafe Wainscoting Along Lower Wall */}
        <rect x="0" y="1165" width={VIDEO_WIDTH} height="395" fill="#92400e" opacity="0.24" />
        <line x1="0" y1="1165" x2={VIDEO_WIDTH} y2="1165" stroke="#b45309" strokeWidth="6" opacity="0.5" />

        {/* Wooden Floating Wall Shelf with Potted Indoor Monstera & Coffee Bean Jar on Right */}
        <g transform="translate(650, 755)">
          {/* Shelf Plank & Brackets */}
          <rect x="-15" y="175" width="365" height="18" rx="5" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="25" y="193" width="14" height="32" fill="#451a03" />
          <rect x="295" y="193" width="14" height="32" fill="#451a03" />
          {/* Coffee Bean Canister on Left of Shelf */}
          <rect x="35" y="96" width="64" height="79" rx="10" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="43" y="84" width="48" height="14" rx="4" fill="#d97706" stroke="#451a03" strokeWidth="2.5" />
          <rect x="45" y="122" width="44" height="24" rx="4" fill="#fef3c7" />
          <text x="67" y="139" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#78350f">
            ARABIKA
          </text>
          {/* Potted Monstera Grounded on Shelf */}
          <g transform="translate(185, 0)">
            <polygon points="18,85 112,85 98,175 32,175" fill="#c2410c" stroke="#7c2d12" strokeWidth="3.5" />
            <ellipse cx="65" cy="48" rx="58" ry="48" fill="#15803d" stroke="#14532d" strokeWidth="3" />
            <ellipse cx="22" cy="68" rx="40" ry="32" fill="#16a34a" />
            <ellipse cx="105" cy="66" rx="42" ry="34" fill="#22c55e" />
          </g>
        </g>

        {/* 2. HAPPY FLOATING PAYMENT BADGE ("RP40.000 LUNAS TANPA BERKEDIP!") */}
        <g transform={`translate(765, ${660 + sparkleFloat}) scale(${qrisPop})`}>
          <rect x="-210" y="-56" width="420" height="114" rx="20" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="4" />
          <text x="0" y="-14" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#4ade80">
            ✓ BAYAR RP40.000 LUNAS!
          </text>
          <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#fef08a">
            "Wajar kok, buat self-reward! ✨"
          </text>
        </g>

        {/* 3. Dark Wood Cafe Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#291305" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#451a03" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="SANTAI BAYAR KOPI RP40.000"
          line1="Membayar Puluhan Ribu untuk Segelas Kopi Kafe Terasa Wajar"
          line2="Tanpa Berpikir Panjang, Hati Malah Merasa Senang & Puas"
          line3="Realita Gaya Hidup • Ketika Pengeluaran Terasa Seperti Hadiah"
          popScale={cardPop}
        />
      </svg>

      {/* Happy Character Sitting Behind Aesthetic Wooden Cafe Bar */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      {/* FOREGROUND WOODEN CAFE BAR WITH ICED COFFEE CUP & QRIS STAND (tableY = 1435) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={100} width={880} tableY={1435}>
          {/* Aesthetic Plastic Cup of Iced Coffee Latte on Left */}
          <g transform="translate(155, -86)">
            <polygon points="8,14 66,14 58,86 16,86" fill="rgba(255,255,255,0.88)" stroke="#475569" strokeWidth="3" />
            <polygon points="12,34 62,34 56,84 18,84" fill="#92400e" />
            <polygon points="12,34 62,34 60,52 14,52" fill="#fef3c7" opacity="0.9" />
            {/* Dome Lid & Straw */}
            <path d="M 6 14 Q 37 -10 68 14 Z" fill="rgba(224,242,254,0.65)" stroke="#475569" strokeWidth="2.5" />
            <line x1="37" y1="-22" x2="37" y2="75" stroke="#15803d" strokeWidth="6" strokeLinecap="round" />
          </g>

          {/* Acrylic QRIS Payment Stand on Right */}
          <g transform="translate(650, -96)">
            <rect x="0" y="0" width="84" height="92" rx="8" fill="#ffffff" stroke="#0f172a" strokeWidth="3.5" />
            <rect x="14" y="18" width="56" height="56" rx="4" fill="#0f172a" />
            <rect x="22" y="26" width="16" height="16" fill="#ffffff" />
            <rect x="46" y="26" width="16" height="16" fill="#ffffff" />
            <rect x="22" y="50" width="16" height="16" fill="#ffffff" />
            <rect x="46" y="50" width="14" height="14" fill="#4ade80" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: PARKIRAN DEPAN — TARIF NAIK RP1.000 LANGSUNG KESAL! (179..676)
// ----------------------------------------------------------------------------
const Scene2ParkirNaikSeribu: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Passing street motorcycle moving strictly FORWARD Left -> Right!
  const motoX = interpolate(frame, [20, 340], [-320, 1280], { extrapolateRight: "clamp" });
  const wheelRot = (frame * 18) % 360; // Positive clockwise = forward right
  const shakeX = Math.sin(frame * 0.45) * 3.5;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="parkingSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="60%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
        </defs>

        {/* 1. Full-Canvas Indonesian Storefront & Roadside Parking Lot */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1350" fill="url(#parkingSkyGrad)" />

        {/* Cafe Storefront Facade & Striped Awning Behind Parking Area */}
        <rect x="0" y="880" width={VIDEO_WIDTH} height="480" fill="#fef3c7" stroke="#94a3b8" strokeWidth="3" />
        {/* Striped Cafe Awning */}
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={`aw-${i}`} x={i * 90} y="880" width="90" height="62" fill={i % 2 === 0 ? "#b45309" : "#fef9c3"} stroke="#78350f" strokeWidth="2.5" />
        ))}
        {/* Storefront Glass Windows */}
        <rect x="85" y="1000" width="290" height="260" rx="6" fill="#bae6fd" stroke="#475569" strokeWidth="4" opacity="0.7" />
        <rect x="695" y="1000" width="290" height="260" rx="6" fill="#bae6fd" stroke="#475569" strokeWidth="4" opacity="0.7" />

        {/* 2. ICONIC INDONESIAN BLUE PARKING SIGN & "+RP1.000!" HIKE ALERT */}
        <g id="indonesianParkingSign" transform="translate(200, 680)">
          {/* Metal Sign Pole firmly grounded on sidewalk */}
          <rect x="-8" y="80" width="16" height="685" fill="#64748b" stroke="#1e293b" strokeWidth="3" />
          {/* Blue Square "P" Parking Sign */}
          <rect x="-64" y="-64" width="128" height="128" rx="14" fill="#0284c7" stroke="#ffffff" strokeWidth="7" />
          <text x="0" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="92" fontWeight="900" fill="#ffffff">
            P
          </text>
          {/* Price Hike Sub-Sign Hanging Underneath (Generous Width) */}
          <g transform={`translate(${shakeX}, 115)`}>
            <rect x="-140" y="-36" width="280" height="76" rx="12" fill="#7f1d1d" stroke="#ef4444" strokeWidth="4" />
            <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fecaca" textDecoration="line-through">
              Rp2.000
            </text>
            <text x="0" y="24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#facc15">
              Rp3.000 (+Rp1.000!)
            </text>
          </g>
        </g>

        {/* Mathematical Absurdity Comparison Floating Right (@ Y = 640) */}
        <g transform="translate(745, 645)">
          <rect x="-240" y="-82" width="480" height="166" rx="20" fill="rgba(15, 23, 42, 0.94)" stroke="#ef4444" strokeWidth="4" />
          <text x="0" y="-42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#facc15">
            PARADOKS EMOSI KEUANGAN 😠
          </text>
          <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#4ade80">
            Kopi Rp40.000 → Santai &amp; Senyum 😊
          </text>
          <text x="0" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#f87171">
            Parkir +Rp1.000 → Langsung Kesal! 😤
          </text>
          <text x="0" y="66" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#cbd5e1">
            Padahal Rp1.000 adalah 40× lebih kecil dari Rp40.000!
          </text>
        </g>

        {/* 3. Concrete Parking Lot Pavement (Y = 1350..1635) */}
        <rect x="0" y="1350" width={VIDEO_WIDTH} height="285" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />
        {/* White Painted Parking Bay Stripes */}
        <line x1="120" y1="1380" x2="80" y2="1615" stroke="#ffffff" strokeWidth="8" opacity="0.8" />
        <line x1="940" y1="1380" x2="980" y2="1615" stroke="#ffffff" strokeWidth="8" opacity="0.8" />

        {/* Parked Scooter in Storefront Parking Bay (Right Side) */}
        <g id="parkedScooter" transform="translate(690, 1410)">
          <ellipse cx="95" cy="96" rx="82" ry="10" fill="rgba(15,23,42,0.28)" />
          <path d="M 30 74 L 68 74 L 96 48 L 138 48 L 154 74" fill="none" stroke="#334155" strokeWidth="7" />
          <polygon points="72,48 122,48 110,78 62,78" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
          <rect x="44" y="42" width="52" height="13" rx="6" fill="#1e293b" />
          <circle cx="34" cy="78" r="21" fill="#0f172a" stroke="#94a3b8" strokeWidth="4" />
          <circle cx="152" cy="78" r="21" fill="#0f172a" stroke="#94a3b8" strokeWidth="4" />
          {/* Parking Ticket Tag Floating Above Scooter */}
          <g transform="translate(88, -14)">
            <rect x="-56" y="-22" width="112" height="34" rx="8" fill="#fef08a" stroke="#b45309" strokeWidth="2.5" />
            <text x="0" y="1" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#7f1d1d">
              KARCIS Rp3RB
            </text>
          </g>
        </g>

        {/* 4. FOREGROUND ASPHALT STREET & BLACK-WHITE CURB (Y = 1635..1920) */}
        <rect x="0" y="1635" width={VIDEO_WIDTH} height="285" fill="#0f172a" />
        {Array.from({ length: 18 }).map((_, i) => (
          <rect key={`pkc-${i}`} x={i * 60} y="1628" width="60" height="16" fill={i % 2 === 0 ? "#f8fafc" : "#1e293b"} stroke="#334155" strokeWidth="1.5" />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={`pkr-${i}`} x={i * 175 + 25} y="1775" width="95" height="10" rx="4" fill="#facc15" opacity="0.65" />
        ))}

        {/* Forward-Moving Street Motorcycle + Helmeted Rider Gliding Left -> Right */}
        <g id="passingStreetMoto" transform={`translate(${motoX}, 1625)`}>
          <ellipse cx="95" cy="94" rx="85" ry="9" fill="rgba(0,0,0,0.45)" />
          {/* Rider Jacket & Helmet */}
          <path d="M 76 16 Q 98 14 114 48 L 80 54 Z" fill="#16a34a" stroke="#14532d" strokeWidth="2.5" />
          <line x1="104" y1="28" x2="136" y2="38" stroke="#15803d" strokeWidth="7" strokeLinecap="round" />
          <circle cx="90" cy="4" r="15" fill="#f8fafc" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="96" y="-2" width="11" height="8" rx="3" fill="#0f172a" />
          {/* Motorcycle Body & Frame */}
          <path d="M 28 72 L 62 72 L 96 48 L 138 48 L 160 72" fill="none" stroke="#334155" strokeWidth="7" />
          <polygon points="78,48 124,48 112,78 68,78" fill="#0284c7" stroke="#0c4a6e" strokeWidth="2.5" />
          {/* Headlight facing right */}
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
          title="PARKIR NAIK RP1.000 BIKIN KESAL"
          line1="Keluar dari Kafe, Tarif Parkir Naik Seribu Langsung Bikin Emosi"
          line2="Nominal 40× Lebih Kecil Justru Terasa Jauh Lebih Menyakitkan"
          line3="Kontras Perilaku • Mengapa Logika Matematika Kalah oleh Emosi?"
          popScale={cardPop}
        />
      </svg>

      {/* Shocked Character Standing on Parking Pavement Facing Attendant */}
      <div style={{ position: "absolute", left: 395, top: 1185, zIndex: 25 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: MENTAL ACCOUNTING — KOTAK-KOTAK EMOSIONAL DI OTAK (676..1131)
// ----------------------------------------------------------------------------
const Scene3MentalAccounting: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Animated Rupiah coins sorting into left (reward) vs right (cost) mental compartments
  const coinCycle = (frame * 3.5) % 120;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="mentalBgGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        {/* 1. Twilight Living Room Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#mentalBgGrad)" />
        <rect x="0" y="1225" width={VIDEO_WIDTH} height="335" fill="#451a03" opacity="0.45" />
        <line x1="0" y1="1225" x2={VIDEO_WIDTH} y2="1225" stroke="#92400e" strokeWidth="5" />

        {/* 2. ORGANIC HUMAN BRAIN DIVIDED INTO MENTAL ACCOUNTING ENVELOPES (Y = 475..985) */}
        <g id="mentalAccountingBrain">
          {/* Organic Brain Silhouette */}
          <path
            d="M 245 760 C 220 650 295 545 420 540 C 475 505 595 500 665 538 C 785 542 860 640 835 760 C 840 850 765 935 660 925 C 605 955 515 950 470 910 C 365 930 240 865 245 760 Z"
            fill="rgba(15, 23, 42, 0.92)"
            stroke="#38bdf8"
            strokeWidth="5"
          />
          {/* Mental Divider Wall Splitting the Brain's Money Buckets */}
          <line x1="540" y1="525" x2="540" y2="935" stroke="#facc15" strokeWidth="4" strokeDasharray="12 8" />

          {/* LEFT MENTAL COMPARTMENT: POS HADIAH & GAYA HIDUP */}
          <g transform="translate(390, 745)">
            <rect x="-118" y="-92" width="236" height="184" rx="18" fill="rgba(6, 95, 70, 0.85)" stroke="#4ade80" strokeWidth="4" />
            <text x="0" y="-44" textAnchor="middle" fontSize="34">🎁</text>
            <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
              POS HADIAH
            </text>
            <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#dcfce7">
              Kopi • Hiburan • Gaya Hidup
            </text>
            <text x="0" y="56" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fef08a">
              Rp40.000 ✓
            </text>
          </g>

          {/* RIGHT MENTAL COMPARTMENT: POS BIAYA TAK TERDUGA */}
          <g transform="translate(690, 745)">
            <rect x="-118" y="-92" width="236" height="184" rx="18" fill="rgba(127, 29, 29, 0.88)" stroke="#ef4444" strokeWidth="4" />
            <text x="0" y="-44" textAnchor="middle" fontSize="34">🚧</text>
            <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#f87171">
              POS BIAYA WAJIB
            </text>
            <text x="0" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#fecaca">
              Parkir • Admin Transfer
            </text>
            <text x="0" y="56" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#facc15">
              +Rp1.000 😠
            </text>
          </g>

          {/* Animated Rupiah Coins Dropping into Separate Compartments */}
          <circle cx="390" cy={505 + coinCycle} r="15" fill="#facc15" stroke="#92400e" strokeWidth="3" opacity={interpolate(coinCycle, [0, 90, 120], [0.95, 0.9, 0])} />
          <circle cx="690" cy={505 + ((coinCycle + 60) % 120)} r="15" fill="#f87171" stroke="#7f1d1d" strokeWidth="3" opacity={interpolate((coinCycle + 60) % 120, [0, 90, 120], [0.95, 0.9, 0])} />
        </g>

        {/* Compact Attribution Pill Below Brain (Extra-Generous Padding @ Y = 1005) */}
        <g transform="translate(540, 1005)">
          <rect x="-425" y="-28" width="850" height="56" rx="28" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#facc15">
            🧠 MENTAL ACCOUNTING (RICHARD THALER) • UANG DIPISAH KE POS EMOSIONAL
          </text>
        </g>

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="MENTAL ACCOUNTING (AKUNTANSI MENTAL)"
          line1="Otak Tidak Memperlakukan Setiap Rupiah Secara Sama Rata"
          line2="Uang Diam-Diam Dipisahkan ke Amplop Emosional yang Berbeda"
          line3="Ekonomi Perilaku • Pos Hadiah Terasa Ringan, Pos Biaya Terasa Berat"
          popScale={cardPop}
        />
      </svg>

      {/* Character Thinking Behind Wooden Study Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="idle" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f">
          {/* Two Emotional Budget Envelopes on Desk */}
          <g transform="translate(95, -52)">
            <rect x="0" y="0" width="108" height="52" rx="8" fill="#065f46" stroke="#4ade80" strokeWidth="3" />
            <text x="54" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#dcfce7">
              POS HADIAH
            </text>
          </g>
          <g transform="translate(595, -52)">
            <rect x="0" y="0" width="108" height="52" rx="8" fill="#7f1d1d" stroke="#ef4444" strokeWidth="3" />
            <text x="54" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fecaca">
              POS BIAYA
            </text>
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: PAIN OF PAYING — DOPAMIN HADIAH VS FRICTION COST (1131..1784)
// ----------------------------------------------------------------------------
const Scene4PainOfPaying: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Emotional balance scale tips sharply downward toward the Friction Cost side!
  const tiltDeg = interpolate(frame, [20, 140], [0, 14], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="painScaleBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>
        </defs>

        {/* 1. Deep Atmospheric Psychology Study Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#painScaleBg)" />
        {/* Subtle Warm Evening Wall Glow & Wainscoting */}
        <circle cx="540" cy="820" r="340" fill="#6366f1" opacity="0.14" />
        <rect x="0" y="1210" width={VIDEO_WIDTH} height="350" fill="#451a03" opacity="0.46" />
        <line x1="0" y1="1210" x2={VIDEO_WIDTH} y2="1210" stroke="#92400e" strokeWidth="5" />

        {/* 2. LIVE EMOTIONAL "PAIN OF PAYING" BALANCE SCALE (Y = 540..1075, Zero Beam Overlap!) */}
        <g id="painOfPayingScale" transform="translate(540, 815)">
          {/* Sturdy Central Brass Fulcrum Pillar */}
          <polygon points="-45,215 45,215 14,-30 -14,-30" fill="#d97706" stroke="#78350f" strokeWidth="4" />
          <rect x="-115" y="210" width="230" height="24" rx="6" fill="#b45309" stroke="#451a03" strokeWidth="3.5" />

          {/* Tilting Scale Beam */}
          <g transform={`rotate(${tiltDeg})`}>
            <rect x="-345" y="-12" width="690" height="24" rx="10" fill="#facc15" stroke="#78350f" strokeWidth="4" />
            <circle cx="0" cy="0" r="22" fill="#fef08a" stroke="#78350f" strokeWidth="4" />

            {/* LEFT PAN (LIGHT & FLOATING UPWARD): KOPI RP40.000 + DOPAMIN! */}
            <g transform={`translate(-310, 12) rotate(${-tiltDeg})`}>
              <line x1="0" y1="0" x2="-65" y2="105" stroke="#cbd5e1" strokeWidth="3.5" />
              <line x1="0" y1="0" x2="65" y2="105" stroke="#cbd5e1" strokeWidth="3.5" />
              <path d="M -95 105 L 95 105 Q 0 140 -95 105 Z" fill="#4ade80" stroke="#14532d" strokeWidth="3.5" />
              {/* Coffee & Dopamine Sparkle Card Cleared Above Beam */}
              <line x1="0" y1="-16" x2="0" y2="-54" stroke="#4ade80" strokeWidth="3" strokeDasharray="5 4" />
              <rect x="-165" y="-172" width="306" height="118" rx="16" fill="rgba(6, 95, 70, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
              <text x="-12" y="-135" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef08a">
                ☕ KOPI RP40.000
              </text>
              <text x="-12" y="-105" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#dcfce7">
                + Dopamin &amp; Suasana Nyaman
              </text>
              <text x="-12" y="-73" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
                Pain of Paying: RINGAN ✨
              </text>
            </g>

            {/* RIGHT PAN (WEIGHED DOWN SHARPLY): FRICTION COST (+RP1.000 / ADMIN RP2.500)! */}
            <g transform={`translate(310, 12) rotate(${-tiltDeg})`}>
              <line x1="0" y1="0" x2="-65" y2="105" stroke="#cbd5e1" strokeWidth="3.5" />
              <line x1="0" y1="0" x2="65" y2="105" stroke="#cbd5e1" strokeWidth="3.5" />
              <path d="M -95 105 L 95 105 Q 0 140 -95 105 Z" fill="#ef4444" stroke="#7f1d1d" strokeWidth="3.5" />
              {/* Heavy Friction Cost Weight Card Raised High Above Tilted Beam */}
              <line x1="0" y1="-16" x2="0" y2="-76" stroke="#ef4444" strokeWidth="3" strokeDasharray="5 4" />
              <rect x="-132" y="-194" width="318" height="118" rx="16" fill="rgba(127, 29, 29, 0.95)" stroke="#ef4444" strokeWidth="4" />
              <text x="27" y="-157" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
                🅿️ PARKIR +RP1.000 / ADMIN
              </text>
              <text x="27" y="-127" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#fecaca">
                Friction Cost (Tanpa Nilai Tambah!)
              </text>
              <text x="27" y="-95" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#fca5a5">
                Pain of Paying: TAJAM &amp; KESAL! ⚡
              </text>
            </g>
          </g>
        </g>

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="PAIN OF PAYING & FRICTION COST"
          line1="Kopi Memberi Dopamin Sehingga Rasa Sakit Membayar Sangat Ringan"
          line2="Parkir & Biaya Admin Adalah Friction Cost Tanpa Nilai Tambah"
          line3="Psikologi Transaksi • Memicu Rasa Rugi Tajam Meski Nominal Kecil"
          popScale={cardPop}
        />
      </svg>

      {/* Character Observing the Balance Scale Behind Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f">
          {/* Coffee Cup on Left of Desk vs Parking Ticket + Coin on Right */}
          <g transform="translate(95, -62)">
            <polygon points="8,12 52,12 46,62 14,62" fill="#fef3c7" stroke="#78350f" strokeWidth="3" />
            <polygon points="10,28 50,28 45,60 15,60" fill="#92400e" />
            <line x1="30" y1="-10" x2="30" y2="54" stroke="#15803d" strokeWidth="5" strokeLinecap="round" />
          </g>
          <g transform="translate(610, -40)">
            <rect x="0" y="0" width="96" height="40" rx="6" fill="#fef08a" stroke="#dc2626" strokeWidth="3" />
            <text x="48" y="25" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#991b1b">
              +Rp1.000
            </text>
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: BIJAK KELOLA DOMPET & KEPALA DINGIN (1784..2179)
// ----------------------------------------------------------------------------
const Scene5BijakKelolaDompet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const leafSway = Math.sin(frame * 0.07) * 5;
  const glowPulse = 0.6 + 0.4 * Math.sin(frame * 0.14);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="wiseMorningWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="55%" stopColor="#fefae0" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>

          <linearGradient id="wiseWindowSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="70%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <clipPath id="wiseWindowClip">
            <rect x="8" y="8" width="299" height="414" rx="4" />
          </clipPath>
        </defs>

        {/* 1. Full-Canvas Sunlit Morning Home Study Room */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#wiseMorningWall)" />
        {/* Warm Morning Sunlight Diagonal Beam & Cozy Wooden Wainscoting */}
        <polygon points="685,495 1000,495 540,1560 120,1560" fill="#fef08a" opacity="0.24" />
        <rect x="0" y="1175" width={VIDEO_WIDTH} height="385" fill="#d97706" opacity="0.16" />
        <line x1="0" y1="1175" x2={VIDEO_WIDTH} y2="1175" stroke="#b45309" strokeWidth="5" opacity="0.45" />

        {/* Cozy Wooden Wall Shelf with Books & Plant on Left-Lower Wall */}
        <g transform="translate(85, 1020)">
          <rect x="0" y="70" width="380" height="16" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
          <rect x="28" y="12" width="26" height="58" rx="3" fill="#0284c7" stroke="#0c4a6e" strokeWidth="2" />
          <rect x="58" y="20" width="24" height="50" rx="3" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
          <rect x="86" y="8" width="28" height="62" rx="3" fill="#b45309" stroke="#78350f" strokeWidth="2" />
          {/* Small Potted Succulent */}
          <polygon points="282,36 334,36 326,70 290,70" fill="#c2410c" stroke="#7c2d12" strokeWidth="2.5" />
          <ellipse cx="308" cy="24" rx="28" ry="18" fill="#15803d" />
          <ellipse cx="308" cy="18" rx="18" ry="13" fill="#22c55e" />
        </g>

        {/* Open Morning Window on Right with Clipped Fresh Sky & Swaying Leaves */}
        <g transform="translate(680, 490)">
          <rect x="-10" y="-10" width="335" height="450" rx="8" fill="#92400e" stroke="#451a03" strokeWidth="5" />
          <rect x="8" y="8" width="299" height="414" rx="4" fill="url(#wiseWindowSky)" />
          <g clipPath="url(#wiseWindowClip)">
            <circle cx="235" cy="82" r="40" fill="#fef08a" />
            <g transform={`translate(95, 405) rotate(${leafSway})`}>
              <ellipse cx="0" cy="-65" rx="75" ry="92" fill="#16a34a" opacity="0.88" />
              <ellipse cx="95" cy="-35" rx="68" ry="80" fill="#22c55e" opacity="0.88" />
            </g>
          </g>
          <line x1="158" y1="8" x2="158" y2="422" stroke="#92400e" strokeWidth="6" />
          <line x1="8" y1="215" x2="307" y2="215" stroke="#92400e" strokeWidth="6" />
        </g>

        {/* 2. RADIANT FINANCIAL WISDOM EMBLEM FLOATING IN MORNING AIR (Left-Center) */}
        <g transform="translate(345, 725)">
          <circle cx="0" cy="0" r="108" fill="#fef08a" opacity={0.35 * glowPulse} />
          <circle cx="0" cy="0" r="76" fill="#0f172a" stroke="#facc15" strokeWidth="5" />
          <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#facc15">
            Rp1.000
          </text>
          <text x="0" y="24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            = SELALU SAMA
          </text>
        </g>

        <g transform="translate(345, 895)">
          <rect x="-260" y="-26" width="520" height="54" rx="27" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            ✨ TENANG DI SELISIH KECIL • BIJAK DI GAYA HIDUP
          </text>
        </g>

        {/* 3. Dark Wood Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#291305" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#451a03" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="BIJAK MENGELOLA AKUNTANSI MENTAL"
          line1="Tidak Mudah Emosi pada Selisih Kecil yang Tak Seberapa"
          line2="Sekaligus Lebih Sadar Mengendalikan Pengeluaran Gaya Hidup"
          line3="Kesadaran Finansial • Setiap Rupiah Punya Nilai yang Sama"
          popScale={cardPop}
        />
      </svg>

      {/* Calm, Smiling Character Behind Morning Desk */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      {/* FOREGROUND MORNING DESK WITH HOME COFFEE, BUDGET NOTEBOOK & SAVINGS JAR (tableY = 1435) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={110} width={860} tableY={1435}>
          {/* Home-Brewed Warm Coffee Mug on Left */}
          <g transform="translate(95, -42)">
            <path d="M 8 8 L 46 8 L 40 36 L 14 36 Z" fill="#ffffff" stroke="#475569" strokeWidth="3" />
            <path d="M 46 13 Q 60 20 46 28" fill="none" stroke="#475569" strokeWidth="3.5" />
            <path d="M 22 -4 Q 16 -16 24 -26" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.75" strokeLinecap="round" />
          </g>
          {/* Open Financial Budget Notebook in Center */}
          <g transform="translate(310, -24)">
            <polygon points="0,24 115,8 115,28 0,28" fill="#fef9c3" stroke="#92400e" strokeWidth="3" />
            <polygon points="115,8 230,24 230,28 115,28" fill="#ffffff" stroke="#92400e" strokeWidth="3" />
          </g>
          {/* Glass Savings Jar ("TABUNGAN") on Right */}
          <g transform="translate(650, -76)">
            <rect x="0" y="10" width="76" height="66" rx="12" fill="rgba(224,242,254,0.8)" stroke="#0284c7" strokeWidth="3.5" />
            <rect x="8" y="0" width="60" height="12" rx="4" fill="#d97706" stroke="#78350f" strokeWidth="2.5" />
            <circle cx="24" cy="56" r="10" fill="#facc15" stroke="#92400e" strokeWidth="2" />
            <circle cx="48" cy="58" r="10" fill="#facc15" stroke="#92400e" strokeWidth="2" />
            <circle cx="36" cy="40" r="10" fill="#fde047" stroke="#92400e" strokeWidth="2" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (Dedaun Style / Negeri Dongeng)
// ----------------------------------------------------------------------------
export const KopiParkirMentalAccountingExplainer: React.FC = () => {
  return (
    <DedaunSceneShell
      narrationFile="audio/kopi_parkir_mental_accounting_narasi.mp3"
      subtitleWords={subtitlesData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="EKONOMI PERILAKU & KEUANGAN"
      badgeTitle="KOPI RP40RB VS PARKIR +RP1RB?"
      bgmVolume={0.14}
      sfxLayer={
        <>
          {/* Scene 1: QRIS payment beep in aesthetic coffee shop */}
          <SceneSfxCue from={32} sfx="stamp" volume={0.38} />

          {/* Scene 2: Passing motorcycle at parking lot + parking hike alert */}
          <VehicleSfxCue from={SCENE_2_START + 25} kind="motorcycle" durationInFrames={105} volume={0.4} />
          <SceneSfxCue from={SCENE_2_START + 110} sfx="stamp" volume={0.44} />

          {/* Scene 3: Mental Accounting compartments chime */}
          <SceneSfxCue from={SCENE_3_START + 35} sfx="stamp" volume={0.38} />

          {/* Scene 4: Emotional balance scale tip */}
          <SceneSfxCue from={SCENE_4_START + 40} sfx="stamp" volume={0.42} />

          {/* Scene 5: Morning financial wisdom closure */}
          <SceneSfxCue from={SCENE_5_START + 25} sfx="stamp" volume={0.36} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped cleanly in <Sequence> for exact local frame sync */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1KafeEstetik />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2ParkirNaikSeribu />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3MentalAccounting />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4PainOfPaying />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5BijakKelolaDompet />
      </Sequence>
    </DedaunSceneShell>
  );
};
