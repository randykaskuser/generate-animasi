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
import subtitlesData from "../content/harus-terlihat-baik/subtitles.json";

export const DURATION_IN_FRAMES = 2051; // 67.17s @ 30 FPS + 36f padding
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
// REUSABLE SOLID MODESTY-PANEL TABLE (tableY = 1435, occludes legs cleanly)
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
// SCENE 1 (0 - 267f | 267f): MALAM SEPI DI KAMAR KOS — LELAH & TABUNGAN MENIPIS
// ============================================================================
const Scene1MalamDiKamarKos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const roomNotesOpacity = interpolate(frame, [52, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const steamWave = (frame * 1.4) % 36;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="nightKosWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>

        {/* Quiet Night Boarding Room Wall & Floor */}
        <rect x="0" y="0" width="1080" height="1520" fill="url(#nightKosWall)" />
        <rect x="0" y="1520" width="1080" height="400" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        {/* Moonlit Window on Right Showing Late-Night City Skyline */}
        <g transform="translate(680, 740)">
          <rect x="0" y="0" width="320" height="390" rx="14" fill="#020617" stroke="#64748b" strokeWidth="10" />
          <circle cx="240" cy="85" r="34" fill="#fef08a" opacity="0.75" />
          <rect x="24" y="210" width="68" height="180" fill="#1e293b" />
          <rect x="108" y="165" width="76" height="225" fill="#334155" />
          <rect x="202" y="235" width="84" height="155" fill="#1e293b" />
          <line x1="160" y1="0" x2="160" y2="390" stroke="#64748b" strokeWidth="6" />
          <line x1="0" y1="195" x2="320" y2="195" stroke="#64748b" strokeWidth="6" />
        </g>

        {/* Simple Single Bed & Nightstand Outline on Far Left */}
        <g transform="translate(35, 1280)">
          <rect x="0" y="80" width="195" height="160" rx="10" fill="#475569" stroke="#0f172a" strokeWidth="5" />
          <rect x="12" y="45" width="65" height="40" rx="8" fill="#cbd5e1" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="85" y="75" width="110" height="65" rx="6" fill="#0284c7" stroke="#0f172a" strokeWidth="3.5" />
        </g>

        {/* Warm Hanging Desk Lamp */}
        <line x1="420" y1="365" x2="420" y2="855" stroke="#475569" strokeWidth="6" />
        <polygon points="370,895 470,895 445,855 395,855" fill="#f59e0b" stroke="#0f172a" strokeWidth="4" />
        <polygon points="370,895 470,895 620,1435 220,1435" fill="#fef08a" opacity="0.1" />

        {/* Stress & Thin Savings Notes Revealed After CoverBadge */}
        <g opacity={roomNotesOpacity}>
          <g transform="translate(65, 735)">
            <rect x="0" y="0" width="275" height="106" rx="18" fill="rgba(15, 23, 42, 0.94)" stroke="#ef4444" strokeWidth="3.5" />
            <text x="137" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fca5a5">
              📉 TABUNGAN MENIPIS
            </text>
            <text x="137" y="78" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#e2e8f0">
              Sewa Kos &amp; Tagihan Menunggu
            </text>
          </g>
          <g transform="translate(370, 735)">
            <rect x="0" y="0" width="275" height="106" rx="18" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3.5" />
            <text x="137" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#7dd3fc">
              🌙 23:40 WIB • LELAH
            </text>
            <text x="137" y="78" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#cbd5e1">
              Sepi &amp; Beban Kerja Menumpuk
            </text>
          </g>
        </g>

        <TopInfoCard
          title="🌙 DI BALIK KAMAR KOS YANG SEPI"
          line1="Pulang larut malam dengan tubuh lelah, tabungan terus menipis,"
          line2="dan kepala dipenuhi tekanan kerja yang tak kunjung reda."
          bgColor="rgba(15, 23, 42, 0.96)"
          strokeColor="#38bdf8"
          titleColor="#7dd3fc"
          line1Color="#ffffff"
          line2Color="#fca5a5"
          popScale={cardPop}
        />
      </svg>

      {/* Exhausted City Worker Behind Kos Study Desk (top: 1075 behind tableY: 1435) */}
      <div style={{ position: "absolute", left: 265, top: 1075 }}>
        <DedaunCharacter role="perantau" action="shocked" facing="right" scale={0.72} hideProps />
      </div>

      {/* FOREGROUND WOODEN KOS DESK (OCCLUDES PROTAGONIST LEGS CLEANLY) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={155} width={540} tableY={1435}>
          {/* Glowing Open Laptop + Coffee Mug + Expense Slip */}
          <rect x="285" y="-68" width="118" height="68" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="3.5" />
          <rect x="70" y="-28" width="32" height="28" rx="4" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
          <path
            d={`M 86 ${-32 - steamWave} Q 78 ${-46 - steamWave} 92 ${-58 - steamWave}`}
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="3"
            strokeLinecap="round"
            opacity={1 - steamWave / 36}
          />
          <rect x="145" y="-20" width="95" height="20" rx="3" fill="#fef08a" stroke="#ef4444" strokeWidth="3" />
          <text
            x="270"
            y="128"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="18"
            fontWeight="900"
            fill="#fef3c7"
          >
            REALITA BERAT DI PERANTAUAN
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (267 - 617f | 350f): PANGGILAN HANGAT DARI IBU & KELUARGA DI RUMAH
// ============================================================================
const Scene2PanggilanDariKeluarga: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const phoneRing = Math.sin(frame * 0.45) * 4;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* LEFT HALF: Dim Quiet Kos Corner */}
        <rect x="0" y="0" width="540" height="1520" fill="#1e293b" />
        {/* RIGHT HALF: Warm Sunlit Kampung Home Hearth Connected By Call */}
        <rect x="540" y="0" width="540" height="1520" fill="#fef3c7" />
        <line x1="540" y1="380" x2="540" y2="1520" stroke="#facc15" strokeWidth="6" strokeDasharray="16 10" />

        {/* Floor Matching Each Half */}
        <rect x="0" y="1520" width="540" height="400" fill="#334155" stroke="#0f172a" strokeWidth="5" />
        <rect x="540" y="1520" width="540" height="400" fill="#fed7aa" stroke="#78350f" strokeWidth="5" />

        {/* Glowing Phone Vibration Notification Over Left Side */}
        <g transform={`translate(${115 + phoneRing}, 520) scale(${cardPop})`}>
          <rect x="0" y="0" width="320" height="128" rx="22" fill="#0f172a" stroke="#22c55e" strokeWidth="4.5" />
          <text x="160" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#4ade80">
            📞 PANGGILAN MASUK: IBU
          </text>
          <text x="160" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#ffffff">
            Menanyakan Kabar &amp; Makanmu
          </text>
        </g>

        {/* Warm Motherly Question Bubble On Kampung Home Side */}
        <g transform={`translate(585, 520) scale(${cardPop})`}>
          <rect x="0" y="0" width="435" height="135" rx="22" fill="#fffbeb" stroke="#d97706" strokeWidth="4.5" />
          <text x="217" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#92400e">
            🏡 SUARA HANGAT DI RUMAH:
          </text>
          <text x="217" y="90" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#1e293b">
            {"\"Nak, kerja lancar? Uang makan cukup?\""}
          </text>
        </g>

        {/* Framed Family Wall Picture Inside Kampung Home */}
        <g transform="translate(705, 760)">
          <rect x="0" y="0" width="215" height="150" rx="12" fill="#ffedd5" stroke="#92400e" strokeWidth="6" />
          <text x="107" y="84" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#92400e">
            💛 KELUARGA
          </text>
        </g>

        <TopInfoCard
          title="📱 SAAT KELUARGA DI KAMPUNG MENANYAKAN KABAR"
          line1="Seketika ponsel berdering membawa suara ibu dan keluarga yang hangat,"
          line2="menanyakan kondisi kerja hingga apakah uang makanmu cukup bulan ini."
          strokeColor="#22c55e"
          titleColor="#15803d"
          line2Color="#b45309"
          popScale={cardPop}
        />
      </svg>

      {/* City Worker Pausing Before Answering Phone (feet at 1565 on slate floor) */}
      <div style={{ position: "absolute", left: 155, top: 1125 }}>
        <DedaunCharacter role="perantau" action="idle" facing="right" scale={0.68} hideProps />
      </div>

      {/* Mother Calling Warmly From Home Behind Tea Counter (top: 1075 behind tableY: 1435) */}
      <div style={{ position: "absolute", left: 695, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.72} hideProps />
      </div>

      {/* FOREGROUND KAMPUNG TEA COUNTER (OCCLUDES MOTHER'S LEGS) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={590} width={440} tableY={1435}>
          <rect x="85" y="-34" width="46" height="34" rx="8" fill="#fef08a" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="265" y="-26" width="64" height="26" rx="6" fill="#38bdf8" stroke="#1e293b" strokeWidth="3.5" />
          <text
            x="220"
            y="128"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="17"
            fontWeight="900"
            fill="#fef3c7"
          >
            DOA &amp; HARAPAN DARI RUMAH
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (617 - 927f | 310f): MEMAKAI TOPENG CERIA SAAT VIDEO CALL
// Menarik napas & memasang senyum lebar seolah semuanya baik-baik saja!
// ============================================================================
const Scene3MemakaiTopengCeria: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const maskSlide = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: { damping: 12 },
  });
  const maskX = interpolate(maskSlide, [0, 1], [-120, 425]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#334155", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="maskRoomGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1520" fill="url(#maskRoomGrad)" />
        <rect x="0" y="1520" width="1080" height="400" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        {/* Left Shadowed Reality Label Contrasting With Smiling Screen */}
        <g transform="translate(65, 515)">
          <rect x="0" y="0" width="320" height="125" rx="20" fill="#0f172a" stroke="#64748b" strokeWidth="4" />
          <text x="160" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#94a3b8">
            😔 ASLINYA DI DALAM HATI:
          </text>
          <text x="160" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#fca5a5">
            Penuh Tekanan &amp; Sangat Lelah
          </text>
        </g>

        {/* Symbolic Golden Smiling Mask Sliding Into Place Over Video Frame */}
        <g transform={`translate(${maskX}, 495)`}>
          <rect x="0" y="0" width="565" height="165" rx="24" fill="#fffbeb" stroke="#f59e0b" strokeWidth="5" />
          <text x="282" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#b45309">
            🎭 TOPENG CERIA AKTIF!
          </text>
          <text x="282" y="100" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="800" fill="#15803d">
            {"\"Aman kok Bu, di sini semuanya lancar!\""}
          </text>
          <text x="282" y="136" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#64748b">
            Menarik Napas Dalam Lalu Memasang Senyum Lebar
          </text>
        </g>

        <TopInfoCard
          title="🎭 MEMASANG TOPENG CERIA AGAR TERLIHAT BAIK-BAIK SAJA"
          line1="Budaya lama langsung bekerja: menarik napas lalu memasang senyum lebar,"
          line2="menjawab seolah semua lancar dan baik-baik saja di depan keluarga."
          strokeColor="#f59e0b"
          titleColor="#b45309"
          line2Color="#ea580c"
          popScale={cardPop}
        />
      </svg>

      {/* City Worker Putting On Cheerful Laugh Behind Desk (top: 1075 behind tableY: 1435) */}
      <div style={{ position: "absolute", left: 410, top: 1075 }}>
        <DedaunCharacter role="perantau" action="laugh" facing="right" scale={0.72} hideProps />
      </div>

      {/* FOREGROUND VIDEO-CALL DESK (OCCLUDES PROTAGONIST LEGS) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={210} width={660} tableY={1435}>
          {/* Bright Ring-Light & Laptop Video Call Frame */}
          <rect x="445" y="-92" width="145" height="92" rx="8" fill="#0f172a" stroke="#22c55e" strokeWidth="4" />
          <text x="517" y="-38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            VIDEO CALL 😊
          </text>
          <circle cx="145" cy="-42" r="28" fill="none" stroke="#fef08a" strokeWidth="7" />
          <line x1="145" y1="-14" x2="145" y2="0" stroke="#1e293b" strokeWidth="6" />
          <text
            x="330"
            y="128"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="18"
            fontWeight="900"
            fill="#fef3c7"
          >
            SENYUM LEBAR DI DEPAN KAMERA
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (927 - 1255f | 328f): MEJA KELUARGA BESAR — MENYEMBUNYIKAN MASALAH
// Takut dianggap lemah di perantauan atau tak tega membuat orang tua khawatir
// ============================================================================
const Scene4MejaKeluargaBesar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Cozy Cream Extended Family Dining Room */}
        <rect x="0" y="0" width="1080" height="1520" fill="#fef3c7" />
        <rect x="0" y="1310" width="1080" height="210" fill="#fde68a" stroke="#92400e" strokeWidth="5" />
        <rect x="0" y="1520" width="1080" height="400" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Hanging Warm Ceiling Lamp & Framed Family Wall Art */}
        <line x1="540" y1="365" x2="540" y2="755" stroke="#78350f" strokeWidth="6" />
        <polygon points="480,805 600,805 570,755 510,755" fill="#d97706" stroke="#1e293b" strokeWidth="4.5" />

        <g transform="translate(380, 680)">
          <rect x="0" y="0" width="320" height="110" rx="14" fill="#fffbeb" stroke="#78350f" strokeWidth="5" />
          <text x="160" y="64" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#92400e">
            🏡 KUMPUL KELUARGA BESAR
          </text>
        </g>

        {/* Two Silent Hidden Fear Bubbles Above Table */}
        <g transform={`translate(65, 445) scale(${cardPop})`}>
          <rect x="0" y="0" width="445" height="120" rx="20" fill="#450a0a" stroke="#ef4444" strokeWidth="4.5" />
          <text x="222" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18.5" fontWeight="900" fill="#fecaca">
            🤐 TAKUT DIANGGAP LEMAH
          </text>
          <text x="222" y="86" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#fca5a5">
            Malu Terlihat Gagal di Perantauan
          </text>
        </g>

        <g transform={`translate(570, 445) scale(${cardPop})`}>
          <rect x="0" y="0" width="445" height="120" rx="20" fill="#1e293b" stroke="#f59e0b" strokeWidth="4.5" />
          <text x="222" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18.5" fontWeight="900" fill="#fde047">
            💔 TAK TEGA BIKIN KHAWATIR
          </text>
          <text x="222" y="86" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#cbd5e1">
            Tak Ingin Orang Tua Ikut Terbebani
          </text>
        </g>

        <TopInfoCard
          title="🍽️ MEJA KELUARGA • MENYEMBUNYIKAN BEBAN DI BALIK TAWA"
          line1="Semua masalah disembunyikan rapat di balik tawa santai keluarga besar,"
          line2="karena takut dianggap lemah atau tak tega membuat orang tua khawatir."
          strokeColor="#dc2626"
          titleColor="#b91c1c"
          line2Color="#dc2626"
          popScale={cardPop}
        />
      </svg>

      {/* Father, Youth Worker & Mother Seated Happily Behind Dining Table (top: 1075 behind tableY: 1435) */}
      <div style={{ position: "absolute", left: 120, top: 1075 }}>
        <DedaunCharacter role="tuan_rumah" action="idle" facing="right" scale={0.7} />
      </div>
      <div style={{ position: "absolute", left: 410, top: 1075 }}>
        <DedaunCharacter role="perantau" action="laugh" facing="right" scale={0.72} hideProps />
      </div>
      <div style={{ position: "absolute", left: 700, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.7} hideProps />
      </div>

      {/* FOREGROUND FAMILY DINING TABLE WITH MODESTY PANEL (OCCLUDES LEGS) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={70} width={940} tableY={1435}>
          {/* Family Teapot & Festive Plates on Tabletop */}
          <rect x="195" y="-26" width="95" height="26" rx="10" fill="#ffffff" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="425" y="-42" width="76" height="42" rx="12" fill="#facc15" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="645" y="-26" width="95" height="26" rx="10" fill="#ffffff" stroke="#1e293b" strokeWidth="3.5" />
          <text
            x="470"
            y="128"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="19"
            fontWeight="900"
            fill="#fef3c7"
          >
            BERBAGI TAWA HANGAT WALAU HATI TERTEKAN
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1255 - 1657f | 402f): PULANG SENDIRIAN MENANGGUNG KESEPIAN
// Keluarga pulang tenang, sementara dirimu memendam luka seorang diri!
// ============================================================================
const Scene5PulangMenanggungKesepian: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const walkX = interpolate(frame, [0, 402], [190, 495], {
    extrapolateRight: "clamp",
  });
  const busX = interpolate(frame, [0, 402], [-340, 1140]);
  const wheelRot = frame * 12;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="lonelyNightStreet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="65%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#lonelyNightStreet)" />
        <circle cx="885" cy="540" r="42" fill="#fef08a" opacity="0.72" />

        {/* Quiet Evening Streetlamp */}
        <g transform="translate(260, 820)">
          <rect x="-8" y="80" width="16" height="580" fill="#475569" stroke="#0f172a" strokeWidth="4" />
          <ellipse cx="45" cy="82" rx="22" ry="12" fill="#fef08a" stroke="#f59e0b" strokeWidth="3" />
          <polygon points="45,94 -85,660 175,660" fill="#fef08a" opacity="0.1" />
        </g>

        {/* Sidewalk & Night Asphalt Street */}
        <rect x="0" y="1480" width="1080" height="80" fill="#64748b" stroke="#0f172a" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1740" x2="1080" y2="1740" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" opacity="0.65" />

        {/* Two Reflective Contrast Cards */}
        <g transform={`translate(65, 445) scale(${cardPop})`}>
          <rect x="0" y="0" width="445" height="120" rx="20" fill="#14532d" stroke="#4ade80" strokeWidth="4" />
          <text x="222" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18.5" fontWeight="900" fill="#4ade80">
            💛 KELUARGA PULANG TENANG
          </text>
          <text x="222" y="86" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#dcfce7">
            Menjaga Perasaan Orang Lain Itu Mulia
          </text>
        </g>

        <g transform={`translate(570, 445) scale(${cardPop})`}>
          <rect x="0" y="0" width="445" height="120" rx="20" fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
          <text x="222" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18.5" fontWeight="900" fill="#38bdf8">
            🌧️ HATI MAKIN KESEPIAN
          </text>
          <text x="222" y="86" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#cbd5e1">
            Memendam Luka Sendiri Terlalu Lama
          </text>
        </g>

        <TopInfoCard
          title="🚶 MENANGGUNG BEBAN BERAT SEORANG DIRI"
          line1="Keluarga pulang tenang, namun dirimu kembali menanggung beban sendirian."
          line2="Memendam luka terlalu lama justru membuat hati kian terasa kesepian."
          bgColor="rgba(15, 23, 42, 0.96)"
          strokeColor="#38bdf8"
          titleColor="#7dd3fc"
          line1Color="#ffffff"
          line2Color="#fca5a5"
          popScale={cardPop}
        />
      </svg>

      {/* Lonely City Worker Walking Slowly Along Quiet Sidewalk (feet at 1545) */}
      <div style={{ position: "absolute", left: walkX, top: 1105 }}>
        <DedaunCharacter role="perantau" action="walk" facing="right" scale={0.66} hideProps />
      </div>

      {/* Forward-Moving Night City Shuttle Mini-Bus (Wheels at Y=1672 Above Subtitles!) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform={`translate(${busX}, 1485)`}>
          <ellipse cx="165" cy="186" rx="155" ry="14" fill="rgba(2, 6, 23, 0.55)" />
          <path
            d="M 12 36 L 265 36 L 315 88 L 325 155 L 12 155 Z"
            fill="#0284c7"
            stroke="#0f172a"
            strokeWidth="5.5"
          />
          <rect x="35" y="54" width="65" height="48" rx="6" fill="#fde68a" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="115" y="54" width="65" height="48" rx="6" fill="#fde68a" stroke="#0f172a" strokeWidth="3.5" />
          <polygon points="195,54 252,54 292,102 195,102" fill="#bae6fd" stroke="#0f172a" strokeWidth="3.5" />
          {/* Headlight & Forward Beam Pointing RIGHT */}
          <rect x="306" y="114" width="19" height="20" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
          <polygon points="325,124 435,96 435,152" fill="#fef08a" opacity="0.26" />
          <g transform={`translate(82, 155) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="32" fill="#0f172a" stroke="#cbd5e1" strokeWidth="5" />
            <circle cx="0" cy="0" r="14" fill="#64748b" />
          </g>
          <g transform={`translate(258, 155) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="32" fill="#0f172a" stroke="#cbd5e1" strokeWidth="5" />
            <circle cx="0" cy="0" r="14" fill="#64748b" />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1657 - 2051f | 394f): PENUTUP — KELUARGA ADALAH TEMPAT PULANG
// Berbagi cerita jujur tanpa topeng bukan tanda kelemahan!
// ============================================================================
const Scene6PenutupKeluargaTempatPulang: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const sunGlow = 1 + Math.sin(frame * 0.1) * 0.04;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="warmHomeReunionSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fef9c3" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1520" fill="url(#warmHomeReunionSky)" />

        <g transform={`translate(540, 620) scale(${sunGlow})`}>
          <circle cx="0" cy="0" r="155" fill="#fde047" opacity="0.32" />
          <circle cx="0" cy="0" r="102" fill="#facc15" opacity="0.72" />
        </g>

        <path d="M 0 1330 Q 280 1180 560 1280 T 1080 1220 L 1080 1520 L 0 1520 Z" fill="#86efac" />
        {/* Wooden Veranda Fence */}
        <g transform="translate(0, 1370)">
          <rect x="0" y="0" width="1080" height="20" fill="#78350f" stroke="#1e293b" strokeWidth="4" />
          {[75, 215, 355, 495, 635, 775, 915, 1020].map((px) => (
            <rect key={`vf-${px}`} x={px} y="20" width="18" height="130" fill="#92400e" stroke="#1e293b" strokeWidth="3" />
          ))}
        </g>

        {/* Cream Veranda Floor (Y: 1520..1920) */}
        <rect x="0" y="1520" width="1080" height="400" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Honest No-Mask Reunion Emblem Above Family */}
        <g transform={`translate(240, 1025) scale(${cardPop})`}>
          <rect x="0" y="0" width="600" height="68" rx="18" fill="#14532d" stroke="#fde047" strokeWidth="4" />
          <text x="300" y="43" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fef08a">
            🎭 ➡️ 💛 LEPAS TOPENG &amp; BERBAGI JUJUR
          </text>
        </g>

        <TopInfoCard
          title="🏡 KELUARGA ADALAH TEMPAT PULANG, BUKAN PANGGUNG"
          line1="Tidak apa-apa sesekali berkata bahwa hari ini sedang terasa berat."
          line2="Berbagi jujur bukan kelemahan — keluarga hadir menjadi tempatmu pulang."
          line3="Sudahkah kamu bercerita jujur tanpa topeng pada keluargamu? 💛"
          strokeColor="#15803d"
          titleColor="#166534"
          line2Color="#15803d"
          line3Color="#b45309"
          popScale={cardPop}
        />
      </svg>

      {/* Honest Heartfelt Family Conversation on Veranda Floor (feet at 1575) */}
      <div style={{ position: "absolute", left: 215, top: 1135 }}>
        <DedaunCharacter role="perantau" action="proud" facing="right" scale={0.66} hideProps />
      </div>
      <div style={{ position: "absolute", left: 495, top: 1135 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.66} hideProps />
      </div>
      <div style={{ position: "absolute", left: 735, top: 1135 }}>
        <DedaunCharacter role="tuan_rumah" action="proud" facing="left" scale={0.66} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: BUDAYA "HARUS TERLIHAT BAIK-BAIK SAJA" (DEDAUN STYLE)
// ============================================================================
export const HarusTerlihatBaikExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fefae0" }}>
      <Audio src={staticFile("audio/harus_terlihat_baik_narasi.mp3")} />

      <CoverBadge
        label="MELODRAMA KELUARGA"
        title="TERLIHAT BAIK-BAIK SAJA?"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark preset="negeri_dongeng" />

      <Series>
        <Series.Sequence durationInFrames={267}>
          <Scene1MalamDiKamarKos />
        </Series.Sequence>
        <Series.Sequence durationInFrames={350}>
          <Scene2PanggilanDariKeluarga />
        </Series.Sequence>
        <Series.Sequence durationInFrames={310}>
          <Scene3MemakaiTopengCeria />
        </Series.Sequence>
        <Series.Sequence durationInFrames={328}>
          <Scene4MejaKeluargaBesar />
        </Series.Sequence>
        <Series.Sequence durationInFrames={402}>
          <Scene5PulangMenanggungKesepian />
        </Series.Sequence>
        <Series.Sequence durationInFrames={394}>
          <Scene6PenutupKeluargaTempatPulang />
        </Series.Sequence>
      </Series>

      <DedaunSubtitle words={SUBTITLE_WORDS} top="88.5%" />
    </AbsoluteFill>
  );
};
