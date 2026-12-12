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
  DedaunCharacter,
  DedaunSubtitle,
  Watermark,
  WordCue,
} from "./components/dedaun";
import { CoverBadge } from "./components/timeforge/CoverBadge";
import subtitlesData from "../content/seni-menerima-perjuangan/subtitles.json";

export const DURATION_IN_FRAMES = 2049; // 67.09s @ 30 FPS + 36f padding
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
  strokeColor = "#d97706",
  titleColor = "#92400e",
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
// REUSABLE SOLID MODESTY-PANEL COUNTER / DESK (tableY = 1435, covers legs)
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
// REUSABLE COMPACT CITY SIDEWALK & ASPHALT STREET (Y = 1480..1920)
// ============================================================================
const CityStreetGround: React.FC<{
  streetTopY?: number;
  sidewalkY?: number;
  sidewalkColor?: string;
}> = ({
  sidewalkY = 1480,
  streetTopY = 1610,
  sidewalkColor = "#cbd5e1",
}) => (
  <g>
    <rect
      x="0"
      y={sidewalkY}
      width="1080"
      height={streetTopY - sidewalkY}
      fill={sidewalkColor}
      stroke="#1e293b"
      strokeWidth="5"
    />
    {/* Black-and-white curb stones */}
    {Array.from({ length: 12 }).map((_, idx) => (
      <rect
        key={`curb-${idx}`}
        x={idx * 90}
        y={streetTopY - 22}
        width="90"
        height="22"
        fill={idx % 2 === 0 ? "#0f172a" : "#f8fafc"}
        stroke="#0f172a"
        strokeWidth="2.5"
      />
    ))}
    <rect
      x="0"
      y={streetTopY}
      width="1080"
      height={1920 - streetTopY}
      fill="#334155"
      stroke="#0f172a"
      strokeWidth="6"
    />
    <line
      x1="0"
      y1={streetTopY + 145}
      x2="1080"
      y2={streetTopY + 145}
      stroke="#facc15"
      strokeWidth="5"
      strokeDasharray="44 32"
    />
  </g>
);

// ============================================================================
// REUSABLE ROTATING GEAR ("RODA KEHIDUPAN KOTA")
// ============================================================================
const CityGear: React.FC<{
  cx: number;
  cy: number;
  radius: number;
  teeth?: number;
  rotation: number;
  fill?: string;
  stroke?: string;
}> = ({
  cx,
  cy,
  radius,
  teeth = 12,
  rotation,
  fill = "#fde68a",
  stroke = "#b45309",
}) => (
  <g transform={`translate(${cx}, ${cy}) rotate(${rotation})`}>
    {Array.from({ length: teeth }).map((_, i) => (
      <rect
        key={`tooth-${i}`}
        x={-radius * 0.14}
        y={-radius - radius * 0.16}
        width={radius * 0.28}
        height={radius * 0.34}
        rx="4"
        fill={fill}
        stroke={stroke}
        strokeWidth="3.5"
        transform={`rotate(${(360 / teeth) * i})`}
      />
    ))}
    <circle cx="0" cy="0" r={radius} fill={fill} stroke={stroke} strokeWidth="5" />
    <circle cx="0" cy="0" r={radius * 0.68} fill="none" stroke={stroke} strokeWidth="4" />
    <circle cx="0" cy="0" r={radius * 0.28} fill="#fffbeb" stroke={stroke} strokeWidth="4" />
    {[0, 90, 180, 270].map((a) => (
      <line
        key={`spoke-${a}`}
        x1="0"
        y1={-radius * 0.68}
        x2="0"
        y2={-radius * 0.28}
        stroke={stroke}
        strokeWidth="5"
        transform={`rotate(${a})`}
      />
    ))}
  </g>
);

// ============================================================================
// SCENE 1 (0 - 307f | 307f): LANGKAH SUNYI DI PAGI HARI
// Petugas kebersihan subuh menyapu jalan & penjaga toko membuka pintu lebih pagi
// ============================================================================
const Scene1LangkahSunyiPagiHari: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  // Sweeping broom pendulum + sweeper gentle step along morning street
  const sweepAngle = Math.sin(frame * 0.24) * 14;
  const sweeperX = interpolate(frame, [0, 307], [140, 210], {
    extrapolateRight: "clamp",
  });
  const shutterRoll = interpolate(frame, [10, 120], [180, 52], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="dawnCitySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="48%" stopColor="#1e3a5f" />
            <stop offset="82%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        </defs>

        {/* Quiet 05:00 AM Dawn Sky (Clean at Y=430..760 for frame-0 CoverBadge) */}
        <rect x="0" y="0" width="1080" height="1480" fill="url(#dawnCitySky)" />
        {/* Soft Early Morning Crescent & Stars Still Fading */}
        <circle cx="145" cy="465" r="4" fill="#fef08a" opacity="0.7" />
        <circle cx="925" cy="495" r="5" fill="#fef08a" opacity="0.65" />
        <circle cx="810" cy="430" r="3.5" fill="#ffffff" opacity="0.5" />

        {/* Subtle Clock Pill Showing Early Hour After CoverBadge Fades */}
        <g
          transform="translate(80, 745)"
          opacity={interpolate(frame, [52, 75], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <rect
            x="0"
            y="0"
            width="255"
            height="62"
            rx="16"
            fill="rgba(15, 23, 42, 0.88)"
            stroke="#fb923c"
            strokeWidth="3.5"
          />
          <text
            x="127"
            y="40"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="21"
            fontWeight="900"
            fill="#fde047"
          >
            🕔 04:55 WIB • SUBUH
          </text>
        </g>

        {/* Distant Silhouetted City Skyline & Rising Warm Horizon Glow */}
        <g fill="#1e293b" opacity="0.55">
          <rect x="20" y="960" width="110" height="520" />
          <rect x="145" y="880" width="135" height="600" />
          <rect x="305" y="990" width="105" height="490" />
          <rect x="430" y="920" width="115" height="560" />
        </g>

        {/* Glowing Morning Streetlamp in Center */}
        <g transform="translate(505, 760)">
          <rect x="-8" y="80" width="16" height="640" fill="#334155" stroke="#0f172a" strokeWidth="4" />
          <path d="M -8 95 Q 20 55 75 65" fill="none" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
          <ellipse cx="75" cy="74" rx="22" ry="12" fill="#fef08a" stroke="#f59e0b" strokeWidth="3" />
          <polygon points="75,86 -45,680 195,680" fill="#fef08a" opacity="0.11" />
        </g>

        {/* Municipal Orange-Yellow Street Cleaning Cart on Curb */}
        <g transform="translate(365, 1395)">
          <rect x="0" y="20" width="135" height="105" rx="8" fill="#ea580c" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="12" y="38" width="111" height="42" rx="6" fill="#fef3c7" stroke="#c2410c" strokeWidth="3" />
          <text x="67" y="65" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#9a3412">
            KEBERSIHAN
          </text>
          <path d="M -32 45 L 0 45" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
          <circle cx="32" cy="132" r="24" fill="#0f172a" stroke="#cbd5e1" strokeWidth="5" />
          <circle cx="106" cy="132" r="24" fill="#0f172a" stroke="#cbd5e1" strokeWidth="5" />
        </g>

        {/* Right Side: Cozy Morning Grocery Shop Opening Early ("TOKO BUKA PAGI") */}
        <g transform="translate(595, 850)">
          <rect x="0" y="70" width="440" height="560" fill="#fef3c7" stroke="#1e293b" strokeWidth="6" />
          {/* Striped Shop Awning */}
          <polygon points="-22,70 462,70 442,0 0,0" fill="#dc2626" stroke="#1e293b" strokeWidth="5.5" />
          {[55, 165, 275, 385].map((sx) => (
            <rect key={`stripe-${sx}`} x={sx} y="2" width="48" height="66" fill="#fef08a" opacity="0.85" />
          ))}
          <rect x="45" y="18" width="350" height="40" rx="10" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="220" y="45" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fde047">
            🏪 TOKO HARIAN • BUKA 05:00
          </text>
          {/* Interior Shop Shelves Visible Through Open Window */}
          <rect x="40" y="110" width="360" height="420" fill="#ffedd5" stroke="#78350f" strokeWidth="5" />
          {/* Rolling Door Partially Lifted */}
          <rect x="40" y="110" width="360" height={shutterRoll} fill="#94a3b8" stroke="#334155" strokeWidth="4" />
          {/* Back Shelves With Grocery Boxes */}
          <line x1="60" y1="295" x2="380" y2="295" stroke="#92400e" strokeWidth="6" />
          <rect x="78" y="255" width="42" height="38" rx="4" fill="#22c55e" stroke="#1e293b" strokeWidth="3" />
          <rect x="132" y="250" width="45" height="43" rx="4" fill="#f59e0b" stroke="#1e293b" strokeWidth="3" />
          <rect x="190" y="258" width="40" height="35" rx="4" fill="#38bdf8" stroke="#1e293b" strokeWidth="3" />
        </g>

        <CityStreetGround />

        {/* Small Dry Leaves on Curb Being Swept Clean */}
        <g transform={`translate(${sweeperX + 115}, 1538)`}>
          <ellipse cx="0" cy="0" rx="12" ry="5" fill="#d97706" transform="rotate(-15)" />
          <ellipse cx="26" cy="4" rx="10" ry="4.5" fill="#15803d" transform="rotate(20)" />
        </g>

        <TopInfoCard
          title="🌅 SEBELUM KOTA TERJAGA • LANGKAH SUNYI DI PAGI HARI"
          line1="Saat layar ponsel mulai ramai kisah sukses, sudah ada yang bekerja lebih dulu:"
          line2="petugas kebersihan subuh hingga penjaga toko yang membuka pintu lebih pagi."
          bgColor="rgba(15, 23, 42, 0.95)"
          strokeColor="#fb923c"
          titleColor="#fde047"
          line1Color="#ffffff"
          line2Color="#fed7aa"
          popScale={cardPop}
        />
      </svg>

      {/* Dawn Street Sweeper Walking Steadily on Left Sidewalk (feet at 1565) */}
      <div style={{ position: "absolute", left: sweeperX, top: 1125 }}>
        <DedaunCharacter role="sopir_angkot" action="walk" facing="right" scale={0.68} />
      </div>

      {/* Morning Shopkeeper Behind Counter Opening Store (top: 1075 behind tableY: 1435) */}
      <div style={{ position: "absolute", left: 690, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" action="idle" facing="left" scale={0.72} hideProps />
      </div>

      {/* FOREGROUND PROPS: SWEEPER'S BROOM & STOREFRONT COUNTER */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        {/* Wooden Broom Held in Hand Sweeping Across Curb */}
        <g transform={`translate(${sweeperX + 165}, 1390) rotate(${sweepAngle})`}>
          <line x1="0" y1="0" x2="36" y2="145" stroke="#92400e" strokeWidth="8" strokeLinecap="round" />
          <polygon points="18,140 58,140 68,176 8,176" fill="#facc15" stroke="#78350f" strokeWidth="3.5" />
        </g>

        {/* Storefront Counter Occluding Shopkeeper Legs */}
        <ForegroundDesk x={600} width={425} bodyFill="#b45309" panelFill="#78350f" trimFill="#f59e0b">
          <rect x="62" y="-30" width="68" height="30" rx="6" fill="#fef08a" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="148" y="-38" width="52" height="38" rx="6" fill="#38bdf8" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="260" y="-26" width="84" height="26" rx="5" fill="#dcfce7" stroke="#15803d" strokeWidth="3.5" />
          <text
            x="212"
            y="128"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="18"
            fontWeight="900"
            fill="#fef3c7"
          >
            KEBUTUHAN PAGI WARGA
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (307 - 615f | 308f): PEKERJA ADMINISTRASI & KURIR DI TENGAH TERIK
// ============================================================================
const Scene2PekerjaAdminDanKurir: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  // Courier rides motorcycle steadily left-to-right (forward in facing direction!)
  const motoX = interpolate(frame, [0, 308], [390, 745], {
    extrapolateRight: "clamp",
  });
  const wheelRot = frame * 18;

  return (
    <AbsoluteFill style={{ backgroundColor: "#e0f2fe", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="middayHeatSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="65%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        {/* Bright Midday Sky on Right Outdoor Half */}
        <rect x="0" y="0" width="1080" height="1480" fill="url(#middayHeatSky)" />
        {/* Warm Bright Midday Sun */}
        <circle cx="910" cy="495" r="78" fill="#fde047" opacity="0.88" />
        <circle cx="910" cy="495" r="108" fill="#fef08a" opacity="0.32" />

        {/* RIGHT BACKGROUND: Neighborhood Rowhouses Waiting For Delivery */}
        <g transform="translate(555, 895)">
          <rect x="20" y="135" width="440" height="450" fill="#fef9c3" stroke="#1e293b" strokeWidth="5.5" />
          <polygon points="-5,135 240,15 485,135" fill="#ea580c" stroke="#1e293b" strokeWidth="5.5" />
          <rect x="290" y="295" width="100" height="290" rx="6" fill="#92400e" stroke="#1e293b" strokeWidth="5" />
          <rect x="75" y="275" width="145" height="130" rx="8" fill="#bae6fd" stroke="#1e293b" strokeWidth="5" />
          {/* Street Direction Sign */}
          <rect x="65" y="175" width="190" height="44" rx="10" fill="#166534" stroke="#ffffff" strokeWidth="3" />
          <text x="160" y="204" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#ffffff">
            TUJUAN PAKET ✓
          </text>
        </g>

        {/* LEFT HALF: Ground-Floor Administration Office Cutaway (x=25..500, Y=640..1480) */}
        <g transform="translate(25, 640)">
          <rect x="0" y="0" width="475" height="840" fill="#f8fafc" stroke="#1e293b" strokeWidth="6" />
          <rect x="0" y="0" width="475" height="58" fill="#0f172a" />
          <text x="237" y="37" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8">
            🗂️ RUANG ADMINISTRASI &amp; ARSIP
          </text>
          {/* Office Clock & Archive Cabinets Behind Clerk */}
          <circle cx="90" cy="145" r="38" fill="#ffffff" stroke="#1e293b" strokeWidth="4.5" />
          <line x1="90" y1="145" x2="90" y2="122" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
          <line x1="90" y1="145" x2="112" y2="152" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />

          {/* Tall File Cabinets Packed With Clean Binders */}
          <rect x="275" y="95" width="175" height="390" rx="8" fill="#cbd5e1" stroke="#334155" strokeWidth="4.5" />
          {[120, 215, 310].map((sy, idx) => (
            <g key={`shelf-${idx}`} transform={`translate(288, ${sy})`}>
              <line x1="0" y1="64" x2="148" y2="64" stroke="#475569" strokeWidth="4" />
              <rect x="6" y="10" width="24" height="52" rx="3" fill="#0284c7" stroke="#0f172a" strokeWidth="2.5" />
              <rect x="34" y="14" width="24" height="48" rx="3" fill="#eab308" stroke="#0f172a" strokeWidth="2.5" />
              <rect x="62" y="10" width="24" height="52" rx="3" fill="#16a34a" stroke="#0f172a" strokeWidth="2.5" />
              <rect x="90" y="12" width="24" height="50" rx="3" fill="#ea580c" stroke="#0f172a" strokeWidth="2.5" />
              <rect x="118" y="8" width="24" height="54" rx="3" fill="#6366f1" stroke="#0f172a" strokeWidth="2.5" />
            </g>
          ))}
        </g>

        <CityStreetGround sidewalkY={1480} streetTopY={1560} />

        <TopInfoCard
          title="📦 DI BALIK MEJA ARSIP & DI TENGAH TERIK JALANAN"
          line1="Pekerja administrasi merapikan berkas agar urusan banyak orang lancar,"
          line2="sementara kurir menembus terik dan macet mengantar paket tepat waktu."
          strokeColor="#0284c7"
          titleColor="#0369a1"
          line2Color="#ea580c"
          popScale={cardPop}
        />
      </svg>

      {/* Administration Clerk Seated Behind Office Desk (top: 1050 behind tableY: 1410) */}
      <div style={{ position: "absolute", left: 115, top: 1050 }}>
        <DedaunCharacter role="sarjana" action="idle" facing="right" scale={0.72} />
      </div>

      {/* Courier Wearing Helmet & Mask Sitting On Scooter Moving Forward Left-to-Right */}
      <div style={{ position: "absolute", left: motoX + 10, top: 1235 }}>
        <DedaunCharacter role="pengendara_motor" action="idle" facing="right" scale={0.58} />
      </div>

      {/* FOREGROUND OFFICE DESK + FORWARD DELIVERY MOTORCYCLE SHELL */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        {/* Office Admin Desk (Occludes Clerk Lower Body) */}
        <ForegroundDesk
          x={40}
          width={445}
          tableY={1410}
          bodyFill="#334155"
          panelFill="#1e293b"
          trimFill="#64748b"
        >
          {/* Office Desktop Monitor & Stacked Document Folders */}
          <rect x="275" y="-82" width="110" height="72" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="3.5" />
          <rect x="318" y="-10" width="24" height="10" fill="#475569" />
          <rect x="65" y="-22" width="88" height="22" rx="3" fill="#fef08a" stroke="#1e293b" strokeWidth="3" />
          <rect x="75" y="-42" width="82" height="20" rx="3" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
          <text
            x="222"
            y="128"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="17"
            fontWeight="900"
            fill="#e2e8f0"
          >
            LAPORAN &amp; BERKAS TERSUSUN RAPI
          </text>
        </ForegroundDesk>

        {/* Proportional Forward-Facing Courier Scooter (Wheels Rest at Y=1685 Inside Upper Road Lane!) */}
        <g transform={`translate(${motoX}, 1492)`}>
          {/* Ground Shadow Under Bike */}
          <ellipse cx="145" cy="195" rx="135" ry="12" fill="rgba(15, 23, 42, 0.42)" />

          {/* Rear & Front Tires With Rotating Spokes */}
          <g transform={`translate(56, 155) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="38" fill="#0f172a" stroke="#cbd5e1" strokeWidth="5" />
            <circle cx="0" cy="0" r="18" fill="#64748b" />
            <line x1="-18" y1="0" x2="18" y2="0" stroke="#e2e8f0" strokeWidth="3.5" />
            <line x1="0" y1="-18" x2="0" y2="18" stroke="#e2e8f0" strokeWidth="3.5" />
          </g>
          <g transform={`translate(232, 155) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="38" fill="#0f172a" stroke="#cbd5e1" strokeWidth="5" />
            <circle cx="0" cy="0" r="18" fill="#64748b" />
            <line x1="-18" y1="0" x2="18" y2="0" stroke="#e2e8f0" strokeWidth="3.5" />
            <line x1="0" y1="-18" x2="0" y2="18" stroke="#e2e8f0" strokeWidth="3.5" />
          </g>

          {/* Rear Delivery Parcel Box Mounted Behind Courier */}
          <rect x="-2" y="18" width="96" height="78" rx="10" fill="#ea580c" stroke="#1e293b" strokeWidth="4.5" />
          <rect x="8" y="34" width="76" height="44" rx="6" fill="#fef3c7" stroke="#c2410c" strokeWidth="2.5" />
          <text x="46" y="62" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#9a3412">
            PAKET 📦
          </text>

          {/* Scooter Lower Chassis & Footboard Covering Courier Calves/Shoes */}
          <path
            d="M 38 112 L 100 100 L 182 100 L 188 45 L 222 45 L 252 145 L 40 145 Z"
            fill="#16a34a"
            stroke="#0f172a"
            strokeWidth="4.5"
          />
          {/* Scooter Seat Underneath Rider Hips */}
          <rect x="92" y="88" width="88" height="22" rx="9" fill="#1e293b" stroke="#0f172a" strokeWidth="3.5" />

          {/* Handlebar & Forward-Facing Headlight on RIGHT */}
          <path d="M 188 45 L 182 26 L 204 26 L 214 45 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="3.5" />
          <circle cx="240" cy="78" r="11" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
          <polygon points="251,78 335,58 335,98" fill="#fef08a" opacity="0.32" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (615 - 946f | 331f): TANPA PANGGUNG & TANPA SOROTAN MEDSOS
// Papan reklame kota gemerlap di belakang, para pekerja biasa tenang tanpa tepuk tangan
// ============================================================================
const Scene3TanpaPanggungDanSorotan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const floatPulse = Math.sin(frame * 0.08) * 6;

  const mutedTags = [
    { x: 75, text: "👏 0 Tepuk Tangan" },
    { x: 392, text: "📷 Tanpa Sorotan" },
    { x: 710, text: "📱 Jarang Masuk Feed" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#334155", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="billboardCitySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="65%" stopColor="#475569" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#billboardCitySky)" />

        {/* City Plaza Steel Billboard Overhead Celebrating Loud Viral Glory */}
        <g transform="translate(115, 425)">
          {/* Support Steel Pillars Anchored Down to Sidewalk */}
          <rect x="175" y="340" width="24" height="715" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
          <rect x="650" y="340" width="24" height="715" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />

          {/* Large Outdoor Billboard Frame */}
          <rect x="0" y="0" width="850" height="340" rx="22" fill="#0f172a" stroke="#facc15" strokeWidth="6" />
          <rect x="28" y="26" width="794" height="288" rx="14" fill="#1e1b4b" stroke="#818cf8" strokeWidth="3.5" />
          <text
            x="425"
            y="88"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="24"
            fontWeight="900"
            fill="#fde047"
          >
            ✨ SOROTAN MEDIA SOSIAL • PANGGUNG MERIAH
          </text>
          <text
            x="425"
            y="142"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="21"
            fontWeight="800"
            fill="#e2e8f0"
          >
            Hanya pencapaian besar &amp; gemerlap yang sering dirayakan publik
          </text>
          {/* Social Media Counters Pill Inside Billboard */}
          <rect x="180" y="185" width="490" height="84" rx="18" fill="#312e81" stroke="#38bdf8" strokeWidth="3.5" />
          <text
            x="425"
            y="236"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="23"
            fontWeight="900"
            fill="#4ade80"
          >
            ❤️ 100K SUKA  •  👏 PANGGUNG BESAR
          </text>
        </g>

        {/* Quiet Muted Labels Floating Calmly Above Everyday Workers */}
        {mutedTags.map((tag, idx) => (
          <g
            key={`muted-${idx}`}
            transform={`translate(${tag.x}, ${885 + (idx % 2 === 0 ? floatPulse : -floatPulse)})`}
          >
            <rect
              x="0"
              y="0"
              width="295"
              height="68"
              rx="18"
              fill="rgba(15, 23, 42, 0.88)"
              stroke="#64748b"
              strokeWidth="3.5"
            />
            <text
              x="147"
              y="42"
              textAnchor="middle"
              fontFamily="Plus Jakarta Sans"
              fontSize="18"
              fontWeight="900"
              fill="#cbd5e1"
            >
              {tag.text}
            </text>
          </g>
        ))}

        <CityStreetGround />

        <TopInfoCard
          title="📵 TANPA PANGGUNG • JARANG JADI SOROTAN MEDSOS"
          line1="Pekerjaan mereka jarang terdengar megah di mata banyak orang:"
          line2="tanpa tepuk tangan dan hampir tak pernah masuk unggahan pujian."
          bgColor="rgba(15, 23, 42, 0.96)"
          strokeColor="#818cf8"
          titleColor="#fde047"
          line1Color="#ffffff"
          line2Color="#cbd5e1"
          popScale={cardPop}
        />
      </svg>

      {/* Four Ordinary Workers Standing Calmly Along Sidewalk Below (feet at 1565) */}
      <div style={{ position: "absolute", left: 65, top: 1125 }}>
        <DedaunCharacter role="sopir_angkot" action="idle" facing="right" scale={0.62} />
      </div>
      <div style={{ position: "absolute", left: 300, top: 1125 }}>
        <DedaunCharacter role="ibu_warung" action="idle" facing="right" scale={0.62} hideProps />
      </div>
      <div style={{ position: "absolute", left: 535, top: 1125 }}>
        <DedaunCharacter role="sarjana" action="idle" facing="left" scale={0.62} />
      </div>
      <div style={{ position: "absolute", left: 760, top: 1125 }}>
        <DedaunCharacter role="pengendara_motor" action="idle" facing="left" scale={0.62} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (946 - 1324f | 378f): DARI KETEKUNAN SUNYI, RODA KOTA BERJALAN RAPI
// Transisi narasi: bayangkan berhenti serentak (f<215) -> roda kota berputar rapi!
// ============================================================================
const Scene4RodaKotaBerjalanRapi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });

  // Part 1 (0..215f): paused state ("jika berhenti serentak"); Part 2 (215..378f): spinning neatly!
  const activeRatio = interpolate(frame, [205, 245], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const gearRotation = interpolate(frame, [205, 378], [0, 165], {
    extrapolateLeft: "clamp",
  });
  const vanX = interpolate(frame, [195, 378], [-320, 920], {
    extrapolateLeft: "clamp",
  });
  const wheelRot = frame * 14;
  const trashOpacity = 1 - activeRatio;
  const shutterHeight = interpolate(activeRatio, [0, 1], [235, 35]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="livingCitySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="65%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#livingCitySky)" />

        {/* Subtle Dark Dusk Tint During Pause Illustration Before Sun Brightens */}
        <rect
          x="0"
          y="0"
          width="1080"
          height="1480"
          fill="#0f172a"
          opacity={(1 - activeRatio) * 0.45}
        />

        {/* Giant Golden-Teal "Roda Kehidupan Kota" Gears Behind Skyline */}
        <CityGear
          cx={315}
          cy={685}
          radius={145}
          teeth={12}
          rotation={gearRotation}
          fill={activeRatio > 0.5 ? "#fde047" : "#94a3b8"}
          stroke={activeRatio > 0.5 ? "#b45309" : "#334155"}
        />
        <CityGear
          cx={580}
          cy={615}
          radius={115}
          teeth={10}
          rotation={-gearRotation * 1.2}
          fill={activeRatio > 0.5 ? "#5eead4" : "#94a3b8"}
          stroke={activeRatio > 0.5 ? "#0f766e" : "#334155"}
        />
        <CityGear
          cx={795}
          cy={715}
          radius={95}
          teeth={10}
          rotation={gearRotation * 1.4}
          fill={activeRatio > 0.5 ? "#fed7aa" : "#94a3b8"}
          stroke={activeRatio > 0.5 ? "#c2410c" : "#334155"}
        />

        {/* Status Banner Above Skyline Showing Contrast Cleanly */}
        <g transform="translate(185, 420)">
          <rect
            x="0"
            y="0"
            width="710"
            height="68"
            rx="18"
            fill={activeRatio < 0.5 ? "#450a0a" : "#14532d"}
            stroke={activeRatio < 0.5 ? "#ef4444" : "#4ade80"}
            strokeWidth="4"
          />
          <text
            x="355"
            y="43"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="21"
            fontWeight="900"
            fill="#ffffff"
          >
            {activeRatio < 0.5
              ? "⏸️ BAYANGKAN SATU PAGI MEREKA BERHENTI SERENTAK..."
              : "⚙️ RODA KEHIDUPAN KOTA BERJALAN RAPI SETIAP HARI!"}
          </text>
        </g>

        {/* Left Building: Neighborhood Storefront (Closed vs Open!) */}
        <g transform="translate(55, 960)">
          <rect x="0" y="0" width="380" height="520" fill="#fef3c7" stroke="#1e293b" strokeWidth="6" />
          <rect x="0" y="0" width="380" height="72" fill="#0f766e" stroke="#1e293b" strokeWidth="5" />
          <text
            x="190"
            y="46"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="22"
            fontWeight="900"
            fill="#fde047"
          >
            {activeRatio < 0.5 ? "🔒 TOKO TUTUP" : "🏪 TOKO BUKA RAPI"}
          </text>
          <rect x="42" y="135" width="296" height="320" fill="#ffedd5" stroke="#78350f" strokeWidth="5" />
          {/* Rolling Shutter Dropping When Stopped */}
          <rect x="42" y="135" width="296" height={shutterHeight} fill="#64748b" stroke="#1e293b" strokeWidth="4" />
        </g>

        {/* Right Building: Administration Office */}
        <g transform="translate(615, 920)">
          <rect x="0" y="0" width="405" height="560" fill="#f1f5f9" stroke="#1e293b" strokeWidth="6" />
          <rect x="0" y="0" width="405" height="72" fill="#1e293b" />
          <text
            x="202"
            y="46"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="21"
            fontWeight="900"
            fill={activeRatio < 0.5 ? "#f87171" : "#4ade80"}
          >
            {activeRatio < 0.5 ? "📄 BERKAS TERBENGKALAI" : "✅ LAYANAN KANTOR LANCAR"}
          </text>
          {[115, 235, 355].map((wy) => (
            <g key={`owin-${wy}`}>
              <rect
                x="45"
                y={wy}
                width="135"
                height="88"
                rx="8"
                fill={activeRatio < 0.5 ? "#475569" : "#bae6fd"}
                stroke="#1e293b"
                strokeWidth="4"
              />
              <rect
                x="220"
                y={wy}
                width="135"
                height="88"
                rx="8"
                fill={activeRatio < 0.5 ? "#475569" : "#fde68a"}
                stroke="#1e293b"
                strokeWidth="4"
              />
            </g>
          ))}
        </g>

        <CityStreetGround sidewalkY={1480} streetTopY={1560} />

        {/* Uncollected Sidewalk Trash Fading Away Once Workers Resume */}
        <g opacity={trashOpacity}>
          <rect x="470" y="1505" width="38" height="32" rx="6" fill="#78350f" stroke="#1e293b" strokeWidth="3" />
          <rect x="520" y="1512" width="30" height="26" rx="5" fill="#d97706" stroke="#1e293b" strokeWidth="3" />
          <ellipse cx="455" cy="1535" rx="18" ry="8" fill="#64748b" />
        </g>

        <TopInfoCard
          title="⚙️ DARI KETEKUNAN SUNYI, RODA KOTA BERJALAN RAPI"
          line1="Jika mereka berhenti serentak: jalan kotor, toko tutup, berkas terbengkalai."
          line2="Dari kerja tenang merekalah kehidupan kota berputar rapi setiap hari."
          strokeColor="#0f766e"
          titleColor="#0f766e"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      {/* Workers Back in Motion When Active */}
      <div style={{ position: "absolute", left: 430, top: 1100, opacity: activeRatio }}>
        <DedaunCharacter role="perantau" action="walk" facing="right" scale={0.64} hideProps />
      </div>
      <div style={{ position: "absolute", left: 695, top: 1105, opacity: activeRatio }}>
        <DedaunCharacter role="pekerja_harian" action="proud" facing="left" scale={0.64} />
      </div>

      {/* Forward-Moving Teal City Delivery Van Driving Left-to-Right (Wheels at Y=1688) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform={`translate(${vanX}, 1485)`} opacity={activeRatio}>
          <ellipse cx="155" cy="176" rx="145" ry="14" fill="rgba(15, 23, 42, 0.45)" />
          <path
            d="M 10 38 L 220 38 L 280 95 L 305 110 L 305 155 L 10 155 Z"
            fill="#0d9488"
            stroke="#0f172a"
            strokeWidth="5.5"
          />
          <polygon points="212,50 262,92 212,92" fill="#bae6fd" stroke="#0f172a" strokeWidth="4" />
          <rect x="28" y="65" width="160" height="44" rx="8" fill="#fef3c7" stroke="#0f172a" strokeWidth="3" />
          <text x="108" y="93" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#0f766e">
            LAYANAN KOTA ✓
          </text>
          {/* Headlight & Beam Pointing RIGHT */}
          <rect x="286" y="114" width="19" height="18" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
          <polygon points="305,123 395,98 395,148" fill="#fef08a" opacity="0.28" />
          <g transform={`translate(75, 155) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="32" fill="#0f172a" stroke="#cbd5e1" strokeWidth="5" />
            <circle cx="0" cy="0" r="15" fill="#64748b" />
          </g>
          <g transform={`translate(245, 155) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="32" fill="#0f172a" stroke="#cbd5e1" strokeWidth="5" />
            <circle cx="0" cy="0" r="15" fill="#64748b" />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1324 - 1673f | 349f): SENI MENERIMA & KEBERANIAN YANG LUAR BIASA
// ============================================================================
const Scene5SeniMenerimaDanBerani: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const steamWave = (frame * 1.8) % 42;
  const lampPulse = 0.25 + Math.sin(frame * 0.1) * 0.05;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="warmPorchEvening" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="55%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1520" fill="url(#warmPorchEvening)" />
        {/* Warm Porch Lamp Overhead */}
        <line x1="540" y1="0" x2="540" y2="540" stroke="#451a03" strokeWidth="6" />
        <circle cx="540" cy="575" r="210" fill="#fef08a" opacity={lampPulse} />
        <polygon points="495,575 585,575 562,540 518,540" fill="#92400e" stroke="#1e293b" strokeWidth="4" />
        <circle cx="540" cy="585" r="22" fill="#fef08a" stroke="#f59e0b" strokeWidth="3.5" />

        {/* Cozy Wooden Porch Railing & Potted Plants */}
        <g transform="translate(0, 1340)">
          <rect x="0" y="0" width="1080" height="22" fill="#78350f" stroke="#1e293b" strokeWidth="4" />
          {[95, 255, 415, 575, 735, 895, 1015].map((px) => (
            <rect key={`post-${px}`} x={px} y="22" width="18" height="158" fill="#92400e" stroke="#1e293b" strokeWidth="3" />
          ))}
        </g>

        {/* Cream Porch Floor (Y: 1520..1920) */}
        <rect x="0" y="1520" width="1080" height="400" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Two Peaceful Validation Badges (Y = 445..580) */}
        <g transform={`translate(65, 445) scale(${cardPop})`}>
          <rect x="0" y="0" width="450" height="130" rx="22" fill="#fffbeb" stroke="#d97706" strokeWidth="4.5" />
          <text x="225" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#92400e">
            🌿 SENI MENERIMA
          </text>
          <text x="225" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#1e293b">
            Tidak semua perjuangan harus kelihatan hebat
          </text>
        </g>

        <g transform={`translate(565, 445) scale(${cardPop})`}>
          <rect x="0" y="0" width="450" height="130" rx="22" fill="#dcfce7" stroke="#16a34a" strokeWidth="4.5" />
          <text x="225" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#166534">
            🛡️ KEBERANIAN TENANG
          </text>
          <text x="225" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#15803d">
            Setia tuntas tanggung jawab tanpa keluh kesah
          </text>
        </g>

        <TopInfoCard
          title="🌿 SENI MENERIMA • TIDAK HARUS TERLIHAT HEBAT"
          line1="Bertahan menuntaskan tanggung jawab hari demi hari tanpa banyak keluhan"
          line2="adalah bentuk keberanian sunyi yang diam-diam luar biasa."
          strokeColor="#16a34a"
          titleColor="#15803d"
          line2Color="#b45309"
          popScale={cardPop}
        />
      </svg>

      {/* Worker Seated Serene Behind Home Evening Table (top: 1075 behind tableY: 1435) */}
      <div style={{ position: "absolute", left: 245, top: 1075 }}>
        <DedaunCharacter role="perantau" action="proud" facing="right" scale={0.72} hideProps />
      </div>

      {/* Spouse Sharing Calm Support on Foreground Cream Veranda (feet at 1550) */}
      <div style={{ position: "absolute", left: 705, top: 1110 }}>
        <DedaunCharacter role="istri_pekerja" action="laugh" facing="left" scale={0.66} />
      </div>

      {/* FOREGROUND EVENING TEA TABLE (OCCLUDES PROTAGONIST LEGS CLEANLY) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={140} width={455} tableY={1435}>
          {/* Steaming Cup of Tea & Completed Work Ledger */}
          <rect x="95" y="-34" width="38" height="34" rx="6" fill="#ffffff" stroke="#1e293b" strokeWidth="3.5" />
          <path
            d={`M 114 ${-38 - steamWave} Q 104 ${-54 - steamWave} 122 ${-70 - steamWave}`}
            fill="none"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity={1 - steamWave / 42}
          />
          <rect x="245" y="-22" width="135" height="22" rx="4" fill="#dcfce7" stroke="#15803d" strokeWidth="3.5" />
          <text x="312" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#166534">
            TUGAS HARI INI ✓
          </text>
          <text
            x="227"
            y="128"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="18"
            fontWeight="900"
            fill="#fef3c7"
          >
            PULANG DENGAN HATI TENANG
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1673 - 2049f | 376f): PENUTUP — DUNIA DITOPANG ORANG BIASA YANG SETIA
// ============================================================================
const Scene6PenutupPenopangDunia: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const sunGlow = 1 + Math.sin(frame * 0.1) * 0.04;
  const wheelRot = frame * 0.6;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="tributeMorningSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fef9c3" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1520" fill="url(#tributeMorningSky)" />

        {/* Radiant Morning Sun + Subtle Turning Civic Gear Behind Heroes */}
        <g transform={`translate(540, 620) scale(${sunGlow})`}>
          <circle cx="0" cy="0" r="195" fill="#fde047" opacity="0.28" />
          <circle cx="0" cy="0" r="130" fill="#facc15" opacity="0.58" />
        </g>
        <CityGear
          cx={540}
          cy={910}
          radius={145}
          teeth={12}
          rotation={wheelRot}
          fill="#fef08a"
          stroke="#d97706"
        />

        {/* Clean Thriving Neighborhood Trees & Neat Town Silhouette */}
        <path d="M 0 1350 Q 270 1200 540 1310 T 1080 1240 L 1080 1520 L 0 1520 Z" fill="#86efac" />
        <g transform="translate(85, 1185)">
          <rect x="26" y="95" width="24" height="240" fill="#78350f" stroke="#1e293b" strokeWidth="4" />
          <circle cx="38" cy="70" r="68" fill="#22c55e" stroke="#14532d" strokeWidth="4.5" />
        </g>
        <g transform="translate(915, 1175)">
          <rect x="26" y="95" width="24" height="250" fill="#78350f" stroke="#1e293b" strokeWidth="4" />
          <circle cx="38" cy="70" r="72" fill="#16a34a" stroke="#14532d" strokeWidth="4.5" />
        </g>

        {/* Wide Sunny Sidewalk Floor (Y: 1520..1920) */}
        <rect x="0" y="1520" width="1080" height="400" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />
        <rect x="0" y="1520" width="1080" height="28" fill="#cbd5e1" stroke="#1e293b" strokeWidth="4" />

        {/* Closing Tribute Banner Below Gear */}
        <g transform={`translate(220, 1085) scale(${cardPop})`}>
          <rect x="0" y="0" width="640" height="62" rx="16" fill="#0f766e" stroke="#fef08a" strokeWidth="4" />
          <text
            x="320"
            y="40"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="20"
            fontWeight="900"
            fill="#ffffff"
          >
            ✨ PENOPANG KEHIDUPAN KOTA SETIAP HARI
          </text>
        </g>

        <TopInfoCard
          title="💛 HORMAT UNTUK SETIAP PERJUANGAN YANG TENANG"
          line1="Bila perjuanganmu terasa biasa saja dan sepi tepuk tangan, jangan berkecil hati."
          line2="Dunia ini ditopang oleh jutaan orang biasa yang terus setia menjalankan perannya."
          line3="Ketekunanmu yang sunyi jauh lebih berharga dari sekadar pujian gemerlap!"
          strokeColor="#15803d"
          titleColor="#166534"
          line2Color="#15803d"
          line3Color="#b45309"
          popScale={cardPop}
        />
      </svg>

      {/* Four Ordinary Workers Standing Together Proudly on Sunny Sidewalk (feet at 1575) */}
      <div style={{ position: "absolute", left: 75, top: 1135 }}>
        <DedaunCharacter role="sopir_angkot" action="proud" facing="right" scale={0.64} />
      </div>
      <div style={{ position: "absolute", left: 305, top: 1135 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="right" scale={0.64} hideProps />
      </div>
      <div style={{ position: "absolute", left: 535, top: 1135 }}>
        <DedaunCharacter role="sarjana" action="proud" facing="left" scale={0.64} />
      </div>
      <div style={{ position: "absolute", left: 765, top: 1135 }}>
        <DedaunCharacter role="pengendara_motor" action="idle" facing="left" scale={0.64} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: SENI MENERIMA PERJUANGAN TIDAK HARUS KELIHATAN HEBAT
// ============================================================================
export const SeniMenerimaPerjuanganExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fefae0" }}>
      <Audio src={staticFile("audio/seni_menerima_perjuangan_narasi.mp3")} />

      <CoverBadge
        label="REALITA SOSIAL"
        title="TIDAK HARUS KELIHATAN HEBAT"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark preset="negeri_dongeng" />

      <Series>
        <Series.Sequence durationInFrames={307}>
          <Scene1LangkahSunyiPagiHari />
        </Series.Sequence>
        <Series.Sequence durationInFrames={308}>
          <Scene2PekerjaAdminDanKurir />
        </Series.Sequence>
        <Series.Sequence durationInFrames={331}>
          <Scene3TanpaPanggungDanSorotan />
        </Series.Sequence>
        <Series.Sequence durationInFrames={378}>
          <Scene4RodaKotaBerjalanRapi />
        </Series.Sequence>
        <Series.Sequence durationInFrames={349}>
          <Scene5SeniMenerimaDanBerani />
        </Series.Sequence>
        <Series.Sequence durationInFrames={376}>
          <Scene6PenutupPenopangDunia />
        </Series.Sequence>
      </Series>

      <DedaunSubtitle words={SUBTITLE_WORDS} top="88.5%" />
    </AbsoluteFill>
  );
};
