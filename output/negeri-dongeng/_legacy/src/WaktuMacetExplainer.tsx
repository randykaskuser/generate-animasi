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
  DedaunSceneShell,
  DedaunTopInfoCard,
  SceneSfxCue,
  VehicleSfxCue,
} from "./components/dedaun";
import type { WordCue } from "./components/dedaun/DedaunSubtitle";
import subtitleData from "../content/waktu-macet/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 519; // 0..519: Pernahkah Anda merasa menunggu 15 menit... lenyap hanya dalam sekejap mata?
const SCENE_2_START = 519;
const SCENE_2_DUR = 695; // 519..1214: Jawabannya terletak pada Prospective Timing... semakin lambat waktu terasa bergulir.
const SCENE_3_START = 1214;
const SCENE_3_DUR = 775; // 1214..1989: Mekanisme kedua fenomena Oddball Effect... durasi waktu yang ditafsirkan ingatan kita.
const SCENE_4_START = 1989;
const SCENE_4_DUR = 647; // 1989..2636: Kondisi ini bertolak belakang dengan autopilot... jam internal berdetak jauh lebih cepat.
const SCENE_5_START = 2636;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 2636..3380: Untuk menyiasati distorsi waktu ini... terasa sebagaimana mestinya.

// ----------------------------------------------------------------------------
// FULL-CANVAS AUTHENTIC INDONESIAN URBAN STREET BACKDROP
// Asphalt Road: Y = 1380..1920
// Cityscape & Overpass Flyover: Y = 460..1380
// ----------------------------------------------------------------------------
interface StreetBackdropProps {
  skyTone?: "afternoon" | "sunset" | "dusk";
  trafficLightState?: "red" | "yellow" | "green";
  redCountdown?: number;
}

const IndonesianStreetBackdrop: React.FC<StreetBackdropProps> = ({
  skyTone = "sunset",
  trafficLightState = "red",
  redCountdown = 99,
}) => {
  const frame = useCurrentFrame();

  const skyGrads = {
    afternoon: { top: "#38bdf8", mid: "#bae6fd", bot: "#fed7aa" },
    sunset: { top: "#ea580c", mid: "#f59e0b", bot: "#fef08a" },
    dusk: { top: "#1e1b4b", mid: "#6b21a8", bot: "#f97316" },
  };
  const sky = skyGrads[skyTone];

  return (
    <g id="indonesianStreetBackdrop">
      <defs>
        <linearGradient id="citySky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky.top} />
          <stop offset="60%" stopColor={sky.mid} />
          <stop offset="100%" stopColor={sky.bot} />
        </linearGradient>

        <linearGradient id="asphaltRoad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="30%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>

        {/* Brake light red glow */}
        <radialGradient id="brakeGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
          <stop offset="60%" stopColor="#dc2626" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 1. Sky Canvas (Y = 0..1380) */}
      <rect x="0" y="0" width="1080" height="1380" fill="url(#citySky)" />

      {/* 2. Distant Metropolitan Skyline Silhouettes */}
      <g opacity={0.35}>
        <rect x="40" y="780" width="110" height="600" fill="#475569" />
        <rect x="180" y="710" width="140" height="670" fill="#334155" />
        <polygon points="180,710 250,650 320,710" fill="#1e293b" />
        <rect x="350" y="820" width="90" height="560" fill="#475569" />
        <rect x="680" y="740" width="130" height="640" fill="#334155" />
        <rect x="840" y="690" width="150" height="690" fill="#1e293b" />
        {/* Antennas */}
        <line x1="250" y1="650" x2="250" y2="580" stroke="#0f172a" strokeWidth="3" />
        <line x1="915" y1="690" x2="915" y2="620" stroke="#0f172a" strokeWidth="3" />
      </g>

      {/* 3. Concrete Highway Flyover (Jembatan Layang Perkotaan) */}
      <g id="urbanFlyover" opacity={0.85}>
        {/* Massive Concrete Pillars */}
        <rect x="180" y="980" width="48" height="400" fill="#64748b" stroke="#334155" strokeWidth="2" />
        <rect x="860" y="980" width="48" height="400" fill="#64748b" stroke="#334155" strokeWidth="2" />
        {/* Horizontal Flyover Girder Deck */}
        <path d="M -20 1020 L 1100 1020 L 1100 1085 L -20 1085 Z" fill="#475569" stroke="#1e293b" strokeWidth="3" />
        <path d="M -20 1020 L 1100 1020 L 1100 1040 L -20 1040 Z" fill="#94a3b8" />
        {/* Safety Barrier */}
        <rect x="-20" y="1005" width="1120" height="15" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
      </g>

      {/* 4. Sidewalk Trotoar with Belang Kanstin & Trees (Y = 1350..1420) */}
      <rect x="0" y="1350" width="1080" height="70" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
      {/* Black & White Curb Kanstin Belang */}
      {Array.from({ length: 18 }).map((_, idx) => (
        <rect
          key={`c-kst-${idx}`}
          x={idx * 60}
          y="1405"
          width="60"
          height="15"
          fill={idx % 2 === 0 ? "#0f172a" : "#ffffff"}
          stroke="#334155"
          strokeWidth="1"
        />
      ))}
      {/* Green Foliage Shrubbery along sidewalk */}
      <g id="sidewalkGreenery">
        <ellipse cx="60" cy="1350" rx="45" ry="24" fill="#15803d" />
        <ellipse cx="140" cy="1345" rx="55" ry="28" fill="#166534" />
        <ellipse cx="940" cy="1350" rx="55" ry="26" fill="#15803d" />
        <ellipse cx="1020" cy="1345" rx="50" ry="25" fill="#166534" />
      </g>

      {/* 5. Asphalt Roadway with Lane Markings (Y = 1420..1920) */}
      <rect x="0" y="1420" width="1080" height="500" fill="url(#asphaltRoad)" />
      {/* White Dashed Center Lane Dividers */}
      {Array.from({ length: 5 }).map((_, idx) => (
        <line
          key={`rd-dash-${idx}`}
          x1={idx * 240 + 60}
          y1="1680"
          x2={idx * 240 + 180}
          y2="1680"
          stroke="#ffffff"
          strokeWidth="6"
          strokeDasharray="40 20"
          opacity={0.85}
        />
      ))}

      {/* 6. Realistic Traffic Light (Lampu Merah Tiang L) on Left Post (Elevated Above Cards) */}
      <g id="trafficLightPole" transform="translate(75, 475)">
        {/* Metal Pole */}
        <rect x="0" y="0" width="16" height="910" rx="4" fill="#334155" stroke="#0f172a" strokeWidth="2.5" />
        {/* Horizontal Cantilever Arm */}
        <rect x="0" y="0" width="210" height="14" rx="3" fill="#334155" stroke="#0f172a" strokeWidth="2" />

        {/* Traffic Light Signal Box (Cleanly positioned at Y = 485..685, completely above info cards at Y = 740) */}
        <g transform="translate(130, 8)">
          <rect x="0" y="0" width="74" height="168" rx="14" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
          {/* Signal visors & lamps */}
          {/* RED LAMP */}
          <circle
            cx="37"
            cy="32"
            r="19"
            fill={trafficLightState === "red" ? "#ef4444" : "#450a0a"}
            stroke="#0f172a"
            strokeWidth="2.5"
          />
          {trafficLightState === "red" && (
            <circle cx="37" cy="32" r={28 + Math.sin(frame * 0.15) * 3} fill="url(#brakeGlow)" pointerEvents="none" />
          )}

          {/* YELLOW LAMP */}
          <circle
            cx="37"
            cy="84"
            r="19"
            fill={trafficLightState === "yellow" ? "#facc15" : "#422006"}
            stroke="#0f172a"
            strokeWidth="2.5"
          />

          {/* GREEN LAMP */}
          <circle
            cx="37"
            cy="136"
            r="19"
            fill={trafficLightState === "green" ? "#22c55e" : "#052e16"}
            stroke="#0f172a"
            strokeWidth="2.5"
          />

          {/* Red Countdown Timer Display Box */}
          <rect x="-6" y="176" width="86" height="38" rx="8" fill="#000000" stroke="#ef4444" strokeWidth="2.5" />
          <text
            x="37"
            y="203"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="22"
            fontWeight="900"
            fill={trafficLightState === "red" ? "#ef4444" : "#22c55e"}
          >
            {trafficLightState === "red" ? `${redCountdown}` : "GO!"}
          </text>
        </g>
      </g>
    </g>
  );
};

// ----------------------------------------------------------------------------
// AUTHENTIC TRAFFIC QUEUE:
// - Side-Profile Lead SUV/MPV with Bright Red Brake Lights
// - Side-Profile Commuter Seated on Scooter with Realistic Helmet & Posture
// - Side-Profile Public Angkot 08 with Passenger Windows & Driver
// ----------------------------------------------------------------------------
interface TrafficJamQueueProps {
  motorcycleIdle?: boolean;
  carBrakeOn?: boolean;
  trafficMoving?: boolean;
  moveSpeed?: number;
  riderAction?: "frustrated" | "impatient" | "stressed" | "relaxed";
}

const TrafficJamQueue: React.FC<TrafficJamQueueProps> = ({
  motorcycleIdle = true,
  carBrakeOn = true,
  trafficMoving = false,
  moveSpeed = 0,
  riderAction = "frustrated",
}) => {
  const frame = useCurrentFrame();
  const idleVibe = motorcycleIdle ? Math.sin(frame * 0.4) * 1.5 : 0;
  const exhaustPuff = Math.sin(frame * 0.25) * 4;

  return (
    <g id="trafficJamQueue" transform={`translate(${moveSpeed}, 0)`}>
      {/* 1. Orange Public Angkot / Microbus (Left Lane, X = 40..340, Y = 1420..1640) */}
      <g id="trafficAngkot" transform="translate(40, 1420)">
        {/* Shadow */}
        <ellipse cx="150" cy="164" rx="140" ry="12" fill="rgba(15, 23, 42, 0.45)" />
        {/* Roof Luggage Rack */}
        <rect x="40" y="18" width="200" height="8" rx="2" fill="#334155" stroke="#0f172a" strokeWidth="1.5" />
        {/* Angkot Body (Classic Orange) */}
        <path
          d="M 20 28 L 235 28 L 285 75 L 295 152 L 20 152 Z"
          fill="#ea580c"
          stroke="#0f172a"
          strokeWidth="3.5"
        />
        {/* Front Windshield & Driver Cab */}
        <polygon points="220,38 275,72 220,72" fill="#bae6fd" stroke="#0f172a" strokeWidth="2" />
        {/* Driver Silhouette holding steering wheel */}
        <circle cx="232" cy="50" r="9" fill="#1e293b" />
        <path d="M 226 60 L 244 60 L 248 72 L 222 72 Z" fill="#0284c7" />
        <line x1="244" y1="64" x2="252" y2="58" stroke="#0f172a" strokeWidth="2.5" />

        {/* Passenger Side Windows */}
        <rect x="35" y="38" width="50" height="34" rx="4" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2" />
        <rect x="95" y="38" width="50" height="34" rx="4" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2" />
        <rect x="155" y="38" width="50" height="34" rx="4" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2" />

        {/* Route Plate */}
        <rect x="45" y="86" width="160" height="20" rx="3" fill="#0f172a" stroke="#facc15" strokeWidth="1.5" />
        <text x="125" y="101" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#fef08a">
          08 • TERMINAL KOTA
        </text>

        {/* Red Brake Taillights */}
        <rect x="15" y="98" width="8" height="24" rx="2" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1.5" />
        {/* Wheels */}
        <circle cx="70" cy="152" r="26" fill="#0f172a" stroke="#64748b" strokeWidth="4" />
        <circle cx="240" cy="152" r="26" fill="#0f172a" stroke="#64748b" strokeWidth="4" />
      </g>

      {/* 2. Commuter Seated on Scooter in Side Profile (Center Lane, X = 380..580, Y = 1420..1640) */}
      <g id="commuterMotorcycle" transform={`translate(380, ${1420 + idleVibe})`}>
        {/* Ground shadow */}
        <ellipse cx="100" cy="164" rx="90" ry="10" fill="rgba(15, 23, 42, 0.45)" />

        {/* Scooter Rear & Front Wheels */}
        <circle cx="34" cy="148" r="25" fill="#0f172a" stroke="#334155" strokeWidth="5" />
        <circle cx="34" cy="148" r="13" fill="#94a3b8" />
        <circle cx="165" cy="148" r="25" fill="#0f172a" stroke="#334155" strokeWidth="5" />
        <circle cx="165" cy="148" r="13" fill="#94a3b8" />

        {/* Muffler Exhaust Pipe & Smoke Puffs */}
        <rect x="10" y="142" width="48" height="12" rx="3" fill="#64748b" stroke="#334155" strokeWidth="1.5" />
        {motorcycleIdle && (
          <g transform="translate(0, 138)" opacity={0.65}>
            <circle cx={-6} cy={-2 + exhaustPuff * 0.4} r={6 + exhaustPuff * 0.3} fill="#cbd5e1" />
            <circle cx={-18} cy={-8 + exhaustPuff * 0.6} r={8 + exhaustPuff * 0.4} fill="#e2e8f0" />
          </g>
        )}

        {/* Scooter Body Frame (Matte Royal Blue / Cyan) */}
        <path
          d="M 22 138 L 78 138 L 90 105 L 24 105 Z"
          fill="#0284c7"
          stroke="#0f172a"
          strokeWidth="3"
        />
        {/* Floorboard */}
        <rect x="75" y="130" width="45" height="12" rx="3" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
        {/* Front Apron & Cowl */}
        <path
          d="M 125 75 L 155 70 L 175 110 L 160 148 L 130 148 L 110 120 Z"
          fill="#0284c7"
          stroke="#0f172a"
          strokeWidth="3"
        />
        {/* Headlight on front apron */}
        <polygon points="168,88 178,102 170,108" fill="#fef08a" stroke="#0f172a" strokeWidth="1.5" />

        {/* Black Contoured Scooter Saddle */}
        <path d="M 28 102 Q 62 90 98 105 L 94 112 L 28 112 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />

        {/* Handlebars, Stem & Side Mirror */}
        <line x1="140" y1="75" x2="148" y2="48" stroke="#334155" strokeWidth="4.5" />
        <line x1="138" y1="48" x2="156" y2="48" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
        <circle cx="152" cy="38" r="6" fill="#cbd5e1" stroke="#0f172a" strokeWidth="1.5" />

        {/* COMMUTER RIDER SEATED (Dedaun Aesthetic, Fully Proportional & Aligned) */}
        {/* Rider Legs (Dark Denim Trousers) */}
        {/* Thigh */}
        <line x1="65" y1="102" x2="105" y2="116" stroke="#1e293b" strokeWidth="18" strokeLinecap="round" />
        {/* Shin & Foot resting on ground at stop */}
        <line x1="105" y1="116" x2="102" y2="155" stroke="#1e293b" strokeWidth="16" strokeLinecap="round" />
        <ellipse cx="106" cy="158" rx="14" ry="6" fill="#0f172a" />

        {/* Rider Torso in Blue Parka Jacket */}
        <path
          d="M 50 102 L 58 48 L 86 48 L 84 102 Z"
          fill="#0369a1"
          stroke="#0f172a"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Jacket Zipper */}
        <line x1="72" y1="52" x2="72" y2="102" stroke="#38bdf8" strokeWidth="2.5" />

        {/* Rider Arm Holding Handlebar Grip */}
        <path
          d="M 76 56 L 112 66 L 146 50"
          fill="none"
          stroke="#0369a1"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Hand on Handlebar */}
        <circle cx="146" cy="50" r="6" fill="#f5d0b5" stroke="#0f172a" strokeWidth="1.5" />

        {/* Rider Head with Helmet in Side Profile */}
        {/* Neck */}
        <rect x="66" y="38" width="14" height="12" fill="#f5d0b5" />
        {/* Helmet Shell */}
        <ellipse cx="76" cy="22" rx="23" ry="24" fill="#0284c7" stroke="#0f172a" strokeWidth="2.5" />
        {/* White Accent Stripe on Helmet */}
        <path d="M 60 14 Q 76 8 92 14" stroke="#ffffff" strokeWidth="3" fill="none" opacity="0.85" />
        {/* Raised Helmet Visor */}
        <path d="M 80 8 Q 96 14 94 28" stroke="#38bdf8" strokeWidth="3.5" fill="none" opacity="0.8" />

        {/* Face Profile Features (Looking Right toward Red Light) */}
        <path d="M 86 16 Q 92 18 90 24 Q 84 26 82 26 Z" fill="#f5d0b5" />
        {/* Eye Expression */}
        {riderAction === "relaxed" ? (
          <path d="M 84 20 Q 87 17 90 20" stroke="#0f172a" strokeWidth="2" fill="none" />
        ) : (
          <path d="M 84 18 L 89 20" stroke="#0f172a" strokeWidth="2" />
        )}
        {/* Mask over nose & mouth */}
        <path d="M 82 22 L 92 24 L 88 32 L 80 30 Z" fill="#bae6fd" stroke="#7dd3fc" strokeWidth="1.5" />
      </g>

      {/* 3. Modern Family SUV/MPV in Side Profile (Right Lane, X = 680..1030, Y = 1420..1640) */}
      <g id="trafficFamilyCar" transform="translate(680, 1420)">
        {/* Shadow */}
        <ellipse cx="170" cy="164" rx="160" ry="12" fill="rgba(15, 23, 42, 0.45)" />
        {/* Car Body (Sleek Charcoal Metallic Crossover/MPV) */}
        <path
          d="M 12 110 L 15 65 L 55 42 L 180 36 L 270 65 L 340 78 L 350 148 L 12 148 Z"
          fill="#1e293b"
          stroke="#0f172a"
          strokeWidth="3.5"
        />
        {/* Front & Rear Side Windows */}
        <polygon points="265,66 185,42 225,42 275,66" fill="#38bdf8" opacity="0.75" stroke="#0f172a" strokeWidth="1.5" />
        <rect x="110" y="44" width="65" height="26" rx="3" fill="#38bdf8" opacity="0.65" stroke="#0f172a" strokeWidth="1.5" />
        <polygon points="60,46 100,44 100,70 45,70" fill="#38bdf8" opacity="0.65" stroke="#0f172a" strokeWidth="1.5" />

        {/* Wheels with Alloy Rims */}
        <circle cx="75" cy="150" r="27" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
        <circle cx="75" cy="150" r="14" fill="#64748b" />
        <circle cx="285" cy="150" r="27" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
        <circle cx="285" cy="150" r="14" fill="#64748b" />

        {/* Bright Glowing Red Brake Lights on Rear (Left Edge) */}
        <rect x="10" y="78" width="14" height="28" rx="3" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1.5" />
        {carBrakeOn && (
          <>
            <circle cx="16" cy="92" r="32" fill="url(#brakeGlow)" pointerEvents="none" />
            {/* Red Light Beam Reflecting Backwards toward Motorcycle */}
            <polygon points="12,80 -50,45 -50,135 12,104" fill="url(#brakeGlow)" opacity="0.45" pointerEvents="none" />
          </>
        )}
      </g>
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: REALITA MENUNGGU 15 MENIT MACET VS 15 MENIT LANCAR (0..519)
// ----------------------------------------------------------------------------
const Scene1TrafficRealityComparison: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <IndonesianStreetBackdrop skyTone="sunset" trafficLightState="red" redCountdown={99} />
        <TrafficJamQueue motorcycleIdle={true} carBrakeOn={true} riderAction="frustrated" />

        {/* Thought Bubble of Frustrated Motorcyclist Sitting in Traffic */}
        <g transform="translate(370, 1220)">
          <rect x="0" y="0" width="240" height="64" rx="14" fill="#ffffff" stroke="#dc2626" strokeWidth="3" />
          <polygon points="120,64 135,82 148,64" fill="#ffffff" stroke="#dc2626" strokeWidth="2.5" />
          <rect x="122" y="62" width="24" height="4" fill="#ffffff" />
          <text x="120" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#991b1b">
            "Macetnya udah 1 jam?!"
          </text>
          <text x="120" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#dc2626">
            Padahal baru 15 menit...
          </text>
        </g>

        {/* Contrasting Clocks Comparison Badges (Symmetrical & Clean) */}
        {/* Real Clock Badge */}
        <g transform="translate(90, 740)">
          <rect x="0" y="0" width="410" height="96" rx="16" fill="#0f172a" stroke="#22c55e" strokeWidth="3.5" />
          <text x="24" y="34" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#86efac">
            WAKTU NYATA ARLOJI
          </text>
          <text x="24" y="72" fontFamily="Plus Jakarta Sans" fontSize="26" fontWeight="900" fill="#22c55e">
            HANYA 15 MENIT ⏱️
          </text>
        </g>

        {/* Brain Perception Clock Badge */}
        <g transform="translate(580, 740)">
          <rect x="0" y="0" width="410" height="96" rx="16" fill="#0f172a" stroke="#ef4444" strokeWidth="3.5" />
          <text x="24" y="34" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#fca5a5">
            PERSEPSI PIKIRAN OTAK
          </text>
          <text x="24" y="72" fontFamily="Plus Jakarta Sans" fontSize="26" fontWeight="900" fill="#ef4444">
            SERASA 1 JAM! 😫
          </text>
        </g>

        <DedaunTopInfoCard
          title="REALITA WAKTU MACET DI JALANAN"
          line1="Menunggu 15 menit diam di lampu merah terasa seperti satu jam penuh"
          line2="Sedangkan 15 menit berkendara lancar terasa lenyap dalam sekejap"
          line3="Distorsi Waktu • Mengapa Otak Menipu Penilaian Kita Saat Macet?"
          bgColor="rgba(254, 250, 224, 0.96)"
          strokeColor="#ea580c"
          titleColor="#9a3412"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: PROSPECTIVE TIMING — SAAT OTAK TERUS MENGHITUNG DETIK (519..1214)
// ----------------------------------------------------------------------------
const Scene2ProspectiveTiming: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Clock hand ticking slowly
  const tickAngle = (frame * 2) % 360;
  const countdownNumber = Math.max(1, 99 - Math.floor((frame / 695) * 45));

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <IndonesianStreetBackdrop skyTone="sunset" trafficLightState="red" redCountdown={countdownNumber} />
        <TrafficJamQueue motorcycleIdle={true} carBrakeOn={true} riderAction="impatient" />

        {/* Ticking Internal Clock Pacemaker Visualization */}
        <g id="tickingPacemakerClock" transform="translate(770, 840)">
          {/* Outer Clock Body */}
          <circle cx="0" cy="0" r="95" fill="#0f172a" stroke="#facc15" strokeWidth="5" />
          <circle cx="0" cy="0" r="82" fill="#1e293b" />
          {/* Ticking markers */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={`tk-${deg}`}
              x1={Math.sin((deg * Math.PI) / 180) * 65}
              y1={-Math.cos((deg * Math.PI) / 180) * 65}
              x2={Math.sin((deg * Math.PI) / 180) * 76}
              y2={-Math.cos((deg * Math.PI) / 180) * 76}
              stroke="#cbd5e1"
              strokeWidth="2.5"
            />
          ))}
          {/* Ticking second hand */}
          <line
            x1="0"
            y1="0"
            x2={Math.sin((tickAngle * Math.PI) / 180) * 68}
            y2={-Math.cos((tickAngle * Math.PI) / 180) * 68}
            stroke="#ef4444"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="0" cy="0" r="5" fill="#ef4444" />
          <text x="0" y="125" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            INTERNAL PACEMAKER: TIK... TOK...
          </text>
        </g>

        {/* Prospective Timing Mechanism Card */}
        <g transform="translate(90, 740)">
          <rect x="0" y="0" width="450" height="210" rx="16" fill="rgba(15, 23, 42, 0.95)" stroke="#facc15" strokeWidth="3.5" />
          <text x="225" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
            MEKANISME: PROSPECTIVE TIMING
          </text>
          <line x1="20" y1="48" x2="430" y2="48" stroke="#334155" strokeWidth="2" />

          <text x="30" y="80" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#ffffff">
            • Otak secara sadar memantau jalannya waktu
          </text>
          <text x="30" y="112" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#fca5a5">
            • Terjebak &amp; tidak berdaya = fokus ke jam arloji
          </text>
          <text x="30" y="144" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#ffffff">
            • Setiap detik dihitung manual oleh kesadaran
          </text>

          <rect x="30" y="160" width="390" height="34" rx="6" fill="#78350f" />
          <text x="225" y="183" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#fef08a">
            SEMAKIN DITUNGGU, WAKTU MAKIN LAMBAT!
          </text>
        </g>

        <DedaunTopInfoCard
          title="PROSPECTIVE TIMING: JEBAKAN MENUNGGU"
          line1="Ketika tidak sabar menunggu lampu merah, otak aktif menghitung detik"
          line2="Semakin sering melirik jam tangan, semakin lambat persepsi waktu"
          line3="Psikologi Persepsi • Perhatian Sadar Mengunci Aliran Waktu"
          bgColor="rgba(254, 250, 224, 0.96)"
          strokeColor="#d97706"
          titleColor="#92400e"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: ODDBALL EFFECT & STIMULASI SENSORIK BERLEBIH (1214..1989)
// ----------------------------------------------------------------------------
const Scene3OddballSensoryOverload: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Horn ping & sensory alert pulses
  const hornPulse = Math.sin(frame * 0.25) * 0.15 + 0.9;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <IndonesianStreetBackdrop skyTone="sunset" trafficLightState="red" redCountdown={65} />
        <TrafficJamQueue motorcycleIdle={true} carBrakeOn={true} riderAction="stressed" />

        {/* Sensory Overload Alert Pins pointing safely to stressors at Y = 1360 (well above subtitle line) */}
        {/* Pin 1: Lampu Rem Menusuk Mata */}
        <g transform="translate(680, 1360)">
          <rect x="0" y="0" width="220" height="40" rx="10" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
          <text x="110" y="25" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#ffffff">
            🔴 Silau Lampu Rem Merah
          </text>
        </g>

        {/* Pin 2: Klakson Bising */}
        <g transform={`translate(130, 1360) scale(${hornPulse})`}>
          <rect x="0" y="0" width="210" height="40" rx="10" fill="#ea580c" stroke="#fef08a" strokeWidth="2" />
          <text x="105" y="25" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#ffffff">
            📢 Klakson Berdenting!
          </text>
        </g>

        {/* Pin 3: Asap Knalpot */}
        <g transform="translate(410, 1360)">
          <rect x="0" y="0" width="190" height="40" rx="10" fill="#334155" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="95" y="25" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12.5" fontWeight="900" fill="#f8fafc">
            💨 Asap Polusi Bising
          </text>
        </g>

        {/* Oddball Effect Neuroscience Hologram & Explanation */}
        <g transform="translate(90, 740)">
          <rect x="0" y="0" width="450" height="210" rx="16" fill="rgba(15, 23, 42, 0.95)" stroke="#ef4444" strokeWidth="3.5" />
          <text x="225" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fca5a5">
            FENOMENA: ODDBALL EFFECT
          </text>
          <line x1="20" y1="48" x2="430" y2="48" stroke="#334155" strokeWidth="2" />

          <text x="30" y="80" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#ffffff">
            • Otak merekam detail bising secara intens
          </text>
          <text x="30" y="110" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#fef08a">
            • Semakin banyak data stres dicatat per detik...
          </text>
          <text x="30" y="140" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#fca5a5">
            • ...Otak menyimpulkan durasi waktu jauh lebih lama!
          </text>

          <rect x="30" y="156" width="390" height="36" rx="6" fill="#991b1b" />
          <text x="225" y="180" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#ffffff">
            DATA STRES PADAT = WAKTU TERASA MELEBAR
          </text>
        </g>

        {/* Memory Encoding Density Gauge */}
        <g transform="translate(580, 740)">
          <rect x="0" y="0" width="410" height="110" rx="16" fill="rgba(15, 23, 42, 0.95)" stroke="#ea580c" strokeWidth="3.5" />
          <text x="205" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#fdba74">
            KEPADATAN MEMORI SENSORIK
          </text>
          <text x="205" y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="26" fontWeight="900" fill="#ea580c">
            4X LEBIH TINGGI!
          </text>
          <text x="205" y="94" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fef08a">
            Status: Hyper-Awareness Stagnan
          </text>
        </g>

        <DedaunTopInfoCard
          title="ODDBALL EFFECT: BANJIR INFORMASI SENSORIK"
          line1="Bising knalpot, kilatan lampu rem, dan kecemasan direkam otak berlebih"
          line2="Semakin padat rekaman ketidaknyamanan, durasi waktu ditafsirkan makin lama"
          line3="Neurosains Kognitif • Beban Otak yang Mencatat Setiap Detik Kejenuhan"
          bgColor="rgba(254, 250, 224, 0.96)"
          strokeColor="#dc2626"
          titleColor="#991b1b"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: AUTOPILOT VS STATUS SIAGA STRES KORTISOL (1989..2636)
// ----------------------------------------------------------------------------
const Scene4AutopilotVsCortisol: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const cortisolVal = interpolate(frame, [0, 500], [35, 92], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <IndonesianStreetBackdrop skyTone="dusk" trafficLightState="red" redCountdown={42} />
        <TrafficJamQueue motorcycleIdle={true} carBrakeOn={true} riderAction="stressed" />

        {/* Side-by-Side Mental State Comparison */}
        {/* Left Card: Jalan Lancar (Mode Autopilot) */}
        <g transform="translate(80, 740)">
          <rect x="0" y="0" width="430" height="210" rx="16" fill="rgba(15, 23, 42, 0.95)" stroke="#22c55e" strokeWidth="3.5" />
          <text x="215" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#86efac">
            JALAN LANCAR: MODE AUTOPILOT
          </text>
          <line x1="20" y1="48" x2="410" y2="48" stroke="#334155" strokeWidth="2" />

          <text x="30" y="80" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#ffffff">
            • Kendaraan melaju lancar tanpa hambatan
          </text>
          <text x="30" y="110" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#86efac">
            • Otak bekerja rileks &amp; hemat energi
          </text>
          <text x="30" y="140" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#ffffff">
            • Memori yang disimpan sedikit
          </text>

          <rect x="30" y="156" width="370" height="36" rx="6" fill="#14532d" />
          <text x="215" y="180" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#f0fdf4">
            WAKTU TERASA SEKEJAP MATA ⚡
          </text>
        </g>

        {/* Right Card: Macet Total (Kortisol & Siaga Tinggi) */}
        <g transform="translate(570, 740)">
          <rect x="0" y="0" width="430" height="210" rx="16" fill="rgba(15, 23, 42, 0.95)" stroke="#ef4444" strokeWidth="3.5" />
          <text x="215" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fca5a5">
            MACET TOTAL: SIAGA KORTISOL
          </text>
          <line x1="20" y1="48" x2="410" y2="48" stroke="#334155" strokeWidth="2" />

          <text x="30" y="80" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#ffffff">
            • Ketidakpastian kapan jalanan terurai
          </text>
          <text x="30" y="110" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#fca5a5">
            • Memicu hormon stres kortisol melonjak
          </text>
          <text x="30" y="140" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800" fill="#fef08a">
            • Jam biologis internal berdetak kencang
          </text>

          {/* Cortisol Bar */}
          <rect x="30" y="156" width="370" height="36" rx="6" fill="#334155" />
          <rect x="30" y="156" width={(cortisolVal / 100) * 370} height="36" rx="6" fill="#ef4444" />
          <text x="215" y="180" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="900" fill="#ffffff">
            HORMON KORTISOL: {Math.round(cortisolVal)}% SIAGA
          </text>
        </g>

        <DedaunTopInfoCard
          title="AUTOPILOT VS STATUS SIAGA KORTISOL"
          line1="Jalan lancar membuat otak rileks autopilot sehingga waktu terasa cepat"
          line2="Macet memicu stres kortisol yang mempercepat detak jam internal otak"
          line3="Biologi Stres • Ilusi Kognitif Bahwa Perjalanan Sudah Terlalu Panjang"
          bgColor="rgba(254, 250, 224, 0.96)"
          strokeColor="#ea580c"
          titleColor="#9a3412"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: SOLUSI MENGALIHKAN FOKUS & BERDAMAI DENGAN JALANAN (2636..3380)
// ----------------------------------------------------------------------------
const Scene5RefocusAndMindfulPeace: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Moving forward smoothly as traffic turns GREEN!
  const roadMove = interpolate(frame, [0, 744], [0, 320], { extrapolateRight: "clamp" });
  const musicWave = Math.sin(frame * 0.15) * 8;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        {/* Sky transitions to calm dusk, traffic light is now GREEN! */}
        <IndonesianStreetBackdrop skyTone="afternoon" trafficLightState="green" redCountdown={0} />

        {/* Traffic begins moving smoothly forward */}
        <TrafficJamQueue
          motorcycleIdle={false}
          carBrakeOn={false}
          trafficMoving={true}
          moveSpeed={roadMove}
          riderAction="relaxed"
        />

        {/* Calming Melodic Notes floating from commuter's helmet */}
        <g id="calmingMusicNotes" transform={`translate(${510 + roadMove}, 1320)`}>
          <text x="0" y={-20 + musicWave} fontFamily="Plus Jakarta Sans" fontSize="24" fill="#0284c7" opacity={0.85}>
            🎵
          </text>
          <text x="40" y={-50 - musicWave} fontFamily="Plus Jakarta Sans" fontSize="28" fill="#16a34a" opacity={0.85}>
            🎶
          </text>
          <text x="80" y={-30 + musicWave * 0.7} fontFamily="Plus Jakarta Sans" fontSize="22" fill="#d97706" opacity={0.85}>
            🎧
          </text>
        </g>

        {/* Mindful Distraction Solution Card (Cleanly positioned at Y = 740, completely below traffic light) */}
        <g transform="translate(90, 740)">
          <rect x="0" y="0" width="900" height="195" rx="16" fill="rgba(236, 253, 245, 0.96)" stroke="#059669" strokeWidth="4" />
          <text x="450" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#065f46">
            🍃 JEDA &amp; ALIKAN FOKUS PERHATIAN OTAK
          </text>
          <line x1="40" y1="58" x2="860" y2="58" stroke="#a7f3d0" strokeWidth="2" />

          {/* 3 Practical Action Points */}
          <g transform="translate(45, 78)">
            {/* Point 1 */}
            <g transform="translate(0, 0)">
              <rect x="0" y="0" width="250" height="85" rx="10" fill="#ffffff" stroke="#059669" strokeWidth="2" />
              <text x="125" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#065f46">
                🎙️ Dengarkan Siniar
              </text>
              <text x="125" y="60" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="700" fill="#047857">
                Alihkan perhatian dari jam
              </text>
            </g>

            {/* Point 2 */}
            <g transform="translate(280, 0)">
              <rect x="0" y="0" width="250" height="85" rx="10" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
              <text x="125" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#0369a1">
                🎶 Alunan Musik Santai
              </text>
              <text x="125" y="60" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="700" fill="#0284c7">
                Turunkan detak gelombang stres
              </text>
            </g>

            {/* Point 3 */}
            <g transform="translate(560, 0)">
              <rect x="0" y="0" width="250" height="85" rx="10" fill="#ffffff" stroke="#d97706" strokeWidth="2" />
              <text x="125" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#92400e">
                🫁 Latihan Napas Panjang
              </text>
              <text x="125" y="60" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="700" fill="#b45309">
                Kembalikan waktu senyatanya
              </text>
            </g>
          </g>
        </g>

        <DedaunTopInfoCard
          title="BERDAMAI & MENGALIHKAN FOKUS OTAK"
          line1="Jangan terus menatap lampu merah atau menghitung detik kemacetan"
          line2="Dengarkan musik atau siniar agar gelombang otak kembali tenang"
          line3="Tips Kognitif • Jadikan 15 Menit di Jalan Terasa Kembali Wajar"
          bgColor="rgba(254, 250, 224, 0.96)"
          strokeColor="#059669"
          titleColor="#065f46"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MASTER EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const WaktuMacetExplainer: React.FC = () => {
  const words = subtitleData.words as WordCue[];

  return (
    <DedaunSceneShell
      narrationFile="audio/waktu_macet_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="REALITA JALANAN & PSIKOLOGI"
      badgeTitle="KENAPA MACET TERASA LAMA?"
      bgmVolume={0.14}
      sfxLayer={
        <>
          <SceneSfxCue from={20} durationInFrames={60} sfx="stamp" volume={0.18} />
          <VehicleSfxCue from={80} durationInFrames={70} kind="horn" volume={0.2} />
          <VehicleSfxCue from={180} durationInFrames={90} kind="motorcycle" volume={0.15} />
          <SceneSfxCue from={SCENE_2_START + 30} durationInFrames={60} sfx="stamp" volume={0.18} />
          <VehicleSfxCue from={SCENE_3_START + 25} durationInFrames={70} kind="horn" volume={0.22} />
          <VehicleSfxCue from={SCENE_3_START + 120} durationInFrames={90} kind="car_pass" volume={0.15} />
          <SceneSfxCue from={SCENE_4_START + 30} durationInFrames={60} sfx="stamp" volume={0.18} />
          <VehicleSfxCue from={SCENE_5_START + 30} durationInFrames={120} kind="motorcycle" volume={0.16} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1TrafficRealityComparison />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2ProspectiveTiming />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3OddballSensoryOverload />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4AutopilotVsCortisol />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5RefocusAndMindfulPeace />
      </Sequence>
    </DedaunSceneShell>
  );
};
