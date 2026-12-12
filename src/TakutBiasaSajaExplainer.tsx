import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  DedaunCharacter,
  DedaunForegroundDesk,
  DedaunForwardBus,
  DedaunSceneShell,
  DedaunTopInfoCard,
  SceneSfxCue,
  VehicleSfxCue,
} from "./components/dedaun";
import type { WordCue } from "./components/dedaun/DedaunSubtitle";
import subtitleData from "../content/takut-biasa-saja/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 353; // 0..353
const SCENE_2_START = 353;
const SCENE_2_DUR = 333; // 353..686
const SCENE_3_START = 686;
const SCENE_3_DUR = 323; // 686..1009
const SCENE_4_START = 1009;
const SCENE_4_DUR = 354; // 1009..1363
const SCENE_5_START = 1363;
const SCENE_5_DUR = 366; // 1363..1729
const SCENE_6_START = 1729;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1729..2052

// ----------------------------------------------------------------------------
// SHARED LIVING HOME BEDROOM BACKDROP (NIGHT QUIET VS MORNING SUNRISE)
// ----------------------------------------------------------------------------
const LivingBedroomBackdrop: React.FC<{
  morningMode?: boolean;
  curtainOpen?: number;
  clockText?: string;
  showBedRight?: boolean;
}> = ({
  morningMode = false,
  curtainOpen = 0.2,
  clockText = "23:30",
  showBedRight = false,
}) => {
  const frame = useCurrentFrame();
  const busX = ((frame * 3.8 + 180) % 1300) - 220;
  const wheelRot = frame * 6;
  const curtainShift = interpolate(curtainOpen, [0, 1], [18, 125]);

  return (
    <g>
      <defs>
        <linearGradient id="tbsWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={morningMode ? "#fef3c7" : "#1e293b"} />
          <stop offset="100%" stopColor={morningMode ? "#fde68a" : "#334155"} />
        </linearGradient>
        <linearGradient id="tbsWinSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={morningMode ? "#38bdf8" : "#090d16"} />
          <stop offset="100%" stopColor={morningMode ? "#fef08a" : "#1e293b"} />
        </linearGradient>
        <linearGradient id="tbsSunBeam" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Main Interior Wall */}
      <rect x="0" y="0" width="1080" height="1450" fill="url(#tbsWall)" />
      {/* Wainscoting Lower Wood Trim */}
      <rect
        x="0"
        y="1260"
        width="1080"
        height="190"
        fill={morningMode ? "#d97706" : "#1e293b"}
        opacity={morningMode ? 0.25 : 0.65}
      />
      <line
        x1="0"
        y1="1260"
        x2="1080"
        y2="1260"
        stroke={morningMode ? "#b45309" : "#475569"}
        strokeWidth="4"
      />

      {/* Bedroom Wooden Plank Floor */}
      <rect
        x="0"
        y="1450"
        width="1080"
        height="470"
        fill={morningMode ? "#b45309" : "#292524"}
      />
      {[1535, 1630, 1735, 1840].map((fy) => (
        <line
          key={`fl-${fy}`}
          x1="0"
          y1={fy}
          x2="1080"
          y2={fy}
          stroke="rgba(15, 23, 42, 0.28)"
          strokeWidth="3"
        />
      ))}

      {/* Tall Bedroom Window Overlooking Neighborhood & Moon / Morning Sky */}
      <g transform="translate(595, 650)">
        <defs>
          <clipPath id="tbsWinClip">
            <rect x="0" y="0" width="380" height="410" rx="8" />
          </clipPath>
        </defs>
        <rect x="0" y="0" width="380" height="410" rx="8" fill="url(#tbsWinSky)" stroke="#475569" strokeWidth="10" />

        {/* Sky Elements Inside Window */}
        {morningMode ? (
          <g clipPath="url(#tbsWinClip)">
            <circle cx="295" cy="95" r="46" fill="#fef08a" />
            <circle cx="95" cy="365" r="78" fill="#16a34a" />
            <circle cx="215" cy="380" r="64" fill="#15803d" />
          </g>
        ) : (
          <g clipPath="url(#tbsWinClip)">
            <circle cx="285" cy="82" r="28" fill="#fef08a" />
            <circle cx="298" cy="74" r="24" fill="#090d16" />
            {[
              [65, 58],
              [145, 92],
              [215, 48],
              [95, 145],
            ].map(([sx, sy], i) => (
              <circle key={`st-${i}`} cx={sx} cy={sy} r="3" fill="#e2e8f0" />
            ))}
            {/* City Rooftops & Distant Night Shuttle */}
            <rect x="18" y="255" width="95" height="145" fill="#1e293b" />
            <rect x="135" y="220" width="110" height="180" fill="#0f172a" />
            <rect x="260" y="275" width="98" height="125" fill="#1e293b" />
            <rect x="40" y="280" width="22" height="28" fill="#fde047" opacity="0.6" />
            <rect x="165" y="255" width="26" height="30" fill="#fde047" opacity="0.45" />
            <g transform="scale(0.28)">
              <DedaunForwardBus x={busX + 180} y={1330} wheelRot={wheelRot} bodyFill="#0284c7" bannerText="MALAM" />
            </g>
          </g>
        )}

        {/* Window Cross Mullions */}
        <line x1="190" y1="0" x2="190" y2="410" stroke="#475569" strokeWidth="8" />
        <line x1="0" y1="205" x2="380" y2="205" stroke="#475569" strokeWidth="8" />

        {/* Sliding Fabric Curtains */}
        <rect
          x="6"
          y="6"
          width={Math.max(46, 175 - curtainShift)}
          height="398"
          fill={morningMode ? "#fbbf24" : "#334155"}
          opacity="0.92"
        />
        <rect
          x={374 - Math.max(46, 175 - curtainShift)}
          y="6"
          width={Math.max(46, 175 - curtainShift)}
          height="398"
          fill={morningMode ? "#fbbf24" : "#334155"}
          opacity="0.92"
        />
      </g>

      {/* Morning Sunlight Beam Flooding Bedroom Floor */}
      {morningMode && curtainOpen > 0.35 && (
        <polygon
          points="595,660 975,660 540,1640 85,1640"
          fill="url(#tbsSunBeam)"
          opacity={curtainOpen}
        />
      )}

      {/* Wall Bookshelf + Potted Plant (Left) */}
      <g transform="translate(88, 690)">
        <rect x="0" y="0" width="240" height="24" rx="5" fill="#78350f" />
        <rect x="24" y="-76" width="26" height="76" rx="3" fill="#dc2626" />
        <rect x="54" y="-88" width="24" height="88" rx="3" fill="#2563eb" />
        <rect x="82" y="-68" width="28" height="68" rx="3" fill="#16a34a" />
        {/* Small Terracotta Plant */}
        <polygon points="155,-46 205,-46 196,0 164,0" fill="#c2410c" />
        <ellipse cx="170" cy="-64" rx="18" ry="26" fill="#22c55e" />
        <ellipse cx="192" cy="-58" rx="16" ry="22" fill="#15803d" />
      </g>

      {/* Digital / Analog Bedroom Clock */}
      <g transform="translate(425, 745)">
        <circle cx="0" cy="0" r="46" fill={morningMode ? "#ffffff" : "#0f172a"} stroke="#94a3b8" strokeWidth="6" />
        <text
          x="0"
          y="8"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans"
          fontSize="20"
          fontWeight="900"
          fill={morningMode ? "#0f172a" : "#38bdf8"}
        >
          {clockText}
        </text>
      </g>

      {/* Optional Neatly Made Warm Bed on Right Side (Scene 6 Peaceful Night) */}
      {showBedRight && (
        <g transform="translate(690, 1215)">
          <rect x="0" y="75" width="335" height="165" rx="12" fill="#78350f" stroke="#451a03" strokeWidth="4" />
          <rect x="18" y="45" width="300" height="72" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
          <rect x="95" y="45" width="225" height="92" rx="14" fill="#0d9488" />
          <ellipse cx="58" cy="36" rx="34" ry="18" fill="#fef3c7" stroke="#e2e8f0" strokeWidth="2.5" />
        </g>
      )}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: MALAM HENING DI KAMAR & CAHAYA BIRU LAYAR PONSEL
// ----------------------------------------------------------------------------
const Scene1NightPhoneGlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed pop-in until frame 58 so CoverBadge landing zone stays clean
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const pingFloat = (frame * 1.4) % 90;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <LivingBedroomBackdrop clockText="23:42" />
      </svg>

      {/* Young Adult Sitting Behind Study Desk Looking at Glowing Phone (Natural Occlusion: top=1045) */}
      <div style={{ position: "absolute", left: 265, top: 1045 }}>
        <DedaunCharacter role="sarjana" scale={0.72} facing="right" action="idle" hideProps />
      </div>

      {/* Foreground Study Desk + Z-Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={225}
          width={585}
          tableY={1435}
          bodyFill="#92400e"
          panelFill="#78350f"
          trimFill="#fbbf24"
        >
          {/* Glowing Smartphone + Warm Desk Lamp + Coffee Mug Relative to Desk (225, 1435) */}
          <g>
            {/* Phone Casting Blue Screen Glow Cone Toward Face */}
            <polygon points="260,-58 100,-280 225,-305 285,-62" fill="#38bdf8" opacity="0.22" />
            <rect x="252" y="-70" width="38" height="62" rx="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="3.5" />
            <rect x="257" y="-63" width="28" height="46" rx="4" fill="#38bdf8" />

            {/* Floating Social Feed Reactions Rising Upward */}
            <g transform={`translate(272, ${-115 - pingFloat})`} opacity={1 - pingFloat / 90}>
              <rect x="-42" y="-18" width="84" height="32" rx="14" fill="#fef2f2" stroke="#ef4444" strokeWidth="2.5" />
              <text x="0" y="4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#dc2626">
                ♥ 9.8K
              </text>
            </g>

            {/* Warm Desk Lamp & Ceramic Mug */}
            <rect x="430" y="-26" width="44" height="18" rx="4" fill="#475569" />
            <path d="M 452 -26 L 465 -114 L 410 -134" fill="none" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
            <polygon points="377,-126 440,-152 427,-106" fill="#facc15" />
            <rect x="65" y="-42" width="34" height="38" rx="6" fill="#f8fafc" stroke="#475569" strokeWidth="2.5" />
          </g>
        </DedaunForegroundDesk>

        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <DedaunTopInfoCard
            title="MALAM SUNYI DI DEPAN LAYAR"
            line1="Cahaya biru ponsel menyala hingga larut malam"
            line2="Jemari terus menggulir kabar pencapaian orang lain"
            line3="Refleksi Kehidupan • Era Media Sosial"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: STANDAR SEMU — LIBURAN ESTETIK, KARIER MUDA & BARANG TREN
// ----------------------------------------------------------------------------
const Scene2SocialStandards: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const bobA = Math.sin(frame * 0.09) * 8;
  const bobB = Math.cos(frame * 0.11) * 9;
  const bobC = Math.sin(frame * 0.1 + 1.4) * 8;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <LivingBedroomBackdrop clockText="00:15" />

        {/* Three Floating Timeline Dream/Pressure Bubbles Emerging Above Character */}
        {/* Bubble 1: Aesthetic Vacation */}
        <g transform={`translate(215, ${765 + bobA})`}>
          <ellipse cx="0" cy="0" rx="155" ry="105" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="4" />
          <circle cx="0" cy="-38" r="24" fill="#fef08a" />
          <path d="M -70 -4 Q 0 -24 70 -4 L 70 18 L -70 18 Z" fill="#0ea5e9" />
          <text x="0" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#ffffff">
            LIBURAN ESTETIK
          </text>
          <text x="0" y="72" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#38bdf8">
            Pantai &amp; Hotel Mewah
          </text>
        </g>

        {/* Bubble 2: Brilliant Career at Young Age */}
        <g transform={`translate(540, ${615 + bobB})`}>
          <ellipse cx="0" cy="0" rx="165" ry="110" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="4" />
          {/* Golden Trophy Icon */}
          <path d="M -26 -58 L 26 -58 L 16 -22 L -16 -22 Z" fill="#facc15" />
          <rect x="-6" y="-22" width="12" height="16" fill="#eab308" />
          <rect x="-20" y="-6" width="40" height="10" rx="3" fill="#ca8a04" />
          <text x="0" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#ffffff">
            KARIER CEMERLANG
          </text>
          <text x="0" y="58" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#fde047">
            Sukses Besar Usia Muda
          </text>
        </g>

        {/* Bubble 3: Trendy Luxury Goods */}
        <g transform={`translate(865, ${765 + bobC})`}>
          <ellipse cx="0" cy="0" rx="155" ry="105" fill="rgba(15, 23, 42, 0.92)" stroke="#f472b6" strokeWidth="4" />
          {/* Shopping Bag Icon */}
          <rect x="-26" y="-48" width="52" height="48" rx="6" fill="#ec4899" stroke="#fbcfe8" strokeWidth="2.5" />
          <path d="M -14 -48 Q 0 -70 14 -48" fill="none" stroke="#fbcfe8" strokeWidth="4" />
          <text x="0" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#ffffff">
            BARANG TREN
          </text>
          <text x="0" y="58" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#f9a8d4">
            Serba Baru &amp; Bergengsi
          </text>
        </g>
      </svg>

      {/* Protagonist Sitting Behind Desk Overwhelmed by Comparison */}
      <div style={{ position: "absolute", left: 410, top: 1045 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="left" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={270}
          width={540}
          tableY={1435}
          bodyFill="#92400e"
          panelFill="#78350f"
          trimFill="#fbbf24"
        >
          <g>
            <rect x="225" y="-65" width="40" height="58" rx="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="3.5" />
            <polygon points="225,-65 -85,-565 635,-565 265,-65" fill="#38bdf8" opacity="0.09" />
          </g>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="TEKANAN HARUS TERLIHAT LUAR BIASA"
          line1="Seolah hidup baru bernilai bila layak diunggah"
          line2="Liburan estetik, karier muda, hingga barang tren"
          line3="Semua menuntut validasi tanpa henti"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: TEKANAN BATIN & SETIAP ORANG PUNYA GARIS WAKTU BERBEDA
// ----------------------------------------------------------------------------
const Scene3DifferentTimelines: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const pathReveal = interpolate(frame, [45, 230], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <LivingBedroomBackdrop clockText="01:10" />

        {/* Wall Framed Gentle Reminder Art Showing Three Blooming Plants on Different Schedules */}
        <g transform="translate(510, 565)">
          <rect x="0" y="0" width="490" height="390" rx="16" fill="rgba(15, 23, 42, 0.9)" stroke="#4ade80" strokeWidth="3.5" />
          <text x="245" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#4ade80">
            SETIAP ORANG TUMBUH DI WAKTUNYA SENDIRI
          </text>

          {[
            { y: 120, pct: 0.92, col: "#38bdf8", label: "Garis Waktu A • Cepat Melaju" },
            { y: 205, pct: 0.65, col: "#facc15", label: "Garis Waktu B • Stabil Pelan" },
            { y: 290, pct: 0.48, col: "#4ade80", label: "Garis Waktu C • Tenang & Berakar" },
          ].map((row, idx) => {
            const prog = Math.min(1, pathReveal * (1 + idx * 0.12)) * row.pct;
            return (
              <g key={`tl-${idx}`} transform={`translate(38, ${row.y})`}>
                <text x="0" y="-12" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#e2e8f0">
                  {row.label}
                </text>
                <rect x="0" y="0" width="414" height="22" rx="11" fill="#1e293b" />
                <rect x="0" y="0" width={414 * prog} height="22" rx="11" fill={row.col} />
                <circle cx={414 * prog} cy="11" r="13" fill={row.col} stroke="#0f172a" strokeWidth="3" />
              </g>
            );
          })}
        </g>
      </svg>

      {/* Tired Young Adult at Late-Night Desk */}
      <div style={{ position: "absolute", left: 105, top: 1045 }}>
        <DedaunCharacter role="sarjana" scale={0.72} facing="right" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={65}
          width={420}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#d97706"
        >
          {/* Two Coffee Cups + Open Laptop Relative to Desk (65, 1435) */}
          <g>
            <polygon points="210,-7 315,-7 330,-63 227,-63" fill="#475569" stroke="#0f172a" strokeWidth="3" />
            <rect x="70" y="-42" width="32" height="36" rx="5" fill="#fef3c7" />
            <rect x="115" y="-38" width="32" height="32" rx="5" fill="#fde68a" />
          </g>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="TERTINGGAL ATAU BEDA GARIS WAKTU?"
          line1="Tekanan batin menumpuk saat terus membandingkan diri"
          line2="Padahal setiap hidup berjalan di ritme masing-masing"
          line3="Tidak semua harus seragam & serba cepat"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: MENARUH PONSEL TERBALIK & MEMBUKA TIRAI PAGI CERAH
// ----------------------------------------------------------------------------
const Scene4PhoneDownMorningSun: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const curtainOpen = interpolate(frame, [45, 220], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <LivingBedroomBackdrop morningMode={true} curtainOpen={curtainOpen} clockText="06:15" />
      </svg>

      {/* Relieved Protagonist Greeting Morning Sunlight Behind Desk */}
      <div style={{ position: "absolute", left: 325, top: 1045 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={235}
          width={560}
          tableY={1435}
          bodyFill="#b45309"
          panelFill="#92400e"
          trimFill="#fcd34d"
        >
          {/* Smartphone Placed Face-Down (Screen Dark & Silent) + Warm Morning Tea Relative to Desk (235, 1435) */}
          <g>
            <rect x="225" y="-20" width="84" height="14" rx="5" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
            <circle cx="250" cy="-13" r="3" fill="#64748b" />
            <rect x="210" y="-82" width="118" height="34" rx="12" fill="#ecfdf5" stroke="#16a34a" strokeWidth="2.5" />
            <text x="269" y="-60" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#15803d">
              MODE TENANG ✓
            </text>
            {/* Warm Tea Cup */}
            <rect x="95" y="-42" width="38" height="36" rx="7" fill="#fef3c7" stroke="#78350f" strokeWidth="2.5" />
          </g>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="REHAT DARI BISING NOTIFIKASI"
          line1="Ponsel diletakkan terbalik agar pikiran bernapas lega"
          line2="Tirai jendela dibuka menyambut sinar mentari pagi"
          line3="Damai dimulai saat kita berhenti membandingkan"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: MEJA MAKAN KELUARGA & SYUKUR HIDUP YANG CUKUP
// ----------------------------------------------------------------------------
const Scene5FamilyDiningWarmth: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const steamLift = (frame * 1.1) % 38;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="dinWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffbeb" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        </defs>

        {/* Warm Sunlit Family Dining Room */}
        <rect x="0" y="0" width="1080" height="1450" fill="url(#dinWall)" />
        <rect x="0" y="1450" width="1080" height="470" fill="#d97706" />

        {/* Kitchen Window & Warm Pendant Lamp */}
        <g transform="translate(360, 625)">
          <rect x="0" y="0" width="360" height="295" rx="10" fill="#bae6fd" stroke="#92400e" strokeWidth="10" />
          <circle cx="85" cy="235" r="70" fill="#22c55e" />
          <circle cx="265" cy="245" r="65" fill="#16a34a" />
          <line x1="180" y1="0" x2="180" y2="295" stroke="#92400e" strokeWidth="8" />
          <line x1="0" y1="148" x2="360" y2="148" stroke="#92400e" strokeWidth="8" />
        </g>

        <line x1="540" y1="450" x2="540" y2="695" stroke="#78350f" strokeWidth="5" />
        <polygon points="485,735 595,735 568,695 512,695" fill="#ea580c" stroke="#7c2d12" strokeWidth="3" />
        <circle cx="540" cy="740" r="14" fill="#fef08a" />
      </svg>

      {/* Family Seated Behind Dining Table (Natural Occlusion: rendered BEFORE DedaunForegroundDesk, top=1045, scale=0.72) */}
      <div style={{ position: "absolute", left: 155, top: 1045 }}>
        <DedaunCharacter role="bapak_motor" scale={0.72} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 410, top: 1045 }}>
        <DedaunCharacter role="sarjana" scale={0.72} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 665, top: 1045 }}>
        <DedaunCharacter role="ibu_warung" scale={0.72} facing="left" action="laugh" hideProps />
      </div>

      {/* Wide Family Dining Table + Z-Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={125}
          width={830}
          tableY={1435}
          bodyFill="#9a3412"
          panelFill="#7c2d12"
          trimFill="#fdba74"
        >
          {/* Steaming Warm Rice Bowl, Home-Cooked Dish Platter & Tea Cups Relative to Desk (125, 1435) */}
          <g>
            {/* Central Steaming Rice Bowl */}
            <path d="M 363 -42 Q 415 10 467 -42 Z" fill="#f8fafc" stroke="#475569" strokeWidth="3" />
            <path d="M 373 -42 Q 415 -72 457 -42 Z" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
            {[-14, 0, 14].map((sx, idx) => (
              <path
                key={`stm-${idx}`}
                d={`M ${415 + sx} ${-72 - steamLift} Q ${421 + sx} ${-89 - steamLift} ${413 + sx} ${-106 - steamLift}`}
                fill="none"
                stroke="#ffffff"
                strokeWidth="3"
                opacity={1 - steamLift / 38}
              />
            ))}

            {/* Home Dishes & Warm Tea Cups */}
            <ellipse cx="240" cy="-24" rx="52" ry="14" fill="#fef3c7" stroke="#92400e" strokeWidth="2.5" />
            <circle cx="227" cy="-32" r="12" fill="#f59e0b" />
            <circle cx="253" cy="-32" r="12" fill="#ef4444" />
            <rect x="570" y="-44" width="44" height="40" rx="8" fill="#16a34a" stroke="#14532d" strokeWidth="2.5" />
            <rect x="110" y="-36" width="30" height="32" rx="5" fill="#ffffff" stroke="#475569" strokeWidth="2" />
            <rect x="655" y="-36" width="30" height="32" rx="5" fill="#ffffff" stroke="#475569" strokeWidth="2" />
          </g>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="HANGATNYA MEJA MAKAN KELUARGA"
          line1="Cukup makan nasi hangat & tawa bersama keluarga"
          line2="Rasa aman dan saling menguatkan sungguh berharga"
          line3="Kebahagiaan tak perlu panggung media sosial"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: TIDUR NYENYAK & KEMEWAHAN SEJATI YANG TERLUPAKAN
// ----------------------------------------------------------------------------
const Scene6TrueLuxuryPeace: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const fireflyPulse = 0.65 + Math.sin(frame * 0.14) * 0.35;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <LivingBedroomBackdrop clockText="21:30" showBedRight={true} curtainOpen={0.75} />

        {/* Soft Golden Night Lamp Glow Around Cozy Bed */}
        <circle cx="820" cy="1170" r="185" fill="rgba(253, 224, 71, 0.14)" opacity={fireflyPulse} />

        {/* Simple Checklist of True Everyday Luxury Floating Gently */}
        <g transform="translate(88, 635)">
          <rect x="0" y="0" width="410" height="190" rx="18" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="3.5" />
          <text x="24" y="42" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
            ✓ KEMEWAHAN HIDUP SEJATI
          </text>
          <text x="24" y="80" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#ffffff">
            • Hati tenang tanpa rasa cemas
          </text>
          <text x="24" y="114" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#ffffff">
            • Cukup makan &amp; tidur nyenyak
          </text>
          <text x="24" y="148" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#fde047">
            • Rukun &amp; hangat bersama keluarga
          </text>
        </g>
      </svg>

      {/* Peaceful Standing Protagonist Smiling Beside Made Bed */}
      <div style={{ position: "absolute", left: 385, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="left" action="proud" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunTopInfoCard
          title="“BIASA SAJA” YANG DIIMPIKAN BANYAK ORANG"
          line1="Hidup tenang, cukup makan, dan tidur nyenyak malam ini"
          line2="Adalah kemewahan sejati yang layak disyukuri setiap hari"
          line3="Refleksi Negeri Dongeng • Damai Menjalani Hidup"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const TakutBiasaSajaExplainer: React.FC = () => {
  const words = subtitleData.words as WordCue[];

  return (
    <DedaunSceneShell
      narrationFile="audio/takut_biasa_saja_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="NEGERI DONGENG"
      badgeTitle="TAKUT TERLIHAT BIASA SAJA"
      bgmVolume={0.14}
      sfxLayer={
        <>
          <VehicleSfxCue from={75} durationInFrames={115} kind="car_pass" volume={0.16} />
          <SceneSfxCue from={375} durationInFrames={45} sfx="stamp" volume={0.22} />
          <SceneSfxCue from={705} durationInFrames={290} sfx="rain" volume={0.14} />
          <SceneSfxCue from={1035} durationInFrames={45} sfx="stamp" volume={0.25} />
          <SceneSfxCue from={1745} durationInFrames={295} sfx="rain" volume={0.12} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1NightPhoneGlow />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2SocialStandards />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3DifferentTimelines />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4PhoneDownMorningSun />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5FamilyDiningWarmth />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6TrueLuxuryPeace />
      </Sequence>
    </DedaunSceneShell>
  );
};
