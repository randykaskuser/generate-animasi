import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Series,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BackgroundBgm,
  DedaunCharacter,
  DedaunSubtitle,
  SceneSfxCue,
  VehicleSfxCue,
  Watermark,
  WordCue,
} from "./components/dedaun";
import { CoverBadge } from "./components/timeforge/CoverBadge";
import subtitlesData from "../content/timbangan-pasar/subtitles.json";

export const DURATION_IN_FRAMES = 2117; // 69.36s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// REUSABLE FOREGROUND INFO CONTAINER (Y = 168..363 / 400)
// ============================================================================
interface TopInfoCardProps {
  title: string;
  line1: string;
  line2: string;
  line3?: string;
  bgColor?: string;
  strokeColor?: string;
  titleColor?: string;
  line1Color?: string;
  line2Color?: string;
  line3Color?: string;
  popScale?: number;
}

const TopInfoCard: React.FC<TopInfoCardProps> = ({
  title,
  line1,
  line2,
  line3,
  bgColor = "rgba(254, 250, 224, 0.96)",
  strokeColor = "#16a34a",
  titleColor = "#15803d",
  line1Color = "#1e293b",
  line2Color = "#15803d",
  line3Color = "#b45309",
  popScale = 1,
}) => {
  const cardHeight = line3 ? 232 : 195;
  return (
    <g transform={`translate(70, 168) scale(${popScale})`}>
      <rect
        x="0"
        y="0"
        width="940"
        height={cardHeight}
        rx="24"
        fill={bgColor}
        stroke={strokeColor}
        strokeWidth="5"
      />
      <text
        x="470"
        y="54"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans"
        fontSize="23"
        fontWeight="900"
        fill={titleColor}
      >
        {title}
      </text>
      <text
        x="470"
        y="106"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans"
        fontSize="21"
        fontWeight="800"
        fill={line1Color}
      >
        {line1}
      </text>
      <text
        x="470"
        y="148"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans"
        fontSize="21"
        fontWeight="900"
        fill={line2Color}
      >
        {line2}
      </text>
      {line3 && (
        <text
          x="470"
          y="194"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans"
          fontSize="18"
          fontWeight="900"
          fill={line3Color}
        >
          {line3}
        </text>
      )}
    </g>
  );
};

// ============================================================================
// REUSABLE SOLID WOODEN VEGETABLE STALL COUNTER (tableY = 1435, covers legs)
// ============================================================================
const ForegroundDesk: React.FC<{
  x: number;
  width: number;
  tableY?: number;
  bodyFill?: string;
  panelFill?: string;
  trimFill?: string;
  children?: React.ReactNode;
}> = ({
  x,
  width,
  tableY = 1435,
  bodyFill = "#92400e",
  panelFill = "#78350f",
  trimFill = "#b45309",
  children,
}) => (
  <g transform={`translate(${x}, ${tableY})`}>
    <rect
      x="24"
      y="30"
      width={width - 48}
      height="200"
      fill={bodyFill}
      stroke="#1e293b"
      strokeWidth="5"
    />
    <rect
      x="48"
      y="52"
      width={width - 96}
      height="146"
      rx="8"
      fill={panelFill}
      stroke="#1e293b"
      strokeWidth="3.5"
    />
    <rect
      x="16"
      y="30"
      width="26"
      height="235"
      fill="#451a03"
      stroke="#1e293b"
      strokeWidth="5"
    />
    <rect
      x={width - 42}
      y="30"
      width="26"
      height="235"
      fill="#451a03"
      stroke="#1e293b"
      strokeWidth="5"
    />
    <rect
      x="0"
      y="0"
      width={width}
      height="32"
      rx="8"
      fill={trimFill}
      stroke="#1e293b"
      strokeWidth="5"
    />
    {children}
  </g>
);

// ============================================================================
// AUTHENTIC TRADITIONAL MARKET ROOF, HANGING CHILIES & BULBS BACKDROP
// ============================================================================
const MarketStallTimberRoof: React.FC<{ bulbGlow: number }> = ({ bulbGlow }) => (
  <g>
    {/* Wooden Los Pasar Structural Pillars & Overhead Roof Canopy */}
    <rect x="45" y="610" width="24" height="870" fill="#78350f" stroke="#451a03" strokeWidth="4" />
    <rect x="1010" y="610" width="24" height="870" fill="#78350f" stroke="#451a03" strokeWidth="4" />
    <rect x="45" y="695" width="990" height="22" fill="#92400e" stroke="#451a03" strokeWidth="4" />
    <polygon points="15,610 1065,610 1040,705 40,705" fill="#dc2626" stroke="#7f1d1d" strokeWidth="5" />
    {[120, 280, 440, 600, 760, 920].map((sx) => (
      <polygon
        key={`stripe-${sx}`}
        points={`${sx},610 ${sx + 75},610 ${sx + 65},705 ${sx - 10},705`}
        fill="#fef3c7"
      />
    ))}

    {/* Hanging Garlic/Onion Braids & Warm Hanging Bulbs From Rafter */}
    {[240, 540, 840].map((bx, idx) => (
      <g key={`m-bulb-${idx}`} transform={`translate(${bx}, 715)`}>
        <line x1="0" y1="0" x2="0" y2="70" stroke="#451a03" strokeWidth="4" />
        <circle cx="0" cy="86" r="42" fill="#fef08a" opacity={0.35 * bulbGlow} />
        <circle cx="0" cy="86" r="18" fill="#fde047" stroke="#b45309" strokeWidth="3.5" />
      </g>
    ))}
    {[165, 390, 690, 915].map((hx, idx) => (
      <g key={`hang-ch-${idx}`} transform={`translate(${hx}, 717)`}>
        <line x1="0" y1="0" x2="0" y2="95" stroke="#92400e" strokeWidth="3" />
        <ellipse cx="-6" cy="45" rx="7" ry="12" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2" />
        <ellipse cx="6" cy="64" rx="7" ry="12" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
        <ellipse cx="-4" cy="84" rx="7" ry="12" fill="#f87171" stroke="#7f1d1d" strokeWidth="2" />
      </g>
    ))}
  </g>
);

// ============================================================================
// VEGETABLE BASKETS ON STALL TOP
// ============================================================================
const ProduceBasketsOnCounter: React.FC = () => (
  <g>
    <rect x="40" y="-36" width="122" height="36" rx="8" fill="#d97706" stroke="#451a03" strokeWidth="3.5" />
    <circle cx="75" cy="-42" r="16" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
    <circle cx="105" cy="-48" r="18" fill="#22c55e" stroke="#14532d" strokeWidth="3" />
    <circle cx="135" cy="-40" r="16" fill="#16a34a" stroke="#14532d" strokeWidth="3" />

    <rect x="182" y="-32" width="114" height="32" rx="8" fill="#b45309" stroke="#451a03" strokeWidth="3.5" />
    <circle cx="210" cy="-38" r="12" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
    <circle cx="240" cy="-44" r="13" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.5" />
    <circle cx="270" cy="-38" r="12" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />

    <rect x="315" y="-34" width="112" height="34" rx="8" fill="#d97706" stroke="#451a03" strokeWidth="3.5" />
    <ellipse cx="350" cy="-40" rx="18" ry="10" fill="#f97316" stroke="#9a3412" strokeWidth="2.5" />
    <ellipse cx="390" cy="-42" rx="18" ry="10" fill="#facc15" stroke="#a16207" strokeWidth="2.5" />
  </g>
);

// ============================================================================
// SCENE 1 (0 - 370f | 370f): PAGI DI SUDUT PASAR TRADISIONAL & LAPAK SAYUR
// ============================================================================
const Scene1PagiDiSudutPasarTradisional: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const revealSign = interpolate(frame, [52, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bulbGlow = 0.78 + Math.sin(frame * 0.14) * 0.22;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="morningMarketSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="60%" stopColor="#fef9c3" />
            <stop offset="100%" stopColor="#fed7aa" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#morningMarketSky)" />

        {/* Wooden Wooden Shelving & Market Backdrop Stalls */}
        <rect x="75" y="1020" width="465" height="460" fill="#fed7aa" stroke="#78350f" strokeWidth="4" />
        <rect x="115" y="1100" width="380" height="22" fill="#92400e" stroke="#451a03" strokeWidth="3" />
        <rect x="115" y="1240" width="380" height="22" fill="#92400e" stroke="#451a03" strokeWidth="3" />

        <MarketStallTimberRoof bulbGlow={bulbGlow} />

        {/* Painted Wooden Stall Board Nailed To Roof Beam After CoverBadge */}
        <g opacity={revealSign} transform="translate(275, 845)">
          <rect x="0" y="0" width="530" height="68" rx="10" fill="#14532d" stroke="#78350f" strokeWidth="5" />
          <text x="265" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fef08a">
            🌅 PASAR PAGI • LAPAK SAYUR SEDERHANA
          </text>
        </g>

        <rect x="0" y="1480" width="1080" height="80" fill="#d6d3d1" stroke="#44403c" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#78350f" stroke="#451a03" strokeWidth="6" />

        <TopInfoCard
          title="🌅 PAGI DI PASAR TRADISIONAL • SAPAAN HANGAT WARGA"
          line1="Di balik lapak sayur sederhana yang dipenuhi keranjang bambu segar,"
          line2="pedagang kecil memulai hari menyapa warga pasar dengan senyum tulus."
          strokeColor="#d97706"
          titleColor="#92400e"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      <div style={{ position: "absolute", left: 715, top: 1105 }}>
        <DedaunCharacter role="istri_pekerja" action="laugh" facing="left" scale={0.65} />
      </div>

      <div style={{ position: "absolute", left: 235, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="right" scale={0.72} hideProps />
      </div>

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={115} width={485} tableY={1435} bodyFill="#92400e" panelFill="#78350f" trimFill="#b45309">
          <ProduceBasketsOnCounter />
          <text x="242" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fef08a">
            🥬 LAPAK SAYUR SEGAR PAGI
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (370 - 727f | 357f): KEUNTUNGAN TIPIS DI LAPAK NYATA, HATI LAPANG
// ============================================================================
const Scene2KeuntunganTipisTanpaKaku: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const bulbGlow = 0.8 + Math.sin(frame * 0.14) * 0.2;
  const heartPop = spring({
    frame: Math.max(0, frame - 185),
    fps,
    config: { damping: 12 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x="0" y="0" width="1080" height="1480" fill="#fde68a" />

        {/* Real Market Stall Rear Wooden Partition & Storage Shelves */}
        <rect x="445" y="885" width="545" height="595" fill="#fed7aa" stroke="#78350f" strokeWidth="5" />
        {/* Nailed Handwritten Wooden Chalkboard On Stall Wall (Modest Profit, NOT Giant PPT Box!) */}
        <g transform="translate(530, 885)">
          <rect x="0" y="0" width="380" height="175" rx="8" fill="#1e293b" stroke="#78350f" strokeWidth="8" />
          <text x="190" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
            📝 CATATAN LAPAK HARI INI:
          </text>
          <text x="190" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#e2e8f0">
            • Untung Tipis: Putar Modal Esok
          </text>
          <text x="190" y="132" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#86efac">
            • Cukup Makan Keluarga ✓
          </text>
        </g>

        <MarketStallTimberRoof bulbGlow={bulbGlow} />

        {/* Subtle Heart Pop Above Vendor Head On Spoken Beat */}
        <g transform={`translate(285, 920) scale(${heartPop})`}>
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#15803d" stroke="#ffffff" strokeWidth="6" paintOrder="stroke">
            💚 TIDAK HITUNGAN KAKU!
          </text>
        </g>

        <rect x="0" y="1480" width="1080" height="80" fill="#d6d3d1" stroke="#44403c" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#78350f" stroke="#451a03" strokeWidth="6" />

        <TopInfoCard
          title="🪙 UNTUNG TAK SEBERAPA, NAMUN HATI SELALU LAPANG"
          line1="Laba harian hanya cukup memutar modal dagangan dan makan keluarga,"
          line2="tetapi ia tidak pernah berhitung kaku ataupun bermuka masam kepada warga."
          strokeColor="#15803d"
          titleColor="#166534"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      <div style={{ position: "absolute", left: 135, top: 1105 }}>
        <DedaunCharacter role="pekerja_harian" action="proud" facing="right" scale={0.65} />
      </div>

      <div style={{ position: "absolute", left: 575, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.72} hideProps />
      </div>

      {/* Wooden Produce Counter With Small Metal Change Tin Resting On Top */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={450} width={530} tableY={1435} bodyFill="#92400e" panelFill="#78350f" trimFill="#b45309">
          <ProduceBasketsOnCounter />
          <rect x="462" y="-32" width="52" height="32" rx="4" fill="#cbd5e1" stroke="#1e293b" strokeWidth="3" />
          <text x="265" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fef08a">
            😊 BERDAGANG DENGAN IKHLAS
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (727 - 1101f | 374f): MELEBIHKAN TIMBANGAN FISIK DI ATAS MEJA LAPAK
// Timbangan duduk hijau berdiri nyata di atas meja kayu lapak sayur!
// ============================================================================
const Scene3RinganTanganMelebihkanTimbangan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const bulbGlow = 0.8 + Math.sin(frame * 0.14) * 0.2;
  const needleAngle =
    frame < 165
      ? interpolate(frame, [25, 115], [-55, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : interpolate(frame, [165, 240], [0, 38], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const extraDropped = frame >= 165;
  const extraHandDrop = interpolate(frame, [145, 200], [-65, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#dcfce7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="stallWarmBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#stallWarmBg)" />
        <MarketStallTimberRoof bulbGlow={bulbGlow} />

        {/* Live Market Scale Status Text In Open Air Above Stall */}
        <g transform="translate(540, 915)">
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="26" fontWeight="900" fill={extraDropped ? "#15803d" : "#92400e"} stroke="#ffffff" strokeWidth="6" paintOrder="stroke">
            {extraDropped ? "⚖️ JARUM MELEWATI 1 KG PAS (+IKHLAS ✓)" : "⚖️ MENIMBANG PESANAN SAYUR..."}
          </text>
        </g>

        <rect x="0" y="1480" width="1080" height="80" fill="#d6d3d1" stroke="#44403c" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#78350f" stroke="#451a03" strokeWidth="6" />

        <TopInfoCard
          title="⚖️ RINGAN TANGAN MELEBIHKAN JARUM TIMBANGAN"
          line1="Saat pembeli langganan menimbang sayur, tangannya menambah segenggam lagi"
          line2="hingga jarum miring melewati garis pas demi ketenangan dan keikhlasan hati."
          strokeColor="#16a34a"
          titleColor="#15803d"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      {/* Loyal Customer Watching Scale Happily On Right (feet at 1545) */}
      <div style={{ position: "absolute", left: 735, top: 1105 }}>
        <DedaunCharacter role="istri_pekerja" action="laugh" facing="left" scale={0.65} />
      </div>

      {/* Vendor Behind Vegetable Counter Reaching Toward Physical Scale (top = 1075 behind tableY = 1435) */}
      <div style={{ position: "absolute", left: 165, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" action="proud" facing="right" scale={0.72} hideProps />
      </div>

      {/* FOREGROUND STALL COUNTER WITH VINTAGE GREEN DIAL SCALE RESTING SOLIDLY ON COUNTERTOP */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={95} width={545} tableY={1435} bodyFill="#92400e" panelFill="#78350f" trimFill="#b45309">
          {/* Produce Baskets On Left End Of Stall Counter */}
          <rect x="35" y="-36" width="122" height="36" rx="8" fill="#d97706" stroke="#451a03" strokeWidth="3.5" />
          <circle cx="70" cy="-42" r="16" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
          <circle cx="105" cy="-48" r="18" fill="#22c55e" stroke="#14532d" strokeWidth="3" />

          {/* VINTAGE EMERALD DIAL SCALE RESTING RIGHT ON THE TABLETOP (base y = 0!) */}
          <g transform="translate(390, -142)">
            {/* Pan Bowl Top */}
            <path d="M -88 -105 L 88 -105 L 62 -72 L -62 -72 Z" fill="#cbd5e1" stroke="#1e293b" strokeWidth="4.5" />
            <rect x="-10" y="-72" width="20" height="24" fill="#475569" stroke="#1e293b" strokeWidth="3.5" />
            {/* Veggies In Pan + Extra Handful Dropping In */}
            <circle cx="-22" cy="-115" r="15" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
            <circle cx="8" cy="-118" r="16" fill="#22c55e" stroke="#14532d" strokeWidth="3" />
            <g transform={`translate(34, ${-118 + extraHandDrop})`}>
              <circle cx="0" cy="0" r="14" fill="#ef4444" stroke="#7f1d1d" strokeWidth="3" />
              <circle cx="-12" cy="-10" r="12" fill="#4ade80" stroke="#14532d" strokeWidth="2.5" />
            </g>

            {/* Scale Housing Standing Solidly To Tabletop y=+142 */}
            <rect x="-92" y="-48" width="184" height="190" rx="18" fill="#15803d" stroke="#0f172a" strokeWidth="5" />
            <circle cx="0" cy="48" r="72" fill="#ffffff" stroke="#0f172a" strokeWidth="4.5" />
            <line x1="0" y1="-20" x2="0" y2="-4" stroke="#16a34a" strokeWidth="4" />
            <path d="M 12 -16 A 64 64 0 0 1 56 20" fill="none" stroke="#facc15" strokeWidth="10" opacity="0.7" />
            <g transform={`translate(0, 48) rotate(${needleAngle})`}>
              <polygon points="-5,10 0,-60 5,10" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
              <circle cx="0" cy="0" r="10" fill="#0f172a" />
            </g>
          </g>

          <text x="272" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fef08a">
            ⚖️ TIMBANGAN PENUH IKHLAS
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1101 - 1451f | 350f): BONUS SEIKAT DAUN BAWANG & CABAI KE KERANJANG
// ============================================================================
const Scene4BonusDaunBawangDanCabai: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const bulbGlow = 0.8 + Math.sin(frame * 0.14) * 0.2;
  const tossT = interpolate(frame, [45, 160], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bonusX = interpolate(tossT, [0, 1], [415, 675]);
  const bonusY = interpolate(tossT, [0, 0.5, 1], [1340, 1140, 1345]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x="0" y="0" width="1080" height="1480" fill="#fef9c3" />
        <MarketStallTimberRoof bulbGlow={bulbGlow} />

        {/* Real Wooden Market Shelving Wall Showing Stocked Vegetable Baskets */}
        <rect x="85" y="965" width="445" height="470" fill="#fed7aa" stroke="#78350f" strokeWidth="4.5" />
        <rect x="115" y="1045" width="385" height="20" fill="#92400e" stroke="#451a03" strokeWidth="3" />
        <text x="307" y="1028" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#14532d">
          🌿 STOK DAUN BAWANG &amp; CABAI SEGAR
        </text>

        <rect x="0" y="1480" width="1080" height="80" fill="#d6d3d1" stroke="#44403c" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#78350f" stroke="#451a03" strokeWidth="6" />

        <TopInfoCard
          title="🌿 BONUS DAUN BAWANG & CABAI • BUKAN KAYA, TAPI LAPANG"
          line1="Sambil tersenyum ramah, ia selipkan bonus daun bawang dan beberapa cabai"
          line2="ke kantong langganan—bukan karena harta berlebih, melainkan hati yang lapang."
          strokeColor="#dc2626"
          titleColor="#b91c1c"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      {/* Delighted Customer Receiving Bonus Produce On Right (feet at 1545) */}
      <div style={{ position: "absolute", left: 735, top: 1105 }}>
        <DedaunCharacter role="perantau" action="laugh" facing="left" scale={0.65} hideProps />
      </div>

      {/* Smiling Vendor Behind Counter (top = 1075 behind tableY = 1435) */}
      <div style={{ position: "absolute", left: 215, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="right" scale={0.72} hideProps />
      </div>

      {/* FOREGROUND STALL + REAL WOVEN SHOPPING BAG + ARCADED BONUS SCALLIONS & CHILIES */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={115} width={485} tableY={1435} bodyFill="#92400e" panelFill="#78350f" trimFill="#b45309">
          <ProduceBasketsOnCounter />
          <text x="242" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fef08a">
            🌶️ SELALU ADA BONUS TULUS
          </text>
        </ForegroundDesk>

        {/* Customer's Open Woven Market Basket Waiting On Right Edge */}
        <g transform="translate(655, 1345)">
          <path d="M -52 0 L 52 0 L 40 92 L -40 92 Z" fill="#d97706" stroke="#451a03" strokeWidth="4.5" />
          <path d="M -36 0 Q 0 -46 36 0" fill="none" stroke="#78350f" strokeWidth="5" />
        </g>

        {/* Physical Bundle of Tied Scallions + Red Chilies Arcing Directly Into Shopping Basket */}
        <g transform={`translate(${bonusX}, ${bonusY})`}>
          <g transform="rotate(-18)">
            <rect x="-12" y="-58" width="10" height="75" rx="4" fill="#22c55e" stroke="#14532d" strokeWidth="2.5" />
            <rect x="0" y="-64" width="10" height="82" rx="4" fill="#16a34a" stroke="#14532d" strokeWidth="2.5" />
            <rect x="12" y="-56" width="10" height="75" rx="4" fill="#4ade80" stroke="#14532d" strokeWidth="2.5" />
            <rect x="-15" y="-12" width="40" height="8" rx="3" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2" />
          </g>
          <path d="M 22 -18 Q 38 6 24 28 Q 14 8 22 -18 Z" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
          <path d="M 38 -12 Q 52 12 40 32 Q 28 12 38 -12 Z" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.5" />
        </g>

        {/* Clean Floating Bonus Label Right Above Arcing Veggies (No Giant Box!) */}
        <text x="645" y="1075" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#14532d" stroke="#ffffff" strokeWidth="6" paintOrder="stroke">
          + SEIKAT DAUN BAWANG &amp; CABAI BONUS! 🌿🌶️
        </text>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1451 - 1773f | 322f): PEMBELI PULANG HATI GEMBIRA & KEPERCAYAAN
// ============================================================================
const Scene5PembeliPulangHatiGembira: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const walkRight = interpolate(frame, [0, 322], [0, 95]);
  const carX = interpolate(frame, [0, 322], [-340, 1140]);
  const wheelRot = frame * 13;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="warmMorningLaneSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="60%" stopColor="#fef9c3" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#warmMorningLaneSky)" />
        <circle cx="885" cy="545" r="92" fill="#fde047" opacity="0.72" />

        {/* Real Traditional Market Gate Arch & Warm Neighborhood Houses */}
        <g transform="translate(80, 985)">
          <circle cx="95" cy="115" r="88" fill="#16a34a" stroke="#14532d" strokeWidth="5" />
          <rect x="82" y="195" width="26" height="300" fill="#78350f" stroke="#451a03" strokeWidth="4" />
        </g>
        <g transform="translate(650, 1050)">
          <rect x="0" y="95" width="320" height="335" fill="#fffbeb" stroke="#78350f" strokeWidth="5" />
          <polygon points="-20,95 160,10 340,95" fill="#dc2626" stroke="#7f1d1d" strokeWidth="5" />
          <rect x="55" y="165" width="75" height="90" rx="6" fill="#bae6fd" stroke="#1e293b" strokeWidth="4" />
          <rect x="190" y="165" width="75" height="90" rx="6" fill="#bae6fd" stroke="#1e293b" strokeWidth="4" />
        </g>

        {/* Wooden Market Street Arch Sign Mounted On Posts (Physical World!) */}
        <g transform="translate(185, 760)">
          <line x1="40" y1="75" x2="40" y2="720" stroke="#78350f" strokeWidth="14" />
          <line x1="670" y1="75" x2="670" y2="720" stroke="#78350f" strokeWidth="14" />
          <rect x="0" y="0" width="710" height="82" rx="12" fill="#14532d" stroke="#78350f" strokeWidth="6" />
          <text x="355" y="50" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fef08a">
            🏘️ KANTONG PENUH • PERSAUDARAAN HANGAT DI PASAR ❤️
          </text>
        </g>

        <rect x="0" y="1480" width="1080" height="80" fill="#cbd5e1" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1740" x2="1080" y2="1740" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" />

        <TopInfoCard
          title="❤️ PULANG DENGAN HATI GEMBIRA & RASA PERCAYA"
          line1="Pembeli langganan melangkah pulang membawa kantong belanja lebih penuh,"
          line2="menumbuhkan ikatan percaya dan kehangatan tulus antarwarga sekitar."
          strokeColor="#16a34a"
          titleColor="#15803d"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      <div style={{ position: "absolute", left: 165 + walkRight, top: 1105 }}>
        <DedaunCharacter role="istri_pekerja" action="laugh" facing="right" scale={0.65} />
      </div>
      <div style={{ position: "absolute", left: 375 + walkRight * 0.7, top: 1105 }}>
        <DedaunCharacter role="perantau" action="proud" facing="right" scale={0.65} hideProps />
      </div>
      <div style={{ position: "absolute", left: 745, top: 1105 }}>
        <DedaunCharacter role="tuan_rumah" action="laugh" facing="left" scale={0.65} />
      </div>

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform={`translate(${carX}, 1485)`}>
          <ellipse cx="145" cy="182" rx="135" ry="12" fill="rgba(15, 23, 42, 0.4)" />
          <path d="M 10 42 L 225 42 L 270 92 L 275 152 L 10 152 Z" fill="#0284c7" stroke="#0f172a" strokeWidth="5" />
          <rect x="28" y="60" width="58" height="44" rx="6" fill="#e0f2fe" stroke="#0f172a" strokeWidth="3.5" />
          <polygon points="104,60 198,60 238,104 104,104" fill="#bae6fd" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="256" y="114" width="18" height="18" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
          <g transform={`translate(72, 152) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="28" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4.5" />
            <circle cx="0" cy="0" r="12" fill="#64748b" />
          </g>
          <g transform={`translate(215, 152) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="28" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4.5" />
            <circle cx="0" cy="0" r="12" fill="#64748b" />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1773 - 2117f | 344f): PENUTUP — KETULUSAN MENGUNDANG BERKAH
// ============================================================================
const Scene6PenutupKetulusanMengundangBerkah: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const sunGlow = 1 + Math.sin(frame * 0.1) * 0.04;
  const bulbGlow = 0.8 + Math.sin(frame * 0.14) * 0.2;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="blessedDawnSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fef9c3" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#blessedDawnSky)" />

        <g transform={`translate(540, 560) scale(${sunGlow})`}>
          <circle cx="0" cy="0" r="155" fill="#fde047" opacity="0.34" />
          <circle cx="0" cy="0" r="102" fill="#facc15" opacity="0.72" />
        </g>

        <MarketStallTimberRoof bulbGlow={bulbGlow} />

        {/* Clean Sky Quote Integrated Directly Above Canopy */}
        <text x="540" y="925" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#14532d" stroke="#ffffff" strokeWidth="6" paintOrder="stroke">
          ⚖️ REZEKI TENANG &amp; PELANGGAN SETIA ✨
        </text>

        <rect x="0" y="1480" width="1080" height="80" fill="#cbd5e1" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#78350f" stroke="#451a03" strokeWidth="6" />

        <TopInfoCard
          title="💚 KETULUSAN TAK PERLU MENUNGGU DOMPET PENUH"
          line1="Dari untung tipis di sudut pasar, seikat daun bawang & ekstra timbangan"
          line2="melahirkan senyum ramah, pelanggan setia, dan rezeki tenang tak putus."
          line3="Kebaikan sederhana selalu memulangkan berkah bagi sesama! 🌿"
          strokeColor="#15803d"
          titleColor="#166534"
          line2Color="#15803d"
          line3Color="#b45309"
          popScale={cardPop}
        />
      </svg>

      <div style={{ position: "absolute", left: 635, top: 1105 }}>
        <DedaunCharacter role="istri_pekerja" action="proud" facing="left" scale={0.65} />
      </div>
      <div style={{ position: "absolute", left: 815, top: 1105 }}>
        <DedaunCharacter role="pekerja_harian" action="laugh" facing="left" scale={0.65} />
      </div>

      <div style={{ position: "absolute", left: 235, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="right" scale={0.72} hideProps />
      </div>

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={115} width={485} tableY={1435} bodyFill="#92400e" panelFill="#78350f" trimFill="#b45309">
          <ProduceBasketsOnCounter />
          <text x="242" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fef08a">
            💚 LAPAK PENUH PELANGGAN SETIA
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: TIMBANGAN PASAR TRADISIONAL (DEDAUN STYLE)
// ============================================================================
export const TimbanganPasarExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fefae0" }}>
      <Audio src={staticFile("audio/timbangan_pasar_narasi.mp3")} />
      <BackgroundBgm preset="dedaun_hangat" durationInFrames={DURATION_IN_FRAMES} volume={0.12} />
      <SceneSfxCue from={892} durationInFrames={30} sfx="stamp" volume={0.40} />
      <SceneSfxCue from={1146} durationInFrames={30} sfx="stamp" volume={0.36} />
      <VehicleSfxCue from={1530} durationInFrames={84} kind="car_pass" volume={0.34} />

      <Series>
        <Series.Sequence durationInFrames={370}>
          <Scene1PagiDiSudutPasarTradisional />
        </Series.Sequence>
        <Series.Sequence durationInFrames={357}>
          <Scene2KeuntunganTipisTanpaKaku />
        </Series.Sequence>
        <Series.Sequence durationInFrames={374}>
          <Scene3RinganTanganMelebihkanTimbangan />
        </Series.Sequence>
        <Series.Sequence durationInFrames={350}>
          <Scene4BonusDaunBawangDanCabai />
        </Series.Sequence>
        <Series.Sequence durationInFrames={322}>
          <Scene5PembeliPulangHatiGembira />
        </Series.Sequence>
        <Series.Sequence durationInFrames={344}>
          <Scene6PenutupKetulusanMengundangBerkah />
        </Series.Sequence>
      </Series>

      <CoverBadge
        label="KEHANGATAN LOKAL"
        title="LEBIHKAN TIMBANGAN?"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark preset="negeri_dongeng" />

      <DedaunSubtitle words={SUBTITLE_WORDS} top="88.5%" />
    </AbsoluteFill>
  );
};
