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
import subtitlesData from "../content/kalah-sebelum-mulai/subtitles.json";

export const DURATION_IN_FRAMES = 2129; // 69.78s @ 30 FPS + 36f padding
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
// REUSABLE SOLID MODESTY-PANEL TABLE / BOOTH (Y = 1435, covers legs 1465..1660)
// ============================================================================
const ForegroundDesk: React.FC<{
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
// SCENE 1 (0 - 322f | 322f): PELUANG BARU TERTAHAN SEBELUM HARI PERTAMA
// ============================================================================
const Scene1PeluangBaruTertahan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const opportunities = [
    { x: 65, icon: "☕", title: "Jualan Kecil", sub: "Usaha pertamamu" },
    { x: 392, icon: "🎨", title: "Merintis Karya", sub: "Ide kreatif unik" },
    { x: 720, icon: "💼", title: "Karier Baru", sub: "Langkah berani" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Cozy Sunlit Home Entryway Looking Out to Open Door */}
        <rect x="0" y="0" width="1080" height="1595" fill="#fde68a" />
        <rect x="0" y="1320" width="1080" height="275" fill="#fcd34d" stroke="#78350f" strokeWidth="5" />
        <rect x="0" y="1595" width="1080" height="325" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Open Front Doorway Revealing Bright Morning Opportunities Outside */}
        <g transform="translate(650, 740)">
          <rect x="0" y="0" width="285" height="685" fill="#7dd3fc" stroke="#78350f" strokeWidth="14" />
          <circle cx="205" cy="145" r="55" fill="#fef08a" opacity="0.85" />
          <path d="M 0 580 Q 140 500 285 570 L 285 685 L 0 685 Z" fill="#4ade80" />
          {/* Wooden Door Leaf Swung Open */}
          <polygon points="0,0 -75,35 -75,650 0,685" fill="#92400e" stroke="#451a03" strokeWidth="6" />
        </g>

        {/* Ready-Packed Starter Box Waiting Unused on Left Floor */}
        <g transform="translate(95, 1410)">
          <rect x="0" y="25" width="160" height="160" rx="10" fill="#d97706" stroke="#1e293b" strokeWidth="5" />
          <rect x="18" y="-12" width="124" height="38" rx="8" fill="#dcfce7" stroke="#15803d" strokeWidth="3.5" />
          <text x="80" y="13" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#166534">
            SIAP BERJALAN ✓
          </text>
        </g>

        {/* Three Bright Opportunity Cards Above */}
        {opportunities.map((op, idx) => {
          const floatY = Math.sin((frame + idx * 20) * 0.09) * 6;
          return (
            <g key={`op-${idx}`} transform={`translate(${op.x}, ${445 + floatY}) scale(${cardPop})`}>
              <rect x="0" y="0" width="295" height="130" rx="20" fill="#fffbeb" stroke="#16a34a" strokeWidth="4.5" />
              <text x="147" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#15803d">
                {op.icon} {op.title}
              </text>
              <text x="147" y="94" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#475569">
                {op.sub}
              </text>
            </g>
          );
        })}

        <TopInfoCard
          title="🚪 PELUANG BARU TERTAHAN DI AMBANG PINTU"
          line1="Banyak niat baik untuk jualan kecil, berkarya, atau pindah karier,"
          line2="namun langkah kaki justru terhenti sebelum hari pertama dimulai."
          popScale={cardPop}
        />
      </svg>

      {/* Hesitant Protagonist Pausing Before Door Threshold (feet at 1595) */}
      <div style={{ position: "absolute", left: 315, top: 1155 }}>
        <DedaunCharacter role="perantau" action="idle" facing="right" scale={0.68} hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (322 - 653f | 331f): TAKUT DITERTAWAKAN & MALU DI DEPAN KENALAN LAMA
// ============================================================================
const Scene2KetakutanAkanKomentar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const shakeX = Math.sin(frame * 0.35) * 2.5;

  return (
    <AbsoluteFill style={{ backgroundColor: "#334155", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="whisperStreetWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1595" fill="url(#whisperStreetWall)" />
        <rect x="0" y="1480" width="1080" height="115" fill="#94a3b8" stroke="#0f172a" strokeWidth="5" />
        <rect x="0" y="1595" width="1080" height="325" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        {/* Three Harsh Judgment Speech Clouds From Old Acquaintances */}
        <g transform={`translate(${70 + shakeX}, 445) scale(${cardPop})`}>
          <rect x="0" y="0" width="435" height="110" rx="22" fill="#450a0a" stroke="#ef4444" strokeWidth="4.5" />
          <text x="217" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fecaca">
            😂 &quot;Emang bakal laku usaha gitu?&quot;
          </text>
          <text x="217" y="82" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#fca5a5">
            Takut Ditertawakan Oleh Sekitar
          </text>
        </g>

        <g transform={`translate(${575 - shakeX}, 445) scale(${cardPop})`}>
          <rect x="0" y="0" width="435" height="110" rx="22" fill="#1e1b4b" stroke="#818cf8" strokeWidth="4.5" />
          <text x="217" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fde047">
            🤨 &quot;Kayaknya kamu nggak mampu!&quot;
          </text>
          <text x="217" y="82" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#c7d2fe">
            Takut Dianggap Tidak Berkapasitas
          </text>
        </g>

        <g transform={`translate(285, 610) scale(${cardPop})`}>
          <rect x="0" y="0" width="510" height="105" rx="22" fill="#0f172a" stroke="#f59e0b" strokeWidth="4.5" />
          <text x="255" y="45" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fde047">
            👀 &quot;Malu kalau gagal di depan kenalan lama!&quot;
          </text>
          <text x="255" y="78" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#cbd5e1">
            Suara Bising di Kepala Sebelum Mencoba
          </text>
        </g>

        <TopInfoCard
          title="🗣️ TERLALU RAMAI SUARA KOMENTAR ORANG"
          line1="Takut ditertawakan, takut dianggap tidak mampu, serta malu"
          line2="jika gagal di hadapan teman maupun kenalan lama."
          bgColor="rgba(15, 23, 42, 0.96)"
          strokeColor="#ef4444"
          titleColor="#fde047"
          line1Color="#ffffff"
          line2Color="#fca5a5"
          popScale={cardPop}
        />
      </svg>

      {/* Shrinking Shocked Protagonist vs Whispering Acquaintances on Right (feet at 1595) */}
      <div style={{ position: "absolute", left: 135, top: 1155 }}>
        <DedaunCharacter role="perantau" action="shocked" facing="right" scale={0.68} hideProps />
      </div>
      <div style={{ position: "absolute", left: 590, top: 1155 }}>
        <DedaunCharacter role="tuan_rumah" action="laugh" facing="left" scale={0.65} />
      </div>
      <div style={{ position: "absolute", left: 775, top: 1160 }}>
        <DedaunCharacter role="istri_pekerja" action="idle" facing="left" scale={0.64} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (653 - 1005f | 352f): KALAH SEBELUM MENCOBA DEMI MENJAGA GENGSI
// Frozen behind START line while peer & proportional sedan move ahead forward!
// ============================================================================
const Scene3KalahSebelumMulai: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const peerX = interpolate(frame, [0, 352], [475, 865]);
  const carX = interpolate(frame, [0, 352], [-300, 1140]);
  const wheelRot = frame * 12;

  return (
    <AbsoluteFill style={{ backgroundColor: "#e0f2fe", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="gengsiTrackSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="65%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#gengsiTrackSky)" />
        <path d="M 0 1320 Q 320 1180 680 1280 T 1080 1220 L 1080 1480 L 0 1480 Z" fill="#86efac" />

        {/* Sidewalk & Compact Morning Asphalt Street */}
        <rect x="0" y="1475" width="1080" height="145" fill="#cbd5e1" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1620" width="1080" height="300" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1775" x2="1080" y2="1775" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" />

        {/* Vertical START Line Pole & Flag Across Sidewalk (X = 435) */}
        <g transform="translate(435, 1080)">
          <line x1="0" y1="0" x2="0" y2="495" stroke="#1e293b" strokeWidth="8" />
          <rect x="-110" y="-42" width="220" height="58" rx="12" fill="#dc2626" stroke="#fef08a" strokeWidth="4" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#ffffff">
            🏁 GARIS START
          </text>
        </g>

        {/* Gengsi Lock Badge Above Frozen Protagonist */}
        <g transform={`translate(75, 515) scale(${cardPop})`}>
          <rect x="0" y="0" width="380" height="115" rx="22" fill="#450a0a" stroke="#ef4444" strokeWidth="4.5" />
          <text x="190" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fecaca">
            🛑 TERTAHAN DI GARIS START
          </text>
          <text x="190" y="84" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#fde047">
            Kalah Sebelum Mencoba Demi Gengsi!
          </text>
        </g>

        <TopInfoCard
          title="🏁 KALAH SEBELUM BENAR-BENAR MENCOBA"
          line1="Peluang dibiarkan lewat begitu saja hanya demi menjaga gengsi"
          line2="agar tidak menjadi bahan perbincangan orang sebentar saja."
          strokeColor="#dc2626"
          titleColor="#b91c1c"
          line2Color="#dc2626"
          popScale={cardPop}
        />
      </svg>

      {/* Frozen Protagonist Behind Start Line vs Bold Peer Stepping Ahead */}
      <div style={{ position: "absolute", left: 155, top: 1145 }}>
        <DedaunCharacter role="perantau" action="idle" facing="right" scale={0.68} hideProps />
      </div>
      <div style={{ position: "absolute", left: peerX, top: 1145 }}>
        <DedaunCharacter role="sarjana" action="walk" facing="right" scale={0.66} />
      </div>

      {/* Proportional Emerald Sedan Driving Forward Left-to-Right on Street */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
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
// SCENE 4 (1005 - 1376f | 371f): KESADARAN — TAK SATU PUN IKUT TANGGUNG HIDUPMU
// Seated behind home table facing monthly bills while gossipers pay 0%!
// ============================================================================
const Scene4RealitaBiayaHidup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x="0" y="0" width="1080" height="1595" fill="#1e293b" />
        <rect x="0" y="1320" width="1080" height="275" fill="#334155" stroke="#0f172a" strokeWidth="5" />
        <rect x="0" y="1595" width="1080" height="325" fill="#0f172a" stroke="#334155" strokeWidth="6" />

        {/* Left Card: Real Monthly Bills Stack */}
        <g transform={`translate(75, 455) scale(${cardPop})`}>
          <rect x="0" y="0" width="445" height="215" rx="22" fill="#fffbeb" stroke="#ef4444" strokeWidth="4.5" />
          <text x="222" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#dc2626">
            🧾 TAGIHAN &amp; BIAYA HIDUP:
          </text>
          <text x="222" y="96" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#1e293b">
            • Listrik, Sewa &amp; Kebutuhan Harian
          </text>
          <text x="222" y="136" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#1e293b">
            • Masa Depan &amp; Dapur Keluarga
          </text>
          <text x="222" y="180" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#b45309">
            100% Ditanggung Sendiri!
          </text>
        </g>

        {/* Right Card: 0% Help From Critics */}
        <g transform={`translate(560, 455) scale(${cardPop})`}>
          <rect x="0" y="0" width="445" height="215" rx="22" fill="#0f172a" stroke="#38bdf8" strokeWidth="4.5" />
          <text x="222" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#38bdf8">
            🗣️ ORANG YANG SUKA KOMENTAR:
          </text>
          <text x="222" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="26" fontWeight="900" fill="#f87171">
            RP 0,- KONTRIBUSI!
          </text>
          <text x="222" y="152" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#cbd5e1">
            Tak Ada Satu Pun yang Ikut
          </text>
          <text x="222" y="182" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#fde047">
            Menanggung Biaya Hidupmu!
          </text>
        </g>

        {/* Chair Backrest Behind Protagonist */}
        <rect x="465" y="1285" width="150" height="165" rx="20" fill="#0f172a" stroke="#475569" strokeWidth="5" />

        <TopInfoCard
          title="💡 TAMPARAN REALITA DI DEPAN MEJA RUMAH"
          line1="Saat tagihan dan kebutuhan hidup datang menumpuk,"
          line2="mereka yang kamu takutkan komentarnya tak ikut menanggung hidupmu."
          bgColor="rgba(15, 23, 42, 0.96)"
          strokeColor="#facc15"
          titleColor="#fde047"
          line1Color="#ffffff"
          line2Color="#4ade80"
          popScale={cardPop}
        />
      </svg>

      {/* Awakened Protagonist Behind Home Desk (top: 1110 -> legs hidden!) */}
      <div style={{ position: "absolute", left: 410, top: 1110 }}>
        <DedaunCharacter role="perantau" action="shocked" facing="right" scale={0.72} hideProps />
      </div>

      {/* Foreground Table with Stacked Bills & Expense Calculator */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
        <ForegroundDesk x={160} width={760}>
          <rect x="115" y="-24" width="120" height="24" rx="4" fill="#ffffff" stroke="#ef4444" strokeWidth="3.5" />
          <text x="175" y="-7" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#dc2626">
            TAGIHAN
          </text>
          <rect x="520" y="-28" width="90" height="28" rx="4" fill="#e2e8f0" stroke="#1e293b" strokeWidth="3.5" />
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1376 - 1749f | 373f): TUTUP TELINGA & MELANGKAH LEBIH RINGAN
// ============================================================================
const Scene5TutupTelingaMulaiBerani: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const stepX = interpolate(frame, [0, 300], [185, 515], { extrapolateRight: "clamp" });
  const noiseOpacity = interpolate(frame, [0, 220], [0.85, 0.12], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#fde68a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="boldDawnSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="55%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1595" fill="url(#boldDawnSky)" />
        <circle cx="845" cy="525" r="98" fill="#fef08a" opacity="0.72" />
        <path d="M 0 1320 Q 320 1180 680 1280 T 1080 1220 L 1080 1595 L 0 1595 Z" fill="#86efac" />
        <rect x="0" y="1595" width="1080" height="325" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Fading Grey Whisper Clouds Left Behind */}
        <g transform="translate(65, 535)" opacity={noiseOpacity}>
          <rect x="0" y="0" width="350" height="105" rx="22" fill="#475569" stroke="#1e293b" strokeWidth="4" />
          <text x="175" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#cbd5e1">
            🔇 &quot;Biarlah apa kata orang...&quot;
          </text>
          <text x="175" y="80" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="700" fill="#94a3b8">
            Suara Bising Perlahan Memudar
          </text>
        </g>

        {/* Bright Forward Direction Sign on Right */}
        <g transform={`translate(565, 515) scale(${cardPop})`}>
          <rect x="0" y="0" width="440" height="120" rx="22" fill="#dcfce7" stroke="#16a34a" strokeWidth="4.5" />
          <text x="220" y="50" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#166534">
            👟 LANGKAH TERASA LEBIH RINGAN
          </text>
          <text x="220" y="90" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#15803d">
            Fokus Pada Masa Depan &amp; Dapur Sendiri!
          </text>
        </g>

        <TopInfoCard
          title="🌅 SAAT BERHENTI MENDENGAR SUARA BISING"
          line1="Komentar sinis hanya berlangsung beberapa detik di mulut mereka,"
          line2="namun masa depan bergantung pada keberanian kita sendiri."
          strokeColor="#ea580c"
          titleColor="#9a3412"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      {/* Bold Protagonist Walking Forward Steadily Into Sunrise (feet at 1595) */}
      <div style={{ position: "absolute", left: stepX, top: 1155 }}>
        <DedaunCharacter role="perantau" action="walk" facing="right" scale={0.68} hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1749 - 2129f | 380f): PENUTUP — BERANI MELANGKAH HARI INI
// Protagonist proudly runs his new small stall/work desk serving happy customers!
// ============================================================================
const Scene6PenutupBeraniMelangkah: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const sunGlow = 1 + Math.sin(frame * 0.1) * 0.04;
  const steamWave = (frame * 2) % 45;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="braveMorningSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1530" fill="url(#braveMorningSky)" />

        <g transform={`translate(540, 560) scale(${sunGlow})`}>
          <circle cx="0" cy="0" r="145" fill="#fde047" opacity="0.35" />
          <circle cx="0" cy="0" r="98" fill="#facc15" opacity="0.78" />
        </g>

        <path d="M 0 1320 Q 280 1160 580 1280 T 1080 1220 L 1080 1530 L 0 1530 Z" fill="#86efac" />
        <g transform="translate(0, 1370)">
          <rect x="0" y="0" width="1080" height="20" fill="#78350f" stroke="#1e293b" strokeWidth="4" />
          {[70, 210, 350, 490, 630, 770, 910, 1020].map((rx) => (
            <rect key={rx} x={rx} y="20" width="18" height="140" fill="#92400e" stroke="#1e293b" strokeWidth="3" />
          ))}
        </g>

        <rect x="0" y="1530" width="1080" height="390" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Closing Moral Reflection Card */}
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
            🔥 LEBIH BAIK MENCOBA DARIPADA KALAH SEBELUM MULAI
          </text>
          <text x="480" y="108" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#1e293b">
            Berhentilah mengorbankan mimpimu demi persetujuan orang lain,
          </text>
          <text x="480" y="152" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#15803d">
            mulailah melangkah hari ini dan belajarlah di sepanjang jalan! 🌱
          </text>
          <text x="480" y="198" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#b45309">
            Peluang apa yang ingin sekali kamu mulai tanpa takut omongan orang?
          </text>
        </g>
      </svg>

      {/* Hero Proudly Running His First Booth Behind Counter (top: 1110 -> legs covered!) */}
      <div style={{ position: "absolute", left: 255, top: 1110 }}>
        <DedaunCharacter role="perantau" action="laugh" facing="right" scale={0.72} hideProps />
      </div>

      {/* Happy Friendly Customers Supporting Him on Foreground Cream Yard */}
      <div style={{ position: "absolute", left: 660, top: 1150 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.65} hideProps />
      </div>
      <div style={{ position: "absolute", left: 825, top: 1155 }}>
        <DedaunCharacter role="sopir_angkot" action="proud" facing="left" scale={0.63} />
      </div>

      {/* FOREGROUND WOODEN STARTER STALL BOOTH (OCCLUDES PROTAGONIST'S LEGS) */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
        <ForegroundDesk x={140} width={490}>
          <rect x="75" y="76" width="340" height="90" rx="12" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3.5" />
          <text x="245" y="114" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#92400e">
            USAHA &amp; KARYA PERTAMAKU
          </text>
          <text x="245" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#15803d">
            ✨ BERANI MULAI HARI INI!
          </text>
          <rect x="215" y="-32" width="36" height="32" rx="4" fill="#fef08a" stroke="#1e293b" strokeWidth="3.5" />
          <path d={`M 233 ${-36 - steamWave} Q 224 ${-54 - steamWave} 240 ${-70 - steamWave}`} fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity={1 - steamWave / 45} />
          <rect x="320" y="-32" width="76" height="32" rx="6" fill="#22c55e" stroke="#1e293b" strokeWidth="3.5" />
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: "KALAH SEBELUM MULAI" (DEDAUN STYLE)
// ============================================================================
export const KalahSebelumMulaiExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fefae0" }}>
      <Audio src={staticFile("audio/kalah_sebelum_mulai_narasi.mp3")} />

      <CoverBadge
        label="KEBERANIAN MELANGKAH"
        title="KALAH SEBELUM MULAI?"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark preset="negeri_dongeng" />

      <Series>
        <Series.Sequence durationInFrames={322}>
          <Scene1PeluangBaruTertahan />
        </Series.Sequence>
        <Series.Sequence durationInFrames={331}>
          <Scene2KetakutanAkanKomentar />
        </Series.Sequence>
        <Series.Sequence durationInFrames={352}>
          <Scene3KalahSebelumMulai />
        </Series.Sequence>
        <Series.Sequence durationInFrames={371}>
          <Scene4RealitaBiayaHidup />
        </Series.Sequence>
        <Series.Sequence durationInFrames={373}>
          <Scene5TutupTelingaMulaiBerani />
        </Series.Sequence>
        <Series.Sequence durationInFrames={380}>
          <Scene6PenutupBeraniMelangkah />
        </Series.Sequence>
      </Series>

      <DedaunSubtitle words={SUBTITLE_WORDS} top="85.5%" />
    </AbsoluteFill>
  );
};
