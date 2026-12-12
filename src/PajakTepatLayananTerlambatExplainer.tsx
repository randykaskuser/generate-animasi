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
import subtitlesData from "../content/pajak-tepat-layanan-terlambat/subtitles.json";

export const DURATION_IN_FRAMES = 2088; // 68.39s @ 30 FPS + 36f padding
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
// REUSABLE SOLID MODESTY-PANEL COUNTER / LOKET (tableY = 1435, covers legs)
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
// REUSABLE PROPORTIONAL FORWARD-MOVING CITY BUS (FACING RIGHT)
// ============================================================================
const ForwardCityBus: React.FC<{
  x: number;
  y?: number;
  wheelRot: number;
  bodyFill?: string;
  bannerText?: string;
}> = ({
  x,
  y = 1485,
  wheelRot,
  bodyFill = "#ea580c",
  bannerText = "BUS KOTA",
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx="170" cy="186" rx="160" ry="14" fill="rgba(15, 23, 42, 0.45)" />
    <path
      d="M 10 34 L 278 34 L 325 88 L 335 155 L 10 155 Z"
      fill={bodyFill}
      stroke="#0f172a"
      strokeWidth="5.5"
    />
    <rect x="30" y="54" width="66" height="48" rx="6" fill="#e0f2fe" stroke="#0f172a" strokeWidth="3.5" />
    <rect x="112" y="54" width="66" height="48" rx="6" fill="#e0f2fe" stroke="#0f172a" strokeWidth="3.5" />
    <polygon points="196,54 256,54 298,102 196,102" fill="#bae6fd" stroke="#0f172a" strokeWidth="3.5" />
    <rect x="28" y="114" width="165" height="28" rx="6" fill="#fef3c7" stroke="#0f172a" strokeWidth="2.5" />
    <text x="110" y="133" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#1e293b">
      {bannerText}
    </text>
    {/* Headlight & Forward Beam On RIGHT */}
    <rect x="316" y="114" width="19" height="20" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
    <polygon points="335,124 425,98 425,150" fill="#fef08a" opacity="0.28" />
    <g transform={`translate(84, 155) rotate(${wheelRot})`}>
      <circle cx="0" cy="0" r="32" fill="#0f172a" stroke="#cbd5e1" strokeWidth="5" />
      <circle cx="0" cy="0" r="14" fill="#64748b" />
    </g>
    <g transform={`translate(264, 155) rotate(${wheelRot})`}>
      <circle cx="0" cy="0" r="32" fill="#0f172a" stroke="#cbd5e1" strokeWidth="5" />
      <circle cx="0" cy="0" r="14" fill="#64748b" />
    </g>
  </g>
);

// ============================================================================
// SCENE 1 (0 - 360f | 360f): WARGA PATUH BAYAR PAJAK TEPAT WAKTU
// Potongan pajak penghasilan, pajak kendaraan, hingga pajak belanja harian!
// ============================================================================
const Scene1WargaPatuhBayarPajak: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const revealChips = interpolate(frame, [52, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const taxes = [
    { x: 60, icon: "💼", title: "Pajak Penghasilan", sub: "Otomatis di slip gaji" },
    { x: 392, icon: "🏍️", title: "Pajak Kendaraan", sub: "Dibayar rutin tahunan" },
    { x: 725, icon: "🛒", title: "Pajak Belanja", sub: "Langsung di meja kasir" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Clean Bright Neighborhood Minimarket & Service Counter */}
        <rect x="0" y="0" width="1080" height="1520" fill="#fef3c7" />
        <rect x="0" y="1310" width="1080" height="210" fill="#fde68a" stroke="#92400e" strokeWidth="5" />
        <rect x="0" y="1520" width="1080" height="400" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Back Store Shelf & Official Cash Receipt Banner */}
        <g transform="translate(565, 895)">
          <rect x="0" y="0" width="445" height="445" fill="#fffbeb" stroke="#78350f" strokeWidth="5.5" />
          <rect x="0" y="0" width="445" height="62" fill="#0f766e" />
          <text x="222" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fde047">
            🧾 KASIR &amp; LOKET KEWAJIBAN ✓
          </text>
          <rect x="35" y="105" width="375" height="68" rx="12" fill="#dcfce7" stroke="#16a34a" strokeWidth="3.5" />
          <text x="222" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#166534">
            PAJAK PENGHASILAN • PKB • PPN LUNAS ✓
          </text>
        </g>

        {/* Three Tax Obligation Badges Revealed Cleanly Below CoverBadge Space */}
        <g opacity={revealChips}>
          {taxes.map((t, idx) => (
            <g key={`tax-${idx}`} transform={`translate(${t.x}, 735)`}>
              <rect x="0" y="0" width="295" height="118" rx="18" fill="#fffbeb" stroke="#16a34a" strokeWidth="4" />
              <text x="147" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#15803d">
                {t.icon} {t.title}
              </text>
              <text x="147" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#475569">
                {t.sub}
              </text>
            </g>
          ))}
        </g>

        <TopInfoCard
          title="🧾 WARGA BIASA & PEKERJA HARIAN SELALU PATUH"
          line1="Mulai dari potongan pajak penghasilan, pajak kendaraan,"
          line2="hingga pajak belanja harian selalu dibayar tertib di muka."
          strokeColor="#15803d"
          titleColor="#166534"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      {/* Obedient Worker Holding Money & Coins Paying at Counter (feet at 1565) */}
      <div style={{ position: "absolute", left: 265, top: 1125 }}>
        <DedaunCharacter role="perantau" action="proud" facing="right" scale={0.68} />
      </div>

      {/* Store Cashier Receiving Payment Behind Counter (top: 1075 behind tableY: 1435) */}
      <div style={{ position: "absolute", left: 685, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.72} hideProps />
      </div>

      {/* FOREGROUND CHECKOUT COUNTER (OCCLUDES CASHIER LEGS CLEANLY) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={565} width={455} tableY={1435} bodyFill="#0f766e" panelFill="#115e59" trimFill="#14b8a6">
          <rect x="260" y="-68" width="125" height="68" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="3.5" />
          <text x="322" y="-26" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            LUNAS ✓
          </text>
          <rect x="65" y="-28" width="95" height="28" rx="4" fill="#fef08a" stroke="#1e293b" strokeWidth="3" />
          <text x="227" y="128" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fef3c7">
            PAJAK DIBAYAR PENUH &amp; TEPAT WAKTU
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (360 - 691f | 331f): TELAT SEHARI SAJA → DENDA OTOMATIS!
// Tanggal jatuh tempo terlewat 1 hari langsung kena sanksi tanpa kompromi
// ============================================================================
const Scene2AncamanDendaTerlambatSehari: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const stampSlam = spring({
    frame: Math.max(0, frame - 45),
    fps,
    config: { damping: 10, stiffness: 180 },
  });
  const stampScale = interpolate(stampSlam, [0, 1], [2.2, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x="0" y="0" width="1080" height="1520" fill="#1e293b" />
        <rect x="0" y="1520" width="1080" height="400" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        {/* Wall Calendar & Automated Fine Display Board */}
        <g transform="translate(80, 445) scale(${cardPop})">
          <rect x="0" y="0" width="445" height="215" rx="22" fill="#fffbeb" stroke="#ef4444" strokeWidth="5" />
          <rect x="0" y="0" width="445" height="58" rx="16" fill="#dc2626" />
          <text x="222" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#ffffff">
            📅 TANGGAL JATUH TEMPO
          </text>
          <text x="222" y="116" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="26" fontWeight="900" fill="#dc2626">
            TELAT +1 HARI SAJA
          </text>
          <text x="222" y="168" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#1e293b">
            Sistem Otomatis Hitung Denda!
          </text>
        </g>

        {/* Slamming Red Stamp "DENDA TANPA KOMPROMI" */}
        <g transform={`translate(765, 550) scale(${stampScale}) rotate(-8)`}>
          <rect x="-185" y="-58" width="370" height="116" rx="18" fill="#450a0a" stroke="#ef4444" strokeWidth="6" />
          <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#fecaca">
            🚨 KENA DENDA!
          </text>
          <text x="0" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fde047">
            Sanksi Tanpa Kompromi
          </text>
        </g>

        <TopInfoCard
          title="⏰ TERLAMBAT SEHARI SAJA, DENDA LANGSUNG MENANTI"
          line1="Semua kewajiban warga dituntut serba cepat dan tepat tanggalnya."
          line2="Begitu lewat satu hari, sistem otomatis menjatuhkan sanksi denda!"
          bgColor="rgba(15, 23, 42, 0.96)"
          strokeColor="#ef4444"
          titleColor="#fde047"
          line1Color="#ffffff"
          line2Color="#fca5a5"
          popScale={cardPop}
        />
      </svg>

      {/* Shocked Worker Checking Late Notice Behind Home Desk (top: 1075 behind tableY: 1435) */}
      <div style={{ position: "absolute", left: 235, top: 1075 }}>
        <DedaunCharacter role="perantau" action="shocked" facing="right" scale={0.72} hideProps />
      </div>

      {/* Strict System Clerk Presenting Overdue File on Right Floor (feet at 1565) */}
      <div style={{ position: "absolute", left: 735, top: 1125 }}>
        <DedaunCharacter role="sarjana" action="idle" facing="left" scale={0.66} />
      </div>

      {/* FOREGROUND DESK WITH RED LATE NOTICE BILL */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={125} width={520} tableY={1435}>
          <rect x="115" y="-30" width="155" height="30" rx="4" fill="#ffffff" stroke="#ef4444" strokeWidth="3.5" />
          <text x="192" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#dc2626">
            DENDA +1 HARI
          </text>
          <text x="260" y="128" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fef3c7">
            ATURAN KETAT UNTUK WARGA
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (691 - 1049f | 358f): JALAN BERLUBANG & TRANSPORTASI UMUM TERSENDAT
// Hak dasar dari uang pajak terkumpul masih dibiarkan rusak & macet lama!
// ============================================================================
const Scene3JalanBerlubangDanAngkutanTersendat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const busX = interpolate(frame, [0, 358], [135, 595], {
    extrapolateRight: "clamp",
  });
  const potholeBump = Math.sin(frame * 0.25) * 4;
  const wheelRot = frame * 8;

  return (
    <AbsoluteFill style={{ backgroundColor: "#cbd5e1", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="overcastStreetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="70%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#overcastStreetSky)" />

        {/* Worn City Halte Shelter on Left Sidewalk */}
        <g transform="translate(80, 1085)">
          <rect x="18" y="65" width="16" height="330" fill="#475569" stroke="#0f172a" strokeWidth="4" />
          <rect x="275" y="65" width="16" height="330" fill="#475569" stroke="#0f172a" strokeWidth="4" />
          <rect x="0" y="0" width="315" height="72" rx="10" fill="#334155" stroke="#0f172a" strokeWidth="5" />
          <text x="157" y="45" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fde047">
            🚏 HALTE MENUNGGU LAMA
          </text>
        </g>

        {/* Unfixed Road Repair Sign on Right */}
        <g transform="translate(615, 1120)">
          <rect x="175" y="135" width="16" height="225" fill="#475569" stroke="#0f172a" strokeWidth="4" />
          <rect x="0" y="0" width="375" height="135" rx="18" fill="#fef08a" stroke="#ea580c" strokeWidth="5" />
          <text x="187" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18.5" fontWeight="900" fill="#9a3412">
            🚧 JALAN RUSAK BERLUBANG
          </text>
          <text x="187" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#1e293b">
            Dibiarkan Berbulan-bulan
          </text>
          <text x="187" y="114" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#dc2626">
            Warga Hanya Bisa Bersabar!
          </text>
        </g>

        {/* Sidewalk & Broken Asphalt Street With Potholes */}
        <rect x="0" y="1480" width="1080" height="80" fill="#94a3b8" stroke="#0f172a" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1740" x2="1080" y2="1740" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" opacity="0.6" />

        {/* Two Deep Cracked Asphalt Potholes + Warning Cones */}
        {[425, 790].map((px, idx) => (
          <g key={`pothole-${idx}`} transform={`translate(${px}, 1635)`}>
            <ellipse cx="0" cy="0" rx="68" ry="18" fill="#0f172a" stroke="#64748b" strokeWidth="4" />
            <ellipse cx="0" cy="2" rx="48" ry="10" fill="#0284c7" opacity="0.65" />
            <polygon points="-85,4 -73,-36 -61,4" fill="#ea580c" stroke="#0f172a" strokeWidth="3" />
          </g>
        ))}

        {/* Comparison Floating Pill */}
        <g transform={`translate(245, 445) scale(${cardPop})`}>
          <rect x="0" y="0" width="590" height="106" rx="20" fill="rgba(15, 23, 42, 0.94)" stroke="#f59e0b" strokeWidth="4" />
          <text x="295" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fde047">
            🛣️ HAK DASAR DARI UANG PAJAK WARGA:
          </text>
          <text x="295" y="82" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#fecaca">
            Jalan Aman &amp; Angkutan Umum Layak Masih Tersendat!
          </text>
        </g>

        <TopInfoCard
          title="🚧 HAK DASAR WARGA SERING TERTUNDA LAMA"
          line1="Ketika warga menantikan hak dari pajak yang telah dikumpulkan,"
          line2="aspal jalan dibiarkan berlubang dan angkutan umum kerap tersendat."
          strokeColor="#ea580c"
          titleColor="#9a3412"
          line2Color="#dc2626"
          popScale={cardPop}
        />
      </svg>

      {/* Citizens Waiting Exhausted at Bus Stop Sidewalk (feet at 1545) */}
      <div style={{ position: "absolute", left: 105, top: 1105 }}>
        <DedaunCharacter role="perantau" action="shocked" facing="right" scale={0.66} hideProps />
      </div>
      <div style={{ position: "absolute", left: 265, top: 1105 }}>
        <DedaunCharacter role="istri_pekerja" action="idle" facing="right" scale={0.64} />
      </div>

      {/* Forward-Moving City Bus Slowing & Bumping Over Potholes (Wheels Above Subtitles!) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForwardCityBus
          x={busX}
          y={1485 + potholeBump}
          wheelRot={wheelRot}
          bodyFill="#ea580c"
          bannerText="TERSENDAT • MACET"
        />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1049 - 1369f | 320f): LOKET BERBELIT & SALING LEMPAR TANGGUNG JAWAB
// Antrean menumpuk saat mengurus berkas administrasi dari meja ke meja!
// ============================================================================
const Scene4LoketBirokrasiLemparTanggungJawab: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  // Animated document ping-pong between Loket A and Loket B!
  const pingPong = (Math.sin(frame * 0.14) + 1) / 2;
  const folderX = interpolate(pingPong, [0, 1], [495, 845]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Public Service Bureaucracy Hall Interior */}
        <rect x="0" y="0" width="1080" height="1520" fill="#e2e8f0" />
        <rect x="0" y="1310" width="1080" height="210" fill="#cbd5e1" stroke="#334155" strokeWidth="5" />
        <rect x="0" y="1520" width="1080" height="400" fill="#94a3b8" stroke="#1e293b" strokeWidth="6" />

        {/* Loket A & Loket B Wall Signage */}
        <g transform="translate(415, 795)">
          <rect x="0" y="0" width="250" height="62" rx="14" fill="#0f172a" stroke="#facc15" strokeWidth="4" />
          <text x="125" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fde047">
            LOKET A (BERKAS)
          </text>
        </g>
        <g transform="translate(740, 795)">
          <rect x="0" y="0" width="250" height="62" rx="14" fill="#0f172a" stroke="#facc15" strokeWidth="4" />
          <text x="125" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fde047">
            LOKET B (IZIN)
          </text>
        </g>

        {/* Ping-Pong Arrow Showing "Saling Lempar Tanggung Jawab" Between Counters */}
        <g transform="translate(415, 595)">
          <rect x="0" y="0" width="575" height="145" rx="22" fill="#450a0a" stroke="#ef4444" strokeWidth="4.5" />
          <text x="287" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fecaca">
            🔄 ALUR BERBELIT &amp; SALING LEMPAR
          </text>
          <text x="135" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="800" fill="#fde047">
            {"\"Ke Loket B saja!\""}
          </text>
          <text x="440" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="800" fill="#fde047">
            {"\"Bukan bagian kami!\""}
          </text>
          <line x1="90" y1="115" x2="485" y2="115" stroke="#ef4444" strokeWidth="4.5" strokeDasharray="12 8" />
        </g>

        {/* Bouncing Citizen Folder Travelling Back and Forth Between Booths */}
        <g transform={`translate(${folderX}, 705)`}>
          <rect x="-36" y="-22" width="72" height="44" rx="8" fill="#d97706" stroke="#ffffff" strokeWidth="3.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#ffffff">
            BERKAS
          </text>
        </g>

        {/* Long Queue Number Ticket Board on Left */}
        <g transform="translate(65, 595)">
          <rect x="0" y="0" width="295" height="145" rx="20" fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
          <text x="147" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#38bdf8">
            🎫 NOMOR ANTREAN
          </text>
          <text x="147" y="96" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="30" fontWeight="900" fill="#fde047">
            214 • 4 JAM+
          </text>
        </g>

        <TopInfoCard
          title="🗂️ MENGURUS BERKAS BERBELIT & SALING LEMPAR"
          line1="Saat mengurus administrasi di loket, antrean menumpuk berjam-jam,"
          line2="prosedur berbelit antar-meja hingga saling lempar tanggung jawab."
          strokeColor="#dc2626"
          titleColor="#b91c1c"
          line2Color="#dc2626"
          popScale={cardPop}
        />
      </svg>

      {/* Queuing Tired Citizens Waiting On Floor Left (feet at 1565) */}
      <div style={{ position: "absolute", left: 75, top: 1125 }}>
        <DedaunCharacter role="pekerja_harian" action="shocked" facing="right" scale={0.64} />
      </div>
      <div style={{ position: "absolute", left: 205, top: 1125 }}>
        <DedaunCharacter role="perantau" action="idle" facing="right" scale={0.64} hideProps />
      </div>

      {/* Bureaucrats Behind Loket A & Loket B (top: 1075 behind tableY: 1435 -> legs hidden!) */}
      <div style={{ position: "absolute", left: 415, top: 1075 }}>
        <DedaunCharacter role="sarjana" action="idle" facing="right" scale={0.7} />
      </div>
      <div style={{ position: "absolute", left: 735, top: 1075 }}>
        <DedaunCharacter role="tuan_rumah" action="idle" facing="left" scale={0.7} />
      </div>

      {/* FOREGROUND SERVICE LOKET A & LOKET B COUNTERS */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={395} width={285} tableY={1435} bodyFill="#334155" panelFill="#1e293b" trimFill="#64748b">
          <text x="142" y="128" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fde047">
            LOKET A →
          </text>
        </ForegroundDesk>
        <ForegroundDesk x={720} width={295} tableY={1435} bodyFill="#334155" panelFill="#1e293b" trimFill="#64748b">
          <text x="147" y="128" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fde047">
            ← LOKET B
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1369 - 1692f | 323f): KONTRAS NYATA — TAK ADA DENDA PENGELOLA
// Warga terlambat 1 hari langsung didenda vs Layanan tertunda berbulan-bulan = Rp 0 denda!
// ============================================================================
const Scene5KontrasStandarGandaDenda: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* LEFT HALF: Strict Citizen Side */}
        <rect x="0" y="0" width="540" height="1520" fill="#450a0a" />
        {/* RIGHT HALF: Unbothered Management Office Side */}
        <rect x="540" y="0" width="540" height="1520" fill="#1e293b" />
        <line x1="540" y1="365" x2="540" y2="1520" stroke="#facc15" strokeWidth="6" />

        {/* Floor Matching Each Half */}
        <rect x="0" y="1520" width="540" height="400" fill="#7c2d12" stroke="#0f172a" strokeWidth="5" />
        <rect x="540" y="1520" width="540" height="400" fill="#334155" stroke="#0f172a" strokeWidth="5" />

        {/* Left Penalty Card */}
        <g transform={`translate(55, 515) scale(${cardPop})`}>
          <rect x="0" y="0" width="430" height="195" rx="22" fill="#0f172a" stroke="#ef4444" strokeWidth="5" />
          <text x="215" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#f87171">
            👤 WARGA TELAT 1 HARI:
          </text>
          <text x="215" y="104" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="25" fontWeight="900" fill="#ffffff">
            DENDA LANGSUNG JALAN!
          </text>
          <text x="215" y="154" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#fecaca">
            Bunga, Blokir Layanan &amp; Sanksi
          </text>
        </g>

        {/* Right Zero-Penalty Card */}
        <g transform={`translate(595, 515) scale(${cardPop})`}>
          <rect x="0" y="0" width="430" height="195" rx="22" fill="#0f172a" stroke="#38bdf8" strokeWidth="5" />
          <text x="215" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#38bdf8">
            🏛️ LAYANAN TELAT BERBULAN:
          </text>
          <text x="215" y="104" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="25" fontWeight="900" fill="#fde047">
            RP 0,- DENDA PENGELOLA!
          </text>
          <text x="215" y="154" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#cbd5e1">
            Tak Ada Sanksi Keterlambatan
          </text>
        </g>

        <TopInfoCard
          title="⚖️ DUA STANDAR KEDISIPLINAN YANG KONTRAS"
          line1="Warga telat sehari langsung dikenakan denda tanpa kompromi,"
          line2="tetapi saat layanan tertunda berbulan-bulan, tak ada denda bagi pengelola."
          bgColor="rgba(15, 23, 42, 0.96)"
          strokeColor="#facc15"
          titleColor="#fde047"
          line1Color="#ffffff"
          line2Color="#f87171"
          popScale={cardPop}
        />
      </svg>

      {/* Left Citizen Stressed by Strict Daily Fine (feet at 1565) */}
      <div style={{ position: "absolute", left: 155, top: 1125 }}>
        <DedaunCharacter role="perantau" action="shocked" facing="right" scale={0.68} hideProps />
      </div>

      {/* Right Manager Seated Unhurried Behind Executive Desk (top: 1075 behind tableY: 1435) */}
      <div style={{ position: "absolute", left: 685, top: 1075 }}>
        <DedaunCharacter role="tuan_rumah" action="laugh" facing="left" scale={0.72} />
      </div>

      {/* FOREGROUND DESK ON RIGHT WITH TALL PILE OF DELAYED CITIZEN FILES */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={575} width={455} tableY={1435} bodyFill="#334155" panelFill="#1e293b" trimFill="#475569">
          <rect x="65" y="-44" width="98" height="22" rx="3" fill="#e2e8f0" stroke="#0f172a" strokeWidth="3" />
          <rect x="68" y="-66" width="92" height="22" rx="3" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
          <rect x="72" y="-88" width="84" height="22" rx="3" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
          <text x="227" y="128" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#cbd5e1">
            ANTREAN LAYANAN MENUMPUK LAMA
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1692 - 2088f | 396f): PENUTUP — TIMBAL BALIK ADIL & LAYANAN SIGAP
// ============================================================================
const Scene6PenutupTimbalBalikAdil: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const sunGlow = 1 + Math.sin(frame * 0.1) * 0.04;
  const busX = interpolate(frame, [0, 396], [-340, 1140]);
  const wheelRot = frame * 14;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="fairCivicSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fef9c3" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#fairCivicSky)" />

        <g transform={`translate(540, 595) scale(${sunGlow})`}>
          <circle cx="0" cy="0" r="145" fill="#fde047" opacity="0.32" />
          <circle cx="0" cy="0" r="95" fill="#facc15" opacity="0.72" />
        </g>

        {/* Clean Modern Public Service Building in Background */}
        <g transform="translate(290, 910)">
          <rect x="0" y="65" width="500" height="505" fill="#ffffff" stroke="#1e293b" strokeWidth="6" />
          <rect x="0" y="0" width="500" height="65" rx="10" fill="#15803d" stroke="#1e293b" strokeWidth="5" />
          <text x="250" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#fef08a">
            🏛️ PELAYANAN PUBLIK SIGAP ✓
          </text>
          <rect x="175" y="280" width="150" height="290" rx="8" fill="#0284c7" stroke="#1e293b" strokeWidth="5" />
        </g>

        {/* Clean Repaired Smooth Sidewalk & Fresh Asphalt Road */}
        <rect x="0" y="1480" width="1080" height="80" fill="#cbd5e1" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1740" x2="1080" y2="1740" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" />

        <TopInfoCard
          title="⚖️ KEWAJIBAN TEPAT WAKTU • LAYANAN HARUS SAMA SIGAPNYA"
          line1="Warga biasa selalu siap patuh membayar pajak demi kemajuan bersama."
          line2="Sudah selayaknya hak layanan publik pun hadir cepat tanpa menunggu keluhan."
          line3="Layanan publik apa yang menurutmu paling butuh dibenahi cepat? 💬"
          strokeColor="#15803d"
          titleColor="#166534"
          line2Color="#15803d"
          line3Color="#b45309"
          popScale={cardPop}
        />
      </svg>

      {/* Citizens & Dedicated Public Officer In Mutual Respect On Smooth Sidewalk (feet at 1545) */}
      <div style={{ position: "absolute", left: 215, top: 1105 }}>
        <DedaunCharacter role="perantau" action="proud" facing="right" scale={0.66} hideProps />
      </div>
      <div style={{ position: "absolute", left: 495, top: 1105 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.66} hideProps />
      </div>
      <div style={{ position: "absolute", left: 735, top: 1105 }}>
        <DedaunCharacter role="tuan_rumah" action="proud" facing="left" scale={0.66} />
      </div>

      {/* Smooth Clean Forward-Moving Public Bus Gliding Effortlessly Over Smooth Repaired Road */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForwardCityBus
          x={busX}
          y={1485}
          wheelRot={wheelRot}
          bodyFill="#16a34a"
          bannerText="LAYANAN SIGAP ✓"
        />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: PAJAK TEPAT WAKTU VS LAYANAN PUBLIK TERLAMBAT (DEDAUN STYLE)
// ============================================================================
export const PajakTepatLayananTerlambatExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fefae0" }}>
      <Audio src={staticFile("audio/pajak_layanan_narasi.mp3")} />

      <CoverBadge
        label="SENTILAN BIROKRASI"
        title="PAJAK CEPAT, LAYANAN LAMBAT?"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark preset="negeri_dongeng" />

      <Series>
        <Series.Sequence durationInFrames={360}>
          <Scene1WargaPatuhBayarPajak />
        </Series.Sequence>
        <Series.Sequence durationInFrames={331}>
          <Scene2AncamanDendaTerlambatSehari />
        </Series.Sequence>
        <Series.Sequence durationInFrames={358}>
          <Scene3JalanBerlubangDanAngkutanTersendat />
        </Series.Sequence>
        <Series.Sequence durationInFrames={320}>
          <Scene4LoketBirokrasiLemparTanggungJawab />
        </Series.Sequence>
        <Series.Sequence durationInFrames={323}>
          <Scene5KontrasStandarGandaDenda />
        </Series.Sequence>
        <Series.Sequence durationInFrames={396}>
          <Scene6PenutupTimbalBalikAdil />
        </Series.Sequence>
      </Series>

      <DedaunSubtitle words={SUBTITLE_WORDS} top="88.5%" />
    </AbsoluteFill>
  );
};
