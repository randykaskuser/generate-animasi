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
import subtitleData from "../content/jalan-disulap-pejabat/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 358; // 0..358
const SCENE_2_START = 358;
const SCENE_2_DUR = 354; // 358..712
const SCENE_3_START = 712;
const SCENE_3_DUR = 344; // 712..1056
const SCENE_4_START = 1056;
const SCENE_4_DUR = 354; // 1056..1410
const SCENE_5_START = 1410;
const SCENE_5_DUR = 346; // 1410..1756
const SCENE_6_START = 1756;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1756..2147

// ----------------------------------------------------------------------------
// SHARED REGIONAL ROADSIDE STREET BACKDROP (BROKEN VS OVERNIGHT PAVED)
// ----------------------------------------------------------------------------
type StreetMood = "dry" | "rain" | "dusk" | "night_work" | "clean_morning";

const RegionalRoadBackdrop: React.FC<{
  mood: StreetMood;
  pavedProgress?: number; // 0 = all broken, 1 = 100% spotless asphalt
}> = ({ mood, pavedProgress = 0 }) => {
  const frame = useCurrentFrame();

  const skyColors = {
    dry: ["#bae6fd", "#fef3c7"],
    rain: ["#64748b", "#94a3b8"],
    dusk: ["#fdba74", "#fb923c"],
    night_work: ["#090d16", "#1e293b"],
    clean_morning: ["#7dd3fc", "#fef9c3"],
  }[mood];

  const isNight = mood === "night_work";
  const isClean = pavedProgress >= 0.99 || mood === "clean_morning";
  const pavedWidth = Math.max(0, Math.min(1080, pavedProgress * 1080));

  const potholePositions = [
    { cx: 195, cy: 1565, rx: 68, ry: 22 },
    { cx: 485, cy: 1625, rx: 86, ry: 26 },
    { cx: 760, cy: 1555, rx: 72, ry: 22 },
    { cx: 945, cy: 1640, rx: 64, ry: 20 },
  ];

  const splashPulse = Math.abs(Math.sin(frame * 0.25)) * 12;

  return (
    <g>
      <defs>
        <linearGradient id={`jdSky-${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyColors[0]} />
          <stop offset="100%" stopColor={skyColors[1]} />
        </linearGradient>
      </defs>

      {/* Sky Canvas */}
      <rect x="0" y="0" width="1080" height="1420" fill={`url(#jdSky-${mood})`} />

      {/* Warm Sun / Night Floodlight Moon */}
      {isNight ? (
        <g>
          <circle cx="885" cy="540" r="36" fill="#fef08a" />
          <circle cx="900" cy="530" r="32" fill="#090d16" />
          {/* Night Street Project Floodlight Poles */}
          {[220, 820].map((fx, idx) => (
            <g key={idx}>
              <rect x={fx - 6} y="920" width="12" height="475" fill="#475569" />
              <rect x={fx - 26} y="905" width="52" height="22" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
              <polygon
                points={`${fx - 22},927 ${fx + 22},927 ${fx + 190},1680 ${fx - 190},1680`}
                fill="rgba(254, 240, 138, 0.14)"
              />
            </g>
          ))}
        </g>
      ) : (
        <circle
          cx="875"
          cy="525"
          r="52"
          fill={mood === "rain" ? "rgba(226, 232, 240, 0.35)" : "#fef08a"}
        />
      )}

      {/* Roadside Neighborhood Warung & Shops */}
      <g>
        {/* Left Kiosk (Warung Bu Siti) */}
        <rect x="35" y="1080" width="315" height="305" fill="#fef3c7" stroke="#78350f" strokeWidth="4" />
        <polygon points="15,1080 192,985 370,1080" fill="#c2410c" stroke="#7c2d12" strokeWidth="4" />
        <rect x="65" y="1145" width="145" height="95" rx="6" fill={isNight ? "#fef08a" : "#7dd3fc"} stroke="#78350f" strokeWidth="3.5" />
        <rect x="60" y="1095" width="195" height="34" rx="6" fill="#9a3412" stroke="#fef08a" strokeWidth="2" />
        <text x="157" y="1118" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef9c3">
          WARUNG BU SITI
        </text>

        {/* Right Neighborhood Row Shop & Regional Office */}
        <rect x="720" y="1045" width="335" height="340" fill="#e2e8f0" stroke="#475569" strokeWidth="4" />
        <polygon points="695,1045 888,940 1075,1045" fill="#9a3412" stroke="#451a03" strokeWidth="4" />
        <rect x="765" y="1115" width="95" height="95" rx="4" fill={isNight ? "#fde047" : "#bae6fd"} stroke="#334155" strokeWidth="3.5" />
        <rect x="895" y="1115" width="95" height="95" rx="4" fill={isNight ? "#fde047" : "#bae6fd"} stroke="#334155" strokeWidth="3.5" />
      </g>

      {/* Roadside Shade Tree */}
      <rect x="520" y="1115" width="34" height="270" fill="#78350f" stroke="#451a03" strokeWidth="3.5" />
      <circle cx="537" cy="1055" r="88" fill="#15803d" stroke="#14532d" strokeWidth="4" />
      <circle cx="480" cy="1085" r="64" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
      <circle cx="592" cy="1085" r="62" fill="#22c55e" stroke="#14532d" strokeWidth="3" />

      {/* Overgrown Roadside Weeds (Disappear where pavedProgress clears them!) */}
      {!isClean &&
        [95, 290, 445, 650, 860, 1015].map((wx, idx) =>
          wx > pavedWidth ? (
            <g key={`weed-${idx}`} transform={`translate(${wx}, 1392)`}>
              <path d="M -18 0 L -8 -34 L 0 0 L 10 -38 L 18 0 Z" fill="#65a30d" stroke="#3f6212" strokeWidth="2.5" />
            </g>
          ) : null,
        )}

      {/* Paved Sidewalk (Trotoar) & Kanstin Curb (Faded old vs Shiny Painted!) */}
      <rect x="0" y="1385" width="1080" height="65" fill="#e2e8f0" stroke="#64748b" strokeWidth="3" />
      {/* Old weathered faded curb */}
      <rect x="0" y="1445" width="1080" height="24" fill="#94a3b8" stroke="#475569" strokeWidth="2.5" />

      {/* Crisp Newly Painted Black-and-White Kanstin Curb across paved portion */}
      {pavedWidth > 0 && (
        <g>
          <rect x="0" y="1445" width={pavedWidth} height="24" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
          {Array.from({ length: 9 }).map((_, idx) => {
            const stripeX = idx * 120;
            if (stripeX >= pavedWidth) return null;
            return (
              <rect
                key={`kb-${idx}`}
                x={stripeX}
                y="1445"
                width={Math.min(60, pavedWidth - stripeX)}
                height="24"
                fill="#0f172a"
              />
            );
          })}
        </g>
      )}

      {/* Asphalt Roadway Base (Old cracked grey asphalt) */}
      <rect x="0" y="1469" width="1080" height="451" fill="#475569" />

      {/* Cracks & Deep Potholes on Unpaved Portion */}
      {!isClean &&
        potholePositions.map((ph, idx) =>
          ph.cx > pavedWidth - 20 ? (
            <g key={`ph-${idx}`}>
              <ellipse
                cx={ph.cx}
                cy={ph.cy}
                rx={ph.rx}
                ry={ph.ry}
                fill={mood === "rain" ? "#78350f" : "#1e293b"}
                stroke="#334155"
                strokeWidth="4"
              />
              {mood === "rain" && (
                <ellipse
                  cx={ph.cx}
                  cy={ph.cy - 2}
                  rx={ph.rx * 0.78}
                  ry={ph.ry * 0.65}
                  fill="#a16207"
                  opacity="0.72"
                />
              )}
              {mood === "rain" && (
                <ellipse
                  cx={ph.cx}
                  cy={ph.cy}
                  rx={24 + splashPulse}
                  ry={7 + splashPulse * 0.3}
                  fill="none"
                  stroke="#bae6fd"
                  strokeWidth="2.5"
                  opacity={1 - splashPulse / 12}
                />
              )}
            </g>
          ) : null,
        )}

      {/* Newly Surfaced Smooth Jet-Black Hot Asphalt Behind Steamroller */}
      {pavedWidth > 0 && (
        <g>
          <rect x="0" y="1469" width={pavedWidth} height="451" fill="#1e293b" />
          <line
            x1="0"
            y1="1605"
            x2={pavedWidth}
            y2="1605"
            stroke="#f8fafc"
            strokeWidth="6"
            strokeDasharray="44 28"
          />
        </g>
      )}

      {/* Rain Streaks Overlay when mood === "rain" */}
      {mood === "rain" && (
        <g opacity="0.45">
          {Array.from({ length: 18 }).map((_, idx) => {
            const rx = ((idx * 68 + frame * 5) % 1160) - 40;
            const ry = ((idx * 115 + frame * 18) % 1650) + 120;
            return (
              <line
                key={`rain-${idx}`}
                x1={rx}
                y1={ry}
                x2={rx - 14}
                y2={ry + 44}
                stroke="#e0f2fe"
                strokeWidth="3"
                strokeLinecap="round"
              />
            );
          })}
        </g>
      )}
    </g>
  );
};

// ----------------------------------------------------------------------------
// FORWARD-FACING MOTORCYCLE RIDER (Facing Right === Moving Left-to-Right)
// ----------------------------------------------------------------------------
const MotorWarga: React.FC<{
  x: number;
  y?: number;
  wheelRot: number;
  braking?: boolean;
}> = ({ x, y = 1455, wheelRot, braking = false }) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx="105" cy="146" rx="92" ry="12" fill="rgba(15, 23, 42, 0.45)" />
    {/* Rear Wheel */}
    <g transform={`translate(45, 118) rotate(${wheelRot})`}>
      <circle cx="0" cy="0" r="28" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
      <line x1="-22" y1="0" x2="22" y2="0" stroke="#94a3b8" strokeWidth="2.5" />
    </g>
    {/* Front Wheel */}
    <g transform={`translate(168, 118) rotate(${wheelRot})`}>
      <circle cx="0" cy="0" r="28" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
      <line x1="-22" y1="0" x2="22" y2="0" stroke="#94a3b8" strokeWidth="2.5" />
    </g>
    {/* Red Scooter Body Facing Strictly Right */}
    <path
      d="M 28 84 L 78 84 L 106 105 L 146 105 L 154 48 L 176 52 L 182 112 L 32 114 Z"
      fill="#dc2626"
      stroke="#0f172a"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    {/* Rider with Helmet */}
    <path d="M 55 72 L 72 22 L 105 26 L 142 54" fill="none" stroke="#1e293b" strokeWidth="14" strokeLinecap="round" />
    <circle cx="88" cy="14" r="18" fill="#f8fafc" stroke="#0f172a" strokeWidth="3.5" />
    <rect x="94" y="8" width="14" height="10" rx="3" fill="#0f172a" />
    {/* Headlight on Right */}
    <rect x="172" y="58" width="14" height="16" rx="5" fill="#fef08a" stroke="#0f172a" strokeWidth="2.5" />
    {/* Red Taillight on Left (Flashing brighter when braking for potholes!) */}
    <rect x="22" y="84" width="10" height="12" rx="3" fill={braking ? "#ef4444" : "#991b1b"} />
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: JALAN BERLUBANG & BERDEBU DI MUSIM KEMARAU
// ----------------------------------------------------------------------------
const Scene1DustyPotholes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed pop so frames 0..57 behind CoverBadge remain clear
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const motorX = interpolate(frame, [25, 270], [-220, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bumpY =
    Math.abs(motorX - 195) < 55 || Math.abs(motorX - 485) < 60
      ? -Math.abs(Math.sin(frame * 0.8)) * 14
      : 0;
  const wheelRot = interpolate(frame, [25, 270], [0, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dustExpand = interpolate(frame % 90, [0, 90], [0.4, 1.3]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RegionalRoadBackdrop mood="dry" pavedProgress={0} />
      </svg>

      {/* Shopkeeper Coughing/Shielding Face on Dusty Sidewalk */}
      <div style={{ position: "absolute", left: 105, top: 1065 }}>
        <DedaunCharacter role="ibu_warung" scale={0.68} facing="right" action="shocked" hideProps />
      </div>

      {/* Dusty Forward Motorbike Wobbling Over Potholes + Swirl Dust Puffs */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g opacity="0.55">
          <circle cx={motorX - 24} cy="1575" r={22 * dustExpand} fill="#d6d3d1" />
          <circle cx={motorX - 58} cy="1560" r={16 * dustExpand} fill="#e7e5e4" />
        </g>

        <MotorWarga x={motorX} y={1455 + bumpY} wheelRot={wheelRot} braking={bumpY < -2} />

        <g opacity={interpolate(frame, [56, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <DedaunTopInfoCard
            title="JALAN BERLUBANG BERBULAN-BULAN"
            line1="Lubang menganga & debu kemarau menyelimuti kios warga"
            line2="Pengendara motor terus terjebak guncangan setiap pagi"
            line3="Kondisi Jalan Utama Daerah • Musim Kemarau"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: MUSIM HUJAN — KUBANGAN AIR KERUH & ZIG-ZAG PENGENDARA
// ----------------------------------------------------------------------------
const Scene2RainMudPuddles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const motorX = interpolate(frame, [30, 310], [-200, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const zigzagY = Math.sin(frame * 0.1) * 28;
  const wheelRot = interpolate(frame, [30, 310], [0, 900], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RegionalRoadBackdrop mood="rain" pavedProgress={0} />
      </svg>

      {/* Pedestrian jumping back on sidewalk dodging puddle splashes */}
      <div style={{ position: "absolute", left: 265, top: 1065 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="right" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <MotorWarga x={motorX} y={1470 + zigzagY} wheelRot={wheelRot} braking />

        <DedaunTopInfoCard
          title="KUBANGAN AIR SAAT HUJAN"
          line1="Aspal berlubang langsung berubah jadi kolam lumpur keruh"
          line2="Pengendara wajib rem mendadak menghindari jebakan batu"
          line3="Musim Hujan • Risiko Tergelincir Setiap Hari"
          bgColor="rgba(241, 245, 249, 0.96)"
          strokeColor="#0284c7"
          titleColor="#0c4a6e"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: KELUHAN WARGA & BATANG KAYU PENANDA LUBANG
// ----------------------------------------------------------------------------
const Scene3CitizenSignsAndReports: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RegionalRoadBackdrop mood="dry" pavedProgress={0} />

        {/* Classic Indonesian Homemade Hazard Marker inside Pothole (Pot Bekas + Kayu + Bendera) */}
        <g transform="translate(195, 1465)">
          <rect x="-26" y="72" width="52" height="32" rx="4" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
          <line x1="0" y1="84" x2="0" y2="-18" stroke="#78350f" strokeWidth="8" />
          <polygon points="4,-18 74,0 4,18" fill="#ef4444" stroke="#991b1b" strokeWidth="2.5" />
          <rect x="-92" y="-66" width="184" height="36" rx="10" fill="#fef08a" stroke="#b45309" strokeWidth="3" />
          <text x="0" y="-42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#78350f">
            ⚠ TANDA LUBANG WARGA
          </text>
        </g>
      </svg>

      {/* Citizen planting sign on left sidewalk */}
      <div style={{ position: "absolute", left: 45, top: 1065 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="right" action="proud" hideProps />
      </div>

      {/* Bureaucratic Clerk standing behind outdoor Complaint Counter Desk */}
      <div style={{ position: "absolute", left: 615, top: 1045 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.72} facing="left" action="idle" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={495}
          width={515}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#b45309"
        >
          {/* Tall stack of Citizen Reports & Calendar Stamp */}
          <rect x="65" y="-58" width="120" height="58" fill="#f8fafc" stroke="#334155" strokeWidth="3" />
          <line x1="65" y1="-38" x2="185" y2="-38" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="65" y1="-20" x2="185" y2="-20" stroke="#94a3b8" strokeWidth="2.5" />
          <rect x="230" y="-76" width="215" height="76" rx="8" fill="#fffbeb" stroke="#d97706" strokeWidth="3" />
          <text x="337" y="-44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#92400e">
            STATUS USULAN:
          </text>
          <text x="337" y="-20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#dc2626">
            “TUNGGU ANGGARAN”
          </text>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="LAPORAN WARGA TAK KUNJUNG TIBA"
          line1="Lubang ditandai seadanya memakai pot bekas & kayu"
          line2="Berbulan-bulan melapor hanya dijawab antre anggaran"
          line3="Realita Lapangan • Menunggu Tanpa Kepastian"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: KABAR MENGEJUTKAN — PEJABAT PUSAT MELINTAS ESOK PAGI!
// ----------------------------------------------------------------------------
const Scene4UrgentVipDispatch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const noticePop = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RegionalRoadBackdrop mood="dusk" pavedProgress={0} />
      </svg>

      {/* Shocked Local Official Rushing Out with VIP Route Dispatch */}
      <div style={{ position: "absolute", left: 195, top: 1065 }}>
        <DedaunCharacter role="pejabat" scale={0.70} facing="right" action="shocked" />
      </div>
      <div style={{ position: "absolute", left: 660, top: 1065 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="left" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Dispatch Memo Callout Bubble */}
        <g transform={`translate(540, 1110) scale(${noticePop})`}>
          <rect x="-215" y="-58" width="430" height="106" rx="18" fill="#fef08a" stroke="#dc2626" strokeWidth="4.5" />
          <text x="0" y="-14" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#991b1b">
            🚨 KUNJUNGAN PEJABAT PUSAT!
          </text>
          <text x="0" y="22" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#1e293b">
            Rute ini dilewati BESOK JAM 08.00!
          </text>
        </g>

        <DedaunTopInfoCard
          title="KABAR MENDADAK SORE HARI"
          line1="Tiba-tiba ada jadwal rombongan pejabat pusat melintas"
          line2="Jalan sepi mendadak menjadi proyek paling sibuk seketika"
          line3="Instruksi Kilat • Harus Mulus Sebelum Esok Pagi"
          bgColor="rgba(254, 242, 242, 0.96)"
          strokeColor="#dc2626"
          titleColor="#991b1b"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: DISULAP DALAM SATU MALAM — ASPAL MULUS, CAT KANSTIN & BABAT RUMPUT
// ----------------------------------------------------------------------------
const Scene5OvernightMiraclePaving: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Forward-facing Asphalt Steamroller moving strictly LEFT -> RIGHT!
  const rollerX = interpolate(frame, [10, 320], [-140, 990], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [10, 320], [0, 720], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pavedProgress = interpolate(rollerX, [-60, 960], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RegionalRoadBackdrop mood="night_work" pavedProgress={pavedProgress} />
      </svg>

      {/* Overnight Crews Painting Curb & Clearing Grass */}
      <div style={{ position: "absolute", left: 175, top: 1070 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.65} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 745, top: 1070 }}>
        <DedaunCharacter role="perantau" scale={0.65} facing="left" action="carry_walk" hideProps />
      </div>

      {/* Heavy Asphalt Steamroller Driving Forward Left-to-Right (Paving Smooth Behind It!) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform={`translate(${rollerX}, 1445)`}>
          <ellipse cx="120" cy="146" rx="115" ry="14" fill="rgba(0, 0, 0, 0.55)" />
          {/* Rear Traction Tire */}
          <g transform={`translate(45, 112) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="34" fill="#0f172a" stroke="#94a3b8" strokeWidth="5" />
            <line x1="-26" y1="0" x2="26" y2="0" stroke="#cbd5e1" strokeWidth="3" />
          </g>
          {/* Yellow Heavy Compactor Body Facing Right */}
          <rect x="28" y="34" width="135" height="72" rx="8" fill="#eab308" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="52" y="0" width="76" height="44" rx="6" fill="#38bdf8" stroke="#0f172a" strokeWidth="4" />
          {/* Heavy Steel Front Drum Roller Facing Strictly Right */}
          <g transform={`translate(185, 112) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="36" fill="#64748b" stroke="#0f172a" strokeWidth="5" />
            <circle cx="0" cy="0" r="14" fill="#cbd5e1" />
          </g>
          {/* Front Headlight */}
          <rect x="155" y="48" width="14" height="16" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="2.5" />
        </g>

        <DedaunTopInfoCard
          title="DISULAP HANYA DALAM SEMALAM!"
          line1="Lubang langsung ditimbun aspal hitam mulus di bawah lampu"
          line2="Kanstin dicat mengkilap & rumput liar dibabat bersih"
          line3="Proyek Kilat Tengah Malam • Demi Tamu Esok Pagi"
          bgColor="rgba(15, 23, 42, 0.94)"
          strokeColor="#facc15"
          titleColor="#fef08a"
          line1Color="#f8fafc"
          line2Color="#cbd5e1"
          line3Color="#38bdf8"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: ESOK PAGI JALAN MULUS SEMPURNA — ROMBONGAN MELINTAS & SENYUM WARGA
// ----------------------------------------------------------------------------
const Scene6SmoothVipConvoy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Smooth VIP Convoy gliding left-to-right on spotless morning road (ZERO bumps!)
  const sedanX = interpolate(frame, [20, 290], [-180, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const busX = sedanX - 380;
  const wheelRot = interpolate(frame, [20, 290], [0, 1080], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RegionalRoadBackdrop mood="clean_morning" pavedProgress={1} />
      </svg>

      {/* Residents on Spotless Sidewalk Watching with Knowing Smiles */}
      <div style={{ position: "absolute", left: 105, top: 1065 }}>
        <DedaunCharacter role="ibu_warung" scale={0.68} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 745, top: 1065 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="left" action="proud" hideProps />
      </div>

      {/* Spotless Forward VIP Black Sedan + Escort Bus + Z-Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForwardBus
          x={busX}
          y={1480}
          wheelRot={wheelRot}
          bodyFill="#0f172a"
          bannerText="ROMBONGAN VIP PUSAT"
        />

        {/* Lead Sleek Black VIP Sedan Facing Strictly Right */}
        <g transform={`translate(${sedanX}, 1500)`}>
          <ellipse cx="115" cy="128" rx="108" ry="12" fill="rgba(15, 23, 42, 0.45)" />
          <path
            d="M 10 86 L 26 42 L 138 38 L 195 66 L 222 76 L 222 106 L 10 106 Z"
            fill="#0f172a"
            stroke="#cbd5e1"
            strokeWidth="3.5"
          />
          <polygon points="36,46 132,44 176,68 36,68" fill="#38bdf8" opacity="0.7" />
          {/* VIP Plate & Headlight */}
          <rect x="208" y="80" width="16" height="14" rx="4" fill="#fef08a" />
          <g transform={`translate(56, 108) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="24" fill="#1e293b" stroke="#e2e8f0" strokeWidth="4" />
          </g>
          <g transform={`translate(178, 108) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="24" fill="#1e293b" stroke="#e2e8f0" strokeWidth="4" />
          </g>
        </g>

        {/* Knowing Irony Speech Bubble from Residents */}
        <g transform="translate(265, 1035)">
          <rect x="0" y="0" width="380" height="58" rx="20" fill="#fffbeb" stroke="#d97706" strokeWidth="3.5" />
          <text x="190" y="35" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#78350f">
            “Ternyata bisa cepat kalau ada tamu penting...”
          </text>
        </g>

        <DedaunTopInfoCard
          title="LANCAR JAYA DI PAGI HARI"
          line1="Rombongan pejabat melaju mulus tanpa satu guncangan pun"
          line2="Warga hanya tersenyum maklum menyaksikan keajaiban semalam"
          line3="Sentilan Realita Sosial • Negeri Dongeng"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN COMPOSITION
// ----------------------------------------------------------------------------
export const JalanDisulapPejabatExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <VehicleSfxCue from={75} kind="motorcycle" durationInFrames={95} volume={0.44} />
      <SceneSfxCue from={370} sfx="rain" durationInFrames={160} volume={0.22} />
      <VehicleSfxCue from={460} kind="motorcycle" durationInFrames={95} volume={0.42} />
      <VehicleSfxCue from={565} kind="horn" durationInFrames={55} volume={0.32} />
      <SceneSfxCue from={1105} sfx="stamp" durationInFrames={65} volume={0.58} />
      <SceneSfxCue from={1435} sfx="construction" durationInFrames={145} volume={0.52} />
      <VehicleSfxCue from={1815} kind="car_pass" durationInFrames={100} volume={0.5} />
      <VehicleSfxCue from={1910} kind="horn" durationInFrames={60} volume={0.32} />
    </>
  );

  return (
    <DedaunSceneShell
      narrationFile="audio/jalan_disulap_narasi.mp3"
      subtitleWords={subtitleData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="REALITA SOSIAL & BIROKRASI"
      badgeTitle="JALAN DISULAP SEMALAM"
      bgmVolume={0.14}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1DustyPotholes />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2RainMudPuddles />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3CitizenSignsAndReports />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4UrgentVipDispatch />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5OvernightMiraclePaving />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6SmoothVipConvoy />
      </Sequence>
    </DedaunSceneShell>
  );
};
