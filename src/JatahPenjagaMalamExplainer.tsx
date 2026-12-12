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
import subtitleData from "../content/jatah-penjaga-malam/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 315; // 0..315
const SCENE_2_START = 315;
const SCENE_2_DUR = 347; // 315..662
const SCENE_3_START = 662;
const SCENE_3_DUR = 364; // 662..1026
const SCENE_4_START = 1026;
const SCENE_4_DUR = 349; // 1026..1375
const SCENE_5_START = 1375;
const SCENE_5_DUR = 366; // 1375..1741
const SCENE_6_START = 1741;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1741..2094

// ----------------------------------------------------------------------------
// SHARED NIGHT / PRE-DAWN / SUNRISE NEIGHBORHOOD STREET BACKDROP
// ----------------------------------------------------------------------------
type TimePhase = "midnight" | "predawn" | "sunrise";

const NeighborhoodNightBackdrop: React.FC<{
  phase?: TimePhase;
  showPosRonda?: boolean;
}> = ({ phase = "midnight", showPosRonda = false }) => {
  const frame = useCurrentFrame();
  const zzzDrift = (frame * 0.7) % 45;

  const skyTop =
    phase === "sunrise"
      ? "#fdba74"
      : phase === "predawn"
        ? "#1e1b4b"
        : "#090d16";
  const skyBottom =
    phase === "sunrise"
      ? "#fef08a"
      : phase === "predawn"
        ? "#fb923c"
        : "#1e293b";

  const isDark = phase !== "sunrise";

  return (
    <g>
      <defs>
        <linearGradient id={`jpSky-${phase}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBottom} />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="1080" height="1420" fill={`url(#jpSky-${phase})`} />

      {/* Stars & Crescent Moon at Night / Rising Sun at Dawn */}
      {isDark ? (
        <g>
          <circle cx="880" cy="515" r="34" fill="#fef08a" />
          <circle cx="894" cy="505" r="30" fill={skyTop} />
          <circle cx="145" cy="485" r="3.5" fill="#ffffff" />
          <circle cx="315" cy="425" r="3" fill="#fef08a" />
          <circle cx="645" cy="465" r="3.5" fill="#ffffff" />
        </g>
      ) : (
        <g>
          <circle cx="880" cy="610" r="85" fill="rgba(254, 240, 138, 0.38)" />
          <circle cx="880" cy="610" r="52" fill="#fef08a" />
        </g>
      )}

      {/* Sleeping / Morning Corner Houses + Warung Makan on Left */}
      <g>
        {/* Warm Corner Warung Makan */}
        <rect x="35" y="1065" width="320" height="325" fill="#fef3c7" stroke="#78350f" strokeWidth="4" />
        <polygon points="15,1065 195,970 375,1065" fill="#9a3412" stroke="#451a03" strokeWidth="4" />
        <rect x="68" y="1140" width="135" height="95" rx="6" fill="#fde047" stroke="#78350f" strokeWidth="3.5" />
        <rect x="65" y="1082" width="195" height="34" rx="6" fill="#b45309" stroke="#fef08a" strokeWidth="2" />
        <text x="162" y="1105" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#fef9c3">
          WARUNG BU RINI
        </text>

        {/* Neighboring Houses (Darkened Windows at Night, Warm Open at Sunrise) */}
        <rect x="385" y="1045" width="295" height="345" fill="#cbd5e1" stroke="#334155" strokeWidth="4" />
        <polygon points="365,1045 532,945 700,1045" fill="#7c2d12" stroke="#451a03" strokeWidth="4" />
        <rect
          x="445"
          y="1125"
          width="84"
          height="92"
          rx="4"
          fill={isDark ? "#0f172a" : "#bae6fd"}
          stroke="#475569"
          strokeWidth="3.5"
        />
        <rect
          x="560"
          y="1125"
          width="84"
          height="92"
          rx="4"
          fill={isDark ? "#0f172a" : "#fef08a"}
          stroke="#475569"
          strokeWidth="3.5"
        />
        {isDark && (
          <text
            x="485"
            y={1105 - zzzDrift}
            fontFamily="Plus Jakarta Sans"
            fontSize="20"
            fontWeight="900"
            fill="#94a3b8"
            opacity={1 - zzzDrift / 45}
          >
            Zzz...
          </text>
        )}

        {/* Right Side: Either Cozy Pos Ronda RT 04 OR Neighborhood Home */}
        {showPosRonda ? (
          <g transform="translate(715, 1065)">
            <rect x="18" y="85" width="24" height="240" fill="#78350f" stroke="#451a03" strokeWidth="3.5" />
            <rect x="260" y="85" width="24" height="240" fill="#78350f" stroke="#451a03" strokeWidth="3.5" />
            <rect x="18" y="215" width="266" height="110" fill="#92400e" stroke="#451a03" strokeWidth="3.5" />
            <polygon points="-8,85 151,-8 310,85" fill="#b45309" stroke="#451a03" strokeWidth="4" />
            {/* Glowing Hanging Pos Ronda Bulb & Kentongan */}
            <circle cx="151" cy="112" r="38" fill="rgba(254, 240, 138, 0.35)" />
            <circle cx="151" cy="108" r="10" fill="#fef08a" />
            <rect x="218" y="102" width="18" height="48" rx="4" fill="#d97706" stroke="#451a03" strokeWidth="2.5" />
            <rect x="52" y="25" width="198" height="34" rx="6" fill="#0f172a" stroke="#facc15" strokeWidth="2.5" />
            <text x="151" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#fef08a">
              POS RONDA RT 04
            </text>
          </g>
        ) : (
          <g>
            <rect x="715" y="1065" width="335" height="325" fill="#e2e8f0" stroke="#334155" strokeWidth="4" />
            <polygon points="695,1065 882,955 1070,1065" fill="#9a3412" stroke="#451a03" strokeWidth="4" />
            <rect
              x="775"
              y="1140"
              width="95"
              height="95"
              rx="4"
              fill={isDark ? "#0f172a" : "#bae6fd"}
              stroke="#475569"
              strokeWidth="3.5"
            />
          </g>
        )}
      </g>

      {/* Streetlight Lamp Poles Casting Warm Cones at Night */}
      {isDark && (
        <g>
          <rect x="355" y="925" width="12" height="465" fill="#475569" />
          <rect x="342" y="910" width="44" height="20" rx="6" fill="#fef08a" stroke="#0f172a" strokeWidth="2.5" />
          <polygon points="348,930 382,930 510,1650 220,1650" fill="rgba(254, 240, 138, 0.1)" />
        </g>
      )}

      {/* Paved Sidewalk Curb (Kanstin Belang Hitam-Putih) & Quiet Asphalt Street */}
      <rect x="0" y="1385" width="1080" height="65" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />
      <rect x="0" y="1445" width="1080" height="24" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
      {Array.from({ length: 9 }).map((_, idx) => (
        <rect key={`kb-${idx}`} x={idx * 120} y="1445" width="60" height="24" fill="#0f172a" />
      ))}

      <rect x="0" y="1469" width="1080" height="451" fill="#334155" />
      <line x1="0" y1="1595" x2="1080" y2="1595" stroke="#fef08a" strokeWidth="5" strokeDasharray="34 26" opacity="0.55" />
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: TENGAH MALAM SUNYI DI SUDUT KOMPLEKS PERUMAHAN
// ----------------------------------------------------------------------------
const Scene1QuietMidnightStreet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed pop-in so frames 0..57 behind CoverBadge remain 100% calm night sky
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const patrolWalk = interpolate(frame, [0, SCENE_1_DUR], [240, 560], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <NeighborhoodNightBackdrop phase="midnight" showPosRonda />
      </svg>

      {/* Night Security Officer Strolling Quietly Past Shuttered Homes */}
      <div style={{ position: "absolute", left: patrolWalk, top: 1070 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.68} facing="right" action="walk" hideProps />
      </div>

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g opacity={interpolate(frame, [56, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <DedaunTopInfoCard
            title="TENGAH MALAM YANG SUNYI"
            line1="Lampu-lampu rumah padam saat penghuni terlelap nyenyak"
            line2="Sudut jalan perumahan dijaga dalam keheningan malam"
            line3="Pukul 00.15 WIB • Kompleks Perumahan Sepi"
            bgColor="rgba(15, 23, 42, 0.94)"
            strokeColor="#38bdf8"
            titleColor="#fef08a"
            line1Color="#f8fafc"
            line2Color="#cbd5e1"
            line3Color="#38bdf8"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: POS RONDA UJUNG GANG — MENJAGA KEAMANAN MELAWAN ANGIN MALAM
// ----------------------------------------------------------------------------
const Scene2NightWatchPost: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const scooterX = interpolate(frame, [35, 315], [-200, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [35, 315], [0, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flashlightSweep = Math.sin(frame * 0.08) * 18;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <NeighborhoodNightBackdrop phase="midnight" showPosRonda />

        {/* Sweeping Flashlight Cone Held by Security Guard */}
        <polygon
          points={`565,1345 ${290 + flashlightSweep},1435 ${335 + flashlightSweep},1565`}
          fill="rgba(254, 240, 138, 0.25)"
        />
      </svg>

      {/* Night Security Guard Standing Alert at Pos Ronda */}
      <div style={{ position: "absolute", left: 535, top: 1070 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.70} facing="left" action="proud" hideProps />
      </div>

      {/* Passing Night Patrol Motorbike Moving Forward Left-to-Right + Z-Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform={`translate(${scooterX}, 1465)`}>
          <ellipse cx="95" cy="142" rx="85" ry="11" fill="rgba(0, 0, 0, 0.45)" />
          <g transform={`translate(42, 114) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="26" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
          </g>
          <g transform={`translate(154, 114) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="26" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
          </g>
          <path d="M 28 84 L 74 84 L 98 104 L 138 104 L 146 50 L 168 54 L 172 110 L 32 112 Z" fill="#1e293b" stroke="#cbd5e1" strokeWidth="3.5" />
          <rect x="162" y="58" width="14" height="14" rx="4" fill="#fef08a" />
          <polygon points="176,62 340,25 340,120 176,72" fill="rgba(254, 240, 138, 0.22)" />
        </g>

        <DedaunTopInfoCard
          title="POS RONDA UJUNG GANG"
          line1="Petugas keamanan tetap berjaga melawan dingin angin malam"
          line2="Berpatroli memastikan lingkungan aman hingga menjelang subuh"
          line3="Tugas Malam • Tetap Waspada Dalam Sunyi"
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
// SCENE 3: DAPUR WARUNG MAKAN — SELALU MENYISIHKAN DUA PORSI & KOPI PANAS
// ----------------------------------------------------------------------------
const Scene3KitchenPackingShares: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const steamLift = (frame * 1.1) % 40;

  return (
    <AbsoluteFill>
      {/* Warm Cozy Home/Warung Kitchen Interior */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <rect x="0" y="0" width="1080" height="1920" fill="#fef3c7" />
        <rect x="0" y="1480" width="1080" height="440" fill="#b45309" />
        {/* Kitchen Brick & Wooden Shelf Wall */}
        <rect x="70" y="545" width="940" height="585" rx="14" fill="#fffbeb" stroke="#78350f" strokeWidth="5" />
        <rect x="120" y="610" width="380" height="24" rx="4" fill="#92400e" />
        {/* Pots & Kettle */}
        <rect x="165" y="555" width="68" height="55" rx="8" fill="#64748b" stroke="#0f172a" strokeWidth="3.5" />
        <rect x="290" y="560" width="76" height="50" rx="6" fill="#d97706" stroke="#78350f" strokeWidth="3.5" />
        {/* Blackboard Warung Menu */}
        <rect x="615" y="585" width="330" height="185" rx="10" fill="#1e293b" stroke="#b45309" strokeWidth="6" />
        <text x="780" y="655" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fef08a">
          MENU HANGAT
        </text>
        <text x="780" y="705" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#e2e8f0">
          Nasi Lauk + Kopi Panas
        </text>
      </svg>

      {/* Kind Shopkeeper Behind Counter Preparing Extra Portions (tableY=1435, top=1045) */}
      <div style={{ position: "absolute", left: 410, top: 1045 }}>
        <DedaunCharacter role="ibu_warung" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      {/* Warung Preparation Counter in Foreground with 2 Packed Meals & 2 Steaming Coffees */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={220}
          width={640}
          tableY={1435}
          bodyFill="#92400e"
          panelFill="#78350f"
          trimFill="#d97706"
        >
          {/* Two Banana-Leaf Wrapped Rice Meals (Jatah Penjaga Malam & Petugas Kebersihan) */}
          {[95, 255].map((bx, idx) => (
            <g key={`meal-${idx}`} transform={`translate(${bx}, -42)`}>
              <polygon points="0,42 18,6 92,6 110,42" fill="#15803d" stroke="#14532d" strokeWidth="3.5" />
              <line x1="55" y1="6" x2="55" y2="42" stroke="#ca8a04" strokeWidth="4" />
              <rect x="-10" y="-34" width="130" height="28" rx="8" fill="#fef9c3" stroke="#b45309" strokeWidth="2.5" />
              <text x="55" y="-15" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#92400e">
                {idx === 0 ? "JATAH RONDA" : "JATAH SUBUH"}
              </text>
            </g>
          ))}

          {/* Two Steaming Hot Coffee Mugs */}
          {[435, 525].map((cx, idx) => (
            <g key={`cof-${idx}`} transform={`translate(${cx}, -44)`}>
              <rect x="-18" y="0" width="36" height="44" rx="4" fill="#f8fafc" stroke="#1e293b" strokeWidth="3" />
              <path d="M 18 10 Q 32 10 32 22 Q 32 34 18 34" fill="none" stroke="#1e293b" strokeWidth="3.5" />
              <path
                d={`M -6 ${-8 - steamLift * 0.4} Q -12 ${-22 - steamLift * 0.4} -4 ${-34 - steamLift * 0.4}`}
                fill="none"
                stroke="#94a3b8"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity={1 - steamLift / 40}
              />
              <path
                d={`M 8 ${-10 - steamLift * 0.4} Q 14 ${-24 - steamLift * 0.4} 6 ${-36 - steamLift * 0.4}`}
                fill="none"
                stroke="#94a3b8"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity={1 - steamLift / 40}
              />
            </g>
          ))}

          <rect x="135" y="74" width="370" height="86" rx="10" fill="#fef9c3" stroke="#78350f" strokeWidth="3.5" />
          <text x="320" y="112" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#9a3412">
            2 PORSI JATAH DISISIHKAN
          </text>
          <text x="320" y="142" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#15803d">
            SEBELUM WARUNG TUTUP MALAM
          </text>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="MENYISIHKAN JATAH HANGAT"
          line1="Sebelum kompor dimatikan, pemilik warung siapkan dua porsi ekstra"
          line2="Lauk hangat & kopi panas dibungkus dengan penuh ketulusan"
          line3="Dapur Warung Makan • Sebelum Tutup Tengah Malam"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: MENGANTARKAN NASI HANGAT & KOPI KE POS PENJAGA MALAM
// ----------------------------------------------------------------------------
const Scene4DeliverToGuard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const handMove = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 14, stiffness: 90 },
  });
  const walkInX = interpolate(handMove, [0, 1], [135, 315]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <NeighborhoodNightBackdrop phase="midnight" showPosRonda />
      </svg>

      {/* Kind Resident/Shopkeeper Walking Kindly toward Night Guard */}
      <div style={{ position: "absolute", left: walkInX, top: 1070 }}>
        <DedaunCharacter role="ibu_warung" scale={0.68} facing="right" action="laugh" hideProps />
      </div>

      {/* Grateful Night Guard Receiving Steaming Coffee & Warm Rice */}
      <div style={{ position: "absolute", left: 615, top: 1070 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.70} facing="left" action="laugh" hideProps />
      </div>

      {/* Shared Hot Coffee & Rice Parcel + Z-Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform={`translate(${walkInX + 195}, 1300)`}>
          <rect x="-24" y="-8" width="54" height="24" rx="5" fill="#15803d" stroke="#0f172a" strokeWidth="3" />
          <rect x="42" y="-22" width="26" height="32" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" />
          <path d="M 52 -32 Q 46 -46 54 -56" fill="none" stroke="#fef08a" strokeWidth="3" strokeLinecap="round" />
        </g>

        <g transform="translate(540, 1085)">
          <rect x="-155" y="-26" width="310" height="46" rx="16" fill="#fffbeb" stroke="#ea580c" strokeWidth="3.5" />
          <text x="0" y="3" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#9a3412">
            ☕ “Ini kopi &amp; nasi hangat, Pak!”
          </text>
        </g>

        <DedaunTopInfoCard
          title="KEHANGATAN DI TENGAH MALAM"
          line1="Datang dengan langkah pelan membawakan kopi mengepul & nasi"
          line2="Kehangatan sederhana mengusir lelah penjaga sepanjang malam"
          line3="Pos Ronda RT 04 • Pukul 01.30 WIB"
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
// SCENE 5: DINI HARI MENJELANG SUBUH — MENYAPA PETUGAS KEBERSIHAN PAGI
// ----------------------------------------------------------------------------
const Scene5DawnSanitationWorker: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Sanitation Cart Pushed Forward Left-to-Right Then Stopping Politely Beside Shopkeeper
  const cartX = interpolate(frame, [0, 145], [50, 295], {
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [0, 145], [0, 420], {
    extrapolateRight: "clamp",
  });
  const workerStop = frame >= 145;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <NeighborhoodNightBackdrop phase="predawn" showPosRonda={false} />
      </svg>

      {/* Sanitation Worker Walking Forward with Green Cart */}
      <div style={{ position: "absolute", left: cartX - 110, top: 1070 }}>
        <DedaunCharacter
          role="pekerja_harian"
          scale={0.68}
          facing="right"
          action={workerStop ? "laugh" : "walk"}
          hideProps
        />
      </div>

      {/* Shopkeeper Waiting on Dawn Sidewalk with 2nd Warm Parcel */}
      <div style={{ position: "absolute", left: 695, top: 1070 }}>
        <DedaunCharacter role="ibu_warung" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      {/* Forward-Facing Sanitation Cart ("KEBERSIHAN KOTA") + Morning Coffee Handoff */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform={`translate(${cartX + 55}, 1375)`}>
          <ellipse cx="95" cy="152" rx="90" ry="12" fill="rgba(15, 23, 42, 0.42)" />
          {/* Left Handle pushed by worker + Green Cart Bin Facing Right */}
          <path d="M 0 55 L 25 55 L 25 128 L 165 128 L 178 44 L 25 44" fill="none" stroke="#0f172a" strokeWidth="6" />
          <polygon points="25,44 178,44 165,128 25,128" fill="#16a34a" stroke="#0f172a" strokeWidth="4" />
          {/* Broom Resting Proudly on Cart Side */}
          <line x1="15" y1="32" x2="185" y2="32" stroke="#b45309" strokeWidth="5" />
          <polygon points="182,18 205,12 205,52 182,46" fill="#fde047" stroke="#78350f" strokeWidth="2.5" />
          <text x="100" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#ffffff">
            KEBERSIHAN
          </text>
          {/* Spinning Forward Cart Wheels */}
          <g transform={`translate(52, 134) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="26" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-20" y1="0" x2="20" y2="0" stroke="#94a3b8" strokeWidth="2.5" />
          </g>
          <g transform={`translate(145, 134) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="26" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-20" y1="0" x2="20" y2="0" stroke="#94a3b8" strokeWidth="2.5" />
          </g>
        </g>

        {workerStop && (
          <g transform="translate(595, 1280)">
            <rect x="-32" y="-12" width="54" height="24" rx="5" fill="#15803d" stroke="#0f172a" strokeWidth="3" />
            <rect x="34" y="-22" width="24" height="30" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" />
          </g>
        )}

        <DedaunTopInfoCard
          title="MENYAPA PETUGAS KEBERSIHAN PAGI"
          line1="Dini hari menjelang fajar saat trotoar masih sepi disapu bersih"
          line2="Bingkisan sarapan membuat kerja berat terasa sangat dihargai"
          line3="Pukul 04.30 WIB • Langit Subuh Mulai Menyingsing"
          bgColor="rgba(30, 27, 75, 0.94)"
          strokeColor="#fb923c"
          titleColor="#fef08a"
          line1Color="#f8fafc"
          line2Color="#fed7aa"
          line3Color="#fdba74"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: FAJAR HANGAT — EMPATI SEDERHANA MENJAGA KENYAMANAN KOTA
// ----------------------------------------------------------------------------
const Scene6SunriseUnityReflected: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const busX = interpolate(frame, [25, 290], [-360, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [25, 290], [0, 920], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sparkleFloat = interpolate(frame % 120, [0, 120], [0, -75]);
  const sparkleOpacity = interpolate(frame % 120, [0, 25, 95, 120], [0, 1, 1, 0]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <NeighborhoodNightBackdrop phase="sunrise" showPosRonda />
      </svg>

      {/* Three Figures Together at Warm Sunrise: Night Guard, Kind Shopkeeper, Sanitation Worker */}
      <div style={{ position: "absolute", left: 165, top: 1070 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.68} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 410, top: 1070 }}>
        <DedaunCharacter role="ibu_warung" scale={0.69} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 655, top: 1070 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      {/* Morning City Bus Gliding Smoothly Forward + Rising Gratitude Spark */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForwardBus
          x={busX}
          y={1495}
          wheelRot={wheelRot}
          bodyFill="#0284c7"
          bannerText="PAGI YANG AMAN & BERSIH"
        />

        <g transform={`translate(540, ${1035 + sparkleFloat})`} opacity={sparkleOpacity}>
          <path
            d="M 0 12 C -14 -4 -30 8 -18 24 L 0 42 L 18 24 C 30 8 14 -4 0 12 Z"
            fill="#ef4444"
            stroke="#fffbeb"
            strokeWidth="2.5"
          />
        </g>

        <DedaunTopInfoCard
          title="EMPATI YANG MENGHANGATKAN KOTA"
          line1="Kebaikan besar lahir dari tangan yang ringan menyisihkan rezeki"
          line2="Menghargai mereka yang berjaga saat seluruh kota terlelap"
          line3="Kehangatan Lokal & Empati • Negeri Dongeng"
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
export const JatahPenjagaMalamExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <VehicleSfxCue from={355} kind="motorcycle" durationInFrames={95} volume={0.38} />
      <SceneSfxCue from={1090} sfx="stamp" durationInFrames={55} volume={0.48} />
      <SceneSfxCue from={1405} sfx="construction" durationInFrames={95} volume={0.28} />
      <VehicleSfxCue from={1780} kind="car_pass" durationInFrames={95} volume={0.4} />
    </>
  );

  return (
    <DedaunSceneShell
      narrationFile="audio/jatah_penjaga_narasi.mp3"
      subtitleWords={subtitleData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="KEHANGATAN LOKAL & EMPATI"
      badgeTitle="JATAH PENJAGA MALAM"
      bgmVolume={0.14}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1QuietMidnightStreet />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2NightWatchPost />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3KitchenPackingShares />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4DeliverToGuard />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5DawnSanitationWorker />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6SunriseUnityReflected />
      </Sequence>
    </DedaunSceneShell>
  );
};
