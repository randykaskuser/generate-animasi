import React from "react";
import {
  AbsoluteFill,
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
} from "./components/dedaun";
import type { WordCue } from "./components/dedaun/DedaunSubtitle";
import subtitleData from "../content/suara-hujan-tenang/subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.totalFrames; // 2671 frames (89.03s)

// Narration pause midpoints locked from subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 552; // 0..552: Sore di Teras Rumah & Aroma Pertama Hujan
const SCENE_2_START = 552;
const SCENE_2_DUR = 607; // 552..1159: Reaksi Sains Petrichor & Geosmin Bakteri Streptomyces
const SCENE_3_START = 1159;
const SCENE_3_DUR = 568; // 1159..1727: Kepekaan Evolusi Nenek Moyang & Sinyal Keselamatan
const SCENE_4_START = 1727;
const SCENE_4_DUR = 514; // 1727..2241: Suara Hujan Sebagai Pink Noise & Gelombang Alfa Otak
const SCENE_5_START = 2241;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 2241..2671: Refleksi Hangat & Pelukan Ketenangan Alam

// ----------------------------------------------------------------------------
// REUSABLE LIVING ELEMENT: ORGANIC FALLING RAIN & PUDDLE RIPPLES
// ----------------------------------------------------------------------------
interface RainOverlayProps {
  intensity?: number;
  slant?: number;
}

const RainOverlay: React.FC<RainOverlayProps> = ({ intensity = 1.0, slant = -14 }) => {
  const frame = useCurrentFrame();

  const drops = Array.from({ length: 48 }, (_, i) => {
    const col = (i * 187 + 37) % 1160;
    const speed = 24 + (i % 6) * 5;
    const offset = (i * 263) % 2100;
    const yPos = ((offset + frame * speed) % 2200) - 150;
    const xPos = col - ((frame * speed * 0.18) % 200) + 100;
    const len = 32 + (i % 5) * 10;
    const op = (0.25 + (i % 4) * 0.12) * intensity;
    return { xPos, yPos, len, op };
  });

  const ripples = [
    { cx: 160, cy: 1620, phase: 0 },
    { cx: 380, cy: 1720, phase: 8 },
    { cx: 620, cy: 1650, phase: 16 },
    { cx: 840, cy: 1760, phase: 4 },
    { cx: 960, cy: 1630, phase: 12 },
    { cx: 280, cy: 1840, phase: 20 },
    { cx: 720, cy: 1850, phase: 14 },
  ];

  return (
    <g pointerEvents="none" id="rainAtmosphere">
      {drops.map((d, idx) => (
        <line
          key={`drop-${idx}`}
          x1={d.xPos}
          y1={d.yPos}
          x2={d.xPos + slant}
          y2={d.yPos + d.len}
          stroke="#bae6fd"
          strokeWidth={idx % 4 === 0 ? "2.6" : "1.8"}
          strokeLinecap="round"
          opacity={d.op}
        />
      ))}

      {ripples.map((r, idx) => {
        const cycle = ((frame + r.phase * 3) % 30) / 30;
        const rx = 10 + cycle * 42;
        const ry = 4 + cycle * 12;
        const op = (1 - cycle) * 0.55 * intensity;
        return (
          <ellipse
            key={`rip-${idx}`}
            cx={r.cx}
            cy={r.cy}
            rx={rx}
            ry={ry}
            fill="none"
            stroke="#93c5fd"
            strokeWidth="2.2"
            opacity={op}
          />
        );
      })}
    </g>
  );
};

// ----------------------------------------------------------------------------
// REUSABLE LIVING ELEMENT: WARM STEAM & AROMA RIPPLES
// ----------------------------------------------------------------------------
const RisingAromaVapor: React.FC<{
  x: number;
  y: number;
  color?: string;
  count?: number;
  speed?: number;
}> = ({ x, y, color = "#fef08a", count = 5, speed = 1.2 }) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x}, ${y})`} pointerEvents="none">
      {Array.from({ length: count }).map((_, i) => {
        const t = ((frame * speed * 0.02 + i / count) % 1);
        const vy = -t * 110;
        const vx = Math.sin((frame * 0.08) + i * 1.5) * (14 + i * 4);
        const op = Math.sin(t * Math.PI) * 0.65;
        const scale = 0.5 + t * 1.4;
        return (
          <g key={`steam-${i}`} transform={`translate(${vx}, ${vy}) scale(${scale})`} opacity={op}>
            <circle cx="0" cy="0" r="10" fill={color} filter="blur(3px)" />
            <path
              d="M -6 6 Q 0 -6 6 6 Q 0 16 -6 6 Z"
              fill={color}
              opacity="0.4"
            />
          </g>
        );
      })}
    </g>
  );
};

// ----------------------------------------------------------------------------
// ENVIRONMENT 1: COZY INDONESIAN HOME PORCH & RAIN-WASHED TROPICAL GARDEN
// ----------------------------------------------------------------------------
interface IndonesianHomePorchProps {
  rainIntensity?: number;
  interiorWarmth?: number;
  showTeacupSteam?: boolean;
}

const IndonesianHomePorch: React.FC<IndonesianHomePorchProps> = ({
  rainIntensity = 1,
  interiorWarmth = 0.85,
  showTeacupSteam = true,
}) => {
  const frame = useCurrentFrame();
  const leafSway = Math.sin(frame * 0.09) * 4;
  const gutterDrip = (frame * 18) % 280;

  return (
    <g id="indonesianHomePorch">
      <defs>
        {/* Soft Overcast Rainy Sky */}
        <linearGradient id="overcastRainSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="40%" stopColor="#334155" />
          <stop offset="75%" stopColor="#475569" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>

        {/* Terracotta Roof Gradient */}
        <linearGradient id="terracottaRoof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9a3412" />
          <stop offset="100%" stopColor="#431407" />
        </linearGradient>

        {/* Warm Interior Window Glow */}
        <linearGradient id="warmInteriorGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>

        {/* Rich Moist Earth Soil Gradient */}
        <linearGradient id="moistEarthSoil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#542308" />
          <stop offset="40%" stopColor="#3d1805" />
          <stop offset="100%" stopColor="#240e02" />
        </linearGradient>

        {/* Warm Terracotta Porch Tiles */}
        <linearGradient id="porchTileGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c2410c" />
          <stop offset="100%" stopColor="#7c2d12" />
        </linearGradient>
      </defs>

      {/* 1. Backdrop: Cloudy Afternoon Rainy Sky (Y = 0..1440) */}
      <rect x="0" y="0" width={VIDEO_WIDTH} height="1460" fill="url(#overcastRainSky)" />

      {/* Distant Village Roofs & Rain Mist */}
      <path
        d="M 0 1140 L 140 1060 L 320 1130 L 460 1040 L 680 1150 L 840 1050 L 1080 1140 L 1080 1440 L 0 1440 Z"
        fill="#334155"
        opacity="0.45"
      />
      <rect x="0" y="1180" width={VIDEO_WIDTH} height="280" fill="#64748b" opacity="0.3" filter="blur(8px)" />

      {/* 2. House Structure: Main Facade & Windows (Y = 460..1420) */}
      {/* Cream Plaster Wall of House (Bilik / Dinding Rumah Tropis) */}
      <rect x="420" y="440" width="660" height="980" fill="#fef3c7" stroke="#334155" strokeWidth="4" />
      {/* Subtle Wall Wood Batten Accents */}
      {[560, 720, 880, 1020].map((bx, i) => (
        <line key={`wb-${i}`} x1={bx} y1="440" x2={bx} y2="1420" stroke="#fde68a" strokeWidth="3" opacity="0.6" />
      ))}

      {/* Warm Glow Window with Wooden Shutters (Jendela Rumah Sore Hari) */}
      <g id="warmPorchWindow" transform="translate(680, 680)">
        {/* Outer Wooden Trim Frame */}
        <rect x="-10" y="-10" width="320" height="380" rx="6" fill="#78350f" stroke="#451a03" strokeWidth="5" />
        {/* Warm Lit Interior Glass */}
        <rect x="12" y="12" width="276" height="336" rx="4" fill="url(#warmInteriorGlow)" opacity={interiorWarmth} />
        {/* Soft Ambient Light Spill */}
        <ellipse cx="150" cy="180" rx="190" ry="210" fill="#fef08a" opacity="0.25" filter="blur(16px)" />
        {/* Interior Silhouette (Warm Hanging Pendant Lamp) */}
        <line x1="150" y1="12" x2="150" y2="85" stroke="#451a03" strokeWidth="3" />
        <path d="M 125 85 L 175 85 L 190 120 L 110 120 Z" fill="#d97706" stroke="#78350f" strokeWidth="2.5" />
        <circle cx="150" cy="122" r="14" fill="#ffffff" opacity="0.9" />
        {/* Wooden Window Crossbars */}
        <line x1="150" y1="12" x2="150" y2="348" stroke="#451a03" strokeWidth="6" />
        <line x1="12" y1="180" x2="288" y2="180" stroke="#451a03" strokeWidth="6" />
        {/* Louvered Shutter Flaps on Sides */}
        <rect x="-70" y="8" width="65" height="344" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="4" />
        {[40, 80, 120, 160, 200, 240, 280, 310].map((sy, i) => (
          <line key={`sh-${i}`} x1="-65" y1={sy} x2="-10" y2={sy} stroke="#451a03" strokeWidth="3" />
        ))}
      </g>

      {/* 3. Clay Tile Eaves & Overhang (Atap Genteng Terakota Kampung) */}
      <g id="clayTileRoofOverhang">
        {/* Main Slanted Roof Fascia */}
        <polygon points="0,380 1080,380 1080,510 0,510" fill="url(#terracottaRoof)" stroke="#1e293b" strokeWidth="5" />
        {/* Individual Clay Tile Grooves */}
        {Array.from({ length: 22 }).map((_, i) => (
          <path
            key={`tile-${i}`}
            d={`M ${i * 50 - 10} 380 Q ${i * 50 + 15} 445 ${i * 50 + 40} 510`}
            fill="none"
            stroke="#ea580c"
            strokeWidth="3.5"
            opacity="0.85"
          />
        ))}
        {/* Fascia Trim Board (Listplank Ukir Kayu) */}
        <rect x="0" y="505" width={VIDEO_WIDTH} height="32" rx="4" fill="#78350f" stroke="#291305" strokeWidth="4" />
        {/* Rain Gutter & Drips off Roof Eaves */}
        <rect x="0" y="534" width={VIDEO_WIDTH} height="12" fill="#475569" stroke="#1e293b" strokeWidth="2" />
        {/* Water drops dripping steadily from eaves */}
        {[80, 210, 360, 520, 680, 830, 970].map((gx, i) => {
          const dy = ((gutterDrip + i * 45) % 360) + 546;
          return (
            <g key={`gdrip-${i}`}>
              <line x1={gx} y1="546" x2={gx} y2={dy} stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="3 7" opacity="0.6" />
              <circle cx={gx} cy={dy} r="3" fill="#e0f2fe" opacity="0.8" />
            </g>
          );
        })}
      </g>

      {/* 4. Porch Floor & Pillars (Lantai Teras Keramik Terakota & Tiang Kayu) */}
      {/* Front Wooden Pillar Supporting Eaves */}
      <rect x="420" y="534" width="46" height="886" fill="#92400e" stroke="#451a03" strokeWidth="4" />
      <rect x="410" y="534" width="66" height="24" rx="4" fill="#78350f" stroke="#451a03" strokeWidth="3" />
      <rect x="405" y="1390" width="76" height="30" rx="4" fill="#451a03" stroke="#1e293b" strokeWidth="3" />

      {/* Terracotta Floor Platform (Y = 1420..1920) */}
      <rect x="0" y="1420" width={VIDEO_WIDTH} height="500" fill="url(#porchTileGrad)" stroke="#451a03" strokeWidth="4" />
      {/* Tile Grid Lines with Wet Reflection */}
      {[1480, 1550, 1630, 1720, 1820].map((ty, i) => (
        <line key={`th-${i}`} x1="0" y1={ty} x2={VIDEO_WIDTH} y2={ty} stroke="#7c2d12" strokeWidth="3" />
      ))}
      {[140, 320, 500, 680, 860, 1020].map((tx, i) => (
        <line key={`tv-${i}`} x1={tx} y1="1420" x2={tx} y2="1920" stroke="#7c2d12" strokeWidth="3" />
      ))}
      {/* High-Gloss Wet Sheen on Porch Tiles */}
      <ellipse cx="380" cy="1580" rx="140" ry="24" fill="#fed7aa" opacity="0.35" filter="blur(6px)" />
      <ellipse cx="760" cy="1640" rx="190" ry="28" fill="#fed7aa" opacity="0.3" filter="blur(8px)" />

      {/* 5. Garden Soil Bed & Lush Rain-Drenched Plants (Taman Tanah Basah di Depan Teras) */}
      {/* Left Front Garden Soil Bed (Y = 1470..1920, X = 0..380) */}
      <path
        d="M 0 1460 L 380 1460 Q 360 1700 390 1920 L 0 1920 Z"
        fill="url(#moistEarthSoil)"
        stroke="#451a03"
        strokeWidth="3.5"
      />
      {/* Natural Stepping Stones in Garden */}
      {[
        { cx: 120, cy: 1540, rx: 55, ry: 24 },
        { cx: 230, cy: 1670, rx: 65, ry: 28 },
        { cx: 140, cy: 1810, rx: 70, ry: 32 },
      ].map((st, i) => (
        <g key={`stone-${i}`}>
          <ellipse cx={st.cx + 4} cy={st.cy + 4} rx={st.rx} ry={st.ry} fill="#1e293b" opacity="0.5" />
          <ellipse cx={st.cx} cy={st.cy} rx={st.rx} ry={st.ry} fill="#94a3b8" stroke="#475569" strokeWidth="3" />
          <ellipse cx={st.cx} cy={st.cy - 6} rx={st.rx * 0.75} ry={st.ry * 0.6} fill="#cbd5e1" opacity="0.6" />
        </g>
      ))}

      {/* Lush Rain Plants: Giant Taro (Keladi / Talas) & Ferns */}
      <g id="rainGardenPlants" transform={`translate(0, 0)`}>
        {/* Giant Taro Leaf 1 (Left Swaying with Droplets) */}
        <g transform={`translate(80, 1420) rotate(${leafSway})`}>
          <path
            d="M 0 0 C -60 -90 -120 -60 -110 30 C -100 110 -20 140 0 0 Z"
            fill="#15803d"
            stroke="#14532d"
            strokeWidth="3.5"
          />
          <path d="M 0 0 L -80 30" stroke="#86efac" strokeWidth="2.5" />
          {/* Water droplet sliding on leaf */}
          <circle cx="-50" cy="18" r="4.5" fill="#e0f2fe" opacity="0.85" />
        </g>
        {/* Giant Taro Leaf 2 */}
        <g transform={`translate(280, 1460) rotate(${-leafSway * 1.2})`}>
          <path
            d="M 0 0 C 70 -110 140 -80 130 20 C 120 100 20 130 0 0 Z"
            fill="#16a34a"
            stroke="#14532d"
            strokeWidth="3.5"
          />
          <path d="M 0 0 L 90 20" stroke="#bbf7d0" strokeWidth="2.5" />
          <circle cx="65" cy="14" r="5" fill="#e0f2fe" opacity="0.9" />
        </g>

        {/* Potted Sansevieria (Lidah Mertua) on Porch Edge */}
        <g transform="translate(480, 1340)">
          {/* Terracotta Plant Pot */}
          <polygon points="0,80 70,80 60,140 10,140" fill="#c2410c" stroke="#7c2d12" strokeWidth="3" />
          <rect x="-4" y="68" width="78" height="15" rx="3" fill="#ea580c" stroke="#7c2d12" strokeWidth="2.5" />
          {/* Spiky Leaves */}
          <path d="M 15 70 Q 10 10 20 -40 Q 25 10 22 70" fill="#22c55e" stroke="#15803d" strokeWidth="2" />
          <path d="M 35 70 Q 35 -10 38 -70 Q 42 -10 40 70" fill="#16a34a" stroke="#15803d" strokeWidth="2.5" />
          <path d="M 52 70 Q 60 10 50 -35 Q 45 10 48 70" fill="#22c55e" stroke="#15803d" strokeWidth="2" />
        </g>
      </g>

      {/* 6. Porch Railing / Balustrade (Pagar Kayu Teras Asri) */}
      <g id="porchRailing" transform="translate(420, 1260)">
        <rect x="0" y="0" width="660" height="24" rx="4" fill="#78350f" stroke="#451a03" strokeWidth="3.5" />
        <rect x="0" y="140" width="660" height="20" rx="4" fill="#78350f" stroke="#451a03" strokeWidth="3.5" />
        {[40, 120, 200, 280, 360, 440, 520, 600].map((bx, i) => (
          <rect key={`bal-${i}`} x={bx} y="20" width="16" height="124" rx="3" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
        ))}
      </g>

      {/* 7. Steaming Cup of Hot Tea on Porch Table */}
      {showTeacupSteam && (
        <g id="porchHotTea" transform="translate(620, 1375)">
          {/* Teacup Saucer */}
          <ellipse cx="40" cy="38" rx="42" ry="10" fill="#cbd5e1" stroke="#475569" strokeWidth="2.5" />
          {/* Ceramic Cup */}
          <path d="M 14 16 L 66 16 L 60 36 L 20 36 Z" fill="#f8fafc" stroke="#475569" strokeWidth="2.5" />
          {/* Handle */}
          <path d="M 64 20 Q 78 26 62 32" fill="none" stroke="#475569" strokeWidth="3" />
          {/* Amber Jasmine Tea Liquid */}
          <ellipse cx="40" cy="18" rx="23" ry="5" fill="#d97706" />
          {/* Rising Steam Particles */}
          <RisingAromaVapor x={40} y={10} color="#fef08a" count={4} speed={1.4} />
        </g>
      )}

      {/* Dynamic Rain Overlay */}
      <RainOverlay intensity={rainIntensity} />
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: SORE DI TERAS RUMAH & AROMA PERTAMA HUJAN (0..552)
// ----------------------------------------------------------------------------
const Scene1SoreDiTeras: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });

  // Deep relaxed breathing animation for tuan rumah
  const breathCycle = Math.sin(frame * 0.07);
  const breathScaleY = interpolate(breathCycle, [-1, 1], [0.985, 1.015]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        {/* Full-Canvas Cozy Home Porch in Fresh Afternoon Rain */}
        <IndonesianHomePorch rainIntensity={1.0} interiorWarmth={0.9} showTeacupSteam={true} />

        {/* Rising Petrichor Scent Aerosol Waves from Moist Garden Soil */}
        <g id="gardenPetrichorVapor">
          <RisingAromaVapor x={140} y={1520} color="#86efac" count={6} speed={1.1} />
          <RisingAromaVapor x={260} y={1600} color="#fef08a" count={5} speed={0.9} />
        </g>

        {/* Top Educational Information Card */}
        <DedaunTopInfoCard
          title="SORE DI TERAS & AROMA HUJAN"
          line1="Tetesan Pertama Hujan Membasahi Tanah Kering"
          line2="Pikiran Mendadak Teduh & Napas Terasa Lebih Lega"
          line3="Potret Kehangatan Sore • Daya Magis Rintik Air Alami"
          popScale={cardPop}
        />
      </svg>

      {/* Tuan Rumah Sitting in Porch Chair Enjoying Warm Tea & Fresh Rain Air */}
      {/* Natural Occlusion: Character seated behind the wooden porch desk (top = 1075, scale = 0.72) */}
      <div
        style={{
          position: "absolute",
          left: 620,
          top: 1075,
          transform: `scaleY(${breathScaleY})`,
          transformOrigin: "bottom center",
          zIndex: 20,
        }}
      >
        <DedaunCharacter role="tuan_rumah" scale={0.72} facing="left" action="idle" />
      </div>

      {/* Foreground Porch Table (Natural Occlusion: tableY = 1435) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={460}
          width={380}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#92400e"
        >
          {/* Warm Ceramic Teapot & Cup on Left Side of Table (unobstructed view of character) */}
          <g transform="translate(65, -34)">
            <ellipse cx="30" cy="30" rx="28" ry="8" fill="rgba(0,0,0,0.3)" />
            <path d="M 10 10 Q 30 -5 50 10 L 45 28 L 15 28 Z" fill="#f8fafc" stroke="#475569" strokeWidth="2.5" />
            <path d="M 50 14 Q 68 8 60 22" fill="none" stroke="#475569" strokeWidth="3" />
            <path d="M 12 18 Q -2 16 2 24" fill="none" stroke="#475569" strokeWidth="3" />
            <ellipse cx="80" cy="28" rx="22" ry="7" fill="rgba(0,0,0,0.25)" />
            <path d="M 68 18 L 92 18 L 88 28 L 72 28 Z" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
            <ellipse cx="80" cy="18" rx="11" ry="3.5" fill="#d97706" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: REAKSI SAINS PETRICHOR & GEOSMIN BAKTERI TANAH (552..1159)
// ----------------------------------------------------------------------------
const Scene2PetrichorGeosmin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });

  // Macro zoom raindrop impact animation (repeating cycle)
  const impactCycle = (frame % 75) / 75;
  const dropY = interpolate(impactCycle, [0, 0.45], [440, 1180], { extrapolateRight: "clamp" });
  const dropAlpha = impactCycle < 0.46 ? 1 : 0;
  const bubbleBurst = impactCycle >= 0.45;
  const aerosolProgress = bubbleBurst ? interpolate(impactCycle, [0.45, 1], [0, 1]) : 0;

  // Filamentous Streptomyces bacteria wave
  const bacteriaPulse = Math.sin(frame * 0.12) * 4;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="macroEarthCrossSection" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="35%" stopColor="#291305" />
            <stop offset="100%" stopColor="#0f0702" />
          </linearGradient>
          <radialGradient id="geosminGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Deep Atmospheric Laboratory & Earth Cross-Section Background */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="#09141f" />

        {/* 1. Macro Soil Cross-Section (Y = 1180..1920) */}
        <rect x="0" y="1180" width={VIDEO_WIDTH} height="740" fill="url(#macroEarthCrossSection)" stroke="#78350f" strokeWidth="4" />
        {/* Soil Pores & Microscopic Cavities */}
        {[
          { cx: 220, cy: 1280, rx: 70, ry: 35 },
          { cx: 540, cy: 1230, rx: 110, ry: 48 }, // Center impact cavity
          { cx: 860, cy: 1290, rx: 80, ry: 40 },
          { cx: 380, cy: 1420, rx: 90, ry: 45 },
          { cx: 720, cy: 1440, rx: 95, ry: 50 },
          { cx: 540, cy: 1560, rx: 130, ry: 60 },
        ].map((cav, idx) => (
          <ellipse key={`pore-${idx}`} cx={cav.cx} cy={cav.cy} rx={cav.rx} ry={cav.ry} fill="#1a0a02" stroke="#542308" strokeWidth="2.5" />
        ))}

        {/* Soil Mineral Grains & Clay Platelets */}
        {Array.from({ length: 32 }).map((_, i) => {
          const gx = (i * 137 + 55) % 1040;
          const gy = 1240 + ((i * 191) % 620);
          return (
            <circle key={`grain-${i}`} cx={gx} cy={gy} r={8 + (i % 4) * 4} fill={i % 2 === 0 ? "#78350f" : "#92400e"} opacity="0.6" />
          );
        })}

        {/* 2. Microscopic Streptomyces Bacteria Colony (Underground Hyphae Filaments) */}
        <g id="streptomycesColony" transform="translate(180, 1310)">
          {/* Main Filamentous Hyphae (Bakteri Tanah Streptomyces) */}
          <path
            d={`M 50 140 Q 90 ${80 + bacteriaPulse} 160 110 T 280 60 T 420 ${90 - bacteriaPulse} T 560 50 T 680 120`}
            fill="none"
            stroke="#fbbf24"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d={`M 160 110 Q 200 ${180 + bacteriaPulse} 260 190 T 360 220`}
            fill="none"
            stroke="#fbbf24"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d={`M 420 90 Q 480 ${160 - bacteriaPulse} 540 180 T 620 230`}
            fill="none"
            stroke="#fbbf24"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          {/* Bacterial Spore Clusters (Producing Geosmin Molecules) */}
          {[
            { cx: 160, cy: 110 },
            { cx: 280, cy: 60 },
            { cx: 420, cy: 90 },
            { cx: 560, cy: 50 },
            { cx: 260, cy: 190 },
            { cx: 540, cy: 180 },
          ].map((sp, i) => (
            <g key={`spore-${i}`} transform={`translate(${sp.cx}, ${sp.cy})`}>
              <circle cx="0" cy="0" r="14" fill="#f59e0b" stroke="#78350f" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="8" fill="#fef08a" />
              <circle cx="0" cy="0" r="22" fill="url(#geosminGlow)" />
            </g>
          ))}
          {/* Scientific Label Badge (Positioned safely above kinetic subtitle area) */}
          <rect x="220" y="200" width="310" height="42" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="375" y="227" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
            BAKTERI STREPTOMYCES
          </text>
        </g>

        {/* 3. Raindrop High-Speed Impact & Microbubble Aerosol Jet Eruption */}
        {/* Falling Raindrop (Y: 440 -> 1180) */}
        {dropAlpha > 0 && (
          <g transform={`translate(540, ${dropY})`}>
            <path
              d="M 0 -70 C -40 -10 -45 40 0 50 C 45 40 40 -10 0 -70 Z"
              fill="#38bdf8"
              stroke="#e0f2fe"
              strokeWidth="4"
              opacity="0.9"
            />
            {/* Gloss reflection */}
            <ellipse cx="-12" cy="10" rx="10" ry="24" fill="#ffffff" opacity="0.6" />
          </g>
        )}

        {/* Aerosol Eruption: Micro air bubbles trapped in porous soil burst into air */}
        {bubbleBurst && (
          <g id="aerosolEruption" transform="translate(540, 1180)">
            {/* Impact Splash Crown */}
            <path
              d={`M -90 0 C -120 ${-50 * (1 - aerosolProgress)} -70 ${-80 * aerosolProgress} -40 -10 C -20 ${-110 * aerosolProgress} 0 -15 C 20 ${-110 * aerosolProgress} 40 -10 C 70 ${-80 * aerosolProgress} 120 ${-50 * (1 - aerosolProgress)} 90 0 Z`}
              fill="rgba(56, 189, 248, 0.4)"
              stroke="#38bdf8"
              strokeWidth="3"
            />
            {/* Erupting Aerosol Micro-Droplets carrying Geosmin */}
            {Array.from({ length: 24 }).map((_, i) => {
              const ang = (i / 24) * Math.PI + Math.PI;
              const dist = 50 + aerosolProgress * 360 * (0.6 + (i % 5) * 0.15);
              const px = Math.cos(ang) * dist * 1.3;
              const py = Math.sin(ang) * dist * 1.05;
              const alpha = Math.max(0, 1 - aerosolProgress * 0.85);
              return (
                <g key={`aer-${i}`} transform={`translate(${px}, ${py})`} opacity={alpha}>
                  <circle cx="0" cy="0" r={5 + (i % 4) * 3} fill="#a7f3d0" stroke="#059669" strokeWidth="2" />
                  <circle cx="0" cy="0" r={12 + (i % 4) * 4} fill="#34d399" opacity="0.35" />
                </g>
              );
            })}
          </g>
        )}

        {/* 4. Chemical Structure Model of GEOSMIN (C12H22O) */}
        <g id="geosminChemicalModel" transform="translate(540, 680)">
          {/* Subtle Glow Aura */}
          <circle cx="0" cy="0" r="170" fill="url(#geosminGlow)" opacity="0.45" />
          {/* Bicyclic Decalin Rings of Geosmin */}
          <polygon
            points="-90,-45 0,-90 90,-45 90,45 0,90 -90,45"
            fill="none"
            stroke="#34d399"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <line x1="0" y1="-90" x2="0" y2="90" stroke="#34d399" strokeWidth="5" />
          <polygon
            points="0,-90 90,-45 180,-90 270,-45 270,45 180,90 90,45 0,90"
            fill="none"
            stroke="#34d399"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          {/* Methyl & Hydroxyl functional groups (-OH, -CH3) */}
          <line x1="90" y1="-45" x2="90" y2="-120" stroke="#f87171" strokeWidth="6" />
          <circle cx="90" cy="-125" r="16" fill="#ef4444" stroke="#ffffff" strokeWidth="3" />
          <text x="90" y="-120" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#ffffff">
            OH
          </text>
          <line x1="180" y1="90" x2="220" y2="145" stroke="#60a5fa" strokeWidth="6" />
          <circle cx="225" cy="150" r="16" fill="#3b82f6" stroke="#ffffff" strokeWidth="3" />
          <text x="225" y="155" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#ffffff">
            CH₃
          </text>

          {/* Scent Molecule Badge */}
          <rect x="-190" y="125" width="460" height="54" rx="10" fill="#064e3b" stroke="#34d399" strokeWidth="3.5" />
          <text x="40" y="159" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#a7f3d0" letterSpacing="1.5">
            SENYAWA GEOSMIN (C₁₂H₂₂O)
          </text>
        </g>

        {/* Top Educational Information Card */}
        <DedaunTopInfoCard
          title="PETRICHOR & SENYAWA GEOSMIN"
          line1="Tetesan Air Hujan Memicu Letupan Gelembung Mikro"
          line2="Senyawa Geosmin Dilepaskan Bakteri Streptomyces"
          line3="Melahirkan Aroma Harum Khas Tanah Basah yang Menenangkan"
          popScale={cardPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: KEPEKAAN EVOLUSI NENEK MOYANG & SINYAL SURVIVAL (1159..1727)
// ----------------------------------------------------------------------------
const Scene3KepekaanEvolusi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });

  // Neural pulse from nose to limbic system
  const pulseOffset = (frame * 12) % 320;
  const oasisShine = Math.sin(frame * 0.1) * 6;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="ancestralSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="45%" stopColor="#312e81" />
            <stop offset="85%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
          <linearGradient id="brainGlowGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>

        {/* 1. Backdrop: Ancestral Savannah Landscape under Gathering Rainclouds */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#ancestralSkyGrad)" />

        {/* Rainclouds Rolling Over Ancient Savannah */}
        <g id="ancestralRainclouds" opacity="0.75">
          <ellipse cx="260" cy="520" rx="280" ry="90" fill="#1e1b4b" />
          <ellipse cx="640" cy="490" rx="340" ry="110" fill="#0f172a" />
          <ellipse cx="940" cy="540" rx="260" ry="85" fill="#1e1b4b" />
          {/* Distant Rain Curtain falling on Savannah */}
          {Array.from({ length: 24 }).map((_, i) => (
            <line
              key={`arain-${i}`}
              x1={150 + i * 36}
              y1="560"
              x2={120 + i * 36}
              y2="760"
              stroke="#93c5fd"
              strokeWidth="2"
              opacity="0.45"
            />
          ))}
        </g>

        {/* Distant African / Ancient Acacia Tree Silhouette */}
        <g id="acaciaTree" transform="translate(180, 840)">
          <path d="M 0 0 L 10 -90 L 40 -110 L -30 -105 Z" fill="#1e293b" />
          <ellipse cx="0" cy="-110" rx="70" ry="24" fill="#0f172a" />
          <ellipse cx="45" cy="-125" rx="55" ry="18" fill="#0f172a" />
          <ellipse cx="-45" cy="-120" rx="50" ry="18" fill="#0f172a" />
        </g>

        {/* Savannah Ground & Fresh Water Oasis Pooling (Sumber Air Minum) */}
        <rect x="0" y="820" width={VIDEO_WIDTH} height="1100" fill="#451a03" />
        <ellipse cx="380" cy="910" rx={240 + oasisShine} ry="55" fill="#0284c7" stroke="#38bdf8" strokeWidth="4" />
        <ellipse cx="380" cy="910" rx="190" ry="38" fill="#38bdf8" opacity="0.6" />

        {/* 2. Ancestral Human Silhouette with Open Arms Welcoming Rain */}
        <g id="ancestorFigure" transform="translate(420, 890)">
          {/* Shadow */}
          <ellipse cx="0" cy="0" rx="42" ry="12" fill="rgba(0,0,0,0.5)" />
          {/* Body Silhouette */}
          <path d="M -16 -20 L -12 -120 L 12 -120 L 16 -20 Z" fill="#1c1917" />
          {/* Head looking up */}
          <circle cx="2" cy="-148" r="24" fill="#1c1917" />
          {/* Left Arm Raised Joyfully */}
          <path d="M -12 -110 Q -45 -140 -60 -190" fill="none" stroke="#1c1917" strokeWidth="12" strokeLinecap="round" />
          {/* Right Arm Raised Joyfully */}
          <path d="M 12 -110 Q 45 -140 60 -190" fill="none" stroke="#1c1917" strokeWidth="12" strokeLinecap="round" />
          {/* Legs Grounded */}
          <line x1="-12" y1="-20" x2="-22" y2="0" stroke="#1c1917" strokeWidth="12" strokeLinecap="round" />
          <line x1="12" y1="-20" x2="22" y2="0" stroke="#1c1917" strokeWidth="12" strokeLinecap="round" />
        </g>

        {/* 3. Human Olfactory System Diagram (Cavum Nasi -> Bulbus -> Sistem Limbik) */}
        <g id="olfactoryDiagram" transform="translate(140, 1060)">
          {/* Diagnostic Blueprint Panel */}
          <rect x="0" y="0" width="800" height="420" rx="18" fill="rgba(15, 23, 42, 0.95)" stroke="#38bdf8" strokeWidth="4" />

          {/* Profile Silhouette of Human Head (Facing Left) */}
          <path
            d="M 180 80 Q 220 80 260 110 Q 320 150 320 230 Q 320 310 270 360 L 220 370 L 210 330 Q 200 300 170 300 L 140 300 Q 110 300 100 270 L 80 240 L 130 220 L 130 190 Q 130 150 160 110 Z"
            fill="#1e293b"
            stroke="#64748b"
            strokeWidth="3.5"
          />

          {/* Nasal Cavity (Rongga Hidung) & Olfactory Receptors */}
          <path d="M 120 230 Q 150 200 190 200" fill="none" stroke="#38bdf8" strokeWidth="5" />
          {/* Scent Molecule Particles entering nose */}
          {[0, 1, 2, 3].map((_, i) => (
            <circle key={`np-${i}`} cx={60 + i * 22} cy={240 - i * 5} r="6" fill="#34d399" />
          ))}

          {/* Olfactory Bulb (Bulbus Olfaktorius) */}
          <circle cx="195" cy="195" r="14" fill="#facc15" stroke="#eab308" strokeWidth="3" />
          <text x="195" y="165" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fde047">
            BULBUS OLFAKTORIUS
          </text>

          {/* Direct Neural Highway to Limbic System (Bypasses Thalamus Filter!) */}
          <path
            id="limbicNeuralPath"
            d="M 210 195 Q 260 195 280 220"
            fill="none"
            stroke="#a855f7"
            strokeWidth="6"
            strokeDasharray="8 6"
          />
          {/* Animated Electrical Nerve Impulse */}
          <circle
            cx={210 + (pulseOffset % 70)}
            cy={195 + (pulseOffset % 70) * 0.35}
            r="7"
            fill="#ffffff"
            stroke="#ec4899"
            strokeWidth="3"
          />

          {/* Limbic System & Amygdala (Pusat Emosi & Rasa Tenang) */}
          <g transform="translate(285, 225)">
            <circle cx="0" cy="0" r="32" fill="url(#brainGlowGrad)" stroke="#c084fc" strokeWidth="3.5" />
            <text x="0" y="5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#ffffff">
              SISTEM
            </text>
            <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#ffffff">
              LIMBIK
            </text>
            <text x="0" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#f472b6">
              EMOSI & KETENANGAN
            </text>
          </g>

          {/* Explanatory Data Metrics on Right Side */}
          <g transform="translate(420, 50)">
            {/* Metric 1: Sensitivity */}
            <rect x="0" y="0" width="340" height="95" rx="12" fill="#0f172a" stroke="#34d399" strokeWidth="2.5" />
            <text x="20" y="34" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#94a3b8">
              Sensitivitas Hidung Manusia
            </text>
            <text x="20" y="72" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#34d399">
              5 Bagian per Triliun (ppt)
            </text>

            {/* Metric 2: Survival Value */}
            <rect x="0" y="115" width="340" height="95" rx="12" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
            <text x="20" y="148" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#94a3b8">
              Makna Evolusioner Nenek Moyang
            </text>
            <text x="20" y="185" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fef08a">
              Kemarau Usai • Air & Hayat Tiba
            </text>

            {/* Metric 3: Direct Brain Wiring */}
            <rect x="0" y="230" width="340" height="95" rx="12" fill="#0f172a" stroke="#a855f7" strokeWidth="2.5" />
            <text x="20" y="262" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#94a3b8">
              Jalur Saraf Langsung
            </text>
            <text x="20" y="298" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#d8b4fe">
              Bypass Filter Otak • Instan Tenang
            </text>
          </g>
        </g>

        {/* Top Educational Information Card */}
        <DedaunTopInfoCard
          title="MEMORI EVOLUSI & SINYAL SURVIVAL"
          line1="Hidung Manusia Mampu Mencium Geosmin 5 Bagian per Triliun"
          line2="Bagi Nenek Moyang: Tanda Berakhirnya Kemarau & Sumber Air"
          line3="Terhubung Langsung ke Sistem Limbik Pusat Ketenangan Jiwa"
          popScale={cardPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: SUARA HUJAN SEBAGAI PINK NOISE & GELOMBANG ALFA OTAK (1727..2241)
// ----------------------------------------------------------------------------
const Scene4PinkNoiseGelombangAlfa: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });

  // Pulsing Heart rate (steady calm 64 BPM)
  const heartScale = 1.0 + Math.sin(frame * 0.15) * 0.12;

  // Soundwave and Brainwave animated phase
  const wavePhase = frame * 0.22;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="acousticNightBackdrop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b132b" />
            <stop offset="60%" stopColor="#1c2541" />
            <stop offset="100%" stopColor="#0b132b" />
          </linearGradient>
          <linearGradient id="pinkNoiseGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>

        {/* Deep Acoustic Dark Blue Canvas */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#acousticNightBackdrop)" />

        {/* 1. SECTION A: SOUND FREQUENCY SPECTRUM (Bising Mengagetkan vs Pink Noise Hujan) */}
        <g id="soundSpectrumBox" transform="translate(90, 460)">
          <rect x="0" y="0" width="900" height="400" rx="18" fill="rgba(15, 23, 42, 0.92)" stroke="#ec4899" strokeWidth="4" />
          <text x="35" y="46" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#f472b6" letterSpacing="1">
            SPEKTRUM FREKUENSI AKUSTIK
          </text>
          <text x="865" y="46" textAnchor="end" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#94a3b8">
            Sound Masking Alami
          </text>
          <line x1="30" y1="65" x2="870" y2="65" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />

          {/* Comparison Track 1: Harsh City Noise Spikes (Klakson, Derit Rem) */}
          <g transform="translate(40, 90)">
            <rect x="0" y="0" width="820" height="110" rx="10" fill="#1e1b4b" stroke="#ef4444" strokeWidth="2" />
            <text x="24" y="34" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#f87171">
              Bising Kota Mengejutkan (Spike / Mengagetkan Saraf)
            </text>
            {/* Spiky erratic red jagged wave */}
            <path
              d="M 24 75 L 120 75 L 140 25 L 160 95 L 180 75 L 340 75 L 360 15 L 380 98 L 400 75 L 560 75 L 580 20 L 600 95 L 620 75 L 780 75"
              fill="none"
              stroke="#ef4444"
              strokeWidth="3.5"
            />
          </g>

          {/* Comparison Track 2: Pink Noise of Rain (Equal Energy per Octave) */}
          <g transform="translate(40, 225)">
            <rect x="0" y="0" width="820" height="135" rx="10" fill="#064e3b" stroke="#34d399" strokeWidth="2.5" />
            <text x="24" y="34" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#a7f3d0">
              Rintik Hujan: Pink Noise (Energi Merata & Redam Kejutan)
            </text>
            {/* Smooth soothing continuous undulating wave */}
            <path
              d={Array.from({ length: 42 }).map((_, i) => {
                const px = 24 + i * 18;
                const py = 85 + Math.sin(wavePhase + i * 0.45) * 16 + Math.sin(i * 0.9) * 8;
                return `${i === 0 ? "M" : "L"} ${px} ${py}`;
              }).join(" ")}
              fill="none"
              stroke="#34d399"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* 2. SECTION B: BRAINWAVE TRANSITION (Gelombang Beta Tegang -> Gelombang Alfa Rileks) */}
        <g id="brainwaveMonitorBox" transform="translate(90, 900)">
          <rect x="0" y="0" width="900" height="460" rx="18" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="4" />
          <text x="35" y="46" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8" letterSpacing="1">
            MONITOR GELOMBANG OTAK (EEG)
          </text>
          <text x="865" y="46" textAnchor="end" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#34d399">
            Respon Saraf Parasimpatis
          </text>
          <line x1="30" y1="65" x2="870" y2="65" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />

          {/* Wave 1: Fast Anxious Beta Waves (14 - 30 Hz) */}
          <g transform="translate(40, 85)">
            <rect x="0" y="0" width="820" height="130" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
            <text x="24" y="32" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fde047">
              Fase Sebelum Hujan: Gelombang Beta (14–30 Hz • Tegang & Lelah)
            </text>
            <path
              d={Array.from({ length: 70 }).map((_, i) => {
                const px = 24 + i * 11;
                const py = 80 + Math.sin(frame * 0.6 + i * 1.8) * 22;
                return `${i === 0 ? "M" : "L"} ${px} ${py}`;
              }).join(" ")}
              fill="none"
              stroke="#f59e0b"
              strokeWidth="3"
            />
          </g>

          {/* Wave 2: Smooth Relaxed Alpha Waves (8 - 12 Hz) */}
          <g transform="translate(40, 235)">
            <rect x="0" y="0" width="820" height="150" rx="10" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="3" />
            <text x="24" y="32" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#7dd3fc">
              Saat Mendengar Hujan: Gelombang Alfa (8–12 Hz • Tenang & Meditatif)
            </text>
            {/* Elegant harmonic slow sine wave */}
            <path
              d={Array.from({ length: 45 }).map((_, i) => {
                const px = 24 + i * 17.5;
                const py = 92 + Math.sin(frame * 0.16 + i * 0.38) * 32;
                return `${i === 0 ? "M" : "L"} ${px} ${py}`;
              }).join(" ")}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* 3. SECTION C: BIOLOGICAL METRICS (Denyut Jantung & Kortisol Menurun) */}
        <g id="bioHeartMetrics" transform="translate(90, 1400)">
          {/* Calming Heartbeat Card */}
          <g transform="translate(0, 0)">
            <rect x="0" y="0" width="430" height="180" rx="18" fill="rgba(15, 23, 42, 0.92)" stroke="#ef4444" strokeWidth="3.5" />
            <g transform={`translate(75, 90) scale(${heartScale})`}>
              <path
                d="M 0 -22 C -24 -46 -54 -16 -40 18 C -24 46 0 65 0 65 C 0 65 24 46 40 18 C 54 -16 24 -46 0 -22 Z"
                fill="#ef4444"
                stroke="#b91c1c"
                strokeWidth="2.5"
              />
            </g>
            <text x="160" y="65" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#94a3b8">
              Detak Jantung Melambat
            </text>
            <text x="160" y="112" fontFamily="Plus Jakarta Sans" fontSize="36" fontWeight="900" fill="#fca5a5">
              64 BPM
            </text>
            <text x="160" y="145" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#4ade80">
              ✓ Ritme Rileks Alami
            </text>
          </g>

          {/* Cortisol Stress Hormone Reduction Card */}
          <g transform="translate(470, 0)">
            <rect x="0" y="0" width="430" height="180" rx="18" fill="rgba(15, 23, 42, 0.92)" stroke="#22c55e" strokeWidth="3.5" />
            <circle cx="75" cy="90" r="42" fill="#14532d" stroke="#22c55e" strokeWidth="3" />
            {/* Downward trend arrow */}
            <path d="M 60 75 L 75 105 L 90 75" fill="none" stroke="#4ade80" strokeWidth="5" strokeLinecap="round" />
            <text x="155" y="65" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#94a3b8">
              Hormon Stres (Kortisol)
            </text>
            <text x="155" y="112" fontFamily="Plus Jakarta Sans" fontSize="36" fontWeight="900" fill="#86efac">
              -35%
            </text>
            <text x="155" y="145" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#38bdf8">
              ✓ Saraf Tegang Mereda
            </text>
          </g>
        </g>

        {/* Rain Atmosphere Overlay across the whole acoustic scene */}
        <RainOverlay intensity={1.2} />

        {/* Top Educational Information Card */}
        <DedaunTopInfoCard
          title="PINK NOISE & GELOMBANG ALFA"
          line1="Suara Rintik Hujan Memiliki Energi Merata di Setiap Frekuensi"
          line2="Meredam Kebisingan Luar & Memperlambat Detak Jantung"
          line3="Menuntun Gelombang Otak Memasuki Fase Alfa yang Santai"
          popScale={cardPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: REFLEKSI HANGAT & PELUKAN KETENANGAN ALAM (2241..2671)
// ----------------------------------------------------------------------------
const Scene5RefleksiKetenanganAlam: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });

  // Peaceful deep breath animation
  const breath = Math.sin(frame * 0.06);
  const breathScaleY = interpolate(breath, [-1, 1], [0.99, 1.015]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        {/* Full-Canvas Living Porch bathed in Serene Rain Dusk & Glistening Foliage */}
        <IndonesianHomePorch rainIntensity={0.85} interiorWarmth={0.95} showTeacupSteam={true} />

        {/* Abundant Fragrant Petrichor & Warm Earth Aerosol Floating into the Evening Air */}
        <g id="eveningEarthVapor">
          <RisingAromaVapor x={180} y={1500} color="#86efac" count={6} speed={0.9} />
          <RisingAromaVapor x={320} y={1580} color="#fef08a" count={6} speed={0.8} />
          <RisingAromaVapor x={780} y={1540} color="#bae6fd" count={5} speed={1.0} />
        </g>

        {/* Top Educational Information Card */}
        <DedaunTopInfoCard
          title="PELUKAN KEDAMAIAN ALAM"
          line1="Hujan Bukan Sekadar Cuaca, Tapi Jeda Alami Tubuh"
          line2="Tarik Napas Panjang, Dengarkan Irama Rintik di Dedaunan"
          line3="Biarkan Alam Mengembalikan Kedamaian Hati Anda"
          popScale={cardPop}
        />
      </svg>

      {/* Tuan Rumah Standing Calmly on the Porch Savoring the Rainy Air */}
      {/* Natural Standing Position on Porch (Planted on terracotta tiles) */}
      <div
        style={{
          position: "absolute",
          left: 560,
          top: 1180,
          transform: `scaleY(${breathScaleY})`,
          transformOrigin: "bottom center",
          zIndex: 25,
        }}
      >
        <DedaunCharacter role="tuan_rumah" scale={0.76} facing="left" action="idle" />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// MASTER COMPOSITION: SUARA HUJAN TENANG EXPLAINER (GAYA DEDAUN)
// ============================================================================
export const SuaraHujanTenangExplainer: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <DedaunSceneShell
      narrationFile="audio/suara_hujan_tenang_narasi.mp3"
      subtitleWords={subtitleData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="SAINS ALAM & NEUROLOGI"
      badgeTitle="KENAPA HUJAN BIKIN TENANG?"
      bgmVolume={0.14}
      sfxLayer={
        <>
          {/* Continuous immersive rain soundscape with gentle volume modulation */}
          <SceneSfxCue from={0} durationInFrames={552} sfx="rain" volume={0.22} />
          <SceneSfxCue from={552} durationInFrames={607} sfx="rain" volume={0.18} />
          <SceneSfxCue from={1159} durationInFrames={568} sfx="rain" volume={0.18} />
          <SceneSfxCue from={1727} durationInFrames={514} sfx="rain" volume={0.3} />
          <SceneSfxCue from={2241} durationInFrames={430} sfx="rain" volume={0.24} />
        </>
      }
    >
      {frame >= SCENE_1_START && frame < SCENE_1_START + SCENE_1_DUR && <Scene1SoreDiTeras />}
      {frame >= SCENE_2_START && frame < SCENE_2_START + SCENE_2_DUR && <Scene2PetrichorGeosmin />}
      {frame >= SCENE_3_START && frame < SCENE_3_START + SCENE_3_DUR && <Scene3KepekaanEvolusi />}
      {frame >= SCENE_4_START && frame < SCENE_4_START + SCENE_4_DUR && <Scene4PinkNoiseGelombangAlfa />}
      {frame >= SCENE_5_START && frame < SCENE_5_START + SCENE_5_DUR && <Scene5RefleksiKetenanganAlam />}
    </DedaunSceneShell>
  );
};

export default SuaraHujanTenangExplainer;
