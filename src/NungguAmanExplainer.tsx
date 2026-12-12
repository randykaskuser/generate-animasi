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
import subtitlesData from "../content/nunggu-aman/subtitles.json";

export const DURATION_IN_FRAMES = 2276; // 74.66s @ 30 FPS + 36f padding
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
  line2Color = "#b45309",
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
// REUSABLE MODESTY-PANEL DESK / COUNTER (Y = 1435, covers seated legs 1465..1660)
// ============================================================================
const ForegroundDesk: React.FC<{
  x: number;
  width: number;
  tableY?: number;
  children?: React.ReactNode;
}> = ({ x, width, tableY = 1435, children }) => (
  <g transform={`translate(${x}, ${tableY})`}>
    <rect
      x="28"
      y="30"
      width={width - 56}
      height="195"
      fill="#92400e"
      stroke="#1e293b"
      strokeWidth="5"
    />
    <rect
      x="56"
      y="54"
      width={width - 112}
      height="140"
      rx="8"
      fill="#78350f"
      stroke="#451a03"
      strokeWidth="4"
    />
    <rect
      x="20"
      y="30"
      width="28"
      height="230"
      fill="#451a03"
      stroke="#1e293b"
      strokeWidth="5"
    />
    <rect
      x={width - 48}
      y="30"
      width="28"
      height="230"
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
      fill="#b45309"
      stroke="#1e293b"
      strokeWidth="5"
    />
    {children}
  </g>
);

// ============================================================================
// SCENE 1 (0 - 345f | 345f): SEGUDANG IDE CEMERLANG DI KEPALA BELUM DIMULAI
// ============================================================================
const Scene1SegudangIdeBelumDimulai: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const ideaBubbles = [
    { x: 65, y: 475, w: 295, icon: "☕", label: "Usaha Kecil", sub: "Kedai Kopi / Jajanan", color: "#fef3c7", stroke: "#d97706" },
    { x: 392, y: 445, w: 295, icon: "🎨", label: "Karya Baru", sub: "Konten & Produk Kreatif", color: "#e0f2fe", stroke: "#0284c7" },
    { x: 720, y: 475, w: 295, icon: "🌱", label: "Perubahan Hidup", sub: "Kebiasaan & Arah Baru", color: "#dcfce7", stroke: "#16a34a" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Cozy Warm Evening Room Interior */}
        <rect x="0" y="0" width="1080" height="1580" fill="#fde68a" />
        <rect x="0" y="1320" width="1080" height="260" fill="#fcd34d" stroke="#78350f" strokeWidth="5" />
        <rect x="0" y="1580" width="1080" height="340" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Night Bedroom Window on Left */}
        <g transform="translate(80, 680)">
          <rect x="0" y="0" width="230" height="260" rx="14" fill="#1e293b" stroke="#78350f" strokeWidth="12" />
          {/* Crescent Moon & Stars */}
          <circle cx="165" cy="70" r="28" fill="#fde047" />
          <circle cx="177" cy="64" r="24" fill="#1e293b" />
          <circle cx="55" cy="55" r="4" fill="#ffffff" />
          <circle cx="95" cy="110" r="3" fill="#fde047" />
          <circle cx="65" cy="180" r="3.5" fill="#ffffff" />
          <line x1="115" y1="0" x2="115" y2="260" stroke="#78350f" strokeWidth="8" />
          <line x1="0" y1="130" x2="230" y2="130" stroke="#78350f" strokeWidth="8" />
        </g>

        {/* Tall Wooden Bookshelf on Right */}
        <g transform="translate(760, 665)">
          <rect x="0" y="0" width="235" height="370" rx="8" fill="#92400e" stroke="#451a03" strokeWidth="6" />
          {[95, 190, 285].map((sy, idx) => (
            <g key={`shelf-${idx}`}>
              <rect x="12" y={sy} width="211" height="14" fill="#78350f" stroke="#451a03" strokeWidth="3" />
              <rect x="28" y={sy - 58} width="26" height="58" rx="3" fill="#dc2626" stroke="#1e293b" strokeWidth="2.5" />
              <rect x="58" y={sy - 66} width="28" height="66" rx="3" fill="#0284c7" stroke="#1e293b" strokeWidth="2.5" />
              <rect x="92" y={sy - 52} width="24" height="52" rx="3" fill="#16a34a" stroke="#1e293b" strokeWidth="2.5" />
              <rect x="135" y={sy - 60} width="32" height="60" rx="3" fill="#f59e0b" stroke="#1e293b" strokeWidth="2.5" />
            </g>
          ))}
        </g>

        {/* Three Glowing Floating Ideas in His Head */}
        {ideaBubbles.map((b, idx) => {
          const floatY = Math.sin((frame + idx * 24) * 0.08) * 7;
          return (
            <g
              key={`idea-${idx}`}
              transform={`translate(${b.x}, ${b.y + floatY}) scale(${cardPop})`}
            >
              <rect
                x="0"
                y="0"
                width={b.w}
                height="130"
                rx="22"
                fill={b.color}
                stroke={b.stroke}
                strokeWidth="4.5"
                strokeDasharray="10 6"
              />
              <text x={b.w / 2} y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#0f172a">
                {b.icon} {b.label}
              </text>
              <text x={b.w / 2} y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#475569">
                {b.sub}
              </text>
            </g>
          );
        })}

        {/* Thinking Dots Trailing Up to Ideas */}
        <circle cx="515" cy="1135" r="10" fill="#ffffff" stroke="#d97706" strokeWidth="3.5" />
        <circle cx="525" cy="1075" r="14" fill="#ffffff" stroke="#d97706" strokeWidth="3.5" />

        {/* Pause / Locked Status Pill Between Ideas and Head */}
        <g transform={`translate(310, 910) scale(${cardPop})`}>
          <rect x="0" y="0" width="460" height="68" rx="18" fill="#450a0a" stroke="#ef4444" strokeWidth="4" />
          <text x="230" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fef08a">
            ⏸️ SEMUA MASIH BERHENTI DI KEPALA...
          </text>
        </g>

        {/* Wooden Study Chair Backrest Behind Protagonist */}
        <rect x="465" y="1285" width="150" height="165" rx="18" fill="#451a03" stroke="#1e293b" strokeWidth="5" />

        {/* Top Info Container Rendered in Foreground Layer */}
        <TopInfoCard
          title="💡 SEGUDANG IDE CEMERLANG DI KEPALA"
          line1="Banyak niat baik untuk membuka usaha, berkarya, atau berubah,"
          line2="namun hingga kini satu langkah nyata pun belum pernah diambil."
          popScale={cardPop}
        />
      </svg>

      {/* Protagonist Sitting BEHIND Study Desk (top: 1110 -> feet at 1550 covered by modesty panel!) */}
      <div style={{ position: "absolute", left: 410, top: 1110 }}>
        <DedaunCharacter role="perantau" action="idle" facing="right" scale={0.72} hideProps />
      </div>

      {/* FOREGROUND STUDY DESK WITH STACKED IDEA NOTEBOOKS & GLOWING LAMP */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
        <ForegroundDesk x={160} width={760}>
          {/* Stack of Neat Idea Notebooks on Left */}
          <rect x="90" y="-26" width="155" height="26" rx="4" fill="#0284c7" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="96" y="-52" width="145" height="26" rx="4" fill="#16a34a" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="102" y="-78" width="135" height="26" rx="4" fill="#facc15" stroke="#1e293b" strokeWidth="3.5" />
          <text x="170" y="-59" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#0f172a">
            BUKU IDE #1
          </text>
          {/* Open Notebook with Pencil */}
          <rect x="305" y="-12" width="150" height="12" rx="3" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
          {/* Warm Study Lamp on Right */}
          <rect x="575" y="-12" width="60" height="12" rx="4" fill="#334155" stroke="#1e293b" strokeWidth="3" />
          <line x1="605" y1="-12" x2="625" y2="-95" stroke="#334155" strokeWidth="7" />
          <polygon points="590,-95 660,-95 645,-128 605,-128" fill="#f59e0b" stroke="#1e293b" strokeWidth="4" />
          <circle cx="600" cy="-55" r="75" fill="#fef08a" opacity="0.22" />
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (345 - 736f | 391f): JEBAKAN "NUNGGU MODAL & ALAT SEMPURNA"
// ============================================================================
const Scene2NungguModalDanAlatSempurna: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const coinDropY = (frame * 5) % 120;
  const fillLevel = interpolate(frame, [0, 391], [150, 175]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Room Wall & Ground Floor */}
        <rect x="0" y="0" width="1080" height="1585" fill="#f1f5f9" />
        <rect x="0" y="1360" width="1080" height="225" fill="#cbd5e1" stroke="#475569" strokeWidth="4" />
        <rect x="0" y="1585" width="1080" height="335" fill="#94a3b8" stroke="#1e293b" strokeWidth="6" />

        {/* Left: Giant Glass Savings Jar ("Modal Harus Utuh 100%") */}
        <g transform={`translate(75, 480) scale(${cardPop})`}>
          <rect x="0" y="0" width="360" height="470" rx="26" fill="#ffffff" stroke="#0284c7" strokeWidth="5" />
          <text x="180" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#0369a1">
            🏦 TARGET MODAL SEMPURNA
          </text>
          {/* Glass Jar Drawing */}
          <rect x="95" y="95" width="170" height="260" rx="22" fill="#e0f2fe" stroke="#0f172a" strokeWidth="5" />
          <rect x="115" y="72" width="130" height="26" rx="6" fill="#92400e" stroke="#0f172a" strokeWidth="4" />
          {/* Slowly filling gold coin stack */}
          <rect
            x="100"
            y={355 - fillLevel}
            width="160"
            height={fillLevel}
            rx="16"
            fill="#facc15"
            stroke="#ca8a04"
            strokeWidth="3"
          />
          {/* Target line near very top */}
          <line x1="85" y1="125" x2="275" y2="125" stroke="#ef4444" strokeWidth="4" strokeDasharray="10 6" />
          <text x="180" y="117" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#dc2626">
            100% PENUH (BELUM CUKUP!)
          </text>
          {/* Dropping Coin */}
          <circle cx="180" cy={110 + coinDropY} r="13" fill="#eab308" stroke="#854d0e" strokeWidth="3" />
          <text x="180" y="410" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#b45309">
            &quot;Tunggu kumpul penuh dulu...&quot;
          </text>
        </g>

        {/* Right: Impossible Perfection Checklist Board */}
        <g transform={`translate(475, 480) scale(${cardPop})`}>
          <rect x="0" y="0" width="530" height="470" rx="26" fill="#1e293b" stroke="#f59e0b" strokeWidth="5" />
          <text x="265" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#fde047">
            📋 SYARAT MULAI VERSI SEMPURNA
          </text>
          {[
            { y: 105, txt: "Modal Utuh Tanpa Kurang", note: "Kurang terus..." },
            { y: 210, txt: "Peralatan Lengkap & Mahal", note: "Belum terbeli..." },
            { y: 315, txt: "Tempat Usaha Paling Ideal", note: "Masih dicari..." },
          ].map((item, idx) => (
            <g key={`chk-${idx}`} transform={`translate(32, ${item.y})`}>
              <rect x="0" y="0" width="466" height="82" rx="14" fill="#0f172a" stroke="#475569" strokeWidth="3" />
              {/* Empty Checkbox */}
              <rect x="18" y="21" width="38" height="38" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="3.5" />
              <text x="37" y="47" textAnchor="middle" fontSize="20" fontWeight="900" fill="#ef4444">
                ✕
              </text>
              <text x="72" y="38" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="800" fill="#ffffff">
                {item.txt}
              </text>
              <text x="72" y="64" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="700" fill="#f87171">
                Status: {item.note}
              </text>
            </g>
          ))}
        </g>

        {/* Bottom Right: Ignored Humble Starter Kit Box on Floor */}
        <g transform="translate(645, 1345)">
          <rect x="0" y="65" width="310" height="175" rx="12" fill="#b45309" stroke="#1e293b" strokeWidth="5" />
          <rect x="20" y="85" width="270" height="135" rx="8" fill="#92400e" stroke="#451a03" strokeWidth="4" />
          <rect x="-12" y="45" width="334" height="28" rx="6" fill="#d97706" stroke="#1e293b" strokeWidth="5" />
          <rect x="-15" y="-32" width="340" height="58" rx="12" fill="#dcfce7" stroke="#15803d" strokeWidth="3.5" />
          <text x="155" y="4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#166534">
            📦 MODAL &amp; ALAT SEADANYA (TERBIAR)
          </text>
        </g>

        {/* Top Info Container Rendered in Foreground Layer */}
        <TopInfoCard
          title='💰 JEBAKAN "NUNGGU MODAL TERKUMPUL SEMPURNA"'
          line1="Di buku catatan semua rencana tertulis rapi, namun selalu tertahan:"
          line2='"Nanti saja tunggu modal utuh & peralatannya lengkap dulu."'
          strokeColor="#0284c7"
          titleColor="#0369a1"
          line2Color="#dc2626"
          popScale={cardPop}
        />
      </svg>

      {/* Worried Protagonist Standing on Room Floor (feet at 1145 + 440 = 1585) */}
      <div style={{ position: "absolute", left: 210, top: 1145 }}>
        <DedaunCharacter role="perantau" action="shocked" facing="right" scale={0.68} hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (736 - 1093f | 357f): NUNGGU WAKTU PAS & TAKUT DINILAI GAGAL
// ============================================================================
const Scene3NungguWaktuPasDanTakutGagal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const clockHandAngle = frame * 10;
  const monthIdx = Math.min(3, Math.floor(frame / 85));
  const months = ["JANUARI", "MEI", "SEPTEMBER", "TAHUN DEPAN"];
  const shakeX = Math.sin(frame * 0.4) * 2.5;

  return (
    <AbsoluteFill style={{ backgroundColor: "#334155", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="anxiousDuskWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        {/* Anxious Moody Living Room Wall & Floor */}
        <rect x="0" y="0" width="1080" height="1585" fill="url(#anxiousDuskWall)" />
        <rect x="0" y="1585" width="1080" height="335" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        {/* Left Wall: Rapidly Flipping Calendar ("Minggu Berganti Bulan") */}
        <g transform="translate(105, 440)">
          <rect x="0" y="0" width="290" height="250" rx="18" fill="#ffffff" stroke="#0f172a" strokeWidth="6" />
          <rect x="0" y="0" width="290" height="62" rx="14" fill="#dc2626" stroke="#0f172a" strokeWidth="5" />
          <circle cx="70" cy="24" r="9" fill="#f8fafc" />
          <circle cx="220" cy="24" r="9" fill="#f8fafc" />
          <text x="145" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#ffffff">
            {months[monthIdx]}
          </text>
          <text x="145" y="165" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="72" fontWeight="900" fill="#0f172a">
            {12 + monthIdx * 9}
          </text>
          <text x="145" y="218" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#dc2626">
            WAKTU TERUS BERJALAN...
          </text>
        </g>

        {/* Right Wall: Fast Spinning Clock ("Nunggu Waktu Paling Pas") */}
        <g transform="translate(825, 565)">
          <circle cx="0" cy="0" r="122" fill="#f8fafc" stroke="#0f172a" strokeWidth="7" />
          <circle cx="0" cy="0" r="102" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="3" />
          <line
            x1="0"
            y1="0"
            x2={Math.sin((clockHandAngle * Math.PI) / 180) * 82}
            y2={-Math.cos((clockHandAngle * Math.PI) / 180) * 82}
            stroke="#dc2626"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <line
            x1="0"
            y1="0"
            x2={Math.sin(((clockHandAngle / 12) * Math.PI) / 180) * 56}
            y2={-Math.cos(((clockHandAngle / 12) * Math.PI) / 180) * 56}
            stroke="#0f172a"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="0" cy="0" r="10" fill="#0f172a" />
        </g>

        {/* Fear of Being Judged / Failing Speech Bubbles Surrounding Him */}
        <g transform={`translate(${75 + shakeX}, 785) scale(${cardPop})`}>
          <rect x="0" y="0" width="440" height="115" rx="22" fill="#450a0a" stroke="#ef4444" strokeWidth="4.5" />
          <text x="220" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fecaca">
            👁️ &quot;Kalau gagal, nanti apa kata orang?&quot;
          </text>
          <text x="220" y="84" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#fca5a5">
            Takut Dinilai Tidak Mampu Oleh Sekitar
          </text>
        </g>

        <g transform={`translate(${565 - shakeX}, 785) scale(${cardPop})`}>
          <rect x="0" y="0" width="440" height="115" rx="22" fill="#1e1b4b" stroke="#818cf8" strokeWidth="4.5" />
          <text x="220" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fde047">
            ⏳ &quot;Tunggu waktu paling pas dulu deh!&quot;
          </text>
          <text x="220" y="84" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#c7d2fe">
            Penundaan Halus Berkedok Kehati-hatian
          </text>
        </g>

        <g transform={`translate(285, 940) scale(${cardPop})`}>
          <rect x="0" y="0" width="510" height="105" rx="22" fill="#0f172a" stroke="#f59e0b" strokeWidth="4.5" />
          <text x="255" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fde047">
            💬 &quot;Jangan-jangan aku ditertawakan nanti...&quot;
          </text>
          <text x="255" y="80" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#cbd5e1">
            Langkah Terkunci Sebelum Benar-Benar Dicoba
          </text>
        </g>

        {/* Top Info Container Rendered in Foreground Layer */}
        <TopInfoCard
          title="😰 MENUNGGU WAKTU PAS & TAKUT DINILAI GAGAL"
          line1="Hari berganti minggu tanpa aksi, karena jauh di lubuk hati"
          line2="yang paling ditakuti adalah penilaian orang sekitar bila gagal."
          bgColor="rgba(15, 23, 42, 0.96)"
          strokeColor="#ef4444"
          titleColor="#fde047"
          line1Color="#ffffff"
          line2Color="#fca5a5"
          popScale={cardPop}
        />
      </svg>

      {/* Hesitating Protagonist Standing on Floor (feet at 1585) */}
      <div style={{ position: "absolute", left: 410, top: 1145 }}>
        <DedaunCharacter role="pekerja_harian" action="idle" facing="right" scale={0.68} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1093 - 1483f | 390f): ORANG LAIN SUDAH JALAN DULU DENGAN SEADANYA
// Window Occlusion: Protagonist INSIDE behind house window, watching peer's busy stall!
// ============================================================================
const Scene4OrangLainMulaiDuluSeadanya: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const steamWave = (frame * 2.2) % 45;
  const carX = interpolate(frame, [0, 390], [-320, 1140]);
  const wheelRot = frame * 12;

  return (
    <AbsoluteFill style={{ backgroundColor: "#e0f2fe", overflow: "hidden" }}>
      {/* LAYER 1: SKY, BACKDROP HILLS, AND HOUSE ROOM INTERIOR BEHIND WINDOW */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sunnyStreetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="65%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#sunnyStreetSky)" />
        <circle cx="910" cy="490" r="78" fill="#fde047" opacity="0.85" />
        {/* Green Hills in Background */}
        <path d="M 420 1320 Q 700 1180 1080 1280 L 1080 1480 L 420 1480 Z" fill="#86efac" />

        {/* Cozy Shaded Interior Wallpaper Behind Window Hole (X: 55..395, Y: 1030..1420) */}
        <rect x="45" y="1020" width="365" height="450" fill="#cbd5e1" />
        <rect x="45" y="1020" width="365" height="140" fill="#94a3b8" />
      </svg>

      {/* LAYER 2: PROTAGONIST STANDING INSIDE HIS HOUSE BEHIND THE WINDOW */}
      {/* feetY = 1140 + 440 = 1580, headTop = 1280, window sill at 1420 cleanly hides lower body! */}
      <div style={{ position: "absolute", left: 105, top: 1140 }}>
        <DedaunCharacter role="perantau" action="shocked" facing="right" scale={0.68} hideProps />
      </div>

      {/* LAYER 3: EXTERIOR FRONT HOUSE WALL WITH WINDOW CUTOUT, SIDEWALK, AND CART */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
        {/* House Terracotta Roof */}
        <polygon points="-25,1000 225,840 475,1000" fill="#c2410c" stroke="#1e293b" strokeWidth="6" />
        {/* Exterior House Wall with Window Hole Cutout (evenodd leaves 55..395, 1030..1420 transparent!) */}
        <path
          d="M 0 1000 L 450 1000 L 450 1585 L 0 1585 Z M 65 1045 L 385 1045 L 385 1410 L 65 1410 Z"
          fill="#fef3c7"
          fillRule="evenodd"
          stroke="#1e293b"
          strokeWidth="6"
        />
        {/* Wooden Window Frame & Subtle Glass Shine */}
        <rect x="65" y="1045" width="320" height="365" fill="rgba(186, 230, 253, 0.22)" stroke="#78350f" strokeWidth="10" />
        <line x1="225" y1="1045" x2="225" y2="1410" stroke="#78350f" strokeWidth="6" />
        <rect x="52" y="1405" width="346" height="22" rx="4" fill="#92400e" stroke="#1e293b" strokeWidth="4" />

        {/* Sidewalk & Compact Street */}
        <rect x="0" y="1475" width="1080" height="145" fill="#cbd5e1" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1620" width="1080" height="300" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1775" x2="1080" y2="1775" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" />

        {/* Friend's Simple Cart Umbrella Canopy (Behind Friend's Head so never overlaps text) */}
        <g transform="translate(680, 1035)">
          <rect x="-8" y="80" width="16" height="360" fill="#78350f" stroke="#1e293b" strokeWidth="3" />
          <polygon points="-165,80 165,80 110,15 -110,15" fill="#f59e0b" stroke="#1e293b" strokeWidth="5" />
          <polygon points="-85,80 85,80 55,15 -55,15" fill="#fef08a" stroke="#1e293b" strokeWidth="4" />
        </g>

        {/* Time Elapsed + Contrast Callout Floating Above the Stall */}
        <g transform={`translate(475, 445) scale(${cardPop})`}>
          <rect x="0" y="0" width="540" height="175" rx="22" fill="#dcfce7" stroke="#15803d" strokeWidth="5" />
          <text x="270" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#166534">
            🗓️ BULAN BERGANTI TAHUN...
          </text>
          <text x="270" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#0f172a">
            Teman yang Dulu Ragu-Ragu Kini Maju Duluan!
          </text>
          <text x="270" y="136" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#15803d">
            ✓ Mulai Pakai Meja &amp; Perlengkapan Seadanya
          </text>
        </g>

        {/* Top Info Container Rendered in Foreground Layer */}
        <TopInfoCard
          title="👀 ORANG LAIN SUDAH MELANGKAH DENGAN SEADANYA"
          line1="Tanpa terasa, orang lain yang dulu niatnya tak sebanyak dirinya"
          line2="kini sudah berjalan jauh hanya dengan perlengkapan seadanya."
          strokeColor="#16a34a"
          titleColor="#15803d"
          line2Color="#0369a1"
          popScale={cardPop}
        />
      </svg>

      {/* LAYER 4: FRIEND SELLING BEHIND CART + HAPPY CUSTOMER ON SIDEWALK */}
      {/* Friend behind cart counter (top: 1110 -> feet at 1550 behind cart panel, upper body above counter!) */}
      <div style={{ position: "absolute", left: 530, top: 1110 }}>
        <DedaunCharacter role="pedagang_martabak" action="laugh" facing="right" scale={0.68} />
      </div>
      {/* Happy Customer Standing on Sidewalk in Front (feet at 1145 + 440 = 1585) */}
      <div style={{ position: "absolute", left: 820, top: 1145 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.65} hideProps />
      </div>

      {/* LAYER 5: FOREGROUND WOODEN CART BODY (OCCLUDES FRIEND'S LEGS) & PASSING SEDAN ON ROAD */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
        {/* Humble Wooden Street Cart / Stall (Y = 1425..1585, wheels touching sidewalk 1585!) */}
        <g transform="translate(500, 1425)">
          <rect x="20" y="25" width="320" height="135" rx="8" fill="#92400e" stroke="#1e293b" strokeWidth="5" />
          {/* Hand-painted Cardboard Sign on Cart Front */}
          <rect x="48" y="45" width="264" height="72" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="3.5" />
          <text x="180" y="77" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#92400e">
            KOPI &amp; KUE SEADANYA
          </text>
          <text x="180" y="103" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#15803d">
            LARIS MANIS! ⭐
          </text>
          {/* Wooden Counter Top */}
          <rect x="0" y="0" width="360" height="28" rx="8" fill="#b45309" stroke="#1e293b" strokeWidth="5" />
          {/* Steaming Kettle & Cups on Cart */}
          <rect x="195" y="-44" width="44" height="44" rx="6" fill="#cbd5e1" stroke="#1e293b" strokeWidth="4" />
          <path d={`M 217 ${-48 - steamWave} Q 207 ${-65 - steamWave} 225 ${-82 - steamWave}`} fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity={1 - steamWave / 45} />
          <rect x="260" y="-26" width="24" height="26" rx="4" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
          {/* Cart Wheels touching sidewalk Y=1585 */}
          <circle cx="65" cy="160" r="24" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
          <circle cx="295" cy="160" r="24" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
        </g>

        {/* Proportional Emerald Sedan Driving Forward Left-to-Right Below Subtitle (Y: 1680..1855) */}
        <g transform={`translate(${carX}, 1675) scale(0.86)`}>
          <ellipse cx="245" cy="195" rx="235" ry="18" fill="rgba(15, 23, 42, 0.45)" />
          <path
            d="M 20 105 L 85 105 L 145 28 L 345 28 L 405 105 L 470 105 C 482 105 488 115 488 128 L 488 175 L 12 175 L 12 118 C 12 110 15 105 20 105 Z"
            fill="#0284c7"
            stroke="#0f172a"
            strokeWidth="6"
          />
          <path d="M 155 40 L 240 40 L 240 98 L 105 98 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
          <path d="M 255 40 L 335 40 L 385 98 L 255 98 Z" fill="#38bdf8" stroke="#0f172a" strokeWidth="4" />
          <rect x="466" y="118" width="22" height="24" rx="6" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
          <polygon points="488,130 610,95 610,168" fill="#fef08a" opacity="0.28" />
          <rect x="10" y="118" width="16" height="24" rx="4" fill="#f87171" stroke="#0f172a" strokeWidth="3" />
          <g transform={`translate(115, 175) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="42" fill="#0f172a" stroke="#cbd5e1" strokeWidth="6" />
            <circle cx="0" cy="0" r="22" fill="#64748b" />
          </g>
          <g transform={`translate(385, 175) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="42" fill="#0f172a" stroke="#cbd5e1" strokeWidth="6" />
            <circle cx="0" cy="0" r="22" fill="#64748b" />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1483 - 1870f | 387f): KATA "AMAN" SERING KALI TOPENG RASA TAKUT
// ============================================================================
const Scene5TersadarTopengRasaTakut: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const stepX = interpolate(frame, [0, 120], [340, 440], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#fde68a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="dawnAwakeningSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="55%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        {/* Warm Breaking Dawn Sky */}
        <rect x="0" y="0" width="1080" height="1480" fill="url(#dawnAwakeningSky)" />
        <circle cx="800" cy="540" r="105" fill="#fef08a" opacity="0.7" />
        <path d="M 0 1320 Q 320 1180 680 1280 T 1080 1220 L 1080 1480 L 0 1480 Z" fill="#86efac" />

        {/* Foreground Garden Path & Terrace Floor */}
        <rect x="0" y="1480" width="1080" height="110" fill="#4ade80" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1590" width="1080" height="330" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Rising Growth Path Visualization in Dawn Sky (Step 1 -> Learn -> Ready!) */}
        {[
          { x: 110, y: 890, num: "1", label: "BERANI MELANGKAH", sub: "Walau Sederhana", bg: "#fef9c3", stroke: "#ca8a04" },
          { x: 405, y: 760, num: "2", label: "BELAJAR DI JALAN", sub: "Asah Pengalaman", bg: "#e0f2fe", stroke: "#0284c7" },
          { x: 700, y: 630, num: "3", label: "KESIAPAN TUMBUH", sub: "Tangguh & Siap!", bg: "#dcfce7", stroke: "#16a34a" },
        ].map((st, idx) => (
          <g key={`step-up-${idx}`} transform={`translate(${st.x}, ${st.y}) scale(${cardPop})`}>
            <rect x="0" y="0" width="275" height="125" rx="20" fill={st.bg} stroke={st.stroke} strokeWidth="5" />
            <circle cx="38" cy="40" r="18" fill={st.stroke} />
            <text x="38" y="47" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#ffffff">
              {st.num}
            </text>
            <text x="155" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#0f172a">
              {st.label}
            </text>
            <text x="155" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#475569">
              {st.sub}
            </text>
          </g>
        ))}

        {/* Side Porch Bench with Discarded "NUNGGU AMAN" Mask on Left */}
        <g transform="translate(80, 1420)">
          <rect x="0" y="55" width="230" height="24" rx="6" fill="#92400e" stroke="#1e293b" strokeWidth="4.5" />
          <rect x="25" y="79" width="20" height="86" fill="#451a03" />
          <rect x="185" y="79" width="20" height="86" fill="#451a03" />
          {/* Cracked Mask Labelled "Nunggu Aman" Left Behind */}
          <g transform="translate(45, -18) rotate(-8)">
            <rect x="0" y="0" width="140" height="65" rx="16" fill="#e2e8f0" stroke="#ef4444" strokeWidth="4" />
            <line x1="55" y1="0" x2="72" y2="65" stroke="#dc2626" strokeWidth="3.5" />
            <text x="70" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#991b1b">
              TOPENG
            </text>
            <text x="70" y="50" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#475569">
              &quot;NUNGGU AMAN&quot;
            </text>
          </g>
        </g>

        {/* Top Info Container Rendered in Foreground Layer */}
        <TopInfoCard
          title='🌅 KATA "AMAN" SERING KALI TOPENG RASA TAKUT'
          line1="Waktu tidak pernah menunggu kita siap sepenuhnya;"
          line2="kesiapan sejati justru tumbuh setelah langkah pertama diambil."
          strokeColor="#ea580c"
          titleColor="#9a3412"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      {/* Awakened Protagonist Stepping Boldly Forward on Floor (feet at 1590) */}
      <div style={{ position: "absolute", left: stepX, top: 1150 }}>
        <DedaunCharacter role="perantau" action="proud" facing="right" scale={0.68} hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1870 - 2276f | 406f): PENUTUP — MULAI DARI YANG ADA DI TANGAN HARI INI
// ============================================================================
const Scene6MulaiDariYangAda: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const sunGlow = 1 + Math.sin(frame * 0.1) * 0.04;
  const steamWave = (frame * 2) % 45;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="hopefulMorningSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        {/* Bright Serene Morning Sky */}
        <rect x="0" y="0" width="1080" height="1480" fill="url(#hopefulMorningSky)" />

        {/* Radiant Morning Sun */}
        <g transform={`translate(540, 560) scale(${sunGlow})`}>
          <circle cx="0" cy="0" r="145" fill="#fde047" opacity="0.35" />
          <circle cx="0" cy="0" r="98" fill="#facc15" opacity="0.78" />
        </g>

        {/* Rolling Green Hills & Cozy Terrace Railing Behind Yard */}
        <path d="M 0 1320 Q 280 1160 580 1280 T 1080 1220 L 1080 1520 L 0 1520 Z" fill="#86efac" />
        <g transform="translate(0, 1370)">
          <rect x="0" y="0" width="1080" height="20" fill="#78350f" stroke="#1e293b" strokeWidth="4" />
          {[70, 210, 350, 490, 630, 770, 910, 1020].map((rx) => (
            <rect key={rx} x={rx} y="20" width="18" height="140" fill="#92400e" stroke="#1e293b" strokeWidth="3" />
          ))}
        </g>

        {/* Cream Home Yard Terrace Floor (Y: 1530..1920) */}
        <rect x="0" y="1530" width="1080" height="390" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Closing Quote Banner Floating Warmly Below Header */}
        <g transform={`translate(75, 425) scale(${cardPop})`}>
          <rect x="0" y="0" width="930" height="145" rx="22" fill="rgba(255, 255, 255, 0.92)" stroke="#16a34a" strokeWidth="4.5" />
          <text x="465" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#15803d">
            ✨ &quot;Satu langkah kecil yang nyata jauh lebih berharga&quot;
          </text>
          <text x="465" y="100" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#b45309">
            daripada rencana megah yang selamanya hanya diam di kepala. 🌱
          </text>
        </g>

        {/* Top Info Container Rendered in Foreground Layer */}
        <TopInfoCard
          title="🌱 MULAI DARI APA YANG ADA DI TANGAN HARI INI"
          line1="Jangan tunggu segalanya sempurna untuk memulai sesuatu yang baik."
          line2="Mulailah kecil hari ini, dan biarkan langkahmu bertumbuh di jalan."
          strokeColor="#15803d"
          titleColor="#166534"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      {/* LAYER 2: PROTAGONIST BEHIND HIS MODEST FIRST BOOTH COUNTER (top: 1110 -> legs covered!) */}
      <div style={{ position: "absolute", left: 255, top: 1110 }}>
        <DedaunCharacter role="perantau" action="laugh" facing="right" scale={0.72} hideProps />
      </div>

      {/* LAYER 3: SUPPORTIVE NEIGHBORS STANDING ON FRONT YARD BESIDE BOOTH (feet at 1590) */}
      <div style={{ position: "absolute", left: 660, top: 1150 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.65} hideProps />
      </div>
      <div style={{ position: "absolute", left: 825, top: 1155 }}>
        <DedaunCharacter role="sopir_angkot" action="proud" facing="left" scale={0.63} />
      </div>

      {/* LAYER 4: FOREGROUND MODEST WOODEN BOOTH COUNTER (OCCLUDES PROTAGONIST'S LEGS 100%) */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
        <ForegroundDesk x={140} width={490}>
          {/* Sign on Front of Starter Table */}
          <rect x="85" y="76" width="320" height="90" rx="12" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3.5" />
          <text x="245" y="114" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#92400e">
            KARYA &amp; USAHA HARI INI
          </text>
          <text x="245" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#15803d">
            ✨ RESMI DIMULAI!
          </text>
          {/* Open Notebook + Warm Tea Cup + Little Sprout Plant on Counter */}
          <rect x="85" y="-12" width="110" height="12" rx="3" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
          <rect x="235" y="-28" width="34" height="28" rx="4" fill="#fef08a" stroke="#1e293b" strokeWidth="3.5" />
          <path d={`M 252 ${-34 - steamWave} Q 244 ${-52 - steamWave} 260 ${-68 - steamWave}`} fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity={1 - steamWave / 45} />
          {/* Growing Green Sprout Pot */}
          <rect x="330" y="-34" width="38" height="34" rx="4" fill="#c2410c" stroke="#1e293b" strokeWidth="3.5" />
          <line x1="349" y1="-34" x2="349" y2="-58" stroke="#15803d" strokeWidth="4" />
          <ellipse cx="338" cy="-58" rx="12" ry="7" fill="#22c55e" stroke="#14532d" strokeWidth="2.5" transform="rotate(-25 338 -58)" />
          <ellipse cx="360" cy="-58" rx="12" ry="7" fill="#22c55e" stroke="#14532d" strokeWidth="2.5" transform="rotate(25 360 -58)" />
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: "NUNGGU AMAN" YANG SERING BIKIN TERLAMBAT MULAI (DEDAUN)
// ============================================================================
export const NungguAmanExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fefae0" }}>
      <Audio src={staticFile("audio/nunggu_aman_narasi.mp3")} />

      <CoverBadge
        label="REFLEKSI KEHIDUPAN"
        title="NUNGGU AMAN TERUS?"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark preset="negeri_dongeng" />

      <Series>
        <Series.Sequence durationInFrames={345}>
          <Scene1SegudangIdeBelumDimulai />
        </Series.Sequence>
        <Series.Sequence durationInFrames={391}>
          <Scene2NungguModalDanAlatSempurna />
        </Series.Sequence>
        <Series.Sequence durationInFrames={357}>
          <Scene3NungguWaktuPasDanTakutGagal />
        </Series.Sequence>
        <Series.Sequence durationInFrames={390}>
          <Scene4OrangLainMulaiDuluSeadanya />
        </Series.Sequence>
        <Series.Sequence durationInFrames={387}>
          <Scene5TersadarTopengRasaTakut />
        </Series.Sequence>
        <Series.Sequence durationInFrames={406}>
          <Scene6MulaiDariYangAda />
        </Series.Sequence>
      </Series>

      <DedaunSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
