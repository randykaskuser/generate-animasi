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
import subtitlesData from "../content/fasilitas-cantik-brosur/subtitles.json";

export const DURATION_IN_FRAMES = 2133; // 69.90s @ 30 FPS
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
  strokeColor = "#0284c7",
  titleColor = "#0369a1",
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
// REUSABLE SOLID MODESTY-PANEL TABLE / PODIUM (tableY = 1435, covers legs)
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
// REUSABLE FORWARD-FACING TRANSIT BUS (Wheels Spinning & Facing Right)
// ============================================================================
const ForwardPublicBus: React.FC<{
  x: number;
  y?: number;
  wheelRot: number;
  bodyFill?: string;
  bannerText?: string;
}> = ({
  x,
  y = 1485,
  wheelRot,
  bodyFill = "#0284c7",
  bannerText = "HALTE & BUS KOTA ✨",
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
    <rect x="35" y="114" width="225" height="24" rx="5" fill="#0f172a" stroke="#facc15" strokeWidth="2.5" />
    <text x="147" y="131" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fef08a">
      {bannerText}
    </text>
    <rect x="316" y="114" width="19" height="20" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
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
// SCENE 1 (0 - 380f | 380f): BROSUR RENCANA MEGAH — TAMAN, HALTE & JPO
// ============================================================================
const Scene1BrosurRencanaMegahModern: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const revealTag = interpolate(frame, [52, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sparkle = 0.6 + Math.abs(Math.sin(frame * 0.2)) * 0.4;
  const busX = interpolate(frame, [0, 380], [-360, 1140]);
  const wheelRot = frame * 13;

  return (
    <AbsoluteFill style={{ backgroundColor: "#e0f2fe", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="glossyBrochureSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="55%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#glossyBrochureSky)" />

        {/* Gleaming Idealized Futuristic Pedestrian Bridge ("JPO FUTURISTIS") Clear Below CoverBadge */}
        <g transform="translate(80, 775)">
          <rect x="0" y="65" width="920" height="44" rx="12" fill="#0ea5e9" stroke="#0f172a" strokeWidth="5" />
          <path d="M 90 65 Q 460 -35 830 65" fill="none" stroke="#facc15" strokeWidth="9" />
          <line x1="75" y1="109" x2="75" y2="705" stroke="#334155" strokeWidth="22" />
          <line x1="845" y1="109" x2="845" y2="705" stroke="#334155" strokeWidth="22" />
          <rect x="275" y="68" width="370" height="38" rx="10" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="460" y="93" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fde047">
            🌉 JEMBATAN PENYEBERANGAN FUTURISTIS ✨
          </text>
        </g>

        {/* Brochure Sparkle Stars Around New Facilities */}
        <g opacity={sparkle} fill="#fef08a" stroke="#f59e0b" strokeWidth="2.5">
          <polygon points="180,730 190,750 210,760 190,770 180,790 170,770 150,760 170,750" />
          <polygon points="895,730 905,750 925,760 905,770 895,790 885,770 865,760 885,750" />
        </g>

        {/* Left Zone: Lush Idealized City Park ("TAMAN KOTA HIJAU") */}
        <g transform="translate(65, 1140)">
          <circle cx="95" cy="95" r="78" fill="#22c55e" stroke="#14532d" strokeWidth="5" />
          <rect x="83" y="165" width="24" height="175" fill="#78350f" stroke="#1e293b" strokeWidth="4" />
          <rect x="155" y="255" width="165" height="22" rx="6" fill="#d97706" stroke="#1e293b" strokeWidth="4" />
          <rect x="170" y="277" width="18" height="63" fill="#334155" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="288" y="277" width="18" height="63" fill="#334155" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="55" y="-58" width="250" height="44" rx="12" fill="#14532d" stroke="#4ade80" strokeWidth="3.5" />
          <text x="180" y="-30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#dcfce7">
            🌳 TAMAN KOTA TERTATA
          </text>
        </g>

        {/* Right Zone: Sparkling Glass Modern Transit Shelter ("HALTE MODERN BERKILAU") */}
        <g transform="translate(555, 1135)">
          <rect x="0" y="0" width="380" height="32" rx="10" fill="#0284c7" stroke="#0f172a" strokeWidth="5" />
          <rect x="28" y="32" width="324" height="235" fill="#bae6fd" fillOpacity="0.65" stroke="#0f172a" strokeWidth="4.5" />
          <line x1="190" y1="32" x2="190" y2="267" stroke="#334155" strokeWidth="6" />
          <rect x="18" y="267" width="344" height="78" fill="#cbd5e1" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="55" y="-58" width="275" height="44" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="3.5" />
          <text x="192" y="-30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#38bdf8">
            🚏 HALTE KOTA MODERN
          </text>
        </g>

        {/* Clean Crisp Sidewalk & Asphalt Street */}
        <rect x="0" y="1480" width="1080" height="80" fill="#cbd5e1" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1740" x2="1080" y2="1740" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" />

        {/* Brochure Ribbon Tag Revealed After CoverBadge */}
        <g opacity={revealTag} transform="translate(235, 925)">
          <rect x="0" y="0" width="610" height="76" rx="18" fill="#fef08a" stroke="#d97706" strokeWidth="5" />
          <text x="305" y="47" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#92400e">
            📖 ILUSTRASI BROSUR: MEGAH, MODERN &amp; PENUH WARNA ✨
          </text>
        </g>

        <TopInfoCard
          title="📖 BROSUR RENCANA • FASILITAS PUBLIK MEGAH & MEMIKAT"
          line1="Di kertas brosur rencana pembangunan, taman kota hijau, halte berkilau,"
          line2="hingga jembatan penyeberangan futuristis selalu tampil sempurna penuh warna."
          strokeColor="#0284c7"
          titleColor="#0369a1"
          line2Color="#0284c7"
          popScale={cardPop}
        />
      </svg>

      {/* Citizens Admiring Sparkling Brochure Scene On Clean Sidewalk (feet at 1545) */}
      <div style={{ position: "absolute", left: 265, top: 1105 }}>
        <DedaunCharacter role="perantau" action="proud" facing="right" scale={0.65} hideProps />
      </div>
      <div style={{ position: "absolute", left: 685, top: 1105 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.65} hideProps />
      </div>

      {/* Shiny Modern Transit Bus Gliding Forward Along Clean Road */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForwardPublicBus x={busX} y={1485} wheelRot={wheelRot} bodyFill="#0284c7" bannerText="ARMADA KOTA BARU ✨" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (380 - 709f | 329f): PESTA PERESMIAN — GUNTING PITA & JANJI MANIS
// ============================================================================
const Scene2PestaPeresmianJanjiManis: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const cutGap = interpolate(frame, [90, 140], [0, 95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const promisePop = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: { damping: 13 },
  });
  const flashOpacity = 0.25 + Math.abs(Math.sin(frame * 0.35)) * 0.45;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x="0" y="0" width="1080" height="1480" fill="#fde68a" />

        {/* Grand Opening Stage Backdrop With Physical Vertical Poles */}
        <polygon points="105,1125 540,780 540,1240" fill="#fef08a" opacity={flashOpacity * 0.45} />
        <line x1="195" y1="740" x2="195" y2="1480" stroke="#78350f" strokeWidth="14" />
        <line x1="885" y1="740" x2="885" y2="1480" stroke="#78350f" strokeWidth="14" />
        <g transform="translate(170, 625)">
          <rect x="0" y="0" width="740" height="122" rx="12" fill="#7f1d1d" stroke="#facc15" strokeWidth="5.5" />
          <text x="370" y="50" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#fef08a">
            🎉 GRAND OPENING &amp; PERESMIAN PROYEK KOTA
          </text>
          <text x="370" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="800" fill="#ffffff">
            Pita Merah Digunting Meriah Di Bawah Sorot Kamera! 📸
          </text>
        </g>

        {/* Natural Comic Speech Bubble From Official When Speaking Long-Term Promise */}
        <g transform={`translate(540, 915) scale(${promisePop})`}>
          <rect x="-315" y="-48" width="630" height="96" rx="28" fill="#ffffff" stroke="#15803d" strokeWidth="5" />
          <polygon points="-25,48 0,88 28,48" fill="#ffffff" stroke="#15803d" strokeWidth="4" />
          <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#15803d">
            💬 JANJI DI PODIUM:
          </text>
          <text x="0" y="24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#1e293b">
            {"\"Dijamin Nyaman Untuk Warga Jangka Panjang!\""}
          </text>
        </g>

        {/* Festive Confetti Streamers Floating Down After Ribbon Cut */}
        {cutGap > 10 &&
          [165, 295, 435, 595, 745, 885].map((cx, idx) => {
            const dropY = 760 + ((frame * 5 + idx * 80) % 620);
            const colors = ["#ef4444", "#facc15", "#38bdf8", "#4ade80"];
            return (
              <rect
                key={`conf-${idx}`}
                x={cx}
                y={dropY}
                width="16"
                height="24"
                rx="4"
                fill={colors[idx % colors.length]}
                transform={`rotate(${(frame * 6 + idx * 40) % 360}, ${cx}, ${dropY})`}
              />
            );
          })}

        {/* Press Camera On Tripod Recording On Far Left */}
        <g transform="translate(75, 1140)">
          <rect x="0" y="0" width="76" height="48" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="3.5" />
          <circle cx="84" cy="24" r="14" fill="#38bdf8" opacity={flashOpacity} />
          <line x1="38" y1="48" x2="10" y2="340" stroke="#475569" strokeWidth="7" />
          <line x1="38" y1="48" x2="66" y2="340" stroke="#475569" strokeWidth="7" />
        </g>

        {/* Sidewalk & Plaza Floor */}
        <rect x="0" y="1480" width="1080" height="80" fill="#cbd5e1" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#7f1d1d" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          title="✂️ PESTA PERESMIAN PENUH JANJI MANIS & KAMERA"
          line1="Saat peresmian berlangsung, pita merah dipotong meriah di depan media"
          line2="disertai janji bahwa fasilitas kota ini bakal awet nyaman jangka panjang."
          strokeColor="#dc2626"
          titleColor="#991b1b"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      {/* Applauding Residents On Sidewalk Flanking Ceremonial Podium */}
      <div style={{ position: "absolute", left: 145, top: 1105 }}>
        <DedaunCharacter role="perantau" action="proud" facing="right" scale={0.64} hideProps />
      </div>
      <div style={{ position: "absolute", left: 765, top: 1105 }}>
        <DedaunCharacter role="istri_pekerja" action="laugh" facing="left" scale={0.64} />
      </div>

      {/* Smiling Official Cutting Ribbon Behind Foreground Ceremonial Podium (top = 1075 behind tableY = 1435) */}
      <div style={{ position: "absolute", left: 410, top: 1075 }}>
        <DedaunCharacter role="pejabat" action="laugh" facing="left" scale={0.72} />
      </div>

      {/* FOREGROUND CEREMONIAL RIBBON & PODIUM */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={365} width={350} tableY={1435} bodyFill="#991b1b" panelFill="#7f1d1d" trimFill="#facc15">
          {/* Split Ceremonial Red Ribbon Draped On Front Of Podium */}
          <path
            d={`M -45 -24 Q ${75 - cutGap * 0.4} -6 ${165 - cutGap} 18`}
            fill="none"
            stroke="#ef4444"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d={`M 395 -24 Q ${275 + cutGap * 0.4} -6 ${185 + cutGap} 18`}
            fill="none"
            stroke="#ef4444"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <text x="175" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fef08a">
            ✂️ PITA PERESMIAN
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (709 - 1062f | 353f): BEBERAPA BULAN KEMUDIAN — KUSAM & KURANG TERAWAT
// ============================================================================
const Scene3BeberapaBulanKemudianKusamTakTerawat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const timeWorse = frame >= 120;
  const dripY = (frame * 7.5) % 155;

  return (
    <AbsoluteFill style={{ backgroundColor: "#cbd5e1", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="overcastFadeSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="65%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#overcastFadeSky)" />

        {/* Calendar Status Banner Showing Month Degradation */}
        <g transform="translate(155, 610)">
          <rect
            x="0"
            y="0"
            width="770"
            height="92"
            rx="18"
            fill={timeWorse ? "#451a03" : "#1e293b"}
            stroke={timeWorse ? "#f97316" : "#94a3b8"}
            strokeWidth="5"
          />
          <text x="385" y="55" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fef08a">
            {timeWorse ? "⌛ BEBERAPA BULAN KEMUDIAN: KUSAM & BERKARAT!" : "📅 BELUM GENAP SATU TAHUN BERLALU..."}
          </text>
        </g>

        {/* DEGRADED RUSTING PEDESTRIAN BRIDGE ABOVE */}
        <g transform="translate(80, 770)">
          <rect x="0" y="65" width="920" height="44" rx="12" fill="#78350f" stroke="#451a03" strokeWidth="5" />
          {/* Rust & Peeling Paint Patches */}
          <rect x="130" y="72" width="145" height="28" rx="6" fill="#9a3412" />
          <rect x="440" y="70" width="175" height="32" rx="6" fill="#7c2d12" />
          <rect x="745" y="74" width="105" height="26" rx="6" fill="#9a3412" />
          <path d="M 90 65 Q 460 -20 830 65" fill="none" stroke="#92400e" strokeWidth="8" strokeDasharray="32 10" />
          <line x1="75" y1="109" x2="75" y2="710" stroke="#78350f" strokeWidth="22" />
          <line x1="845" y1="109" x2="845" y2="710" stroke="#78350f" strokeWidth="22" />
          <rect x="265" y="68" width="390" height="38" rx="10" fill="#450a0a" stroke="#f97316" strokeWidth="3" />
          <text x="460" y="93" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="900" fill="#fdba74">
            ⚠️ CAT JEMBATAN KUSAM &amp; BERKARAT
          </text>
        </g>

        {/* Left Zone: Wilted Neglected City Park Bench & Peeling Paint */}
        <g transform="translate(60, 1140)">
          <circle cx="95" cy="95" r="78" fill="#713f12" stroke="#451a03" strokeWidth="5" />
          <rect x="83" y="165" width="24" height="175" fill="#451a03" stroke="#1e293b" strokeWidth="4" />
          {/* Tilted Peeling Park Bench */}
          <rect x="155" y="265" width="165" height="22" rx="6" fill="#78350f" stroke="#451a03" strokeWidth="4" transform="rotate(-4, 235, 275)" />
          <rect x="170" y="280" width="18" height="60" fill="#475569" />
          <rect x="288" y="274" width="18" height="66" fill="#475569" />
          <rect x="45" y="-58" width="265" height="44" rx="12" fill="#451a03" stroke="#f59e0b" strokeWidth="3.5" />
          <text x="177" y="-30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fed7aa">
            🥀 TAMAN KURANG TERAWAT
          </text>
        </g>

        {/* Right Zone: Leaking Dusty Cracked Halte Shelter */}
        <g transform="translate(555, 1135)">
          <rect x="0" y="0" width="380" height="32" rx="10" fill="#475569" stroke="#1e293b" strokeWidth="5" />
          <rect x="28" y="32" width="324" height="235" fill="#94a3b8" fillOpacity="0.65" stroke="#1e293b" strokeWidth="4.5" />
          {/* Cracked Glass Pattern */}
          <polyline points="85,55 125,135 95,215 135,255" fill="none" stroke="#1e293b" strokeWidth="4" />
          <polyline points="265,65 235,145 275,205" fill="none" stroke="#1e293b" strokeWidth="4" />
          {/* Roof Leak Water Drops */}
          {[140, 240].map((lx, idx) => (
            <ellipse
              key={`drip-${idx}`}
              cx={lx}
              cy={50 + ((dripY + idx * 65) % 210)}
              rx="6"
              ry="11"
              fill="#38bdf8"
            />
          ))}
          <rect x="18" y="267" width="344" height="78" fill="#64748b" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="45" y="-58" width="295" height="44" rx="12" fill="#7f1d1d" stroke="#ef4444" strokeWidth="3.5" />
          <text x="192" y="-30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fecaca">
            💧 ATAP BOCOR &amp; KACA RETAK
          </text>
        </g>

        {/* Cracked Dirty Sidewalk & Puddle */}
        <rect x="0" y="1480" width="1080" height="80" fill="#94a3b8" stroke="#1e293b" strokeWidth="5" />
        <ellipse cx="745" cy="1528" rx="115" ry="16" fill="#0284c7" opacity="0.55" />
        <rect x="0" y="1560" width="1080" height="360" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          title="📉 BEBERAPA BULAN KEMUDIAN • WAJAH LAPANGAN BERUBAH"
          line1="Belum lama digunakan, cat jembatan mulai kusam berkarat, atap halte bocor,"
          line2="dan sudut taman kota yang dulunya berkilau kini dibiarkan kurang terawat."
          strokeColor="#f97316"
          titleColor="#9a3412"
          line2Color="#b91c1c"
          popScale={cardPop}
        />
      </svg>

      {/* Disappointed Citizens Inspecting Cracked, Rusting, Leaking Facility (feet at 1545) */}
      <div style={{ position: "absolute", left: 265, top: 1105 }}>
        <DedaunCharacter role="pekerja_harian" action="shocked" facing="right" scale={0.64} />
      </div>
      <div style={{ position: "absolute", left: 665, top: 1105 }}>
        <DedaunCharacter role="ibu_warung" action="shocked" facing="left" scale={0.64} hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1062 - 1410f | 348f): LAMPU PENERANGAN MATI & FASILITAS RAPUH
// ============================================================================
const Scene4LampuMatiGelapGulitaRapuh: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const walkShiftX = interpolate(frame, [0, 348], [0, 145]);
  const sparkShow = frame % 45 < 8;

  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="darkBrokenNightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#020617" />
            <stop offset="70%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#darkBrokenNightSky)" />

        {/* Unlit Dead Street Lamp Posts Across Dark Sidewalk */}
        {[240, 560, 880].map((lx, idx) => (
          <g key={`dead-lamp-${idx}`} transform={`translate(${lx}, 840)`}>
            <rect x="-10" y="0" width="20" height="640" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
            <path d="M 0 0 L 65 -25" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
            <ellipse cx="68" cy="-22" rx="28" ry="16" fill="#0f172a" stroke="#475569" strokeWidth="4" />
            {sparkShow && idx === 1 && (
              <text x="68" y="-42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#ef4444">
                ⚡ ×
              </text>
            )}
          </g>
        ))}

        {/* Dark Broken Halte Canopy Silhouette */}
        <g transform="translate(555, 1135)">
          <rect x="0" y="0" width="380" height="32" rx="10" fill="#1e293b" stroke="#0f172a" strokeWidth="5" />
          <rect x="28" y="32" width="324" height="235" fill="#0f172a" fillOpacity="0.85" stroke="#334155" strokeWidth="4" />
          <rect x="45" y="-65" width="295" height="48" rx="12" fill="#450a0a" stroke="#ef4444" strokeWidth="4" />
          <text x="192" y="-33" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16.5" fontWeight="900" fill="#fecaca">
            💡 LAMPU PENERANGAN MATI!
          </text>
        </g>

        {/* Cracked Fragile Sidewalk With Caution Hazard Strip */}
        <rect x="0" y="1480" width="1080" height="80" fill="#1e293b" stroke="#020617" strokeWidth="5" />
        <polyline points="120,1485 155,1520 130,1555" fill="none" stroke="#020617" strokeWidth="5" />
        <polyline points="420,1485 460,1525 435,1555" fill="none" stroke="#020617" strokeWidth="5" />
        <polyline points="690,1485 725,1525 700,1555" fill="none" stroke="#020617" strokeWidth="5" />
        <rect x="245" y="1465" width="295" height="20" fill="#eab308" stroke="#0f172a" strokeWidth="3" />
        <rect x="0" y="1560" width="1080" height="360" fill="#090d16" stroke="#020617" strokeWidth="6" />

        {/* Subtle Top Notice Card Over Night Sky */}
        <g transform="translate(155, 625)">
          <rect x="0" y="0" width="770" height="104" rx="20" fill="rgba(15, 23, 42, 0.94)" stroke="#ef4444" strokeWidth="4.5" />
          <text x="385" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fca5a5">
            🌑 GELAP GULITA SAAT MALAM TIBA
          </text>
          <text x="385" y="82" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#fde047">
            Pekerja Malam Melangkah Hati-Hati Pakai Senter Ponsel!
          </text>
        </g>

        {/* Tiny Glowing Phone Flashlight Cones Ahead Of Commuters Walking Carefully */}
        <polygon
          points={`${265 + walkShiftX},1315 ${530 + walkShiftX},1495 ${435 + walkShiftX},1545`}
          fill="#fef08a"
          opacity="0.26"
        />

        <TopInfoCard
          title="🔦 LAMPU MATI & FASILITAS RAPUH MEMBAHAYAKAN"
          line1="Saat malam tiba, lampu jalan dan halte padam gelap tanpa diganti,"
          line2="memaksa pekerja malam melangkah was-was melewati lantai rapuh dan retak."
          bgColor="rgba(15, 23, 42, 0.96)"
          strokeColor="#ef4444"
          titleColor="#fca5a5"
          line1Color="#ffffff"
          line2Color="#fde047"
          popScale={cardPop}
        />
      </svg>

      {/* Careful Night-Shift Workers Stepping Cautiously Across Cracked Dark Sidewalk */}
      <div style={{ position: "absolute", left: 100 + walkShiftX, top: 1105 }}>
        <DedaunCharacter role="perantau" action="shocked" facing="right" scale={0.64} hideProps />
      </div>
      <div style={{ position: "absolute", left: 270 + walkShiftX, top: 1105 }}>
        <DedaunCharacter role="pekerja_harian" action="idle" facing="right" scale={0.65} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1410 - 1748f | 338f): FOKUS PROYEK AWAL, LUPA ANGGARAN PERAWATAN
// ============================================================================
const Scene5FokusProyekAwalLupaMerawat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const barGrow = interpolate(frame, [45, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Realistic Municipal Planning Office Room Interior */}
        <rect x="0" y="0" width="1080" height="1310" fill="#fef3c7" />
        <rect x="0" y="1310" width="1080" height="210" fill="#fcd34d" stroke="#78350f" strokeWidth="5" />
        <rect x="0" y="1520" width="1080" height="400" fill="#cbd5e1" stroke="#334155" strokeWidth="6" />

        {/* Left Wall Bookshelf Filled With Glossy Ribbon-Cutting Project Binders */}
        <g transform="translate(75, 585)">
          <rect x="0" y="0" width="265" height="465" fill="#78350f" stroke="#451a03" strokeWidth="5" />
          {[110, 235, 360].map((sy) => (
            <rect key={`sh-${sy}`} x="12" y={sy} width="241" height="16" fill="#451a03" />
          ))}
          {[28, 76, 124, 172].map((bx, i) => (
            <rect key={`bk-${i}`} x={bx} y="32" width="34" height="78" rx="3" fill={i % 2 === 0 ? "#16a34a" : "#facc15"} stroke="#0f172a" strokeWidth="3" />
          ))}
          <text x="132" y="175" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
            📁 PROYEK AWAL (95%)
          </text>
          <text x="132" y="295" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#fca5a5">
            🛠️ RAWAT RUTIN: ✗
          </text>
        </g>

        {/* Center Office Glass Window Showing Broken Dark Street Lamp Outside */}
        <g transform="translate(375, 585)">
          <rect x="0" y="0" width="335" height="395" fill="#0f172a" stroke="#78350f" strokeWidth="10" />
          <line x1="167" y1="0" x2="167" y2="395" stroke="#78350f" strokeWidth="7" />
          <line x1="0" y1="195" x2="335" y2="195" stroke="#78350f" strokeWidth="7" />
          {/* Broken Dark Streetlamp Silhouetted Outside Window */}
          <rect x="92" y="135" width="12" height="250" fill="#334155" />
          <circle cx="115" cy="130" r="14" fill="#1e293b" stroke="#ef4444" strokeWidth="3" />
          <text x="245" y="160" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#fca5a5">
            DI LUAR: GELAP!
          </text>
        </g>

        {/* Right Framed Cork Pinboard With Compact Budget Bars Hanging On Wall */}
        <g transform="translate(745, 585)">
          <rect x="0" y="0" width="265" height="335" rx="6" fill="#fffbeb" stroke="#78350f" strokeWidth="8" />
          <text x="132" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#92400e">
            ANGGARAN KOTA
          </text>
          <rect x="42" y={235 - barGrow * 165} width="64" height={barGrow * 165} rx="4" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
          <rect x="155" y={235 - barGrow * 18} width="64" height={barGrow * 18} rx="3" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3" />
          <text x="74" y="265" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#15803d">
            AWAL
          </text>
          <text x="187" y="265" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#dc2626">
            RAWAT
          </text>
        </g>

        <TopInfoCard
          title="💸 AKAR MASALAH • ANGGARAN FOKUS PROYEK AWAL"
          line1="Dana besar digelontorkan untuk pembangunan awal yang terlihat mentereng,"
          line2="tanpa alokasi anggaran serius untuk merawat fasilitas agar tetap tahan lama."
          strokeColor="#b45309"
          titleColor="#92400e"
          line2Color="#dc2626"
          popScale={cardPop}
        />
      </svg>

      {/* Budget Official & Worried Inspector Behind City Budget Desk (top = 1075 behind tableY = 1435) */}
      <div style={{ position: "absolute", left: 225, top: 1075 }}>
        <DedaunCharacter role="pejabat" action="laugh" facing="right" scale={0.72} />
      </div>
      <div style={{ position: "absolute", left: 610, top: 1075 }}>
        <DedaunCharacter role="sarjana" action="shocked" facing="left" scale={0.72} />
      </div>

      {/* FOREGROUND CITY BUDGET PLANNING DESK */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={125} width={830} tableY={1435} bodyFill="#78350f" panelFill="#451a03" trimFill="#d97706">
          {/* Glossy Brochure Stack vs Neglected Dusty Maintenance Folder */}
          <rect x="115" y="-36" width="160" height="36" rx="5" fill="#fef08a" stroke="#0f172a" strokeWidth="3.5" />
          <text x="195" y="-12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#92400e">
            DANA PROYEK BARU
          </text>
          <rect x="565" y="-16" width="150" height="16" rx="4" fill="#fee2e2" stroke="#dc2626" strokeWidth="3" />
          <text x="640" y="-24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#dc2626">
            DANA RAWAT: KOSONG!
          </text>
          <text x="415" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fde047">
            💼 MEJA PERENCANAAN ANGGARAN
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1748 - 2133f | 385f): PENUTUP — TERANG, KOKOH & TERAWAT SEPANJANG TAHUN
// ============================================================================
const Scene6PenutupTerangKokohTerawatSepanjangTahun: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const glowPulse = 0.85 + Math.sin(frame * 0.12) * 0.15;
  const busX = interpolate(frame, [0, 385], [-360, 1140]);
  const wheelRot = frame * 12;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="warmEveningParkSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="55%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#warmEveningParkSky)" />

        {/* Year-Round Care Badge */}
        <g transform="translate(155, 625)">
          <rect x="0" y="0" width="770" height="86" rx="18" fill="#14532d" stroke="#facc15" strokeWidth="5" />
          <text x="385" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#fef08a">
            🗓️ JANUARI → DESEMBER • TERAWAT SEPANJANG TAHUN!
          </text>
        </g>

        {/* Restored Clean Bridge Above With Glowing Street Lamps */}
        <g transform="translate(80, 770)">
          <rect x="0" y="65" width="920" height="44" rx="12" fill="#0284c7" stroke="#0f172a" strokeWidth="5" />
          <path d="M 90 65 Q 460 -30 830 65" fill="none" stroke="#facc15" strokeWidth="9" />
          <line x1="75" y1="109" x2="75" y2="710" stroke="#334155" strokeWidth="22" />
          <line x1="845" y1="109" x2="845" y2="710" stroke="#334155" strokeWidth="22" />
          <rect x="255" y="68" width="410" height="38" rx="10" fill="#14532d" stroke="#4ade80" strokeWidth="3" />
          <text x="460" y="93" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#dcfce7">
            🌉 STRUKTUR JEMBATAN KOKOH &amp; TERAWAT ✓
          </text>
        </g>

        {/* Warm Lit Park Lamps Glowing Steadily */}
        {[240, 520].map((lx, idx) => (
          <g key={`lit-lamp-${idx}`} transform={`translate(${lx}, 985)`}>
            <rect x="-8" y="0" width="16" height="495" fill="#1e293b" stroke="#0f172a" strokeWidth="3.5" />
            <circle cx="0" cy="-8" r="56" fill="#fef08a" opacity={0.32 * glowPulse} />
            <circle cx="0" cy="-8" r="24" fill="#fde047" stroke="#b45309" strokeWidth="4" />
          </g>
        ))}

        {/* Clean Green Park & Lit Modern Halte */}
        <g transform="translate(65, 1140)">
          <circle cx="95" cy="95" r="78" fill="#16a34a" stroke="#14532d" strokeWidth="5" />
          <rect x="83" y="165" width="24" height="175" fill="#78350f" stroke="#1e293b" strokeWidth="4" />
          <rect x="155" y="255" width="165" height="22" rx="6" fill="#d97706" stroke="#1e293b" strokeWidth="4" />
          <rect x="170" y="277" width="18" height="63" fill="#334155" />
          <rect x="288" y="277" width="18" height="63" fill="#334155" />
        </g>
        <g transform="translate(555, 1135)">
          <rect x="0" y="0" width="380" height="32" rx="10" fill="#16a34a" stroke="#0f172a" strokeWidth="5" />
          <rect x="28" y="32" width="324" height="235" fill="#fef9c3" fillOpacity="0.45" stroke="#0f172a" strokeWidth="4.5" />
          <circle cx="190" cy="52" r="14" fill="#fef08a" />
          <rect x="18" y="267" width="344" height="78" fill="#cbd5e1" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="45" y="-58" width="290" height="44" rx="12" fill="#14532d" stroke="#4ade80" strokeWidth="3.5" />
          <text x="190" y="-30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#dcfce7">
            💡 HALTE TERANG &amp; BERSIH ✓
          </text>
        </g>

        <rect x="0" y="1480" width="1080" height="80" fill="#cbd5e1" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1740" x2="1080" y2="1740" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" />

        <TopInfoCard
          title="✨ FASILITAS PUBLIK: BUKAN CANTIK DI BROSUR, TAPI TERAWAT"
          line1="Keberhasilan fasilitas umum tidak diukur dari indahnya foto saat gunting pita,"
          line2="tetapi dari lampu yang tetap menyala, struktur kokoh & perawatan sepanjang tahun."
          line3="Anggaran merawat sejak awal menjaga hak kenyamanan seluruh warga! 🌿"
          strokeColor="#16a34a"
          titleColor="#15803d"
          line2Color="#15803d"
          line3Color="#b45309"
          popScale={cardPop}
        />
      </svg>

      {/* Maintenance Crew & Happy Commuters Together Along Bright Safe Sidewalk (feet at 1545) */}
      <div style={{ position: "absolute", left: 105, top: 1105 }}>
        <DedaunCharacter role="pekerja_harian" action="proud" facing="right" scale={0.65} />
      </div>
      <div style={{ position: "absolute", left: 375, top: 1105 }}>
        <DedaunCharacter role="perantau" action="proud" facing="right" scale={0.65} hideProps />
      </div>
      <div style={{ position: "absolute", left: 655, top: 1105 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.65} hideProps />
      </div>

      {/* Smooth Clean Forward-Moving Public Bus On Bright Street */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForwardPublicBus x={busX} y={1485} wheelRot={wheelRot} bodyFill="#16a34a" bannerText="TERAWAT SEPANJANG TAHUN ✓" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: FASILITAS CANTIK DI BROSUR, RAPUH DI LAPANGAN (DEDAUN STYLE)
// ============================================================================
export const FasilitasCantikBrosurExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fefae0" }}>
      <Audio src={staticFile("audio/fasilitas_brosur_narasi.mp3")} />
      <BackgroundBgm preset="dedaun_hangat" durationInFrames={DURATION_IN_FRAMES} volume={0.12} />
      <VehicleSfxCue from={120} durationInFrames={84} kind="car_pass" volume={0.35} />
      <SceneSfxCue from={470} durationInFrames={30} sfx="stamp" volume={0.42} />
      <SceneSfxCue from={750} durationInFrames={180} sfx="rain" volume={0.20} />
      <VehicleSfxCue from={1860} durationInFrames={84} kind="car_pass" volume={0.35} />

      <Series>
        <Series.Sequence durationInFrames={380}>
          <Scene1BrosurRencanaMegahModern />
        </Series.Sequence>
        <Series.Sequence durationInFrames={329}>
          <Scene2PestaPeresmianJanjiManis />
        </Series.Sequence>
        <Series.Sequence durationInFrames={353}>
          <Scene3BeberapaBulanKemudianKusamTakTerawat />
        </Series.Sequence>
        <Series.Sequence durationInFrames={348}>
          <Scene4LampuMatiGelapGulitaRapuh />
        </Series.Sequence>
        <Series.Sequence durationInFrames={338}>
          <Scene5FokusProyekAwalLupaMerawat />
        </Series.Sequence>
        <Series.Sequence durationInFrames={385}>
          <Scene6PenutupTerangKokohTerawatSepanjangTahun />
        </Series.Sequence>
      </Series>

      <CoverBadge
        label="SENTILAN BIROKRASI"
        title="CANTIK DI BROSUR?"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark preset="negeri_dongeng" />

      <DedaunSubtitle words={SUBTITLE_WORDS} top="88.5%" />
    </AbsoluteFill>
  );
};
