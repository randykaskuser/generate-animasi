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
import subtitlesData from "../content/spanduk-janji-pintu-kantor/subtitles.json";

export const DURATION_IN_FRAMES = 2023; // 66.24s @ 30 FPS + 36f padding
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
// SCENE 1 (0 - 371f | 371f): MASA KAMPANYE — SPANDUK RAMAH & MENYALAMI PASAR
// ============================================================================
const Scene1SpandukRamahDiPasar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const revealBanner = interpolate(frame, [52, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#e0f2fe", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="campaignMarketSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="65%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#campaignMarketSky)" />

        {/* Colorful Traditional Market Stalls Behind Sidewalk */}
        <g transform="translate(65, 935)">
          <rect x="0" y="65" width="380" height="480" fill="#fef3c7" stroke="#1e293b" strokeWidth="5.5" />
          <polygon points="-20,65 400,65 380,0 0,0" fill="#ea580c" stroke="#1e293b" strokeWidth="5" />
          <text x="190" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fef08a">
            🛍️ LAPAK PASAR RAKYAT
          </text>
        </g>

        <g transform="translate(620, 965)">
          <rect x="0" y="65" width="390" height="450" fill="#ffedd5" stroke="#1e293b" strokeWidth="5.5" />
          <polygon points="-20,65 410,65 390,0 0,0" fill="#16a34a" stroke="#1e293b" strokeWidth="5" />
          <text x="195" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#ffffff">
            🥬 DAGANGAN WARGA
          </text>
        </g>

        {/* Big Cheerful Campaign Banner Hanging Above Street Poles (Revealed After CoverBadge) */}
        <g opacity={revealBanner}>
          <line x1="165" y1="735" x2="165" y2="1480" stroke="#475569" strokeWidth="8" />
          <line x1="915" y1="735" x2="915" y2="1480" stroke="#475569" strokeWidth="8" />
          <g transform="translate(120, 725)">
            <rect x="0" y="0" width="840" height="145" rx="20" fill="#fffbeb" stroke="#dc2626" strokeWidth="6" />
            <text x="420" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#dc2626">
              😊 SPANDUK JANJI RAMAH DI PINGGIR JALAN
            </text>
            <text x="420" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="800" fill="#15803d">
              {"\"PINTU KAMI SELALU TERBUKA UNTUK RAKYAT!\""}
            </text>
          </g>
        </g>

        {/* Market Sidewalk & Clean Asphalt Street */}
        <rect x="0" y="1480" width="1080" height="80" fill="#cbd5e1" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1740" x2="1080" y2="1740" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" />

        <TopInfoCard
          title="🎪 MASA KAMPANYE • AKRAB DI DEPAN WARGA PASAR"
          line1="Sebelum jabatan diraih, senyum lebar menghiasi spanduk di pinggir jalan"
          line2="dan para pemangku kepentingan ringan menyalami pedagang pasar dengan hangat."
          strokeColor="#ea580c"
          titleColor="#9a3412"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      {/* Official Greeting Market Vendors Warmly On Sidewalk (feet at 1545) */}
      <div style={{ position: "absolute", left: 225, top: 1105 }}>
        <DedaunCharacter role="pejabat" action="laugh" facing="right" scale={0.68} />
      </div>
      <div style={{ position: "absolute", left: 495, top: 1105 }}>
        <DedaunCharacter role="pedagang_martabak" action="proud" facing="left" scale={0.66} />
      </div>
      <div style={{ position: "absolute", left: 735, top: 1105 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.65} hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (371 - 645f | 274f): LESEHAN WARUNG WARGA & JANJI PINTU TERBUKA
// ============================================================================
const Scene2DudukLesehanWarungWarga: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const steamWave = (frame * 1.6) % 38;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Warm Roadside Neighborhood Warung Interior */}
        <rect x="0" y="0" width="1080" height="1520" fill="#fde68a" />
        <rect x="0" y="1310" width="1080" height="210" fill="#fcd34d" stroke="#78350f" strokeWidth="5" />
        <rect x="0" y="1520" width="1080" height="400" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Striped Blue-Yellow Roadside Tent & Warm Bulb */}
        <polygon points="0,365 1080,365 1080,445 0,445" fill="#0284c7" stroke="#0f172a" strokeWidth="5" />
        <line x1="540" y1="445" x2="540" y2="590" stroke="#451a03" strokeWidth="5" />
        <circle cx="540" cy="605" r="22" fill="#fef08a" stroke="#f59e0b" strokeWidth="4" />

        {/* Loud Promise Banner Above Warung Counter */}
        <g transform={`translate(135, 675) scale(${cardPop})`}>
          <rect x="0" y="0" width="810" height="135" rx="24" fill="#14532d" stroke="#4ade80" strokeWidth="5" />
          <text x="405" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fef08a">
            💬 JANJI LESEHAN DI WARUNG KOPI:
          </text>
          <text x="405" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="800" fill="#dcfce7">
            {"\"Pintu kantor kami akan selalu terbuka 24 jam bagi rakyat!\""}
          </text>
        </g>

        <TopInfoCard
          title="☕ DUDUK LESEHAN DI WARUNG WARGA TANPA SEKAT"
          line1="Tak segan mendengar keluhan warga di warung sederhana,"
          line2="sembari berjanji pintu ruangannya selalu terbuka lebar kapan saja."
          strokeColor="#15803d"
          titleColor="#166534"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      {/* Official Sitting Casually With Warga & Ibu Warung Behind Table (top: 1075 behind tableY: 1435) */}
      <div style={{ position: "absolute", left: 195, top: 1075 }}>
        <DedaunCharacter role="pejabat" action="laugh" facing="right" scale={0.7} />
      </div>
      <div style={{ position: "absolute", left: 455, top: 1075 }}>
        <DedaunCharacter role="perantau" action="proud" facing="left" scale={0.7} hideProps />
      </div>
      <div style={{ position: "absolute", left: 710, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.7} hideProps />
      </div>

      {/* FOREGROUND WOODEN WARUNG TABLE WITH COFFEE CUPS */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={125} width={830} tableY={1435}>
          <rect x="180" y="-30" width="32" height="30" rx="4" fill="#ffffff" stroke="#1e293b" strokeWidth="3.5" />
          <path
            d={`M 196 ${-34 - steamWave} Q 186 ${-48 - steamWave} 202 ${-62 - steamWave}`}
            fill="none"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity={1 - steamWave / 38}
          />
          <rect x="440" y="-30" width="32" height="30" rx="4" fill="#fef08a" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="590" y="-22" width="115" height="22" rx="8" fill="#fef3c7" stroke="#1e293b" strokeWidth="3.5" />
          <text x="415" y="128" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fef3c7">
            MENDENGAR KELUHAN WARGA TANPA SEKAT
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (645 - 997f | 352f): SETELAH MENJABAT — PINTU KANTOR DIJAGA BERLAPIS
// ============================================================================
const Scene3PintuKantorBerlapisKetat: React.FC = () => {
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
        {/* Cold Grand Marble Corridor After Taking Office */}
        <rect x="0" y="0" width="1080" height="1520" fill="#334155" />
        <rect x="0" y="1520" width="1080" height="400" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        {/* Towering Heavy Locked Mahogany Office Doors On Right */}
        <g transform="translate(690, 745)">
          <rect x="0" y="0" width="320" height="775" fill="#451a03" stroke="#0f172a" strokeWidth="10" />
          <line x1="160" y1="0" x2="160" y2="775" stroke="#0f172a" strokeWidth="8" />
          {/* Golden Padlock & Sign On Door */}
          <rect x="35" y="85" width="250" height="84" rx="12" fill="#450a0a" stroke="#ef4444" strokeWidth="4" />
          <text x="160" y="122" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fecaca">
            🔒 RUANG PEJABAT
          </text>
          <text x="160" y="152" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#fde047">
            DILARANG MASUK TANPA IZIN!
          </text>
          <circle cx="135" cy="405" r="14" fill="#facc15" stroke="#0f172a" strokeWidth="3" />
          <circle cx="185" cy="405" r="14" fill="#facc15" stroke="#0f172a" strokeWidth="3" />
        </g>

        {/* Two Contrast Status Tags Explaining 180-Degree Change */}
        <g transform={`translate(65, 455) scale(${cardPop})`}>
          <rect x="0" y="0" width="560" height="118" rx="20" fill="#0f172a" stroke="#ef4444" strokeWidth="4.5" />
          <text x="280" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#f87171">
            🪑 KURSI JABATAN RESMI DIRAIH
          </text>
          <text x="280" y="86" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#fecaca">
            Suasana Langsung Berbalik 180 Derajat!
          </text>
        </g>

        {/* Layered Velvet Security Rope Barriers Along Corridor Floor */}
        {[345, 555].map((bx, idx) => (
          <g key={`bar-${idx}`} transform={`translate(${bx}, 1365)`}>
            <rect x="-12" y="0" width="24" height="155" rx="6" fill="#eab308" stroke="#0f172a" strokeWidth="3.5" />
            <circle cx="0" cy="0" r="18" fill="#fde047" stroke="#0f172a" strokeWidth="3.5" />
            <rect x="-52" y="-54" width="104" height="36" rx="8" fill="#dc2626" stroke="#ffffff" strokeWidth="2.5" />
            <text x="0" y="-31" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#ffffff">
              LAPISAN {idx + 1}
            </text>
          </g>
        ))}

        <TopInfoCard
          title="🔒 SETELAH MENJABAT • PINTU KANTOR DIJAGA BERLAPIS"
          line1="Pintu ruangan yang dulu dijanjikan selalu terbuka untuk rakyat"
          line2="kini tertutup rapat dan dijaga ketat berlapis-lapis oleh petugas."
          bgColor="rgba(15, 23, 42, 0.96)"
          strokeColor="#ef4444"
          titleColor="#fde047"
          line1Color="#ffffff"
          line2Color="#fca5a5"
          popScale={cardPop}
        />
      </svg>

      {/* Citizen Blocked Outside Guarded Doors on Left Floor (feet at 1565) */}
      <div style={{ position: "absolute", left: 105, top: 1125 }}>
        <DedaunCharacter role="perantau" action="shocked" facing="right" scale={0.66} hideProps />
      </div>

      {/* Layered Office Attendants Standing Between Citizen and Locked Door */}
      <div style={{ position: "absolute", left: 415, top: 1125 }}>
        <DedaunCharacter role="tuan_rumah" action="idle" facing="left" scale={0.66} />
      </div>
      <div style={{ position: "absolute", left: 605, top: 1125 }}>
        <DedaunCharacter role="sarjana" action="idle" facing="left" scale={0.64} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (997 - 1339f | 342f): SURAT IZIN BERJENJANG RUMIT & MEJA ANTREAN
// ============================================================================
const Scene4SuratIzinBerjenjangRumit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });

  const steps = [
    { x: 60, num: "1. SURAT PENGANTAR" },
    { x: 300, num: "2. LOKET UMUM" },
    { x: 540, num: "3. DISPOSISI" },
    { x: 780, num: "4. IZIN PEJABAT" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x="0" y="0" width="1080" height="1520" fill="#e2e8f0" />
        <rect x="0" y="1310" width="1080" height="210" fill="#cbd5e1" stroke="#334155" strokeWidth="5" />
        <rect x="0" y="1520" width="1080" height="400" fill="#94a3b8" stroke="#1e293b" strokeWidth="6" />

        {/* Four Consecutive Red Bureaucratic Hurdles Overhead */}
        {steps.map((st, idx) => (
          <g key={`step-${idx}`} transform={`translate(${st.x}, ${465 + idx * 72})`}>
            <rect x="0" y="0" width="240" height="62" rx="14" fill="#0f172a" stroke="#ef4444" strokeWidth="4" />
            <text x="120" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="900" fill="#fde047">
              {st.num}
            </text>
          </g>
        ))}

        {/* Rejection Rubber Stamp Badge */}
        <g transform="translate(85, 815)">
          <rect x="0" y="0" width="380" height="106" rx="18" fill="#450a0a" stroke="#ef4444" strokeWidth="4.5" />
          <text x="190" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fecaca">
            📑 SYARAT BERLAPIS &amp; RUMIT
          </text>
          <text x="190" y="82" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#fde047">
            Lelah Menunggu Jawaban Tak Pasti!
          </text>
        </g>

        <TopInfoCard
          title="📑 PENGADUAN HARUS LEWATI SURAT IZIN BERJENJANG"
          line1="Warga yang hendak mengadu tak lagi bisa langsung bertemu,"
          line2="harus antre disposisi panjang dan surat izin berjenjang yang rumit."
          strokeColor="#dc2626"
          titleColor="#b91c1c"
          line2Color="#dc2626"
          popScale={cardPop}
        />
      </svg>

      {/* Queuing Tired Citizens Waiting On Left Floor (feet at 1565) */}
      <div style={{ position: "absolute", left: 85, top: 1125 }}>
        <DedaunCharacter role="pekerja_harian" action="shocked" facing="right" scale={0.66} />
      </div>
      <div style={{ position: "absolute", left: 265, top: 1125 }}>
        <DedaunCharacter role="perantau" action="idle" facing="right" scale={0.65} hideProps />
      </div>

      {/* Bureaucratic Officer Behind High Stack Of Pending Citizen Letters (top: 1075 behind tableY: 1435) */}
      <div style={{ position: "absolute", left: 650, top: 1075 }}>
        <DedaunCharacter role="sarjana" action="idle" facing="left" scale={0.72} />
      </div>

      {/* FOREGROUND OFFICE RECEPTION COUNTER WITH STEEP FOLDER STACK */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={525} width={475} tableY={1435} bodyFill="#334155" panelFill="#1e293b" trimFill="#64748b">
          <rect x="65" y="-44" width="110" height="22" rx="3" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
          <rect x="68" y="-66" width="104" height="22" rx="3" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
          <rect x="72" y="-88" width="96" height="22" rx="3" fill="#fecaca" stroke="#ef4444" strokeWidth="3" />
          <text x="237" y="128" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#fde047">
            DISPOSISI &amp; SURAT IZIN BERJENJANG
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1339 - 1608f | 269f): PERTEMUAN HANYA SEREMONIAL BERPAGAR PROTOKOL
// ============================================================================
const Scene5AcaraSeremonialDiaturKetat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const flashOpacity = 0.25 + Math.abs(Math.sin(frame * 0.35)) * 0.45;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Formal Ceremonial Stage Hall */}
        <rect x="0" y="0" width="1080" height="1520" fill="#1e293b" />
        <rect x="0" y="1520" width="1080" height="400" fill="#7f1d1d" stroke="#0f172a" strokeWidth="6" />

        {/* Stage Backdrop Banner & Camera Spotlight Beams */}
        <polygon points="880,550 560,1150 960,1150" fill="#fef08a" opacity={flashOpacity * 0.35} />
        <g transform="translate(365, 675)">
          <rect x="0" y="0" width="635" height="165" rx="18" fill="#0f172a" stroke="#facc15" strokeWidth="5" />
          <text x="317" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#fde047">
            🎤 ACARA SEREMONIAL RESMI
          </text>
          <text x="317" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#ffffff">
            Naskah &amp; Protokol Diatur Ketat Untuk Kamera!
          </text>
        </g>

        {/* Camera Tripod Silhouette Recording On Far Right */}
        <g transform="translate(885, 1140)">
          <rect x="0" y="0" width="76" height="48" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="3.5" />
          <circle cx="-8" cy="24" r="14" fill="#38bdf8" opacity={flashOpacity} />
          <line x1="38" y1="48" x2="10" y2="380" stroke="#475569" strokeWidth="7" />
          <line x1="38" y1="48" x2="66" y2="380" stroke="#475569" strokeWidth="7" />
        </g>

        {/* Strict Separation Barrier Between Crowd & Podium */}
        <g transform="translate(420, 1280)">
          <rect x="-10" y="0" width="20" height="240" fill="#eab308" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="-85" y="-58" width="170" height="44" rx="10" fill="#dc2626" stroke="#ffffff" strokeWidth="3" />
          <text x="0" y="-31" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#ffffff">
            PEMBATAS PROTOKOL
          </text>
        </g>

        <TopInfoCard
          title="📸 PERTEMUAN HANYA LEWAT ACARA SEREMONIAL KETAT"
          line1="Tatap muka bersama rakyat kini dibatasi pagar protokol ketat,"
          line2="di mana senyum ramah hanya muncul di depan sorot kamera acara resmi."
          bgColor="rgba(15, 23, 42, 0.96)"
          strokeColor="#facc15"
          titleColor="#fde047"
          line1Color="#ffffff"
          line2Color="#cbd5e1"
          popScale={cardPop}
        />
      </svg>

      {/* Distant Citizens Standing Silently Behind Velvet Barrier (feet at 1565) */}
      <div style={{ position: "absolute", left: 85, top: 1125 }}>
        <DedaunCharacter role="perantau" action="idle" facing="right" scale={0.64} hideProps />
      </div>
      <div style={{ position: "absolute", left: 235, top: 1125 }}>
        <DedaunCharacter role="ibu_warung" action="idle" facing="right" scale={0.63} hideProps />
      </div>

      {/* Official Performing Smiling Speech Behind Ceremonial Podium (top: 1075 behind tableY: 1435) */}
      <div style={{ position: "absolute", left: 565, top: 1075 }}>
        <DedaunCharacter role="pejabat" action="laugh" facing="left" scale={0.72} />
      </div>

      {/* FOREGROUND CEREMONIAL PODIUM DESK */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <ForegroundDesk x={505} width={355} tableY={1435} bodyFill="#7f1d1d" panelFill="#450a0a" trimFill="#b91c1c">
          <text x="177" y="128" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fde047">
            PODIUM SEREMONIAL
          </text>
        </ForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1608 - 2023f | 415f): PENUTUP — PINTU PENGABDIAN TERBUKA SEJATI
// ============================================================================
const Scene6PenutupKetulusanTanpaSpanduk: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const sunGlow = 1 + Math.sin(frame * 0.1) * 0.04;
  const sedanX = interpolate(frame, [0, 415], [-340, 1140]);
  const wheelRot = frame * 13;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sincereOpenDoorSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fef9c3" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#sincereOpenDoorSky)" />

        <g transform={`translate(540, 610) scale(${sunGlow})`}>
          <circle cx="0" cy="0" r="145" fill="#fde047" opacity="0.32" />
          <circle cx="0" cy="0" r="95" fill="#facc15" opacity="0.72" />
        </g>

        {/* Wide Open Public Service Porch Building (No Barriers, No Padlocks!) */}
        <g transform="translate(290, 910)">
          <rect x="0" y="65" width="500" height="505" fill="#ffffff" stroke="#1e293b" strokeWidth="6" />
          <rect x="0" y="0" width="500" height="65" rx="10" fill="#15803d" stroke="#1e293b" strokeWidth="5" />
          <text x="250" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fef08a">
            🚪 PINTU PENGABDIAN SELALU TERBUKA
          </text>
          {/* Open Welcoming Doorway */}
          <rect x="175" y="260" width="150" height="310" rx="8" fill="#dcfce7" stroke="#15803d" strokeWidth="5" />
          <polygon points="175,260 115,285 115,545 175,570" fill="#92400e" stroke="#451a03" strokeWidth="4" />
        </g>

        {/* Clean Sidewalk & Smooth Road */}
        <rect x="0" y="1480" width="1080" height="80" fill="#cbd5e1" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1740" x2="1080" y2="1740" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" />

        <TopInfoCard
          title="🏛️ RAKYAT TAK BUTUH BALIHO RAMAH, TAPI PINTU YANG TERBUKA"
          line1="Memasang spanduk janji mudah dilakukan sebelum memegang kuasa,"
          line2="namun ketulusan mendengar rakyat tak butuh kamera acara seremonial."
          line3="Pemimpin sejati tetap mudah ditemui bahkan setelah spanduk diturunkan! 💬"
          strokeColor="#15803d"
          titleColor="#166534"
          line2Color="#15803d"
          line3Color="#b45309"
          popScale={cardPop}
        />
      </svg>

      {/* Citizens & Humble Official Standing Together Face-To-Face Without Barriers (feet at 1545) */}
      <div style={{ position: "absolute", left: 215, top: 1105 }}>
        <DedaunCharacter role="perantau" action="proud" facing="right" scale={0.66} hideProps />
      </div>
      <div style={{ position: "absolute", left: 485, top: 1105 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="left" scale={0.66} hideProps />
      </div>
      <div style={{ position: "absolute", left: 735, top: 1105 }}>
        <DedaunCharacter role="tuan_rumah" action="proud" facing="left" scale={0.66} />
      </div>

      {/* Forward-Moving City Vehicle Passing Smoothly On Foreground Road Above Subtitles */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform={`translate(${sedanX}, 1485)`}>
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
// MAIN COMPOSITION: SPANDUK JANJI RAMAH VS PINTU KANTOR TERTUTUP (DEDAUN)
// ============================================================================
export const SpandukJanjiPintuKantorExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fefae0" }}>
      <Audio src={staticFile("audio/spanduk_pintu_narasi.mp3")} />

      <CoverBadge
        label="SENTILAN BIROKRASI"
        title="RAMAH DULU, TERTUTUP KINI?"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark preset="negeri_dongeng" />

      <Series>
        <Series.Sequence durationInFrames={371}>
          <Scene1SpandukRamahDiPasar />
        </Series.Sequence>
        <Series.Sequence durationInFrames={274}>
          <Scene2DudukLesehanWarungWarga />
        </Series.Sequence>
        <Series.Sequence durationInFrames={352}>
          <Scene3PintuKantorBerlapisKetat />
        </Series.Sequence>
        <Series.Sequence durationInFrames={342}>
          <Scene4SuratIzinBerjenjangRumit />
        </Series.Sequence>
        <Series.Sequence durationInFrames={269}>
          <Scene5AcaraSeremonialDiaturKetat />
        </Series.Sequence>
        <Series.Sequence durationInFrames={415}>
          <Scene6PenutupKetulusanTanpaSpanduk />
        </Series.Sequence>
      </Series>

      <DedaunSubtitle words={SUBTITLE_WORDS} top="88.5%" />
    </AbsoluteFill>
  );
};
