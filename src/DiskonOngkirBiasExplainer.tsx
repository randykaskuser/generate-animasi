import React from "react";
import {
  AbsoluteFill,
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
import subtitlesData from "../content/diskon-ongkir-bias/subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.totalFrames; // 2474 frames (82.47s)

// Narration pause midpoints locked from subtitles.json
const SCENE_1_START = 0; // 0..301: Realita Belanja Online: Niat Beli Satu, Keranjang Penuh 5 Barang
const SCENE_2_START = 301; // 301..1005: Anchoring Bias: Jeratan Angka Pembanding Palsu (Rp150.000 -> Rp49.000)
const SCENE_3_START = 1005; // 1005..1345: Zero-Price Effect: Sihir Emosional Kata "Gratis" (Dan Ariely)
const SCENE_4_START = 1345; // 1345..1988: Paradoks Matematika Gratis Ongkir: Nombok Rp50.000 Demi Hemat Rp10.000
const SCENE_5_START = 1988; // 1988..2474: Tumpukan Kardus di Pintu & Refleksi Hemat Sejati

// ----------------------------------------------------------------------------
// REUSABLE LIVING ELEMENT: INDONESIAN COZY ROOM BACKDROP
// ----------------------------------------------------------------------------
interface CozyLivingRoomProps {
  lampWarmth?: number;
}

const CozyLivingRoom: React.FC<CozyLivingRoomProps> = ({ lampWarmth = 1.0 }) => {
  return (
    <g id="cozyLivingRoom">
      {/* 1. Warm Plaster Wall (Dinding Krem Hangat) */}
      <rect x="0" y="0" width={VIDEO_WIDTH} height="1520" fill="#fef3c7" />

      {/* Decorative Wall Wood Batten Moldings (Bilah Lis Dinding Elegan) */}
      {[140, 360, 580, 800, 1020].map((wx, i) => (
        <line
          key={`wb-${i}`}
          x1={wx}
          y1="0"
          x2={wx}
          y2="1520"
          stroke="#fde68a"
          strokeWidth="3.5"
          opacity="0.6"
        />
      ))}

      {/* 2. Cozy Afternoon Window with Sheer White Curtains (X = 680..1020, Y = 440..980) */}
      <g id="porchWindow" transform="translate(680, 440)">
        {/* Outer Wooden Trim Frame */}
        <rect x="-8" y="-8" width="356" height="496" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="4" />
        {/* Soft Sky & Twilight Outside */}
        <rect x="10" y="10" width="320" height="460" rx="4" fill="#93c5fd" />
        <ellipse cx="260" cy="80" rx="45" ry="45" fill="#fef08a" opacity="0.8" />
        {/* Distant Green Trees Outside Window */}
        <ellipse cx="80" cy="480" rx="120" ry="140" fill="#15803d" opacity="0.6" />
        <ellipse cx="240" cy="490" rx="140" ry="160" fill="#166534" opacity="0.7" />
        {/* Wooden Window Crossbars */}
        <line x1="170" y1="10" x2="170" y2="470" stroke="#78350f" strokeWidth="6" />
        <line x1="10" y1="240" x2="330" y2="240" stroke="#78350f" strokeWidth="6" />
        {/* Curtains Draped Softly on Sides */}
        <path d="M 0 0 Q 70 200 40 480 L 10 480 Z" fill="#ffffff" opacity="0.85" />
        <path d="M 340 0 Q 270 200 300 480 L 330 480 Z" fill="#ffffff" opacity="0.85" />
        {/* Curtain Rod */}
        <rect x="-18" y="-18" width="376" height="12" rx="4" fill="#d97706" />
      </g>

      {/* 3. Warm Pendant Ceiling Lamp (Lampu Gantung Ruang Santai) */}
      <g id="warmPendantLamp" transform="translate(320, 0)">
        <line x1="0" y1="0" x2="0" y2="460" stroke="#1e293b" strokeWidth="4" />
        {/* Lamp Shade Dome */}
        <path d="M -70 510 Q 0 460 70 510 Z" fill="#b45309" stroke="#78350f" strokeWidth="3" />
        {/* Glowing Bulb */}
        <ellipse cx="0" cy="514" rx="28" ry="18" fill="#fef08a" />
        {/* Ambient Warm Light Spill Cone */}
        <polygon
          points="0,514 -320,1520 320,1520"
          fill="url(#ambientLampGlow)"
          opacity={0.35 * lampWarmth}
        />
      </g>

      {/* 4. Indoor Potted Monstera Plant on Left Stand */}
      <g id="indoorPlant" transform="translate(100, 1080)">
        {/* Wooden Plant Stand Stool */}
        <rect x="35" y="140" width="12" height="180" fill="#78350f" stroke="#451a03" strokeWidth="2.5" />
        <rect x="95" y="140" width="12" height="180" fill="#78350f" stroke="#451a03" strokeWidth="2.5" />
        <rect x="20" y="130" width="102" height="18" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="3" />
        {/* Terracotta Pot */}
        <polygon points="25,40 115,40 100,132 40,132" fill="#c2410c" stroke="#7c2d12" strokeWidth="3.5" />
        <rect x="18" y="26" width="104" height="18" rx="4" fill="#ea580c" stroke="#7c2d12" strokeWidth="3" />
        {/* Lush Green Monstera Leaves */}
        <path d="M 70 30 Q 30 -40 -30 -20 Q -40 40 70 30 Z" fill="#15803d" stroke="#14532d" strokeWidth="3" />
        <path d="M 70 30 Q 80 -60 50 -90 Q 20 -40 70 30 Z" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
        <path d="M 70 30 Q 120 -30 160 0 Q 130 50 70 30 Z" fill="#22c55e" stroke="#15803d" strokeWidth="3" />
      </g>

      {/* 5. Parquet Hardwood Floor with Natural Plank Lines (Y = 1520..1920) */}
      <rect x="0" y="1520" width={VIDEO_WIDTH} height="400" fill="#78350f" stroke="#451a03" strokeWidth="4" />
      {/* Floor Skirting Baseboard */}
      <rect x="0" y="1512" width={VIDEO_WIDTH} height="16" fill="#451a03" />
      {/* Wood Plank Lines */}
      {[1580, 1660, 1740, 1820].map((py, i) => (
        <line key={`fl-${i}`} x1="0" y1={py} x2={VIDEO_WIDTH} y2={py} stroke="#451a03" strokeWidth="3" opacity="0.7" />
      ))}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: REALITA BELANJA ONLINE: NIAT BELI SATU, KERANJANG PENUH (0..301)
// ----------------------------------------------------------------------------
const Scene1NiatBeliSatu: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });

  // Floating smartphone interactive shopping cart pop-in
  const phonePop = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 12, stiffness: 100 } });
  // Cart items counter tick from 1 to 5
  const cartCount = Math.min(5, Math.floor(interpolate(frame, [40, 160], [1, 5], { extrapolateRight: "clamp" })));

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="ambientLampGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="phoneScreenGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#f1f5f9" />
          </linearGradient>

          <filter id="cartShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="8" stdDeviation="12" floodOpacity="0.25" />
          </filter>
        </defs>

        {/* Cozy Indonesian Living Room */}
        <CozyLivingRoom />

        {/* Top Educational Information Card */}
        <DedaunTopInfoCard
          title="REALITA BELANJA ONLINE"
          line1="Niat Awal Cuma Beli 1 Barang Kecil Rp20.000"
          line2="1 Jam Kemudian Keranjang Penuh 5 Barang Berbeda"
          line3="Potret Kebiasaan Harian • Jebakan Impulsif Layar Ponsel"
          popScale={cardPop}
        />

        {/* FLOATING MOBILE APP UI: THE RUNAWAY SHOPPING CART (X = 490, Y = 460) */}
        <g id="floatingMobileApp" transform={`translate(490, 460) scale(${phonePop})`} filter="url(#cartShadow)">
          {/* Smartphone Frame (Modern Glass & Metallic Body) */}
          <rect x="0" y="0" width="460" height="740" rx="36" fill="#0f172a" stroke="#334155" strokeWidth="6" />
          {/* Screen Glass */}
          <rect x="14" y="14" width="432" height="712" rx="26" fill="url(#phoneScreenGrad)" />
          {/* Speaker Earpiece & Selfie Camera Punch Hole */}
          <rect x="180" y="24" width="100" height="10" rx="5" fill="#334155" />
          <circle cx="150" cy="29" r="5" fill="#1e293b" />

          {/* E-Commerce App Header Bar */}
          <rect x="14" y="44" width="432" height="66" fill="#ea580c" />
          <text x="38" y="84" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#ffffff">
            TOKO KITA ✨
          </text>
          {/* Cart Icon & Live Counter Badge */}
          <g transform="translate(380, 64)">
            <circle cx="12" cy="12" r="20" fill="#ffffff" />
            <path d="M 2 8 L 8 8 L 14 20 L 22 20 L 25 11 L 8 11" fill="none" stroke="#ea580c" strokeWidth="2.5" />
            <circle cx="13" cy="23" r="2.5" fill="#ea580c" />
            <circle cx="21" cy="23" r="2.5" fill="#ea580c" />
            {/* Red Badge Counter */}
            <circle cx="26" cy="2" r="11" fill="#dc2626" />
            <text x="26" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#ffffff">
              {cartCount}
            </text>
          </g>

          {/* Search Bar Input (Niat Awal) */}
          <rect x="30" y="124" width="400" height="42" rx="8" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2" />
          <text x="45" y="150" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#475569">
            🔍 Pencarian: Kabel Charger Type-C
          </text>

          {/* Item 1: Niat Awal (Kabel Charger Rp20.000) */}
          <g transform="translate(30, 180)">
            <rect x="0" y="0" width="400" height="85" rx="10" fill="#ffffff" stroke="#22c55e" strokeWidth="3" />
            <rect x="12" y="12" width="60" height="60" rx="6" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="42" y="48" textAnchor="middle" fontSize="28">🔌</text>
            <text x="85" y="36" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#0f172a">
              1x Kabel Charger Fast 1M
            </text>
            <text x="85" y="58" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#15803d">
              (Barang Niat Utama)
            </text>
            <text x="385" y="48" textAnchor="end" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#ea580c">
              Rp20.000
            </text>
          </g>

          {/* Item List: Barang-Barang Tambahan Impulsif */}
          <text x="34" y="290" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#dc2626">
            ⚠️ Keranjang Bertambah Otomatis:
          </text>

          {[
            { name: "1x Dudukan Ponsel Meja", price: "Rp25.000", icon: "📱", y: 304, showAt: 60 },
            { name: "1x Lampu LED Tidur Mini", price: "Rp18.000", icon: "💡", y: 374, showAt: 90 },
            { name: "1x Kaos Kaki Lucu Motif", price: "Rp17.000", icon: "🧦", y: 444, showAt: 120 },
            { name: "1x Pelindung Kabel Karakter", price: "Rp15.000", icon: "🧸", y: 514, showAt: 150 },
          ].map((item, idx) => {
            if (frame < item.showAt) return null;
            return (
              <g key={`item-${idx}`} transform={`translate(30, ${item.y})`}>
                <rect x="0" y="0" width="400" height="60" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
                <rect x="8" y="8" width="44" height="44" rx="5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
                <text x="30" y="38" textAnchor="middle" fontSize="22">{item.icon}</text>
                <text x="65" y="36" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#334155">
                  {item.name}
                </text>
                <text x="385" y="36" textAnchor="end" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#dc2626">
                  {item.price}
                </text>
              </g>
            );
          })}

          {/* Total Checkout Plaque */}
          <rect x="14" y="600" width="432" height="110" rx="16" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="38" y="636" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#94a3b8">
            Total Tagihan Keranjang:
          </text>
          <text x="38" y="680" fontFamily="Plus Jakarta Sans" fontSize="32" fontWeight="900" fill="#facc15">
            {frame > 150 ? "Rp95.000" : frame > 100 ? "Rp63.000" : "Rp20.000"}
          </text>
          <rect x="250" y="626" width="180" height="58" rx="10" fill="#ea580c" />
          <text x="340" y="662" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#ffffff">
            CHECKOUT 🛒
          </text>
        </g>
      </svg>

      {/* Tuan Rumah Sitting in Living Room Staring at Smartphone Screen */}
      {/* Natural Occlusion: Character seated behind the wooden desk (top = 1075, scale = 0.72) */}
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 1075,
          zIndex: 20,
        }}
      >
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" />
      </div>

      {/* Foreground Desk with Coffee Mug (tableY = 1435) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={60} width={420} tableY={1435}>
          {/* Ceramic Warm Mug on Table Top */}
          <g transform="translate(60, -32)">
            <ellipse cx="25" cy="28" rx="24" ry="7" fill="rgba(0,0,0,0.25)" />
            <path d="M 8 10 L 42 10 L 38 28 L 12 28 Z" fill="#ffffff" stroke="#475569" strokeWidth="2.5" />
            <path d="M 42 13 Q 54 18 42 24" fill="none" stroke="#475569" strokeWidth="2.5" />
            <ellipse cx="25" cy="11" rx="15" ry="4" fill="#78350f" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: ANCHORING BIAS: JERATAN ANGKA PEMBANDING PALSU (301..1005)
// ----------------------------------------------------------------------------
const Scene2AnchoringBias: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });

  // Big Red Slash line animation slashing through original price
  const slashProgress = interpolate(frame, [30, 60], [0, 1], { extrapolateRight: "clamp" });
  // Discount badge bounce
  const badgeBounce = spring({ frame: Math.max(0, frame - 55), fps, config: { damping: 10, stiffness: 140 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="anchorCardGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>

          <linearGradient id="illusionGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ecfdf5" />
            <stop offset="100%" stopColor="#d1fae5" />
          </linearGradient>

          <linearGradient id="realityGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef2f2" />
            <stop offset="100%" stopColor="#fee2e2" />
          </linearGradient>
        </defs>

        {/* Living Room Background */}
        <CozyLivingRoom lampWarmth={0.9} />

        {/* Top Educational Information Card */}
        <DedaunTopInfoCard
          title="ANCHORING BIAS (BIAS JANGKAR)"
          line1="Otak Mengunci Angka Awal Rp150.000 Sebagai Patokan Nilai"
          line2="Merasa Hemat Rp101.000, Padahal Tetap Kehilangan Rp49.000"
          line3="Ekonomi Perilaku • Pembanding Semu Penentu Keputusan"
          popScale={cardPop}
        />

        {/* 1. MASSIVE ANCHORING PRICE TAG DISPLAY (X = 60, Y = 450) */}
        <g id="anchoringPriceTag" transform="translate(60, 450)">
          <rect x="0" y="0" width="960" height="500" rx="16" fill="url(#anchorCardGrad)" stroke="#facc15" strokeWidth="4.5" />

          {/* Product Banner Info */}
          <rect x="40" y="35" width="220" height="34" rx="6" fill="#334155" />
          <text x="150" y="58" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#38bdf8" letterSpacing="1">
            PRODUK FLASH SALE 🔥
          </text>
          <text x="40" y="112" fontFamily="Plus Jakarta Sans" fontSize="26" fontWeight="900" fill="#ffffff">
            Termos Stainless Air Panas 500ml
          </text>

          {/* SECTION A: HARGA AWAL JANGKAR (Rp150.000) */}
          <g transform="translate(60, 160)">
            <text x="0" y="24" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#94a3b8">
              Harga Awal (Jangkar Palsu Otak):
            </text>
            <text x="0" y="90" fontFamily="Plus Jakarta Sans" fontSize="56" fontWeight="900" fill="#94a3b8">
              Rp150.000
            </text>
            {/* Thick Diagonal Red Slash Line */}
            {slashProgress > 0 && (
              <line
                x1="-10"
                y1="75"
                x2={-10 + 380 * slashProgress}
                y2={75 - 45 * slashProgress}
                stroke="#ef4444"
                strokeWidth="10"
                strokeLinecap="round"
              />
            )}
            {/* Red Stamp Badge */}
            {slashProgress >= 0.8 && (
              <g transform="translate(260, 15) rotate(-14)">
                <rect x="-10" y="-8" width="130" height="42" rx="6" fill="#7f1d1d" stroke="#ef4444" strokeWidth="3" />
                <text x="55" y="19" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fecaca">
                  CORET!
                </text>
              </g>
            )}
          </g>

          {/* SECTION B: HARGA DISKON BARU (Rp49.000) */}
          <g transform="translate(540, 160)">
            <text x="0" y="24" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#4ade80">
              Harga Diskon Hari Ini:
            </text>
            <text x="0" y="95" fontFamily="Plus Jakarta Sans" fontSize="68" fontWeight="900" fill="#22c55e">
              Rp49.000
            </text>

            {/* Glowing Discount Percentage Pill */}
            <g transform={`translate(280, 50) scale(${badgeBounce})`}>
              <rect x="-15" y="-15" width="135" height="46" rx="10" fill="#ea580c" stroke="#facc15" strokeWidth="2.5" />
              <text x="52" y="16" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#ffffff">
                HEMAT 67%
              </text>
            </g>
          </g>

          {/* Dividing Neon Beam */}
          <line x1="40" y1="300" x2="920" y2="300" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />

          {/* Psychological Takeaway Message Bar */}
          <rect x="40" y="325" width="880" height="135" rx="14" fill="rgba(30, 41, 59, 0.85)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="65" y="365" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#38bdf8">
            MEKANISME ANCHORING BIAS:
          </text>
          <text x="65" y="400" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#ffffff">
            • Otak langsung mengunci angka Rp150.000 sebagai standar nilai asli barang.
          </text>
          <text x="65" y="435" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#facc15">
            • Angka Rp49.000 terlihat sangat murah, padahal uang Rp49.000 tetap lenyap!
          </text>
        </g>

        {/* 2. DUAL COMPARISON: ILUSI PIKIRAN VS FAKTA DOMPET (Y = 990..1440) */}
        {/* Card Left: ILUSI PIKIRAN (Untung Semu) */}
        <g id="illusionCard" transform="translate(60, 990)">
          <rect x="0" y="0" width="460" height="420" rx="20" fill="url(#illusionGrad)" stroke="#10b981" strokeWidth="4" />
          <rect x="30" y="28" width="160" height="34" rx="6" fill="#047857" />
          <text x="110" y="51" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#ffffff">
            ILUSI PIKIRAN 🧠
          </text>
          <text x="30" y="105" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#065f46">
            "Wah, Hemat Rp101.000!"
          </text>
          <text x="30" y="145" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#047857">
            • Otak membandingkan Rp150rb vs Rp49rb
          </text>
          <text x="30" y="180" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#047857">
            • Muncul sensasi euforia dopamin
          </text>
          <text x="30" y="215" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#047857">
            • Merasa seperti pemenang diskon
          </text>
          {/* Smiley Icon */}
          <circle cx="230" cy="320" r="55" fill="#a7f3d0" stroke="#059669" strokeWidth="3" />
          <text x="230" y="340" textAnchor="middle" fontSize="48">🤑</text>
        </g>

        {/* Card Right: FAKTA DOMPET (Rugi Nyata) */}
        <g id="realityCard" transform="translate(560, 990)">
          <rect x="0" y="0" width="460" height="420" rx="20" fill="url(#realityGrad)" stroke="#ef4444" strokeWidth="4" />
          <rect x="30" y="28" width="160" height="34" rx="6" fill="#b91c1c" />
          <text x="110" y="51" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#ffffff">
            FAKTA DOMPET 💸
          </text>
          <text x="30" y="105" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#991b1b">
            "Saldo Berkurang Rp49.000"
          </text>
          <text x="30" y="145" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#b91c1c">
            • Barang awalnya tidak direncanakan
          </text>
          <text x="30" y="180" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#b91c1c">
            • Tidak ada uang yang benar-benar dihemat
          </text>
          <text x="30" y="215" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#b91c1c">
            • Uang Rp49.000 tetap keluar dari rekening
          </text>
          {/* Sad Wallet Icon */}
          <circle cx="230" cy="320" r="55" fill="#fecaca" stroke="#dc2626" strokeWidth="3" />
          <text x="230" y="340" textAnchor="middle" fontSize="48">📉</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: ZERO-PRICE EFFECT: SIHIR EMOSIONAL KATA "GRATIS" (1005..1345)
// ----------------------------------------------------------------------------
const Scene3ZeroPriceEffect: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });

  // Pulsing magnetic glow around the word "GRATIS"
  const pulseScale = interpolate(Math.sin(frame * 0.15), [-1, 1], [0.97, 1.03]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <radialGradient id="freeGlowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Living Room Background */}
        <CozyLivingRoom lampWarmth={1.1} />

        {/* Top Educational Information Card */}
        <DedaunTopInfoCard
          title="ZERO-PRICE EFFECT (DAN ARIELY)"
          line1="Kata 'GRATIS' Mematikan Radar Kritis & Rasional Otak"
          line2="Otak Menilai Nol Rupiah Sebagai Keuntungan Tanpa Risiko"
          line3="Eksperimen Ekonomi Perilaku • Daya Hipnotis Kata Cuma-Cuma"
          popScale={cardPop}
        />

        {/* 1. CENTRAL NEUROSCIENCE PLAQUE: KATA GRATIS (X = 80, Y = 460) */}
        <g id="zeroPriceCenterpiece" transform="translate(80, 460)">
          <rect x="0" y="0" width="920" height="520" rx="16" fill="#0f172a" stroke="#f59e0b" strokeWidth="5" />

          {/* Research Attribution Badge */}
          <rect x="50" y="35" width="340" height="38" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <text x="220" y="60" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
            RISET PROF. DAN ARIELY (MIT) 🎓
          </text>

          {/* Pulsing Aura Behind GRATIS */}
          <ellipse cx="460" cy="200" rx="360" ry="120" fill="url(#freeGlowGrad)" transform={`scale(${pulseScale})`} style={{ transformOrigin: "460px 200px" }} />

          {/* Massive Word: GRATIS */}
          <rect x="180" y="130" width="560" height="120" rx="20" fill="#dc2626" stroke="#facc15" strokeWidth="5" />
          <text
            x="460"
            y="218"
            textAnchor="middle"
            fontFamily="Impact, Arial Black, sans-serif"
            fontSize="88"
            fontWeight="900"
            fill="#facc15"
            letterSpacing="6"
          >
            GRATIS!
          </text>

          {/* Neurological Reaction Statement */}
          <rect x="50" y="280" width="820" height="200" rx="16" fill="rgba(30, 41, 59, 0.9)" stroke="rgba(255,255,255,0.15)" strokeWidth="2.5" />
          <text x="80" y="325" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#facc15">
            MENGAPA OTAK MANUSIA TIDAK TAHAN KATA GRATIS?
          </text>
          <text x="80" y="365" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#f8fafc">
            1. Bias Bebas Risiko: Otak menilai Rp0 tidak memiliki kemungkinan rugi.
          </text>
          <text x="80" y="405" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#f8fafc">
            2. Matinya Pertimbangan Biaya: Analisis rasional seketika terhenti.
          </text>
          <text x="80" y="445" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#38bdf8">
            3. Rela bayar mahal di tempat lain demi mendapatkan satu hal cuma-cuma!
          </text>
        </g>

        {/* 2. FAMOUS EXPERIMENT ILLUSTRATION: COKLAT MURAH VS COKLAT GRATIS (Y = 1020..1440) */}
        <g id="experimentCards" transform="translate(80, 1020)">
          {/* Option A: Lindt Truffle Diskon Besar */}
          <g transform="translate(0, 0)">
            <rect x="0" y="0" width="430" height="390" rx="18" fill="#ffffff" stroke="#cbd5e1" strokeWidth="3.5" />
            <rect x="25" y="20" width="160" height="30" rx="6" fill="#475569" />
            <text x="105" y="41" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#ffffff">
              OPSI A (LINDT MEWAH)
            </text>
            <text x="25" y="88" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#0f172a">
              Harga Rp15.000 → Rp1.000
            </text>
            <text x="25" y="120" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#15803d">
              (Diskon Nilai Riil Rp14.000)
            </text>
            <text x="25" y="165" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#64748b">
              Secara matematika memberi nilai hemat jauh lebih tinggi!
            </text>
            <rect x="25" y="280" width="380" height="60" rx="10" fill="#e2e8f0" />
            <text x="215" y="318" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#475569">
              Dipilih 27% Orang
            </text>
          </g>

          {/* Option B: Hershey Biasa Tapi Rp0 (GRATIS) */}
          <g transform="translate(490, 0)">
            <rect x="0" y="0" width="430" height="390" rx="18" fill="#fef2f2" stroke="#dc2626" strokeWidth="4" />
            <rect x="25" y="20" width="160" height="30" rx="6" fill="#dc2626" />
            <text x="105" y="41" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#ffffff">
              OPSI B (COKLAT BIASA)
            </text>
            <text x="25" y="88" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#b91c1c">
              Harga Rp2.000 → Rp0 (GRATIS)
            </text>
            <text x="25" y="120" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#dc2626">
              (Diskon Nilai Riil Rp2.000)
            </text>
            <text x="25" y="165" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#7f1d1d">
              Nilai diskon lebih kecil, tapi orang berbondong-bondong memilihnya!
            </text>
            <rect x="25" y="280" width="380" height="60" rx="10" fill="#dc2626" />
            <text x="215" y="318" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#ffffff">
              Dipilih 73% Orang 🔥
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: PARADOKS MATEMATIKA GRATIS ONGKIR (1345..1988)
// ----------------------------------------------------------------------------
const Scene4ParadoksGratisOngkir: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });

  // Progress Bar filling up from 50% to 100%
  const shippingProgress = interpolate(frame, [40, 140], [0.5, 1.0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        {/* Living Room Background */}
        <CozyLivingRoom lampWarmth={1.0} />

        {/* Top Educational Information Card */}
        <DedaunTopInfoCard
          title="PARADOKS GRATIS ONGKIR"
          line1="Rela Belanja Ekstra Rp50.000 Demi Menghemat Ongkir Rp10.000"
          line2="Secara Matematika Nombok Rp40.000, Tapi Otak Merasa Menang"
          line3="Ilusi Penghematan • Logika Rasional Dikalahkan Emosi Instan"
          popScale={cardPop}
        />

        {/* 1. SHOPPING APP FREE SHIPPING QUOTA BANNER (X = 60, Y = 450) */}
        <g id="freeShippingNotification" transform="translate(60, 450)">
          <rect x="0" y="0" width="960" height="240" rx="16" fill="#0f172a" stroke="#22c55e" strokeWidth="4.5" />

          {/* Truck Icon & Header */}
          <rect x="40" y="28" width="50" height="50" rx="10" fill="#15803d" />
          <text x="65" y="62" textAnchor="middle" fontSize="28">🚚</text>
          <text x="110" y="52" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#ffffff">
            KLAIM VOUCHER GRATIS ONGKIR!
          </text>
          <text x="110" y="74" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#86efac">
            Belanja Rp50.000 lagi untuk mendapatkan Bebas Ongkos Kirim Rp10.000
          </text>

          {/* Animated Green Progress Bar */}
          <rect x="40" y="110" width="880" height="32" rx="16" fill="#1e293b" stroke="#334155" strokeWidth="2.5" />
          <rect
            x="40"
            y="110"
            width={880 * shippingProgress}
            height="32"
            rx="16"
            fill="#22c55e"
          />
          <text x="480" y="132" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#0f172a">
            {shippingProgress >= 1 ? "SELAMAT! GRATIS ONGKIR AKTIF ✨" : "Kurang Rp50.000 Lagi Menuju Gratis Ongkir!"}
          </text>

          {/* Notification Hook Subtext */}
          <text x="40" y="185" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#facc15">
            ⚡ Tindakan Kita: Menjelajahi etalase & menambah barang Rp50.000 yang sebenarnya tidak dibutuhkan!
          </text>
        </g>

        {/* 2. DUAL LEDGER: PERBANDINGAN BIAYA RIIL (Y = 730..1440) */}
        {/* LEDGER A: BAYAR ONGKIR WAJAR (Total Rp60.000) */}
        <g id="ledgerNormal" transform="translate(60, 730)">
          <rect x="0" y="0" width="460" height="680" rx="20" fill="#ffffff" stroke="#94a3b8" strokeWidth="3.5" />
          <rect x="30" y="30" width="220" height="38" rx="8" fill="#475569" />
          <text x="140" y="55" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#ffffff">
            OPSI 1: BAYAR ONGKIR
          </text>

          <g transform="translate(35, 110)">
            <text x="0" y="20" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#64748b">
              Barang yang Dibutuhkan:
            </text>
            <text x="0" y="55" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#0f172a">
              Rp50.000
            </text>

            <text x="0" y="110" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#64748b">
              Biaya Ongkos Kirim:
            </text>
            <text x="0" y="145" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#dc2626">
              + Rp10.000
            </text>

            <line x1="0" y1="180" x2="390" y2="180" stroke="#cbd5e1" strokeWidth="3" />

            <text x="0" y="225" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#0f172a">
              Total Uang Keluar:
            </text>
            <text x="0" y="275" fontFamily="Plus Jakarta Sans" fontSize="42" fontWeight="900" fill="#0f172a">
              Rp60.000
            </text>
          </g>

          <rect x="30" y="460" width="400" height="170" rx="12" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
          <text x="50" y="500" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#334155">
            EVALUASI LOGIKA:
          </text>
          <text x="50" y="535" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#475569">
            • Anda hanya membeli barang butuh
          </text>
          <text x="50" y="565" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#475569">
            • Ongkir Rp10rb adalah jasa kurir
          </text>
          <text x="50" y="595" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#15803d">
            • Hemat total Rp40.000 tunai!
          </text>
        </g>

        {/* LEDGER B: JEBAKAN GRATIS ONGKIR (Total Rp100.000) */}
        <g id="ledgerTrap" transform="translate(560, 730)">
          <rect x="0" y="0" width="460" height="680" rx="20" fill="#fef2f2" stroke="#dc2626" strokeWidth="4.5" />
          <rect x="30" y="30" width="260" height="38" rx="8" fill="#dc2626" />
          <text x="160" y="55" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#ffffff">
            OPSI 2: KEJAR GRATIS ONGKIR
          </text>

          <g transform="translate(35, 110)">
            <text x="0" y="20" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#991b1b">
              Barang Awal (Butuh):
            </text>
            <text x="0" y="55" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#0f172a">
              Rp50.000
            </text>

            <text x="0" y="110" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#b91c1c">
              Barang Tambahan (Tak Butuh):
            </text>
            <text x="0" y="145" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#dc2626">
              + Rp50.000
            </text>

            <text x="0" y="180" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#15803d">
              Ongkir: Rp0 (Gratis!)
            </text>

            <line x1="0" y1="200" x2="390" y2="200" stroke="#f87171" strokeWidth="3" />

            <text x="0" y="235" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#991b1b">
              Total Uang Keluar:
            </text>
            <text x="0" y="285" fontFamily="Plus Jakarta Sans" fontSize="42" fontWeight="900" fill="#dc2626">
              Rp100.000
            </text>
          </g>

          <rect x="30" y="460" width="400" height="170" rx="12" fill="#fee2e2" stroke="#f87171" strokeWidth="2.5" />
          <text x="50" y="495" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#991b1b">
            HASIL MATEMATIKA NYATA:
          </text>
          <text x="50" y="530" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#dc2626">
            NOMBOK BERSIH: Rp40.000! ❌
          </text>
          <text x="50" y="565" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#7f1d1d">
            • Anda hemat ongkir Rp10.000
          </text>
          <text x="50" y="595" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#7f1d1d">
            • Tapi membayar Rp50.000 ekstra!
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: TUMPUKAN KARDUS DI PINTU & REFLEKSI HEMAT SEJATI (1988..2474)
// ----------------------------------------------------------------------------
const Scene5TumpukanKardusRefleksi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });

  // Moving delivery motorcycle moving forward from left to right along street
  const courierProgress = interpolate(frame, [0, 260], [-300, 1300], { extrapolateRight: "clamp" });
  const wheelRot = (frame * 18) % 360;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="porchSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="60%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#fed7aa" />
          </linearGradient>

          <linearGradient id="quoteGoldGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>

        {/* 1. Outdoor Morning / Afternoon Sky */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1450" fill="url(#porchSky)" />

        {/* Distant Village Roofs & Tropical Green Foliage */}
        <ellipse cx="120" cy="980" rx="220" ry="240" fill="#15803d" opacity="0.65" />
        <ellipse cx="480" cy="960" rx="280" ry="220" fill="#166534" opacity="0.75" />
        <ellipse cx="940" cy="990" rx="240" ry="260" fill="#14532d" opacity="0.7" />

        {/* 2. Cozy Indonesian Porch Structure (Rumah Tinggal Teras Depan) */}
        <rect x="0" y="860" width={VIDEO_WIDTH} height="560" fill="#fef3c7" stroke="#e2e8f0" strokeWidth="3" />
        {/* Main Porch Wooden Door */}
        <rect x="140" y="920" width="220" height="480" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="5" />
        <rect x="160" y="945" width="80" height="200" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="3" />
        <rect x="260" y="945" width="80" height="200" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="3" />
        <circle cx="330" cy="1160" r="10" fill="#facc15" stroke="#78350f" strokeWidth="2.5" />

        {/* Front Porch Terrace Tiled Floor (Y = 1400..1640) */}
        <rect x="0" y="1400" width={VIDEO_WIDTH} height="240" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="3" />
        {[1460, 1520, 1580].map((ly, i) => (
          <line key={`tl-${i}`} x1="0" y1={ly} x2={VIDEO_WIDTH} y2={ly} stroke="#94a3b8" strokeWidth="2.5" />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`tx-${i}`} x1={i * 135} y1="1400" x2={i * 135} y2="1640" stroke="#94a3b8" strokeWidth="2" />
        ))}

        {/* Street Curb & Asphalt Road in Front (Y = 1640..1920) */}
        <rect x="0" y="1640" width={VIDEO_WIDTH} height="280" fill="#334155" />
        <rect x="0" y="1630" width={VIDEO_WIDTH} height="14" fill="#64748b" stroke="#1e293b" strokeWidth="2" />
        {/* White Center Road Markings */}
        {Array.from({ length: 6 }).map((_, i) => (
          <rect key={`rm-${i}`} x={i * 200 + 40} y="1760" width="100" height="16" rx="4" fill="#ffffff" opacity="0.85" />
        ))}

        {/* 3. PARCEL DELIVERY COURIER ON MOTORCYCLE (Melaju Maju di Depan Rumah) */}
        <g id="deliveryCourierMotorcycle" transform={`translate(${courierProgress}, 1500)`}>
          {/* Motorcycle Shadow */}
          <ellipse cx="140" cy="178" rx="140" ry="14" fill="rgba(0,0,0,0.3)" />

          {/* Motorcycle Frame & Engine */}
          <path d="M 40 140 L 90 140 L 140 110 L 210 110 L 250 140" fill="none" stroke="#0f172a" strokeWidth="8" />
          <polygon points="120,110 180,110 160,155 100,155" fill="#dc2626" stroke="#991b1b" strokeWidth="3" />

          {/* Large Courier Parcel Delivery Box at Back (Kardus Muatan Kurir) */}
          <rect x="10" y="55" width="115" height="90" rx="8" fill="#d97706" stroke="#78350f" strokeWidth="4" />
          <text x="67" y="105" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#ffffff">
            EKSPEDISI
          </text>
          <path d="M 25 75 L 110 75" stroke="#facc15" strokeWidth="3" strokeDasharray="6 4" />

          {/* Motorcycle Wheels */}
          <g transform={`translate(45, 145) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="34" fill="#0f172a" stroke="#cbd5e1" strokeWidth="5" />
            <circle cx="0" cy="0" r="14" fill="#64748b" />
          </g>
          <g transform={`translate(235, 145) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="34" fill="#0f172a" stroke="#cbd5e1" strokeWidth="5" />
            <circle cx="0" cy="0" r="14" fill="#64748b" />
          </g>

          {/* Courier Driver Figure (Helm & Jaket Hijau/Merah) */}
          <g transform="translate(130, 10)">
            <circle cx="45" cy="20" r="22" fill="#15803d" stroke="#0f172a" strokeWidth="3" />
            <path d="M 45 10 Q 72 20 65 32" stroke="#facc15" strokeWidth="4" fill="none" />
            <rect x="25" y="42" width="40" height="55" rx="8" fill="#16a34a" stroke="#0f172a" strokeWidth="3" />
            <line x1="50" y1="55" x2="85" y2="80" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          </g>
        </g>

        {/* 4. PILES OF ONLINE SHOPPING PARCEL BOXES STACKED ON PORCH (Y = 1200..1440) */}
        <g id="parcelBoxesStack" transform="translate(560, 1140)">
          {/* Shadow Under Parcels */}
          <ellipse cx="210" cy="265" rx="220" ry="18" fill="rgba(0,0,0,0.3)" />

          {/* Bottom Box 1 (Large Brown Cardboard Box) */}
          <rect x="20" y="160" width="220" height="110" rx="8" fill="#d97706" stroke="#92400e" strokeWidth="4" />
          <line x1="130" y1="160" x2="130" y2="270" stroke="#b45309" strokeWidth="3" />
          <rect x="40" y="185" width="65" height="40" rx="4" fill="#ffffff" stroke="#92400e" strokeWidth="1.5" />
          <line x1="45" y1="195" x2="95" y2="195" stroke="#0f172a" strokeWidth="2" strokeDasharray="3 2" />
          <line x1="45" y1="205" x2="85" y2="205" stroke="#0f172a" strokeWidth="2" />
          <rect x="145" y="195" width="45" height="24" rx="3" fill="#dc2626" />
          <text x="167" y="211" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="10" fontWeight="900" fill="#ffffff">
            FRAGILE
          </text>

          {/* Bottom Box 2 */}
          <rect x="220" y="175" width="190" height="95" rx="8" fill="#b45309" stroke="#78350f" strokeWidth="4" />
          <rect x="240" y="195" width="55" height="35" rx="4" fill="#ffffff" stroke="#78350f" strokeWidth="1.5" />
          <line x1="245" y1="205" x2="285" y2="205" stroke="#0f172a" strokeWidth="2" strokeDasharray="3 2" />

          {/* Middle Box 3 */}
          <rect x="60" y="80" width="170" height="85" rx="8" fill="#f59e0b" stroke="#b45309" strokeWidth="3.5" />
          <rect x="80" y="98" width="50" height="30" rx="3" fill="#ffffff" stroke="#b45309" strokeWidth="1" />
          <line x1="85" y1="106" x2="120" y2="106" stroke="#0f172a" strokeWidth="2" strokeDasharray="3 2" />

          {/* Middle Box 4 */}
          <rect x="210" y="100" width="160" height="80" rx="8" fill="#d97706" stroke="#92400e" strokeWidth="3.5" />

          {/* Top Box 5 (Kecil yang Awalnya Mau Beli) */}
          <rect x="120" y="15" width="120" height="70" rx="6" fill="#fef08a" stroke="#ca8a04" strokeWidth="3" />
          <rect x="135" y="30" width="45" height="25" rx="3" fill="#ffffff" stroke="#ca8a04" strokeWidth="1" />
          <text x="180" y="70" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#854d0e">
            KABEL 🔌
          </text>
        </g>

        {/* 5. GOLDEN REFLECTION BANNER CARD: HEMAT SEJATI (Y = 460..860) */}
        <g id="wisdomBanner" transform="translate(60, 460)">
          <rect x="0" y="0" width="960" height="400" rx="16" fill="url(#quoteGoldGrad)" stroke="#facc15" strokeWidth="5" />

          {/* Decorative Gold Leaf Emblem */}
          <circle cx="480" cy="65" r="35" fill="#fef08a" stroke="#d97706" strokeWidth="3" />
          <text x="480" y="78" textAnchor="middle" fontSize="32">💡</text>

          <text x="480" y="145" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#facc15">
            REFLEKSI BIJAK KEUANGAN:
          </text>

          <text
            x="480"
            y="205"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="26"
            fontWeight="900"
            fill="#ffffff"
          >
            "Penghematan terbaik bukanlah membeli barang yang diskon,"
          </text>

          <text
            x="480"
            y="255"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="26"
            fontWeight="900"
            fill="#4ade80"
          >
            "melainkan menahan diri dari membeli sesuatu"
          </text>

          <text
            x="480"
            y="305"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="26"
            fontWeight="900"
            fill="#facc15"
          >
            "yang tidak benar-benar kita perlukan."
          </text>

          <line x1="160" y1="345" x2="800" y2="345" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
          <text x="480" y="375" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#94a3b8">
            Ketenangan Finansial Dimulai dari Mengendalikan Keinginan Impulsif ✨
          </text>
        </g>

        {/* Top Educational Information Card */}
        <DedaunTopInfoCard
          title="REFLEKSI BIJAK KONSUMEN"
          line1="Kardus Menumpuk di Depan Pintu, Bingung Mau Dipakai untuk Apa"
          line2="Hemat Sejati Bukan Membeli Diskon, Tapi Menahan Diri"
          line3="Kesadaran Finansial • Ketenangan Tanpa Tumpukan Barang"
          popScale={cardPop}
        />
      </svg>

      {/* Tuan Rumah Standing on Porch Looking at Piles of Boxes */}
      <div
        style={{
          position: "absolute",
          left: 360,
          top: 1040,
          zIndex: 25,
        }}
      >
        <DedaunCharacter role="tuan_rumah" scale={0.72} facing="right" action="shocked" />
      </div>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (Dedaun Style / Negeri Dongeng)
// ----------------------------------------------------------------------------
export const DiskonOngkirBiasExplainer: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <DedaunSceneShell
      narrationFile="audio/diskon_ongkir_bias_narasi.mp3"
      subtitleWords={subtitlesData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="PERILAKU KONSUMEN & PSIKOLOGI"
      badgeTitle="BIAS DISKON & GRATIS ONGKIR"
      bgmVolume={0.14}
      sfxLayer={
        <>
          {/* Scene 1: App notification click */}
          <SceneSfxCue from={25} sfx="stamp" volume={0.4} />

          {/* Scene 2: Price slash stamp */}
          <SceneSfxCue from={SCENE_2_START + 55} sfx="stamp" volume={0.65} />

          {/* Scene 4: Voucher claim click */}
          <SceneSfxCue from={SCENE_4_START + 45} sfx="stamp" volume={0.5} />

          {/* Scene 5: Delivery motorcycle passing by */}
          <VehicleSfxCue from={SCENE_5_START + 10} kind="motorcycle" volume={0.5} />
        </>
      }
    >
      {/* 5 Sequential Scenes Based on Locked Subtitle Audio Timing */}
      {frame >= SCENE_1_START && frame < SCENE_2_START && <Scene1NiatBeliSatu />}
      {frame >= SCENE_2_START && frame < SCENE_3_START && <Scene2AnchoringBias />}
      {frame >= SCENE_3_START && frame < SCENE_4_START && <Scene3ZeroPriceEffect />}
      {frame >= SCENE_4_START && frame < SCENE_5_START && <Scene4ParadoksGratisOngkir />}
      {frame >= SCENE_5_START && <Scene5TumpukanKardusRefleksi />}
    </DedaunSceneShell>
  );
};
