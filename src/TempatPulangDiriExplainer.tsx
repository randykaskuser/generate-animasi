import React from "react";
import {
  AbsoluteFill,
  Audio,
  Series,
  interpolate,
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
import subtitlesData from "../content/tempat-pulang-diri/subtitles.json";

export const DURATION_IN_FRAMES = 1982;
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

const HeaderBadge: React.FC<{ sceneTag: string }> = ({ sceneTag }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 64,
        left: 56,
        right: 56,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        zIndex: 80,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          backgroundColor: "rgba(254, 250, 224, 0.94)",
          padding: "12px 26px",
          borderRadius: 999,
          border: "3px solid #2b2d42",
          boxShadow: "0 6px 0 #2b2d42",
        }}
      >
        <span style={{ fontSize: 28 }}>🏠</span>
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: 24,
            fontWeight: 800,
            color: "#2b2d42",
            letterSpacing: 0.4,
          }}
        >
          @NegeriDongeng • Tempat Pulang Diri
        </span>
      </div>

      <div
        style={{
          backgroundColor: "rgba(45, 106, 79, 0.95)",
          padding: "10px 22px",
          borderRadius: 999,
          border: "3px solid #1b4332",
          boxShadow: "0 5px 0 #1b4332",
        }}
      >
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: 20,
            fontWeight: 800,
            color: "#fefae0",
            letterSpacing: 1,
          }}
        >
          {sceneTag}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// SCENE 1 (0 - 355f | 355f): SIBUK MEMENUHI EKSPEKTASI & TUNTUTAN PEKERJAAN
// ============================================================================
const Scene1SibukEkspektasiKerja: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const popScale = spring({ frame, fps, config: { damping: 14 } });
  const clockHand = frame * 6;
  const bubblePulse = Math.sin(frame * 0.14) * 5;
  const paperFloat = Math.sin(frame * 0.12) * 6;

  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0", overflow: "hidden" }}>
      <HeaderBadge sceneTag="BAB 1 • SIBUK MEMENUHI EKSPEKTASI" />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Office Wall & Wainscoting */}
        <rect x="0" y="0" width="1080" height="1320" fill="#f1f5f9" />
        <rect x="0" y="980" width="1080" height="340" fill="#cbd5e1" stroke="#334155" strokeWidth="5" />

        {/* Large Office Window with Afternoon City Skyline */}
        <g transform="translate(80, 180)">
          <rect x="0" y="0" width="460" height="460" rx="12" fill="#bae6fd" stroke="#1e293b" strokeWidth="8" />
          {/* Sun & Afternoon Clouds */}
          <circle cx="360" cy="100" r="44" fill="#fde047" opacity="0.85" />
          <g transform={`translate(${Math.sin(frame * 0.02) * 18}, 0)`} opacity="0.85">
            <ellipse cx="140" cy="110" rx="55" ry="22" fill="#ffffff" />
            <ellipse cx="175" cy="102" rx="40" ry="26" fill="#ffffff" />
          </g>
          {/* City Buildings in Window */}
          <rect x="30" y="220" width="85" height="230" fill="#64748b" />
          <rect x="130" y="160" width="105" height="290" fill="#475569" />
          <rect x="250" y="200" width="90" height="250" fill="#64748b" />
          <rect x="355" y="240" width="80" height="210" fill="#475569" />
          {/* Window Mullions */}
          <line x1="230" y1="0" x2="230" y2="460" stroke="#1e293b" strokeWidth="8" />
          <line x1="0" y1="230" x2="460" y2="230" stroke="#1e293b" strokeWidth="8" />
        </g>

        {/* Wall Clock Running Fast */}
        <g transform="translate(650, 260)">
          <circle cx="0" cy="0" r="64" fill="#ffffff" stroke="#1e293b" strokeWidth="7" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="0"
              y1="-50"
              x2="0"
              y2="-58"
              stroke="#1e293b"
              strokeWidth="4"
              transform={`rotate(${deg})`}
            />
          ))}
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="-36"
            stroke="#ef4444"
            strokeWidth="5"
            strokeLinecap="round"
            transform={`rotate(${clockHand})`}
          />
          <line
            x1="0"
            y1="0"
            x2="24"
            y2="0"
            stroke="#1e293b"
            strokeWidth="6"
            strokeLinecap="round"
            transform={`rotate(${clockHand * 0.15})`}
          />
          <circle cx="0" cy="0" r="6" fill="#1e293b" />
        </g>

        {/* Task & Target Kanban Board on Right Wall */}
        <g transform="translate(760, 210)">
          <rect x="0" y="0" width="260" height="380" rx="12" fill="#fef3c7" stroke="#1e293b" strokeWidth="6" />
          <rect x="0" y="0" width="260" height="52" rx="10" fill="#ef4444" stroke="#1e293b" strokeWidth="6" />
          <text x="130" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#ffffff">
            TARGET HARI INI!
          </text>
          {/* Sticky Notes */}
          <rect x="22" y="75" width="95" height="75" fill="#fde047" stroke="#1e293b" strokeWidth="3" />
          <text x="70" y="112" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#1e293b">
            REVISI A
          </text>
          <rect x="140" y="75" width="95" height="75" fill="#fca5a5" stroke="#1e293b" strokeWidth="3" />
          <text x="187" y="112" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#7f1d1d">
            DEADLINE!
          </text>
          <rect x="22" y="170" width="95" height="75" fill="#93c5fd" stroke="#1e293b" strokeWidth="3" />
          <text x="70" y="208" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#1e3a8a">
            LAPORAN
          </text>
          <rect x="140" y="170" width="95" height="75" fill="#86efac" stroke="#1e293b" strokeWidth="3" />
          <text x="187" y="208" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#14532d">
            BANTU TIM
          </text>
          <rect x="30" y="268" width="200" height="82" rx="8" fill="#ffffff" stroke="#ef4444" strokeWidth="3" />
          <text x="130" y="302" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#b91c1c">
            &quot;Harus Selesai Sore Ini!&quot;
          </text>
          <text x="130" y="328" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="700" fill="#475569">
            Antrean Tugas: 14 Berkas
          </text>
        </g>

        {/* Filing Cabinets & Bookshelf */}
        <g transform="translate(60, 740)">
          <rect x="0" y="0" width="170" height="580" fill="#94a3b8" stroke="#1e293b" strokeWidth="6" />
          {[30, 170, 310, 450].map((y) => (
            <g key={y}>
              <rect x="18" y={y} width="134" height="115" fill="#cbd5e1" stroke="#1e293b" strokeWidth="4" />
              <rect x="65" y={y + 45} width="40" height="14" rx="4" fill="#475569" />
            </g>
          ))}
        </g>

        {/* Tiled Office Floor */}
        <rect x="0" y="1320" width="1080" height="600" fill="#cbd5e1" stroke="#1e293b" strokeWidth="6" />
        {[0, 180, 360, 540, 720, 900, 1080].map((x) => (
          <line key={x} x1={x} y1="1320" x2={x - 120} y2="1920" stroke="#94a3b8" strokeWidth="3" />
        ))}
        {[1440, 1580, 1740].map((y) => (
          <line key={y} x1="0" y1={y} x2="1080" y2={y} stroke="#94a3b8" strokeWidth="3" />
        ))}

        {/* Background Coworker Desk */}
        <g transform="translate(270, 1020)">
          <rect x="0" y="110" width="250" height="20" fill="#78350f" stroke="#1e293b" strokeWidth="4" />
          <rect x="20" y="130" width="18" height="190" fill="#334155" stroke="#1e293b" strokeWidth="4" />
          <rect x="210" y="130" width="18" height="190" fill="#334155" stroke="#1e293b" strokeWidth="4" />
          <rect x="80" y="35" width="90" height="60" rx="6" fill="#1e293b" />
          <rect x="115" y="95" width="20" height="15" fill="#475569" />
        </g>
      </svg>

      {/* Background Coworker Asking for Help */}
      <div style={{ position: "absolute", left: 265, top: 885 }}>
        <DedaunCharacter
          role="sarjana"
          action="walk"
          facing="right"
          scale={0.56}
        />
      </div>

      {/* Boss / Manager Giving Urgent Task on Right */}
      <div style={{ position: "absolute", left: 740, top: 965 }}>
        <DedaunCharacter
          role="pejabat"
          action="walk"
          facing="left"
          scale={0.66}
        />
      </div>

      {/* Main Protagonist Working at Center Desk */}
      <div style={{ position: "absolute", left: 455, top: 965 }}>
        <DedaunCharacter
          role="perantau"
          action="carry_walk"
          facing="right"
          scale={0.68}
        />
      </div>

      {/* Foreground Main Office Desk with Laptop, Paper Stacks & Coffee */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform="translate(330, 1210)">
          {/* Desk Top & Front Panel */}
          <rect x="0" y="0" width="440" height="28" rx="6" fill="#92400e" stroke="#1e293b" strokeWidth="5" />
          <rect x="16" y="28" width="408" height="175" fill="#b45309" stroke="#1e293b" strokeWidth="5" />
          <rect x="16" y="28" width="22" height="230" fill="#1e293b" />
          <rect x="402" y="28" width="22" height="230" fill="#1e293b" />

          {/* Laptop */}
          <path d="M 160 0 L 290 0 L 275 -85 L 175 -85 Z" fill="#334155" stroke="#1e293b" strokeWidth="5" />
          <circle cx="225" cy="-42" r="10" fill="#f8fafc" />

          {/* Tall Stacks of Files & Folders */}
          <g transform={`translate(25, ${-95 + paperFloat * 0.3})`}>
            <rect x="0" y="65" width="105" height="28" fill="#fef08a" stroke="#1e293b" strokeWidth="4" />
            <rect x="6" y="38" width="100" height="27" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
            <rect x="2" y="10" width="104" height="28" fill="#fca5a5" stroke="#1e293b" strokeWidth="4" />
            <rect x="10" y="-18" width="96" height="28" fill="#bae6fd" stroke="#1e293b" strokeWidth="4" />
          </g>

          {/* Second Stack on Right */}
          <g transform="translate(315, -75)">
            <rect x="0" y="45" width="95" height="28" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
            <rect x="5" y="18" width="90" height="27" fill="#fde047" stroke="#1e293b" strokeWidth="4" />
            <rect x="0" y="-10" width="95" height="28" fill="#bbf7d0" stroke="#1e293b" strokeWidth="4" />
          </g>
        </g>

        {/* Demanding Speech Bubbles Around Protagonist */}
        <g transform={`translate(110, ${690 + bubblePulse}) scale(${popScale})`}>
          <rect x="0" y="0" width="330" height="92" rx="20" fill="#ffffff" stroke="#1e293b" strokeWidth="5" />
          <text x="165" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#dc2626">
            &quot;Tolong bantu handle bagianku!&quot;
          </text>
          <text x="165" y="70" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#475569">
            Ekspektasi Rekan Kerja
          </text>
        </g>

        <g transform={`translate(620, ${720 - bubblePulse}) scale(${popScale})`}>
          <rect x="0" y="0" width="360" height="92" rx="20" fill="#fef2f2" stroke="#dc2626" strokeWidth="5" />
          <text x="180" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#991b1b">
            &quot;Kamu pasti sanggup lembur!&quot;
          </text>
          <text x="180" y="70" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#b91c1c">
            Tuntutan Atasan • Tanpa Henti
          </text>
        </g>

        {/* Protagonist Forced "Sanggup" Reply */}
        <g transform={`translate(370, ${845 + bubblePulse * 0.5})`}>
          <rect x="0" y="0" width="310" height="78" rx="39" fill="#dcfce7" stroke="#15803d" strokeWidth="5" />
          <text x="155" y="47" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#166534">
            &quot;Siap, saya kerjakan...&quot;  smiled
          </text>
        </g>

        {/* Exhausted Battery Meter Badge */}
        <g transform="translate(360, 1500)">
          <rect x="0" y="0" width="360" height="84" rx="18" fill="#1e293b" stroke="#fde047" strokeWidth="4" />
          <text x="180" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#fde047">
            ENERGI TUBUH &amp; PIKIRAN: 18%
          </text>
          <rect x="40" y="48" width="280" height="20" rx="10" fill="#334155" />
          <rect x="40" y="48" width="56" height="20" rx="10" fill="#ef4444" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (355 - 700f | 345f): SORE HARI MENDENGARKAN KELUH KESAH TEMAN
// ============================================================================
const Scene2MendengarKeluhKesahTeman: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame, fps, config: { damping: 14 } });
  const leafDrift = (frame * 2.2) % 600;
  // Background car driving forward right-to-left (headlights on left)
  const carX = interpolate(frame, [0, 345], [1180, -340]);
  const wheelRot = -frame * 12;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fed7aa", overflow: "hidden" }}>
      <HeaderBadge sceneTag="BAB 2 • TEMPAT CURHAT SEMUA ORANG" />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sunsetParkSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fdba74" />
            <stop offset="55%" stopColor="#fed7aa" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
        </defs>

        {/* Warm Afternoon Sky */}
        <rect x="0" y="0" width="1080" height="1180" fill="url(#sunsetParkSky)" />

        {/* Setting Afternoon Sun */}
        <circle cx="840" cy="310" r="88" fill="#fb923c" opacity="0.75" />
        <circle cx="840" cy="310" r="62" fill="#fde047" opacity="0.9" />

        {/* Distant City Silhouette */}
        <g opacity="0.45" fill="#9a3412">
          <rect x="60" y="680" width="110" height="320" />
          <rect x="190" y="610" width="130" height="390" />
          <rect x="340" y="660" width="95" height="340" />
          <rect x="640" y="630" width="120" height="370" />
          <rect x="780" y="690" width="110" height="310" />
        </g>

        {/* Background Street & Passing Car Moving Forward Leftwards */}
        <rect x="0" y="960" width="1080" height="110" fill="#475569" stroke="#1e293b" strokeWidth="4" />
        <line x1="0" y1="1015" x2="1080" y2="1015" stroke="#fde047" strokeWidth="4" strokeDasharray="36 28" />

        <g transform={`translate(${carX}, 915)`}>
          {/* Sedan Facing Left (Moving Leftwards Forward) */}
          <path
            d="M 20 55 L 55 55 L 85 18 L 185 18 L 210 55 L 235 55 C 245 55 250 62 250 72 L 250 92 L 10 92 L 10 68 C 10 60 15 55 20 55 Z"
            fill="#0284c7"
            stroke="#1e293b"
            strokeWidth="5"
          />
          <path d="M 92 26 L 135 26 L 135 52 L 70 52 Z" fill="#bae6fd" stroke="#1e293b" strokeWidth="3" />
          <path d="M 145 26 L 180 26 L 198 52 L 145 52 Z" fill="#bae6fd" stroke="#1e293b" strokeWidth="3" />
          {/* Front Headlight on Left */}
          <rect x="8" y="64" width="12" height="14" rx="4" fill="#fde047" />
          <polygon points="8,70 -65,50 -65,95" fill="#fde047" opacity="0.3" />
          {/* Rear Taillight on Right */}
          <rect x="240" y="64" width="10" height="14" rx="3" fill="#ef4444" />
          {/* Wheels Rotating Forward (Counter-Clockwise for Leftward Travel) */}
          <g transform={`translate(62, 92) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="22" fill="#1e293b" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-14" y1="0" x2="14" y2="0" stroke="#cbd5e1" strokeWidth="3" />
          </g>
          <g transform={`translate(195, 92) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="22" fill="#1e293b" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-14" y1="0" x2="14" y2="0" stroke="#cbd5e1" strokeWidth="3" />
          </g>
        </g>

        {/* Lush Park Lawn & Paved Footpath */}
        <rect x="0" y="1070" width="1080" height="850" fill="#86efac" stroke="#1e293b" strokeWidth="5" />
        <path d="M 0 1260 L 1080 1260 L 1080 1620 L 0 1620 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="5" />

        {/* Big Shady Park Trees */}
        <g transform="translate(140, 480)">
          <rect x="-28" y="260" width="56" height="360" fill="#78350f" stroke="#1e293b" strokeWidth="6" />
          <circle cx="0" cy="200" r="145" fill="#15803d" stroke="#1e293b" strokeWidth="6" />
          <circle cx="-85" cy="250" r="105" fill="#166534" stroke="#1e293b" strokeWidth="6" />
          <circle cx="85" cy="250" r="105" fill="#16a34a" stroke="#1e293b" strokeWidth="6" />
        </g>

        <g transform="translate(940, 520)">
          <rect x="-24" y="240" width="48" height="340" fill="#78350f" stroke="#1e293b" strokeWidth="6" />
          <circle cx="0" cy="190" r="130" fill="#15803d" stroke="#1e293b" strokeWidth="6" />
          <circle cx="-75" cy="240" r="95" fill="#16a34a" stroke="#1e293b" strokeWidth="6" />
        </g>

        {/* Classic Park Street Lamp */}
        <g transform="translate(760, 680)">
          <rect x="-8" y="0" width="16" height="560" fill="#1e293b" />
          <circle cx="0" cy="0" r="34" fill="#fef08a" stroke="#1e293b" strokeWidth="5" />
          <circle cx="0" cy="0" r="65" fill="#fde047" opacity="0.28" />
        </g>

        {/* Wooden Park Bench & Cafe Table */}
        <g transform="translate(210, 1170)">
          <rect x="0" y="0" width="660" height="28" rx="8" fill="#b45309" stroke="#1e293b" strokeWidth="5" />
          <rect x="0" y="38" width="660" height="28" rx="8" fill="#b45309" stroke="#1e293b" strokeWidth="5" />
          <rect x="-15" y="76" width="690" height="32" rx="10" fill="#92400e" stroke="#1e293b" strokeWidth="5" />
          <rect x="35" y="108" width="24" height="120" fill="#1e293b" />
          <rect x="600" y="108" width="24" height="120" fill="#1e293b" />
        </g>

        {/* Falling Autumn Leaves */}
        <circle cx={260 + leafDrift * 0.4} cy={580 + leafDrift} r="9" fill="#ea580c" />
        <circle cx={680 - leafDrift * 0.3} cy={520 + leafDrift * 0.8} r="8" fill="#d97706" />
      </svg>

      {/* Friend 1 Venting Sadness on Left */}
      <div style={{ position: "absolute", left: 195, top: 965 }}>
        <DedaunCharacter
          role="istri_pekerja"
          action="shocked"
          facing="right"
          scale={0.65}
        />
      </div>

      {/* Protagonist Listening Patiently in Center */}
      <div style={{ position: "absolute", left: 430, top: 955 }}>
        <DedaunCharacter
          role="perantau"
          action="idle"
          facing="left"
          scale={0.68}
        />
      </div>

      {/* Friend 2 Waiting to Vent on Right */}
      <div style={{ position: "absolute", left: 660, top: 965 }}>
        <DedaunCharacter
          role="guru_honorer"
          action="walk"
          facing="left"
          scale={0.64}
        />
      </div>

      {/* Curhat & Comfort Bubbles */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform={`translate(75, 730) scale(${cardPop})`}>
          <rect x="0" y="0" width="370" height="110" rx="22" fill="#ffffff" stroke="#1e293b" strokeWidth="5" />
          <text x="185" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#1e293b">
            &quot;Aku capek banget hari ini...&quot;
          </text>
          <text x="185" y="74" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="700" fill="#64748b">
            &quot;Cuma kamu yang ngertiin aku.&quot;
          </text>
        </g>

        <g transform={`translate(610, 750) scale(${cardPop})`}>
          <rect x="0" y="0" width="390" height="105" rx="22" fill="#ffffff" stroke="#1e293b" strokeWidth="5" />
          <text x="195" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#1e293b">
            &quot;Nanti giliranku cerita ya...&quot;
          </text>
          <text x="195" y="74" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="700" fill="#64748b">
            Keluh Kesah Teman Kedua
          </text>
        </g>

        {/* Protagonist Warm Reassurance Bubble */}
        <g transform={`translate(335, 865) scale(${cardPop})`}>
          <rect x="0" y="0" width="410" height="84" rx="42" fill="#fef3c7" stroke="#d97706" strokeWidth="5" />
          <text x="205" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#92400e">
            &quot;Tenang ya, aku dengerin kok...&quot; 🤍
          </text>
          <text x="205" y="66" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="700" fill="#b45309">
            Menenangkan Semua Orang • Menyimpan Lelah Sendiri
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (700 - 1040f | 340f): MALAM HARI DI KAMAR SEPI & CERMIN REFLEKSI
// ============================================================================
const Scene3MalamDiKamarSepi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame, fps, config: { damping: 14 } });
  const starTwinkle = 0.5 + Math.sin(frame * 0.15) * 0.4;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <HeaderBadge sceneTag="BAB 3 • PINTU KAMAR TERTUTUP RAPAT" />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Quiet Night Bedroom Wall */}
        <rect x="0" y="0" width="1080" height="1340" fill="#1e293b" />
        <rect x="0" y="1020" width="1080" height="320" fill="#0f172a" stroke="#334155" strokeWidth="4" />

        {/* Closed Wooden Bedroom Door on Left */}
        <g transform="translate(80, 480)">
          <rect x="0" y="0" width="260" height="860" fill="#78350f" stroke="#020617" strokeWidth="8" />
          <rect x="28" y="40" width="204" height="340" fill="#92400e" stroke="#451a03" strokeWidth="5" />
          <rect x="28" y="420" width="204" height="380" fill="#92400e" stroke="#451a03" strokeWidth="5" />
          {/* Door Handle & Lock */}
          <circle cx="215" cy="430" r="14" fill="#fbbf24" stroke="#020617" strokeWidth="4" />
          <rect x="208" y="455" width="14" height="24" rx="4" fill="#94a3b8" />
        </g>

        {/* Night Window with Crescent Moon & Stars */}
        <g transform="translate(420, 220)">
          <rect x="0" y="0" width="280" height="380" rx="12" fill="#020617" stroke="#475569" strokeWidth="8" />
          <circle cx="200" cy="95" r="42" fill="#fef08a" />
          <circle cx="218" cy="82" r="36" fill="#020617" />
          <circle cx="80" cy="80" r="4" fill="#ffffff" opacity={starTwinkle} />
          <circle cx="120" cy="150" r="5" fill="#ffffff" opacity={1 - starTwinkle * 0.5} />
          <circle cx="70" cy="240" r="4" fill="#ffffff" opacity={starTwinkle} />
          <line x1="140" y1="0" x2="140" y2="380" stroke="#475569" strokeWidth="6" />
          <line x1="0" y1="190" x2="280" y2="190" stroke="#475569" strokeWidth="6" />
        </g>

        {/* Full-Length Wooden Standing Mirror on Right */}
        <g transform="translate(730, 520)">
          <rect x="0" y="0" width="260" height="820" rx="130" fill="#78350f" stroke="#020617" strokeWidth="8" />
          <rect x="22" y="24" width="216" height="772" rx="110" fill="#1e293b" stroke="#94a3b8" strokeWidth="4" />
          {/* Subtle Mirror Glint */}
          <line x1="65" y1="140" x2="145" y2="60" stroke="#64748b" strokeWidth="5" opacity="0.5" />
          <line x1="85" y1="180" x2="185" y2="80" stroke="#64748b" strokeWidth="3" opacity="0.4" />
        </g>

        {/* Warm Wooden Bedroom Floor & Rug */}
        <rect x="0" y="1340" width="1080" height="580" fill="#451a03" stroke="#020617" strokeWidth="6" />
        <ellipse cx="540" cy="1480" rx="360" ry="95" fill="#312e81" stroke="#4338ca" strokeWidth="5" />

        {/* Work Bag Dropped by the Door */}
        <g transform="translate(310, 1290)">
          <rect x="0" y="20" width="95" height="70" rx="10" fill="#92400e" stroke="#020617" strokeWidth="5" />
          <path d="M 28 20 C 28 -5, 67 -5, 67 20" fill="none" stroke="#020617" strokeWidth="5" />
        </g>
      </svg>

      {/* Mirror Reflection of Protagonist (Dimmed Inside Mirror) */}
      <div
        style={{
          position: "absolute",
          left: 745,
          top: 945,
          opacity: 0.48,
          filter: "brightness(0.85)",
        }}
      >
        <DedaunCharacter
          role="perantau"
          action="idle"
          facing="left"
          scale={0.62}
        />
      </div>

      {/* Main Protagonist Standing Quietly Looking at Mirror */}
      <div style={{ position: "absolute", left: 450, top: 960 }}>
        <DedaunCharacter
          role="perantau"
          action="idle"
          facing="right"
          scale={0.68}
        />
      </div>

      {/* Inner Monologue Question Card */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform={`translate(140, 670) scale(${cardPop})`}>
          <rect x="0" y="0" width="800" height="190" rx="28" fill="rgba(15, 23, 42, 0.94)" stroke="#93c5fd" strokeWidth="5" />
          <text x="400" y="56" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="800" fill="#93c5fd">
            KEHENINGAN KAMAR MALAM INI
          </text>
          <text x="400" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="27" fontWeight="900" fill="#ffffff">
            &quot;Seharian aku menanyakan kabar semua orang...&quot;
          </text>
          <text x="400" y="152" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="25" fontWeight="800" fill="#fde047">
            &quot;Tapi kapan terakhir kali aku menanyakan kabarku sendiri?&quot;
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1040 - 1390f | 350f): RASA BERSALAH SAAT REBAHAN & ISTIRAHAT
// ============================================================================
const Scene4RasaBersalahSaatRebahan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cloudPop = spring({ frame, fps, config: { damping: 12 } });
  const floatWave = Math.sin(frame * 0.14) * 8;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <HeaderBadge sceneTag="BAB 4 • RASA BERSALAH SAAT REBAHAN" />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Deep Night Bedroom Wall */}
        <rect x="0" y="0" width="1080" height="1340" fill="#1e1b4b" />
        <rect x="0" y="1340" width="1080" height="580" fill="#31102f" stroke="#020617" strokeWidth="6" />

        {/* Wall Clock Showing 23:45 */}
        <g transform="translate(180, 260)">
          <circle cx="0" cy="0" r="62" fill="#0f172a" stroke="#f87171" strokeWidth="6" />
          <text x="0" y="8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#fca5a5">
            23:45
          </text>
        </g>

        {/* Nightstand & Glowing Smartphone Buzzing */}
        <g transform="translate(110, 1120)">
          <rect x="0" y="0" width="190" height="220" rx="10" fill="#78350f" stroke="#020617" strokeWidth="6" />
          <rect x="20" y="25" width="150" height="75" fill="#92400e" stroke="#020617" strokeWidth="4" />
          {/* Dim Bedside Lamp */}
          <rect x="75" y="-55" width="20" height="55" fill="#cbd5e1" stroke="#020617" strokeWidth="4" />
          <polygon points="35,-55 135,-55 110,-125 60,-125" fill="#fde047" stroke="#020617" strokeWidth="4" />
          {/* Buzzing Phone */}
          <rect x="120" y="-18" width="52" height="16" rx="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="3" />
        </g>

        {/* Detailed Wooden Bed with Headboard, Pillow & Blanket */}
        <g transform="translate(330, 1020)">
          {/* Headboard */}
          <rect x="0" y="0" width="660" height="260" rx="22" fill="#78350f" stroke="#020617" strokeWidth="7" />
          {/* Mattress */}
          <rect x="18" y="170" width="624" height="120" rx="18" fill="#f8fafc" stroke="#020617" strokeWidth="6" />
          {/* Pillows */}
          <rect x="45" y="125" width="170" height="65" rx="25" fill="#e2e8f0" stroke="#020617" strokeWidth="5" />
          <rect x="240" y="125" width="170" height="65" rx="25" fill="#e2e8f0" stroke="#020617" strokeWidth="5" />
          {/* Blanket */}
          <rect x="18" y="210" width="624" height="130" rx="18" fill="#3b82f6" stroke="#020617" strokeWidth="6" />
          {/* Bed Frame Legs */}
          <rect x="28" y="340" width="32" height="80" fill="#451a03" stroke="#020617" strokeWidth="5" />
          <rect x="598" y="340" width="32" height="80" fill="#451a03" stroke="#020617" strokeWidth="5" />
        </g>

        {/* Dark Cloud of Guilt & Overthinking Floating Above Bed */}
        <g transform={`translate(540, ${530 + floatWave}) scale(${cloudPop})`}>
          <ellipse cx="0" cy="0" rx="410" ry="185" fill="#0f172a" stroke="#ef4444" strokeWidth="6" />
          <circle cx="-280" cy="-60" r="95" fill="#0f172a" />
          <circle cx="280" cy="-60" r="95" fill="#0f172a" />
          <circle cx="0" cy="-110" r="120" fill="#0f172a" />

          <text x="0" y="-85" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#f87171">
            PIKIRAN PENUH RASA BERSALAH:
          </text>

          {/* Guilt Thought Cards Inside Cloud */}
          <rect x="-330" y="-45" width="310" height="76" rx="14" fill="#450a0a" stroke="#f87171" strokeWidth="3" />
          <text x="-175" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#fecaca">
            &quot;Orang lain masih kerja keras!&quot;
          </text>

          <rect x="20" y="-45" width="310" height="76" rx="14" fill="#450a0a" stroke="#f87171" strokeWidth="3" />
          <text x="175" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#fecaca">
            &quot;Kok aku malah rebahan?!&quot;
          </text>

          <rect x="-250" y="52" width="500" height="74" rx="16" fill="#7f1d1d" stroke="#fde047" strokeWidth="4" />
          <text x="0" y="97" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#fef08a">
            Seolah Beristirahat Adalah Sebuah Kesalahan
          </text>
        </g>
      </svg>

      {/* Protagonist Sitting by the Bed Feeling Guilty for Resting */}
      <div style={{ position: "absolute", left: 455, top: 890 }}>
        <DedaunCharacter
          role="perantau"
          action="shocked"
          facing="left"
          scale={0.68}
        />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1390 - 1720f | 330f): MELETAKKAN BEBAN & ISTIRAHAT TANPA BERSALAH
// ============================================================================
const Scene5RuangIstirahatTanpaBersalah: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame, fps, config: { damping: 14 } });
  const steamOffset = (frame * 1.8) % 60;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b", overflow: "hidden" }}>
      <HeaderBadge sceneTag="BAB 5 • IZINKAN DIRIMU BERISTIRAHAT" />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Warm Peaceful Bedroom & Balcony View */}
        <rect x="0" y="0" width="1080" height="1340" fill="#1e293b" />
        {/* Warm Lamp Glow Aura */}
        <circle cx="260" cy="980" r="460" fill="#fbbf24" opacity="0.16" />

        {/* Calm Night Window with Curtains */}
        <g transform="translate(560, 220)">
          <rect x="0" y="0" width="420" height="480" rx="16" fill="#0f172a" stroke="#fbbf24" strokeWidth="6" />
          <circle cx="310" cy="110" r="46" fill="#fde68a" />
          <circle cx="110" cy="140" r="4" fill="#ffffff" />
          <circle cx="190" cy="85" r="5" fill="#ffffff" />
          <circle cx="150" cy="240" r="4" fill="#ffffff" />
          {/* Soft Curtains */}
          <path d="M 0 0 Q 75 240 45 480 L 0 480 Z" fill="#fef3c7" opacity="0.85" />
          <path d="M 420 0 Q 345 240 375 480 L 420 480 Z" fill="#fef3c7" opacity="0.85" />
        </g>

        {/* Warm Wooden Floor */}
        <rect x="0" y="1340" width="1080" height="580" fill="#78350f" stroke="#1e293b" strokeWidth="6" />

        {/* Cozy Wooden Table with Steaming Chamomile Tea & Phone Turned Off */}
        <g transform="translate(140, 1140)">
          <rect x="0" y="0" width="420" height="28" rx="8" fill="#d97706" stroke="#1e293b" strokeWidth="5" />
          <rect x="35" y="28" width="26" height="210" fill="#92400e" stroke="#1e293b" strokeWidth="5" />
          <rect x="355" y="28" width="26" height="210" fill="#92400e" stroke="#1e293b" strokeWidth="5" />

          {/* Warm Table Lamp */}
          <rect x="65" y="-70" width="22" height="70" fill="#78350f" stroke="#1e293b" strokeWidth="4" />
          <polygon points="20,-70 130,-70 105,-150 45,-150" fill="#fde047" stroke="#1e293b" strokeWidth="5" />

          {/* Steaming Cup of Warm Tea */}
          <g transform="translate(185, -52)">
            <rect x="0" y="0" width="58" height="52" rx="10" fill="#fef3c7" stroke="#1e293b" strokeWidth="4" />
            <path d="M 58 12 C 76 12, 76 38, 58 38" fill="none" stroke="#1e293b" strokeWidth="4" />
            <path
              d={`M 18 ${-10 - steamOffset} Q 10 ${-28 - steamOffset} 24 ${-44 - steamOffset}`}
              fill="none"
              stroke="#fde68a"
              strokeWidth="4"
              strokeLinecap="round"
              opacity={1 - steamOffset / 60}
            />
            <path
              d={`M 38 ${-6 - steamOffset} Q 46 ${-24 - steamOffset} 32 ${-40 - steamOffset}`}
              fill="none"
              stroke="#fde68a"
              strokeWidth="4"
              strokeLinecap="round"
              opacity={1 - steamOffset / 60}
            />
          </g>

          {/* Smartphone Placed Face-Down (Mode Tenang) */}
          <rect x="285" y="-14" width="90" height="14" rx="6" fill="#334155" stroke="#1e293b" strokeWidth="4" />
        </g>

        {/* Potted Indoor Monstera Plant */}
        <g transform="translate(860, 1080)">
          <polygon points="0,160 110,160 95,260 15,260" fill="#d97706" stroke="#1e293b" strokeWidth="5" />
          <ellipse cx="30" cy="95" rx="45" ry="70" fill="#15803d" stroke="#1e293b" strokeWidth="5" transform="rotate(-20 30 95)" />
          <ellipse cx="80" cy="90" rx="45" ry="75" fill="#16a34a" stroke="#1e293b" strokeWidth="5" transform="rotate(18 80 90)" />
        </g>
      </svg>

      {/* Protagonist Relaxed & Breathing Peacefully */}
      <div style={{ position: "absolute", left: 530, top: 940 }}>
        <DedaunCharacter
          role="tuan_rumah"
          action="proud"
          facing="left"
          scale={0.68}
        />
      </div>

      {/* Self-Permission & Peace Badges */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform={`translate(80, 620) scale(${cardPop})`}>
          <rect x="0" y="0" width="460" height="190" rx="26" fill="#fefce8" stroke="#ca8a04" strokeWidth="5" />
          <text x="230" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#854d0e">
            🌙 MODE TENANG AKTIF
          </text>
          <text x="230" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="800" fill="#15803d">
            ✓ Beban Orang Lain Diletakkan
          </text>
          <text x="230" y="128" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="800" fill="#15803d">
            ✓ Notifikasi Dunia Dimatikan Sejenak
          </text>
          <text x="230" y="164" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="800" fill="#b45309">
            ✓ Istirahat Tanpa Rasa Bersalah
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1720 - 1982f | 262f): MENJADI TEMPAT PULANG BAGI DIRI SENDIRI
// ============================================================================
const Scene6PulangKeDiriSendiri: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame, fps, config: { damping: 14 } });
  const sunGlow = 1 + Math.sin(frame * 0.1) * 0.05;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <HeaderBadge sceneTag="PENUTUP • RUMAH PERTAMAMU ADALAH DIRIMU" />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="morningHomeSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        {/* Warm Morning Sunrise Sky */}
        <rect x="0" y="0" width="1080" height="1260" fill="url(#morningHomeSky)" />

        {/* Golden Morning Sun */}
        <g transform={`translate(540, 390) scale(${sunGlow})`}>
          <circle cx="0" cy="0" r="150" fill="#fde047" opacity="0.35" />
          <circle cx="0" cy="0" r="105" fill="#facc15" opacity="0.75" />
        </g>

        {/* Peaceful Hills & Trees */}
        <path d="M 0 1120 Q 280 940 560 1080 T 1080 1020 L 1080 1320 L 0 1320 Z" fill="#86efac" />
        <path d="M 0 1180 Q 380 1040 740 1160 T 1080 1120 L 1080 1340 L 0 1340 Z" fill="#4ade80" />

        {/* Cozy Home Terrace Floor & Wooden Railing */}
        <rect x="0" y="1300" width="1080" height="620" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />
        <g transform="translate(0, 1130)">
          <rect x="0" y="0" width="1080" height="22" fill="#78350f" stroke="#1e293b" strokeWidth="4" />
          {[60, 180, 300, 420, 540, 660, 780, 900, 1020].map((x) => (
            <rect key={x} x={x} y="22" width="18" height="148" fill="#92400e" stroke="#1e293b" strokeWidth="3" />
          ))}
        </g>

        {/* Flowering Terrace Pots */}
        <g transform="translate(150, 1210)">
          <polygon points="0,60 95,60 80,140 15,140" fill="#c2410c" stroke="#1e293b" strokeWidth="4" />
          <circle cx="48" cy="30" r="42" fill="#16a34a" stroke="#1e293b" strokeWidth="4" />
          <circle cx="32" cy="20" r="12" fill="#f43f5e" />
          <circle cx="64" cy="26" r="12" fill="#fbbf24" />
        </g>

        <g transform="translate(835, 1210)">
          <polygon points="0,60 95,60 80,140 15,140" fill="#c2410c" stroke="#1e293b" strokeWidth="4" />
          <circle cx="48" cy="30" r="42" fill="#16a34a" stroke="#1e293b" strokeWidth="4" />
          <circle cx="35" cy="24" r="12" fill="#fbbf24" />
          <circle cx="66" cy="18" r="12" fill="#f43f5e" />
        </g>
      </svg>

      {/* Protagonist Smiling Warmly at Home with Self */}
      <div style={{ position: "absolute", left: 450, top: 935 }}>
        <DedaunCharacter
          role="tuan_rumah"
          action="laugh"
          facing="right"
          scale={0.68}
        />
      </div>

      {/* Closing Reflection Card */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform={`translate(110, 520) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="860"
            height="240"
            rx="32"
            fill="rgba(254, 250, 224, 0.96)"
            stroke="#1b4332"
            strokeWidth="6"
          />
          <text x="430" y="64" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#2d6a4f">
            🏡 MENJADI TEMPAT PULANG BAGI DIRI SENDIRI
          </text>
          <text x="430" y="122" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="27" fontWeight="900" fill="#1e293b">
            &quot;Sejauh apa pun kamu pergi membahagiakan orang lain,&quot;
          </text>
          <text x="430" y="168" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="26" fontWeight="800" fill="#b45309">
            &quot;Rumah paling pertama yang wajib kamu peluk hangat&quot;
          </text>
          <text x="430" y="210" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="28" fontWeight="900" fill="#15803d">
            &quot;adalah dirimu sendiri.&quot; 🤍
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION
// ============================================================================
export const TempatPulangDiriExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fefae0" }}>
      <Audio src={staticFile("audio/tempat_pulang_diri_narasi.mp3")} />

      <CoverBadge
        label="REFLEKSI KEHIDUPAN"
        title="MENJADI TEMPAT PULANG BAGI DIRI SENDIRI"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark preset="negeri_dongeng" />

      <Series>
        <Series.Sequence durationInFrames={355}>
          <Scene1SibukEkspektasiKerja />
        </Series.Sequence>
        <Series.Sequence durationInFrames={345}>
          <Scene2MendengarKeluhKesahTeman />
        </Series.Sequence>
        <Series.Sequence durationInFrames={340}>
          <Scene3MalamDiKamarSepi />
        </Series.Sequence>
        <Series.Sequence durationInFrames={350}>
          <Scene4RasaBersalahSaatRebahan />
        </Series.Sequence>
        <Series.Sequence durationInFrames={330}>
          <Scene5RuangIstirahatTanpaBersalah />
        </Series.Sequence>
        <Series.Sequence durationInFrames={262}>
          <Scene6PulangKeDiriSendiri />
        </Series.Sequence>
      </Series>

      <DedaunSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
