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
import subtitlesData from "../content/gaji-naik-tenang-hilang/subtitles.json";

export const DURATION_IN_FRAMES = 2185; // 71.64s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// SCENE 1 (0 - 350f | 350f): MASA AWAL BEKERJA — GAJI PAS-PASAN, HATI RINGAN
// ============================================================================
const Scene1MasaAwalGajiPasPasan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  // Bapak riding motorcycle forward (left-to-right) toward his humble home
  const motorX = interpolate(frame, [0, 350], [80, 480], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="humbleAfternoonSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="55%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
        </defs>

        {/* Warm Afternoon Sky */}
        <rect x="0" y="0" width="1080" height="1450" fill="url(#humbleAfternoonSky)" />

        {/* Soft Sun & Drifting Clouds */}
        <circle cx="220" cy="480" r="85" fill="#fde047" opacity="0.65" />
        <g transform={`translate(${Math.sin(frame * 0.02) * 20}, 0)`} opacity="0.85">
          <ellipse cx="320" cy="490" rx="75" ry="28" fill="#ffffff" />
          <ellipse cx="780" cy="460" rx="85" ry="30" fill="#ffffff" />
        </g>

        {/* Distant Green Hills & Trees */}
        <path d="M 0 1280 Q 260 1120 560 1240 T 1080 1190 L 1080 1500 L 0 1500 Z" fill="#86efac" />
        <path d="M 0 1350 Q 380 1240 760 1330 T 1080 1290 L 1080 1520 L 0 1520 Z" fill="#4ade80" />

        {/* Shady Mango Tree Beside the Humble House */}
        <g transform="translate(180, 740)">
          <rect x="-28" y="260" width="56" height="440" fill="#78350f" stroke="#1e293b" strokeWidth="6" />
          <circle cx="0" cy="190" r="145" fill="#15803d" stroke="#1e293b" strokeWidth="6" />
          <circle cx="-85" cy="240" r="105" fill="#166534" stroke="#1e293b" strokeWidth="6" />
          <circle cx="85" cy="240" r="105" fill="#16a34a" stroke="#1e293b" strokeWidth="6" />
        </g>

        {/* Detailed Humble Indonesian Home (Rumah Sederhana / Kontrakan Hangat) */}
        <g transform="translate(520, 820)">
          {/* Terracotta Roof */}
          <polygon
            points="-40,180 240,10 520,180"
            fill="#c2410c"
            stroke="#1e293b"
            strokeWidth="6"
          />
          <polygon
            points="-15,180 240,32 495,180"
            fill="#ea580c"
            stroke="#1e293b"
            strokeWidth="4"
          />
          {/* House Walls */}
          <rect x="0" y="180" width="480" height="440" fill="#fef9c3" stroke="#1e293b" strokeWidth="6" />
          {/* Wooden Front Door */}
          <rect x="70" y="340" width="115" height="280" rx="6" fill="#92400e" stroke="#1e293b" strokeWidth="5" />
          <circle cx="165" cy="480" r="8" fill="#facc15" />
          {/* Warm Lit Wooden Window */}
          <rect x="240" y="320" width="175" height="150" rx="8" fill="#bae6fd" stroke="#1e293b" strokeWidth="5" />
          <line x1="327" y1="320" x2="327" y2="470" stroke="#1e293b" strokeWidth="5" />
          <line x1="240" y1="395" x2="415" y2="395" stroke="#1e293b" strokeWidth="5" />
          {/* Wooden Picket Fence */}
          <rect x="-120" y="530" width="120" height="90" fill="#d97706" stroke="#1e293b" strokeWidth="5" />
        </g>

        {/* Compact Neighborhood Road at Bottom (Y: 1640 to 1920) */}
        <rect x="0" y="1440" width="1080" height="200" fill="#bbf7d0" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1640" width="1080" height="280" fill="#475569" stroke="#1e293b" strokeWidth="6" />
        <line x1="0" y1="1765" x2="1080" y2="1765" stroke="#facc15" strokeWidth="5" strokeDasharray="42 32" />

        {/* Top Info Container Rendered in Foreground Layer (Y=170..385) */}
        <g transform={`translate(70, 170) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="940"
            height="205"
            rx="24"
            fill="rgba(254, 250, 224, 0.96)"
            stroke="#15803d"
            strokeWidth="5"
          />
          <text x="470" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="23" fontWeight="900" fill="#166534">
            🌱 MASA AWAL BEKERJA: HIDUP SEDERHANA &amp; HATI RINGAN
          </text>
          <rect x="55" y="78" width="390" height="95" rx="16" fill="#dcfce7" stroke="#16a34a" strokeWidth="3.5" />
          <text x="250" y="118" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#14532d">
            Gaji: Pas-Pasan (Cukup Makan)
          </text>
          <text x="250" y="150" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#15803d">
            Tanpa Cicilan Besar &amp; Tanpa Gengsi
          </text>

          <rect x="495" y="78" width="390" height="95" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3.5" />
          <text x="690" y="118" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#854d0e">
            Ketenangan Hati: 100% 🤍
          </text>
          <text x="690" y="150" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#a16207">
            Pulang Kerja Langkah Terasa Ringan
          </text>
        </g>
      </svg>

      {/* Wife & Child Welcoming Warmly in Front of the House */}
      <div style={{ position: "absolute", left: 685, top: 1215 }}>
        <DedaunCharacter
          role="istri_pekerja"
          action="laugh"
          facing="left"
          scale={0.64}
        />
      </div>
      <div style={{ position: "absolute", left: 825, top: 1255 }}>
        <DedaunCharacter
          role="murid"
          action="laugh"
          facing="left"
          scale={0.55}
        />
      </div>

      {/* Protagonist Riding Motorcycle Forward (Facing Right) */}
      <div style={{ position: "absolute", left: motorX, top: 1315 }}>
        <DedaunCharacter
          role="bapak_motor"
          action="walk"
          facing="right"
          scale={0.66}
        />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (350 - 690f | 340f): MEJA MAKAN SEDERHANA PENUH TAWA & TIDUR NYENYAK
// ============================================================================
const Scene2MejaMakanDanTidurNyenyak: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  const steamWave = (frame * 1.8) % 50;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Cozy Warm Humble Dining Room Wall */}
        <rect x="0" y="0" width="1080" height="1620" fill="#fde68a" />
        <rect x="0" y="1280" width="1080" height="340" fill="#fcd34d" stroke="#78350f" strokeWidth="5" />

        {/* Night Window Showing Peaceful Moon & Stars (Tidur Nyenyak) */}
        <g transform="translate(95, 520)">
          <rect x="0" y="0" width="320" height="380" rx="14" fill="#0f172a" stroke="#78350f" strokeWidth="8" />
          <circle cx="220" cy="95" r="42" fill="#fef08a" />
          <circle cx="238" cy="82" r="35" fill="#0f172a" />
          <circle cx="85" cy="90" r="4" fill="#ffffff" />
          <circle cx="130" cy="160" r="5" fill="#ffffff" />
          <circle cx="90" cy="240" r="4" fill="#ffffff" />
          <line x1="160" y1="0" x2="160" y2="380" stroke="#78350f" strokeWidth="6" />
          <line x1="0" y1="190" x2="320" y2="190" stroke="#78350f" strokeWidth="6" />
        </g>

        {/* Warm Hanging Dining Lamp */}
        <g transform="translate(540, 420)">
          <line x1="0" y1="0" x2="0" y2="140" stroke="#1e293b" strokeWidth="6" />
          <polygon points="-75,140 75,140 45,90 -45,90" fill="#d97706" stroke="#1e293b" strokeWidth="5" />
          <circle cx="0" cy="180" r="240" fill="#fef08a" opacity="0.25" />
        </g>

        {/* Cozy Bed Corner on Right Showing Peaceful Sleep Symbol */}
        <g transform="translate(680, 560)">
          <rect x="0" y="0" width="310" height="340" rx="18" fill="#fffbeb" stroke="#78350f" strokeWidth="6" />
          <text x="155" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#1e293b">
            🌙 MALAM HARI:
          </text>
          {/* Mini Bed Illustration */}
          <rect x="40" y="140" width="230" height="90" rx="12" fill="#60a5fa" stroke="#1e293b" strokeWidth="4" />
          <rect x="52" y="115" width="75" height="35" rx="10" fill="#ffffff" stroke="#1e293b" strokeWidth="3.5" />
          <text x="155" y="105" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="28" fontWeight="900" fill="#2563eb">
            Zzz... 😴
          </text>
          <text x="155" y="275" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#15803d">
            Langsung Tidur Nyenyak
          </text>
          <text x="155" y="305" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="700" fill="#475569">
            Tanpa Beban Pikiran Esok Hari
          </text>
        </g>

        {/* Compact Tiled Floor at Bottom (Y: 1620 to 1920) */}
        <rect x="0" y="1620" width="1080" height="300" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Top Info Card in Foreground Layer (Y=170..375) */}
        <g transform={`translate(70, 170) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="940"
            height="195"
            rx="24"
            fill="rgba(254, 250, 224, 0.96)"
            stroke="#d97706"
            strokeWidth="5"
          />
          <text x="470" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#92400e">
            🍚 MEJA MAKAN SEDERHANA • PENUH WAKTU &amp; TAWA KELUARGA
          </text>
          <text x="470" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#1e293b">
            &quot;Lauk seadanya terasa nikmat karena pikiran tidak dikejar-kejar beban,&quot;
          </text>
          <text x="470" y="150" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#15803d">
            &quot;dan malamnya bisa tidur lelap sampai pagi.&quot;
          </text>
        </g>
      </svg>

      {/* Family Members Sitting on Chairs BEHIND the Dining Table (Raised to top: 1045 so head, shoulders & torso are above table) */}
      <div style={{ position: "absolute", left: 225, top: 1045 }}>
        <DedaunCharacter
          role="pekerja_harian"
          action="laugh"
          facing="right"
          scale={0.72}
        />
      </div>
      <div style={{ position: "absolute", left: 455, top: 1085 }}>
        <DedaunCharacter
          role="murid"
          action="laugh"
          facing="right"
          scale={0.64}
        />
      </div>
      <div style={{ position: "absolute", left: 665, top: 1045 }}>
        <DedaunCharacter
          role="istri_pekerja"
          action="laugh"
          facing="left"
          scale={0.72}
        />
      </div>

      {/* FOREGROUND WOODEN DINING TABLE (Rendered AFTER DedaunCharacter with Front Modesty Panel so lower bodies are naturally occluded!) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform="translate(180, 1410)">
          {/* Front Modesty Panel / Apron of Dining Table (Covers lower waist/legs behind table) */}
          <rect x="36" y="30" width="648" height="165" fill="#92400e" stroke="#1e293b" strokeWidth="5" />
          <rect x="65" y="52" width="590" height="118" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="4" />
          {/* Table Legs */}
          <rect x="28" y="30" width="30" height="255" fill="#78350f" stroke="#1e293b" strokeWidth="5" />
          <rect x="662" y="30" width="30" height="255" fill="#78350f" stroke="#1e293b" strokeWidth="5" />
          {/* Tabletop */}
          <rect x="0" y="0" width="720" height="32" rx="8" fill="#b45309" stroke="#1e293b" strokeWidth="5" />

          {/* Steaming Rice Bowl in Center */}
          <path d="M 310 0 C 310 -55, 410 -55, 410 0 Z" fill="#ffffff" stroke="#1e293b" strokeWidth="4.5" />
          <path d="M 300 0 L 420 0 L 400 22 L 320 22 Z" fill="#e2e8f0" stroke="#1e293b" strokeWidth="4" />
          {/* Rising Warm Steam */}
          <path
            d={`M 345 ${-55 - steamWave} Q 335 ${-75 - steamWave} 355 ${-92 - steamWave}`}
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
            opacity={1 - steamWave / 50}
          />
          <path
            d={`M 375 ${-50 - steamWave} Q 385 ${-70 - steamWave} 365 ${-88 - steamWave}`}
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
            opacity={1 - steamWave / 50}
          />

          {/* Plates of Tempe Goreng & Sayur */}
          <ellipse cx="180" cy="-4" rx="58" ry="14" fill="#fef08a" stroke="#1e293b" strokeWidth="4" />
          <ellipse cx="540" cy="-4" rx="58" ry="14" fill="#bbf7d0" stroke="#1e293b" strokeWidth="4" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (690 - 1055f | 365f): BERTAHUN-TAHUN KEMUDIAN — GAJI & JABATAN NAIK
// ============================================================================
const Scene3KarierDanGajiMelonjak: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Modern High-Rise Executive Office Interior */}
        <rect x="0" y="0" width="1080" height="1620" fill="#f1f5f9" />

        {/* Floor-to-Ceiling Glass Window with Skyscrapers */}
        <g transform="translate(70, 440)">
          <rect x="0" y="0" width="940" height="720" rx="16" fill="#bae6fd" stroke="#1e293b" strokeWidth="8" />
          {/* High-Rise City Skyline */}
          <rect x="50" y="240" width="130" height="480" fill="#64748b" />
          <rect x="210" y="140" width="160" height="580" fill="#475569" />
          <rect x="400" y="200" width="145" height="520" fill="#64748b" />
          <rect x="580" y="110" width="170" height="610" fill="#334155" />
          <rect x="780" y="220" width="120" height="500" fill="#475569" />
          {/* Window Mullions */}
          <line x1="313" y1="0" x2="313" y2="720" stroke="#1e293b" strokeWidth="7" />
          <line x1="626" y1="0" x2="626" y2="720" stroke="#1e293b" strokeWidth="7" />
          <line x1="0" y1="360" x2="940" y2="360" stroke="#1e293b" strokeWidth="7" />
        </g>

        {/* Salary & Career Growth Chart on Left Wall */}
        <g transform="translate(95, 510)">
          <rect x="0" y="0" width="380" height="250" rx="18" fill="#0f172a" stroke="#22c55e" strokeWidth="5" />
          <text x="190" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#4ade80">
            📈 GRAFIK PENGHASILAN &amp; JABATAN
          </text>
          <polyline
            points="40,200 120,175 200,135 280,85 340,65"
            fill="none"
            stroke="#22c55e"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="340" cy="65" r="10" fill="#fde047" />
          <text x="190" y="228" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#fef08a">
            Saldo Rekening Naik Berkali-kali Lipat!
          </text>
        </g>

        {/* Dream Items Purchased Badge on Right */}
        <g transform="translate(595, 510)">
          <rect x="0" y="0" width="390" height="250" rx="18" fill="#0f172a" stroke="#facc15" strokeWidth="5" />
          <text x="195" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fde047">
            🏆 IMPIAN MULAI TERBELI:
          </text>
          <rect x="35" y="70" width="320" height="65" rx="12" fill="#1e293b" stroke="#38bdf8" strokeWidth="3" />
          <text x="195" y="110" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="800" fill="#ffffff">
            🏠 Rumah Mewah 2 Lantai
          </text>
          <rect x="35" y="152" width="320" height="65" rx="12" fill="#1e293b" stroke="#38bdf8" strokeWidth="3" />
          <text x="195" y="192" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="800" fill="#ffffff">
            🚗 Mobil Baru &amp; Gadget Flagship
          </text>
        </g>

        {/* Compact Polished Office Floor (Y: 1620 to 1920) */}
        <rect x="0" y="1620" width="1080" height="300" fill="#cbd5e1" stroke="#1e293b" strokeWidth="6" />

        {/* Top Info Container Rendered in Foreground Layer (Y=170..375) */}
        <g transform={`translate(70, 170) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="940"
            height="195"
            rx="24"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#facc15"
            strokeWidth="5"
          />
          <text x="470" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#fde047">
            💼 BERTAHUN-TAHUN KEMUDIAN: DOA NAIK GAJI TERKABUL
          </text>
          <text x="470" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#ffffff">
            Jabatan meningkat tinggi, angka di rekening melonjak berkali-kali lipat,
          </text>
          <text x="470" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#4ade80">
            dan barang-barang impian mulai terbeli satu per satu.
          </text>
        </g>
      </svg>

      {/* Executive Protagonist & Staff Behind the Executive Desk (Raised to top: 1045) */}
      <div style={{ position: "absolute", left: 175, top: 1060 }}>
        <DedaunCharacter
          role="sarjana"
          action="idle"
          facing="right"
          scale={0.68}
        />
      </div>
      <div style={{ position: "absolute", left: 445, top: 1040 }}>
        <DedaunCharacter
          role="pejabat"
          action="proud"
          facing="right"
          scale={0.72}
        />
      </div>
      <div style={{ position: "absolute", left: 735, top: 1060 }}>
        <DedaunCharacter
          role="sarjana"
          action="idle"
          facing="left"
          scale={0.68}
        />
      </div>

      {/* FOREGROUND EXECUTIVE DESK (Rendered AFTER DedaunCharacter with Solid Front Modesty Panel so lower bodies are naturally occluded!) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform="translate(270, 1415)">
          {/* Solid Mahogany Front Modesty Panel (Covers waist/legs behind desk) */}
          <rect x="24" y="30" width="492" height="195" fill="#451a03" stroke="#0f172a" strokeWidth="5" />
          <rect x="52" y="54" width="436" height="145" rx="8" fill="#78350f" stroke="#facc15" strokeWidth="3.5" />
          {/* Executive Nameplate on Front of Desk */}
          <rect x="165" y="95" width="210" height="48" rx="8" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="270" y="126" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#facc15">
            MANAGER UTAMA
          </text>
          {/* Desk Side Pillars */}
          <rect x="16" y="30" width="28" height="225" fill="#290f02" stroke="#0f172a" strokeWidth="5" />
          <rect x="496" y="30" width="28" height="225" fill="#290f02" stroke="#0f172a" strokeWidth="5" />
          {/* Desk Top */}
          <rect x="0" y="0" width="540" height="32" rx="8" fill="#92400e" stroke="#0f172a" strokeWidth="5" />
          {/* Dual Monitors / Laptop on Desk */}
          <path d="M 210 0 L 330 0 L 315 -78 L 225 -78 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="4.5" />
          <circle cx="270" cy="-39" r="9" fill="#38bdf8" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1055 - 1460f | 405f): JEBAKAN CICILAN BESAR, TARGET TINGGI & GENGSI
// ============================================================================
const Scene4BebanCicilanDanTarget: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 13 } });
  const floatBill = Math.sin(frame * 0.14) * 7;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e1b4b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Tense Dusk Sky Over Modern Two-Story House & Carport */}
        <rect x="0" y="0" width="1080" height="1620" fill="#1e1b4b" />

        {/* Modern 2-Story House with Mortgage & Car Loan Badges */}
        <g transform="translate(540, 740)">
          <rect x="0" y="0" width="460" height="720" fill="#334155" stroke="#0f172a" strokeWidth="6" />
          <rect x="35" y="45" width="390" height="260" fill="#0f172a" stroke="#38bdf8" strokeWidth="5" />
          <rect x="35" y="360" width="210" height="360" fill="#475569" stroke="#0f172a" strokeWidth="5" />
          {/* Parked New Car in Carport (Facing Left) */}
          <g transform="translate(210, 565)">
            <path
              d="M 15 55 L 45 55 L 75 18 L 185 18 L 210 55 L 235 55 L 235 95 L 10 95 L 10 60 Z"
              fill="#dc2626"
              stroke="#0f172a"
              strokeWidth="5"
            />
            <circle cx="58" cy="95" r="22" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
            <circle cx="190" cy="95" r="22" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
          </g>
        </g>

        {/* Compact Driveway Floor at Bottom (Y: 1620 to 1920) */}
        <rect x="0" y="1620" width="1080" height="300" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        {/* Floating Red Bill & Target Cards Pressing Down */}
        <g transform={`translate(65, ${440 + floatBill}) scale(${cardPop})`}>
          <rect x="0" y="0" width="440" height="130" rx="20" fill="#450a0a" stroke="#ef4444" strokeWidth="5" />
          <text x="220" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fca5a5">
            🏦 CICILAN KPR RUMAH MEWAH
          </text>
          <text x="220" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="800" fill="#fde047">
            Tenor 20 Tahun • Jatuh Tempo Tiap Bulan!
          </text>
        </g>

        <g transform={`translate(65, ${600 - floatBill}) scale(${cardPop})`}>
          <rect x="0" y="0" width="440" height="130" rx="20" fill="#450a0a" stroke="#ef4444" strokeWidth="5" />
          <text x="220" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fca5a5">
            🚗 CICILAN MOBIL &amp; KARTU KREDIT
          </text>
          <text x="220" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="800" fill="#fde047">
            Biaya Gengsi &amp; Gaya Hidup Membengkak
          </text>
        </g>

        <g transform={`translate(65, ${760 + floatBill * 0.7}) scale(${cardPop})`}>
          <rect x="0" y="0" width="440" height="130" rx="20" fill="#0f172a" stroke="#f59e0b" strokeWidth="5" />
          <text x="220" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fde047">
            📊 TEKANAN TARGET KANTOR 300%
          </text>
          <text x="220" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="800" fill="#ffffff">
            Takut Kehilangan Jabatan &amp; Penghasilan
          </text>
        </g>

        {/* Top Info Container Rendered in Foreground Layer (Y=170..375) */}
        <g transform={`translate(70, 170) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="940"
            height="195"
            rx="24"
            fill="rgba(69, 10, 10, 0.96)"
            stroke="#ef4444"
            strokeWidth="5"
          />
          <text x="470" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#fca5a5">
            ⚠️ GAJI NAIK BESAR, TAPI BEBAN HIDUP JAUH LEBIH BERAT
          </text>
          <text x="470" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#ffffff">
            Pikiran kini dipenuhi daftar cicilan rumah &amp; kendaraan,
          </text>
          <text x="470" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#fde047">
            tuntutan target yang makin tinggi, serta gengsi yang menguras energi.
          </text>
        </g>
      </svg>

      {/* Exhausted Protagonist Carrying Heavy Mental Burden */}
      <div style={{ position: "absolute", left: 265, top: 1210 }}>
        <DedaunCharacter
          role="pejabat"
          action="carry_walk"
          facing="right"
          scale={0.68}
        />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1460 - 1835f | 375f): KASUR EMPUK & KAMAR BER-AC TAPI TAK BISA TIDUR
// ============================================================================
const Scene5KasurEmpukTakBisaTidur: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 13 } });
  const notifPulse = Math.sin(frame * 0.25) * 5;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Luxury Master Bedroom Wall at 02:15 AM */}
        <rect x="0" y="0" width="1080" height="1620" fill="#0f172a" />

        {/* Wall-Mounted Split AC Unit Blowing Cold Air */}
        <g transform="translate(110, 440)">
          <rect x="0" y="0" width="280" height="82" rx="14" fill="#f8fafc" stroke="#334155" strokeWidth="5" />
          <rect x="20" y="58" width="240" height="10" rx="4" fill="#38bdf8" />
          <text x="235" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#0284c7">
            18°C ❄️
          </text>
          {/* Cold Air Waves */}
          <path d="M 50 95 Q 35 145 65 185" fill="none" stroke="#bae6fd" strokeWidth="3.5" strokeDasharray="8 6" opacity="0.6" />
          <path d="M 140 95 Q 125 145 155 185" fill="none" stroke="#bae6fd" strokeWidth="3.5" strokeDasharray="8 6" opacity="0.6" />
          <path d="M 230 95 Q 215 145 245 185" fill="none" stroke="#bae6fd" strokeWidth="3.5" strokeDasharray="8 6" opacity="0.6" />
        </g>

        {/* Digital Wall Clock Showing 02:15 AM */}
        <g transform="translate(460, 440)">
          <rect x="0" y="0" width="210" height="82" rx="16" fill="#020617" stroke="#ef4444" strokeWidth="5" />
          <text x="105" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="34" fontWeight="900" fill="#ef4444">
            02:15
          </text>
        </g>

        {/* Luxury King-Size Plush Bed with Tufted Headboard */}
        <g transform="translate(360, 1080)">
          <rect x="0" y="0" width="640" height="290" rx="24" fill="#334155" stroke="#020617" strokeWidth="6" />
          <rect x="20" y="175" width="600" height="140" rx="22" fill="#f8fafc" stroke="#020617" strokeWidth="6" />
          <rect x="48" y="125" width="190" height="70" rx="26" fill="#e2e8f0" stroke="#020617" strokeWidth="5" />
          <rect x="260" y="125" width="190" height="70" rx="26" fill="#e2e8f0" stroke="#020617" strokeWidth="5" />
          <rect x="20" y="230" width="600" height="150" rx="22" fill="#1e3a8a" stroke="#020617" strokeWidth="6" />
        </g>

        {/* Compact Marble Bedroom Floor (Y: 1620 to 1920) */}
        <rect x="0" y="1620" width="1080" height="300" fill="#1e293b" stroke="#020617" strokeWidth="6" />

        {/* Midnight Work Notifications & Anxiety Bubbles */}
        <g transform={`translate(80, ${660 + notifPulse}) scale(${cardPop})`}>
          <rect x="0" y="0" width="460" height="120" rx="20" fill="#450a0a" stroke="#ef4444" strokeWidth="5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fca5a5">
            📱 GRUP KANTOR (02:14 WIB):
          </text>
          <text x="230" y="86" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="800" fill="#ffffff">
            &quot;Revisi laporan harus siap jam 7 pagi!&quot;
          </text>
        </g>

        <g transform={`translate(560, ${660 - notifPulse}) scale(${cardPop})`}>
          <rect x="0" y="0" width="440" height="120" rx="20" fill="#1e1b4b" stroke="#38bdf8" strokeWidth="5" />
          <text x="220" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#93c5fd">
            💭 CEMAS &amp; INSOMNIA:
          </text>
          <text x="220" y="86" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="800" fill="#fde047">
            &quot;Kasur makin empuk, tapi mata sulit terpejam...&quot;
          </text>
        </g>

        {/* Top Info Container Rendered in Foreground Layer (Y=170..375) */}
        <g transform={`translate(70, 170) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="940"
            height="195"
            rx="24"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#38bdf8"
            strokeWidth="5"
          />
          <text x="470" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#38bdf8">
            ❄️ IRONI KAMAR MEWAH: KEHILANGAN TIDUR NYENYAK
          </text>
          <text x="470" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#ffffff">
            Di atas kasur yang jauh lebih empuk dan kamar ber-AC yang mewah,
          </text>
          <text x="470" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#fca5a5">
            waktu istirahat justru habis direnggut cemas dan pesan pekerjaan tengah malam.
          </text>
        </g>
      </svg>

      {/* Awake & Anxious Protagonist Behind Work Desk / Nightstand (Raised to top: 1045) */}
      <div style={{ position: "absolute", left: 150, top: 1045 }}>
        <DedaunCharacter
          role="perantau"
          action="shocked"
          facing="right"
          scale={0.72}
        />
      </div>

      {/* FOREGROUND BEDROOM WORK DESK WITH GLOWING LAPTOP & PHONE (Rendered AFTER DedaunCharacter with Front Modesty Panel) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform="translate(85, 1415)">
          <rect x="20" y="28" width="320" height="175" fill="#334155" stroke="#020617" strokeWidth="5" />
          <rect x="14" y="28" width="24" height="215" fill="#1e293b" stroke="#020617" strokeWidth="4" />
          <rect x="322" y="28" width="24" height="215" fill="#1e293b" stroke="#020617" strokeWidth="4" />
          <rect x="0" y="0" width="360" height="28" rx="6" fill="#475569" stroke="#020617" strokeWidth="5" />
          {/* Glowing Laptop & Buzzing Smartphone */}
          <path d="M 110 0 L 235 0 L 220 -75 L 125 -75 Z" fill="#38bdf8" stroke="#020617" strokeWidth="4.5" />
          <rect x="265" y="-16" width="58" height="16" rx="5" fill="#ef4444" stroke="#fef08a" strokeWidth="3" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1835 - 2185f | 350f): REFLEKSI — KEMEWAHAN TERMAHAL ADALAH HATI YANG CUKUP & TENANG
// ============================================================================
const Scene6RefleksiHatiYangCukup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  const sunPulse = 1 + Math.sin(frame * 0.1) * 0.04;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="peacefulMorningSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        {/* Peaceful Morning Sky */}
        <rect x="0" y="0" width="1080" height="1620" fill="url(#peacefulMorningSky)" />

        {/* Warm Morning Sun */}
        <g transform={`translate(540, 560) scale(${sunPulse})`}>
          <circle cx="0" cy="0" r="145" fill="#fde047" opacity="0.35" />
          <circle cx="0" cy="0" r="98" fill="#facc15" opacity="0.75" />
        </g>

        {/* Green Hills & Garden Trees */}
        <path d="M 0 1320 Q 280 1150 560 1280 T 1080 1220 L 1080 1620 L 0 1620 Z" fill="#86efac" />
        <path d="M 0 1400 Q 380 1270 760 1370 T 1080 1330 L 1080 1620 L 0 1620 Z" fill="#4ade80" />

        {/* Compact Wooden Garden Terrace Floor (Y: 1620 to 1920) */}
        <rect x="0" y="1620" width="1080" height="300" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Top Closing Reflection Card Rendered in Foreground Layer (Y=170..415) */}
        <g transform={`translate(65, 170) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="950"
            height="235"
            rx="28"
            fill="rgba(254, 250, 224, 0.97)"
            stroke="#15803d"
            strokeWidth="6"
          />
          <text x="475" y="56" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#166534">
            🌿 KEMEWAHAN PALING MAHAL DALAM HIDUP
          </text>
          <text x="475" y="110" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="23" fontWeight="800" fill="#1e293b">
            &quot;Bukanlah seberapa besar angka gaji yang terus kita kejar,&quot;
          </text>
          <text x="475" y="156" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#b45309">
            &quot;melainkan hati yang merasa cukup, pikiran yang tenang,&quot;
          </text>
          <text x="475" y="200" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="25" fontWeight="900" fill="#15803d">
            &quot;dan waktu hangat bersama orang-orang tersayang.&quot; 🤍
          </text>
        </g>
      </svg>

      {/* Family Gathered Warmly BEHIND the Garden Tea Table (Raised to top: 1045) */}
      <div style={{ position: "absolute", left: 235, top: 1045 }}>
        <DedaunCharacter
          role="tuan_rumah"
          action="laugh"
          facing="right"
          scale={0.72}
        />
      </div>
      <div style={{ position: "absolute", left: 460, top: 1085 }}>
        <DedaunCharacter
          role="murid"
          action="laugh"
          facing="right"
          scale={0.64}
        />
      </div>
      <div style={{ position: "absolute", left: 665, top: 1045 }}>
        <DedaunCharacter
          role="istri_pekerja"
          action="laugh"
          facing="left"
          scale={0.72}
        />
      </div>

      {/* FOREGROUND GARDEN TEA TABLE (Rendered AFTER DedaunCharacter with Front Modesty Panel so lower bodies are naturally occluded!) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform="translate(210, 1415)">
          <rect x="34" y="28" width="592" height="160" fill="#92400e" stroke="#1e293b" strokeWidth="5" />
          <rect x="60" y="48" width="540" height="115" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="4" />
          <rect x="26" y="28" width="28" height="245" fill="#78350f" stroke="#1e293b" strokeWidth="5" />
          <rect x="606" y="28" width="28" height="245" fill="#78350f" stroke="#1e293b" strokeWidth="5" />
          <rect x="0" y="0" width="660" height="30" rx="8" fill="#b45309" stroke="#1e293b" strokeWidth="5" />
          {/* Warm Teapot & Cups */}
          <ellipse cx="330" cy="-22" rx="42" ry="28" fill="#fef08a" stroke="#1e293b" strokeWidth="4" />
          <rect x="210" y="-26" width="38" height="26" rx="6" fill="#ffffff" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="415" y="-26" width="38" height="26" rx="6" fill="#ffffff" stroke="#1e293b" strokeWidth="3.5" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: GAJI NAIK TAPI RASA TENANGNYA HILANG (DEDAUN STYLE)
// ============================================================================
export const GajiNaikTenangHilangExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fefae0" }}>
      <Audio src={staticFile("audio/gaji_naik_tenang_hilang_narasi.mp3")} />

      <CoverBadge
        label="REFLEKSI KEHIDUPAN"
        title="GAJI NAIK, TAPI RASA TENANGNYA HILANG"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark preset="negeri_dongeng" />

      <Series>
        <Series.Sequence durationInFrames={350}>
          <Scene1MasaAwalGajiPasPasan />
        </Series.Sequence>
        <Series.Sequence durationInFrames={340}>
          <Scene2MejaMakanDanTidurNyenyak />
        </Series.Sequence>
        <Series.Sequence durationInFrames={365}>
          <Scene3KarierDanGajiMelonjak />
        </Series.Sequence>
        <Series.Sequence durationInFrames={405}>
          <Scene4BebanCicilanDanTarget />
        </Series.Sequence>
        <Series.Sequence durationInFrames={375}>
          <Scene5KasurEmpukTakBisaTidur />
        </Series.Sequence>
        <Series.Sequence durationInFrames={350}>
          <Scene6RefleksiHatiYangCukup />
        </Series.Sequence>
      </Series>

      <DedaunSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
