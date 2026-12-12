import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  Series,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  DedaunCharacter,
  DedaunSubtitle,
  Watermark,
  WordCue,
} from "./components/dedaun";
import { CoverBadge } from "./components/timeforge/CoverBadge";
import subtitlesData from "../content/obrolan-teras-pagi/subtitles.json";

export const DURATION_IN_FRAMES = 2315; // 75.95s @ 30 FPS + 36f padding
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// REUSABLE FOREGROUND INFO CONTAINER (Y = 168..363)
// ============================================================================
interface TopInfoCardProps {
  title: string;
  line1: string;
  line2: string;
  bgColor?: string;
  strokeColor?: string;
  titleColor?: string;
  line1Color?: string;
  line2Color?: string;
  popScale?: number;
}

const TopInfoCard: React.FC<TopInfoCardProps> = ({
  title,
  line1,
  line2,
  bgColor = "rgba(254, 250, 224, 0.96)",
  strokeColor = "#d97706",
  titleColor = "#92400e",
  line1Color = "#1e293b",
  line2Color = "#15803d",
  popScale = 1,
}) => (
  <g transform={`translate(70, 168) scale(${popScale})`}>
    <rect
      x="0"
      y="0"
      width="940"
      height="195"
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
  </g>
);

// ============================================================================
// REUSABLE SOLID MODESTY-PANEL COUNTER / DESK (Y = 1435, covers legs 1465..1660)
// ============================================================================
const ForegroundCounter: React.FC<{
  x: number;
  width: number;
  tableY?: number;
  bodyFill?: string;
  trimFill?: string;
  children?: React.ReactNode;
}> = ({
  x,
  width,
  tableY = 1435,
  bodyFill = "#92400e",
  trimFill = "#b45309",
  children,
}) => (
  <g transform={`translate(${x}, ${tableY})`}>
    <rect x="28" y="30" width={width - 56} height="195" fill={bodyFill} stroke="#1e293b" strokeWidth="5" />
    <rect x="54" y="52" width={width - 108} height="142" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="4" />
    <rect x="20" y="30" width="28" height="230" fill="#451a03" stroke="#1e293b" strokeWidth="5" />
    <rect x={width - 48} y="30" width="28" height="230" fill="#451a03" stroke="#1e293b" strokeWidth="5" />
    <rect x="0" y="0" width={width} height="32" rx="8" fill={trimFill} stroke="#1e293b" strokeWidth="5" />
    {children}
  </g>
);

// ============================================================================
// CHIBI ANAK SEKOLAH (DEDAUN-STYLE ELEMENTARY SCHOOL CHILD)
// Clean vector child character in neat Indonesian school uniform & waving!
// ============================================================================
const ChibiAnakSekolah: React.FC<{
  x: number;
  feetY: number;
  waving?: boolean;
  facing?: "left" | "right";
}> = ({ x, feetY, waving = false, facing = "right" }) => {
  const flip = facing === "left" ? -1 : 1;
  return (
    <g transform={`translate(${x}, ${feetY}) scale(${flip}, 1)`}>
      <ellipse cx="0" cy="0" rx="48" ry="9" fill="rgba(0,0,0,0.28)" />
      {/* School Shorts & Shoes */}
      <rect x="-26" y="-68" width="20" height="62" rx="5" fill="#b91c1c" stroke="#1e293b" strokeWidth="3" />
      <rect x="6" y="-68" width="20" height="62" rx="5" fill="#b91c1c" stroke="#1e293b" strokeWidth="3" />
      <ellipse cx="-16" cy="-2" rx="14" ry="7" fill="#0f172a" />
      <ellipse cx="16" cy="-2" rx="14" ry="7" fill="#0f172a" />
      {/* Crisp White Shirt + Backpack */}
      <rect x="-42" y="-158" width="22" height="72" rx="8" fill="#0284c7" stroke="#1e293b" strokeWidth="3" />
      <rect x="-32" y="-168" width="64" height="104" rx="14" fill="#ffffff" stroke="#1e293b" strokeWidth="3.5" />
      {/* Raised Waving Arm */}
      {waving ? (
        <rect
          x="26"
          y="-205"
          width="16"
          height="55"
          rx="8"
          fill="#ffffff"
          stroke="#1e293b"
          strokeWidth="3"
          transform="rotate(24 34 -160)"
        />
      ) : (
        <rect x="28" y="-155" width="16" height="55" rx="8" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
      )}
      {/* Chibi Head */}
      <g transform="translate(0, -214)">
        <circle cx="0" cy="-6" r="44" fill="#1e293b" />
        <circle cx="0" cy="2" r="39" fill="#f5d0b5" stroke="#1e293b" strokeWidth="3" />
        <circle cx="-13" cy="0" r="4.5" fill="#0f172a" />
        <circle cx="13" cy="0" r="4.5" fill="#0f172a" />
        <ellipse cx="-22" cy="10" rx="7" ry="4" fill="rgba(244, 114, 182, 0.4)" />
        <ellipse cx="22" cy="10" rx="7" ry="4" fill="rgba(244, 114, 182, 0.4)" />
        <path d="M -11 16 Q 0 26 11 16" fill="none" stroke="#b91c1c" strokeWidth="3" strokeLinecap="round" />
      </g>
    </g>
  );
};

// ============================================================================
// PROPORTIONAL INDONESIAN FAMILY MOTORCYCLE (DRIVING FORWARD LEFT-TO-RIGHT!)
// Headlight on right side, wheels rotating clockwise, rider wearing retro helmet
// ============================================================================
const ProportionalMotorbikeAndRider: React.FC<{
  x: number;
  y: number; // Bottom tire contact Y
  wheelRot: number;
}> = ({ x, y, wheelRot }) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Ground Shadow */}
    <ellipse cx="120" cy="2" rx="125" ry="14" fill="rgba(0,0,0,0.38)" />

    {/* Rider Body (Father in Jacket & Retro Helmet Sitting Upright on Saddle) */}
    <g transform="translate(105, -135)">
      {/* Legs Sitting on Footboard */}
      <rect x="-10" y="25" width="28" height="68" rx="8" fill="#1e293b" stroke="#0f172a" strokeWidth="3.5" transform="rotate(-18)" />
      {/* Jacket Torso */}
      <rect x="-32" y="-58" width="68" height="92" rx="14" fill="#78350f" stroke="#0f172a" strokeWidth="4" />
      {/* Scarf */}
      <rect x="-20" y="-62" width="44" height="18" rx="6" fill="#d97706" />
      {/* Arm Reaching Handlebar on Right */}
      <rect x="22" y="-42" width="64" height="18" rx="8" fill="#78350f" stroke="#0f172a" strokeWidth="3" transform="rotate(14 22 -42)" />
      {/* Head with Retro Cream Helmet */}
      <g transform="translate(4, -98)">
        <circle cx="0" cy="-2" r="36" fill="#fef3c7" stroke="#d97706" strokeWidth="4" />
        <circle cx="10" cy="4" r="24" fill="#f5d0b5" />
        <path d="M 10 -12 Q 20 -16 26 -10" fill="none" stroke="#1e293b" strokeWidth="3" />
        <path d="M 14 14 Q 24 20 30 14" fill="none" stroke="#78350f" strokeWidth="2.5" />
      </g>
    </g>

    {/* Scooter / Bebek Frame Facing Right (Forward Direction!) */}
    <path
      d="M 30 -72 L 135 -72 L 165 -118 L 195 -118 L 218 -58 L 198 -42 L 42 -42 Z"
      fill="#0284c7"
      stroke="#0f172a"
      strokeWidth="4.5"
    />
    {/* Comfortable Black Seat */}
    <path d="M 48 -78 L 132 -78 L 122 -96 L 54 -96 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="3.5" />
    {/* Rear Work Box / Exhaust */}
    <rect x="12" y="-52" width="52" height="14" rx="4" fill="#475569" stroke="#0f172a" strokeWidth="3" />
    {/* Handlebar & Mirror on Right */}
    <line x1="175" y1="-118" x2="188" y2="-135" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
    {/* Bright LED Headlight on Right Front + Light Beam */}
    <rect x="196" y="-96" width="18" height="22" rx="6" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
    <polygon points="214,-85 335,-120 335,-48" fill="#fef08a" opacity="0.32" />

    {/* Front & Rear Rotating Wheels */}
    {[48, 198].map((wx, idx) => (
      <g key={`moto-w-${idx}`} transform={`translate(${wx}, -32) rotate(${wheelRot})`}>
        <circle cx="0" cy="0" r="32" fill="#0f172a" stroke="#94a3b8" strokeWidth="5" />
        <circle cx="0" cy="0" r="16" fill="#cbd5e1" />
        <line x1="-16" y1="0" x2="16" y2="0" stroke="#0f172a" strokeWidth="3.5" />
        <line x1="0" y1="-16" x2="0" y2="16" stroke="#0f172a" strokeWidth="3.5" />
      </g>
    ))}
  </g>
);

// ============================================================================
// SCENE 1 (0 - 401f | 401f): MOMEN SUNYI PAGI HARI SEBELUM BERANGKAT
// ============================================================================
const Scene1MomenSunyiPagi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="dawnLivingWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
        </defs>

        {/* Warm Sunlit Home Living Wall & Tiled Floor */}
        <rect x="0" y="0" width="1080" height="1595" fill="url(#dawnLivingWall)" />
        <rect x="0" y="1335" width="1080" height="260" fill="#fcd34d" stroke="#78350f" strokeWidth="5" />
        <rect x="0" y="1595" width="1080" height="325" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Morning Sunbeams Streaming Through Large Front Living Window */}
        <g transform="translate(95, 620)">
          <rect x="0" y="0" width="320" height="360" rx="14" fill="#bae6fd" stroke="#78350f" strokeWidth="10" />
          <circle cx="85" cy="240" r="55" fill="#fef08a" opacity="0.85" />
          <line x1="160" y1="0" x2="160" y2="360" stroke="#78350f" strokeWidth="7" />
          <line x1="0" y1="180" x2="320" y2="180" stroke="#78350f" strokeWidth="7" />
        </g>

        {/* Wall Clock Showing Quiet Early Morning (06:15) */}
        <g transform="translate(825, 690)">
          <circle cx="0" cy="0" r="88" fill="#ffffff" stroke="#78350f" strokeWidth="8" />
          <line x1="0" y1="0" x2="0" y2="56" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
          <line x1="0" y1="0" x2="48" y2="0" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="0" cy="0" r="7" fill="#1e293b" />
          <rect x="-70" y="106" width="140" height="42" rx="10" fill="#dcfce7" stroke="#15803d" strokeWidth="3.5" />
          <text x="0" y="133" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#166534">
            ⏰ 06:15 PAGI
          </text>
        </g>

        {/* Warm Side Coat Rack & Potted Home Plant */}
        <g transform="translate(520, 1290)">
          <rect x="-35" y="110" width="70" height="75" rx="8" fill="#b45309" stroke="#1e293b" strokeWidth="4.5" />
          <ellipse cx="0" cy="70" rx="46" ry="52" fill="#16a34a" stroke="#14532d" strokeWidth="4" />
        </g>

        <TopInfoCard
          title="🌅 MOMEN SUNYI & HANGAT DI PAGI HARI"
          line1="Sebelum anggota keluarga berangkat menjalani rutinitas masing-masing,"
          line2="ada kasih sederhana yang diam-diam menjaga langkah setiap hari."
          popScale={cardPop}
        />
      </svg>

      {/* Mother & Father Beginning Quiet Morning Routine on Floor (feet at 1595) */}
      <div style={{ position: "absolute", left: 175, top: 1155 }}>
        <DedaunCharacter role="perantau" action="idle" facing="right" scale={0.68} hideProps />
      </div>
      <div style={{ position: "absolute", left: 665, top: 1160 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.66} hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (401 - 801f | 400f): IBU MERAPIKAN BEKAL DI MEJA DAPUR & AYAH BERSIAP
// ============================================================================
const Scene2DapurBekalIbu: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const steamWave = (frame * 1.9) % 45;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Authentic Complete Kitchen Interior (Kulkas, Rak Bumbu, Jendela, Kompor) */}
        <rect x="0" y="0" width="1080" height="1595" fill="#fef9c3" />
        <rect x="0" y="1280" width="1080" height="315" fill="#fde68a" stroke="#78350f" strokeWidth="4" />
        <rect x="0" y="1595" width="1080" height="325" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Pastel Blue Refrigerator on Far Left */}
        <g transform="translate(65, 840)">
          <rect x="0" y="0" width="195" height="585" rx="18" fill="#bae6fd" stroke="#1e293b" strokeWidth="6" />
          <line x1="0" y1="195" x2="195" y2="195" stroke="#1e293b" strokeWidth="5" />
          <rect x="160" y="95" width="12" height="65" rx="4" fill="#475569" />
          <rect x="160" y="245" width="12" height="115" rx="4" fill="#475569" />
        </g>

        {/* Sunlit Kitchen Window + Hanging Spice Rack */}
        <g transform="translate(345, 585)">
          <rect x="0" y="0" width="280" height="285" rx="12" fill="#e0f2fe" stroke="#78350f" strokeWidth="8" />
          <line x1="140" y1="0" x2="140" y2="285" stroke="#78350f" strokeWidth="5" />
          <line x1="0" y1="142" x2="280" y2="142" stroke="#78350f" strokeWidth="5" />
        </g>

        <g transform="translate(690, 620)">
          <rect x="0" y="0" width="295" height="16" rx="4" fill="#92400e" stroke="#1e293b" strokeWidth="4" />
          {[35, 95, 165, 230].map((jx, idx) => (
            <rect key={`jar-${idx}`} x={jx} y="-46" width="36" height="46" rx="6" fill={idx % 2 === 0 ? "#ef4444" : "#f59e0b"} stroke="#1e293b" strokeWidth="3" />
          ))}
        </g>

        <TopInfoCard
          title="🍱 IBU MERAPIKAN BEKAL & AYAH BERSIAP"
          line1="Di dapur yang masih sejuk, Ibu menyiapkan kotak bekal hangat,"
          line2="sementara Ayah memastikan perlengkapan kerja tersimpan rapi di tas."
          strokeColor="#16a34a"
          titleColor="#15803d"
          line2Color="#b45309"
          popScale={cardPop}
        />
      </svg>

      {/* Mother Behind Kitchen Prep Counter (top: 1110 -> legs 100% hidden by counter panel!) */}
      <div style={{ position: "absolute", left: 265, top: 1110 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="right" scale={0.72} hideProps />
      </div>

      {/* Father Beside Counter Adjusting Bag & Jacket (feet at 1595) */}
      <div style={{ position: "absolute", left: 745, top: 1155 }}>
        <DedaunCharacter role="perantau" action="proud" facing="left" scale={0.66} hideProps />
      </div>

      {/* FOREGROUND KITCHEN PREP COUNTER WITH BENTO BOX, THERMOS & STOVE */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
        <ForegroundCounter x={125} width={585} bodyFill="#b45309" trimFill="#d97706">
          {/* Warm Stove Burner + Steaming Pan on Left */}
          <rect x="48" y="-12" width="110" height="12" fill="#334155" stroke="#0f172a" strokeWidth="3" />
          <path d="M 65 -12 Q 103 -30 140 -12 Z" fill="#38bdf8" opacity="0.85" />
          <path d="M 60 -28 L 145 -28 L 135 -12 L 70 -12 Z" fill="#1e293b" />
          <path d={`M 95 ${-34 - steamWave} Q 85 ${-52 - steamWave} 102 ${-68 - steamWave}`} fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity={1 - steamWave / 45} />

          {/* Colorful Lunchbox ("KOTAK BEKAL AYAH") + Thermos Bottle */}
          <rect x="275" y="-32" width="98" height="32" rx="6" fill="#22c55e" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="272" y="-42" width="104" height="14" rx="4" fill="#fef08a" stroke="#1e293b" strokeWidth="3" />
          <rect x="405" y="-58" width="32" height="58" rx="6" fill="#0284c7" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="465" y="-28" width="36" height="28" rx="4" fill="#ffffff" stroke="#1e293b" strokeWidth="3.5" />
        </ForegroundCounter>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (801 - 1211f | 410f): OBROLAN SINGKAT & PESAN PENUH DOA DI TERAS
// ============================================================================
const Scene3ObrolanDoaDiTeras: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="terraceDawnSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="60%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#terraceDawnSky)" />
        <circle cx="850" cy="520" r="88" fill="#fef08a" opacity="0.72" />

        {/* Home Facade & Shady Terrace Canopy in Background */}
        <g transform="translate(80, 690)">
          <rect x="0" y="135" width="920" height="620" fill="#fef9c3" stroke="#1e293b" strokeWidth="6" />
          <polygon points="-35,140 460,0 955,140" fill="#c2410c" stroke="#1e293b" strokeWidth="6" />
          {/* Wooden Front Door & Window */}
          <rect x="120" y="295" width="145" height="390" rx="8" fill="#92400e" stroke="#1e293b" strokeWidth="5" />
          <rect x="580" y="275" width="215" height="175" rx="10" fill="#bae6fd" stroke="#1e293b" strokeWidth="5" />
        </g>

        {/* Wooden Back Terrace Railing Along Back Edge (Rendered BEFORE characters!) */}
        <g transform="translate(0, 1365)">
          <rect x="0" y="0" width="1080" height="22" fill="#78350f" stroke="#1e293b" strokeWidth="4" />
          {[70, 210, 350, 490, 630, 770, 910, 1020].map((rx) => (
            <rect key={rx} x={rx} y="22" width="18" height="140" fill="#92400e" stroke="#1e293b" strokeWidth="3" />
          ))}
        </g>

        {/* Cream Terrace Floor (Y: 1525..1920) Where Family Stands Squarely In Front of Railing */}
        <rect x="0" y="1525" width="1080" height="395" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Warm Spoken Dialogue & Prayer Bubbles Floating Above Terrace */}
        <g transform={`translate(75, 455) scale(${cardPop})`}>
          <rect x="0" y="0" width="445" height="130" rx="22" fill="#ffffff" stroke="#d97706" strokeWidth="4.5" />
          <text x="222" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#92400e">
            &quot;Hati-hati ya Pak di jalan...&quot;
          </text>
          <text x="222" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#15803d">
            Jangan Lupa Makan Siang Tepat Waktu! 🍱
          </text>
        </g>

        <g transform={`translate(560, 455) scale(${cardPop})`}>
          <rect x="0" y="0" width="445" height="130" rx="22" fill="#dcfce7" stroke="#16a34a" strokeWidth="4.5" />
          <text x="222" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#166534">
            &quot;Iya Bu, doain lancar hari ini...&quot;
          </text>
          <text x="222" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#0369a1">
            🤲 Saling Menguatkan Lewat Doa Pagi
          </text>
        </g>

        <TopInfoCard
          title="🤲 OBROLAN SINGKAT & DOA DI TERAS RUMAH"
          line1="Tak perlu pidato panjang, cukup obrolan hangat tentang cuaca dan pesan"
          line2="agar makan tidak telat serta doa tulus memohon keselamatan."
          popScale={cardPop}
        />
      </svg>

      {/* Father & Mother Conversing on Cream Terrace Floor in Front of Railing (feet at 1590) */}
      <div style={{ position: "absolute", left: 265, top: 1150 }}>
        <DedaunCharacter role="perantau" action="proud" facing="right" scale={0.68} hideProps />
      </div>
      <div style={{ position: "absolute", left: 615, top: 1155 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.65} hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1211 - 1546f | 335f): MENGANTAR SAMPAI DEPAN PINTU PAGAR
// Mother & Child stand INSIDE yard BEHIND fence; Father rides motorcycle FORWARD on road!
// ============================================================================
const Scene4AntarPintuPagar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const motorX = interpolate(frame, [0, 335], [465, 1140]);
  const wheelRot = frame * 14;

  return (
    <AbsoluteFill style={{ backgroundColor: "#e0f2fe", overflow: "hidden" }}>
      {/* LAYER 1: SKY, HOUSE EXTERIOR, & FRONT YARD BEHIND FENCE */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="gateMorningSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="65%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#gateMorningSky)" />
        <circle cx="885" cy="495" r="78" fill="#fef08a" opacity="0.85" />

        {/* Cozy Family Home on Left Background */}
        <g transform="translate(45, 780)">
          <polygon points="-25,180 215,15 455,180" fill="#c2410c" stroke="#1e293b" strokeWidth="6" />
          <rect x="0" y="180" width="430" height="540" fill="#fef9c3" stroke="#1e293b" strokeWidth="6" />
          <rect x="70" y="370" width="115" height="350" rx="6" fill="#92400e" stroke="#1e293b" strokeWidth="5" />
          <rect x="230" y="340" width="145" height="140" rx="8" fill="#bae6fd" stroke="#1e293b" strokeWidth="5" />
        </g>

        {/* Cream Yard Walkway Inside Fence (Y: 1465..1615) */}
        <rect x="0" y="1465" width="540" height="150" fill="#fed7aa" stroke="#78350f" strokeWidth="5" />
        <rect x="540" y="1465" width="540" height="150" fill="#86efac" stroke="#1e293b" strokeWidth="5" />

        {/* Asphalt Morning Street Outside Gate (Y: 1615..1920) */}
        <rect x="0" y="1615" width="1080" height="305" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1775" x2="1080" y2="1775" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" />
      </svg>

      {/* LAYER 2: MOTHER STANDING INSIDE YARD BEHIND THE IRON GATE (feet at 1575) */}
      <div style={{ position: "absolute", left: 75, top: 1135 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="right" scale={0.64} hideProps />
      </div>

      {/* LAYER 3: CHILD INSIDE YARD BEHIND GATE + FRONT HOUSE FENCE (OCCLUDES LOWER BODY NATURALLY!) + FATHER RIDING FORWARD */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
        {/* Child Inside Yard Beside Mother */}
        <ChibiAnakSekolah x={340} feetY={1580} waving={true} facing="right" />

        {/* FRONT HOUSE FENCE & GATE RENDERED IN FRONT OF MOTHER & CHILD (Realistic Occlusion!) */}
        <g transform="translate(0, 1405)">
          {/* Low Masonry Wall Pillar Left & Right of Gate */}
          <rect x="0" y="105" width="485" height="105" fill="#fef3c7" stroke="#78350f" strokeWidth="5" />
          {/* Iron Vertical Gate Bars Spanning Y = 0..105 (Overlaps Mother & Child!) */}
          <rect x="0" y="0" width="485" height="14" fill="#1e293b" />
          {[35, 95, 155, 215, 275, 335, 395, 455].map((bx) => (
            <rect key={`gbar-${bx}`} x={bx} y="14" width="14" height="92" fill="#334155" stroke="#0f172a" strokeWidth="2.5" />
          ))}
          {/* Stone Gate Pillars */}
          <rect x="465" y="-28" width="46" height="238" rx="6" fill="#d97706" stroke="#1e293b" strokeWidth="5" />
        </g>

        {/* Father Riding Motorcycle FORWARD (Left-to-Right) on Asphalt Street Outside Gate! */}
        <ProportionalMotorbikeAndRider x={motorX} y={1875} wheelRot={wheelRot} />

        {/* Warm Goodbye Callout */}
        <g transform={`translate(565, 465) scale(${cardPop})`}>
          <rect x="0" y="0" width="435" height="105" rx="22" fill="#fef3c7" stroke="#f59e0b" strokeWidth="4.5" />
          <text x="217" y="45" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#92400e">
            &quot;Hati-hati ya Yah! Dadah! 👋&quot;
          </text>
          <text x="217" y="80" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#15803d">
            Senyum Hangat Mengantar di Pintu Pagar
          </text>
        </g>

        <TopInfoCard
          title="👋 MENGANTAR HINGGA DEPAN PINTU PAGAR"
          line1="Lambaian tangan hangat dan senyum tulus dari balik pagar rumah"
          line2="mengiringi laju motor Ayah menembus padatnya jalanan pagi."
          strokeColor="#0284c7"
          titleColor="#0369a1"
          line2Color="#b45309"
          popScale={cardPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1546 - 1936f | 390f): KEKUATAN DOA PAGI SAAT MENGHADAPI KERASNYA HARI
// ============================================================================
const Scene5KekuatanDiLuarRumah: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Harsh Midday Concrete Office Interior + Busy City Traffic Out Window */}
        <rect x="0" y="0" width="1080" height="1595" fill="#1e293b" />
        <rect x="0" y="1320" width="1080" height="275" fill="#334155" stroke="#0f172a" strokeWidth="5" />
        <rect x="0" y="1595" width="1080" height="325" fill="#0f172a" stroke="#334155" strokeWidth="6" />

        {/* Office Window Showing Heavy Urban Pressure & City Buildings */}
        <g transform="translate(80, 505)">
          <rect x="0" y="0" width="380" height="320" rx="14" fill="#475569" stroke="#0f172a" strokeWidth="8" />
          <rect x="45" y="120" width="90" height="200" fill="#1e293b" />
          <rect x="165" y="70" width="110" height="250" fill="#0f172a" />
          <rect x="295" y="140" width="65" height="180" fill="#334155" />
          <rect x="40" y="25" width="300" height="44" rx="10" fill="#991b1b" stroke="#fecaca" strokeWidth="3" />
          <text x="190" y="53" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#ffffff">
            ⏰ TARGET &amp; TEKANAN KERJA PADAT
          </text>
        </g>

        {/* Warm Golden Memory Bubble Echoing Morning Terrace Prayer */}
        <g transform={`translate(515, 485) scale(${cardPop})`}>
          <rect x="0" y="0" width="485" height="225" rx="26" fill="rgba(254, 243, 199, 0.96)" stroke="#f59e0b" strokeWidth="5" />
          <text x="242" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#92400e">
            💛 INGATAN TERAS PAGI HARI:
          </text>
          <text x="242" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#15803d">
            &quot;Hati-hati di jalan, semoga lancar ya Pak...&quot;
          </text>
          <text x="242" y="152" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#475569">
            Bekal Hangat di Meja Menguatkan Hati Kembali
          </text>
          <text x="242" y="190" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#d97706">
            ✨ Rasa Lelah Perlahan Terobati
          </text>
        </g>

        {/* Office Chair Backrest Behind Father */}
        <rect x="465" y="1285" width="150" height="165" rx="20" fill="#0f172a" stroke="#475569" strokeWidth="5" />

        <TopInfoCard
          title="💪 KEKUATAN SAAT MENGHADAPI KERASNYA HARI"
          line1="Tekanan pekerjaan dan penatnya jalanan sering menguras tenaga,"
          line2="namun obrolan pagi di teras rumah selalu hadir menguatkan hati."
          bgColor="rgba(15, 23, 42, 0.96)"
          strokeColor="#f59e0b"
          titleColor="#fde047"
          line1Color="#ffffff"
          line2Color="#4ade80"
          popScale={cardPop}
        />
      </svg>

      {/* Father Sitting Behind Office Desk Looking Warmly at Ibu's Bento Box (top: 1110 -> legs hidden!) */}
      <div style={{ position: "absolute", left: 410, top: 1110 }}>
        <DedaunCharacter role="perantau" action="proud" facing="right" scale={0.72} hideProps />
      </div>

      {/* FOREGROUND OFFICE DESK WITH HEAVY WORK FOLDERS & MOTHER'S WARM LUNCHBOX */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
        <ForegroundCounter x={160} width={760} bodyFill="#475569" trimFill="#64748b">
          {/* Towering Stack of Work Files on Left */}
          <rect x="65" y="-26" width="135" height="26" rx="4" fill="#ef4444" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="72" y="-52" width="122" height="26" rx="4" fill="#334155" stroke="#0f172a" strokeWidth="3.5" />
          {/* Glowing Green Bento Lunchbox From Home in Center-Right */}
          <rect x="330" y="-34" width="110" height="34" rx="8" fill="#22c55e" stroke="#fef08a" strokeWidth="4" />
          <rect x="326" y="-44" width="118" height="14" rx="4" fill="#fef08a" stroke="#15803d" strokeWidth="3" />
          <rect x="465" y="-60" width="32" height="60" rx="6" fill="#0284c7" stroke="#0f172a" strokeWidth="3.5" />
          {/* Work Monitor */}
          <rect x="575" y="-76" width="120" height="76" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="4" />
        </ForegroundCounter>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1936 - 2315f | 379f): PENUTUP — RUTINITAS KECIL PENJAGA PULANG
// ============================================================================
const Scene6PenutupPulangSelamat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const sunGlow = 1 + Math.sin(frame * 0.1) * 0.04;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="homecomingSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="55%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#homecomingSunsetSky)" />

        {/* Radiant Golden Evening Sun */}
        <g transform={`translate(540, 560) scale(${sunGlow})`}>
          <circle cx="0" cy="0" r="145" fill="#fde047" opacity="0.35" />
          <circle cx="0" cy="0" r="98" fill="#facc15" opacity="0.78" />
        </g>

        {/* Home Silhouette & Terrace Railing Behind Family */}
        <path d="M 0 1320 Q 280 1180 560 1280 T 1080 1220 L 1080 1525 L 0 1525 Z" fill="#86efac" />
        <g transform="translate(0, 1365)">
          <rect x="0" y="0" width="1080" height="22" fill="#78350f" stroke="#1e293b" strokeWidth="4" />
          {[70, 210, 350, 490, 630, 770, 910, 1020].map((rx) => (
            <rect key={rx} x={rx} y="22" width="18" height="140" fill="#92400e" stroke="#1e293b" strokeWidth="3" />
          ))}
        </g>

        {/* Cream Terrace Floor (Y: 1525..1920) */}
        <rect x="0" y="1525" width="1080" height="395" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Child Reunited Happily on Terrace Floor */}
        <ChibiAnakSekolah x={765} feetY={1595} waving={true} facing="left" />

        {/* Closing Reflection Card at Top (Y=168..400) */}
        <g transform={`translate(60, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="960"
            height="230"
            rx="28"
            fill="rgba(254, 250, 224, 0.97)"
            stroke="#d97706"
            strokeWidth="6"
          />
          <text x="480" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#92400e">
            🏡 RUTINITAS PAGI SEDERHANA PENJAGA LANGKAH
          </text>
          <text x="480" y="108" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#1e293b">
            Hal kecil di teras rumah memang terasa rutin dan biasa saja setiap hari,
          </text>
          <text x="480" y="152" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#15803d">
            namun doa keluargalah yang selalu menguatkan kita hingga pulang selamat. 🤍
          </text>
          <text x="480" y="198" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#b45309">
            Apa pesan singkat pagi yang paling sering kamu dengar di rumah?
          </text>
        </g>
      </svg>

      {/* Father & Mother Reunited Smiling Warmly on Cream Terrace (feet at 1595) */}
      <div style={{ position: "absolute", left: 225, top: 1155 }}>
        <DedaunCharacter role="perantau" action="laugh" facing="right" scale={0.68} hideProps />
      </div>
      <div style={{ position: "absolute", left: 505, top: 1160 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.65} hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: OBROLAN SINGKAT DI TERAS RUMAH SEBELUM BERANGKAT (DEDAUN)
// ============================================================================
export const ObrolanTerasPagiExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fefae0" }}>
      <Audio src={staticFile("audio/obrolan_teras_pagi_narasi.mp3")} />

      {/* Friendly Horn SFX Synchronized When Father Departs Past Front Gate in Scene 4 */}
      <Sequence from={1211 + 145} durationInFrames={65}>
        <Audio src={staticFile("audio/klakson_motor.wav")} volume={0.34} />
      </Sequence>

      <CoverBadge
        label="KEHANGATAN KELUARGA"
        title="DOA PAGI DI TERAS RUMAH"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark preset="negeri_dongeng" />

      <Series>
        <Series.Sequence durationInFrames={401}>
          <Scene1MomenSunyiPagi />
        </Series.Sequence>
        <Series.Sequence durationInFrames={400}>
          <Scene2DapurBekalIbu />
        </Series.Sequence>
        <Series.Sequence durationInFrames={410}>
          <Scene3ObrolanDoaDiTeras />
        </Series.Sequence>
        <Series.Sequence durationInFrames={335}>
          <Scene4AntarPintuPagar />
        </Series.Sequence>
        <Series.Sequence durationInFrames={390}>
          <Scene5KekuatanDiLuarRumah />
        </Series.Sequence>
        <Series.Sequence durationInFrames={379}>
          <Scene6PenutupPulangSelamat />
        </Series.Sequence>
      </Series>

      <DedaunSubtitle words={SUBTITLE_WORDS} top="85.5%" />
    </AbsoluteFill>
  );
};
