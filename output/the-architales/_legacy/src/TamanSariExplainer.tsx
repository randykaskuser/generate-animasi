import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Stickman } from "./components/timeforge/Stickman";
import {
  SceneSfxCue,
  SeismicFaultWave,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
  computeSeismicSimulation,
} from "./components/timeforge/TimeForgeTemplates";
import type { KineticWord } from "./components/timeforge/KineticSubtitle";
import subtitleData from "../content/taman-sari/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 420; // 0..420
const SCENE_2_START = 420;
const SCENE_2_DUR = 328; // 420..748
const SCENE_3_START = 748;
const SCENE_3_DUR = 322; // 748..1070
const SCENE_4_START = 1070;
const SCENE_4_DUR = 298; // 1070..1368
const SCENE_5_START = 1368;
const SCENE_5_DUR = 342; // 1368..1710
const SCENE_6_START = 1710;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1710..2060

// ----------------------------------------------------------------------------
// SHARED ROYAL YOGYAKARTA NIGHT/DUSK SKY & COMPACT FLOOR (Y >= 1710)
// ----------------------------------------------------------------------------
const RoyalSkyAndFloor: React.FC<{ warmGlow?: boolean }> = ({
  warmGlow = false,
}) => (
  <g>
    <defs>
      <linearGradient id="tsSkyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#090d16" />
        <stop offset="55%" stopColor={warmGlow ? "#1e1b2e" : "#0f172a"} />
        <stop offset="100%" stopColor={warmGlow ? "#3b2314" : "#1e293b"} />
      </linearGradient>
    </defs>

    <rect x="0" y="0" width="1080" height="1710" fill="url(#tsSkyGrad)" />
    {/* Subtle Architectural Blueprint Grid */}
    {Array.from({ length: 10 }).map((_, idx) => (
      <line
        key={`ts-vg-${idx}`}
        x1={idx * 108}
        y1="0"
        x2={idx * 108}
        y2="1710"
        stroke="rgba(250, 204, 21, 0.05)"
        strokeWidth="1.5"
      />
    ))}
    {Array.from({ length: 14 }).map((_, idx) => (
      <line
        key={`ts-hg-${idx}`}
        x1="0"
        y1={idx * 120}
        x2="1080"
        y2={idx * 120}
        stroke="rgba(250, 204, 21, 0.05)"
        strokeWidth="1.5"
      />
    ))}

    {/* Distant Merapi Mountain & Yogyakarta Silhouette */}
    <polygon
      points="0,1260 190,1170 430,1040 540,995 650,1040 880,1165 1080,1255 1080,1710 0,1710"
      fill="#111827"
      opacity="0.72"
    />

    {/* Compact Javanese Stone Floor Terrace (Y = 1710..1920, 210px height) */}
    <rect x="0" y="1710" width="1080" height="210" fill="#1e293b" stroke="#475569" strokeWidth="4" />
    <rect x="0" y="1710" width="1080" height="14" fill="#cbd5e1" opacity="0.35" />
    {Array.from({ length: 9 }).map((_, idx) => (
      <line key={`ts-fl-${idx}`} x1={idx * 120} y1="1724" x2={idx * 120} y2="1920" stroke="#334155" strokeWidth="3" />
    ))}
  </g>
);

// Proportional Stickman Helper (scale <= 0.16, feet strictly grounded at Y = 1715)
const RoyalFigure: React.FC<{
  x: number;
  footY?: number;
  scale?: number;
  accessory?: "turban" | "colonial_hat" | "hard_hat" | "headband" | "none";
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  flipX?: boolean;
}> = ({
  x,
  footY = 1715,
  scale = 0.15,
  accessory = "turban",
  pose = "proud",
  face = "confident",
  flipX = false,
}) => {
  const h = 1600 * scale;
  const w = 1000 * scale;
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: footY - h,
        pointerEvents: "none",
      }}
    >
      <Stickman
        scale={scale}
        accessory={accessory}
        pose={pose}
        face={face}
        prop="none"
        flipX={flipX}
      />
    </div>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: 1758–1765 — ISTANA AIR & BENTENG PERTAHANAN SULTAN HB I & DEMANG TEGIS
// ----------------------------------------------------------------------------
const Scene1WaterCastleAndFortress: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delay TopInfoCard until frame 58 so CoverBadge center area stays completely clean
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const lanternPulse = 0.75 + Math.sin(frame * 0.12) * 0.2;
  const waterWave = (frame * 1.1) % 80;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RoyalSkyAndFloor warmGlow />

        {/* Surrounding Defensive Moat Water (Danau Pelindung) */}
        <rect x="0" y="1460" width="1080" height="250" fill="#0369a1" opacity="0.68" />
        <line
          x1="40"
          y1="1545"
          x2="1040"
          y2="1545"
          stroke="#7dd3fc"
          strokeWidth="3"
          strokeDasharray="24 30"
          strokeDashoffset={-waterWave}
          opacity="0.55"
        />

        {/* Pulo Kenanga Multi-Arched White Lime-Stucco Water Castle & Secret Bastion Walls */}
        {/* Lower Defensive Bastion Fortress Wall with Loopholes (Lubang Pengintai) */}
        <rect x="115" y="1285" width="850" height="190" fill="#f8fafc" stroke="#334155" strokeWidth="4" />
        {[175, 295, 755, 875].map((lx, idx) => (
          <rect key={idx} x={lx} y="1335" width="22" height="58" rx="6" fill="#0f172a" />
        ))}
        {/* Ornate Terraced White Gatehouse & Central Viewing Hall (keeps peak below CoverBadge!) */}
        <rect x="275" y="1015" width="530" height="275" fill="#fffbeb" stroke="#475569" strokeWidth="4" />
        <polygon points="245,1015 540,900 835,1015" fill="#9a3412" stroke="#451a03" strokeWidth="4" />
        <polygon points="375,935 540,835 705,935" fill="#b91c1c" stroke="#451a03" strokeWidth="4" />
        {/* Portuguese-Javanese Curved Archways */}
        {[345, 540, 735].map((ax, idx) => (
          <g key={idx}>
            <path
              d={`M ${ax - 44} 1290 L ${ax - 44} 1135 Q ${ax} 1075 ${ax + 44} 1135 L ${ax + 44} 1290 Z`}
              fill="#0f172a"
              stroke="#ca8a04"
              strokeWidth="4"
            />
            <circle cx={ax} cy="1165" r="24" fill="rgba(251, 191, 36, 0.32)" opacity={lanternPulse} />
            <circle cx={ax} cy="1165" r="9" fill="#fde047" />
          </g>
        ))}

        {/* Javanese Stucco Flame Finials (Mustoko) on Roof Peaks */}
        <polygon points="532,835 540,795 548,835" fill="#facc15" stroke="#92400e" strokeWidth="2" />

        {/* Left & Right Corner Guard Watchtowers (Benteng Rahasia) */}
        {[95, 905].map((bx, idx) => (
          <g key={idx}>
            <rect x={bx} y="1145" width="80" height="330" fill="#e2e8f0" stroke="#334155" strokeWidth="3.5" />
            <polygon points={`${bx - 12},1145 ${bx + 40},1085 ${bx + 92},1145`} fill="#7c2d12" stroke="#451a03" strokeWidth="3" />
          </g>
        ))}
      </svg>

      {/* Sultan / Javanese Master & Portuguese Architect Demang Tegis on Terrace */}
      <RoyalFigure x={225} scale={0.15} accessory="turban" pose="point_forward" face="confident" />
      <RoyalFigure x={845} scale={0.15} accessory="colonial_hat" pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card (Delayed until frame 58) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g opacity={interpolate(frame, [56, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <TimeForgeTopInfoCard
            category="WARISAN KERATON YOGYAKARTA"
            title="TAMAN SARI (1758–1765)"
            chips={[
              { label: "PEMRAKARSA", value: "Sultan HB I" },
              { label: "ARSITEK", value: "Demang Tegis (Portugis)", color: "#facc15" },
              { label: "FUNGSI GANDA", value: "Taman & Benteng Rahasia", color: "#38bdf8" },
            ]}
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: KOMPLEKS UMBUL PASIRAMAN & GAPURA JAWA-PORTUGIS
// ----------------------------------------------------------------------------
const Scene2UmbulPasiramanPools: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const ripple = (frame * 1.4) % 45;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RoyalSkyAndFloor />

        {/* Two-Story Menara Pandang (Royal Viewing Tower) behind White Courtyard Wall */}
        <rect x="375" y="755" width="330" height="535" fill="#f8fafc" stroke="#475569" strokeWidth="4" />
        <polygon points="345,755 540,635 735,755" fill="#9a3412" stroke="#451a03" strokeWidth="4" />
        <polygon points="435,665 540,585 645,665" fill="#b91c1c" stroke="#451a03" strokeWidth="3.5" />
        {/* Upper Arched Viewing Windows */}
        {[440, 540, 640].map((wx, idx) => (
          <path
            key={idx}
            d={`M ${wx - 22} 910 L ${wx - 22} 835 Q ${wx} 800 ${wx + 22} 835 L ${wx + 22} 910 Z`}
            fill="#0f172a"
            stroke="#ca8a04"
            strokeWidth="3"
          />
        ))}
        {/* Ornate Portuguese-Javanese Wing Portals (Gapura Agung) */}
        <rect x="65" y="965" width="310" height="325" fill="#f1f5f9" stroke="#475569" strokeWidth="4" />
        <path d="M 145 1290 L 145 1095 Q 220 1015 295 1095 L 295 1290 Z" fill="#0f172a" stroke="#eab308" strokeWidth="4" />
        {/* Kala / Lotus Crown Ornament above Gate */}
        <polygon points="180,965 220,905 260,965" fill="#fef08a" stroke="#92400e" strokeWidth="3" />

        <rect x="705" y="965" width="310" height="325" fill="#f1f5f9" stroke="#475569" strokeWidth="4" />
        <path d="M 785 1290 L 785 1095 Q 860 1015 935 1095 L 935 1290 Z" fill="#0f172a" stroke="#eab308" strokeWidth="4" />
        <polygon points="820,965 860,905 900,965" fill="#fef08a" stroke="#92400e" strokeWidth="3" />

        {/* Tiered Clear Turquoise Umbul Pasiraman Pool (Kolam Berundak Putih) */}
        <rect x="95" y="1290" width="890" height="420" fill="#cbd5e1" stroke="#334155" strokeWidth="4" />
        <rect x="145" y="1325" width="790" height="340" rx="8" fill="#0891b2" stroke="#ffffff" strokeWidth="6" />
        {/* Center Divider Walkway between Upper & Lower Bathing Pools */}
        <rect x="145" y="1480" width="790" height="32" fill="#f8fafc" stroke="#475569" strokeWidth="3" />

        {/* Sculpted Lotus Water Fountains & Animated Concentric Pool Ripples */}
        {[310, 770].map((fx, idx) => (
          <g key={idx}>
            <rect x={fx - 12} y="1340" width="24" height="58" fill="#fef08a" stroke="#78350f" strokeWidth="2.5" />
            <path d={`M ${fx} 1350 Q ${fx - 28} 1375 ${fx - 35} 1420`} fill="none" stroke="#bae6fd" strokeWidth="3.5" />
            <path d={`M ${fx} 1350 Q ${fx + 28} 1375 ${fx + 35} 1420`} fill="none" stroke="#bae6fd" strokeWidth="3.5" />
            <ellipse
              cx={fx}
              cy="1425"
              rx={20 + ripple}
              ry={(20 + ripple) * 0.35}
              fill="none"
              stroke="#e0f2fe"
              strokeWidth="2.5"
              opacity={1 - ripple / 45}
            />
          </g>
        ))}

        {/* Small Flower Pots Along Pool Edge */}
        {[120, 540, 960].map((px, idx) => (
          <g key={idx} transform={`translate(${px}, 1295)`}>
            <rect x="-14" y="0" width="28" height="24" rx="4" fill="#c2410c" stroke="#7c2d12" strokeWidth="2" />
            <circle cx="0" cy="-10" r="14" fill="#16a34a" />
          </g>
        ))}
      </svg>

      {/* Proportional Court Architects / Visitors beside Pool */}
      <RoyalFigure x={125} scale={0.15} accessory="colonial_hat" pose="point_forward" face="confident" />
      <RoyalFigure x={945} scale={0.15} accessory="turban" pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="AKULTURASI ARSITEKTUR"
          title="UMBUL PASIRAMAN & MENARA PANDANG"
          chips={[
            { label: "GAYA DESAIN", value: "Jawa & Portugis" },
            { label: "MATERIAL", value: "Bata Lepa Kapur Putih", color: "#facc15" },
            { label: "STRUKTUR", value: "Kolam Berundak 2 Lantai", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: REKAYASA GRAVITASI SUNGAI WINONGO & DANAU BUATAN SEGARAN
// ----------------------------------------------------------------------------
const Scene3WinongoGravitySegaran: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const flowDash = -(frame * 4.5);
  const boatX = interpolate(Math.sin(frame * 0.025), [-1, 1], [380, 620]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RoyalSkyAndFloor />

        {/* Elevated Left Highland (Hulu Sungai Winongo — Natural Gravity Head) */}
        <polygon points="0,845 360,845 430,1360 0,1360" fill="#1e3a2f" stroke="#2f5241" strokeWidth="4" />
        {/* Sungai Winongo Flowing on Elevated Left Bank */}
        <path d="M 0 845 L 330 845 L 285 925 L 0 925 Z" fill="#0ea5e9" stroke="#bae6fd" strokeWidth="3" />
        <rect x="28" y="782" width="245" height="44" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="150" y="810" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8">
          SUNGAI WINONGO (+H)
        </text>

        {/* Subterranean Masonry Conduit Dropping via Natural Gravity */}
        <path
          d="M 275 885 L 430 1385 L 620 1385"
          fill="none"
          stroke="#475569"
          strokeWidth="44"
          strokeLinejoin="round"
        />
        <path
          d="M 275 885 L 430 1385 L 620 1385"
          fill="none"
          stroke="#0ea5e9"
          strokeWidth="26"
          strokeLinejoin="round"
        />
        {/* Animated Gravity Water Flow Arrows inside Conduit */}
        <path
          d="M 275 885 L 430 1385 L 620 1385"
          fill="none"
          stroke="#e0f2fe"
          strokeWidth="6"
          strokeDasharray="20 26"
          strokeDashoffset={flowDash}
          strokeLinejoin="round"
        />
        <rect x="60" y="1095" width="250" height="44" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="2.5" />
        <text x="185" y="1123" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
          SALURAN GRAVITASI ALAMI ↓
        </text>

        {/* Wide Artificial Segaran Lake & Pulau Kenanga at Center-Right */}
        <rect x="330" y="1290" width="750" height="420" fill="#0284c7" stroke="#0f172a" strokeWidth="4" />
        {/* Outer Defensive Perimeter Wall of Segaran */}
        <rect x="965" y="1135" width="115" height="575" fill="#e2e8f0" stroke="#334155" strokeWidth="4" />

        {/* Pulau Kenanga Rising from Center of Danau Segaran */}
        <g transform="translate(520, 960)">
          <rect x="0" y="210" width="320" height="190" fill="#f8fafc" stroke="#334155" strokeWidth="4" />
          <polygon points="-20,210 160,120 340,210" fill="#9a3412" stroke="#451a03" strokeWidth="4" />
          {[75, 160, 245].map((ax, idx) => (
            <path
              key={idx}
              d={`M ${ax - 24} 385 L ${ax - 24} 285 Q ${ax} 245 ${ax + 24} 285 L ${ax + 24} 385 Z`}
              fill="#0f172a"
              stroke="#ca8a04"
              strokeWidth="3"
            />
          ))}
          <rect x="45" y="45" width="230" height="40" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="160" y="71" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
            PULAU KENANGA &amp; SEGARAN
          </text>
        </g>

        {/* Tiny Wooden Boat Floating on Segaran Moat */}
        <g transform={`translate(${boatX}, 1455)`}>
          <path d="M -38 0 L 38 0 L 26 14 L -26 14 Z" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
        </g>
      </svg>

      {/* Hydraulics Engineers inspecting Segaran Embankment */}
      <RoyalFigure x={180} scale={0.15} accessory="colonial_hat" pose="point_forward" face="confident" />
      <RoyalFigure x={890} scale={0.15} accessory="turban" pose="proud" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="REKAYASA HIDROLIKA"
          title="SISTEM GRAVITASI SUNGAI WINONGO"
          chips={[
            { label: "SUMBER AIR", value: "Sungai Winongo" },
            { label: "MEKANISME", value: "Gravitasi Tanpa Pompa", color: "#38bdf8" },
            { label: "DANAU BUATAN", value: "Segaran & Pulo Kenanga", color: "#facc15" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: LORONG BAWAH TANAH & JALUR EVAKUASI SUMUR GUMULING
// ----------------------------------------------------------------------------
const Scene4SubterraneanEvacuationTunnel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const torchFlicker = 0.72 + Math.sin(frame * 0.25) * 0.22;
  const arrowDash = -(frame * 3.8);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RoyalSkyAndFloor />

        {/* Above-Water Segaran Horizon Layer (Y = 740..935) */}
        <rect x="0" y="790" width="1080" height="145" fill="#0369a1" opacity="0.82" />
        <line x1="0" y1="790" x2="1080" y2="790" stroke="#7dd3fc" strokeWidth="4" />
        <rect x="345" y="735" width="390" height="40" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="540" y="761" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
          PERMUKAAN DANAU SEGARAN DI ATAS
        </text>

        {/* Deep Subterranean Earth & Limestone Vault Cross-Section (Urung-Urung Tunnel) */}
        <rect x="0" y="935" width="1080" height="775" fill="#1c1917" stroke="#44403c" strokeWidth="4" />

        {/* Sloping Entrance Tunnel (Urung-Urung) entering from left */}
        <path
          d="M 45 935 L 330 1235 L 330 1420 L 45 1120 Z"
          fill="#292524"
          stroke="#d6d3d1"
          strokeWidth="6"
        />
        {/* Exit Evacuation Tunnel on right */}
        <path
          d="M 750 1235 L 1035 935 L 1035 1120 L 750 1420 Z"
          fill="#292524"
          stroke="#d6d3d1"
          strokeWidth="6"
        />

        {/* Circular 2-Tier Underground Sumur Gumuling Sanctuary Chamber */}
        <rect x="310" y="1060" width="460" height="590" rx="18" fill="#f5f5f4" stroke="#78716c" strokeWidth="8" />
        <rect x="345" y="1095" width="390" height="525" fill="#1c1917" stroke="#d6d3d1" strokeWidth="4" />
        {/* Upper & Lower Vaulted Arched Galleries */}
        {[405, 540, 675].map((ax, idx) => (
          <g key={idx}>
            <path
              d={`M ${ax - 35} 1350 L ${ax - 35} 1235 Q ${ax} 1185 ${ax + 35} 1235 L ${ax + 35} 1350 Z`}
              fill="#44403c"
              stroke="#fef08a"
              strokeWidth="3"
            />
            <path
              d={`M ${ax - 35} 1615 L ${ax - 35} 1470 Q ${ax} 1415 ${ax + 35} 1470 L ${ax + 35} 1615 Z`}
              fill="#292524"
              stroke="#fef08a"
              strokeWidth="3"
            />
          </g>
        ))}

        {/* Warm Subterranean Oil Torches */}
        {[200, 405, 675, 880].map((tx, idx) => (
          <g key={idx}>
            <circle cx={tx} cy="1290" r="36" fill="rgba(251, 146, 60, 0.35)" opacity={torchFlicker} />
            <circle cx={tx} cy="1290" r="10" fill="#fde047" />
          </g>
        ))}

        {/* Animated Secret Evacuation Path Flow Arrows through Tunnel */}
        <path
          d="M 85 1030 L 325 1330 L 755 1330 L 995 1030"
          fill="none"
          stroke="#facc15"
          strokeWidth="5"
          strokeDasharray="18 20"
          strokeDashoffset={arrowDash}
        />
        <rect x="365" y="1005" width="350" height="42" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.5" />
        <text x="540" y="1032" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
          MASJID &amp; JALUR EVAKUASI BAWAH AIR
        </text>
      </svg>

      {/* Guards & Royal Family Figures along Subterranean Terrace Floor */}
      <RoyalFigure x={235} scale={0.14} accessory="turban" pose="point_forward" face="determined" />
      <RoyalFigure x={845} scale={0.14} accessory="headband" pose="lunge_action" face="determined" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="ARSITEKTUR BAWAH TANAH"
          title="LORONG RAHASIA SUMUR GUMULING"
          chips={[
            { label: "POSISI", value: "Di Bawah Danau Segaran" },
            { label: "BENTUK", value: "Masjid Melingkar 2 Lantai", color: "#facc15" },
            { label: "PERTAHANAN", value: "Jalur Evakuasi 4 Arah", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: LIMA TANGGA PERTEMUAN & AKUSTIK ALAMI BERGEMA 360 DERAJAT
// ----------------------------------------------------------------------------
const Scene5FiveStairsAcoustics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const wave1 = (frame * 4.2) % 340;
  const wave2 = ((frame + 40) * 4.2) % 340;
  const wave3 = ((frame + 80) * 4.2) % 340;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RoyalSkyAndFloor warmGlow />

        {/* Sumur Gumuling Interior Open-Air Sky Oculus Courtroom */}
        <rect x="85" y="725" width="910" height="985" fill="#e7e5e4" stroke="#57534e" strokeWidth="6" />
        <rect x="135" y="775" width="810" height="935" fill="#292524" stroke="#a8a29e" strokeWidth="4" />

        {/* Central Open-Sky Light Shaft beaming down to Center Platform */}
        <polygon points="370,725 710,725 655,1460 425,1460" fill="rgba(254, 240, 138, 0.14)" />

        {/* Curved Concentric Gallery Arches along Left & Right Interior Walls */}
        {[895, 1145, 1395].map((gy, rIdx) => (
          <g key={rIdx}>
            <path d={`M 165 ${gy + 165} L 165 ${gy + 40} Q 210 ${gy} 255 ${gy + 40} L 255 ${gy + 165} Z`} fill="#1c1917" stroke="#d6d3d1" strokeWidth="3.5" />
            <path d={`M 825 ${gy + 165} L 825 ${gy + 40} Q 870 ${gy} 915 ${gy + 40} L 915 ${gy + 165} Z`} fill="#1c1917" stroke="#d6d3d1" strokeWidth="3.5" />
          </g>
        ))}

        {/* ICONIC 5 FLOATING STAIRCASES CONVERGING AT CENTRAL PLATFORM */}
        {/* 1 & 2: Left Upper & Lower Converging Stairs */}
        <polygon points="155,1215 385,1345 385,1378 155,1248" fill="#fef3c7" stroke="#78350f" strokeWidth="3.5" />
        <polygon points="245,1555 415,1385 438,1405 268,1575" fill="#fef3c7" stroke="#78350f" strokeWidth="3.5" />
        {/* 3 & 4: Right Upper & Lower Converging Stairs */}
        <polygon points="925,1215 695,1345 695,1378 925,1248" fill="#fef3c7" stroke="#78350f" strokeWidth="3.5" />
        <polygon points="835,1555 665,1385 642,1405 812,1575" fill="#fef3c7" stroke="#78350f" strokeWidth="3.5" />
        {/* 5: Center Rear Arch Bridge Staircase */}
        <polygon points="485,1095 595,1095 578,1335 502,1335" fill="#fde68a" stroke="#78350f" strokeWidth="3.5" />

        {/* Central Raised Lotus Platform (Pertemuan Lima Tangga) */}
        <rect x="385" y="1335" width="310" height="45" rx="12" fill="#f8fafc" stroke="#ca8a04" strokeWidth="4.5" />
        <rect x="495" y="1380" width="90" height="330" fill="#d6d3d1" stroke="#44403c" strokeWidth="4" />

        {/* Radial 360-Degree Natural Acoustic Resonance Sound Waves */}
        {[wave1, wave2, wave3].map((rad, idx) => (
          <circle
            key={`ac-${idx}`}
            cx="540"
            cy="1285"
            r={30 + rad}
            fill="none"
            stroke="#facc15"
            strokeWidth="3.5"
            opacity={Math.max(0, 1 - rad / 340)}
          />
        ))}
        <rect x="330" y="795" width="420" height="44" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
        <text x="540" y="823" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
          AKUSTIK ALAMI 360° • TANPA PENGERAS SUARA
        </text>
      </svg>

      {/* Proportional Worshippers / Visitors marveling at Acoustic Center */}
      <RoyalFigure x={225} scale={0.14} accessory="turban" pose="proud" face="confident" />
      <RoyalFigure x={855} scale={0.14} accessory="turban" pose="point_forward" face="confident" flipX />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="KEJENIUSAN AKUSTIK"
          title="LIMA TANGGA SUMUR GUMULING"
          chips={[
            { label: "IKON ARSITEKTUR", value: "5 Tangga Pertemuan" },
            { label: "SIFAT RUANG", value: "Resonansi Gema Merata", color: "#facc15" },
            { label: "ATAP TENGAH", value: "Oculus Cahaya Terbuka", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: SIMULASI GEMPA BUMI & PEMUGARAN BATA KAPUR PUTIH
// ----------------------------------------------------------------------------
const Scene6SeismicAndConservation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Phase 1 (0..165): Real Seismic Shockwave + Side Pinnacle Leaning Outward + Dust!
  // Phase 2 (165..350): Pristine Conservation Scaffolding & Lime-Plaster Restoration!
  const sim = computeSeismicSimulation(frame, 15, 130, 0, 52);
  const restoreBlend = interpolate(frame, [155, 215], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const activeTilt = sim.effectiveTiltDeg * (1 - restoreBlend);
  const quakeActive = sim.active && restoreBlend < 0.4;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <RoyalSkyAndFloor warmGlow={restoreBlend > 0.5} />

        {/* Earthquake Shake Wrapper on Historic Brick Stucco Gateway */}
        <g transform={`translate(${sim.quakeX * (1 - restoreBlend)}, ${sim.quakeY * (1 - restoreBlend)})`}>
          {/* Main Restored White Lime-Plaster Stucco Gatehouse */}
          <rect
            x="210"
            y="965"
            width="660"
            height="745"
            fill={restoreBlend > 0.5 ? "#f8fafc" : "#d6d3d1"}
            stroke="#475569"
            strokeWidth="5"
          />
          <polygon points="180,965 540,795 900,965" fill="#9a3412" stroke="#451a03" strokeWidth="4.5" />
          <path d="M 415 1710 L 415 1285 Q 540 1125 665 1285 L 665 1710 Z" fill="#0f172a" stroke="#eab308" strokeWidth="5" />

          {/* Structural Crack Lines appearing during Earthquake & Healing during Restoration */}
          {restoreBlend < 0.9 && (
            <g opacity={(1 - restoreBlend) * interpolate(frame, [15, 45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
              <path d="M 295 1045 L 335 1135 L 305 1215 L 350 1315" fill="none" stroke="#ef4444" strokeWidth="5" />
              <path d="M 785 1075 L 745 1180 L 790 1275" fill="none" stroke="#ef4444" strokeWidth="5" />
            </g>
          )}

          {/* Left Flanking Stucco Finial Tower Tilting Outward Under Quake, Restored Back Upright! */}
          <g transform={`rotate(${-activeTilt}, 205, 1285)`}>
            <rect x="135" y="1025" width="75" height="260" fill="#e2e8f0" stroke="#334155" strokeWidth="4" />
            <polygon points="125,1025 172,945 220,1025" fill="#9a3412" stroke="#451a03" strokeWidth="3.5" />
          </g>

          {/* Right Flanking Stucco Finial Tower Tilting Outward Under Quake, Restored Back Upright! */}
          <g transform={`rotate(${activeTilt}, 875, 1285)`}>
            <rect x="870" y="1025" width="75" height="260" fill="#e2e8f0" stroke="#334155" strokeWidth="4" />
            <polygon points="860,1025 908,945 955,1025" fill="#9a3412" stroke="#451a03" strokeWidth="3.5" />
          </g>

          {/* Heritage Conservation Bamboo/Steel Scaffolding & Lime-Mortar Restoration Badge (Phase 2) */}
          {restoreBlend > 0.1 && (
            <g opacity={restoreBlend}>
              {[255, 360, 720, 825].map((sx, idx) => (
                <line key={idx} x1={sx} y1="1010" x2={sx} y2="1710" stroke="#f59e0b" strokeWidth="5" />
              ))}
              {[1180, 1380, 1560].map((sy, idx) => (
                <g key={idx}>
                  <line x1="230" y1={sy} x2="385" y2={sy} stroke="#fbbf24" strokeWidth="4.5" />
                  <line x1="695" y1={sy} x2="850" y2={sy} stroke="#fbbf24" strokeWidth="4.5" />
                </g>
              ))}
              <rect x="335" y="725" width="410" height="44" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3" />
              <text x="540" y="753" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
                PEMUGARAN LEPA KAPUR TRADISIONAL
              </text>
            </g>
          )}
        </g>

        {/* Seismic Fault Wave & Impact Dust Puffs at Floor Datum Y = 1705 */}
        <SeismicFaultWave
          y={1705}
          frame={frame}
          active={quakeActive}
          dustExpand={sim.dustExpand}
          dustPositionsX={[155, 925]}
        />
      </svg>

      {/* Heritage Conservation Engineers Inspecting & Restoring Taman Sari */}
      <RoyalFigure
        x={145}
        scale={0.15}
        accessory="hard_hat"
        pose={quakeActive ? "shocked" : "point_forward"}
        face={quakeActive ? "shocked" : "confident"}
      />
      <RoyalFigure
        x={935}
        scale={0.15}
        accessory="hard_hat"
        pose={quakeActive ? "shocked" : "proud"}
        face={quakeActive ? "shocked" : "determined"}
        flipX
      />

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="PELESTARIAN CAGAR BUDAYA"
          title="PEMUGARAN PASCAGEMPA YOGYAKARTA"
          chips={[
            { label: "ANCAMAN ALAM", value: "Gempa Bumi Tektonik", color: "#ef4444" },
            { label: "BAHAN ASLI", value: "Bata & Kapur Gamping", color: "#facc15" },
            { label: "HASIL", value: "Kokoh Terjaga Abadi", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN COMPOSITION
// ----------------------------------------------------------------------------
export const TamanSariExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={15} sfx="stamp" durationInFrames={60} volume={0.48} />
      <SceneSfxCue from={775} sfx="rain" durationInFrames={110} volume={0.22} />
      <SceneSfxCue from={1400} sfx="stamp" durationInFrames={65} volume={0.55} />
      <SceneSfxCue from={1725} sfx="earthquake" durationInFrames={120} volume={0.58} />
      <SceneSfxCue from={1870} sfx="construction" durationInFrames={100} volume={0.44} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/taman_sari_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="WARISAN ARSITEKTUR NUSANTARA"
      badgeTitle="TAMAN SARI YOGYA"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1WaterCastleAndFortress />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2UmbulPasiramanPools />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3WinongoGravitySegaran />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4SubterraneanEvacuationTunnel />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5FiveStairsAcoustics />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6SeismicAndConservation />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
