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
  CoverBadge,
  KineticSubtitle,
  KineticWord,
  SceneSfxCue,
  SpeedLines,
  Stickman,
  VehicleSfxCue,
  Watermark,
} from "./components/timeforge";
import kineticSubtitlesData from "../content/terusan-suez/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 2005; // 65.83s @ 30 FPS

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// REUSABLE FOREGROUND INFO CONTAINER (Y = 168..373, GUARANTEED UNOCCLUDED)
// ============================================================================
interface TopInfoCardProps {
  category: string;
  title: string;
  chips: Array<{ label: string; value: string; color?: string }>;
  accentColor?: string;
  popScale?: number;
}

const TopInfoCard: React.FC<TopInfoCardProps> = ({
  category,
  title,
  chips,
  accentColor = "#facc15",
  popScale = 1,
}) => (
  <g transform={`translate(55, 168) scale(${popScale})`}>
    <rect
      x="0"
      y="0"
      width="970"
      height="205"
      rx="24"
      fill="rgba(15, 23, 42, 0.96)"
      stroke={accentColor}
      strokeWidth="5"
    />
    <text
      x="28"
      y="48"
      fontFamily="Plus Jakarta Sans"
      fontSize="19"
      fontWeight="900"
      fill={accentColor}
      letterSpacing="2"
    >
      {category}
    </text>
    <text
      x="942"
      y="48"
      textAnchor="end"
      fontFamily="Plus Jakarta Sans"
      fontSize="21"
      fontWeight="900"
      fill="#ffffff"
    >
      {title}
    </text>
    <line
      x1="24"
      y1="68"
      x2="946"
      y2="68"
      stroke="rgba(255,255,255,0.16)"
      strokeWidth="2"
    />
    {chips.map((chip, idx) => {
      const cw = 296;
      const cx = 24 + idx * 313;
      return (
        <g key={`chip-${idx}`} transform={`translate(${cx}, 86)`}>
          <rect
            x="0"
            y="0"
            width={cw}
            height="94"
            rx="14"
            fill="rgba(30, 41, 59, 0.85)"
            stroke="rgba(148, 163, 184, 0.25)"
            strokeWidth="2"
          />
          <text
            x={cw / 2}
            y="34"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="15"
            fontWeight="800"
            fill="#94a3b8"
          >
            {chip.label}
          </text>
          <text
            x={cw / 2}
            y="68"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize={chip.value.length > 20 ? 15.5 : 18}
            fontWeight="900"
            fill={chip.color || "#ffffff"}
          >
            {chip.value}
          </text>
        </g>
      );
    })}
  </g>
);

// ============================================================================
// REUSABLE MEGA CONTAINER SHIP (Bow Pointed Right Or Left For Forward Motion)
// ============================================================================
const ContainerShip: React.FC<{
  x: number;
  y: number;
  facing?: "right" | "left";
  scale?: number;
  hullFill?: string;
}> = ({ x, y, facing = "right", scale = 1, hullFill = "#0f172a" }) => {
  const mirror = facing === "left" ? -scale : scale;
  return (
    <g transform={`translate(${x}, ${y}) scale(${mirror}, ${scale})`}>
      <polygon
        points="-170,12 135,12 195,-32 145,-32 -170,-32"
        fill={hullFill}
        stroke="#020617"
        strokeWidth="4.5"
      />
      <rect x="-165" y="-42" width="320" height="10" fill="#dc2626" />
      <rect x="-152" y="-108" width="54" height="66" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="3.5" />
      <rect x="-144" y="-98" width="38" height="16" fill="#0284c7" />
      <rect x="-85" y="-66" width="55" height="24" fill="#ef4444" stroke="#0f172a" strokeWidth="2.5" />
      <rect x="-25" y="-66" width="55" height="24" fill="#f59e0b" stroke="#0f172a" strokeWidth="2.5" />
      <rect x="35" y="-66" width="55" height="24" fill="#16a34a" stroke="#0f172a" strokeWidth="2.5" />
      <rect x="-85" y="-90" width="55" height="24" fill="#0284c7" stroke="#0f172a" strokeWidth="2.5" />
      <rect x="-25" y="-90" width="55" height="24" fill="#dc2626" stroke="#0f172a" strokeWidth="2.5" />
      <rect x="35" y="-90" width="55" height="24" fill="#eab308" stroke="#0f172a" strokeWidth="2.5" />
      <line x1="-225" y1="8" x2="-175" y2="8" stroke="#bae6fd" strokeWidth="4" strokeLinecap="round" />
      <line x1="-245" y1="-8" x2="-185" y2="-8" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
};

// ============================================================================
// SCENE 1 (0 - 464f | 464f): FULL-CANVAS PORT SAID & KANAL SUEZ 193 KM (1859–1869)
// Menghubungkan Laut Mediterania & Laut Merah langsung tanpa memutar Benua Afrika!
// ============================================================================
const Scene1Sejarah1859Suez193Km: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const revealSkyRoute = interpolate(frame, [52, 82], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shipX = interpolate(frame, [0, 464], [-220, 1180]);
  const waveShift = (frame * 5) % 140;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.12} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="suezDawnSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#0c4a6e" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1450" fill="url(#suezDawnSky)" />
        <circle cx="540" cy="915" r="185" fill="#fef08a" opacity="0.28" />

        {/* Translucent Sunlit Horizon Route Contrast In Open Sky (NO Bordered PPT Box!) */}
        <g opacity={revealSkyRoute * 0.9} transform="translate(540, 745)">
          {/* Soft Continental Map Watermark Silhouettes Blended Directly Into Sky */}
          <path
            d="M -290 -35 L -165 -42 L -135 12 L -115 82 L -185 165 L -245 158 L -275 80 Z"
            fill="rgba(217, 119, 6, 0.36)"
            stroke="rgba(254, 240, 138, 0.5)"
            strokeWidth="2.5"
          />
          <path
            d="M -85 -22 L 85 -35 L 115 95 L -25 110 L -75 35 Z"
            fill="rgba(245, 158, 11, 0.32)"
            stroke="rgba(254, 240, 138, 0.45)"
            strokeWidth="2.5"
          />
          {/* Old Africa Cape Detour Dashed Line vs Short Direct 193km Cut */}
          <path
            d="M -165 -48 Q -355 30 -310 155 Q -205 225 -65 145"
            fill="none"
            stroke="#f87171"
            strokeWidth="4.5"
            strokeDasharray="12 8"
          />
          <line x1="-105" y1="-35" x2="-92" y2="55" stroke="#4ade80" strokeWidth="9" strokeLinecap="round" />
          <text x="-235" y="205" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="900" fill="#fca5a5">
            ❌ MEMUTAR AFRIKA
          </text>
          <text x="155" y="-5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
            ✓ SUEZ: 193 KM LANGSUNG!
          </text>
          <text x="155" y="24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#fef08a">
            Mediterania ↔ Laut Merah (1859–1869)
          </text>
        </g>

        {/* FULL-BLEED EGYPTIAN SINAI DESERT SHORES & PERSPECTIVE CANAL HORIZON */}
        {/* Left Sand Bank & Historic Port Said Stone Lighthouse */}
        <polygon points="0,1140 420,1045 315,1375 0,1375" fill="#d97706" stroke="#78350f" strokeWidth="5" />
        <g transform="translate(155, 1165)">
          <polygon points="-24,0 -14,-215 14,-215 24,0" fill="#f8fafc" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="-18" y="-245" width="36" height="30" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <polygon points="18,-230 340,-295 340,-165" fill="#fef08a" opacity="0.22" />
        </g>

        {/* Right Sinai Desert Cliff, Palm Oasis & Suez Navigation Signal Post */}
        <polygon points="1080,1085 675,1045 775,1375 1080,1375" fill="#b45309" stroke="#78350f" strokeWidth="5" />
        {[835, 925].map((px, idx) => (
          <g key={`palm-r-${idx}`} transform={`translate(${px}, 1215)`}>
            <rect x="-6" y="-90" width="12" height="105" fill="#78350f" />
            <ellipse cx="-26" cy="-94" rx="34" ry="11" fill="#15803d" transform="rotate(-18 -26 -94)" />
            <ellipse cx="26" cy="-94" rx="34" ry="11" fill="#16a34a" transform="rotate(18 26 -94)" />
          </g>
        ))}

        {/* Deep Perspective Waterway Sweeping From Far Horizon Into Wide Foreground Channel */}
        <polygon points="420,1045 675,1045 1080,1375 0,1375" fill="#0369a1" stroke="#38bdf8" strokeWidth="3" />
        <rect x="0" y="1375" width="1080" height="325" fill="#0284c7" stroke="#0f172a" strokeWidth="5" />

        {/* Rippling Water Reflections */}
        {[1445, 1560, 1645].map((wy, idx) => (
          <line
            key={`s1-w-${idx}`}
            x1={-120 + waveShift + idx * 90}
            y1={wy}
            x2={1080}
            y2={wy}
            stroke="#bae6fd"
            strokeWidth="3.5"
            strokeDasharray="48 64"
            opacity="0.45"
          />
        ))}

        {/* Steamship Cruising Smoothly Rightward Along Open Canal */}
        <ContainerShip x={shipX} y={1545} facing="right" scale={1.08} hullFill="#1e293b" />

        {/* Foreground Masonry Canal Embankment Wall (Y = 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#92400e" stroke="#451a03" strokeWidth="6" />

        <TopInfoCard
          category="SEJARAH REKAYASA MARITIM (1859–1869)"
          title="TERUSAN SUEZ • 193 KM"
          accentColor="#facc15"
          chips={[
            { label: "MASA GALIAN", value: "10 TAHUN (1859–1869)", color: "#fde047" },
            { label: "PANJANG KANAL", value: "193 KILOMETER", color: "#38bdf8" },
            { label: "PINTAS RUTE", value: "MEDITERANIA ↔ MERAH", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Active Canal Surveyors On Left & Right Banks Watching Ship & Route (Not a Uniform Line!) */}
      {[
        { x: 115, scale: 0.145, accessory: "colonial_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 235, scale: 0.15, accessory: "turban" as const, flipX: false, pose: "proud" as const },
        { x: 355, scale: 0.14, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 755, scale: 0.15, accessory: "colonial_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 875, scale: 0.145, accessory: "turban" as const, flipX: true, pose: "proud" as const },
        { x: 975, scale: 0.14, accessory: "headband" as const, flipX: true, pose: "lunge_action" as const },
      ].map((p, idx) => (
        <div
          key={`s1-q-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="confident" />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (464 - 903f | 439f): ZERO-BOX FULL-CANVAS HYDRAULIC CROSS-SECTION
// Memperlihatkan ketinggian Laut Mediterania & Laut Merah sejajar (0M • 0 Locks)!
// ============================================================================
const Scene2TanpaPintuAirVsTerusanPanama: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const shipX = interpolate(frame, [20, 439], [-240, 1180]);
  const levelPulse = 0.72 + Math.sin(frame * 0.15) * 0.28;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="hydraulicCanalSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="65%" stopColor="#1e3a5f" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
        </defs>

        {/* Continuous Open Atmospheric Sky (ZERO Rounded PowerPoint Card Boxes!) */}
        <rect x="0" y="0" width="1080" height="1140" fill="url(#hydraulicCanalSky)" />

        {/* Subtle Blueprint Technical Overlay Wireframe In Upper Sky Comparing Panama Stepped Hill (+26M) */}
        <g transform="translate(0, 435)" opacity="0.9">
          <polyline
            points="75,305 265,305 295,215 415,215 445,125 635,125 665,215 785,215 815,305 1005,305"
            fill="none"
            stroke="#f87171"
            strokeWidth="4.5"
            strokeDasharray="12 7"
          />
          {[285, 430, 650, 800].map((lx) => (
            <line key={`pan-g-${lx}`} x1={lx} y1="115" x2={lx} y2="305" stroke="#ef4444" strokeWidth="6" />
          ))}
          <text x="540" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fca5a5">
            🚧 BEDA DENGAN TERUSAN PANAMA (PERLU PINTU AIR BERTINGKAT +26M)
          </text>
          <text x="540" y="348" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#4ade80">
            ⬇️ TERUSAN SUEZ: PERMUKAAN DUA LAUT SEJAJAR (0 LOCKS!) ⬇️
          </text>
        </g>

        {/* REAL FULL-BLEED CANAL LANDSCAPE: MEDITERANIA (0M) → SUEZ CANAL → LAUT MERAH (0M) */}
        {/* Left Bank Coastal Cliffs, Port Said Breakwater & Palms */}
        <polygon points="0,925 225,1035 160,1140 0,1140" fill="#d97706" stroke="#78350f" strokeWidth="4.5" />
        <rect x="45" y="835" width="34" height="125" fill="#f8fafc" stroke="#0f172a" strokeWidth="4" />
        <text x="115" y="1095" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#fef08a">
          MEDITERANIA (0M)
        </text>

        {/* Right Bank Desert Coastal Dunes & Palm Oasis */}
        <polygon points="1080,925 855,1035 920,1140 1080,1140" fill="#b45309" stroke="#78350f" strokeWidth="4.5" />
        <text x="965" y="1095" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#fef08a">
          LAUT MERAH (0M)
        </text>

        {/* Open Uninterrupted Turquoise Sea-Level Water Edge-to-Edge (Y = 1140..1580) */}
        <rect x="0" y="1140" width="1080" height="440" fill="#0284c7" stroke="#0f172a" strokeWidth="4.5" />

        {/* Glowing Datum Horizon Across Entire Surface Showing Dead-Flat 0M Waterline */}
        <line
          x1="0"
          y1="1140"
          x2="1080"
          y2="1140"
          stroke="#4ade80"
          strokeWidth="7"
          strokeDasharray="24 14"
          opacity={levelPulse}
        />
        <text x="540" y="1115" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#4ade80">
          ─────── PERMUKAAN AIR SEJAJAR MURNI (TANPA LOCKS) ───────
        </text>

        {/* Sandy Desert Trench Bed Underneath Sea-Level Water (Y = 1580..1700) */}
        <rect x="0" y="1580" width="1080" height="120" fill="#b45309" stroke="#78350f" strokeWidth="4.5" />

        {/* Unobstructed Container Vessel Cruising Nonstop Straight Across Open Sea-Level Canal */}
        <ContainerShip x={shipX} y={1395} facing="right" scale={1.12} hullFill="#0f172a" />

        {/* Compact Stone Quay Wall Ground (Y = 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#78350f" stroke="#451a03" strokeWidth="6" />

        <TopInfoCard
          category="KEUNIKAN HIDROLIKA KANAL"
          title="TANPA PINTU AIR (0 LOCKS)"
          accentColor="#4ade80"
          chips={[
            { label: "TERUSAN PANAMA", value: "PAKAI LOCKS (+26M)", color: "#f87171" },
            { label: "TERUSAN SUEZ", value: "0 LOCKS (SEJAJAR 0M)", color: "#4ade80" },
            { label: "ELEVASI LAUT", value: "MEDITERANIA = MERAH", color: "#38bdf8" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Engineers Measuring Flat Sea-Level Elevation From Left & Right Shores */}
      {[
        { x: 115, scale: 0.145, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 245, scale: 0.15, accessory: "colonial_hat" as const, flipX: false, pose: "proud" as const },
        { x: 835, scale: 0.15, accessory: "colonial_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 965, scale: 0.145, accessory: "turban" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s2-e-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="confident" />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (903 - 1268f | 365f): 75 JUTA M³ PASIR, PENGERUK UAP & JUTAAN PEKERJA
// ============================================================================
const Scene3Penggalian75JutaMeterKubikPengerukUap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const steamRise = (frame * 4.5) % 135;
  const scoopAngle = Math.sin(frame * 0.09) * 14;
  const millionCount = Math.min(75, Math.round(interpolate(frame, [45, 220], [0, 75], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sinaiDesertHeatSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9a3412" />
            <stop offset="55%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#sinaiDesertHeatSky)" />
        <circle cx="885" cy="545" r="88" fill="#fef08a" opacity="0.88" />

        {/* Steep Sinai Desert Sand Dunes & Massive Excavated Spoil Mountain On Right */}
        <polygon points="0,1260 280,1040 540,1210 1080,1010 1080,1700 0,1700" fill="#d97706" stroke="#78350f" strokeWidth="5" />
        <polygon points="595,1520 825,1120 1060,1520" fill="#b45309" stroke="#451a03" strokeWidth="5" />

        {/* Canal Water Trench Filling Left Foreground (Y = 1505..1700) */}
        <rect x="0" y="1505" width="665" height="195" fill="#0284c7" stroke="#0f172a" strokeWidth="5" />

        {/* GIANT 1860s STEAM DREDGER ("PENGERUK UAP RAKSASA") */}
        <g transform="translate(155, 1140)">
          <rect x="0" y="275" width="350" height="105" rx="10" fill="#334155" stroke="#0f172a" strokeWidth="5.5" />
          <rect x="35" y="185" width="215" height="90" fill="#475569" stroke="#0f172a" strokeWidth="5" />
          <rect x="65" y="40" width="42" height="145" fill="#0f172a" stroke="#1e293b" strokeWidth="4" />
          {[0, 1, 2].map((sIdx) => {
            const sy = 25 - ((steamRise + sIdx * 45) % 135);
            const sop = interpolate(sy, [-110, 25], [0, 0.85], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <circle
                key={`stm-${sIdx}`}
                cx={86 + sIdx * 12}
                cy={sy}
                r={20 + sIdx * 7}
                fill="#f8fafc"
                opacity={sop}
              />
            );
          })}
          <g transform={`translate(245, 220) rotate(${scoopAngle})`}>
            <line x1="0" y1="0" x2="290" y2="-135" stroke="#0f172a" strokeWidth="20" strokeLinecap="round" />
            <line x1="0" y1="0" x2="290" y2="-135" stroke="#facc15" strokeWidth="6" strokeDasharray="16 12" />
            <path d="M 275 -135 L 340 -115 L 320 -55 L 255 -85 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
          </g>
        </g>

        {/* Clean Minimal Floating Sky Stat Text (Zero Box Clutter!) */}
        <g transform="translate(540, 505)">
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="34" fontWeight="900" fill="#ffffff" stroke="#0f172a" strokeWidth="7" paintOrder="stroke">
            🏜️ {millionCount}+ JUTA m³ PASIR GURUN DIKERUK!
          </text>
          <text x="0" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fef08a" stroke="#0f172a" strokeWidth="5" paintOrder="stroke">
            Mesin Pengeruk Uap Raksasa &amp; Jutaan Tenaga Pekerja ⚙️
          </text>
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#78350f" stroke="#451a03" strokeWidth="6" />

        <TopInfoCard
          category="SKALA PENGGALIAN EKSTREM"
          title="75 JUTA M³ PASIR & PENGERUK UAP"
          accentColor="#f59e0b"
          chips={[
            { label: "VOLUME GALIAN", value: ">75 JUTA M³ PASIR", color: "#fde047" },
            { label: "TEKNOLOGI 1860-AN", value: "PENGERUK UAP RAKSASA", color: "#38bdf8" },
            { label: "TENAGA MANUSIA", value: "JUTAAN PEKERJA MESIR", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Clustered Egyptian Desert Workers & Foremen Around Site Embankment */}
      {[
        { x: 105, scale: 0.14, accessory: "turban" as const, flipX: false, pose: "lunge_action" as const },
        { x: 225, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 350, scale: 0.155, accessory: "colonial_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 660, scale: 0.15, accessory: "turban" as const, flipX: true, pose: "lunge_action" as const },
        { x: 790, scale: 0.155, accessory: "headband" as const, flipX: true, pose: "lunge_action" as const },
        { x: 925, scale: 0.145, accessory: "turban" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s3-l-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="determined" />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1268 - 1629f | 361f): NEW SUEZ CANAL (2014–2015) — JALUR PARALEL DUA ARAH
// Dua jalur kanal paralel nyata dengan kapal kontainer raksasa melintas bersamaan!
// ============================================================================
const Scene4EkspansiNewSuezCanal2014DuaArah: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const northShipX = interpolate(frame, [0, 361], [-180, 1140]);
  const southShipX = interpolate(frame, [0, 361], [1140, -180]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.14} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x="0" y="0" width="1080" height="1700" fill="#0f172a" />

        {/* Northern Desert Shoreline With Egyptian Watchtower & Coastal Palms */}
        <rect x="0" y="425" width="1080" height="185" fill="#d97706" stroke="#78350f" strokeWidth="5" />
        <g transform="translate(865, 585)">
          <rect x="-16" y="-125" width="32" height="125" fill="#e2e8f0" stroke="#0f172a" strokeWidth="4" />
          <rect x="-28" y="-148" width="56" height="28" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
        </g>
        <text x="455" y="545" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fef08a" stroke="#451a03" strokeWidth="5" paintOrder="stroke">
          🚀 EKSPANSI NEW SUEZ CANAL (2014–2015)
        </text>

        {/* PARALLEL CHANNEL 1 (UPPER): ORIGINAL CANAL LANE — MOVING RIGHT (➡️) */}
        <rect x="0" y="610" width="1080" height="445" fill="#0284c7" stroke="#38bdf8" strokeWidth="5" />
        <text x="540" y="675" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#e0f2fe" stroke="#0f172a" strokeWidth="5" paintOrder="stroke">
          ➡️ JALUR LAMA (1869) — ARAH UTARA ➡️
        </text>
        <ContainerShip x={northShipX} y={915} facing="right" scale={1.15} hullFill="#0f172a" />

        {/* NATURAL SANDY SINAI ISLAND BERM WITH DATE PALMS SEPARATING PARALLEL CHANNELS */}
        <rect x="0" y="1055" width="1080" height="120" fill="#b45309" stroke="#78350f" strokeWidth="5" />
        {[120, 960].map((px, idx) => (
          <g key={`isl-p-${idx}`} transform={`translate(${px}, 1110)`}>
            <rect x="-5" y="-42" width="10" height="50" fill="#451a03" />
            <ellipse cx="-18" cy="-46" rx="22" ry="8" fill="#16a34a" transform="rotate(-18 -18 -46)" />
            <ellipse cx="18" cy="-46" rx="22" ry="8" fill="#22c55e" transform="rotate(18 18 -46)" />
          </g>
        ))}
        <text x="540" y="1125" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#fef08a" stroke="#451a03" strokeWidth="5" paintOrder="stroke">
          🏝️ PULAU PEMISAH • DUA ARAH BERJALAN BERSAMAAN ✓
        </text>

        {/* PARALLEL CHANNEL 2 (LOWER): NEW SUEZ CANAL EXPANSION — MOVING LEFT (⬅️) */}
        <rect x="0" y="1175" width="1080" height="525" fill="#0369a1" stroke="#4ade80" strokeWidth="5" />
        <text x="540" y="1245" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#bbf7d0" stroke="#0f172a" strokeWidth="5" paintOrder="stroke">
          ⬅️ JALUR PARALEL BARU (2014–2015) — ARAH SELATAN ⬅️
        </text>
        <ContainerShip x={southShipX} y={1495} facing="left" scale={1.18} hullFill="#1e293b" />

        {/* Foreground Canal Stone Quay (Y = 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="EKSPANSI MODERN (2014–2015)"
          title="NEW SUEZ CANAL • DUA ARAH"
          accentColor="#38bdf8"
          chips={[
            { label: "PROYEK EKSPANSI", value: "2014–2015 (1 TAHUN)", color: "#fde047" },
            { label: "STRUKTUR BARU", value: "JALUR PARALEL KEMBAR", color: "#38bdf8" },
            { label: "MANFAAT KAPAL", value: "MELINTAS DUA ARAH ✓", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Egyptian Canal Traffic Engineers On Quay Edge */}
      {[
        { x: 115, scale: 0.145, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 245, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 835, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 965, scale: 0.145, accessory: "turban" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s4-m-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="confident" />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1629 - 2005f | 376f): PENUTUP — URAT NADI MARITIM DUNIA & CTA
// ============================================================================
const Scene5PenutupUratNadiMaritimDunia: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const shipX = interpolate(frame, [0, 376], [-220, 1180]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="suezSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#9a3412" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1490" fill="url(#suezSunsetSky)" />
        <circle cx="540" cy="835" r="205" fill="#fef08a" opacity="0.34" />

        {/* Iconic Suez Canal Cable-Stayed High Pylon Bridge Over Wide Waterway */}
        <g transform="translate(0, 0)">
          {[305, 775].map((px) => (
            <g key={`pylon-${px}`}>
              <polygon points={`${px - 24},1490 ${px - 8},640 ${px + 8},640 ${px + 24},1490`} fill="#f8fafc" stroke="#0f172a" strokeWidth="5" />
              {[-180, -110, 110, 180].map((cx) => (
                <line key={`cab-${px}-${cx}`} x1={px} y1="670" x2={px + cx} y2="1120" stroke="#e2e8f0" strokeWidth="3.5" />
              ))}
            </g>
          ))}
          <rect x="0" y="1115" width="1080" height="28" fill="#475569" stroke="#0f172a" strokeWidth="5" />
        </g>

        <rect x="0" y="1490" width="1080" height="210" fill="#0284c7" stroke="#0f172a" strokeWidth="5" />
        <ContainerShip x={shipX} y={1595} facing="right" scale={1.1} hullFill="#0f172a" />

        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <rect x="0" y="1678" width="1080" height="22" fill="#facc15" stroke="#0f172a" strokeWidth="4" />

        {/* Closing Summary & CTA Architales Container */}
        <g transform={`translate(50, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="980"
            height="225"
            rx="24"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#facc15"
            strokeWidth="5"
          />
          <text x="490" y="50" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fef08a">
            🚢 TERUSAN SUEZ (MESIR) • URAT NADI MARITIM DUNIA
          </text>
          <text x="490" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#ffffff">
            1859–1869 (193 KM, 0 Locks) • 75 Juta m³ Pasir &amp; Pengeruk Uap
          </text>
          <text x="490" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#4ade80">
            → Ekspansi New Suez Canal (2014–2015): Jalur Paralel Dua Arah Modern
          </text>
          <text x="490" y="194" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8">
            💬 Keajaiban Rekayasa Dunia Mana Lagi yang Wajib Dibedah Architales?
          </text>
        </g>
      </svg>

      {/* Proud Maritime Engineers & Spectators On Left & Right Quay Corners */}
      {[
        { x: 115, scale: 0.145, accessory: "turban" as const, flipX: false, pose: "proud" as const },
        { x: 255, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 825, scale: 0.15, accessory: "colonial_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 965, scale: 0.145, accessory: "headband" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s5-q-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="confident" />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: TERUSAN SUEZ MESIR (TIMEFORGE STYLE)
// ============================================================================
export const TerusanSuezExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16" }}>
      <Audio src={staticFile("audio/terusan_suez_narasi.mp3")} />
      <BackgroundBgm preset="timeforge_epik" durationInFrames={DURATION_IN_FRAMES} volume={0.14} />
      <VehicleSfxCue from={95} durationInFrames={84} kind="car_pass" volume={0.32} />
      <VehicleSfxCue from={560} durationInFrames={84} kind="car_pass" volume={0.34} />
      <SceneSfxCue from={960} durationInFrames={66} sfx="construction" volume={0.36} />
      <VehicleSfxCue from={1360} durationInFrames={84} kind="car_pass" volume={0.34} />

      <CoverBadge
        label="REKAYASA MARITIM DUNIA"
        title="KANAL TANPA PINTU AIR!"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark />

      <Series>
        <Series.Sequence durationInFrames={464}>
          <Scene1Sejarah1859Suez193Km />
        </Series.Sequence>
        <Series.Sequence durationInFrames={439}>
          <Scene2TanpaPintuAirVsTerusanPanama />
        </Series.Sequence>
        <Series.Sequence durationInFrames={365}>
          <Scene3Penggalian75JutaMeterKubikPengerukUap />
        </Series.Sequence>
        <Series.Sequence durationInFrames={361}>
          <Scene4EkspansiNewSuezCanal2014DuaArah />
        </Series.Sequence>
        <Series.Sequence durationInFrames={376}>
          <Scene5PenutupUratNadiMaritimDunia />
        </Series.Sequence>
      </Series>

      <KineticSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
