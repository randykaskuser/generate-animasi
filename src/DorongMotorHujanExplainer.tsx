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
import subtitleData from "../content/dorong-motor-hujan/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene cuts aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 329; // 0..329
const SCENE_2_START = 329;
const SCENE_2_DUR = 349; // 329..678
const SCENE_3_START = 678;
const SCENE_3_DUR = 349; // 678..1027
const SCENE_4_START = 1027;
const SCENE_4_DUR = 349; // 1027..1376
const SCENE_5_START = 1376;
const SCENE_5_DUR = 323; // 1376..1699
const SCENE_6_START = 1699;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1699..2085

// ----------------------------------------------------------------------------
// ANIMATED RAIN STREAKS & PUDDLE RIPPLES (FULL-CANVAS LIVING ATMOSPHERE)
// ----------------------------------------------------------------------------
const RainCurtainOverlay: React.FC<{ intensity?: number }> = ({
  intensity = 1,
}) => {
  const frame = useCurrentFrame();
  const drops = Array.from({ length: 46 }, (_, i) => {
    const col = (i * 197 + 43) % 1160;
    const speed = 26 + (i % 5) * 6;
    const offset = (i * 271) % 1920;
    const yPos = ((offset + frame * speed) % 2100) - 120;
    const xPos = col - ((frame * speed * 0.22) % 240) + 120;
    const len = 34 + (i % 4) * 12;
    return { xPos, yPos, len, alpha: (0.28 + (i % 3) * 0.12) * intensity };
  });

  const ripples = [
    { cx: 180, cy: 1585, phase: 0 },
    { cx: 430, cy: 1710, phase: 11 },
    { cx: 690, cy: 1610, phase: 22 },
    { cx: 885, cy: 1735, phase: 7 },
    { cx: 310, cy: 1835, phase: 17 },
  ];

  return (
    <g pointerEvents="none">
      {drops.map((d, idx) => (
        <line
          key={`rain-${idx}`}
          x1={d.xPos}
          y1={d.yPos}
          x2={d.xPos - d.len * 0.22}
          y2={d.yPos + d.len}
          stroke="#e2e8f0"
          strokeWidth={idx % 3 === 0 ? "2.4" : "1.6"}
          strokeLinecap="round"
          opacity={d.alpha}
        />
      ))}

      {ripples.map((r, idx) => {
        const t = ((frame + r.phase * 3) % 24) / 24;
        const rx = 8 + t * 34;
        const ry = 3 + t * 10;
        const op = (1 - t) * 0.45 * intensity;
        return (
          <ellipse
            key={`rip-${idx}`}
            cx={r.cx}
            cy={r.cy}
            rx={rx}
            ry={ry}
            fill="none"
            stroke="#bae6fd"
            strokeWidth="2.2"
            opacity={op}
          />
        );
      })}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SHARED RAINY INDONESIAN URBAN STREET BACKDROP (+ OPTIONAL BENGKEL ON RIGHT)
// ----------------------------------------------------------------------------
const RainyUrbanBackdrop: React.FC<{
  showBengkel?: boolean;
  roadScroll?: number;
  skyWarmth?: number;
}> = ({ showBengkel = false, roadScroll = 0, skyWarmth = 0 }) => {
  const frame = useCurrentFrame();
  const dashShift = (roadScroll + frame * 0) % 120;
  const treeSway = Math.sin(frame * 0.08) * 3;

  return (
    <g>
      <defs>
        <linearGradient id="rainDuskSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyWarmth > 0.5 ? "#334155" : "#1e293b"} />
          <stop offset="55%" stopColor={skyWarmth > 0.5 ? "#475569" : "#3b4d63"} />
          <stop offset="100%" stopColor={skyWarmth > 0.5 ? "#78716c" : "#64748b"} />
        </linearGradient>
        <radialGradient id="lampHalo" cx="0.5" cy="0.2" r="0.7">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wetAsphalt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="50%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Late-Afternoon Rainy Sky */}
      <rect x="0" y="0" width="1080" height="1420" fill="url(#rainDuskSky)" />

      {/* Heavy Rain Clouds */}
      <g opacity="0.52">
        <ellipse cx="190" cy="480" rx="220" ry="75" fill="#1e293b" />
        <ellipse cx="520" cy="450" rx="260" ry="85" fill="#1e293b" />
        <ellipse cx="890" cy="490" rx="240" ry="78" fill="#1e293b" />
      </g>

      {/* Distant Indonesian Shophouses (Ruko) */}
      <g>
        <rect x="24" y="960" width="175" height="455" fill="#334155" />
        <rect x="38" y="995" width="46" height="58" rx="4" fill="#fef08a" opacity="0.68" />
        <rect x="116" y="995" width="46" height="58" rx="4" fill="#1e293b" />
        <rect x="38" y="1105" width="124" height="52" rx="4" fill="#cbd5e1" opacity="0.24" />
        <rect x="18" y="1215" width="188" height="22" fill="#dc2626" />

        <rect x="210" y="1025" width="195" height="390" fill="#475569" />
        <rect x="234" y="1065" width="52" height="64" rx="4" fill="#fde047" opacity="0.62" />
        <rect x="318" y="1065" width="52" height="64" rx="4" fill="#fde047" opacity="0.45" />
        <rect x="205" y="1200" width="204" height="26" fill="#0284c7" />

        {!showBengkel && (
          <g>
            <rect x="650" y="985" width="195" height="430" fill="#334155" />
            <rect x="676" y="1028" width="54" height="62" rx="4" fill="#fef08a" opacity="0.7" />
            <rect x="760" y="1028" width="54" height="62" rx="4" fill="#1e293b" />
            <rect x="642" y="1205" width="210" height="24" fill="#15803d" />

            <rect x="860" y="1040" width="198" height="375" fill="#475569" />
            <rect x="888" y="1085" width="56" height="62" rx="4" fill="#fde047" opacity="0.6" />
            <rect x="968" y="1085" width="56" height="62" rx="4" fill="#94a3b8" opacity="0.4" />
          </g>
        )}
      </g>

      {/* Swaying Roadside Angsana Trees */}
      <g transform={`translate(${treeSway}, 0)`}>
        <rect x="475" y="1140" width="26" height="275" fill="#451a03" />
        <circle cx="488" cy="1095" r="88" fill="#14532d" />
        <circle cx="435" cy="1130" r="64" fill="#166534" />
        <circle cx="545" cy="1125" r="68" fill="#15803d" />
      </g>

      {/* Warm Glowing Streetlamps & Overhead Power Wires */}
      <path d="M 0 885 Q 290 935 585 880 T 1080 895" fill="none" stroke="#1e293b" strokeWidth="3" />
      <path d="M 0 905 Q 290 950 585 900 T 1080 912" fill="none" stroke="#0f172a" strokeWidth="2.5" />

      {[135, 585, 935].map((lx, idx) => (
        <g key={`lamp-${idx}`}>
          <rect x={lx - 6} y="870" width="12" height="545" fill="#475569" />
          <path d={`M ${lx} 890 L ${lx + 62} 870`} stroke="#475569" strokeWidth="10" strokeLinecap="round" />
          <ellipse cx={lx + 62} cy="872" rx="22" ry="9" fill="#fef08a" />
          <circle cx={lx + 62} cy="995" r="145" fill="url(#lampHalo)" />
        </g>
      ))}

      {/* Optional Roadside Bengkel Motor Pak Budi (Right Side) */}
      {showBengkel && (
        <g>
          {/* Main Workshop Wall & Warm Lit Service Bay */}
          <rect x="618" y="955" width="446" height="460" fill="#e2e8f0" stroke="#475569" strokeWidth="4" />
          <rect x="646" y="1115" width="388" height="300" fill="#fef3c7" />

          {/* Corrugated Zinc Canopy Awning */}
          <polygon points="586,1120 1072,1120 1055,1055 604,1055" fill="#dc2626" stroke="#7f1d1d" strokeWidth="4" />
          <rect x="590" y="975" width="470" height="72" rx="10" fill="#1d4ed8" stroke="#fef08a" strokeWidth="4" />
          <text
            x="825"
            y="1018"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="30"
            fontWeight="900"
            fill="#ffffff"
          >
            BENGKEL MOTOR PAK BUDI
          </text>
          <text
            x="825"
            y="1038"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="14"
            fontWeight="800"
            fill="#fde047"
          >
            SERVIS CEPAT • TAMBAL BAN • GANTI OLI
          </text>

          {/* Hanging Warm Bulb Inside Bay */}
          <line x1="820" y1="1120" x2="820" y2="1152" stroke="#1e293b" strokeWidth="3" />
          <circle cx="820" cy="1160" r="13" fill="#fef08a" />
          <circle cx="820" cy="1235" r="145" fill="url(#lampHalo)" />

          {/* Spare Tires & Red Compressor Inside Bay */}
          {[0, 1, 2].map((t) => (
            <circle
              key={`tire-${t}`}
              cx={985 - t * 28}
              cy={1378}
              r="34"
              fill="#1e293b"
              stroke="#475569"
              strokeWidth="6"
            />
          ))}
          <rect x="915" y="1205" width="110" height="105" rx="8" fill="#fff7ed" stroke="#9a3412" strokeWidth="3" />
          <rect x="930" y="1220" width="22" height="32" rx="4" fill="#ef4444" />
          <rect x="960" y="1220" width="22" height="32" rx="4" fill="#eab308" />
          <rect x="990" y="1220" width="22" height="32" rx="4" fill="#2563eb" />
          <rect x="930" y="1264" width="80" height="30" rx="4" fill="#16a34a" />
        </g>
      )}

      {/* Sidewalk & Black-White Striped Curb (Kanstin) */}
      <rect x="0" y="1405" width="1080" height="45" fill="#94a3b8" />
      <rect x="0" y="1445" width="1080" height="25" fill="#cbd5e1" />
      {Array.from({ length: 14 }, (_, i) => (
        <rect
          key={`curb-${i}`}
          x={i * 90 - dashShift * 0.4}
          y="1445"
          width="45"
          height="25"
          fill="#1e293b"
        />
      ))}

      {/* Wet Asphalt Two-Lane Street (Y = 1470..1920) */}
      <rect x="0" y="1470" width="1080" height="450" fill="url(#wetAsphalt)" />

      {/* Dashed Center Lane Markings */}
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={`lane-${i}`}
          x={i * 120 - dashShift}
          y="1658"
          width="66"
          height="14"
          rx="4"
          fill="#e2e8f0"
          opacity="0.82"
        />
      ))}

      {/* Glistening Rain Puddles Reflecting Streetlights */}
      <ellipse cx="280" cy="1585" rx="130" ry="18" fill="#60a5fa" opacity="0.22" />
      <ellipse cx="755" cy="1605" rx="165" ry="22" fill="#93c5fd" opacity="0.24" />
      <ellipse cx="520" cy="1755" rx="190" ry="24" fill="#fde047" opacity="0.12" />
    </g>
  );
};

// ----------------------------------------------------------------------------
// FORWARD-FACING MOTORBIKE & RAINCOAT RIDER VECTOR RIG (TRAVELING LEFT->RIGHT)
// ----------------------------------------------------------------------------
interface MotorbikeWithRiderProps {
  x: number;
  y: number;
  wheelRot?: number;
  raincoatColor?: string;
  helmetColor?: string;
  bikeColor?: string;
  scale?: number;
  isStalled?: boolean;
  riderAction?:
    | "ride"
    | "kickstart"
    | "wave_signal"
    | "stut_push"
    | "wave_bye";
  showRider?: boolean;
  beamOpacity?: number;
}

const MotorbikeWithRider: React.FC<MotorbikeWithRiderProps> = ({
  x,
  y,
  wheelRot = 0,
  raincoatColor = "#334155",
  helmetColor = "#1e293b",
  bikeColor = "#1d4ed8",
  scale = 1,
  isStalled = false,
  riderAction = "ride",
  showRider = true,
  beamOpacity = 0.85,
}) => {
  const frame = useCurrentFrame();
  const kickBounce =
    riderAction === "kickstart" ? Math.abs(Math.sin(frame * 0.45)) * 18 : 0;
  const engineShakeY = isStalled ? Math.sin(frame * 0.9) * 2.5 : 0;
  const hazardOn = isStalled && Math.floor(frame / 8) % 2 === 0;
  const puffPhase = (frame % 32) / 32;

  return (
    <g transform={`translate(${x}, ${y + engineShakeY}) scale(${scale})`}>
      {/* Ground Contact Shadow */}
      <ellipse cx="0" cy="64" rx="108" ry="15" fill="rgba(15,23,42,0.52)" />

      {/* Stalled Engine Smoke Puff from Rear Left Exhaust */}
      {isStalled && (
        <g opacity={1 - puffPhase}>
          <circle cx={-105 - puffPhase * 55} cy={36 - puffPhase * 38} r={11 + puffPhase * 16} fill="#cbd5e1" />
          <circle cx={-122 - puffPhase * 75} cy={26 - puffPhase * 50} r={8 + puffPhase * 14} fill="#94a3b8" />
        </g>
      )}

      {/* Forward Headlight Beam Cone (Always Shining Right) */}
      {!isStalled && beamOpacity > 0 && (
        <polygon
          points="78,-34 320,-78 320,38 78,-14"
          fill="#fef08a"
          opacity={0.2 * beamOpacity}
        />
      )}

      {/* Rear Wheel (x = -68, y = 26) */}
      <g transform={`translate(-68, 26) rotate(${wheelRot})`}>
        <circle cx="0" cy="0" r="34" fill="#0f172a" stroke="#334155" strokeWidth="6" />
        <circle cx="0" cy="0" r="20" fill="#cbd5e1" />
        <line x1="-20" y1="0" x2="20" y2="0" stroke="#475569" strokeWidth="4" />
        <line x1="0" y1="-20" x2="0" y2="20" stroke="#475569" strokeWidth="4" />
        <circle cx="0" cy="0" r="7" fill="#1e293b" />
      </g>

      {/* Front Wheel (x = +72, y = 26) */}
      <g transform={`translate(72, 26) rotate(${wheelRot})`}>
        <circle cx="0" cy="0" r="34" fill="#0f172a" stroke="#334155" strokeWidth="6" />
        <circle cx="0" cy="0" r="20" fill="#cbd5e1" />
        <line x1="-20" y1="0" x2="20" y2="0" stroke="#475569" strokeWidth="4" />
        <line x1="0" y1="-20" x2="0" y2="20" stroke="#475569" strokeWidth="4" />
        <circle cx="0" cy="0" r="7" fill="#1e293b" />
      </g>

      {/* Exhaust Pipe & Rear Footstep */}
      <path d="M -98 30 L -22 36 L -14 26 L -95 20 Z" fill="#64748b" stroke="#1e293b" strokeWidth="2.5" />
      <rect x="-46" y="24" width="16" height="8" rx="3" fill="#e2e8f0" stroke="#1e293b" strokeWidth="2" />

      {/* Main Motorbike Frame, Saddle & Front Fairing */}
      <path
        d="M -82 -14 L -32 -18 L 18 -14 L 46 -62 L 68 -58 L 76 10 L 34 22 L -46 22 Z"
        fill={bikeColor}
        stroke="#0f172a"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Black Saddle (Jok) */}
      <path d="M -68 -20 Q -25 -32 10 -18 L -8 -8 L -64 -8 Z" fill="#1e293b" />
      {/* Handlebars, Mirror & Front Headlight */}
      <path d="M 42 -62 L 58 -78 L 44 -82" fill="none" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="42" cy="-84" rx="8" ry="5" fill="#94a3b8" stroke="#0f172a" strokeWidth="2" />
      <ellipse cx="75" cy="-26" rx="9" ry="12" fill={isStalled ? "#94a3b8" : "#fef08a"} stroke="#0f172a" strokeWidth="2.5" />
      {/* Rear Taillight / Blinker */}
      <circle cx="-82" cy="-14" r="8" fill={hazardOn ? "#f59e0b" : "#ef4444"} stroke="#0f172a" strokeWidth="2" />

      {/* Rider Seated on Motorbike */}
      {showRider && (
        <g>
          {/* Seated Torso / Raincoat */}
          <path
            d="M -36 -18 Q -42 -78 -12 -92 L 16 -86 Q 22 -48 6 -16 Z"
            fill={raincoatColor}
            stroke="#0f172a"
            strokeWidth="3"
          />

          {/* Leg & Boot: Kickstart / Stut Push / Normal Footpeg */}
          {riderAction === "stut_push" ? (
            <g>
              {/* Extended Helper Leg Pushing Forward Onto Front Bike's Rear Footstep! */}
              <path
                d="M 4 -22 L 58 8 L 114 20"
                fill="none"
                stroke={raincoatColor}
                strokeWidth="22"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 4 -22 L 58 8 L 114 20"
                fill="none"
                stroke="#0f172a"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <ellipse cx="122" cy="22" rx="18" ry="10" fill="#0f172a" />
            </g>
          ) : (
            <g transform={`translate(0, ${kickBounce})`}>
              <path
                d="M -6 -20 L 18 4 L 4 28"
                fill="none"
                stroke="#1e293b"
                strokeWidth="19"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <ellipse cx="10" cy="34" rx="15" ry="8" fill="#0f172a" />
            </g>
          )}

          {/* Arms Holding Handlebars OR Waving Signal */}
          {riderAction === "wave_signal" || riderAction === "wave_bye" ? (
            <g>
              <path
                d="M 8 -78 L 32 -52 L 50 -68"
                fill="none"
                stroke={raincoatColor}
                strokeWidth="14"
                strokeLinecap="round"
              />
              {/* Left/Raised Signalling Arm */}
              <path
                d={riderAction === "wave_bye" ? "M -4 -82 L -28 -126" : "M -4 -82 L 32 -112"}
                fill="none"
                stroke={raincoatColor}
                strokeWidth="14"
                strokeLinecap="round"
              />
              <circle
                cx={riderAction === "wave_bye" ? -28 : 34}
                cy={riderAction === "wave_bye" ? -128 : -114}
                r="8"
                fill="#fcd34d"
                stroke="#0f172a"
                strokeWidth="2"
              />
            </g>
          ) : (
            <path
              d="M 6 -78 L 28 -68 L 52 -74"
              fill="none"
              stroke={raincoatColor}
              strokeWidth="14"
              strokeLinecap="round"
            />
          )}

          {/* Rider Head & Helmet */}
          <circle cx="4" cy="-112" r="22" fill="#fed7aa" stroke="#0f172a" strokeWidth="2.5" />
          <path
            d="M -18 -110 A 23 23 0 0 1 28 -114 L 24 -102 L -16 -96 Z"
            fill={helmetColor}
            stroke="#0f172a"
            strokeWidth="3"
          />
          {/* Clear Helmet Visor */}
          <path d="M 10 -114 L 28 -114 L 26 -98 L 10 -100 Z" fill="#bae6fd" opacity="0.72" stroke="#0f172a" strokeWidth="2" />
          {/* Warm Smile on Face */}
          <path d="M 12 -96 Q 17 -92 22 -96" fill="none" stroke="#7c2d12" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

// ----------------------------------------------------------------------------
// CRAWLING FORWARD-FACING CITY SEDAN CAR IN ADJACENT LANE
// ----------------------------------------------------------------------------
const CrawlingSedanCar: React.FC<{
  x: number;
  y: number;
  wheelRot: number;
  color?: string;
  honking?: boolean;
}> = ({ x, y, wheelRot, color = "#64748b", honking = false }) => {
  const frame = useCurrentFrame();
  const honkPulse = Math.floor(frame / 10) % 2 === 0;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx="0" cy="48" rx="145" ry="16" fill="rgba(15,23,42,0.5)" />
      {/* Forward Headlight */}
      <polygon points="135,-8 310,-36 310,36 135,12" fill="#fef08a" opacity="0.18" />

      {/* Sedan Body */}
      <path
        d="M -138 28 L -134 -14 L -88 -54 L 38 -54 L 82 -14 L 136 -6 L 138 28 Z"
        fill={color}
        stroke="#0f172a"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Windows */}
      <polygon points="-78,-44 -14,-44 -14,-14 -102,-14" fill="#bae6fd" opacity="0.72" />
      <polygon points="-4,-44 36,-44 68,-14 -4,-14" fill="#bae6fd" opacity="0.72" />
      {/* Red Brake Lights */}
      <rect x="-139" y="-8" width="10" height="18" rx="3" fill="#ef4444" />
      {/* Front Headlight */}
      <rect x="128" y="-2" width="12" height="14" rx="3" fill="#fef08a" />

      {/* Rotating Wheels */}
      {[-82, 82].map((wx, idx) => (
        <g key={`cw-${idx}`} transform={`translate(${wx}, 28) rotate(${wheelRot})`}>
          <circle cx="0" cy="0" r="26" fill="#0f172a" stroke="#334155" strokeWidth="4" />
          <circle cx="0" cy="0" r="13" fill="#cbd5e1" />
          <line x1="-13" y1="0" x2="13" y2="0" stroke="#475569" strokeWidth="3" />
        </g>
      ))}

      {/* Honking Sound Waves */}
      {honking && honkPulse && (
        <g transform="translate(152, -32)">
          <path d="M 0 -14 Q 18 -4 0 12" fill="none" stroke="#facc15" strokeWidth="4" strokeLinecap="round" />
          <path d="M 14 -22 Q 38 -4 14 20" fill="none" stroke="#facc15" strokeWidth="4" strokeLinecap="round" />
          <rect x="24" y="-58" width="96" height="34" rx="12" fill="#fef08a" stroke="#b45309" strokeWidth="2.5" />
          <text x="72" y="-36" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#78350f">
            TIN! TIN!
          </text>
        </g>
      )}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: SORE DIGUYUR HUJAN & LALU LINTAS MACET MERAYAP
// ----------------------------------------------------------------------------
const Scene1RainyTraffic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Keep CoverBadge landing zone clean until frame 58
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const busX = interpolate(frame, [0, 329], [160, 560]);
  const carX = interpolate(frame, [0, 329], [520, 930]);
  const bikeX = interpolate(frame, [0, 329], [-60, 440]);
  const wheelRot = frame * 7;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RainyUrbanBackdrop />

        {/* Crawling City Bus in Background Lane */}
        <DedaunForwardBus
          x={busX}
          y={1495}
          wheelRot={wheelRot}
          bodyFill="#0284c7"
          bannerText="MACET SORE HARI"
        />

        {/* Motorbike Rider Hurrying Through Rain */}
        <MotorbikeWithRider
          x={bikeX}
          y={1555}
          wheelRot={wheelRot}
          raincoatColor="#334155"
          helmetColor="#1e293b"
          bikeColor="#1d4ed8"
          scale={1.04}
        />

        {/* Crawling Sedan in Foreground Lane */}
        <CrawlingSedanCar x={carX} y={1735} wheelRot={wheelRot} color="#475569" />

        <RainCurtainOverlay intensity={1.05} />

        {/* Top Info Card (Z-Index Highest, Delayed Fade-In After CoverBadge Docks) */}
        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <DedaunTopInfoCard
            title="SORE HUJAN DI JALAN RAYA"
            line1="Hujan deras mengguyur kota saat jam pulang kerja"
            line2="Arus kendaraan merayap lambat menuju rumah"
            line3="Semua ingin cepat sampai & berteduh"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: MOTOR MENDADAK MOGOK & KLAKSON DI BELAKANG BERSAHUTAN
// ----------------------------------------------------------------------------
const Scene2MotorStalls: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const isPanicking = frame >= 150;
  const bikeX = interpolate(frame, [0, 85], [460, 665], {
    extrapolateRight: "clamp",
  });
  const carX = interpolate(frame, [0, 165], [-40, 210], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RainyUrbanBackdrop />

        {/* Impatient Sedan Behind Stalled Bike */}
        <CrawlingSedanCar
          x={carX}
          y={1565}
          wheelRot={interpolate(frame, [0, 165], [0, 720], { extrapolateRight: "clamp" })}
          color="#64748b"
          honking={isPanicking}
        />

        {/* Stalled Motorbike Mid-Lane */}
        <MotorbikeWithRider
          x={bikeX}
          y={1555}
          wheelRot={interpolate(frame, [0, 85], [0, 380], { extrapolateRight: "clamp" })}
          raincoatColor="#334155"
          helmetColor="#0f172a"
          bikeColor="#1d4ed8"
          scale={1.08}
          isStalled={true}
          riderAction={isPanicking ? "kickstart" : "ride"}
          beamOpacity={0.2}
        />

        {/* Callout Bubble Above Stalled Motor */}
        <g transform={`translate(${bikeX}, 1365)`}>
          <rect x="-135" y="-32" width="270" height="52" rx="16" fill="#fef2f2" stroke="#dc2626" strokeWidth="3" />
          <text x="0" y="-2" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#991b1b">
            {isPanicking ? "Aduh, mati total lagi!" : "BREBET... MESIN MATI!"}
          </text>
        </g>

        <RainCurtainOverlay intensity={1.1} />

        <DedaunTopInfoCard
          title="MOTOR MOGOK DI TENGAH MACET"
          line1="Mesin mendadak mati terkena cipratan genangan"
          line2="Pengendara panik menstarter di tengah lajur"
          line3="Suara klakson mulai bersahutan dari belakang"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: PENGENDARA BERJAS HUJAN DATANG MERAPAT & MEMBERI ISYARAT
// ----------------------------------------------------------------------------
const Scene3HelperArrives: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const helperX = interpolate(frame, [10, 145], [85, 425], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const helperWheel = interpolate(frame, [10, 145], [0, 840], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const signalReady = frame >= 150;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RainyUrbanBackdrop />

        {/* Yellow-Raincoat Helper Pulling Up Right Behind Stranded Rider */}
        <MotorbikeWithRider
          x={helperX}
          y={1555}
          wheelRot={helperWheel}
          raincoatColor="#facc15"
          helmetColor="#ca8a04"
          bikeColor="#dc2626"
          scale={1.08}
          riderAction={signalReady ? "wave_signal" : "ride"}
        />

        {/* Stranded Commuter Waiting Ahead */}
        <MotorbikeWithRider
          x={695}
          y={1555}
          wheelRot={0}
          raincoatColor="#334155"
          helmetColor="#0f172a"
          bikeColor="#1d4ed8"
          scale={1.08}
          isStalled={true}
          riderAction="ride"
          beamOpacity={0.35}
        />

        {/* Warm Solidarity Dialogue Bubbles */}
        {signalReady && (
          <g>
            <g transform="translate(360, 1345)">
              <rect x="-155" y="-30" width="310" height="52" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
              <text x="0" y="2" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#713f12">
                “Pegang setang, Mas! Saya stut!”
              </text>
            </g>
            <g transform="translate(760, 1345)">
              <rect x="-120" y="-30" width="240" height="52" rx="16" fill="#ecfdf5" stroke="#16a34a" strokeWidth="3" />
              <text x="0" y="2" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#14532d">
                “Wah, makasih banyak Bang!”
              </text>
            </g>
          </g>
        )}

        <RainCurtainOverlay intensity={1.0} />

        <DedaunTopInfoCard
          title="TANGAN PENOLONG TANPA DIMINTA"
          line1="Pengendara berjas hujan kuning langsung merapat"
          line2="Tanpa ragu ia memberi isyarat memegang setang"
          line3="Solidaritas jalanan hadir di saat sulit"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: AKSI "STUT MOTOR" MEMAKAI KAKI MENEMBUS HUJAN MENUJU TEPI JALAN
// ----------------------------------------------------------------------------
const Scene4StutAction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Both bikes roll steadily forward left-to-right; helper's foot presses onto stranded bike's rear step
  const helperX = interpolate(frame, [0, 349], [200, 625], {
    extrapolateRight: "clamp",
  });
  const strandedX = helperX + 186;
  const wheelRot = frame * 11;
  const roadScroll = frame * 6;
  const footFocusPulse = 1 + Math.sin(frame * 0.2) * 0.06;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RainyUrbanBackdrop showBengkel={true} roadScroll={roadScroll} />

        {/* Crawling Background Traffic Bus */}
        <DedaunForwardBus
          x={interpolate(frame, [0, 349], [-120, 420])}
          y={1735}
          wheelRot={wheelRot * 0.8}
          bodyFill="#0284c7"
          bannerText="MELAJU HATI-HATI"
        />

        {/* Yellow-Raincoat Helper Performing "Stut Motor" Foot Push */}
        <MotorbikeWithRider
          x={helperX}
          y={1548}
          wheelRot={wheelRot}
          raincoatColor="#facc15"
          helmetColor="#ca8a04"
          bikeColor="#dc2626"
          scale={1.12}
          riderAction="stut_push"
        />

        {/* Stranded Motorbike Rolling Forward Steadily */}
        <MotorbikeWithRider
          x={strandedX}
          y={1548}
          wheelRot={wheelRot}
          raincoatColor="#334155"
          helmetColor="#0f172a"
          bikeColor="#1d4ed8"
          scale={1.12}
          isStalled={false}
          riderAction="ride"
          beamOpacity={0.45}
        />

        {/* Visual Highlight Ring Around the Foot-to-Footstep Push Contact! */}
        <g transform={`translate(${helperX + 132}, 1572) scale(${footFocusPulse})`}>
          <circle cx="0" cy="0" r="36" fill="rgba(250, 204, 21, 0.22)" stroke="#facc15" strokeWidth="4" strokeDasharray="8 5" />
          <rect x="-105" y="42" width="210" height="36" rx="12" fill="#78350f" stroke="#fde047" strokeWidth="2.5" />
          <text x="0" y="65" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
            TEKNIK “STUT KAKI” SELAMAT
          </text>
        </g>

        <RainCurtainOverlay intensity={1.0} />

        <DedaunTopInfoCard
          title="AKSI KOMPAK “STUT MOTOR”"
          line1="Kaki dijulurkan ke pijakan belakang motor mogok"
          line2="Dua orang asing kompak membelah derasnya hujan"
          line3="Menuju tepi jalan & bengkel terdekat di depan"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: TIBA SELAMAT DI HALAMAN BENGKEL MOTOR PAK BUDI
// ----------------------------------------------------------------------------
const Scene5ArriveAtBengkel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const parkedX = interpolate(frame, [0, 70], [420, 625], {
    extrapolateRight: "clamp",
  });
  const wrenchBob = Math.sin(frame * 0.25) * 6;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RainyUrbanBackdrop showBengkel={true} skyWarmth={0.8} />
      </svg>

      {/* Workshop Cashier / Owner Behind Parts Counter (Natural Occlusion: top = tableY - 390 = 1045) */}
      <div style={{ position: "absolute", left: 72, top: 1045 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      {/* Foreground Tool & Parts Desk Covering Lower Body */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={48}
          width={265}
          tableY={1435}
          bodyFill="#9a3412"
          panelFill="#7c2d12"
          trimFill="#fdba74"
        >
          {/* Warm Tea Cup & Tool Tray Resting on Desk Surface (relative to x=48, y=1435) */}
          <g>
            <rect x={36} y={-28} width="78" height="28" rx="4" fill="#334155" stroke="#0f172a" strokeWidth="2.5" />
            <rect x={46} y={-42} width="24" height="16" rx="3" fill="#ef4444" />
            <rect x={76} y={-40} width="24" height="14" rx="3" fill="#eab308" />
            <rect x={182} y={-36} width="28" height="36" rx="5" fill="#fef3c7" stroke="#78350f" strokeWidth="2.5" />
          </g>
        </DedaunForegroundDesk>
      </svg>

      {/* Stranded Commuter Standing Gratefully Under Dry Canopy */}
      <div style={{ position: "absolute", left: 375, top: 1075 }}>
        <DedaunCharacter role="pengendara_motor" scale={0.68} facing="right" action="proud" hideProps />
      </div>

      {/* Friendly Mechanic Pak Budi Inspecting Motorbike Engine */}
      <div style={{ position: "absolute", left: 695, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Parked Motorbike Under Warm Workshop Awning */}
        <MotorbikeWithRider
          x={parkedX}
          y={1545}
          wheelRot={interpolate(frame, [0, 70], [0, 320], { extrapolateRight: "clamp" })}
          bikeColor="#1d4ed8"
          scale={1.08}
          showRider={false}
          beamOpacity={0}
        />

        {/* Animated Wrench Repair Indicator Over Engine */}
        {frame >= 65 && (
          <g transform={`translate(640, ${1470 + wrenchBob})`}>
            <rect x="-112" y="-128" width="224" height="44" rx="14" fill="#ecfdf5" stroke="#15803d" strokeWidth="3" />
            <text x="0" y="-100" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#14532d">
              “Busi basah aja, beres Mas!”
            </text>
          </g>
        )}

        <RainCurtainOverlay intensity={0.75} />

        <DedaunTopInfoCard
          title="TIBA SELAMAT DI BENGKEL TERDEKAT"
          line1="Keduanya akhirnya sampai di Bengkel Pak Budi"
          line2="Montir ramah segera mengeringkan busi & mesin"
          line3="Di bawah atap bengkel yang hangat & aman"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: SENYUM PAMITAN & SOLIDARITAS JALANAN INDONESIA
// ----------------------------------------------------------------------------
const Scene6WarmFarewell: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // First waves warmly at kerb (frames 0..130), then rides happily forward into rain (frames 130..386)
  const isRidingOut = frame >= 130;
  const helperX = interpolate(frame, [130, 370], [640, 1260], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [130, 370], [0, 1450], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RainyUrbanBackdrop showBengkel={true} skyWarmth={1} />
      </svg>

      {/* Stranded Rider & Pak Budi Mechanic Waving Gratefully from Dry Workshop */}
      <div style={{ position: "absolute", left: 165, top: 1075 }}>
        <DedaunCharacter role="pengendara_motor" scale={0.68} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 318, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="right" action="laugh" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Saved Motorbike Safely Parked by Curb */}
        <MotorbikeWithRider
          x={380}
          y={1530}
          wheelRot={0}
          bikeColor="#1d4ed8"
          scale={0.96}
          showRider={false}
          beamOpacity={0}
        />

        {/* Yellow-Raincoat Helper Waving Goodbye & Riding Forward */}
        <MotorbikeWithRider
          x={helperX}
          y={1565}
          wheelRot={wheelRot}
          raincoatColor="#facc15"
          helmetColor="#ca8a04"
          bikeColor="#dc2626"
          scale={1.1}
          riderAction={isRidingOut ? "ride" : "wave_bye"}
        />

        {/* Warm Parting Bubble Before Riding Away */}
        {frame < 165 && (
          <g transform="translate(650, 1345)">
            <rect x="-165" y="-32" width="330" height="52" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
            <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#713f12">
              “Sama-sama Mas! Hati-hati di jalan!”
            </text>
          </g>
        )}

        <RainCurtainOverlay intensity={0.9} />

        <DedaunTopInfoCard
          title="WAJAH ASLI SOLIDARITAS JALANAN"
          line1="Tanpa pamrih, sang penolong kembali menembus hujan"
          line2="Bantuan kecil di jalan bisa menyelamatkan hari orang lain"
          line3="Kehangatan Warga Indonesia • Selalu Hadir Membantu"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const DorongMotorHujanExplainer: React.FC = () => {
  const words = subtitleData.words as WordCue[];

  return (
    <DedaunSceneShell
      narrationFile="audio/motor_mogok_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="NEGERI DONGENG"
      badgeTitle="SOLIDARITAS DI TENGAH HUJAN"
      bgmVolume={0.14}
      sfxLayer={
        <>
          <SceneSfxCue from={0} durationInFrames={320} sfx="rain" volume={0.22} />
          <VehicleSfxCue from={45} durationInFrames={120} kind="car_pass" volume={0.26} />

          <SceneSfxCue from={SCENE_2_START} durationInFrames={340} sfx="rain" volume={0.22} />
          <VehicleSfxCue from={515} durationInFrames={45} kind="horn" volume={0.34} />
          <VehicleSfxCue from={580} durationInFrames={45} kind="horn" volume={0.32} />

          <SceneSfxCue from={SCENE_3_START} durationInFrames={340} sfx="rain" volume={0.22} />
          <VehicleSfxCue from={730} durationInFrames={105} kind="motorcycle" volume={0.3} />

          <SceneSfxCue from={SCENE_4_START} durationInFrames={340} sfx="rain" volume={0.24} />
          <VehicleSfxCue from={1045} durationInFrames={160} kind="motorcycle" volume={0.32} />
          <VehicleSfxCue from={1225} durationInFrames={115} kind="car_pass" volume={0.25} />

          <SceneSfxCue from={SCENE_5_START} durationInFrames={310} sfx="rain" volume={0.14} />
          <SceneSfxCue from={1435} durationInFrames={45} sfx="stamp" volume={0.24} />

          <SceneSfxCue from={SCENE_6_START} durationInFrames={380} sfx="rain" volume={0.2} />
          <VehicleSfxCue from={1810} durationInFrames={35} kind="horn" volume={0.28} />
          <VehicleSfxCue from={1850} durationInFrames={150} kind="motorcycle" volume={0.34} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1RainyTraffic />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2MotorStalls />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3HelperArrives />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4StutAction />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5ArriveAtBengkel />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6WarmFarewell />
      </Sequence>
    </DedaunSceneShell>
  );
};
