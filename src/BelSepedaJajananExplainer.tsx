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
  DedaunSceneShell,
  DedaunTopInfoCard,
  SceneSfxCue,
  VehicleSfxCue,
} from "./components/dedaun";
import type { WordCue } from "./components/dedaun/DedaunSubtitle";
import subtitleData from "../content/bel-sepeda-jajanan/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Cut points aligned directly to narration pauses (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 313; // 0..313
const SCENE_2_START = 313;
const SCENE_2_DUR = 328; // 313..641
const SCENE_3_START = 641;
const SCENE_3_DUR = 334; // 641..975
const SCENE_4_START = 975;
const SCENE_4_DUR = 374; // 975..1349
const SCENE_5_START = 1349;
const SCENE_5_DUR = 342; // 1349..1691
const SCENE_6_START = 1691;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1691..2057

// ----------------------------------------------------------------------------
// SHARED FULL-CANVAS INDONESIAN SCHOOL GATE & SHADY GANG BACKDROP
// ----------------------------------------------------------------------------
const AfternoonNeighborhoodBackdrop: React.FC<{
  sunsetWarmth?: number;
  gateOpen?: boolean;
}> = ({ sunsetWarmth = 0, gateOpen = true }) => {
  const frame = useCurrentFrame();
  const flagWave = Math.sin(frame * 0.14) * 5;
  const sunGlow = 0.85 + Math.sin(frame * 0.06) * 0.08;

  const skyTop = sunsetWarmth > 0.5 ? "#fdba74" : "#bae6fd";
  const skyMid = sunsetWarmth > 0.5 ? "#fed7aa" : "#fef3c7";
  const skyBottom = sunsetWarmth > 0.5 ? "#fb923c" : "#fde68a";

  return (
    <g>
      <defs>
        <linearGradient id="belSkyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="55%" stopColor={skyMid} />
          <stop offset="100%" stopColor={skyBottom} />
        </linearGradient>
        <linearGradient id="asphaltGangGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="40%" stopColor="#475569" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>

      {/* Sky Canvas */}
      <rect x="0" y="0" width="1080" height="1420" fill="url(#belSkyGrad)" />

      {/* Warm Afternoon Sun placed cleanly at upper-right sky */}
      <circle
        cx="890"
        cy={sunsetWarmth > 0.5 ? 540 : 480}
        r={96 * sunGlow}
        fill="rgba(253, 224, 71, 0.35)"
      />
      <circle
        cx="890"
        cy={sunsetWarmth > 0.5 ? 540 : 480}
        r="54"
        fill={sunsetWarmth > 0.5 ? "#fb923c" : "#fef08a"}
      />

      {/* Soft Fluffy Clouds */}
      <g transform={`translate(${(frame * 0.25) % 120}, 0)`} opacity="0.72">
        <ellipse cx="190" cy="480" rx="115" ry="34" fill="#ffffff" />
        <ellipse cx="240" cy="462" rx="70" ry="32" fill="#ffffff" />
        <ellipse cx="640" cy="445" rx="95" ry="28" fill="#fffbeb" />
      </g>

      {/* Distant Neighborhood Houses & Terracotta Roofs */}
      <g>
        {/* Left side neighborhood house */}
        <rect x="-10" y="1060" width="235" height="305" fill="#fef3c7" stroke="#78350f" strokeWidth="4" />
        <polygon points="-25,1060 110,975 240,1060" fill="#c2410c" stroke="#7c2d12" strokeWidth="4" />
        <rect x="35" y="1125" width="66" height="82" rx="4" fill="#7dd3fc" stroke="#78350f" strokeWidth="4" />
        <line x1="68" y1="1125" x2="68" y2="1207" stroke="#78350f" strokeWidth="3" />
        <rect x="132" y="1145" width="58" height="175" fill="#92400e" stroke="#451a03" strokeWidth="4" />

        {/* Main SD Negeri School Building behind wall */}
        <rect x="260" y="965" width="545" height="395" fill="#fffbeb" stroke="#78350f" strokeWidth="4" />
        <polygon points="235,965 532,855 830,965" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="4.5" />
        {/* School pediment */}
        <polygon points="445,965 532,895 620,965" fill="#fef08a" stroke="#78350f" strokeWidth="3.5" />
        <rect x="405" y="925" width="255" height="34" rx="6" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
        <text
          x="532"
          y="949"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans"
          fontSize="20"
          fontWeight="900"
          fill="#fef08a"
        >
          SD NEGERI HARAPAN
        </text>
        {/* School Classroom Windows */}
        {[290, 385, 605, 700].map((wx, idx) => (
          <g key={idx}>
            <rect x={wx} y="1025" width="76" height="96" rx="4" fill="#bae6fd" stroke="#78350f" strokeWidth="3.5" />
            <line x1={wx + 38} y1="1025" x2={wx + 38} y2="1121" stroke="#78350f" strokeWidth="2.5" />
            <line x1={wx} y1="1073" x2={wx + 76} y2="1073" stroke="#78350f" strokeWidth="2.5" />
          </g>
        ))}

        {/* Flagpole with Merah Putih */}
        <line x1="295" y1="860" x2="295" y2="1220" stroke="#cbd5e1" strokeWidth="6" />
        <circle cx="295" cy="856" r="6" fill="#facc15" />
        <path
          d={`M 298 864 Q 332 ${860 + flagWave} 364 866 L 364 892 Q 332 ${886 + flagWave} 298 892 Z`}
          fill="#dc2626"
        />
        <path
          d={`M 298 892 Q 332 ${886 + flagWave} 364 892 L 364 918 Q 332 ${912 + flagWave} 298 918 Z`}
          fill="#ffffff"
          stroke="#cbd5e1"
          strokeWidth="1"
        />

        {/* Right Side Shady Gang Houses */}
        <rect x="835" y="1030" width="265" height="335" fill="#fed7aa" stroke="#78350f" strokeWidth="4" />
        <polygon points="815,1030 965,940 1105,1030" fill="#9a3412" stroke="#7c2d12" strokeWidth="4" />
        <rect x="875" y="1095" width="84" height="86" rx="4" fill="#bae6fd" stroke="#78350f" strokeWidth="3.5" />
      </g>

      {/* Lush Shady Roadside Trees */}
      <g>
        {/* Left Mango/Ketapang Tree */}
        <rect x="135" y="1100" width="38" height="270" fill="#78350f" stroke="#451a03" strokeWidth="4" />
        <circle cx="154" cy="1030" r="102" fill="#15803d" stroke="#14532d" strokeWidth="4" />
        <circle cx="88" cy="1065" r="76" fill="#16a34a" stroke="#14532d" strokeWidth="3.5" />
        <circle cx="216" cy="1070" r="72" fill="#22c55e" stroke="#14532d" strokeWidth="3.5" />

        {/* Right Gang Tree */}
        <rect x="920" y="1080" width="38" height="290" fill="#78350f" stroke="#451a03" strokeWidth="4" />
        <circle cx="940" cy="1010" r="105" fill="#15803d" stroke="#14532d" strokeWidth="4" />
        <circle cx="870" cy="1050" r="74" fill="#16a34a" stroke="#14532d" strokeWidth="3.5" />
        <circle cx="1008" cy="1045" r="76" fill="#22c55e" stroke="#14532d" strokeWidth="3.5" />
      </g>

      {/* School Brick Perimeter Wall & Open Wrought-Iron Gate */}
      <g>
        {/* Brick fence walls left & right of gate */}
        <rect x="0" y="1220" width="340" height="150" fill="#fef08a" stroke="#78350f" strokeWidth="4" />
        <rect x="740" y="1220" width="340" height="150" fill="#fef08a" stroke="#78350f" strokeWidth="4" />
        <rect x="0" y="1210" width="345" height="18" fill="#b45309" stroke="#78350f" strokeWidth="3" />
        <rect x="735" y="1210" width="345" height="18" fill="#b45309" stroke="#78350f" strokeWidth="3" />

        {/* Gate Pillars */}
        <rect x="330" y="1145" width="44" height="225" fill="#e2e8f0" stroke="#475569" strokeWidth="4" />
        <rect x="322" y="1132" width="60" height="22" rx="4" fill="#9a3412" stroke="#451a03" strokeWidth="3.5" />
        <rect x="706" y="1145" width="44" height="225" fill="#e2e8f0" stroke="#475569" strokeWidth="4" />
        <rect x="698" y="1132" width="60" height="22" rx="4" fill="#9a3412" stroke="#451a03" strokeWidth="3.5" />

        {/* Open Iron Gate Leaves */}
        {gateOpen ? (
          <g>
            <g transform="translate(374, 1185)">
              <rect x="0" y="0" width="48" height="182" fill="rgba(15, 23, 42, 0.08)" stroke="#0f172a" strokeWidth="4" />
              {[12, 24, 36].map((gx) => (
                <line key={gx} x1={gx} y1="0" x2={gx} y2="182" stroke="#0f172a" strokeWidth="3.5" />
              ))}
            </g>
            <g transform="translate(658, 1185)">
              <rect x="0" y="0" width="48" height="182" fill="rgba(15, 23, 42, 0.08)" stroke="#0f172a" strokeWidth="4" />
              {[12, 24, 36].map((gx) => (
                <line key={gx} x1={gx} y1="0" x2={gx} y2="182" stroke="#0f172a" strokeWidth="3.5" />
              ))}
            </g>
          </g>
        ) : null}
      </g>

      {/* Paved Sidewalk (Trotoar) & Kanstin Belang Hitam-Putih */}
      <rect x="0" y="1370" width="1080" height="82" fill="#e2e8f0" stroke="#64748b" strokeWidth="3" />
      <rect x="0" y="1445" width="1080" height="24" fill="#f8fafc" stroke="#1e293b" strokeWidth="3" />
      {Array.from({ length: 9 }).map((_, idx) => (
        <rect
          key={idx}
          x={idx * 120}
          y="1445"
          width="60"
          height="24"
          fill="#0f172a"
        />
      ))}

      {/* Neighborhood Asphalt Alley Road (Y = 1469..1920) */}
      <rect x="0" y="1469" width="1080" height="451" fill="url(#asphaltGangGrad)" />
      <line
        x1="0"
        y1="1585"
        x2="1080"
        y2="1585"
        stroke="#fef08a"
        strokeWidth="6"
        strokeDasharray="34 26"
        opacity="0.7"
      />
      {/* Warm sunlight reflection strip on street */}
      <rect
        x="0"
        y="1685"
        width="1080"
        height="235"
        fill="rgba(15, 23, 42, 0.35)"
      />
    </g>
  );
};

// ----------------------------------------------------------------------------
// FORWARD-FACING SNACK BICYCLE CART (FACING RIGHT === TRAVEL DIRECTION)
// ----------------------------------------------------------------------------
const GerobakSepedaJajanan: React.FC<{
  x: number;
  y?: number;
  wheelRot: number;
  bellRingPhase?: number;
  showRider?: boolean;
}> = ({ x, y = 1365, wheelRot, bellRingPhase = 0, showRider = true }) => {
  const frame = useCurrentFrame();
  const isRinging = bellRingPhase > 0;
  const bellShake = isRinging ? Math.sin(frame * 1.4) * 8 : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 380,
        height: 310,
        pointerEvents: "none",
      }}
    >
      {/* Rider Pedaling Behind Handlebar (strictly facing right) */}
      {showRider && (
        <div
          style={{
            position: "absolute",
            left: 102,
            top: -195 + Math.abs(Math.sin(frame * 0.25)) * 4,
          }}
        >
          <DedaunCharacter
            role="pedagang_martabak"
            scale={0.62}
            facing="right"
            action="idle"
            hideProps
          />
        </div>
      )}

      {/* Bicycle & Hygienic Snack Cart Box (SVG strictly synced) */}
      <svg
        width="380"
        height="310"
        viewBox="0 0 380 310"
        style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
      >
        {/* Soft Road Shadow */}
        <ellipse cx="185" cy="245" rx="165" ry="16" fill="rgba(15, 23, 42, 0.42)" />

        {/* Rear Wheel */}
        <g transform={`translate(76, 195) rotate(${wheelRot})`}>
          <circle cx="0" cy="0" r="44" fill="none" stroke="#0f172a" strokeWidth="10" />
          <circle cx="0" cy="0" r="37" fill="none" stroke="#cbd5e1" strokeWidth="3" />
          {[0, 45, 90, 135].map((deg) => (
            <line
              key={deg}
              x1={-36 * Math.cos((deg * Math.PI) / 180)}
              y1={-36 * Math.sin((deg * Math.PI) / 180)}
              x2={36 * Math.cos((deg * Math.PI) / 180)}
              y2={36 * Math.sin((deg * Math.PI) / 180)}
              stroke="#e2e8f0"
              strokeWidth="2.5"
            />
          ))}
          <circle cx="0" cy="0" r="8" fill="#475569" />
        </g>

        {/* Front Wheel (Strictly Facing Right!) */}
        <g transform={`translate(300, 195) rotate(${wheelRot})`}>
          <circle cx="0" cy="0" r="44" fill="none" stroke="#0f172a" strokeWidth="10" />
          <circle cx="0" cy="0" r="37" fill="none" stroke="#cbd5e1" strokeWidth="3" />
          {[0, 45, 90, 135].map((deg) => (
            <line
              key={deg}
              x1={-36 * Math.cos((deg * Math.PI) / 180)}
              y1={-36 * Math.sin((deg * Math.PI) / 180)}
              x2={36 * Math.cos((deg * Math.PI) / 180)}
              y2={36 * Math.sin((deg * Math.PI) / 180)}
              stroke="#e2e8f0"
              strokeWidth="2.5"
            />
          ))}
          <circle cx="0" cy="0" r="8" fill="#475569" />
        </g>

        {/* Bicycle Tubular Frame */}
        <path
          d="M 76 195 L 195 195 L 265 110 L 175 110 Z"
          fill="none"
          stroke="#dc2626"
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <line x1="300" y1="195" x2="256" y2="55" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
        {/* Handlebar facing right */}
        <path
          d="M 244 54 L 274 54 L 288 66"
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="8"
          strokeLinecap="round"
        />
        {/* Brass Bicycle Bell on Handlebar */}
        <g transform={`translate(282, 46) rotate(${bellShake})`}>
          <path d="M -12 4 A 12 12 0 0 1 12 4 Z" fill="#facc15" stroke="#92400e" strokeWidth="2.5" />
          <rect x="-4" y="4" width="8" height="6" fill="#475569" />
        </g>
        {/* Acoustic Kring-Kring Waves when bell rings */}
        {isRinging && (
          <g opacity={bellRingPhase}>
            <path
              d="M 304 28 Q 322 44 304 60"
              fill="none"
              stroke="#facc15"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M 318 18 Q 344 44 318 70"
              fill="none"
              stroke="#fef08a"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <rect x="295" y="-22" width="128" height="34" rx="14" fill="#fef08a" stroke="#b45309" strokeWidth="3" />
            <text
              x="359"
              y="1"
              textAnchor="middle"
              fontFamily="Plus Jakarta Sans"
              fontSize="16"
              fontWeight="900"
              fill="#78350f"
            >
              KRING! 🔔
            </text>
          </g>
        )}

        {/* Bicycle Front Headlight Lamp */}
        <rect x="274" y="102" width="22" height="16" rx="6" fill="#fef08a" stroke="#1e293b" strokeWidth="3" />

        {/* Wooden & Hygienic Glass Snack Cart Box (Rear Carrier) */}
        <rect x="14" y="88" width="154" height="92" rx="8" fill="#d97706" stroke="#1e293b" strokeWidth="4.5" />
        {/* Clean Striped Awning Roof */}
        <path d="M 4 20 L 176 20 L 168 38 L 12 38 Z" fill="#ef4444" stroke="#1e293b" strokeWidth="3.5" />
        {/* Sealed Clear Glass Showcase Window */}
        <rect x="22" y="38" width="138" height="50" fill="rgba(224, 242, 254, 0.72)" stroke="#0f172a" strokeWidth="3.5" />
        {/* Clean Snacks inside glass vitrine (Skewers & Sirup jar) */}
        <circle cx="52" cy="70" r="10" fill="#fde047" stroke="#b45309" strokeWidth="2" />
        <circle cx="72" cy="68" r="10" fill="#fde047" stroke="#b45309" strokeWidth="2" />
        <circle cx="92" cy="70" r="10" fill="#fb923c" stroke="#9a3412" strokeWidth="2" />
        <rect x="118" y="48" width="28" height="36" rx="4" fill="#f43f5e" stroke="#881337" strokeWidth="2" />
        <rect x="116" y="44" width="32" height="7" rx="2" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2" />
        {/* Cart Signboard */}
        <rect x="24" y="108" width="134" height="54" rx="6" fill="#fef9c3" stroke="#78350f" strokeWidth="3" />
        <text
          x="91"
          y="131"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans"
          fontSize="14"
          fontWeight="900"
          fill="#9a3412"
        >
          CILOK &amp; ES
        </text>
        <text
          x="91"
          y="151"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans"
          fontSize="12"
          fontWeight="800"
          fill="#15803d"
        >
          BERSIH &amp; HANGAT
        </text>
      </svg>
    </div>
  );
};

// ----------------------------------------------------------------------------
// SHINY INDONESIAN COIN TOKEN COMPONENT (FOR KIDS HOLDING POCKET MONEY)
// ----------------------------------------------------------------------------
const CoinChip: React.FC<{ cx: number; cy: number; label: string }> = ({
  cx,
  cy,
  label,
}) => (
  <g transform={`translate(${cx}, ${cy})`}>
    <circle cx="0" cy="0" r="24" fill="#facc15" stroke="#a16207" strokeWidth="3.5" />
    <circle cx="0" cy="0" r="18" fill="none" stroke="#fef08a" strokeWidth="2" />
    <text
      x="0"
      y="5"
      textAnchor="middle"
      fontFamily="Plus Jakarta Sans"
      fontSize="11"
      fontWeight="900"
      fill="#713f12"
    >
      {label}
    </text>
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: SUASANA JAM PULANG DI GERBANG SEKOLAH
// ----------------------------------------------------------------------------
const Scene1SchoolDismissal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed TopInfoCard so frames 0..57 remain 100% clear for CoverBadge center card
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const bellSwing = Math.sin(frame * 0.25) * 12;
  const kidWalk1 = interpolate(frame, [0, 313], [390, 445], {
    extrapolateRight: "clamp",
  });
  const kidWalk2 = interpolate(frame, [0, 313], [595, 550], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Background SVG World */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <AfternoonNeighborhoodBackdrop gateOpen />

        {/* Hanging School Brass Bell near Gate Pillar */}
        <g transform={`translate(352, 1110) rotate(${bellSwing})`}>
          <path d="M -14 14 L 14 14 L 18 28 L -18 28 Z" fill="#facc15" stroke="#78350f" strokeWidth="3" />
          <circle cx="0" cy="30" r="4.5" fill="#78350f" />
        </g>
        {/* Subtle Dismissal Sound Ripples */}
        <g opacity={interpolate(Math.sin(frame * 0.22), [-1, 1], [0.2, 0.85])}>
          <path d="M 380 1122 Q 396 1132 380 1142" fill="none" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
          <path d="M 392 1114 Q 416 1132 392 1150" fill="none" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </svg>

      {/* Proportional Schoolchildren chatting on School Gate Sidewalk (top=1125 -> feet=1565) */}
      <div style={{ position: "absolute", left: kidWalk1 - 130, top: 1125 }}>
        <DedaunCharacter role="perantau" scale={0.48} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: kidWalk2 - 130, top: 1125 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.47} facing="left" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 685, top: 1125 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.49} facing="left" action="idle" hideProps />
      </div>

      {/* Z-TOP Info Card (pops smoothly after CoverBadge docks at frame 58) */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <g opacity={interpolate(frame, [56, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <DedaunTopInfoCard
            title="JAM PULANG DI UJUNG GANG"
            line1="Gerbang sekolah ramai dipadati anak-anak di sore hari"
            line2="Semua menanti kejutan kecil paling dirindukan"
            line3="Suasana Teduh • Pukul 14.30 WIB"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: BUNYI BEL SEPEDA KRING-KRING & KETUKAN GEROBAK MENDEKAT
// ----------------------------------------------------------------------------
const Scene2BellApproaches: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Cart strictly moves FORWARD (left to right, matching facing direction)
  const cartX = interpolate(frame, [0, 290], [-300, 290], {
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [0, 290], [0, 720], {
    extrapolateRight: "clamp",
  });
  const bellRingPhase =
    (frame >= 10 && frame <= 85) || (frame >= 88 && frame <= 165)
      ? 0.95
      : 0;
  const knockPop =
    frame >= 155 && frame <= 265
      ? interpolate(Math.sin((frame - 155) * 0.28), [-1, 1], [0.25, 1])
      : 0;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <AfternoonNeighborhoodBackdrop gateOpen />
      </svg>

      {/* Kids on Right Sidewalk Turning Excitedly Toward Approaching Cart */}
      <div style={{ position: "absolute", left: 645, top: 1125 }}>
        <DedaunCharacter role="perantau" scale={0.48} facing="left" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 745, top: 1125 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.47} facing="left" action="laugh" hideProps />
      </div>

      {/* Forward-Moving Snack Bicycle Cart with Rider */}
      <GerobakSepedaJajanan
        x={cartX}
        y={1360}
        wheelRot={wheelRot}
        bellRingPhase={bellRingPhase}
        showRider
      />

      {/* Acoustic Knock Cue + Z-Top Info Card */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        {knockPop > 0 && (
          <g transform={`translate(${cartX + 50}, 1295)`} opacity={knockPop}>
            <rect x="-78" y="-22" width="156" height="40" rx="16" fill="#fef3c7" stroke="#b45309" strokeWidth="3.5" />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fontFamily="Plus Jakarta Sans"
              fontSize="16"
              fontWeight="900"
              fill="#78350f"
            >
              TOK! TOK! 🥣
            </text>
          </g>
        )}

        <DedaunTopInfoCard
          title="BEL SEPEDA & KETUKAN KAYU"
          line1="Suara bel kring-kring menggema dari tikungan gang"
          line2="Aroma cilok hangat & es sirup mengundang anak-anak"
          line3="Gerobak Sepeda Penuh Warna • Melaju Perlahan"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: ANAK-ANAK BERLARIAN KECIL DENGAN UANG KOIN DI GENGGAMAN
// ----------------------------------------------------------------------------
const Scene3KidsRunWithCoins: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Kids jogging excitedly from left toward parked snack cart on right
  const runShift = interpolate(frame, [0, 210], [0, 200], {
    extrapolateRight: "clamp",
  });
  const isRunning = frame < 215;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <AfternoonNeighborhoodBackdrop gateOpen />
      </svg>

      {/* Parked Snack Cart & Friendly Vendor waiting on the Right */}
      <GerobakSepedaJajanan
        x={635}
        y={1360}
        wheelRot={0}
        bellRingPhase={frame < 65 ? 0.85 : 0}
        showRider={false}
      />
      <div style={{ position: "absolute", left: 530, top: 1095 }}>
        <DedaunCharacter role="pedagang_martabak" scale={0.70} facing="left" action="proud" hideProps />
      </div>

      {/* 4 Happy Schoolchildren Jogging with Coins */}
      <div style={{ position: "absolute", left: -20 + runShift, top: 1125 }}>
        <DedaunCharacter
          role="perantau"
          scale={0.48}
          facing="right"
          action={isRunning ? "walk" : "laugh"}
          hideProps
        />
      </div>
      <div style={{ position: "absolute", left: 75 + runShift, top: 1125 }}>
        <DedaunCharacter
          role="istri_pekerja"
          scale={0.46}
          facing="right"
          action={isRunning ? "carry_walk" : "laugh"}
          hideProps
        />
      </div>
      <div style={{ position: "absolute", left: 165 + runShift, top: 1125 }}>
        <DedaunCharacter
          role="pekerja_harian"
          scale={0.49}
          facing="right"
          action={isRunning ? "walk" : "laugh"}
          hideProps
        />
      </div>
      <div style={{ position: "absolute", left: 255 + runShift, top: 1125 }}>
        <DedaunCharacter
          role="sarjana"
          scale={0.47}
          facing="right"
          action={isRunning ? "walk" : "proud"}
          hideProps
        />
      </div>

      {/* Shiny Pocket Coins Carried in Hand + Z-Top Info Card */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <CoinChip cx={145 + runShift} cy={1375 + Math.sin(frame * 0.25) * 6} label="1000" />
        <CoinChip cx={245 + runShift} cy={1385 + Math.cos(frame * 0.28) * 6} label="500" />
        <CoinChip cx={345 + runShift} cy={1370 + Math.sin(frame * 0.22) * 6} label="2000" />

        <DedaunTopInfoCard
          title="KOIN RECEH DI GENGGAMAN"
          line1="Anak-anak berlarian kecil dengan wajah berbinar"
          line2="Koin seribu & dua ribuan disiapkan sejak istirahat pagi"
          line3="Antrean Riang • Tepi Jalan Depan Gerbang"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: MELAYANI SABAR DENGAN ETALASE KACA & KEBERSIHAN TERJAGA
// ----------------------------------------------------------------------------
const Scene4HygienicCartService: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const sparkleOpacity = 0.55 + Math.sin(frame * 0.2) * 0.4;

  return (
    <AbsoluteFill>
      {/* Background Neighborhood & Trash Bin */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <AfternoonNeighborhoodBackdrop gateOpen />
      </svg>

      {/* VENDOR BEHIND GEROBAK COUNTER (Natural Occlusion: top = tableY(1435) - 390 = 1045) */}
      <div style={{ position: "absolute", left: 530, top: 1045 }}>
        <DedaunCharacter role="pedagang_martabak" scale={0.72} facing="left" action="proud" hideProps />
      </div>

      {/* FOREGROUND HYGIENIC SNACK COUNTER (Covers Vendor's Waist & Legs Cleanly) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <DedaunForegroundDesk
          x={350}
          width={600}
          tableY={1435}
          bodyFill="#b45309"
          panelFill="#92400e"
          trimFill="#f59e0b"
        >
          {/* Painted Cart Front Banner */}
          <rect x="95" y="74" width="410" height="92" rx="10" fill="#fef9c3" stroke="#78350f" strokeWidth="3.5" />
          <text
            x="300"
            y="112"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="21"
            fontWeight="900"
            fill="#9a3412"
          >
            JAJANAN SEHAT &amp; BERSIH
          </text>
          <text
            x="300"
            y="146"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="16"
            fontWeight="800"
            fill="#15803d"
          >
            ETALASE TERTUTUP • PENJEPIT HIGIENIS
          </text>

          {/* Sealed Glass Showcase (Etalase Kaca Tertutup Rapat) */}
          <rect x="28" y="-128" width="295" height="128" rx="8" fill="rgba(224, 242, 254, 0.58)" stroke="#0f172a" strokeWidth="4" />
          <line x1="28" y1="-64" x2="323" y2="-64" stroke="#64748b" strokeWidth="3" />
          {/* Clean skewers & warm snacks inside glass case */}
          {[68, 102, 136, 170].map((sx, idx) => (
            <g key={idx} transform={`translate(${sx}, -88)`}>
              <line x1="0" y1="-16" x2="0" y2="20" stroke="#92400e" strokeWidth="3" />
              <circle cx="0" cy="-14" r="8" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
              <circle cx="0" cy="0" r="8" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
            </g>
          ))}
          {[75, 118, 162, 205, 248].map((tx, idx) => (
            <rect
              key={idx}
              x={tx}
              y="-34"
              width="30"
              height="26"
              rx="6"
              fill="#fb923c"
              stroke="#9a3412"
              strokeWidth="2.5"
            />
          ))}
          {/* Label Pill above Etalase */}
          <rect x="52" y="-164" width="246" height="30" rx="12" fill="#dcfce7" stroke="#15803d" strokeWidth="2.5" />
          <text
            x="175"
            y="-144"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="13"
            fontWeight="900"
            fill="#14532d"
          >
            KACA TERTUTUP RAPAT
          </text>

          {/* Covered Red Sirup Jar with Clean Ladle */}
          <rect x="348" y="-110" width="94" height="110" rx="10" fill="#fb7185" stroke="#881337" strokeWidth="4" />
          <rect x="342" y="-122" width="106" height="14" rx="4" fill="#e2e8f0" stroke="#0f172a" strokeWidth="3" />
          <text x="395" y="-48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#ffffff">
            ES SIRUP
          </text>

          {/* Clean Folded Napkin Cloth & Stainless Tongs */}
          <rect x="466" y="-22" width="96" height="22" rx="5" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
          <path d="M 480 -56 L 520 -26 L 486 -26" fill="none" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />

          {/* Sparkling Hygiene Stars */}
          <g opacity={sparkleOpacity}>
            <polygon points="330,-142 335,-130 347,-125 335,-120 330,-108 325,-120 313,-125 325,-130" fill="#fef08a" stroke="#eab308" strokeWidth="1.5" />
            <polygon points="560,-58 564,-49 573,-45 564,-41 560,-32 556,-41 547,-45 556,-49" fill="#fef08a" stroke="#eab308" strokeWidth="1.5" />
          </g>
        </DedaunForegroundDesk>

        {/* Tidy Mini Trash Bin beside Cart */}
        <g transform="translate(972, 1520)">
          <path d="M 6 16 L 68 16 L 60 112 L 14 112 Z" fill="#16a34a" stroke="#0f172a" strokeWidth="4" />
          <rect x="0" y="0" width="74" height="16" rx="5" fill="#15803d" stroke="#0f172a" strokeWidth="3.5" />
          <text x="37" y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#ffffff">
            SAMPAH
          </text>
        </g>
      </svg>

      {/* Happy Elementary Kids Waiting Politely in Front Left of Cart */}
      <div style={{ position: "absolute", left: 105, top: 1135 }}>
        <DedaunCharacter role="perantau" scale={0.48} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: -5, top: 1135 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.47} facing="right" action="idle" hideProps />
      </div>

      {/* Z-TOP Info Card */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <DedaunTopInfoCard
          title="SABAR & MENJAGA KEBERSIHAN"
          line1="Etalase kaca selalu tertutup rapat dari debu jalan"
          line2="Penjepit bersih & tempat sampah mini dijaga setiap hari"
          line3="Senyum Ramah • Higienis Untuk Anak-Anak"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: PESANAN KECIL DILAYANI SEPENUH HATI
// ----------------------------------------------------------------------------
const Scene5WarmSmallOrders: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const snackBob = Math.sin(frame * 0.16) * 5;
  const heartFloat = interpolate(frame % 120, [0, 120], [0, -36]);
  const heartOpacity = interpolate(frame % 120, [0, 30, 95, 120], [0, 1, 1, 0]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <AfternoonNeighborhoodBackdrop gateOpen />
      </svg>

      {/* Smiling Vendor Behind Cart Serving Gently */}
      <div style={{ position: "absolute", left: 530, top: 1045 }}>
        <DedaunCharacter role="pedagang_martabak" scale={0.72} facing="left" action="laugh" hideProps />
      </div>

      {/* Cart Counter in Foreground */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <DedaunForegroundDesk
          x={350}
          width={600}
          tableY={1435}
          bodyFill="#b45309"
          panelFill="#92400e"
          trimFill="#f59e0b"
        >
          <rect x="28" y="-120" width="295" height="120" rx="8" fill="rgba(224, 242, 254, 0.56)" stroke="#0f172a" strokeWidth="4" />
          <rect x="95" y="74" width="410" height="92" rx="10" fill="#fef9c3" stroke="#78350f" strokeWidth="3.5" />
          <text x="300" y="114" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#9a3412">
            RP 1.000 — RP 2.000
          </text>
          <text x="300" y="146" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#15803d">
            DILAYANI RAMAH TANPA TERBURU-BURU
          </text>

          {/* Handing over clean paper-wrapped snack cup + sirup cup */}
          <g transform={`translate(24, ${-46 + snackBob})`}>
            <polygon points="-24,0 24,0 16,42 -16,42" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
            <circle cx="-6" cy="-6" r="8" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
            <circle cx="8" cy="-8" r="8" fill="#fb923c" stroke="#9a3412" strokeWidth="2" />
          </g>
        </DedaunForegroundDesk>
      </svg>

      {/* Queue of 3 Happy Kids Receiving Snacks */}
      <div style={{ position: "absolute", left: 175, top: 1135 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.48} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 85, top: 1135 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.47} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: -5, top: 1135 }}>
        <DedaunCharacter role="sarjana" scale={0.46} facing="right" action="idle" hideProps />
      </div>

      {/* Warm Heart Gesture & Z-Top Info Card */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <g transform={`translate(560, ${1165 + heartFloat})`} opacity={heartOpacity}>
          <path
            d="M 0 12 C -14 -4 -30 8 -18 24 L 0 42 L 18 24 C 30 8 14 -4 0 12 Z"
            fill="#ef4444"
            stroke="#991b1b"
            strokeWidth="2.5"
          />
        </g>

        <DedaunTopInfoCard
          title="NILAI TULUS DI BALIK RECEHAN"
          line1="Belanja seribu dua ribu disambut dengan senyum tulus"
          line2="Menyapa nama pelanggan kecil tanpa terburu-buru"
          line3="Semua Anak Merasa Dihargai • Hangat & Akrab"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: NOSTALGIA KEHANGATAN MASA KECIL YANG TAK PERNAH LEKANG
// ----------------------------------------------------------------------------
const Scene6NostalgicClosing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Vendor pedals forward along the warm sunset street to the right
  const cartX = interpolate(frame, [0, SCENE_6_DUR], [410, 960], {
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [0, SCENE_6_DUR], [0, 760], {
    extrapolateRight: "clamp",
  });

  // Kids stroll happily along sidewalk with snacks
  const stroll = interpolate(frame, [0, SCENE_6_DUR], [0, -110], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <AfternoonNeighborhoodBackdrop sunsetWarmth={1} gateOpen />
      </svg>

      {/* Happy Kids Waving Goodbye While Holding Afternoon Snacks */}
      <div style={{ position: "absolute", left: 165 + stroll, top: 1125 }}>
        <DedaunCharacter role="perantau" scale={0.48} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 265 + stroll, top: 1125 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.47} facing="right" action="laugh" hideProps />
      </div>

      {/* Vendor Pedaling Forward into Golden Sunset Light */}
      <GerobakSepedaJajanan
        x={cartX}
        y={1360}
        wheelRot={wheelRot}
        bellRingPhase={frame < 110 ? 0.85 : 0}
        showRider
      />

      {/* Nostalgic Musical Bell Echo & Z-Top Info Card */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <g opacity={interpolate(Math.sin(frame * 0.14), [-1, 1], [0.4, 0.95])}>
          <text x="240" y="1015" fontFamily="Plus Jakarta Sans" fontSize="34" fontWeight="900" fill="#fef08a">
            ♪ Kring-kring...
          </text>
        </g>

        <DedaunTopInfoCard
          title="KENANGAN HANGAT SEPANJANG MASA"
          line1="Bunyi bel sepeda sore hari adalah melodi masa kecil"
          line2="Dari gerobak sederhana tumbuh cerita kesabaran & ketulusan"
          line3="Kehangatan Lokal & Nostalgia • Negeri Dongeng"
          bgColor="rgba(255, 247, 237, 0.96)"
          strokeColor="#ea580c"
          titleColor="#9a3412"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN COMPOSITION
// ----------------------------------------------------------------------------
export const BelSepedaJajananExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={22} sfx="stamp" durationInFrames={55} volume={0.45} />
      <SceneSfxCue from={325} sfx="stamp" durationInFrames={65} volume={0.62} />
      <SceneSfxCue from={392} sfx="stamp" durationInFrames={65} volume={0.62} />
      <SceneSfxCue from={475} sfx="construction" durationInFrames={48} volume={0.32} />
      <SceneSfxCue from={665} sfx="stamp" durationInFrames={55} volume={0.5} />
      <SceneSfxCue from={1425} sfx="stamp" durationInFrames={50} volume={0.45} />
      <SceneSfxCue from={1720} sfx="stamp" durationInFrames={65} volume={0.55} />
      <VehicleSfxCue from={1790} kind="horn" durationInFrames={70} volume={0.2} />
    </>
  );

  return (
    <DedaunSceneShell
      narrationFile="audio/bel_sepeda_narasi.mp3"
      subtitleWords={subtitleData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="KEHANGATAN LOKAL & NOSTALGIA"
      badgeTitle="BEL SEPEDA JAJANAN"
      bgmVolume={0.14}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1SchoolDismissal />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2BellApproaches />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3KidsRunWithCoins />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4HygienicCartService />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5WarmSmallOrders />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6NostalgicClosing />
      </Sequence>
    </DedaunSceneShell>
  );
};
