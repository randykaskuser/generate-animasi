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
  DedaunForwardBus,
  DedaunSceneShell,
  DedaunTopInfoCard,
  SceneSfxCue,
  VehicleSfxCue,
} from "./components/dedaun";
import type { WordCue } from "./components/dedaun/DedaunSubtitle";
import subtitleData from "../content/harga-naik-upah-diam/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 372; // 0..372
const SCENE_2_START = 372;
const SCENE_2_DUR = 305; // 372..677
const SCENE_3_START = 677;
const SCENE_3_DUR = 348; // 677..1025
const SCENE_4_START = 1025;
const SCENE_4_DUR = 370; // 1025..1395
const SCENE_5_START = 1395;
const SCENE_5_DUR = 314; // 1395..1709
const SCENE_6_START = 1709;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1709..2047

// ----------------------------------------------------------------------------
// SHARED TRADITIONAL MARKET BACKDROP (USED FOR DULU vs KINI CONTRAST)
// ----------------------------------------------------------------------------
const MarketCornerBackdrop: React.FC<{
  yearTag: string;
  tagColor: string;
}> = ({ yearTag, tagColor }) => (
  <g>
    <defs>
      <linearGradient id="hnSky1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#bae6fd" />
        <stop offset="60%" stopColor="#fef3c7" />
        <stop offset="100%" stopColor="#fde68a" />
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="1080" height="1420" fill="url(#hnSky1)" />

    {/* Pasar Pagi Wooden Kiosk Structure & Striped Market Canopy */}
    <rect x="195" y="1025" width="760" height="365" fill="#fffbeb" stroke="#78350f" strokeWidth="4" />
    {/* Striped Orange-Cream Market Awning */}
    <polygon points="165,1025 985,1025 955,945 195,945" fill="#ea580c" stroke="#7c2d12" strokeWidth="4" />
    {[240, 380, 520, 660, 800].map((sx, idx) => (
      <polygon key={idx} points={`${sx},1025 ${sx + 70},1025 ${sx + 55},945 ${sx + 15},945`} fill="#fef3c7" />
    ))}

    {/* Hanging Vegetable Crates & Wooden Market Plaque */}
    <rect x="335" y="1045" width="480" height="52" rx="10" fill="#0f172a" stroke={tagColor} strokeWidth="3.5" />
    <text x="575" y="1078" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill={tagColor}>
      {yearTag}
    </text>

    {/* Paved Market Sidewalk & Asphalt Alley */}
    <rect x="0" y="1385" width="1080" height="75" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />
    <rect x="0" y="1460" width="1080" height="460" fill="#475569" />
  </g>
);

// Crisp Red Rp 100.000 Banknote Token Held by Shopper
const RedBanknote100k: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y}) rotate(-8)`}>
    <rect x="0" y="0" width="108" height="52" rx="6" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3" />
    <rect x="8" y="8" width="92" height="36" rx="4" fill="#ef4444" stroke="#fecaca" strokeWidth="1.5" />
    <text x="54" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#ffffff">
      RP 100.000
    </text>
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: PASAR PAGI DULU — SATU LEMBAR MERAH PENUHI KERANJANG BELANJA
// ----------------------------------------------------------------------------
const Scene1FullBasketPast: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed pop-in so frames 0..57 behind CoverBadge remain clean sky
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MarketCornerBackdrop yearTag="LAPAK PASAR • BEBERAPA TAHUN LALU" tagColor="#4ade80" />
      </svg>

      {/* Happy Market Vendor behind Counter (Natural Occlusion: tableY=1435, top=1045) */}
      <div style={{ position: "absolute", left: 505, top: 1045 }}>
        <DedaunCharacter role="ibu_warung" scale={0.72} facing="left" action="laugh" hideProps />
      </div>

      {/* Happy Customer Standing Left of Counter Holding 1 Red Banknote */}
      <div style={{ position: "absolute", left: 45, top: 1075 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.68} facing="right" action="laugh" hideProps />
      </div>

      {/* Foreground Market Desk with Overflowing Full Grocery Basket */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <RedBanknote100k x={215} y={1315} />

        <DedaunForegroundDesk
          x={315}
          width={625}
          tableY={1435}
          bodyFill="#92400e"
          panelFill="#78350f"
          trimFill="#d97706"
        >
          {/* Large Overflowing Rattan Basket (Beras, Minyak, Telur, Sayur, Cabai!) */}
          <polygon points="85,0 385,0 345,-88 125,-88" fill="#d97706" stroke="#78350f" strokeWidth="4" />
          {/* 5 KG Rice Sack */}
          <rect x="128" y="-155" width="76" height="72" rx="8" fill="#f8fafc" stroke="#15803d" strokeWidth="3.5" />
          <text x="166" y="-114" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#15803d">
            BERAS 5KG
          </text>
          {/* Cooking Oil Bottle 2L */}
          <rect x="215" y="-170" width="44" height="86" rx="8" fill="#facc15" stroke="#a16207" strokeWidth="3" />
          <text x="237" y="-122" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="10" fontWeight="900" fill="#713f12">
            2L
          </text>
          {/* Egg Tray & Fresh Veggies */}
          <rect x="268" y="-135" width="74" height="48" rx="6" fill="#fed7aa" stroke="#9a3412" strokeWidth="3" />
          <circle cx="295" cy="-148" r="18" fill="#16a34a" stroke="#14532d" strokeWidth="2.5" />
          <circle cx="325" cy="-144" r="14" fill="#ef4444" stroke="#991b1b" strokeWidth="2.5" />

          {/* Stall Front Sign */}
          <rect x="105" y="72" width="415" height="92" rx="10" fill="#dcfce7" stroke="#15803d" strokeWidth="3.5" />
          <text x="312" y="110" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#14532d">
            KERANJANG PENUH! ✓
          </text>
          <text x="312" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#166534">
            CUKUP UNTUK BEBERAPA HARI
          </text>
        </DedaunForegroundDesk>

        <g opacity={interpolate(frame, [56, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <DedaunTopInfoCard
            title="SELEMBAR SERATUS RIBU DULU"
            line1="Satu lembar uang merah di pasar terasa sangat bertenaga"
            line2="Beras, minyak, telur & sayur penuhi keranjang beberapa hari"
            line3="Kondisi Masa Lalu • Daya Beli Warga Kuat"
            bgColor="rgba(240, 253, 244, 0.96)"
            strokeColor="#16a34a"
            titleColor="#14532d"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: PASAR PAGI KINI — UANG MERAH SAMA, KERANJANG MENYUSUT DRASTIS
// ----------------------------------------------------------------------------
const Scene2ShrunkBasketToday: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <MarketCornerBackdrop yearTag="LAPAK PASAR • HARI INI (KINI)" tagColor="#f87171" />
      </svg>

      {/* Apologetic Vendor behind Counter */}
      <div style={{ position: "absolute", left: 505, top: 1045 }}>
        <DedaunCharacter role="ibu_warung" scale={0.72} facing="left" action="idle" hideProps />
      </div>

      {/* Shocked Shopper holding the EXACT SAME Single Rp 100.000 Note */}
      <div style={{ position: "absolute", left: 45, top: 1075 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.68} facing="right" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <RedBanknote100k x={215} y={1315} />

        <DedaunForegroundDesk
          x={315}
          width={625}
          tableY={1435}
          bodyFill="#92400e"
          panelFill="#78350f"
          trimFill="#d97706"
        >
          {/* Same Basket Now Mostly Empty Holding Only Sparse Mini Items */}
          <polygon points="85,0 385,0 345,-88 125,-88" fill="#d97706" stroke="#78350f" strokeWidth="4" />
          {/* Only 1 tiny mini rice pouch + tiny oil pouch + 3 loose eggs */}
          <rect x="145" y="-118" width="52" height="36" rx="5" fill="#f8fafc" stroke="#dc2626" strokeWidth="2.5" />
          <text x="171" y="-96" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="10" fontWeight="900" fill="#dc2626">
            1 KG
          </text>
          <rect x="212" y="-116" width="38" height="34" rx="5" fill="#fde047" stroke="#a16207" strokeWidth="2" />
          <circle cx="275" cy="-98" r="9" fill="#fed7aa" stroke="#9a3412" strokeWidth="2" />
          <circle cx="298" cy="-98" r="9" fill="#fed7aa" stroke="#9a3412" strokeWidth="2" />

          <rect x="105" y="72" width="415" height="92" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="3.5" />
          <text x="312" y="110" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#991b1b">
            ISI KERANJANG MENYUSUT!
          </text>
          <text x="312" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#dc2626">
            UANG MERAH SAMA • CUMA SEGELINTIR BARANG
          </text>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="NOMINAL SAMA, ISI KERANJANG MENYUSUT"
          line1="Lembar uang merah yang sama kini cepat habis di kasir"
          line2="Hanya sanggup membawa pulang segelintir bahan pokok"
          line3="Realita Hari Ini • Daya Beli Tergerus Cepat"
          bgColor="rgba(254, 242, 242, 0.96)"
          strokeColor="#dc2626"
          titleColor="#991b1b"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: JALANAN PASAR — LABEL HARGA BAHAN POKOK BERLARI NAIK
// ----------------------------------------------------------------------------
const Scene3RacingFoodPrices: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const busX = interpolate(frame, [20, 290], [-360, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [20, 290], [0, 920], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const priceRise = Math.sin(frame * 0.14) * 14;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <rect x="0" y="0" width="1080" height="1420" fill="#bae6fd" />
        {/* Roadside Grocery Shops */}
        <rect x="35" y="1065" width="445" height="325" fill="#fffbeb" stroke="#78350f" strokeWidth="4" />
        <polygon points="15,1065 257,965 500,1065" fill="#c2410c" stroke="#7c2d12" strokeWidth="4" />
        <rect x="595" y="1065" width="445" height="325" fill="#fef3c7" stroke="#78350f" strokeWidth="4" />
        <polygon points="575,1065 817,965 1060,1065" fill="#b45309" stroke="#7c2d12" strokeWidth="4" />

        {/* Real-World Shop Price Tags Rising Rapidly Above Grocery Goods */}
        {[
          { x: 165, label: "BERAS ▲", col: "#ef4444" },
          { x: 355, label: "MINYAK ▲", col: "#ea580c" },
          { x: 725, label: "TELUR ▲", col: "#dc2626" },
          { x: 915, label: "LISTRIK ▲", col: "#b91c1c" },
        ].map((tag, idx) => (
          <g key={tag.label} transform={`translate(${tag.x}, ${885 - idx * 8 + priceRise})`}>
            <rect x="-78" y="-24" width="156" height="46" rx="12" fill="#ffffff" stroke={tag.col} strokeWidth="3.5" />
            <text x="0" y="5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill={tag.col}>
              {tag.label}
            </text>
          </g>
        ))}

        {/* Sidewalk Kanstin & Busy Market Avenue */}
        <rect x="0" y="1385" width="1080" height="65" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />
        <rect x="0" y="1445" width="1080" height="24" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
        {Array.from({ length: 9 }).map((_, idx) => (
          <rect key={idx} x={idx * 120} y="1445" width="60" height="24" fill="#0f172a" />
        ))}
        <rect x="0" y="1469" width="1080" height="451" fill="#334155" />
        <line x1="0" y1="1595" x2="1080" y2="1595" stroke="#fef08a" strokeWidth="5" strokeDasharray="34 26" opacity="0.65" />
      </svg>

      {/* Worried Worker Couple Walking with Small Grocery Bag */}
      <div style={{ position: "absolute", left: 265, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.67} facing="right" action="shocked" hideProps />
      </div>
      <div style={{ position: "absolute", left: 615, top: 1075 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.67} facing="left" action="shocked" hideProps />
      </div>

      {/* Forward Bus & Z-Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForwardBus
          x={busX}
          y={1495}
          wheelRot={wheelRot}
          bodyFill="#ea580c"
          bannerText="HARGA NAIK SETIAP MUSIM"
        />

        <DedaunTopInfoCard
          title="HARGA POKOK BERLARI KENCANG"
          line1="Setiap musim label beras, telur & minyak terus naik ke atas"
          line2="Warga terpaksa mengecilkan porsi belanja demi bertahan"
          line3="Tekanan Ekonomi • Biaya Hidup Harian Melonjak"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: RUANG RAPAT UPAH — ANGKANYA JALAN DI TEMPAT ALASAN EFISIENSI
// ----------------------------------------------------------------------------
const Scene4StagnantWageMeeting: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const stampPop = spring({
    frame: Math.max(0, frame - 45),
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <AbsoluteFill>
      {/* Formal Corporate / Industrial Office Meeting Room */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <rect x="0" y="0" width="1080" height="1920" fill="#e2e8f0" />
        <rect x="0" y="1480" width="1080" height="440" fill="#475569" />

        {/* Small Wall Notice Plaque */}
        <rect x="330" y="545" width="420" height="150" rx="12" fill="#0f172a" stroke="#64748b" strokeWidth="5" />
        <text x="540" y="605" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#94a3b8">
          PENYESUAIAN UPAH PEKERJA
        </text>
        <text x="540" y="655" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="26" fontWeight="900" fill="#ef4444">
          JALAN DI TEMPAT (≈ 0%)
        </text>
      </svg>

      {/* Employer Official Behind Mahogany Desk (tableY=1435, top=1045) */}
      <div style={{ position: "absolute", left: 535, top: 1045 }}>
        <DedaunCharacter role="pejabat" scale={0.72} facing="left" action="proud" />
      </div>

      {/* Pleadings Worker Standing Left of Desk */}
      <div style={{ position: "absolute", left: 65, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="right" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={315}
          width={645}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#b45309"
        >
          {/* Red-Stamped Efficiency Excuse Dossier */}
          <rect x="115" y="-58" width="210" height="58" rx="6" fill="#ffffff" stroke="#dc2626" strokeWidth="3.5" />
          <text x="220" y="-22" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#dc2626">
            ALASAN: EFISIENSI
          </text>
          <rect x="375" y="-36" width="145" height="36" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="3" />
        </DedaunForegroundDesk>

        <g transform={`translate(540, 1085) scale(${stampPop})`}>
          <rect x="-175" y="-34" width="350" height="62" rx="16" fill="#fef2f2" stroke="#dc2626" strokeWidth="4" />
          <text x="0" y="4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#991b1b">
            “DITUNDA DEMI EFISIENSI!”
          </text>
        </g>

        <DedaunTopInfoCard
          title="UPAH PEKERJA JALAN DI TEMPAT"
          line1="Saat membahas penyesuaian upah harian, angkanya justru tertahan"
          line2="Tuntutan hidup layak kalah oleh perdebatan & alasan efisiensi"
          line3="Ruang Rapat • Ketimpangan Laju Harga & Upah"
          bgColor="rgba(254, 242, 242, 0.96)"
          strokeColor="#dc2626"
          titleColor="#991b1b"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: MEJA MAKAN MALAM KELUARGA PEKERJA — MENGHITUNG DAYA BELI
// ----------------------------------------------------------------------------
const Scene5EveningKitchenBudgeting: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      {/* Evening Home Dining Room Interior */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <rect x="0" y="0" width="1080" height="1920" fill="#1e293b" />
        <rect x="0" y="1480" width="1080" height="440" fill="#78350f" />
        {/* Warm Overhead Pendant Lamp */}
        <line x1="540" y1="450" x2="540" y2="715" stroke="#94a3b8" strokeWidth="5" />
        <polygon points="465,765 615,765 570,715 510,715" fill="#facc15" stroke="#78350f" strokeWidth="4" />
        <circle cx="540" cy="845" r="145" fill="rgba(254, 240, 138, 0.14)" />
      </svg>

      {/* Worker Couple Sitting Behind Family Dining Table Counting Remaining Wage */}
      <div style={{ position: "absolute", left: 305, top: 1045 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.72} facing="right" action="idle" hideProps />
      </div>
      <div style={{ position: "absolute", left: 515, top: 1045 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.72} facing="left" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={220}
          width={640}
          tableY={1435}
          bodyFill="#92400e"
          panelFill="#78350f"
          trimFill="#b45309"
        >
          {/* Wage Slip & Modest Dinner Bowl */}
          <rect x="95" y="-44" width="185" height="44" rx="4" fill="#f8fafc" stroke="#475569" strokeWidth="3" />
          <text x="187" y="-17" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#334155">
            SLIP GAJI (TETAP)
          </text>
          <path d="M 380 -32 L 510 -32 L 485 0 L 405 0 Z" fill="#f8fafc" stroke="#334155" strokeWidth="3" />
          <text x="445" y="128" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#fef08a">
            BERHITUNG KETAT DI DAPUR SENDIRI
          </text>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="DAYA BELI TERUS MENYUSUT"
          line1="Berangkat pagi pulang malam tetap harus berhitung ketat di meja makan"
          line2="Angka gaji tampak utuh di slip tapi menyusut di dapur rumah"
          line3="Malam Hari • Beban Keluarga Pekerja Harian"
          bgColor="rgba(15, 23, 42, 0.94)"
          strokeColor="#facc15"
          titleColor="#fef08a"
          line1Color="#f8fafc"
          line2Color="#cbd5e1"
          line3Color="#38bdf8"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: PAGI HARAPAN — KEADILAN EKONOMI YANG TERASA DI MEJA MAKAN
// ----------------------------------------------------------------------------
const Scene6FairWageHopeMorning: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const scooterX = interpolate(frame, [20, 290], [-160, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [20, 290], [0, 920], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="hnSun6" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1420" fill="url(#hnSun6)" />
        <circle cx="885" cy="520" r="82" fill="rgba(254, 240, 138, 0.42)" />
        <circle cx="885" cy="520" r="48" fill="#fef08a" />

        {/* Neighborhood Homes & Sunlit Sidewalk */}
        <rect x="45" y="1065" width="295" height="325" fill="#fffbeb" stroke="#78350f" strokeWidth="4" />
        <polygon points="20,1065 192,965 365,1065" fill="#15803d" stroke="#14532d" strokeWidth="4" />
        <rect x="740" y="1065" width="295" height="325" fill="#fef3c7" stroke="#78350f" strokeWidth="4" />
        <polygon points="715,1065 887,965 1060,1065" fill="#c2410c" stroke="#7c2d12" strokeWidth="4" />

        <rect x="0" y="1385" width="1080" height="65" fill="#e2e8f0" stroke="#64748b" strokeWidth="3" />
        <rect x="0" y="1445" width="1080" height="24" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
        {Array.from({ length: 9 }).map((_, idx) => (
          <rect key={idx} x={idx * 120} y="1445" width="60" height="24" fill="#0f172a" />
        ))}
        <rect x="0" y="1469" width="1080" height="451" fill="#334155" />
        <line x1="0" y1="1595" x2="1080" y2="1595" stroke="#fef08a" strokeWidth="5" strokeDasharray="34 26" opacity="0.7" />
      </svg>

      {/* Hopeful Worker Couple Standing Proud Together */}
      <div style={{ position: "absolute", left: 195, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.69} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 655, top: 1075 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      {/* Forward Morning Worker Scooter & Z-Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform={`translate(${scooterX}, 1465)`}>
          <ellipse cx="95" cy="142" rx="85" ry="11" fill="rgba(15, 23, 42, 0.42)" />
          <g transform={`translate(42, 114) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="26" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
          </g>
          <g transform={`translate(154, 114) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="26" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
          </g>
          <path d="M 28 84 L 74 84 L 98 104 L 138 104 L 146 50 L 168 54 L 172 110 L 32 112 Z" fill="#0284c7" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="162" y="58" width="14" height="14" rx="4" fill="#fef08a" />
        </g>

        <DedaunTopInfoCard
          title="KEADILAN EKONOMI DI MEJA MAKAN"
          line1="Kesejahteraan sejati bukan sekadar angka stabil di atas kertas"
          line2="Melainkan saat keringat pekerja sanggup mengisi penuh dapur keluarga"
          line3="Sentilan Realita Sosial & Ekonomi • Negeri Dongeng"
          bgColor="rgba(240, 253, 244, 0.96)"
          strokeColor="#16a34a"
          titleColor="#14532d"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN COMPOSITION
// ----------------------------------------------------------------------------
export const HargaNaikUpahDiamExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={20} sfx="stamp" durationInFrames={55} volume={0.44} />
      <VehicleSfxCue from={715} kind="car_pass" durationInFrames={95} volume={0.42} />
      <SceneSfxCue from={1075} sfx="stamp" durationInFrames={65} volume={0.55} />
      <VehicleSfxCue from={1745} kind="motorcycle" durationInFrames={95} volume={0.42} />
    </>
  );

  return (
    <DedaunSceneShell
      narrationFile="audio/harga_naik_narasi.mp3"
      subtitleWords={subtitleData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="REALITA SOSIAL & EKONOMI"
      badgeTitle="HARGA NAIK, UPAH DIAM"
      bgmVolume={0.14}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1FullBasketPast />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2ShrunkBasketToday />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3RacingFoodPrices />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4StagnantWageMeeting />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5EveningKitchenBudgeting />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6FairWageHopeMorning />
      </Sequence>
    </DedaunSceneShell>
  );
};
