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
import subtitlesData from "../content/aturan-tajam-ke-bawah/subtitles.json";

export const DURATION_IN_FRAMES = 2082; // 68.22s @ 30 FPS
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
  line2Color = "#b91c1c",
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
// SCENE 1 (0 - 367f | 367f): PEDAGANG KECIL & PEMOTOR HARIAN DITERTIBKAN
// ============================================================================
const Scene1PedagangDanPemotorDitertibkan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const revealClamp = interpolate(frame, [52, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const crackdownActive = frame >= 186;
  const stampScale = spring({
    frame: Math.max(0, frame - 186),
    fps,
    config: { damping: 11, stiffness: 180 },
  });
  const cartShake = crackdownActive && frame < 230 ? Math.sin(frame * 1.4) * 5 : 0;
  const cartShiftX = interpolate(frame, [186, 250], [0, -34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ticketDropY = interpolate(frame, [215, 255], [-60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#e0f2fe", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="morningStreetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="55%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#morningStreetSky)" />

        {/* Morning Sun */}
        <circle cx="885" cy="545" r="82" fill="#fde047" opacity="0.85" />
        <circle cx="885" cy="545" r="120" fill="#fef08a" opacity="0.3" />

        {/* Morning Shophouses Backdrop */}
        <g transform="translate(0, 790)">
          <rect x="35" y="135" width="290" height="555" fill="#fed7aa" stroke="#1e293b" strokeWidth="5" />
          <rect x="65" y="185" width="95" height="120" rx="6" fill="#e0f2fe" stroke="#334155" strokeWidth="4" />
          <rect x="195" y="185" width="95" height="120" rx="6" fill="#e0f2fe" stroke="#334155" strokeWidth="4" />
          <polygon points="20,135 180,55 340,135" fill="#dc2626" stroke="#1e293b" strokeWidth="5" />

          <rect x="360" y="85" width="330" height="605" fill="#e2e8f0" stroke="#1e293b" strokeWidth="5" />
          <rect x="400" y="145" width="110" height="130" rx="6" fill="#bae6fd" stroke="#334155" strokeWidth="4" />
          <rect x="545" y="145" width="110" height="130" rx="6" fill="#bae6fd" stroke="#334155" strokeWidth="4" />
          <rect x="360" y="85" width="330" height="36" fill="#334155" stroke="#1e293b" strokeWidth="4" />

          <rect x="725" y="165" width="320" height="525" fill="#fde68a" stroke="#1e293b" strokeWidth="5" />
          <polygon points="710,165 885,90 1060,165" fill="#0284c7" stroke="#1e293b" strokeWidth="5" />
          <rect x="765" y="220" width="95" height="110" rx="6" fill="#e0f2fe" stroke="#334155" strokeWidth="4" />
          <rect x="905" y="220" width="95" height="110" rx="6" fill="#e0f2fe" stroke="#334155" strokeWidth="4" />
        </g>

        {/* Sidewalk Curb & Asphalt Street */}
        <rect x="0" y="1480" width="1080" height="80" fill="#cbd5e1" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1548" width="1080" height="16" fill="#1e293b" />
        {[40, 220, 400, 580, 760, 940].map((cx) => (
          <rect key={cx} x={cx} y="1548" width="90" height="16" fill="#f8fafc" />
        ))}
        <rect x="0" y="1564" width="1080" height="356" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1735" x2="1080" y2="1735" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" />

        {/* Wooden Street Food Cart (Gerobak Pedagang Kecil) */}
        <g transform={`translate(${225 + cartShiftX + cartShake}, 1225)`}>
          <rect x="0" y="0" width="235" height="44" rx="8" fill="#ea580c" stroke="#1e293b" strokeWidth="4.5" />
          <text x="117" y="29" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef08a">
            WARUNG RAKYAT
          </text>
          <rect x="14" y="44" width="207" height="115" fill="#e0f2fe" stroke="#1e293b" strokeWidth="4.5" />
          {/* Fried snacks inside glass display */}
          <circle cx="60" cy="128" r="14" fill="#f59e0b" stroke="#78350f" strokeWidth="3" />
          <circle cx="98" cy="128" r="14" fill="#f59e0b" stroke="#78350f" strokeWidth="3" />
          <circle cx="136" cy="128" r="14" fill="#d97706" stroke="#78350f" strokeWidth="3" />
          <circle cx="174" cy="128" r="14" fill="#d97706" stroke="#78350f" strokeWidth="3" />
          {/* Wooden lower body */}
          <rect x="8" y="159" width="219" height="108" rx="6" fill="#92400e" stroke="#1e293b" strokeWidth="5" />
          {/* Wheels on curb */}
          <circle cx="52" cy="282" r="32" fill="#1e293b" stroke="#94a3b8" strokeWidth="5" />
          <circle cx="52" cy="282" r="12" fill="#cbd5e1" />
          <circle cx="182" cy="282" r="32" fill="#1e293b" stroke="#94a3b8" strokeWidth="5" />
          <circle cx="182" cy="282" r="12" fill="#cbd5e1" />

          {/* Red Confiscation Tape When Crackdown Hits */}
          {crackdownActive && (
            <g transform={`translate(-14, 92) scale(${stampScale})`}>
              <line x1="0" y1="-25" x2="262" y2="55" stroke="#dc2626" strokeWidth="18" />
              <line x1="0" y1="55" x2="262" y2="-25" stroke="#ef4444" strokeWidth="18" />
              <rect x="35" y="-6" width="192" height="44" rx="8" fill="#7f1d1d" stroke="#fef08a" strokeWidth="4" />
              <text x="131" y="23" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fef08a">
                DITERTIBKAN!
              </text>
            </g>
          )}
        </g>

        {/* Commuter Motorbike Parked On Curb Facing Right */}
        <g transform="translate(805, 1390)">
          <circle cx="38" cy="125" r="30" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4.5" />
          <circle cx="152" cy="125" r="30" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4.5" />
          <path d="M 38 110 L 66 56 L 128 56 L 152 110 Z" fill="#0284c7" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="52" y="40" width="60" height="18" rx="7" fill="#1e293b" stroke="#0f172a" strokeWidth="3.5" />
          <line x1="126" y1="58" x2="136" y2="24" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
          <circle cx="145" cy="48" r="9" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
        </g>

        {/* Revealable Mid-Sky Warning Banner Below CoverBadge Clearance (Y = 740) */}
        <g opacity={revealClamp} transform="translate(150, 745)">
          <rect x="0" y="0" width="780" height="106" rx="20" fill="#7f1d1d" stroke="#fecaca" strokeWidth="5" />
          <text x="390" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fef08a">
            ⚡ PENEGAKAN KILAT DI LAPANGAN
          </text>
          <text x="390" y="82" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#ffffff">
            Sedikit Saja Melenceng, Sanksi Langsung Dijatuhkan Seketika!
          </text>
        </g>

        {/* Top Info Card (Front-Most Z inside Background SVG) */}
        <TopInfoCard
          title="🚧 PINGGIR JALAN PAGI • ATURAN SUPER TEGAS"
          line1="Pedagang kecil dan pengendara motor harian langsung berhadapan"
          line2="dengan aturan super kaku: gerobak ditertibkan & sanksi seketika dijatuhkan."
          strokeColor="#dc2626"
          titleColor="#991b1b"
          line2Color="#dc2626"
          popScale={cardPop}
        />
      </svg>

      {/* Street Vendor Trying To Protect Cart */}
      <div style={{ position: "absolute", left: 45, top: 1105 }}>
        <DedaunCharacter
          role="pedagang_martabak"
          action={crackdownActive ? "shocked" : "proud"}
          facing="right"
          scale={0.65}
        />
      </div>

      {/* Strict Rule Officer Handing Instant Fine Slip */}
      <div style={{ position: "absolute", left: 495, top: 1105 }}>
        <DedaunCharacter
          role="sarjana"
          action={crackdownActive ? "proud" : "idle"}
          facing="left"
          scale={0.67}
        />
      </div>

      {/* Daily Motorcyclist Shocked By Instant Fine */}
      <div style={{ position: "absolute", left: 735, top: 1105 }}>
        <DedaunCharacter
          role="pengendara_motor"
          action={crackdownActive ? "shocked" : "idle"}
          facing="left"
          scale={0.65}
        />
      </div>

      {/* Instant Fine Stamp Slip Floating Above Officer Hand */}
      {crackdownActive && (
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
        >
          <g transform={`translate(585, ${1020 + ticketDropY}) scale(${stampScale})`}>
            <rect x="0" y="0" width="230" height="92" rx="14" fill="#fee2e2" stroke="#dc2626" strokeWidth="5" />
            <text x="115" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#991b1b">
              📄 SURAT TILANG
            </text>
            <text x="115" y="70" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#dc2626">
              SANKSI SEKETIKA!
            </text>
          </g>
        </svg>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (367 - 708f | 341f): TANPA NEGOSIASI DEMI MENYAMBUNG HIDUP
// ============================================================================
const Scene2SanksiSeketikaDemiMenyambungHidup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const stampSlam = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: { damping: 10, stiffness: 200 },
  });
  const familyFloat = Math.sin(frame * 0.08) * 6;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="postWallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#fed7aa" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1520" fill="url(#postWallGrad)" />
        <rect x="0" y="1310" width="1080" height="210" fill="#fcd34d" stroke="#78350f" strokeWidth="5" />
        <rect x="0" y="1520" width="1080" height="400" fill="#cbd5e1" stroke="#334155" strokeWidth="6" />

        {/* Enforcement Post Rule Board Mounted On Back Wall */}
        <g transform="translate(565, 670)">
          <rect x="0" y="0" width="445" height="235" rx="18" fill="#1e293b" stroke="#dc2626" strokeWidth="6" />
          <text x="222" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fecaca">
            ⚖️ PASAL ATURAN BAKU
          </text>
          <line x1="35" y1="74" x2="410" y2="74" stroke="#475569" strokeWidth="3" />
          <text x="222" y="118" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fde047">
            0% RUANG NEGOSIASI
          </text>
          <text x="222" y="162" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#ffffff">
            Pelanggaran Kecil = Denda Langsung
          </text>
          <text x="222" y="200" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#fca5a5">
            Tidak Bisa Ditawar Sedikit Pun!
          </text>
        </g>

        {/* Warm Family Need Thought Bubble On Left Side */}
        <g transform={`translate(75, ${690 + familyFloat})`}>
          <rect x="0" y="0" width="435" height="185" rx="26" fill="#fffbeb" stroke="#d97706" strokeWidth="5" />
          <circle cx="180" cy="212" r="14" fill="#fffbeb" stroke="#d97706" strokeWidth="4" />
          <circle cx="155" cy="242" r="9" fill="#fffbeb" stroke="#d97706" strokeWidth="3.5" />
          <text x="217" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#92400e">
            🍚 DEMI MENYAMBUNG HIDUP
          </text>
          <text x="217" y="98" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#334155">
            Berjualan pagi untuk nafkah makan
          </text>
          <text x="217" y="136" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#15803d">
            keluarga &amp; biaya sekolah anak hari itu...
          </text>
        </g>

        <TopInfoCard
          title="🚫 TAK ADA RUANG NEGOSIASI PANJANG DI TEMPAT"
          line1="Meski sekadar mencari nafkah demi menyambung hidup keluarga hari itu,"
          line2="pasal aturan ditegakkan tanpa celah seolah keadilan tak boleh ditawar."
          strokeColor="#b91c1c"
          titleColor="#991b1b"
          line2Color="#dc2626"
          popScale={cardPop}
        />
      </svg>

      {/* Pleading Small Vendor & Wife On Left Floor (feet at 1545) */}
      <div style={{ position: "absolute", left: 75, top: 1105 }}>
        <DedaunCharacter role="pedagang_martabak" action="shocked" facing="right" scale={0.65} />
      </div>
      <div style={{ position: "absolute", left: 260, top: 1105 }}>
        <DedaunCharacter role="istri_pekerja" action="idle" facing="right" scale={0.65} />
      </div>

      {/* Rigid Officer Behind Iron-Slate Sanction Desk (top = 1075 so waist behind tableY = 1435) */}
      <div style={{ position: "absolute", left: 685, top: 1075 }}>
        <DedaunCharacter role="sarjana" action="proud" facing="left" scale={0.72} />
      </div>

      {/* FOREGROUND SOLID SANCTION DESK OCCLUDING OFFICER LEGS */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={545} width={475} tableY={1435} bodyFill="#334155" panelFill="#1e293b" trimFill="#64748b">
          {/* Rule Book Stack & Stamped Paperwork */}
          <rect x="45" y="-36" width="125" height="36" rx="4" fill="#991b1b" stroke="#0f172a" strokeWidth="3.5" />
          <text x="107" y="-12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fef08a">
            BUKU PASAL
          </text>
          <rect x="200" y="-22" width="135" height="22" rx="4" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
          {/* Red Slam Seal When No Negotiation Triggers */}
          <g transform={`translate(268, -68) scale(${stampSlam})`}>
            <rect x="-78" y="-26" width="156" height="48" rx="8" fill="#dc2626" stroke="#fef08a" strokeWidth="4" />
            <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#ffffff">
              DENDA PENUH!
            </text>
          </g>
          <text x="237" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
            MEJA SANKSI • TANPA CELAH
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (708 - 1088f | 380f): MOBIL MEWAH TEROBOS JALUR KHUSUS & LOLOS
// ============================================================================
const Scene3MobilMewahTerobosJalurKhusus: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });

  // Forward-facing Luxury Black SUV entering left, slowing briefly at hesitant officer, then gliding through!
  const carX =
    frame < 130
      ? interpolate(frame, [0, 130], [-420, 220], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : frame < 200
        ? interpolate(frame, [130, 200], [220, 320], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
        : interpolate(frame, [200, 360], [320, 1180], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const wheelRot = frame < 130 ? frame * 16 : frame < 200 ? 130 * 16 + (frame - 130) * 5 : 130 * 16 + 350 + (frame - 200) * 18;
  const hesitatePulse = 0.8 + Math.sin(frame * 0.25) * 0.2;
  const lolosOpacity = interpolate(frame, [210, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="cityAvenueSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="60%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#cityAvenueSky)" />

        {/* City High-Rises Backdrop */}
        <rect x="45" y="720" width="210" height="760" fill="#64748b" stroke="#1e293b" strokeWidth="5" />
        <rect x="300" y="640" width="240" height="840" fill="#475569" stroke="#1e293b" strokeWidth="5" />
        <rect x="615" y="700" width="230" height="780" fill="#64748b" stroke="#1e293b" strokeWidth="5" />
        <rect x="880" y="760" width="165" height="720" fill="#475569" stroke="#1e293b" strokeWidth="5" />

        {/* Prominent "JALUR KHUSUS DILARANG MASUK" Overhead Sign */}
        <g transform="translate(590, 740)">
          <line x1="180" y1="165" x2="180" y2="740" stroke="#334155" strokeWidth="14" />
          <rect x="0" y="0" width="380" height="170" rx="18" fill="#7f1d1d" stroke="#ffffff" strokeWidth="5" />
          <circle cx="70" cy="85" r="38" fill="#dc2626" stroke="#ffffff" strokeWidth="5" />
          <rect x="42" y="77" width="56" height="16" rx="4" fill="#ffffff" />
          <text x="235" y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fef08a">
            JALUR KHUSUS
          </text>
          <text x="235" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#ffffff">
            MOBIL PRIBADI DILARANG!
          </text>
          <text x="235" y="140" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#fecaca">
            (Khusus Angkutan Umum)
          </text>
        </g>

        {/* Hesitation Bubble Above Officer */}
        <g transform="translate(215, 895)" opacity={hesitatePulse}>
          <rect x="0" y="0" width="315" height="120" rx="22" fill="#fef9c3" stroke="#d97706" strokeWidth="5" />
          <text x="157" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#92400e">
            🤔 PENINDAKAN RAGU...
          </text>
          <text x="157" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#b45309">
            Melambat... Malah Diloloskan!
          </text>
        </g>

        {/* Wide City Sidewalk & Dedicated Busway Red/Asphalt Lane */}
        <rect x="0" y="1480" width="1080" height="75" fill="#cbd5e1" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1555" width="1080" height="365" fill="#7f1d1d" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1585" x2="1080" y2="1585" stroke="#facc15" strokeWidth="6" />
        <text x="540" y="1645" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="28" fontWeight="900" fill="rgba(254, 240, 138, 0.55)">
          === JALUR KHUSUS === JALUR KHUSUS ===
        </text>

        <TopInfoCard
          title="🚘 LAJUR SEBELAH • MOBIL MEWAH TEROBOS JALUR KHUSUS"
          line1="Namun saat kendaraan mewah menerobos jalur khusus di jalan kota,"
          line2="penindakan mendadak ragu, melambat, bahkan meloloskannya berlalu."
          strokeColor="#f59e0b"
          titleColor="#b45309"
          line2Color="#b45309"
          popScale={cardPop}
        />
      </svg>

      {/* Everyday Commuter Motorcyclist Watching From Sidewalk Edge In Disbelief */}
      <div style={{ position: "absolute", left: 45, top: 1105 }}>
        <DedaunCharacter role="pengendara_motor" action="shocked" facing="right" scale={0.64} />
      </div>

      {/* Hesitant Officer Stepping Back Politely As Luxury Car Passes */}
      <div style={{ position: "absolute", left: 265, top: 1105 }}>
        <DedaunCharacter
          role="tuan_rumah"
          action={frame < 130 ? "shocked" : "idle"}
          facing="right"
          scale={0.65}
        />
      </div>

      {/* FOREGROUND LUXURY BLACK VIP SUV DRIVING FORWARD INTO RESTRICTED LANE */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        {/* Traffic Cones Knocked Aside / Skipped */}
        <g transform="translate(520, 1465)">
          <polygon points="0,42 18,0 36,42" fill="#f97316" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="6" y="20" width="24" height="8" fill="#ffffff" />
        </g>

        {/* Forward-Moving Luxury SUV (facing RIGHT, Y = 1485 stays cleanly above subtitles) */}
        <g transform={`translate(${carX}, 1480)`}>
          <ellipse cx="195" cy="188" rx="185" ry="15" fill="rgba(15, 23, 42, 0.55)" />
          {/* Glossy Black SUV Chassis */}
          <path
            d="M 15 58 L 85 18 L 285 18 L 330 62 L 380 78 L 385 152 L 15 152 Z"
            fill="#0f172a"
            stroke="#facc15"
            strokeWidth="4.5"
          />
          {/* Tinted VIP Windows */}
          <polygon points="92,30 175,30 175,64 62,64" fill="#1e293b" stroke="#64748b" strokeWidth="3" />
          <polygon points="190,30 278,30 315,64 190,64" fill="#334155" stroke="#94a3b8" strokeWidth="3" />
          {/* Chrome Door Accent & VIP Plate */}
          <line x1="65" y1="108" x2="335" y2="108" stroke="#facc15" strokeWidth="4" />
          <rect x="135" y="114" width="110" height="26" rx="5" fill="#1e293b" stroke="#facc15" strokeWidth="2.5" />
          <text x="190" y="132" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#fde047">
            VIP • MEWAH
          </text>
          {/* Bright Amber Headlight */}
          <rect x="364" y="96" width="22" height="22" rx="5" fill="#fef08a" stroke="#f59e0b" strokeWidth="3" />
          {/* Chrome Alloy Wheels Spinning Forward */}
          <g transform={`translate(95, 152) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="34" fill="#020617" stroke="#facc15" strokeWidth="4.5" />
            <circle cx="0" cy="0" r="15" fill="#94a3b8" />
            <line x1="-15" y1="0" x2="15" y2="0" stroke="#e2e8f0" strokeWidth="3" />
          </g>
          <g transform={`translate(302, 152) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="34" fill="#020617" stroke="#facc15" strokeWidth="4.5" />
            <circle cx="0" cy="0" r="15" fill="#94a3b8" />
            <line x1="-15" y1="0" x2="15" y2="0" stroke="#e2e8f0" strokeWidth="3" />
          </g>
        </g>

        {/* Green Pass-Through Badge After Slowdown */}
        <g opacity={lolosOpacity} transform="translate(650, 1280)">
          <rect x="0" y="0" width="350" height="86" rx="16" fill="#14532d" stroke="#4ade80" strokeWidth="4.5" />
          <text x="175" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fef08a">
            💨 LOLOS TANPA SANKSI
          </text>
          <text x="175" y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#dcfce7">
            Silakan Melaju Terus... ➡️
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1088 - 1420f | 332f): BANGUNAN KOMERSIAL SEROBOT TROTOAR & RAPAT LAMBAT
// ============================================================================
const Scene4BangunanKomersialSerobotTrotoar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const clockHandAngle = frame * 3;
  const yearNum = frame < 110 ? 1 : frame < 220 ? 2 : 3;

  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x="0" y="0" width="1080" height="1520" fill="#cbd5e1" />

        {/* Left Street Sidewalk Being Encroached By Commercial Mall Steps */}
        <rect x="0" y="1480" width="465" height="80" fill="#94a3b8" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        {/* Huge Commercial Mall Building Encroaching Public Sidewalk On Left-Center */}
        <g transform="translate(155, 650)">
          <rect x="0" y="0" width="320" height="755" fill="#1e293b" stroke="#0f172a" strokeWidth="5" />
          <rect x="0" y="0" width="320" height="65" fill="#b45309" stroke="#0f172a" strokeWidth="4" />
          <text x="160" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fef08a">
            GRAND PLAZA VIP
          </text>
          {/* Bright glass windows */}
          {[110, 240, 370].map((wy) => (
            <g key={wy}>
              <rect x="28" y={wy} width="115" height="90" rx="6" fill="#7dd3fc" stroke="#0284c7" strokeWidth="3.5" />
              <rect x="175" y={wy} width="115" height="90" rx="6" fill="#7dd3fc" stroke="#0284c7" strokeWidth="3.5" />
            </g>
          ))}
          {/* Concrete Porch & VIP Parking Bollards Jutting Out Over Sidewalk */}
          <rect x="-15" y="755" width="340" height="80" fill="#dc2626" opacity="0.28" stroke="#dc2626" strokeWidth="4" strokeDasharray="10 6" />
          <rect x="25" y="730" width="295" height="105" fill="#f59e0b" stroke="#78350f" strokeWidth="4.5" />
          <text x="172" y="795" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#451a03">
            ⚠️ TROTOAR DISEROBOT!
          </text>
        </g>

        {/* Right Side Backdrop: Luxury Slow Meeting Room Wall */}
        <rect x="490" y="445" width="590" height="1075" fill="#fef3c7" stroke="#78350f" strokeWidth="5" />
        <rect x="490" y="1310" width="590" height="210" fill="#fde68a" stroke="#78350f" strokeWidth="5" />

        {/* Wall Slow Clock & Multi-Year Compromise Banner */}
        <g transform="translate(555, 645)">
          <rect x="0" y="0" width="465" height="225" rx="22" fill="#fffbeb" stroke="#d97706" strokeWidth="5" />
          <circle cx="88" cy="112" r="52" fill="#ffffff" stroke="#b45309" strokeWidth="5" />
          <line
            x1="88"
            y1="112"
            x2={88 + Math.sin((clockHandAngle * Math.PI) / 180) * 34}
            y2={112 - Math.cos((clockHandAngle * Math.PI) / 180) * 34}
            stroke="#dc2626"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="88" cy="112" r="6" fill="#1e293b" />
          <text x="295" y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#92400e">
            ⏳ PROSES LAMBAT
          </text>
          <text x="295" y="114" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#b45309">
            BERTAHUN-TAHUN: THN KE-{yearNum}
          </text>
          <text x="295" y="158" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#475569">
            Rapat Kompromi Tanpa Penertiban!
          </text>
        </g>

        <TopInfoCard
          title="🏢 BANGUNAN KOMERSIAL SEROBOT TROTOAR BERTAHUN-TAHUN"
          line1="Lahan publik dikuasai bertahun-tahun tanpa pembongkaran cepat,"
          line2="digantikan proses berlarut di ruang rapat yang penuh kompromi."
          strokeColor="#d97706"
          titleColor="#92400e"
          line2Color="#b45309"
          popScale={cardPop}
        />
      </svg>

      {/* Squeezed Pedestrian Looking At Blocked Sidewalk */}
      <div style={{ position: "absolute", left: 10, top: 1105 }}>
        <DedaunCharacter role="perantau" action="shocked" facing="right" scale={0.62} hideProps />
      </div>

      {/* Official & Commercial Owner Chatting Warmly Behind Long Conference Table (top = 1075 behind tableY = 1435) */}
      <div style={{ position: "absolute", left: 485, top: 1075 }}>
        <DedaunCharacter role="pejabat" action="laugh" facing="right" scale={0.72} />
      </div>
      <div style={{ position: "absolute", left: 745, top: 1075 }}>
        <DedaunCharacter role="tuan_rumah" action="proud" facing="left" scale={0.72} />
      </div>

      {/* FOREGROUND MAHOGANY CONFERENCE TABLE */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={450} width={585} tableY={1435} bodyFill="#78350f" panelFill="#451a03" trimFill="#b45309">
          {/* Coffee mugs & relaxed blueprint folders */}
          <rect x="85" y="-22" width="120" height="22" rx="4" fill="#bae6fd" stroke="#0f172a" strokeWidth="3" />
          <rect x="245" y="-28" width="32" height="28" rx="4" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
          <rect x="335" y="-28" width="32" height="28" rx="4" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
          <rect x="410" y="-18" width="110" height="18" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
          <text x="292" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
            ☕ RUANG RAPAT KOMPROMI
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1420 - 1715f | 295f): KASUS BESAR MENGUAP & PENYELESAIAN KEKELUARGAAN
// ============================================================================
const Scene5KasusBesarBerakhirKekeluargaan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const evapProgress = interpolate(frame, [20, 175], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const magicTermScale = spring({
    frame: Math.max(0, frame - 185),
    fps,
    config: { damping: 12, stiffness: 170 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="mediationHallBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1520" fill="url(#mediationHallBg)" />
        {/* Real Elite Mediation Room Wood Wainscoting & Curtain Columns */}
        <rect x="0" y="960" width="1080" height="560" fill="#451a03" stroke="#1e293b" strokeWidth="5" />
        <rect x="45" y="425" width="75" height="1095" fill="#7f1d1d" stroke="#0f172a" strokeWidth="5" />
        <rect x="960" y="425" width="75" height="1095" fill="#7f1d1d" stroke="#0f172a" strokeWidth="5" />
        <rect x="0" y="1520" width="1080" height="400" fill="#475569" stroke="#0f172a" strokeWidth="6" />

        {/* Evaporating Stack Of Large-Scale Public Case Dossiers */}
        {[
          { x: 125, label: "BERKAS KASUS BESAR" },
          { x: 405, label: "KERUGIAN ORANG BANYAK" },
          { x: 695, label: "TEMUAN PELANGGARAN" },
        ].map((fileItem, idx) => {
          const riseY = evapProgress * (160 + idx * 35);
          const fadeOp = interpolate(frame, [25 + idx * 25, 165 + idx * 20], [0.95, 0.14], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <g
              key={fileItem.label}
              transform={`translate(${fileItem.x}, ${790 - riseY})`}
              opacity={fadeOp}
            >
              <rect x="0" y="0" width="255" height="92" rx="14" fill="#fee2e2" stroke="#ef4444" strokeWidth="4" />
              <text x="127" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#991b1b">
                📂 {fileItem.label}
              </text>
              <text x="127" y="72" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#b91c1c">
                Menguap Pelan... 💨
              </text>
            </g>
          );
        })}

        {/* Bold Rubber-Stamp Resolution Impression Over Fading Dossiers (No Giant Slide Box!) */}
        <g transform={`translate(540, 815) rotate(-5) scale(${magicTermScale})`}>
          <text x="0" y="-26" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fef08a" stroke="#0f172a" strokeWidth="5" paintOrder="stroke">
            ✨ SATU ISTILAH SAKTI PENUTUP KASUS:
          </text>
          <text x="0" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="42" fontWeight="900" fill="#4ade80" stroke="#0f172a" strokeWidth="8" paintOrder="stroke">
            {"\"PENYELESAIAN KEKELUARGAAN\""}
          </text>
        </g>

        <TopInfoCard
          title="💨 KASUS SKALA BESAR KERAP MENGUAP PELAN"
          line1="Kasus besar yang merugikan orang banyak perlahan hilang gaungnya,"
          line2="lalu berakhir dengan satu istilah sakti: penyelesaian kekeluargaan."
          bgColor="rgba(15, 23, 42, 0.96)"
          strokeColor="#facc15"
          titleColor="#fde047"
          line1Color="#ffffff"
          line2Color="#4ade80"
          popScale={cardPop}
        />
      </svg>

      {/* Two Elites Smiling & Agreeing Quietly Behind Wide Mediation Desk (top = 1075 behind tableY = 1435) */}
      <div style={{ position: "absolute", left: 215, top: 1075 }}>
        <DedaunCharacter role="pejabat" action="laugh" facing="right" scale={0.72} />
      </div>
      <div style={{ position: "absolute", left: 615, top: 1075 }}>
        <DedaunCharacter role="tuan_rumah" action="proud" facing="left" scale={0.72} />
      </div>

      {/* FOREGROUND ELITE MEDIATION TABLE */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={125} width={830} tableY={1435} bodyFill="#78350f" panelFill="#451a03" trimFill="#d97706">
          <rect x="315" y="-26" width="200" height="26" rx="6" fill="#fef08a" stroke="#0f172a" strokeWidth="3.5" />
          <text x="415" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#78350f">
            AKTA DAMAI KHUSUS
          </text>
          <text x="415" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fde047">
            🤝 MEJA MEDIASI ELIT • KASUS DITUTUP
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1715 - 2082f | 367f): PENUTUP — HUKUM TEGAK SAMA RATA TANPA KASTA
// ============================================================================
const Scene6PenutupHukumBeraniSamaRata: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const balanceTilt = interpolate(frame, [0, 115, 200], [-14, -14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sunGlow = 1 + Math.sin(frame * 0.1) * 0.04;
  const busX = interpolate(frame, [0, 367], [-360, 1140]);
  const wheelRot = frame * 12;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="equalJusticeSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fef9c3" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#equalJusticeSky)" />

        {/* Hopeful Dawn Sun */}
        <g transform={`translate(540, 585) scale(${sunGlow})`}>
          <circle cx="0" cy="0" r="145" fill="#fde047" opacity="0.32" />
          <circle cx="0" cy="0" r="95" fill="#facc15" opacity="0.72" />
        </g>

        {/* Giant Golden Balance Scales Of Equal Justice (Tilted First -> Levels To 0 Deg!) */}
        <g transform="translate(540, 815)">
          {/* Center Pillar Standing Firm */}
          <rect x="-14" y="-110" width="28" height="310" rx="8" fill="#b45309" stroke="#1e293b" strokeWidth="5" />
          <rect x="-95" y="180" width="190" height="42" rx="10" fill="#78350f" stroke="#1e293b" strokeWidth="5" />

          {/* Pivoting Horizontal Beam */}
          <g transform={`translate(0, -100) rotate(${balanceTilt})`}>
            <rect x="-255" y="-12" width="510" height="24" rx="10" fill="#eab308" stroke="#1e293b" strokeWidth="5" />
            {/* Left Pan: Rakyat Kecil */}
            <g transform={`translate(-225, 0) rotate(${-balanceTilt})`}>
              <line x1="0" y1="10" x2="-48" y2="115" stroke="#475569" strokeWidth="4.5" />
              <line x1="0" y1="10" x2="48" y2="115" stroke="#475569" strokeWidth="4.5" />
              <path d="M -68 115 L 68 115 L 52 152 L -52 152 Z" fill="#16a34a" stroke="#1e293b" strokeWidth="4.5" />
              <text x="0" y="140" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#ffffff">
                WARGA BIASA
              </text>
            </g>
            {/* Right Pan: Elit / Penguasa */}
            <g transform={`translate(225, 0) rotate(${-balanceTilt})`}>
              <line x1="0" y1="10" x2="-48" y2="115" stroke="#475569" strokeWidth="4.5" />
              <line x1="0" y1="10" x2="48" y2="115" stroke="#475569" strokeWidth="4.5" />
              <path d="M -68 115 L 68 115 L 52 152 L -52 152 Z" fill="#0284c7" stroke="#1e293b" strokeWidth="4.5" />
              <text x="0" y="140" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#ffffff">
                PEMEGANG KUASA
              </text>
            </g>
          </g>

          {/* Status Pill Under Scales */}
          <rect
            x="-230"
            y="245"
            width="460"
            height="58"
            rx="16"
            fill={Math.abs(balanceTilt) < 1 ? "#14532d" : "#7f1d1d"}
            stroke="#facc15"
            strokeWidth="4"
          />
          <text x="0" y="282" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fef08a">
            {Math.abs(balanceTilt) < 1 ? "⚖️ HUKUM TEGAK SAMA RATA!" : "⚠️ TAJAM KE BAWAH, LENTUR KE ATAS"}
          </text>
        </g>

        {/* Clean Orderly Sidewalk & Civic Road */}
        <rect x="0" y="1480" width="1080" height="80" fill="#cbd5e1" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1740" x2="1080" y2="1740" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" />

        <TopInfoCard
          title="⚖️ RAKYAT HORMATI KETERTIBAN, HARAP HUKUM SAMA RATA"
          line1="Masyarakat kecil sejatinya siap menaati setiap aturan yang berlaku,"
          line2="asalkan hukum tegak adil untuk semua—bukan tajam ke bawah & lentur ke atas."
          line3="Aturan yang adil menjaga wibawa hukum tanpa memandang kasta! ✨"
          strokeColor="#15803d"
          titleColor="#166534"
          line2Color="#15803d"
          line3Color="#b45309"
          popScale={cardPop}
        />
      </svg>

      {/* Small Vendor, Motorcyclist & Official Standing Equally On Clean Sidewalk (feet at 1545) */}
      <div style={{ position: "absolute", left: 135, top: 1105 }}>
        <DedaunCharacter role="pedagang_martabak" action="proud" facing="right" scale={0.66} />
      </div>
      <div style={{ position: "absolute", left: 425, top: 1105 }}>
        <DedaunCharacter role="pengendara_motor" action="proud" facing="right" scale={0.66} />
      </div>
      <div style={{ position: "absolute", left: 705, top: 1105 }}>
        <DedaunCharacter role="tuan_rumah" action="proud" facing="left" scale={0.66} />
      </div>

      {/* Orderly Public Transit Vehicle Gliding Smoothly Forward Above Subtitles */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform={`translate(${busX}, 1485)`}>
          <ellipse cx="170" cy="186" rx="160" ry="14" fill="rgba(15, 23, 42, 0.45)" />
          <path
            d="M 10 34 L 278 34 L 325 88 L 335 155 L 10 155 Z"
            fill="#16a34a"
            stroke="#0f172a"
            strokeWidth="5.5"
          />
          <rect x="30" y="54" width="66" height="48" rx="6" fill="#e0f2fe" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="112" y="54" width="66" height="48" rx="6" fill="#e0f2fe" stroke="#0f172a" strokeWidth="3.5" />
          <polygon points="196,54 256,54 298,102 196,102" fill="#bae6fd" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="35" y="114" width="215" height="24" rx="5" fill="#14532d" stroke="#facc15" strokeWidth="2.5" />
          <text x="142" y="131" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fef08a">
            JALUR TERTIB BERSAMA ✓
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
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: ATURAN TAJAM KE BAWAH, LENTUR KE ATAS (DEDAUN STYLE)
// ============================================================================
export const AturanTajamKeBawahExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fefae0" }}>
      <Audio src={staticFile("audio/aturan_tajam_narasi.mp3")} />
      <BackgroundBgm preset="dedaun_hangat" durationInFrames={DURATION_IN_FRAMES} volume={0.12} />
      <SceneSfxCue from={186} durationInFrames={30} sfx="stamp" volume={0.45} />
      <VehicleSfxCue from={225} durationInFrames={45} kind="horn" volume={0.34} />
      <SceneSfxCue from={462} durationInFrames={30} sfx="stamp" volume={0.46} />
      <VehicleSfxCue from={745} durationInFrames={84} kind="car_pass" volume={0.44} />
      <VehicleSfxCue from={915} durationInFrames={84} kind="car_pass" volume={0.46} />
      <SceneSfxCue from={1605} durationInFrames={30} sfx="stamp" volume={0.42} />
      <VehicleSfxCue from={1820} durationInFrames={84} kind="car_pass" volume={0.36} />

      <Series>
        <Series.Sequence durationInFrames={367}>
          <Scene1PedagangDanPemotorDitertibkan />
        </Series.Sequence>
        <Series.Sequence durationInFrames={341}>
          <Scene2SanksiSeketikaDemiMenyambungHidup />
        </Series.Sequence>
        <Series.Sequence durationInFrames={380}>
          <Scene3MobilMewahTerobosJalurKhusus />
        </Series.Sequence>
        <Series.Sequence durationInFrames={332}>
          <Scene4BangunanKomersialSerobotTrotoar />
        </Series.Sequence>
        <Series.Sequence durationInFrames={295}>
          <Scene5KasusBesarBerakhirKekeluargaan />
        </Series.Sequence>
        <Series.Sequence durationInFrames={367}>
          <Scene6PenutupHukumBeraniSamaRata />
        </Series.Sequence>
      </Series>

      <CoverBadge
        label="REALITA KEADILAN"
        title="TAJAM KE BAWAH?"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark preset="negeri_dongeng" />

      <DedaunSubtitle words={SUBTITLE_WORDS} top="88.5%" />
    </AbsoluteFill>
  );
};
