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
  DedaunSceneShell,
  DedaunTopInfoCard,
  SceneSfxCue,
  VehicleSfxCue,
} from "./components/dedaun";
import type { CharacterAction } from "./components/dedaun";
import type { WordCue } from "./components/dedaun/DedaunSubtitle";
import subtitleData from "../content/lelah-depan-layar/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 549; // 0..549: Jam lima sore tiba ... kenapa rasa lelahnya bisa seberat ini?
const SCENE_2_START = 549;
const SCENE_2_DUR = 588; // 549..1137: Jawabannya terletak pada biologi ... memproses jutaan informasi visual.
const SCENE_3_START = 1137;
const SCENE_3_DUR = 505; // 1137..1642: Pemicu pertama adalah fenomena Decision Fatigue ... cadangan energi mental Anda.
const SCENE_4_START = 1642;
const SCENE_4_DUR = 606; // 1642..2248: Pemicu kedua adalah Continuous Partial Attention ... status siaga tinggi.
const SCENE_5_START = 2248;
const SCENE_5_DUR = 506; // 2248..2754: Meski tampak diam tanpa aktivitas fisik ... melakukan kerja fisik berat.
const SCENE_6_START = 2754;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 2754..3275: Kelelahan di depan layar ... beristirahat dengan damai.

// ----------------------------------------------------------------------------
// FULL-CANVAS COZY STUDY & WORKSPACE ROOM BACKDROP
// ----------------------------------------------------------------------------
interface RoomBackdropProps {
  clockTime?: string;
  twilightState?: "afternoon" | "sunset" | "dusk";
}

const RoomBackdrop: React.FC<RoomBackdropProps> = ({
  clockTime = "17:05",
  twilightState = "sunset",
}) => {
  const skyGrads = {
    afternoon: { top: "#38bdf8", bot: "#fed7aa" },
    sunset: { top: "#ea580c", bot: "#fef08a" },
    dusk: { top: "#1e1b4b", bot: "#f97316" },
  };
  const sky = skyGrads[twilightState];

  return (
    <g id="roomBackdrop">
      <defs>
        {/* Soft Warm Pastel Office Wall */}
        <linearGradient id="officeWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fdfbf7" />
          <stop offset="65%" stopColor="#f7f3ea" />
          <stop offset="100%" stopColor="#ede6d6" />
        </linearGradient>

        <linearGradient id="windowSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky.top} />
          <stop offset="100%" stopColor={sky.bot} />
        </linearGradient>

        {/* Ambient Desk Lamp Warm Glow */}
        <radialGradient id="deskLampCone" cx="0.5" cy="0" r="1">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.5" />
          <stop offset="70%" stopColor="#facc15" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
        </radialGradient>

        {/* Laptop Screen Vibrant Blue Glow Shining Upward on Worker */}
        <linearGradient id="laptopScreenGlow" x1="0.5" y1="1" x2="0.5" y2="0">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
          <stop offset="60%" stopColor="#0284c7" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </linearGradient>

        {/* Executive Mesh Chair Backrest Gradient (High contrast against black hair!) */}
        <linearGradient id="chairMeshGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="50%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>

      {/* 1. Warm Cream Wall & Wood Parquet Floor (Floor Y = 1555..1920) */}
      <rect x="0" y="0" width="1080" height="1555" fill="url(#officeWall)" />
      {/* Wood Baseboard Trim */}
      <rect x="0" y="1555" width="1080" height="20" fill="#d97706" stroke="#b45309" strokeWidth="2" />
      {/* Parquet Flooring */}
      <rect x="0" y="1575" width="1080" height="345" fill="#b45309" />
      {Array.from({ length: 9 }).map((_, idx) => (
        <line
          key={`pq-${idx}`}
          x1={idx * 135}
          y1="1575"
          x2={idx * 135}
          y2="1920"
          stroke="#92400e"
          strokeWidth="3"
        />
      ))}

      {/* 2. Window Framing Evening Twilight (Left Wall, X = 60..330, Y = 560..1120) */}
      <g id="eveningWindow">
        {/* Outer Wooden Window Frame */}
        <rect x="60" y="560" width="270" height="540" rx="16" fill="#f8fafc" stroke="#92400e" strokeWidth="6" />
        {/* Sky View Through Panes */}
        <rect x="74" y="574" width="242" height="512" rx="10" fill="url(#windowSky)" />

        {/* Distant City Skyline Silhouettes Outside */}
        <g opacity={0.65}>
          <rect x="90" y="910" width="38" height="175" fill="#334155" />
          <rect x="135" y="870" width="48" height="215" fill="#1e293b" />
          <polygon points="135,870 159,830 183,870" fill="#0f172a" />
          <rect x="195" y="920" width="52" height="165" fill="#334155" />
          <rect x="255" y="890" width="45" height="195" fill="#1e293b" />
        </g>

        {/* Potted Pothos Ivy Plant on Window Sill */}
        <g transform="translate(85, 1045)">
          <rect x="0" y="24" width="42" height="34" rx="4" fill="#d97706" stroke="#92400e" strokeWidth="2" />
          <ellipse cx="21" cy="20" rx="28" ry="14" fill="#16a34a" />
          <circle cx="10" cy="14" r="10" fill="#22c55e" />
          <circle cx="32" cy="16" r="11" fill="#4ade80" />
        </g>

        {/* Window Cross Mullions */}
        <line x1="195" y1="574" x2="195" y2="1086" stroke="#92400e" strokeWidth="5" />
        <line x1="74" y1="830" x2="316" y2="830" stroke="#92400e" strokeWidth="5" />
      </g>

      {/* 3. Office Analog Wall Clock (Above Desk, X = 880, Y = 660) */}
      <g id="officeWallClock" transform="translate(880, 660)">
        <circle cx="0" cy="0" r="54" fill="#ffffff" stroke="#92400e" strokeWidth="5.5" />
        <circle cx="0" cy="0" r="46" fill="#fefce8" stroke="#cbd5e1" strokeWidth="1.5" />
        {/* Hour markers */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={`ck-${deg}`}
              x1={Math.sin(rad) * 36}
              y1={-Math.cos(rad) * 36}
              x2={Math.sin(rad) * 42}
              y2={-Math.cos(rad) * 42}
              stroke="#0f172a"
              strokeWidth={deg % 90 === 0 ? 3 : 1.5}
            />
          );
        })}
        {/* Clock Hands pointing to current hour */}
        <line x1="0" y1="0" x2="22" y2="15" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="0" y1="0" x2="5" y2="-32" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="0" cy="0" r="4" fill="#dc2626" />
        {/* Time Text Badge Below Clock */}
        <rect x="-40" y="66" width="80" height="24" rx="6" fill="#0f172a" stroke="#d97706" strokeWidth="2" />
        <text x="0" y="83" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#facc15">
          {clockTime}
        </text>
      </g>

      {/* 4. Bookshelf on Right Wall */}
      <g id="wallBookshelf">
        <rect x="760" y="800" width="240" height="15" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="3" />
        {[
          { x: 775, w: 20, h: 75, col: "#dc2626" },
          { x: 800, w: 24, h: 90, col: "#0284c7" },
          { x: 828, w: 18, h: 70, col: "#16a34a" },
          { x: 850, w: 26, h: 95, col: "#eab308" },
          { x: 880, w: 22, h: 84, col: "#9333ea" },
        ].map((bk, bIdx) => (
          <rect key={`bk-${bIdx}`} x={bk.x} y={800 - bk.h} width={bk.w} height={bk.h} rx="3" fill={bk.col} stroke="#0f172a" strokeWidth="2" />
        ))}
      </g>
    </g>
  );
};

// ----------------------------------------------------------------------------
// UNIFIED FRONT-FACING WORKSTATION:
// - Desk placed at X = 360..1020 (centered at X = 690)
// - Leaves the left window area (X = 60..340) free for standing peacefully in Scene 6!
// - Behind Character: High-Back Ergonomic Office Chair in Elegant Silver Mesh (url(#chairMeshGrad))
// - Center: Official DedaunCharacter (role="sarjana", scale={0.72}, left=560, top=960)
// - Front Layer: Polished Wooden Executive Desk with Full Modesty Panel
// - On Desk: Compact Laptop with Glowing Screen Lid casting subtle blue glow
// - Desk Accessories: Green Banker's Lamp, Steaming Mug, Smartphone with alerts
// - In Scene 6: Empty Chair neatly tucked in, laptop closed flat, character stands by window!
// ----------------------------------------------------------------------------
interface WorkstationLayerProps {
  isSeated?: boolean;
  characterAction?: CharacterAction;
  laptopClosed?: boolean;
  lampOn?: boolean;
}

const WorkstationLayer: React.FC<WorkstationLayerProps> = ({
  isSeated = true,
  characterAction = "idle",
  laptopClosed = false,
  lampOn = true,
}) => {
  const frame = useCurrentFrame();
  const screenBlink = Math.sin(frame * 0.14) * 0.08 + 0.92;
  const steamWave = Math.sin(frame * 0.16) * 3;

  return (
    <>
      {/* =================================================================== */}
      {/* LAYER 1 (BEHIND CHARACTER): OFFICE CHAIR BACKREST                   */}
      {/* Centered at X = 690                                                 */}
      {/* =================================================================== */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g id="officeChairBehind">
          {/* Chair Headrest (Silver frame, mesh cushion - creates crisp contrast with black hair) */}
          <rect x="635" y="935" width="110" height="42" rx="14" fill="#334155" stroke="#94a3b8" strokeWidth="3" />
          <rect x="642" y="942" width="96" height="28" rx="10" fill="url(#chairMeshGrad)" />

          {/* Chair Ergonomic Mesh Backrest */}
          <rect x="600" y="995" width="180" height="400" rx="28" fill="#1e293b" stroke="#94a3b8" strokeWidth="4" />
          <rect x="612" y="1008" width="156" height="375" rx="20" fill="url(#chairMeshGrad)" />
          {/* Lumbar support bar */}
          <path d="M 622 1210 Q 690 1222 758 1210" stroke="#334155" strokeWidth="4" fill="none" />
          <path d="M 622 1250 Q 690 1262 758 1250" stroke="#334155" strokeWidth="4" fill="none" />

          {/* Padded Armrests Flanking the Seat */}
          <rect x="560" y="1320" width="34" height="14" rx="4" fill="#334155" stroke="#1e293b" strokeWidth="2" />
          <rect x="786" y="1320" width="34" height="14" rx="4" fill="#334155" stroke="#1e293b" strokeWidth="2" />
        </g>
      </svg>

      {/* =================================================================== */}
      {/* LAYER 2: AUTHENTIC DEDAUN CHARACTER (ROLE="SARJANA")                */}
      {/* Centered at X = 690 (left: 560, width: 260)                         */}
      {/* Locked strictly to AGENTS.md Rule 6: top = tableY - 390 = 1000      */}
      {/* =================================================================== */}
      {isSeated && (
        <div
          style={{
            position: "absolute",
            left: 560,
            top: 960,
            width: 260,
            height: 440,
            zIndex: 2,
            pointerEvents: "none",
          }}
        >
          <DedaunCharacter
            role="sarjana"
            hideProps={true}
            scale={0.72}
            action={characterAction}
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* LAYER 3 (IN FRONT OF CHARACTER): SOLID WOODEN DESK & LAPTOP         */}
      {/* Desk X = 360..1020 (width: 660, centered at X = 690)                */}
      {/* =================================================================== */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none", zIndex: 4 }}
      >
        <g id="woodenDeskFront">
          {/* 1. Full Wooden Modesty Panel (Y = 1422..1660, completely covering lower body) */}
          <rect x="390" y="1422" width="600" height="238" rx="4" fill="#92400e" stroke="#78350f" strokeWidth="3" />
          {/* Recessed Classical Bevel Insets on Modesty Panel */}
          <rect x="410" y="1442" width="260" height="198" rx="4" fill="#78350f" opacity={0.35} />
          <rect x="710" y="1442" width="260" height="198" rx="4" fill="#78350f" opacity={0.35} />
          <rect x="413" y="1445" width="254" height="192" rx="3" fill="#92400e" />
          <rect x="713" y="1445" width="254" height="192" rx="3" fill="#92400e" />

          {/* Sturdy Desk Side Legs down to Floor */}
          <rect x="382" y="1422" width="28" height="238" rx="3" fill="#78350f" stroke="#451a03" strokeWidth="2" />
          <rect x="970" y="1422" width="28" height="238" rx="3" fill="#78350f" stroke="#451a03" strokeWidth="2" />

          {/* 2. Beveled Desk Tabletop Surface (Y = 1390..1422, X = 360..1020) */}
          <rect x="360" y="1390" width="660" height="32" rx="6" fill="#d97706" stroke="#78350f" strokeWidth="3" />
          <rect x="360" y="1412" width="660" height="10" fill="#b45309" />
          <line x1="365" y1="1393" x2="1015" y2="1393" stroke="#fef08a" strokeWidth="2" opacity={0.65} />

          {/* Desk Mat under Laptop / Keyboard */}
          <rect x="540" y="1388" width="300" height="5" rx="2" fill="#1e293b" />

          {/* =============================================================== */}
          {/* 3. COMPUTER WORKSTATION ON DESK (IN FRONT OF CHARACTER!)        */}
          {/* =============================================================== */}
          {laptopClosed ? (
            // Scene 6: Laptop is closed flat on desk (resting peacefully)
            <g id="closedLaptop" transform="translate(610, 1380)">
              <rect x="0" y="0" width="160" height="9" rx="3" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
              <rect x="70" y="3" width="20" height="2" fill="#64748b" />
              {/* Sleeping amber status LED */}
              <circle cx="150" cy="4.5" r="2" fill="#f59e0b" />
            </g>
          ) : (
            // Scenes 1-5: Open Modern Laptop facing character, glowing upward!
            <g id="openLaptopWorkstation">
              {/* Laptop Keyboard Base on desk */}
              <ellipse cx="690" cy="1390" rx="95" ry="6" fill="#0f172a" stroke="#334155" strokeWidth="2" />

              {/* Back of Laptop Screen Lid (sleek, compact height so it never blocks the face!) */}
              <path
                d="M 610 1388 L 620 1310 L 760 1310 L 770 1388 Z"
                fill="#1e293b"
                stroke="#0f172a"
                strokeWidth="2.5"
              />
              <path
                d="M 615 1384 L 624 1314 L 756 1314 L 765 1384 Z"
                fill="#334155"
              />
              {/* Glowing Logo on Back Lid */}
              <circle cx="690" cy="1350" r="11" fill="#ffffff" opacity={0.9} />
              <circle cx="690" cy="1350" r="6" fill="#38bdf8" />

              {/* Soft Blue Screen Glow Illuminating Chin & Shirt */}
              <polygon
                points="620,1310 760,1310 810,1180 570,1180"
                fill="url(#laptopScreenGlow)"
                opacity={screenBlink}
                pointerEvents="none"
              />
            </g>
          )}

          {/* =============================================================== */}
          {/* 4. DESK ACCESSORIES (NATURAL LIVING WORKSPACE)                   */}
          {/* =============================================================== */}
          {/* Ceramic Coffee Mug with Steam on Left of Laptop */}
          <g id="deskMug" transform="translate(485, 1354)">
            <rect x="0" y="4" width="26" height="32" rx="4" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
            <path d="M 26 8 Q 36 18 26 28" fill="none" stroke="#0f172a" strokeWidth="2.5" />
            {!laptopClosed && (
              <path
                d={`M 10 0 Q ${14 + steamWave} -8 10 -16`}
                fill="none"
                stroke="#94a3b8"
                strokeWidth="2"
                strokeLinecap="round"
                opacity={0.7}
              />
            )}
          </g>

          {/* Green Banker's Desk Lamp on Far Left of Desk */}
          <g id="bankerDeskLamp" transform="translate(400, 1250)">
            {/* Heavy Brass Lamp Base on Desk */}
            <ellipse cx="25" cy="140" rx="22" ry="7" fill="#b45309" stroke="#78350f" strokeWidth="2" />
            {/* Curved Brass Gooseneck */}
            <path d="M 25 140 C 25 80 15 45 35 15" stroke="#d97706" strokeWidth="5" strokeLinecap="round" fill="none" />
            {/* Emerald Green Glass Shade */}
            <path d="M 5 22 Q 35 2 65 22 L 72 38 Q 35 28 -2 38 Z" fill="#15803d" stroke="#14532d" strokeWidth="2.5" />
            {lampOn && (
              <polygon points="5,38 65,38 120,140 -20,140" fill="url(#deskLampCone)" pointerEvents="none" />
            )}
          </g>

          {/* Sticky Notes & Smartphone on Right of Laptop */}
          <g id="deskSmartphone" transform="translate(850, 1375)">
            <rect x="0" y="0" width="48" height="15" rx="3" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect
              x="4"
              y="2"
              width="40"
              height="11"
              rx="2"
              fill={laptopClosed ? "#1e293b" : "#38bdf8"}
              opacity={!laptopClosed && frame % 30 < 15 ? 0.95 : 0.45}
            />
          </g>
          <g id="stickyNotes" transform="translate(918, 1375)">
            <rect x="0" y="0" width="34" height="15" rx="2" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
            <line x1="6" y1="5" x2="28" y2="5" stroke="#a16207" strokeWidth="1" />
            <line x1="6" y1="10" x2="22" y2="10" stroke="#a16207" strokeWidth="1" />
          </g>
        </g>
      </svg>
    </>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: JAM LIMA SORE & KELELAHAN TANPA BEBAN FISIK (0..549)
// ----------------------------------------------------------------------------
const Scene1FivePmExhaustion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RoomBackdrop clockTime="17:05" twilightState="sunset" />
      </svg>

      {/* Unified Workstation with Seated DedaunCharacter */}
      <WorkstationLayer isSeated={true} characterAction="idle" />

      {/* Floating Exclamation of Fatigue Thought Bubble above Character */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none", zIndex: 10 }}
      >
        <g transform="translate(580, 870)">
          <rect x="0" y="0" width="220" height="58" rx="14" fill="#ffffff" stroke="#d97706" strokeWidth="3" />
          <polygon points="100,58 110,74 125,58" fill="#ffffff" stroke="#d97706" strokeWidth="3" />
          <rect x="102" y="56" width="22" height="4" fill="#ffffff" />
          <text x="110" y="36" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#92400e">
            "Huuuh... Lelah banget!"
          </text>
        </g>

        <DedaunTopInfoCard
          title="LELAH TANPA MENGANGKAT BEBAN"
          line1="Jam lima sore tiba dan tubuh terasa begitu lemas terkuras"
          line2="Padahal seharian hanya duduk diam menatap layar laptop"
          line3="Realita Pekerja Modern • Kenapa Rasa Lelahnya Bisa Seberat Ini?"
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
// SCENE 2: BIOLOGI OTAK — BERAT 2%, SERAP 20% ENERGI TUBUH (549..1137)
// ----------------------------------------------------------------------------
const Scene2BrainEnergyBiology: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const pulse = Math.sin(frame * 0.15) * 0.1 + 0.9;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RoomBackdrop clockTime="17:15" twilightState="sunset" />
      </svg>

      {/* Unified Workstation with Seated DedaunCharacter */}
      <WorkstationLayer isSeated={true} characterAction="idle" />

      {/* Illuminating Neuroscience Brain Hologram & Stat Badges */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none", zIndex: 10 }}
      >
        <g id="neuroscienceBrain" transform="translate(690, 750)">
          {/* Glowing Aura */}
          <circle cx="0" cy="0" r="120" fill="rgba(56, 189, 248, 0.16)" />

          {/* Brain Silhouette with Synapses */}
          <g transform={`scale(${pulse})`}>
            <path
              d="M -65 -18 Q -85 -65 -28 -85 Q 18 -100 55 -65 Q 90 -35 80 15 Q 70 65 18 70 Q -28 75 -60 30 Z"
              fill="#0369a1"
              stroke="#38bdf8"
              strokeWidth="4"
            />
            {/* Fissure Grooves */}
            <path d="M -28 -75 Q 0 -45 -10 -10 Q -20 28 10 60" stroke="#bae6fd" strokeWidth="3" fill="none" />
            <path d="M 22 -60 Q 38 -18 18 18" stroke="#bae6fd" strokeWidth="3" fill="none" />
            {/* Golden Synaptic Sparks */}
            {[
              [-40, -40],
              [12, -45],
              [-12, -12],
              [40, -8],
              [0, 30],
              [-35, 12],
            ].map(([nx, ny], idx) => (
              <circle key={`spk-${idx}`} cx={nx} cy={ny} r="4.5" fill="#facc15" />
            ))}
          </g>

          {/* Neural energy line to worker's head */}
          <line x1="0" y1="75" x2="0" y2="210" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="6 4" opacity={0.75} />
        </g>

        {/* Biological Energy Stat Callout Chips */}
        {/* Left Chip: Weight 2% */}
        <g transform="translate(80, 780)">
          <rect x="0" y="0" width="270" height="74" rx="14" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="15" y="28" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#94a3b8">
            BERAT FISIK OTAK
          </text>
          <text x="15" y="58" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#facc15">
            HANYA 2% BOBOT TUBUH
          </text>
        </g>

        {/* Right Chip: Energy Intake 20% */}
        <g transform="translate(80, 890)">
          <rect x="0" y="0" width="270" height="74" rx="14" fill="#0f172a" stroke="#ef4444" strokeWidth="3" />
          <text x="15" y="28" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#fca5a5">
            KONSUMSI KALORI HARIAN
          </text>
          <text x="15" y="58" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#ef4444">
            SERAP 20% TOTAL ENERGI
          </text>
        </g>

        <DedaunTopInfoCard
          title="OTAK: KONSUMEN ENERGI TERBESAR"
          line1="Otak manusia hanya berbobot 2% tubuh namun menyerap 20% energi"
          line2="Membakar glukosa tanpa henti memproses jutaan informasi visual"
          line3="Biologi Neurosains • Kerja Keras Seluler yang Tak Kasat Mata"
          bgColor="rgba(254, 250, 224, 0.96)"
          strokeColor="#0284c7"
          titleColor="#0369a1"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: DECISION FATIGUE — RIBUAN KEPUTUSAN MIKRO MENGURAS BATERAI (1137..1642)
// ----------------------------------------------------------------------------
const Scene3DecisionFatigue: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const card1Pop = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 14, stiffness: 120 } });
  const card2Pop = spring({ frame: Math.max(0, frame - 60), fps, config: { damping: 14, stiffness: 120 } });
  const card3Pop = spring({ frame: Math.max(0, frame - 105), fps, config: { damping: 14, stiffness: 120 } });

  // Battery draining animation (from 180 to 25)
  const batteryWidth = interpolate(frame, [0, 480], [180, 25], { extrapolateRight: "clamp" });
  const isBatteryLow = batteryWidth < 45;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RoomBackdrop clockTime="17:25" twilightState="dusk" />
      </svg>

      {/* Unified Workstation with Stressed DedaunCharacter (action="shocked") */}
      <WorkstationLayer isSeated={true} characterAction="shocked" />

      {/* Floating Micro-Decision Choice Cards & Battery Gauge */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none", zIndex: 10 }}
      >
        {/* Floating Cards */}
        <g transform={`translate(80, 760) scale(${card1Pop})`}>
          <rect x="0" y="0" width="240" height="60" rx="14" fill="#ffffff" stroke="#d97706" strokeWidth="3" />
          <text x="120" y="36" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#92400e">
            📝 Memilih Kata Email
          </text>
        </g>

        <g transform={`translate(80, 850) scale(${card2Pop})`}>
          <rect x="0" y="0" width="240" height="60" rx="14" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
          <text x="120" y="36" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#0369a1">
            📑 Memilah 24 Tab Browser
          </text>
        </g>

        <g transform={`translate(80, 940) scale(${card3Pop})`}>
          <rect x="0" y="0" width="240" height="60" rx="14" fill="#ffffff" stroke="#dc2626" strokeWidth="3" />
          <text x="120" y="36" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#b91c1c">
            💬 Menyaring Chat Klien
          </text>
        </g>

        {/* Draining Mental Energy Battery Gauge */}
        <g id="batteryGauge" transform="translate(550, 750)">
          <rect x="0" y="0" width="280" height="84" rx="16" fill="#0f172a" stroke="#ffffff" strokeWidth="4" />
          <rect x="282" y="22" width="16" height="40" rx="4" fill="#ffffff" />
          <rect
            x="8"
            y="8"
            width={batteryWidth}
            height="68"
            rx="10"
            fill={isBatteryLow ? "#ef4444" : "#facc15"}
          />
          <text x="140" y="50" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#ffffff">
            {isBatteryLow ? "ENERGI KRITIS (15%)" : "DECISION FATIGUE"}
          </text>
        </g>

        <DedaunTopInfoCard
          title="DECISION FATIGUE: RIBUAN KEPUTUSAN MIKRO"
          line1="Membalas email, menyaring chat, dan memilah puluhan tab"
          line2="Ribuan keputusan kecil setiap jam menguras cadangan energi mental"
          line3="Beban Kognitif • Saat Daya Memilih Otak Mulai Menipis Habis"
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
// SCENE 4: CONTINUOUS PARTIAL ATTENTION & HORMON KORTISOL (1642..2248)
// ----------------------------------------------------------------------------
const Scene4NotificationFracturedAttention: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const notif1Pop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14, stiffness: 120 } });
  const notif2Pop = spring({ frame: Math.max(0, frame - 55), fps, config: { damping: 14, stiffness: 120 } });
  const notif3Pop = spring({ frame: Math.max(0, frame - 100), fps, config: { damping: 14, stiffness: 120 } });

  const cortisolLevel = interpolate(frame, [0, 500], [45, 92], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RoomBackdrop clockTime="17:35" twilightState="dusk" />
      </svg>

      {/* Unified Workstation with Stressed DedaunCharacter (action="shocked") */}
      <WorkstationLayer isSeated={true} characterAction="shocked" />

      {/* Rapid Notification Badges & Cortisol Thermometer */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none", zIndex: 10 }}
      >
        <g transform={`translate(75, 760) scale(${notif1Pop})`}>
          <rect x="0" y="0" width="245" height="58" rx="14" fill="#fee2e2" stroke="#dc2626" strokeWidth="3" />
          <text x="122" y="36" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#991b1b">
            🔔 14 Pesan Belum Dibaca
          </text>
        </g>

        <g transform={`translate(75, 845) scale(${notif2Pop})`}>
          <rect x="0" y="0" width="245" height="58" rx="14" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
          <text x="122" y="36" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#92400e">
            ⏰ Rapat Online 5 Menit Lagi
          </text>
        </g>

        <g transform={`translate(75, 930) scale(${notif3Pop})`}>
          <rect x="0" y="0" width="245" height="58" rx="14" fill="#fee2e2" stroke="#ef4444" strokeWidth="3" />
          <text x="122" y="36" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#b91c1c">
            ⚠️ Deadline Dokumen Hari Ini
          </text>
        </g>

        {/* Cortisol Stress Hormone Thermometer Dashboard */}
        <g id="cortisolMeter" transform="translate(560, 750)">
          <rect x="0" y="0" width="250" height="105" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#ef4444" strokeWidth="3.5" />
          <text x="125" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fca5a5">
            HORMON KORTISOL (STRES)
          </text>
          {/* Bar track */}
          <rect x="25" y="44" width="200" height="22" rx="6" fill="#334155" />
          <rect x="25" y="44" width={(cortisolLevel / 100) * 200} height="22" rx="6" fill="#ef4444" />
          <text x="125" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fef08a">
            STATUS: SIAGA TINGGI ⚡
          </text>
        </g>

        <DedaunTopInfoCard
          title="CONTINUOUS PARTIAL ATTENTION"
          line1="Denting notifikasi konstan memecah fokus setiap tiga puluh detik"
          line2="Memicu hormon stres kortisol dan menjaga tubuh dalam siaga semu"
          line3="Perhatian Terbelah • Jebakan Multi-Tasking Digital yang Melelahkan"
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
// SCENE 5: TUBUH TEGANG & OTOT YANG TERKUNCI STATIS (2248..2754)
// ----------------------------------------------------------------------------
const Scene5StaticMuscleTension: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const strainGlow = Math.sin(frame * 0.16) * 0.2 + 0.8;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RoomBackdrop clockTime="17:45" twilightState="dusk" />
      </svg>

      {/* Unified Workstation with Seated DedaunCharacter */}
      <WorkstationLayer isSeated={true} characterAction="idle" />

      {/* Anatomical Strain Callout Badges with Pointing Arrows */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none", zIndex: 10 }}
      >
        {/* Point 1: Leher Kaku (Pointing directly to character's neck) */}
        <g transform="translate(80, 770)">
          <rect x="0" y="0" width="240" height="60" rx="14" fill="#fee2e2" stroke="#dc2626" strokeWidth="3" />
          <text x="120" y="36" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#991b1b">
            💥 Leher Kaku &amp; Tegang
          </text>
          <line x1="240" y1="30" x2="640" y2="1090" stroke="#dc2626" strokeWidth="2.5" strokeDasharray="6 4" opacity={strainGlow} />
        </g>

        {/* Point 2: Mata Jarang Berkedip (Pointing to character's eyes) */}
        <g transform="translate(80, 860)">
          <rect x="0" y="0" width="240" height="60" rx="14" fill="#fee2e2" stroke="#dc2626" strokeWidth="3" />
          <text x="120" y="36" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#991b1b">
            👁️ Mata Kering &amp; Lelah
          </text>
          <line x1="240" y1="30" x2="670" y2="1050" stroke="#dc2626" strokeWidth="2.5" strokeDasharray="6 4" opacity={strainGlow} />
        </g>

        {/* Point 3: Napas Dangkal (Pointing to character's chest) */}
        <g transform="translate(80, 950)">
          <rect x="0" y="0" width="240" height="60" rx="14" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
          <text x="120" y="36" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#92400e">
            🫁 Pola Napas Memendek
          </text>
          <line x1="240" y1="30" x2="680" y2="1170" stroke="#d97706" strokeWidth="2.5" strokeDasharray="6 4" opacity={strainGlow} />
        </g>

        <DedaunTopInfoCard
          title="TUBUH TEGANG DALAM DIAM"
          line1="Mata jarang berkedip, pundak kaku, dan pola napas memendek"
          line2="Sinyal letih dari otak membuat seluruh otot terasa pegal fisik"
          line3="Koneksi Otak-Tubuh • Dampak Fisiologis Bekerja Statis Seharian"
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
// SCENE 6: PESAN SOLUSI — MEMBERI HAK ISTIRAHAT PADA OTAK (2754..3275)
// ----------------------------------------------------------------------------
const Scene6RestAndRecovery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        {/* Closed / Sleep Monitor & Dusk Sky */}
        <RoomBackdrop clockTime="18:00" twilightState="dusk" />
      </svg>

      {/* Desk is now empty on the right: chair tucked in, laptop closed flat, lamp dimmed */}
      <WorkstationLayer isSeated={false} laptopClosed={true} lampOn={false} />

      {/* The EXACT SAME DedaunCharacter has stood up and is standing peacefully by the evening window on the left! */}
      {/* Full body stands on the parquet floor (Y = 1140 + 440 = 1580, right on the baseboard!) */}
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 1140,
          zIndex: 3,
        }}
      >
        <DedaunCharacter
          role="sarjana"
          hideProps={true}
          scale={0.72}
          facing="right"
          action="proud"
        />
      </div>

      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none", zIndex: 10 }}
      >
        {/* Peaceful Mind Reflection Card */}
        <g transform="translate(100, 850)">
          <rect x="0" y="0" width="410" height="74" rx="16" fill="#ecfdf5" stroke="#059669" strokeWidth="3.5" />
          <text x="205" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#065f46">
            🍃 JEDA DARI LAYAR DIGITAL
          </text>
          <text x="205" y="58" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#15803d">
            Tutup Layar • Pandang Alam Hijau • Istirahatkan Pikiran
          </text>
        </g>

        <DedaunTopInfoCard
          title="MEMBERI HAK ISTIRAHAT PADA OTAK"
          line1="Kelelahan di depan layar adalah nyata, bukan tanda Anda malas"
          line2="Menjauh dari layar, hirup udara segar, dan pandang dedaunan hijau"
          line3="Pemulihan Sejati • Beri Waktu Pikiran Anda Berhenti Sejenak"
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
// MAIN EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const LelahDepanLayarExplainer: React.FC = () => {
  const words = subtitleData.words as WordCue[];

  return (
    <DedaunSceneShell
      narrationFile="audio/lelah_layar_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="REALITA PEKERJA & NEUROSAINS"
      badgeTitle="LELAH DI DEPAN LAYAR"
      bgmVolume={0.14}
      sfxLayer={
        <>
          <SceneSfxCue from={25} durationInFrames={60} sfx="stamp" volume={0.18} />
          <SceneSfxCue from={SCENE_2_START + 30} durationInFrames={60} sfx="stamp" volume={0.18} />
          <SceneSfxCue from={SCENE_3_START + 35} durationInFrames={65} sfx="stamp" volume={0.22} />
          <SceneSfxCue from={SCENE_4_START + 30} durationInFrames={65} sfx="stamp" volume={0.22} />
          <SceneSfxCue from={SCENE_5_START + 30} durationInFrames={60} sfx="stamp" volume={0.2} />
          <VehicleSfxCue from={SCENE_6_START + 40} durationInFrames={90} kind="car_pass" volume={0.14} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1FivePmExhaustion />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2BrainEnergyBiology />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3DecisionFatigue />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4NotificationFracturedAttention />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5StaticMuscleTension />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6RestAndRecovery />
      </Sequence>
    </DedaunSceneShell>
  );
};
