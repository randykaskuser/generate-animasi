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
  CoverBadge,
  KineticSubtitle,
  KineticWord,
  SpeedLines,
  Stickman,
  Watermark,
} from "./components/timeforge";
import kineticSubtitlesData from "../content/jembatan-ampera/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 1858; // 60.92s @ 30 FPS

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// REUSABLE COMPONENT: DETAILED JEMBATAN AMPERA ARCHITECTURE
// Includes Twin 63m Towers, Portal Crossbeams, Diagonal Stay Cables,
// Approach Spans, Concrete Piers in Sungai Musi, and Movable 71m Center Span!
// ============================================================================
const AmperaBridgeStructure: React.FC<{
  bridgeColor: string;
  bridgeDarkColor: string;
  centerLiftY?: number; // 0 = normal road level, negative = lifted up
  showXRayCounterweights?: boolean;
  counterweightY?: number; // positive = descending down as bridge lifts up
  pulleyRotation?: number;
  showLockPins?: boolean;
}> = ({
  bridgeColor,
  bridgeDarkColor,
  centerLiftY = 0,
  showXRayCounterweights = false,
  counterweightY = 0,
  pulleyRotation = 0,
  showLockPins = false,
}) => {
  // Tower X coordinates: Left Tower = 250..350 (center 300), Right Tower = 730..830 (center 780)
  // Deck Y level = 1060, Tower Top Y = 460 (Height = 600px above deck, down to river pier at Y=1260)
  const deckY = 1060;
  const towerTopY = 460;
  const liftedDeckY = deckY + centerLiftY;

  return (
    <g transform="translate(0, 145)">
      {/* Concrete River Piers in Sungai Musi */}
      {[90, 265, 745, 920].map((px, idx) => (
        <g key={`pier-${idx}`} transform={`translate(${px}, 1110)`}>
          <rect
            x="0"
            y="0"
            width={idx === 1 || idx === 2 ? 70 : 50}
            height="190"
            rx="6"
            fill="#64748b"
            stroke="#0f172a"
            strokeWidth="4"
          />
          <rect
            x="-10"
            y="130"
            width={idx === 1 || idx === 2 ? 90 : 70}
            height="45"
            rx="6"
            fill="#475569"
            stroke="#0f172a"
            strokeWidth="4"
          />
        </g>
      ))}

      {/* Diagonal Suspension / Stay Cables from Towers to Side & Center Spans */}
      <g stroke="#cbd5e1" strokeWidth="3.5" opacity="0.9">
        {/* Left Tower Cables */}
        <line x1="280" y1="510" x2="40" y2={deckY} />
        <line x1="280" y1="540" x2="110" y2={deckY} />
        <line x1="280" y1="570" x2="185" y2={deckY} />
        <line x1="320" y1="510" x2="510" y2={deckY} />
        <line x1="320" y1="540" x2="445" y2={deckY} />
        <line x1="320" y1="570" x2="385" y2={deckY} />

        {/* Right Tower Cables */}
        <line x1="760" y1="510" x2="570" y2={deckY} />
        <line x1="760" y1="540" x2="635" y2={deckY} />
        <line x1="760" y1="570" x2="695" y2={deckY} />
        <line x1="800" y1="510" x2="1040" y2={deckY} />
        <line x1="800" y1="540" x2="970" y2={deckY} />
        <line x1="800" y1="570" x2="895" y2={deckY} />
      </g>

      {/* Main Curved Suspension Cable Catenary */}
      <path
        d={`M 0 680 Q 140 940 285 500 M 315 500 Q 540 920 765 500 M 795 500 Q 940 940 1080 680`}
        fill="none"
        stroke={bridgeColor}
        strokeWidth="8"
      />
      {/* Vertical Hanger Rods on Side Spans */}
      {[40, 90, 140, 190, 235, 845, 895, 945, 995, 1040].map((hx) => (
        <line
          key={`hanger-${hx}`}
          x1={hx}
          y1="720"
          x2={hx}
          y2={deckY}
          stroke="#94a3b8"
          strokeWidth="2.5"
        />
      ))}

      {/* LEFT APPROACH SPAN (0 to 265) */}
      <g>
        <rect
          x="0"
          y={deckY}
          width="275"
          height="52"
          fill={bridgeColor}
          stroke="#0f172a"
          strokeWidth="4"
        />
        {/* Truss Bracing on Left Span */}
        {[0, 45, 90, 135, 180, 225].map((tx) => (
          <path
            key={`ltruss-${tx}`}
            d={`M ${tx} ${deckY} L ${tx + 22} ${deckY + 52} L ${tx + 45} ${deckY}`}
            fill="none"
            stroke={bridgeDarkColor}
            strokeWidth="3.5"
          />
        ))}
      </g>

      {/* RIGHT APPROACH SPAN (805 to 1080) */}
      <g>
        <rect
          x="805"
          y={deckY}
          width="275"
          height="52"
          fill={bridgeColor}
          stroke="#0f172a"
          strokeWidth="4"
        />
        {[805, 850, 895, 940, 985, 1030].map((tx) => (
          <path
            key={`rtruss-${tx}`}
            d={`M ${tx} ${deckY} L ${tx + 22} ${deckY + 52} L ${tx + 45} ${deckY}`}
            fill="none"
            stroke={bridgeDarkColor}
            strokeWidth="3.5"
          />
        ))}
      </g>

      {/* VERTICAL LIFT HOIST CABLES (Connecting Top Pulleys to Center 71m Span) */}
      <line
        x1="342"
        y1={towerTopY + 30}
        x2="342"
        y2={liftedDeckY}
        stroke="#facc15"
        strokeWidth="5"
        strokeDasharray="10 6"
      />
      <line
        x1="738"
        y1={towerTopY + 30}
        x2="738"
        y2={liftedDeckY}
        stroke="#facc15"
        strokeWidth="5"
        strokeDasharray="10 6"
      />

      {/* MOVABLE 71-METER CENTER LIFT SPAN (X: 335 to 745) */}
      <g transform={`translate(0, ${centerLiftY})`}>
        <rect
          x="335"
          y={deckY}
          width="410"
          height="52"
          fill={bridgeColor}
          stroke="#0f172a"
          strokeWidth="4.5"
        />
        {/* Steel Truss Webbing on 71m Center Span */}
        {[340, 390, 440, 490, 540, 590, 640, 690].map((tx) => (
          <path
            key={`ctruss-${tx}`}
            d={`M ${tx} ${deckY} L ${tx + 25} ${deckY + 52} L ${tx + 50} ${deckY}`}
            fill="none"
            stroke="#0f172a"
            strokeWidth="3.5"
          />
        ))}
        {/* Safety Railing & Center Span Label */}
        <rect
          x="450"
          y={deckY + 12}
          width="180"
          height="28"
          rx="6"
          fill="#0f172a"
          stroke="#facc15"
          strokeWidth="2"
        />
        <text
          x="540"
          y={deckY + 31}
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans"
          fontSize="14"
          fontWeight="900"
          fill="#facc15"
        >
          BENTANG TENGAH 71 M
        </text>
      </g>

      {/* LEFT & RIGHT ICONIC 63-METER AMPERA TOWERS */}
      {[255, 735].map((towerX, tIdx) => (
        <g key={`tower-${tIdx}`} transform={`translate(${towerX}, ${towerTopY})`}>
          {/* Main Tower Vertical Columns */}
          <rect
            x="0"
            y="0"
            width="90"
            height="660"
            fill={showXRayCounterweights ? "rgba(15, 23, 42, 0.82)" : bridgeColor}
            stroke="#0f172a"
            strokeWidth="5"
          />
          {/* Inner Structural Bracing / Window Slots */}
          {!showXRayCounterweights &&
            [70, 160, 250, 340, 430, 520].map((by) => (
              <rect
                key={`slot-${by}`}
                x="18"
                y={by}
                width="54"
                height="62"
                rx="4"
                fill={bridgeDarkColor}
                stroke="#0f172a"
                strokeWidth="3"
              />
            ))}

          {/* Top Mechanical Housing / Crown of Tower */}
          <rect
            x="-12"
            y="-36"
            width="114"
            height="48"
            rx="6"
            fill={bridgeDarkColor}
            stroke="#0f172a"
            strokeWidth="5"
          />
          <rect
            x="10"
            y="-56"
            width="70"
            height="22"
            rx="4"
            fill={bridgeColor}
            stroke="#0f172a"
            strokeWidth="4"
          />

          {/* X-RAY VIEW: GIANT TOP PULLEY (KATROL BAJA) & 500-TON COUNTERWEIGHT */}
          {showXRayCounterweights && (
            <g>
              {/* Wire Rope from Pulley to Counterweight */}
              <line
                x1="45"
                y1="10"
                x2="45"
                y2={140 + counterweightY}
                stroke="#38bdf8"
                strokeWidth="5"
                strokeDasharray="8 5"
              />

              {/* Giant Rotating Steel Pulley Wheel (Sheave) at Tower Top */}
              <g transform={`translate(45, 5) rotate(${pulleyRotation})`}>
                <circle
                  cx="0"
                  cy="0"
                  r="26"
                  fill="#facc15"
                  stroke="#0f172a"
                  strokeWidth="4"
                />
                <line x1="-22" y1="0" x2="22" y2="0" stroke="#0f172a" strokeWidth="4" />
                <line x1="0" y1="-22" x2="0" y2="22" stroke="#0f172a" strokeWidth="4" />
                <circle cx="0" cy="0" r="8" fill="#ef4444" />
              </g>

              {/* 500-Ton Concrete Counterweight Block (Bandul Pemberat) */}
              <g transform={`translate(10, ${140 + counterweightY})`}>
                <rect
                  x="0"
                  y="0"
                  width="70"
                  height="155"
                  rx="8"
                  fill="#f59e0b"
                  stroke="#fef08a"
                  strokeWidth="4"
                />
                <rect x="8" y="14" width="54" height="32" rx="4" fill="#0f172a" />
                <text
                  x="35"
                  y="35"
                  textAnchor="middle"
                  fontFamily="Plus Jakarta Sans"
                  fontSize="13"
                  fontWeight="900"
                  fill="#fef08a"
                >
                  500 TON
                </text>
                <text
                  x="35"
                  y="78"
                  textAnchor="middle"
                  fontFamily="Plus Jakarta Sans"
                  fontSize="11"
                  fontWeight="900"
                  fill="#0f172a"
                >
                  BANDUL
                </text>
                <text
                  x="35"
                  y="96"
                  textAnchor="middle"
                  fontFamily="Plus Jakarta Sans"
                  fontSize="11"
                  fontWeight="900"
                  fill="#0f172a"
                >
                  BETON
                </text>
                {/* Downward Force Arrow */}
                <path
                  d="M 35 112 L 35 142 M 23 130 L 35 144 L 47 130"
                  stroke="#0f172a"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            </g>
          )}
        </g>
      ))}

      {/* Permanent Lock Pins (Shown in Scene 4 when lift mechanism is disabled) */}
      {showLockPins && (
        <g>
          <g transform={`translate(320, ${deckY - 10})`}>
            <rect
              x="0"
              y="0"
              width="48"
              height="72"
              rx="8"
              fill="#ef4444"
              stroke="#fef08a"
              strokeWidth="4"
            />
            <text
              x="24"
              y="42"
              textAnchor="middle"
              fontFamily="Plus Jakarta Sans"
              fontSize="24"
              fontWeight="900"
              fill="#ffffff"
            >
              🔒
            </text>
          </g>
          <g transform={`translate(712, ${deckY - 10})`}>
            <rect
              x="0"
              y="0"
              width="48"
              height="72"
              rx="8"
              fill="#ef4444"
              stroke="#fef08a"
              strokeWidth="4"
            />
            <text
              x="24"
              y="42"
              textAnchor="middle"
              fontFamily="Plus Jakarta Sans"
              fontSize="24"
              fontWeight="900"
              fill="#ffffff"
            >
              🔒
            </text>
          </g>
        </g>
      )}
    </g>
  );
};

// ============================================================================
// SCENE 1 (0 - 250f | 250f): HOOK — JEMBATAN AMPERA TERANGKAT BAGAI LIFT RAKSASA
// ============================================================================
const Scene1HookLiftRaksasa: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Center 71m span lifts up smoothly so the large cargo/passenger ship can pass
  const centerLiftY = interpolate(frame, [20, 145], [0, -290], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Large Cargo/Passenger Ship sailing forward (right-to-left) through Sungai Musi
  const shipX = interpolate(frame, [0, 250], [720, 150]);
  // Traditional Palembang Perahu Ketek sailing forward (left-to-right) in foreground
  const ketekX = interpolate(frame, [0, 250], [120, 780]);

  const badgePop = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 13 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0c4a6e", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="palembangSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="45%" stopColor="#0284c7" />
            <stop offset="80%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>
          <linearGradient id="musiRiverGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="50%" stopColor="#0c4a6e" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>
        </defs>

        {/* Full-Canvas Palembang Sunset Sky */}
        <rect x="0" y="0" width="1080" height="1365" fill="url(#palembangSunsetSky)" />

        {/* Glowing Sun Over Sungai Musi */}
        <circle cx="540" cy="965" r="140" fill="#fde047" opacity="0.35" />
        <circle cx="540" cy="965" r="95" fill="#fef08a" opacity="0.75" />

        {/* Distant Seberang Ulu & Ilir Riverbank Silhouette */}
        <path
          d="M 0 1305 L 180 1285 L 340 1300 L 760 1295 L 940 1280 L 1080 1300 L 1080 1365 L 0 1365 Z"
          fill="#1e293b"
        />

        {/* Wide Flowing Sungai Musi (Y: 1345 to 1720) */}
        <rect x="0" y="1345" width="1080" height="375" fill="url(#musiRiverGrad)" />

        {/* River Water Ripples */}
        {[1395, 1455, 1525, 1595, 1665].map((ry, idx) => (
          <line
            key={`ripple-${idx}`}
            x1={(idx * 130 + frame * 2) % 300}
            y1={ry}
            x2={((idx * 130 + frame * 2) % 300) + 680}
            y2={ry}
            stroke="#38bdf8"
            strokeWidth="3"
            strokeDasharray="45 35"
            opacity="0.45"
          />
        ))}

        {/* JEMBATAN AMPERA WITH LIFTING 71M CENTER SPAN */}
        <AmperaBridgeStructure
          bridgeColor="#dc2626"
          bridgeDarkColor="#991b1b"
          centerLiftY={centerLiftY}
        />

        {/* Upward Lift Motion Arrows & Height Callout */}
        <g transform={`translate(540, ${1125 + centerLiftY}) scale(${badgePop})`}>
          <rect
            x="-190"
            y="-70"
            width="380"
            height="56"
            rx="14"
            fill="#0f172a"
            stroke="#38bdf8"
            strokeWidth="4"
          />
          <text
            x="0"
            y="-34"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="20"
            fontWeight="900"
            fill="#38bdf8"
          >
            ⬆️ LIFT JEMBATAN NAIK +44,5 METER!
          </text>
        </g>

        {/* LARGE OCEAN CARGO / PASSENGER SHIP SAILING FORWARD (LEFTWARDS) UNDER THE LIFTED SPAN */}
        <g transform={`translate(${shipX}, 1300)`}>
          {/* Hull Facing Left */}
          <polygon
            points="0,95 45,145 330,145 350,95"
            fill="#1e293b"
            stroke="#f8fafc"
            strokeWidth="4"
          />
          <rect x="55" y="55" width="230" height="40" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="85" y="20" width="140" height="35" rx="5" fill="#e2e8f0" stroke="#0f172a" strokeWidth="3.5" />
          {/* Smokestack */}
          <rect x="175" y="-22" width="32" height="42" fill="#ef4444" stroke="#0f172a" strokeWidth="3.5" />
          {/* Ship Windows */}
          {[75, 110, 145, 180, 215, 250].map((wx) => (
            <rect key={wx} x={wx} y="68" width="20" height="14" rx="3" fill="#38bdf8" />
          ))}
          {/* Bow Wave on Left (Forward Direction) */}
          <path d="M -25 145 Q 0 125 25 145" fill="none" stroke="#bae6fd" strokeWidth="6" />
        </g>

        {/* Traditional Palembang Perahu Ketek Moving Forward Rightwards */}
        <g transform={`translate(${ketekX}, 1555)`}>
          <path
            d="M 0 25 L 140 25 L 165 5 L 125 45 L 15 45 Z"
            fill="#b45309"
            stroke="#0f172a"
            strokeWidth="3.5"
          />
          <rect x="35" y="-2" width="75" height="27" rx="4" fill="#fde047" stroke="#0f172a" strokeWidth="3" />
        </g>

        {/* Compact Foreground Benteng Kuto Besak / Tepian Sungai Musi Promenade (Y: 1720 to 1920) */}
        <rect x="0" y="1720" width="1080" height="200" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        {/* Stone Riverbank Railing */}
        <rect x="0" y="1695" width="1080" height="26" fill="#cbd5e1" stroke="#0f172a" strokeWidth="4" />
        {[40, 160, 280, 400, 520, 640, 760, 880, 1000].map((rx) => (
          <rect
            key={`post-${rx}`}
            x={rx}
            y="1668"
            width="24"
            height="52"
            fill="#94a3b8"
            stroke="#0f172a"
            strokeWidth="3.5"
          />
        ))}
      </svg>

      {/* Proportional Crowd of Citizens & Engineers Standing on the Musi Riverfront Promenade (scale 0.14 - 0.17) */}
      {[
        { x: 95, groundY: 1745, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const, face: "shocked" as const },
        { x: 215, groundY: 1755, scale: 0.14, accessory: "none" as const, flipX: true, pose: "proud" as const, face: "confident" as const },
        { x: 345, groundY: 1740, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const, face: "determined" as const },
        { x: 475, groundY: 1750, scale: 0.15, accessory: "headband" as const, flipX: true, pose: "shocked" as const, face: "shocked" as const },
        { x: 635, groundY: 1750, scale: 0.15, accessory: "none" as const, flipX: false, pose: "proud" as const, face: "confident" as const },
        { x: 775, groundY: 1740, scale: 0.17, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const, face: "determined" as const },
        { x: 915, groundY: 1755, scale: 0.14, accessory: "none" as const, flipX: false, pose: "proud" as const, face: "shocked" as const },
      ].map((p, idx) => (
        <div
          key={`p1-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: p.groundY - 1460 * p.scale,
          }}
        >
          <Stickman
            scale={p.scale}
            flipX={p.flipX}
            pose={p.pose}
            accessory={p.accessory}
            face={p.face}
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (250 - 645f | 395f): SEJARAH APRIL 1962, GAGASAN SOEKARNO & PAMPASAN JEPANG
// ============================================================================
const Scene2Sejarah1962PampasanJepang: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 14 } });
  const craneHookY = 640 + Math.sin(frame * 0.08) * 35;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Vintage 1962 Engineering Blueprint & River Construction Site */}
        <rect x="0" y="0" width="1080" height="1365" fill="#1e293b" />
        {/* Blueprint Technical Grid */}
        {Array.from({ length: 18 }).map((_, i) => (
          <line
            key={`vgrid-${i}`}
            x1={i * 60}
            y1="0"
            x2={i * 60}
            y2="1365"
            stroke="#38bdf8"
            strokeWidth="1"
            opacity="0.16"
          />
        ))}
        {Array.from({ length: 23 }).map((_, i) => (
          <line
            key={`hgrid-${i}`}
            x1="0"
            y1={i * 60}
            x2="1080"
            y2={i * 60}
            stroke="#38bdf8"
            strokeWidth="1"
            opacity="0.16"
          />
        ))}

        {/* Sungai Musi Construction Pier & Compact Command Deck Floor (Y: 1700 to 1920) */}
        <rect x="0" y="1345" width="1080" height="355" fill="#0c4a6e" />

        {/* Under-Construction Grey Steel Towers of Ampera in 1962 */}
        <AmperaBridgeStructure
          bridgeColor="#94a3b8"
          bridgeDarkColor="#475569"
          centerLiftY={-120}
        />

        {/* Heavy Barge Crane Lifting Steel Girder on Left */}
        <g transform="translate(110, 665)">
          <line x1="0" y1="540" x2="110" y2="0" stroke="#f59e0b" strokeWidth="14" />
          <line x1="25" y1="540" x2="110" y2="0" stroke="#d97706" strokeWidth="6" />
          <line x1="110" y1="0" x2="110" y2={craneHookY - 520} stroke="#e2e8f0" strokeWidth="4" />
          <rect
            x="65"
            y={craneHookY - 520}
            width="90"
            height="30"
            fill="#64748b"
            stroke="#facc15"
            strokeWidth="3"
          />
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        {/* Top Blueprint Master Plan Banner (Rendered in Front, Above Towers at Y=168..438) */}
        <g transform={`translate(70, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="940"
            height="270"
            rx="22"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#38bdf8"
            strokeWidth="5"
          />
          <text
            x="470"
            y="50"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="24"
            fontWeight="900"
            fill="#38bdf8"
          >
            📐 CETAK BIRU PEMBANGUNAN • APRIL 1962 – 1965
          </text>

          {/* Left Box: Seberang Ilir */}
          <rect x="40" y="80" width="250" height="90" rx="14" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="3" />
          <text x="165" y="120" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#ffffff">
            SEBERANG ILIR
          </text>
          <text x="165" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="700" fill="#93c5fd">
            Kawasan Utara Musi
          </text>

          {/* Connecting Span Dimension Arrow */}
          <line x1="305" y1="125" x2="635" y2="125" stroke="#facc15" strokeWidth="5" strokeDasharray="12 8" />
          <rect x="355" y="95" width="230" height="56" rx="10" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="470" y="122" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#facc15">
            PANJANG 1.117 M
          </text>
          <text x="470" y="142" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#fef08a">
            Lebar 22 Meter
          </text>

          {/* Right Box: Seberang Ulu */}
          <rect x="650" y="80" width="250" height="90" rx="14" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="3" />
          <text x="775" y="120" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#ffffff">
            SEBERANG ULU
          </text>
          <text x="775" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="700" fill="#93c5fd">
            Kawasan Selatan Musi
          </text>

          {/* War Reparation Fund Badge */}
          <rect x="60" y="190" width="820" height="58" rx="12" fill="#14532d" stroke="#4ade80" strokeWidth="3.5" />
          <text x="470" y="227" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fef08a">
            💴 DANA PAMPASAN PERANG JEPANG: US$ 2.500.000 (FUJI CAR MFG. CO.)
          </text>
        </g>
      </svg>

      {/* Presiden Soekarno + Japanese/Indonesian Engineers & Construction Crew Standing on Foreground Deck */}
      <div style={{ position: "absolute", left: 370 - 500 * 0.19, top: 1745 - 1460 * 0.19 }}>
        <Stickman
          scale={0.19}
          flipX={true}
          pose="point_forward"
          accessory="headband"
          face="determined"
        />
      </div>
      <div style={{ position: "absolute", left: 560 - 500 * 0.18, top: 1745 - 1460 * 0.18 }}>
        <Stickman
          scale={0.18}
          flipX={false}
          pose="proud"
          accessory="hard_hat"
          face="confident"
        />
      </div>
      <div style={{ position: "absolute", left: 710 - 500 * 0.17, top: 1745 - 1460 * 0.17 }}>
        <Stickman
          scale={0.17}
          flipX={false}
          pose="point_forward"
          accessory="hard_hat"
          face="determined"
        />
      </div>
      {/* Additional Construction Workers along the deck */}
      {[125, 235, 845, 955].map((wx, idx) => (
        <div
          key={`w2-${idx}`}
          style={{
            position: "absolute",
            left: wx - 500 * 0.15,
            top: 1750 - 1460 * 0.15,
          }}
        >
          <Stickman
            scale={0.15}
            flipX={wx < 500}
            pose={idx % 2 === 0 ? "point_forward" : "proud"}
            accessory="hard_hat"
            face="determined"
          />
        </div>
      ))}

      {/* Foreground Blueprint Table (Rendered AFTER Stickman so characters stand BEHIND the table with lower body naturally occluded) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform="translate(280, 1625)">
          {/* Front Modesty Panel / Apron of Blueprint Table (Occludes legs behind table) */}
          <rect x="28" y="26" width="464" height="92" fill="#92400e" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="48" y="42" width="424" height="60" rx="4" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          {/* Table Legs */}
          <rect x="24" y="26" width="26" height="145" fill="#78350f" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="470" y="26" width="26" height="145" fill="#78350f" stroke="#0f172a" strokeWidth="4.5" />
          {/* Tabletop */}
          <rect x="0" y="0" width="520" height="28" rx="6" fill="#b45309" stroke="#0f172a" strokeWidth="5" />
          {/* Unrolled Blueprint Sheet & Rolled Tube on Top of Table */}
          <rect x="65" y="-16" width="390" height="16" rx="4" fill="#38bdf8" stroke="#0f172a" strokeWidth="3.5" />
          <circle cx="75" cy="-8" r="10" fill="#bae6fd" stroke="#0f172a" strokeWidth="3" />
          <circle cx="445" cy="-8" r="10" fill="#bae6fd" stroke="#0f172a" strokeWidth="3" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (645 - 1030f | 385f): X-RAY MEKANISME BANDUL PEMBERAT 500 TON & BENTANG 71M
// ============================================================================
const Scene3MekanismeBandul500Ton: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Synchronized physics: As the two 500-ton concrete pendulums descend (+240px),
  // the 71-meter center bridge span rises (-280px)!
  const cycle = interpolate(frame, [20, 280], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const centerLiftY = -cycle * 280;
  const counterweightY = cycle * 240;
  const pulleyRot = cycle * 360;

  const shipX = interpolate(frame, [40, 360], [760, 140]);
  const calloutScale = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617", overflow: "hidden" }}>
      <SpeedLines intensity={0.14} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Technical X-Ray Cutaway Background */}
        <rect x="0" y="0" width="1080" height="1365" fill="#0f172a" />
        <rect x="0" y="1365" width="1080" height="355" fill="#082f49" />
        <rect x="0" y="1720" width="1080" height="200" fill="#1e293b" stroke="#334155" strokeWidth="6" />

        {/* X-RAY AMPERA BRIDGE WITH VISIBLE 500-TON COUNTERWEIGHTS & PULLEYS */}
        <AmperaBridgeStructure
          bridgeColor="#dc2626"
          bridgeDarkColor="#991b1b"
          centerLiftY={centerLiftY}
          showXRayCounterweights={true}
          counterweightY={counterweightY}
          pulleyRotation={pulleyRot}
        />

        {/* Dimension Callout Arrows for Left & Right 500-Ton Counterweights */}
        <g transform={`translate(35, ${785 + counterweightY})`}>
          <rect x="0" y="0" width="205" height="78" rx="12" fill="#451a03" stroke="#f59e0b" strokeWidth="3.5" />
          <text x="102" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef08a">
            BANDUL KIRI
          </text>
          <text x="102" y="58" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#f59e0b">
            ⬇️ 500 TON
          </text>
        </g>

        <g transform={`translate(840, ${785 + counterweightY})`}>
          <rect x="0" y="0" width="205" height="78" rx="12" fill="#451a03" stroke="#f59e0b" strokeWidth="3.5" />
          <text x="102" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef08a">
            BANDUL KANAN
          </text>
          <text x="102" y="58" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#f59e0b">
            ⬇️ 500 TON
          </text>
        </g>

        {/* Large Ship Passing Safely Under Lifted 71m Span */}
        <g transform={`translate(${shipX}, 1310)`}>
          <polygon points="0,85 40,130 300,130 320,85" fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
          <rect x="55" y="45" width="200" height="40" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="3" />
          <rect x="145" y="5" width="34" height="40" fill="#f59e0b" stroke="#0f172a" strokeWidth="3" />
        </g>

        {/* Top Engineering Explanation Card (Rendered in Front at Y=170..360) */}
        <g transform={`translate(70, 170) scale(${calloutScale})`}>
          <rect
            x="0"
            y="0"
            width="940"
            height="190"
            rx="22"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#facc15"
            strokeWidth="5"
          />
          <text
            x="470"
            y="50"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="24"
            fontWeight="900"
            fill="#facc15"
          >
            ⚙️ SISTEM VERTICAL-LIFT BRIDGE (MENARA 63 METER)
          </text>
          <text
            x="470"
            y="98"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="21"
            fontWeight="800"
            fill="#ffffff"
          >
            2 Bandul Beton × 500 Ton Turun ke Bawah ⬇️
          </text>
          <text
            x="470"
            y="142"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="21"
            fontWeight="900"
            fill="#38bdf8"
          >
            Menarik Bentang Tengah 71 Meter (Bobot ~1.000 Ton) ke Atas ⬆️
          </text>
        </g>
      </svg>

      {/* Mechanical Engineers Inspecting Control Gauges on Foreground Deck (scale 0.16) */}
      {[180, 350, 730, 900].map((ex, idx) => (
        <div
          key={`eng3-${idx}`}
          style={{
            position: "absolute",
            left: ex - 500 * 0.16,
            top: 1745 - 1460 * 0.16,
          }}
        >
          <Stickman
            scale={0.16}
            flipX={ex < 540}
            pose={idx % 2 === 0 ? "point_forward" : "proud"}
            accessory="hard_hat"
            face="determined"
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1030 - 1435f | 405f): PENONAKTIFAN 1970 (MACET 30 MENIT) & BONGKAR BANDUL 1990
// ============================================================================
const Scene4Penonaktifan1970Dan1990: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const alertPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 13 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e1b4b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* 1970-1990 Overcast Afternoon Sky & River */}
        <rect x="0" y="0" width="1080" height="1365" fill="#312e81" />
        <rect x="0" y="1345" width="1080" height="375" fill="#0c4a6e" />
        <rect x="0" y="1720" width="1080" height="200" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        {/* Ampera Bridge in 1970s-1990s Yellowish-Gold Tone with Locked Center Span */}
        <AmperaBridgeStructure
          bridgeColor="#eab308"
          bridgeDarkColor="#a16207"
          centerLiftY={0}
          showLockPins={true}
        />

        {/* Congested Cars & Buses Lined Up Across the Bridge Deck */}
        {[30, 125, 360, 465, 575, 665, 830, 935].map((cx, idx) => (
          <g key={`car4-${idx}`} transform={`translate(${cx}, 1167)`}>
            <rect
              x="0"
              y="0"
              width="72"
              height="32"
              rx="8"
              fill={idx % 2 === 0 ? "#38bdf8" : "#f97316"}
              stroke="#0f172a"
              strokeWidth="3"
            />
            <circle cx="16" cy="34" r="9" fill="#0f172a" />
            <circle cx="56" cy="34" r="9" fill="#0f172a" />
          </g>
        ))}

        {/* 1990 Dismantled Counterweight Blocks Loaded on Service Barge Below */}
        <g transform="translate(380, 1485)">
          <polygon points="0,45 30,90 290,90 320,45" fill="#334155" stroke="#0f172a" strokeWidth="4" />
          <rect x="65" y="-5" width="80" height="50" rx="6" fill="#f59e0b" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="175" y="-5" width="80" height="50" rx="6" fill="#f59e0b" stroke="#0f172a" strokeWidth="3.5" />
          <text x="160" y="74" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
            TONGKANG EVAKUASI BANDUL 1990
          </text>
        </g>

        {/* Two Historical Milestone Cards Rendered in Front (Y=170..380) */}
        <g transform={`translate(65, 170) scale(${alertPop})`}>
          <rect
            x="0"
            y="0"
            width="455"
            height="210"
            rx="20"
            fill="rgba(69, 10, 10, 0.96)"
            stroke="#ef4444"
            strokeWidth="5"
          />
          <text x="227" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fca5a5">
            🛑 TAHUN 1970: RESMI DIHENTIKAN
          </text>
          <text x="227" y="95" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="800" fill="#ffffff">
            Waktu Buka-Tutup: 30 Menit Penuh
          </text>
          <text x="227" y="132" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#fde047">
            Antrean Kendaraan Macet Total!
          </text>
          <text x="227" y="172" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#fecaca">
            Kapal Besar Pindah ke Pelabuhan Boom Baru
          </text>
        </g>

        <g transform={`translate(560, 170) scale(${alertPop})`}>
          <rect
            x="0"
            y="0"
            width="455"
            height="210"
            rx="20"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#f59e0b"
            strokeWidth="5"
          />
          <text x="227" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fde047">
            🔧 TAHUN 1990: BANDUL DIBONGKAR
          </text>
          <text x="227" y="95" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="800" fill="#ffffff">
            2 Bandul Beton 500 Ton Dilepas
          </text>
          <text x="227" y="132" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#38bdf8">
            Demi Keamanan Struktur Menara
          </text>
          <text x="227" y="172" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#cbd5e1">
            Mencegah Risiko Jatuh Akibat Getaran
          </text>
        </g>
      </svg>

      {/* Engineers & Traffic Officers on Foreground Promenade (scale 0.16) */}
      {[130, 280, 450, 640, 810, 950].map((px, idx) => (
        <div
          key={`p4-${idx}`}
          style={{
            position: "absolute",
            left: px - 500 * 0.16,
            top: 1745 - 1460 * 0.16,
          }}
        >
          <Stickman
            scale={0.16}
            flipX={px < 540}
            pose={idx % 2 === 0 ? "point_forward" : "shocked"}
            accessory="hard_hat"
            face="determined"
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1435 - 1858f | 423f): TRANSFORMASI WARNA MERAH IKONIK 2002, PENGUATAN KABEL & CTA
// ============================================================================
const Scene5MerahIkonikDanCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 13 } });
  // Smooth forward-moving traffic on the bridge deck (left-to-right)
  const carTravel = (frame * 3.5) % 1080;
  const wheelRot = frame * 14;

  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="amperaNightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#020617" />
            <stop offset="55%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#31102f" />
          </linearGradient>
        </defs>

        {/* Majestic Twilight/Night Sky Over Palembang */}
        <rect x="0" y="0" width="1080" height="1365" fill="url(#amperaNightSky)" />

        {/* Glowing City Lights on Sungai Musi Horizon */}
        <rect x="0" y="1345" width="1080" height="375" fill="#082f49" />
        {/* Red & Gold Light Reflections on Sungai Musi Water */}
        <ellipse cx="300" cy="1485" rx="85" ry="18" fill="#ef4444" opacity="0.35" />
        <ellipse cx="540" cy="1505" rx="140" ry="22" fill="#facc15" opacity="0.3" />
        <ellipse cx="780" cy="1485" rx="85" ry="18" fill="#ef4444" opacity="0.35" />

        {/* ICONIC CRIMSON RED JEMBATAN AMPERA WITH GOLDEN NIGHT ILLUMINATION */}
        <AmperaBridgeStructure
          bridgeColor="#ef4444"
          bridgeDarkColor="#b91c1c"
          centerLiftY={0}
        />

        {/* Decorative Night Lamps Along the Bridge Deck */}
        {Array.from({ length: 16 }).map((_, i) => (
          <circle
            key={`lamp-${i}`}
            cx={45 + i * 66}
            cy="1197"
            r="6"
            fill="#fef08a"
          />
        ))}

        {/* Forward-Moving Car on Bridge Deck (Moving Left-to-Right, Headlights on Right) */}
        <g transform={`translate(${carTravel}, 1163)`}>
          <path
            d="M 10 24 L 25 8 L 65 8 L 82 24 L 95 24 L 95 38 L 5 38 L 5 24 Z"
            fill="#38bdf8"
            stroke="#0f172a"
            strokeWidth="3"
          />
          <rect x="88" y="26" width="8" height="7" fill="#fef08a" />
          <polygon points="96,29 145,18 145,42" fill="#fef08a" opacity="0.35" />
          <circle cx="24" cy="38" r="8" fill="#0f172a" transform={`rotate(${wheelRot} 24 38)`} />
          <circle cx="74" cy="38" r="8" fill="#0f172a" transform={`rotate(${wheelRot} 74 38)`} />
        </g>

        {/* Compact Foreground Riverside Plaza (Y: 1720 to 1920) */}
        <rect x="0" y="1720" width="1080" height="200" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />
        <rect x="0" y="1696" width="1080" height="24" fill="#94a3b8" stroke="#0f172a" strokeWidth="4" />

        {/* Color Evolution & Cable Strengthening Timeline Banner (Rendered in Front at Y=170..385) */}
        <g transform={`translate(55, 170) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="970"
            height="215"
            rx="24"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#ef4444"
            strokeWidth="5"
          />
          <text
            x="485"
            y="48"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="23"
            fontWeight="900"
            fill="#fef08a"
          >
            🎨 EVOLUSI WARNA &amp; RENOVASI STRUKTUR JEMBATAN AMPERA
          </text>

          {/* 1965 Grey */}
          <rect x="40" y="75" width="270" height="82" rx="14" fill="#334155" stroke="#94a3b8" strokeWidth="3.5" />
          <text x="175" y="110" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#e2e8f0">
            1965: ABU-ABU
          </text>
          <text x="175" y="138" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#cbd5e1">
            Warna Baja Asli Awal
          </text>

          {/* 1992 Yellow */}
          <rect x="350" y="75" width="270" height="82" rx="14" fill="#713f12" stroke="#facc15" strokeWidth="3.5" />
          <text x="485" y="110" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fde047">
            1992: KUNING EMAS
          </text>
          <text x="485" y="138" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#fef08a">
            Era Renovasi 1990-an
          </text>

          {/* 2002 Iconic Red */}
          <rect x="660" y="75" width="270" height="82" rx="14" fill="#7f1d1d" stroke="#ef4444" strokeWidth="4" />
          <text x="795" y="110" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#ffffff">
            2002: MERAH MENYALA
          </text>
          <text x="795" y="138" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#fecaca">
            Penguatan Kabel Baja
          </text>

          <text
            x="485"
            y="190"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="18"
            fontWeight="900"
            fill="#38bdf8"
          >
            💬 Jembatan atau Bangunan Ikonik Mana Lagi yang Wajib Dibedah Architales?
          </text>
        </g>
      </svg>

      {/* Crowd of Citizens, Tourists & Engineers Standing on Foreground Plaza (scale 0.14 - 0.17) */}
      {[
        { x: 95, groundY: 1745, scale: 0.15, accessory: "headband" as const, flipX: true, pose: "proud" as const },
        { x: 215, groundY: 1755, scale: 0.14, accessory: "none" as const, flipX: true, pose: "point_forward" as const },
        { x: 345, groundY: 1740, scale: 0.17, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
        { x: 485, groundY: 1750, scale: 0.16, accessory: "none" as const, flipX: true, pose: "point_forward" as const },
        { x: 635, groundY: 1750, scale: 0.16, accessory: "headband" as const, flipX: false, pose: "point_forward" as const },
        { x: 775, groundY: 1740, scale: 0.17, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 915, groundY: 1755, scale: 0.15, accessory: "none" as const, flipX: false, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`p5-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: p.groundY - 1460 * p.scale,
          }}
        >
          <Stickman
            scale={p.scale}
            flipX={p.flipX}
            pose={p.pose}
            accessory={p.accessory}
            face="confident"
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: JEMBATAN AMPERA EXPLAINER (TIMEFORGE STYLE)
// ============================================================================
export const JembatanAmperaExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#020617" }}>
      <Audio src={staticFile("audio/jembatan_ampera_narasi.mp3")} />

      <CoverBadge
        label="BEDAH ARSITEKTUR & REKAYASA"
        title="JEMBATAN AMPERA PALEMBANG"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark />

      <Series>
        <Series.Sequence durationInFrames={250}>
          <Scene1HookLiftRaksasa />
        </Series.Sequence>
        <Series.Sequence durationInFrames={395}>
          <Scene2Sejarah1962PampasanJepang />
        </Series.Sequence>
        <Series.Sequence durationInFrames={385}>
          <Scene3MekanismeBandul500Ton />
        </Series.Sequence>
        <Series.Sequence durationInFrames={405}>
          <Scene4Penonaktifan1970Dan1990 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={423}>
          <Scene5MerahIkonikDanCTA />
        </Series.Sequence>
      </Series>

      <KineticSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
