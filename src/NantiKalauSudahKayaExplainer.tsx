import React from "react";
import {
  AbsoluteFill,
  Audio,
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
import subtitlesData from "../content/nanti-kalau-sudah-kaya/subtitles.json";

export const DURATION_IN_FRAMES = 2238; // 73.41s @ 30 FPS + 36f padding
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
// REUSABLE MODESTY-PANEL TABLE / DESK (Y = 1435, covers lower body 1465..1660)
// ============================================================================
const ForegroundTable: React.FC<{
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
// CHIBI LOVED ELDERLY MOTHER / AGING PARENT (CLEAN DEDAUN PROPORTIONS)
// Supports smooth hair aging color (younger dark slate -> elderly silver!)
// ============================================================================
const ChibiParentCharacter: React.FC<{
  x: number;
  feetY: number;
  hairColor?: string;
  happy?: boolean;
  seatedOnBench?: boolean;
  showCane?: boolean;
}> = ({
  x,
  feetY,
  hairColor = "#cbd5e1",
  happy = true,
  seatedOnBench = false,
  showCane = false,
}) => {
  const hipOffset = seatedOnBench ? -28 : 0;
  return (
    <g transform={`translate(${x}, ${feetY + hipOffset})`}>
      {!seatedOnBench && (
        <ellipse cx="0" cy="0" rx="58" ry="10" fill="rgba(0,0,0,0.28)" />
      )}
      {/* Long Batik Skirt / Legs */}
      <rect x="-34" y="-92" width="28" height="88" rx="6" fill="#78350f" stroke="#1e293b" strokeWidth="3" />
      <rect x="6" y="-92" width="28" height="88" rx="6" fill="#78350f" stroke="#1e293b" strokeWidth="3" />
      <ellipse cx="-20" cy="-2" rx="18" ry="8" fill="#451a03" />
      <ellipse cx="20" cy="-2" rx="18" ry="8" fill="#451a03" />

      {/* Warm Kebaya Blouse & Shawl */}
      <rect x="-46" y="-220" width="92" height="135" rx="16" fill="#9f7aea" stroke="#1e293b" strokeWidth="3.5" />
      <path d="M -36 -220 L -6 -220 L 34 -92 L 4 -92 Z" fill="#b45309" stroke="#78350f" strokeWidth="2.5" />
      <rect x="-64" y="-210" width="18" height="68" rx="8" fill="#9f7aea" stroke="#1e293b" strokeWidth="3" />
      <rect x="46" y="-210" width="18" height="68" rx="8" fill="#9f7aea" stroke="#1e293b" strokeWidth="3" />

      {/* Head & Hair Bun */}
      <g transform="translate(0, -272)">
        <circle cx="-42" cy="-6" r="18" fill={hairColor} stroke="#475569" strokeWidth="3" />
        <circle cx="0" cy="-10" r="46" fill={hairColor} stroke="#475569" strokeWidth="3" />
        <circle cx="0" cy="2" r="42" fill="#f5d0b5" stroke="#1e293b" strokeWidth="2.5" />
        {/* Warm Eyes */}
        {happy ? (
          <>
            <path d="M -22 -2 Q -15 -8 -8 -2" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
            <path d="M 8 -2 Q 15 -8 22 -2" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="-15" cy="0" r="4" fill="#334155" />
            <circle cx="15" cy="0" r="4" fill="#334155" />
          </>
        )}
        <ellipse cx="-24" cy="12" rx="7" ry="4" fill="rgba(244, 114, 182, 0.35)" />
        <ellipse cx="24" cy="12" rx="7" ry="4" fill="rgba(244, 114, 182, 0.35)" />
        {happy ? (
          <path d="M -12 18 Q 0 28 12 18" fill="none" stroke="#b91c1c" strokeWidth="3" strokeLinecap="round" />
        ) : (
          <line x1="-10" y1="20" x2="10" y2="20" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
        )}
      </g>

      {/* Optional Walking Cane When Aged */}
      {showCane && (
        <g>
          <line x1="58" y1="-130" x2="58" y2={seatedOnBench ? 28 : 0} stroke="#78350f" strokeWidth="7" strokeLinecap="round" />
          <path d="M 46 -130 Q 58 -148 70 -130" fill="none" stroke="#78350f" strokeWidth="7" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

// ============================================================================
// SCENE 1 (0 - 401f | 401f): AJAKAN SEDERHANA DITUNDA "NANTI KALAU SUDAH KAYA"
// ============================================================================
const Scene1AjakanSederhanaDitunda: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Warm Family Home Living Room */}
        <rect x="0" y="0" width="1080" height="1595" fill="#fde68a" />
        <rect x="0" y="1335" width="1080" height="260" fill="#fcd34d" stroke="#78350f" strokeWidth="5" />
        <rect x="0" y="1595" width="1080" height="325" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Cozy Afternoon Living Room Window */}
        <g transform="translate(80, 620)">
          <rect x="0" y="0" width="280" height="310" rx="14" fill="#bae6fd" stroke="#78350f" strokeWidth="9" />
          <line x1="140" y1="0" x2="140" y2="310" stroke="#78350f" strokeWidth="6" />
          <line x1="0" y1="155" x2="280" y2="155" stroke="#78350f" strokeWidth="6" />
        </g>

        {/* Family Invitation Bubble on Right vs Protagonist Rejection Bubble on Left */}
        <g transform={`translate(520, 505) scale(${cardPop})`}>
          <rect x="0" y="0" width="485" height="135" rx="22" fill="#dcfce7" stroke="#16a34a" strokeWidth="4.5" />
          <text x="242" y="50" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#166534">
            &quot;Yuk malam ini kita makan bareng, Nak...&quot;
          </text>
          <text x="242" y="94" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#15803d">
            🍲 Momen Kebersamaan Sederhana Hari Ini
          </text>
        </g>

        <g transform={`translate(75, 445) scale(${cardPop})`}>
          <rect x="0" y="0" width="420" height="120" rx="22" fill="#ffffff" stroke="#ef4444" strokeWidth="4.5" />
          <text x="210" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#dc2626">
            &quot;Nanti saja kalau sudah kaya!&quot;
          </text>
          <text x="210" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#475569">
            Sibuk Mengejar Target di Layar Ponsel
          </text>
        </g>

        {/* Elderly Mother (Still Younger Darker-Grey Hair Here!) Inviting on Right */}
        <ChibiParentCharacter x={855} feetY={1595} hairColor="#475569" happy={true} />

        <TopInfoCard
          title='💸 MENUNDA AJAKAN DENGAN "NANTI KALAU SUDAH KAYA"'
          line1="Saat keluarga mengajak makan bersama atau duduk santai sejenak,"
          line2="pikiran kita justru sibuk mengejar mimpi yang belum tentu kapan tiba."
          popScale={cardPop}
        />
      </svg>

      {/* Busy Young Protagonist Ignoring Family Invitation + Wife Beside Mother */}
      <div style={{ position: "absolute", left: 165, top: 1155 }}>
        <DedaunCharacter role="perantau" action="idle" facing="left" scale={0.68} hideProps />
      </div>
      <div style={{ position: "absolute", left: 535, top: 1160 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.65} hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (401 - 729f | 328f): TIGA ALASAN KLASIK PENUNDAAN KEBAHAGIAAN
// ============================================================================
const Scene2TigaAlasanMenunda: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const excuses = [
    { x: 65, y: 455, icon: "🏆", txt: "Nanti Kalau Sukses", sub: "Target karier terus naik" },
    { x: 392, y: 455, icon: "🏦", txt: "Tabungan Banyak", sub: "Angka terasa kurang" },
    { x: 720, y: 455, icon: "⏳", txt: "Punya Waktu Luang", sub: "Selalu penuh jadwal" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x="0" y="0" width="1080" height="1595" fill="#1e293b" />
        <rect x="0" y="1320" width="1080" height="275" fill="#334155" stroke="#0f172a" strokeWidth="5" />
        <rect x="0" y="1595" width="1080" height="325" fill="#0f172a" stroke="#334155" strokeWidth="6" />

        {/* Three Floating Postponement Pills */}
        {excuses.map((ex, idx) => {
          const floatY = Math.sin((frame + idx * 18) * 0.1) * 5;
          return (
            <g key={`exc-${idx}`} transform={`translate(${ex.x}, ${ex.y + floatY}) scale(${cardPop})`}>
              <rect x="0" y="0" width="295" height="130" rx="20" fill="#0f172a" stroke="#f59e0b" strokeWidth="4" />
              <text x="147" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fde047">
                {ex.icon} {ex.txt}
              </text>
              <text x="147" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="700" fill="#cbd5e1">
                {ex.sub}
              </text>
            </g>
          );
        })}

        {/* Ignored Family Call Notification Floating Over Desk */}
        <g transform={`translate(285, 650) scale(${cardPop})`}>
          <rect x="0" y="0" width="510" height="92" rx="18" fill="#450a0a" stroke="#ef4444" strokeWidth="4" />
          <text x="255" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fecaca">
            📵 PANGGILAN TAK TERJAWAB: &quot;Ibu (3)&quot; &amp; &quot;Istri (2)&quot;
          </text>
          <text x="255" y="72" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#fca5a5">
            Semua Kebersamaan Ditangguhkan ke Masa Depan
          </text>
        </g>

        {/* Office Chair Backrest Behind Protagonist */}
        <rect x="465" y="1285" width="150" height="165" rx="20" fill="#0f172a" stroke="#475569" strokeWidth="5" />

        <TopInfoCard
          title="⏳ TIGA ALASAN YANG TERASA LOGIS"
          line1="Kebersamaan ditangguhkan: nanti kalau sukses, tabungan banyak,"
          line2="atau nanti kalau sudah punya waktu luang yang benar-benar tenang."
          bgColor="rgba(15, 23, 42, 0.96)"
          strokeColor="#f59e0b"
          titleColor="#fde047"
          line1Color="#ffffff"
          line2Color="#fca5a5"
          popScale={cardPop}
        />
      </svg>

      {/* Protagonist Seated Behind Work Desk Chasing Targets (top: 1110 -> legs hidden!) */}
      <div style={{ position: "absolute", left: 410, top: 1110 }}>
        <DedaunCharacter role="perantau" action="shocked" facing="right" scale={0.72} hideProps />
      </div>

      {/* Foreground Desk with Monitor, Financial Chart & Buzzing Ignored Phone */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
        <ForegroundTable x={160} width={760} bodyFill="#475569" trimFill="#64748b">
          <rect x="95" y="-68" width="125" height="68" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="3.5" />
          <polyline points="110,-18 140,-35 170,-30 205,-55" fill="none" stroke="#4ade80" strokeWidth="4" />
          <rect x="495" y="-22" width="76" height="22" rx="6" fill="#ef4444" stroke="#fecaca" strokeWidth="3" />
        </ForegroundTable>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (729 - 1102f | 373f): KESIBUKAN MENUMPUK, ORANG TERDEKAT MENUA
// Dual split time-lapse: calendar jumps 2020 -> 2035 while parents turn silver!
// ============================================================================
const Scene3KesibukanMenumpukMenua: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const years = ["2020", "2025", "2030", "2035"];
  const yearIdx = Math.min(3, Math.floor(frame / 90));
  const isAged = yearIdx >= 2;
  const pileCount = 2 + yearIdx * 2;

  return (
    <AbsoluteFill style={{ backgroundColor: "#334155", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Left Side: Cold Hectic Office Overload | Right Side: Warm Porch Waiting & Aging */}
        <rect x="0" y="0" width="540" height="1595" fill="#1e293b" />
        <rect x="540" y="0" width="540" height="1595" fill="#fde68a" />
        <line x1="540" y1="380" x2="540" y2="1595" stroke="#0f172a" strokeWidth="6" />
        <rect x="0" y="1595" width="1080" height="325" fill="#cbd5e1" stroke="#0f172a" strokeWidth="6" />

        {/* Fast-Flipping Year Calendar Centered at Top */}
        <g transform="translate(425, 420)">
          <rect x="0" y="0" width="230" height="175" rx="18" fill="#ffffff" stroke="#0f172a" strokeWidth="5" />
          <rect x="0" y="0" width="230" height="48" rx="14" fill="#dc2626" stroke="#0f172a" strokeWidth="4" />
          <text x="115" y="33" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#ffffff">
            TAHUN BERGANTI
          </text>
          <text x="115" y="128" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="54" fontWeight="900" fill="#0f172a">
            {years[yearIdx]}
          </text>
        </g>

        {/* Left Side: Growing Tower of Work Folders ("Kesibukan Menumpuk") */}
        <g transform="translate(80, 1595)">
          {Array.from({ length: pileCount }).map((_, idx) => (
            <rect
              key={`pile-${idx}`}
              x="0"
              y={-32 - idx * 32}
              width="145"
              height="30"
              rx="5"
              fill={idx % 2 === 0 ? "#ef4444" : "#38bdf8"}
              stroke="#0f172a"
              strokeWidth="3.5"
            />
          ))}
        </g>

        {/* Right Side: Porch Bench BEHIND Aging Mother Waiting Quietly */}
        <g transform="translate(650, 1405)">
          <rect x="0" y="0" width="320" height="24" rx="6" fill="#92400e" stroke="#1e293b" strokeWidth="4" />
          <rect x="0" y="34" width="320" height="24" rx="6" fill="#92400e" stroke="#1e293b" strokeWidth="4" />
          <rect x="-12" y="68" width="344" height="24" rx="6" fill="#78350f" stroke="#1e293b" strokeWidth="4" />
          <rect x="25" y="92" width="22" height="98" fill="#451a03" />
          <rect x="275" y="92" width="22" height="98" fill="#451a03" />
        </g>

        {/* Mother Aging Gradually From Dark Hair to Silver-White + Cane! */}
        <ChibiParentCharacter
          x={810}
          feetY={1595}
          hairColor={isAged ? "#cbd5e1" : "#64748b"}
          happy={false}
          seatedOnBench={true}
          showCane={isAged}
        />

        {/* Labels Over Each Split Side */}
        <g transform={`translate(65, 650) scale(${cardPop})`}>
          <rect x="0" y="0" width="400" height="86" rx="16" fill="#450a0a" stroke="#ef4444" strokeWidth="4" />
          <text x="200" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
            📁 KESIBUKAN TERUS MENUMPUK
          </text>
          <text x="200" y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#fca5a5">
            Tak Pernah Ada Kata &quot;Benar-Benar Senggang&quot;
          </text>
        </g>

        <g transform={`translate(615, 650) scale(${cardPop})`}>
          <rect x="0" y="0" width="400" height="86" rx="16" fill="#fffbeb" stroke="#d97706" strokeWidth="4" />
          <text x="200" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#92400e">
            👵 RAMBUT MULAI MEMUTIH MENUA
          </text>
          <text x="200" y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#b45309">
            Waktu Tak Pernah Berhenti Menunggu Kita
          </text>
        </g>

        <TopInfoCard
          title="🍂 WAKTU BERJALAN, ORANG TERDEKAT MENUA"
          line1="Tahun demi tahun berganti, kesibukan makin menumpuk tinggi,"
          line2="sementara rambut orang tercinta di rumah perlahan memutih menua."
          popScale={cardPop}
        />
      </svg>

      {/* Overworked Protagonist on Left Office Side (feet at 1595) */}
      <div style={{ position: "absolute", left: 265, top: 1155 }}>
        <DedaunCharacter role="perantau" action="carry_walk" facing="right" scale={0.68} hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1102 - 1510f | 408f): AKHIRNYA MAPAN, TAPI MEJA MAKAN TERASA SUNYI
// ============================================================================
const Scene4MapanTapiMejaSunyi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Grand Luxurious Modern Mansion Dining Room (Rich & Quiet!) */}
        <rect x="0" y="0" width="1080" height="1595" fill="#334155" />
        <rect x="0" y="1320" width="1080" height="275" fill="#1e293b" stroke="#0f172a" strokeWidth="5" />
        <rect x="0" y="1595" width="1080" height="325" fill="#475569" stroke="#0f172a" strokeWidth="6" />

        {/* Fancy Chandelier Overhead */}
        <g transform="translate(540, 395)">
          <line x1="0" y1="0" x2="0" y2="95" stroke="#facc15" strokeWidth="6" />
          <ellipse cx="0" cy="115" rx="115" ry="26" fill="#fef08a" stroke="#ca8a04" strokeWidth="5" />
          <circle cx="0" cy="145" r="220" fill="#fef08a" opacity="0.12" />
        </g>

        {/* Protagonist's Chair + THREE EMPTY DINING CHAIRS BEHIND TABLE */}
        {[245, 455, 665, 805].map((cx, idx) => (
          <g key={`rich-chair-${idx}`} transform={`translate(${cx}, 1295)`}>
            <rect
              x="0"
              y="0"
              width="125"
              height="150"
              rx="16"
              fill={idx === 0 ? "#78350f" : "rgba(15, 23, 42, 0.45)"}
              stroke={idx === 0 ? "#0f172a" : "#94a3b8"}
              strokeWidth={idx === 0 ? "5" : "4"}
              strokeDasharray={idx === 0 ? undefined : "10 6"}
            />
          </g>
        ))}

        {/* Empty Seat Callout Floating Above Missing Spots */}
        <g transform={`translate(455, 760) scale(${cardPop})`}>
          <rect x="0" y="0" width="490" height="135" rx="24" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="4.5" />
          <text x="245" y="50" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#fde047">
            🪑 KURSI KOSONG DI SEBELAHNYA...
          </text>
          <text x="245" y="96" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#cbd5e1">
            Uang Sudah Terkumpul, Tapi Kesempatan Berlalu
          </text>
        </g>

        <TopInfoCard
          title="😔 MAPAN TERCAPAI, NAMUN MEJA TERASA SUNYI"
          line1="Ketika menoleh ke meja makan dengan kondisi yang jauh lebih kaya,"
          line2="kursi di sekelilingnya terasa sunyi karena kesempatan itu telah berlalu."
          bgColor="rgba(15, 23, 42, 0.96)"
          strokeColor="#38bdf8"
          titleColor="#7dd3fc"
          line1Color="#ffffff"
          line2Color="#fca5a5"
          popScale={cardPop}
        />
      </svg>

      {/* Wealthy Protagonist Sitting Alone Behind Grand Dining Table (top: 1110 -> legs hidden!) */}
      <div style={{ position: "absolute", left: 185, top: 1110 }}>
        <DedaunCharacter role="sarjana" action="shocked" facing="right" scale={0.72} />
      </div>

      {/* FOREGROUND LUXURIOUS DINING TABLE WITH FAT BANK PASSBOOK & UNTOUCHED FEAST */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
        <ForegroundTable x={140} width={800}>
          {/* Fat Gold Bank Passbook on Left */}
          <rect x="275" y="-22" width="110" height="22" rx="4" fill="#facc15" stroke="#854d0e" strokeWidth="3.5" />
          <text x="330" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#451a03">
            SALDO PENUH
          </text>
          {/* Large Feast Platter Sitting Alone */}
          <ellipse cx="565" cy="-16" rx="95" ry="24" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
        </ForegroundTable>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1510 - 1908f | 398f): KEBAHAGIAAN TAK PERNAH MENUNTUT HARTA BERLIMPAH
// ============================================================================
const Scene5BahagiaTakMenungguKaya: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const pillars = [
    { x: 65, icon: "📞", title: "Sapaan Hangat", sub: "Bertanya kabar tulus" },
    { x: 392, icon: "🍲", title: "Makan Bersama", sub: "Walau lauk sederhana" },
    { x: 720, icon: "🤍", title: "Hadir Hari Ini", sub: "Sebelum waktu habis" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#fde68a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="dawnRealizationSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="55%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1595" fill="url(#dawnRealizationSky)" />
        <circle cx="540" cy="540" r="105" fill="#fef08a" opacity="0.65" />
        <path d="M 0 1320 Q 320 1180 680 1280 T 1080 1220 L 1080 1595 L 0 1595 Z" fill="#86efac" />
        <rect x="0" y="1595" width="1080" height="325" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Three Heartfelt Realization Cards Floating Gently */}
        {pillars.map((pl, idx) => (
          <g key={`pil-${idx}`} transform={`translate(${pl.x}, 555) scale(${cardPop})`}>
            <rect x="0" y="0" width="295" height="145" rx="22" fill="#fffbeb" stroke="#d97706" strokeWidth="4.5" />
            <text x="147" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#92400e">
              {pl.icon} {pl.title}
            </text>
            <text x="147" y="98" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#15803d">
              {pl.sub}
            </text>
          </g>
        ))}

        <TopInfoCard
          title="💡 BAHAGIA TAK PERNAH MENUNTUT KAYA DULU"
          line1="Orang-orang terdekat ternyata tidak menuntut harta berlimpah,"
          line2="mereka hanya merindukan kehadiran & perhatian kita selagi ada."
          strokeColor="#ea580c"
          titleColor="#9a3412"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      {/* Awakened Protagonist Standing in Warm Twilight Garden Holding Home Memory (feet at 1595) */}
      <div style={{ position: "absolute", left: 410, top: 1155 }}>
        <DedaunCharacter role="sarjana" action="proud" facing="right" scale={0.68} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1908 - 2238f | 330f): PENUTUP — HADIR & BERBAGI BAHAGIA HARI INI
// Family gathered happily together behind warm dining table (natural occlusion)!
// ============================================================================
const Scene6PenutupHadirHariIni: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const steamWave = (frame * 1.8) % 45;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x="0" y="0" width="1080" height="1595" fill="#fde68a" />
        <rect x="0" y="1310" width="1080" height="285" fill="#fcd34d" stroke="#78350f" strokeWidth="5" />
        <rect x="0" y="1595" width="1080" height="325" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Warm Hanging Lamp Over Family Dining Table */}
        <g transform="translate(540, 405)">
          <line x1="0" y1="0" x2="0" y2="115" stroke="#1e293b" strokeWidth="6" />
          <polygon points="-75,115 75,115 45,65 -45,65" fill="#d97706" stroke="#1e293b" strokeWidth="5" />
          <circle cx="0" cy="155" r="245" fill="#fef08a" opacity="0.28" />
        </g>

        {/* Three Dining Chair Backrests Behind Seated Family */}
        {[275, 472, 665].map((cx, idx) => (
          <rect
            key={`f-ch-${idx}`}
            x={cx}
            y="1295"
            width="135"
            height="145"
            rx="16"
            fill="#78350f"
            stroke="#1e293b"
            strokeWidth="5"
          />
        ))}

        {/* Silver-Haired Mother Seated Happily in Middle Behind Dining Table (X = 540) */}
        <ChibiParentCharacter x={540} feetY={1555} hairColor="#cbd5e1" happy={true} />

        {/* Closing Quote Card at Top */}
        <g transform={`translate(60, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="960"
            height="230"
            rx="28"
            fill="rgba(254, 250, 224, 0.97)"
            stroke="#15803d"
            strokeWidth="6"
          />
          <text x="480" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#166534">
            💛 JANGAN TUNGGU KAYA UNTUK BERBAGI BAHAGIA
          </text>
          <text x="480" y="108" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#1e293b">
            Luangkan waktu hari ini bagi orang-orang yang kamu sayangi,
          </text>
          <text x="480" y="152" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#15803d">
            selagi tawa mereka masih bisa kita dengar dan genggam dengan nyata. 🤍
          </text>
          <text x="480" y="198" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#b45309">
            Sudahkah kamu menyapa orang tuamu atau keluargamu hari ini?
          </text>
        </g>
      </svg>

      {/* Left & Right Family Members Sitting Behind Dining Table (top: 1110 -> legs hidden!) */}
      <div style={{ position: "absolute", left: 215, top: 1110 }}>
        <DedaunCharacter role="sarjana" action="laugh" facing="right" scale={0.72} />
      </div>
      <div style={{ position: "absolute", left: 605, top: 1110 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.72} hideProps />
      </div>

      {/* FOREGROUND WARM FAMILY DINING TABLE WITH STEAMING BOWLS & FACE-DOWN PHONE */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
        <ForegroundTable x={160} width={760}>
          {/* Steaming Dish Bowl */}
          <path d="M 330 0 C 330 -52, 430 -52, 430 0 Z" fill="#ffffff" stroke="#1e293b" strokeWidth="4.5" />
          <path d={`M 365 ${-52 - steamWave} Q 355 ${-70 - steamWave} 375 ${-86 - steamWave}`} fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity={1 - steamWave / 45} />
          <path d={`M 395 ${-48 - steamWave} Q 405 ${-66 - steamWave} 385 ${-82 - steamWave}`} fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity={1 - steamWave / 45} />
          {/* Warm Tea Mugs + Face-Down Smartphone */}
          <rect x="215" y="-26" width="32" height="26" rx="4" fill="#fef08a" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="520" y="-26" width="32" height="26" rx="4" fill="#fef08a" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="125" y="-12" width="76" height="12" rx="4" fill="#334155" stroke="#1e293b" strokeWidth="3" />
        </ForegroundTable>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: "NANTI KALAU SUDAH KAYA" (DEDAUN STYLE)
// ============================================================================
export const NantiKalauSudahKayaExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fefae0" }}>
      <Audio src={staticFile("audio/nanti_kalau_sudah_kaya_narasi.mp3")} />

      <CoverBadge
        label="REFLEKSI KEHIDUPAN"
        title="BAHAGIA JANGAN TUNGGU KAYA!"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark preset="negeri_dongeng" />

      <Series>
        <Series.Sequence durationInFrames={401}>
          <Scene1AjakanSederhanaDitunda />
        </Series.Sequence>
        <Series.Sequence durationInFrames={328}>
          <Scene2TigaAlasanMenunda />
        </Series.Sequence>
        <Series.Sequence durationInFrames={373}>
          <Scene3KesibukanMenumpukMenua />
        </Series.Sequence>
        <Series.Sequence durationInFrames={408}>
          <Scene4MapanTapiMejaSunyi />
        </Series.Sequence>
        <Series.Sequence durationInFrames={398}>
          <Scene5BahagiaTakMenungguKaya />
        </Series.Sequence>
        <Series.Sequence durationInFrames={330}>
          <Scene6PenutupHadirHariIni />
        </Series.Sequence>
      </Series>

      <DedaunSubtitle words={SUBTITLE_WORDS} top="85.5%" />
    </AbsoluteFill>
  );
};
