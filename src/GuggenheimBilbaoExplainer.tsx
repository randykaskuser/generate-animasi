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
  Stickman,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
  SceneSfxCue,
  VehicleSfxCue,
} from "./components/timeforge";
import type { KineticWord } from "./components/timeforge/KineticSubtitle";
import subtitlesData from "../content/guggenheim-bilbao/subtitles.json";

export const VIDEO_FPS = subtitlesData.fps; // 30
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.durationFrames; // 2401 frames (79.52s)

// Exact narration pause midpoints locked from content/guggenheim-bilbao/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 587; // 0..587: Revitalisasi Kota Industri Bilbao & Sungai Nervión (1993-1997)
const SCENE_2_START = 587;
const SCENE_2_DUR = 527; // 587..1114: Kurva Organik Tanpa Sudut Siku & Software Dirgantara CATIA
const SCENE_3_START = 1114;
const SCENE_3_DUR = 556; // 1114..1670: Rangka Kisi Baja 3D & 33.000 Lembaran Titanium 0,38 mm
const SCENE_4_START = 1670;
const SCENE_4_DUR = 337; // 1670..2007: Pantulan Cahaya Dinamis & Tahan Korosi Pesisir Atlantik
const SCENE_5_START = 2007;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 2007..2401: Pemeliharaan Presisi & Bilbao Effect

// ----------------------------------------------------------------------------
// PROPORTIONAL ARCHITECT / ENGINEER FIGURE (Stickman scale 0.13..0.155)
// ----------------------------------------------------------------------------
interface BilbaoFigureProps {
  x: number;
  footY?: number;
  scale?: number;
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  accessory?: "hard_hat" | "headband" | "none";
  flipX?: boolean;
  zIndex?: number;
}

const BilbaoFigure: React.FC<BilbaoFigureProps> = ({
  x,
  footY = 1710,
  scale = 0.15,
  pose = "proud",
  face = "confident",
  accessory = "hard_hat",
  flipX = false,
  zIndex = 40,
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
        zIndex,
      }}
    >
      <Stickman
        scale={scale}
        pose={pose}
        face={face}
        accessory={accessory}
        prop="none"
        flipX={flipX}
      />
    </div>
  );
};

// ----------------------------------------------------------------------------
// REUSABLE REAL-LIFE SCULPTURAL GUGGENHEIM BILBAO FACADE (FRANK GEHRY)
// Overlapping billowing titanium ribbons, Spanish limestone block & glass atrium
// ----------------------------------------------------------------------------
const GuggenheimSculpturalFacade: React.FC<{
  baseY?: number;
  titaniumPrimary?: string;
  titaniumSecondary?: string;
  titaniumHighlight?: string;
  wireframeMode?: boolean;
  showScales?: boolean;
}> = ({
  baseY = 1265,
  titaniumPrimary = "url(#titaniumSilverGrad)",
  titaniumSecondary = "url(#titaniumWarmGrad)",
  titaniumHighlight = "#f8fafc",
  wireframeMode = false,
  showScales = true,
}) => {
  const strokeCol = wireframeMode ? "#38bdf8" : "#334155";
  const strokeW = wireframeMode ? 3.5 : 3.2;

  return (
    <g id="guggenheimBilbaoSculpture">
      {/* 1. Rear Iconic "Boat Gallery" Sweeping Titanium Wing Extending Right */}
      <path
        d={`M 480 ${baseY} C 560 ${baseY - 220} 830 ${baseY - 260} 1020 ${baseY - 140} C 1030 ${baseY - 60} 1010 ${baseY} 1010 ${baseY} Z`}
        fill={wireframeMode ? "rgba(6, 182, 212, 0.12)" : titaniumSecondary}
        stroke={strokeCol}
        strokeWidth={strokeW}
      />

      {/* 2. Spanish Golden Limestone Entrance Block on Far Left (Authentic Contrast) */}
      <path
        d={`M 75 ${baseY} L 75 ${baseY - 245} L 265 ${baseY - 260} L 285 ${baseY} Z`}
        fill={wireframeMode ? "rgba(56, 189, 248, 0.1)" : "#e7d5b4"}
        stroke={strokeCol}
        strokeWidth={strokeW}
      />
      {!wireframeMode && (
        <g opacity="0.45">
          {[45, 95, 145, 195].map((ly, i) => (
            <line key={`lst-${i}`} x1="80" y1={baseY - ly} x2="270" y2={baseY - ly} stroke="#a88f64" strokeWidth="2" />
          ))}
        </g>
      )}

      {/* 3. Soaring Central Titanium "Flower" Crown Petals (Height ~50m) */}
      {/* Back Upper Petal */}
      <path
        d={`M 360 ${baseY - 180} C 380 ${baseY - 430} 510 ${baseY - 545} 625 ${baseY - 515} C 685 ${baseY - 405} 670 ${baseY - 210} 635 ${baseY - 150} Z`}
        fill={wireframeMode ? "rgba(250, 204, 21, 0.12)" : titaniumSecondary}
        stroke={strokeCol}
        strokeWidth={strokeW}
      />
      {/* Sweeping Left Billowing Sail Ribbon */}
      <path
        d={`M 185 ${baseY} C 195 ${baseY - 250} 310 ${baseY - 415} 455 ${baseY - 445} C 430 ${baseY - 280} 450 ${baseY - 110} 475 ${baseY} Z`}
        fill={wireframeMode ? "rgba(56, 189, 248, 0.16)" : titaniumPrimary}
        stroke={strokeCol}
        strokeWidth={strokeW}
      />
      {/* Sweeping Right Sculptural S-Curve Sail Ribbon */}
      <path
        d={`M 535 ${baseY} C 565 ${baseY - 190} 645 ${baseY - 390} 795 ${baseY - 410} C 865 ${baseY - 310} 895 ${baseY - 135} 875 ${baseY} Z`}
        fill={wireframeMode ? "rgba(56, 189, 248, 0.16)" : titaniumPrimary}
        stroke={strokeCol}
        strokeWidth={strokeW}
      />

      {/* 4. Dramatic Central Glass Curtain-Wall Atrium with Curved Steel Mullions */}
      <path
        d={`M 395 ${baseY} C 405 ${baseY - 180} 465 ${baseY - 315} 565 ${baseY - 325} C 635 ${baseY - 245} 655 ${baseY - 110} 645 ${baseY} Z`}
        fill={wireframeMode ? "rgba(56, 189, 248, 0.22)" : "url(#atriumGlassGrad)"}
        stroke={wireframeMode ? "#facc15" : "#0f172a"}
        strokeWidth={strokeW}
      />
      {/* Curved Glass Atrium Mullion Grid */}
      {[-70, -25, 20, 65].map((dx, i) => (
        <path
          key={`am-${i}`}
          d={`M ${515 + dx} ${baseY} Q ${525 + dx * 0.85} ${baseY - 160} ${545 + dx * 0.65} ${baseY - 305}`}
          fill="none"
          stroke={wireframeMode ? "#38bdf8" : "#e2e8f0"}
          strokeWidth="2.5"
          opacity="0.7"
        />
      ))}
      {[65, 135, 205, 265].map((dy, i) => (
        <path
          key={`ah-${i}`}
          d={`M ${405 + i * 16} ${baseY - dy} Q 525 ${baseY - dy - 18} ${642 - i * 12} ${baseY - dy}`}
          fill="none"
          stroke={wireframeMode ? "#38bdf8" : "#e2e8f0"}
          strokeWidth="2.2"
          opacity="0.65"
        />
      ))}

      {/* 5. Front Low Undulating Titanium Wave Canopy */}
      <path
        d={`M 255 ${baseY} C 310 ${baseY - 125} 455 ${baseY - 145} 565 ${baseY - 88} C 685 ${baseY - 28} 790 ${baseY - 155} 920 ${baseY - 105} L 945 ${baseY} Z`}
        fill={wireframeMode ? "rgba(250, 204, 21, 0.14)" : titaniumSecondary}
        stroke={strokeCol}
        strokeWidth={strokeW}
      />

      {/* Optional Shimmering Titanium Fish-Scale Seam Lines */}
      {showScales && !wireframeMode && (
        <g opacity="0.35">
          {[0, 1, 2, 3, 4, 5].map((row) => (
            <path
              key={`ts-${row}`}
              d={`M ${225 + row * 12} ${baseY - 90 - row * 45} Q 340 ${baseY - 135 - row * 48} ${425 + row * 4} ${baseY - 105 - row * 45}`}
              fill="none"
              stroke={titaniumHighlight}
              strokeWidth="2"
              strokeDasharray="16 8"
            />
          ))}
          {[0, 1, 2, 3, 4].map((row) => (
            <path
              key={`tsr-${row}`}
              d={`M ${635 + row * 14} ${baseY - 125 - row * 46} Q 755 ${baseY - 170 - row * 44} ${865 - row * 6} ${baseY - 125 - row * 46}`}
              fill="none"
              stroke={titaniumHighlight}
              strokeWidth="2"
              strokeDasharray="16 8"
            />
          ))}
        </g>
      )}

      {/* Optional CATIA NURBS Spline Mesh Lines in Wireframe Mode */}
      {wireframeMode && (
        <g opacity="0.8">
          {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
            <path
              key={`nurbs-${idx}`}
              d={`M ${195 + idx * 32} ${baseY} Q ${360 + idx * 45} ${baseY - 260 - (idx % 3) * 65} ${560 + idx * 55} ${baseY - 110}`}
              fill="none"
              stroke={idx % 2 === 0 ? "#38bdf8" : "#facc15"}
              strokeWidth="2"
              strokeDasharray="8 6"
            />
          ))}
        </g>
      )}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: REVITALISASI KOTA BILBAO DI TEPI SUNGAI NERVIÓN (1993–1997)
// ----------------------------------------------------------------------------
const Scene1SungaiNervion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // River tour boat gliding smoothly forward left -> right along Sungai Nervión
  const boatX = interpolate(frame, [0, 587], [-260, 1180], { extrapolateRight: "clamp" });
  const waveShift = (frame * 3) % 140;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="bilbaoDaySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0c4a6e" />
            <stop offset="50%" stopColor="#0284c7" />
            <stop offset="85%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>

          <linearGradient id="titaniumSilverGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="45%" stopColor="#cbd5e1" />
            <stop offset="78%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>

          <linearGradient id="titaniumWarmGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef3c7" />
            <stop offset="48%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>

          <linearGradient id="atriumGlassGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="55%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <linearGradient id="nervionRiverGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="55%" stopColor="#0c4a6e" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>
        </defs>

        {/* 1. Basque Country Clear Sky & Rolling Green Artxanda Hills */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1320" fill="url(#bilbaoDaySky)" />
        <ellipse cx="220" cy="485" rx="185" ry="38" fill="#ffffff" opacity="0.45" />
        <ellipse cx="835" cy="520" rx="205" ry="42" fill="#ffffff" opacity="0.4" />

        {/* Distant Green Basque Hills behind Bilbao */}
        <path
          d="M 0 1265 L 0 980 Q 185 880 390 955 Q 640 865 880 945 Q 1000 920 1080 975 L 1080 1265 Z"
          fill="#15803d"
          opacity="0.55"
        />

        {/* Iconic Red Arch Tower of La Salve Bridge on Far Right (Authentic Bilbao Landmark!) */}
        <g id="laSalveBridge" opacity="0.88">
          <rect x="895" y="640" width="22" height="625" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3" />
          <rect x="975" y="640" width="22" height="625" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3" />
          <rect x="895" y="640" width="102" height="24" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3" />
          <rect x="780" y="1010" width="300" height="18" fill="#cbd5e1" stroke="#334155" strokeWidth="2.5" />
        </g>

        {/* 2. SCULPTURAL GUGGENHEIM MUSEUM BILBAO ALONG THE WATERFRONT */}
        <GuggenheimSculpturalFacade baseY={1265} />

        {/* Reflecting Pond & Stone Quay Wall Along Sungai Nervión */}
        <rect x="0" y="1265" width={VIDEO_WIDTH} height="34" fill="#d6d3d1" stroke="#57534e" strokeWidth="3" />
        <rect x="140" y="1272" width="800" height="14" rx="4" fill="#38bdf8" opacity="0.6" />

        {/* 3. SUNGAI NERVIÓN RIVER WITH SHIMMERING REFLECTIONS (Y = 1299..1700) */}
        <rect x="0" y="1299" width={VIDEO_WIDTH} height="401" fill="url(#nervionRiverGrad)" />
        {/* Shimmering Golden-Silver Reflection of Museum Titanium on Water */}
        <ellipse cx="540" cy="1365" rx="340" ry="38" fill="#fde68a" opacity="0.18" />
        {[0, 1, 2, 3].map((row) => {
          const wy = 1335 + row * 68;
          return (
            <path
              key={`nwv-${row}`}
              d={`M ${-140 + ((waveShift + row * 35) % 140)} ${wy} Q ${-70 + ((waveShift + row * 35) % 140)} ${wy - 9} ${((waveShift + row * 35) % 140)} ${wy} T ${140 + ((waveShift + row * 35) % 140)} ${wy} T ${280 + ((waveShift + row * 35) % 140)} ${wy} T ${420 + ((waveShift + row * 35) % 140)} ${wy} T ${560 + ((waveShift + row * 35) % 140)} ${wy} T ${700 + ((waveShift + row * 35) % 140)} ${wy} T ${840 + ((waveShift + row * 35) % 140)} ${wy} T ${980 + ((waveShift + row * 35) % 140)} ${wy} T ${1120 + ((waveShift + row * 35) % 140)} ${wy}`}
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="2.8"
              opacity={0.42 - row * 0.08}
            />
          );
        })}

        {/* Sleek Forward-Moving Bilbao River Tour Boat (Facing Right -> Moves Right) */}
        <g id="nervionTourBoat" transform={`translate(${boatX}, 1392)`}>
          <path d="M 195 6 Q 216 -4 226 8 Q 204 13 185 8 Z" fill="#e0f2fe" opacity="0.8" />
          <polygon points="10,-22 204,-22 184,8 22,8" fill="#f8fafc" stroke="#1e293b" strokeWidth="3" />
          <polygon points="18,-6 192,-6 184,8 22,8" fill="#0284c7" />
          {/* Glass Panoramic Passenger Cabin */}
          <path d="M 38,-22 L 54,-46 L 154,-46 L 172,-22 Z" fill="#bae6fd" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="88" y1="-46" x2="88" y2="-22" stroke="#0f172a" strokeWidth="2" />
          <line x1="124" y1="-46" x2="124" y2="-22" stroke="#0f172a" strokeWidth="2" />
        </g>

        {/* River Name Badge (Cleanly below subtitle @ Y = 1480) */}
        <g transform="translate(540, 1480)">
          <rect x="-220" y="-22" width="440" height="44" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#38bdf8" letterSpacing="0.8">
            SUNGAI NERVIÓN • REVITALISASI KOTA BILBAO
          </text>
        </g>

        {/* 4. Waterfront Stone Promenade Foreground (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#1e293b" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#cbd5e1" stroke="#334155" strokeWidth="2.5" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="ARSITEKTUR IKONIK • SPANYOL"
          title="GUGGENHEIM BILBAO (1993–1997)"
          chips={[
            { label: "Arsitek Visioner", value: "Frank Gehry (Kanada-AS)", color: "#facc15" },
            { label: "Lokasi Tepi Sungai", value: "Sungai Nervión, Bilbao", color: "#38bdf8" },
            { label: "Dampak Perkotaan", value: "Revitalisasi 'Bilbao Effect'", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Frank Gehry, Urban Planners & Visitors on Riverside Promenade */}
      <BilbaoFigure x={145} footY={1706} scale={0.155} pose="point_forward" face="confident" accessory="none" />
      <BilbaoFigure x={290} footY={1706} scale={0.15} pose="proud" face="determined" accessory="hard_hat" />
      <BilbaoFigure x={445} footY={1706} scale={0.145} pose="proud" face="confident" accessory="hard_hat" />
      <BilbaoFigure x={645} footY={1706} scale={0.145} pose="point_forward" face="confident" accessory="none" flipX />
      <BilbaoFigure x={795} footY={1706} scale={0.15} pose="lunge_action" face="determined" accessory="hard_hat" flipX />
      <BilbaoFigure x={940} footY={1706} scale={0.155} pose="proud" face="confident" accessory="none" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: KURVA ORGANIK TANPA SUDUT SIKU & SOFTWARE DIRGANTARA CATIA (587..1114)
// ----------------------------------------------------------------------------
const Scene2CatiaAerospace: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Animated CATIA 3D Laser CAD Scanning Plane sweeping smoothly across sculptural mesh
  const scanX = interpolate((frame * 5) % 920, [0, 920], [80, 1000]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="catiaSpaceBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#020617" />
            <stop offset="55%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#0c4a6e" />
          </linearGradient>

          <linearGradient id="laserSweepGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Deep Aerospace CATIA 3D CAD Engineering Environment */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#catiaSpaceBg)" />
        {/* Precision Millimeter Coordinate Grid */}
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`mx-${i}`} x1={i * 98} y1="400" x2={i * 98} y2="1700" stroke="#06b6d4" strokeWidth="1" opacity="0.16" />
        ))}
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={`my-${i}`} x1="0" y1={420 + i * 100} x2={VIDEO_WIDTH} y2={420 + i * 100} stroke="#06b6d4" strokeWidth="1" opacity="0.16" />
        ))}

        {/* 2. AEROSPACE FIGHTER JET WIREFRAME INSPIRATION AT UPPER LEFT (Y = 510) */}
        <g id="aerospaceJetBlueprint" transform="translate(215, 520)">
          {/* Sleek Supersonic Fighter Jet Top-Profile Wireframe */}
          <path
            d="M -135 0 L -60 -12 L 20 -68 L 52 -68 L 28 -14 L 108 -8 L 138 0 L 108 8 L 28 14 L 52 68 L 20 68 L -60 12 Z"
            fill="rgba(56, 189, 248, 0.14)"
            stroke="#38bdf8"
            strokeWidth="3"
          />
          <line x1="-135" y1="0" x2="138" y2="0" stroke="#facc15" strokeWidth="2" strokeDasharray="8 5" />
          <rect x="-150" y="82" width="300" height="44" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="109" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#38bdf8">
            CATIA • SOFTWARE JET TEMPUR ✈️
          </text>
        </g>

        {/* Precision Spec Callout at Upper Right (@ Y = 520) */}
        <g transform="translate(805, 520)">
          <rect x="-215" y="-36" width="430" height="74" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="2.8" />
          <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            0° SUDUT SIKU • KURVA ORGANIK BEBAS
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#e2e8f0">
            Kalkulasi Permukaan 3D Akurat hingga 1 Milimeter
          </text>
        </g>

        {/* 3. GUGGENHEIM BILBAO AS A LIVE GLOWING 3D CATIA NURBS WIREFRAME */}
        <GuggenheimSculpturalFacade baseY={1375} wireframeMode />

        {/* Animated Vertical Laser CAD Scan Beam */}
        <rect x={scanX - 45} y="760" width="90" height="625" fill="url(#laserSweepGrad)" />
        <line x1={scanX} y1="760" x2={scanX} y2="1385" stroke="#38bdf8" strokeWidth="3.5" />
        {/* Coordinate Node Targets */}
        {[340, 540, 740].map((nx, i) => (
          <g key={`cn-${i}`} transform={`translate(${nx}, ${1010 - (i % 2) * 90})`}>
            <circle cx="0" cy="0" r="8" fill="#facc15" stroke="#ffffff" strokeWidth="2.5" />
            <text x="16" y="4" fontFamily="monospace" fontSize="13" fontWeight="700" fill="#fef08a">
              {`X:${nx}.4 Y:${(i + 1) * 14}.8mm`}
            </text>
          </g>
        ))}

        {/* Bottom CAD Axis Strip (Cleanly below subtitle @ Y = 1465) */}
        <g transform="translate(540, 1465)">
          <rect x="-275" y="-24" width="550" height="50" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#06b6d4" strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
            MODEL FISIK KERTAS → PEMINDAIAN 3D → CETAK BIRU CATIA
          </text>
        </g>

        {/* 4. Studio CAD Observation Floor (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#090d16" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="18" fill="#06b6d4" opacity="0.55" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="DESAIN PARAMETRIK DIRGANTARA"
          title="KURVA ORGANIK & SOFTWARE CATIA"
          chips={[
            { label: "Geometri Fasad", value: "Kurva Bebas Tanpa Siku", color: "#facc15" },
            { label: "Perangkat Lunak", value: "CATIA (Dassault Jet 3D)", color: "#38bdf8" },
            { label: "Toleransi Presisi", value: "Akurasi Tingkat Milimeter", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Architects & Aerospace CAD Engineers Examining 3D Wireframe */}
      <BilbaoFigure x={150} footY={1708} scale={0.15} pose="point_forward" face="determined" accessory="none" />
      <BilbaoFigure x={305} footY={1708} scale={0.15} pose="proud" face="confident" accessory="hard_hat" />
      <BilbaoFigure x={465} footY={1708} scale={0.145} pose="lunge_action" face="determined" accessory="hard_hat" />
      <BilbaoFigure x={630} footY={1708} scale={0.145} pose="point_forward" face="confident" accessory="none" flipX />
      <BilbaoFigure x={785} footY={1708} scale={0.15} pose="proud" face="confident" accessory="hard_hat" flipX />
      <BilbaoFigure x={935} footY={1708} scale={0.155} pose="point_forward" face="determined" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: RANGKA KISI BAJA 3D & 33.000 LEMBARAN TITANIUM 0,38 MM (1114..1670)
// ----------------------------------------------------------------------------
const Scene3RangkaBajaTitanium: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Ground-anchored tower crane hoisting a curved prefabricated steel lattice beam
  const hoistY = interpolate(Math.sin(frame * 0.06), [-1, 1], [630, 745]);
  // Welding spark pulse on steel frame
  const sparkCycle = (frame * 6) % 36;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="constSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          {/* Overlapping Diamond/Rhombus Titanium Fish-Scale Pattern (33,000 sheets!) */}
          <pattern id="titaniumScalePattern" width="56" height="44" patternUnits="userSpaceOnUse">
            <rect width="56" height="44" fill="#cbd5e1" />
            <polygon points="28,2 54,22 28,42 2,22" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.8" />
            <polygon points="0,2 26,22 0,42" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" opacity="0.7" />
            <polygon points="56,2 30,22 56,42" fill="#fde68a" stroke="#64748b" strokeWidth="1.5" opacity="0.45" />
          </pattern>
        </defs>

        {/* 1. Dramatic Industrial Construction Sky */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#constSkyGrad)" />

        {/* 2. ACTIVE CONSTRUCTION CUTAWAY: EXPOSED 3D STEEL LATTICE (LEFT) -> TITANIUM SCALES (RIGHT) */}
        {/* LEFT HALF (X = 75..535): EXPOSED CURVED 3D STEEL LATTICE DIAGRID SKELETON */}
        <g id="curvedSteelLattice">
          {/* Outer Curved Steel Boundary Rib */}
          <path
            d="M 85 1700 C 85 1180 215 840 535 765 L 535 1700 Z"
            fill="rgba(15, 23, 42, 0.72)"
            stroke="#f59e0b"
            strokeWidth="6"
          />
          {/* Horizontal Curved Steel Structural Rings */}
          {[920, 1060, 1200, 1340, 1480, 1600].map((sy, i) => (
            <path
              key={`sr-${i}`}
              d={`M ${88 + (5 - i) * 32} ${sy} Q 320 ${sy - 28} 535 ${sy - 10}`}
              fill="none"
              stroke="#94a3b8"
              strokeWidth="6"
            />
          ))}
          {/* Vertical & Diagonal Steel Truss Members (Kisi Baja 3D Unik) */}
          {[165, 255, 345, 435].map((sx, i) => (
            <g key={`st-${i}`}>
              <line x1={sx} y1={1700} x2={sx + 48} y2={920 - i * 32} stroke="#cbd5e1" strokeWidth="5.5" />
              <line x1={sx} y1={1540} x2={sx + 92} y2={1220 - i * 25} stroke="#f59e0b" strokeWidth="3.5" opacity="0.85" />
              <line x1={sx + 80} y1={1540} x2={sx} y2={1220 - i * 25} stroke="#f59e0b" strokeWidth="3.5" opacity="0.85" />
            </g>
          ))}

          {/* Welding Sparks Bursting on Steel Beam */}
          {[0, 1, 2, 3, 4].map((sp) => (
            <circle
              key={`wsp-${sp}`}
              cx={345 + (sp - 2) * 14}
              cy={1315 + ((sparkCycle + sp * 9) % 36)}
              r="4.5"
              fill="#fef08a"
              opacity={0.9 - ((sparkCycle + sp * 9) % 36) / 42}
            />
          ))}
        </g>

        {/* RIGHT HALF (X = 535..995): 33.000 LEMBARAN TITANIUM 0,38 MM TERSUSUN SEPERTI SISIK IKAN */}
        <g id="titaniumCladdingFishScales">
          <path
            d="M 535 765 C 765 785 955 1015 995 1700 L 535 1700 Z"
            fill="url(#titaniumScalePattern)"
            stroke="#334155"
            strokeWidth="5.5"
          />
          {/* Subtle Sculptural Curved Shadow Fold across Titanium Skin */}
          <path
            d="M 535 1010 Q 740 945 945 1230"
            fill="none"
            stroke="#f8fafc"
            strokeWidth="5"
            opacity="0.7"
          />
          <path
            d="M 535 1350 Q 750 1285 975 1530"
            fill="none"
            stroke="#64748b"
            strokeWidth="4"
            opacity="0.55"
          />
        </g>

        {/* 3. GROUND-ANCHORED TOWER CRANE HOISTING CURVED STEEL BEAM (Firmly grounded @ Y = 1700!) */}
        <g id="bilbaoTowerCrane">
          {/* Tall Yellow Lattice Mast firmly anchored on ground Y = 1700 */}
          <rect x="520" y="510" width="32" height="1190" fill="#ca8a04" stroke="#422006" strokeWidth="3.5" />
          {/* Horizontal Crane Jib Boom */}
          <polygon points="150,515 935,515 935,542 150,542" fill="#facc15" stroke="#422006" strokeWidth="3.5" />
          {/* Counterweight Block on Right */}
          <rect x="850" y="535" width="75" height="36" rx="4" fill="#475569" stroke="#0f172a" strokeWidth="3" />
          {/* Hoist Cable & Suspended Curved Steel Truss Segment on Left */}
          <line x1="275" y1="542" x2="275" y2={hoistY} stroke="#e2e8f0" strokeWidth="4" />
          <g transform={`translate(185, ${hoistY})`}>
            <path d="M 0 18 Q 90 -14 180 18 L 172 34 Q 90 4 8 34 Z" fill="#f59e0b" stroke="#0f172a" strokeWidth="3" />
          </g>
        </g>

        {/* Clean Material Callouts (Safely at Y = 455 & Y = 875, ZERO subtitle collision!) */}
        <g transform="translate(245, 455)">
          <rect x="-185" y="-28" width="370" height="58" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            RANGKA KISI BAJA 3D RUMIT
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#e2e8f0">
            Ribuan Balok Lengkung Unik Tak Seragam
          </text>
        </g>

        <g transform="translate(815, 650)">
          <rect x="-195" y="-30" width="390" height="62" rx="10" fill="rgba(15, 23, 42, 0.94)" stroke="#e2e8f0" strokeWidth="2.8" />
          <text x="0" y="-5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#ffffff">
            33.000 LEMBARAN TITANIUM 0,38 MM
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#fde68a">
            Tumpang Tindih Rapat Layaknya Sisik Ikan
          </text>
        </g>

        {/* 4. Construction Site Ground Base (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#0f172a" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#64748b" stroke="#1e293b" strokeWidth="2.5" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="REKAYASA STRUKTUR & KULIT FASAD"
          title="KISI BAJA 3D & 33.000 PANEL TITANIUM"
          chips={[
            { label: "Kerangka Dalam", value: "Kisi Baja 3D Non-Seragam", color: "#facc15" },
            { label: "Jumlah Panel", value: "33.000+ Lembar Titanium", color: "#38bdf8" },
            { label: "Ketebalan Panel", value: "Super Tipis 0,38 Milimeter", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Ironworkers & Titanium Cladding Team (scale 0.13..0.155) */}
      <BilbaoFigure x={135} footY={1708} scale={0.15} pose="lunge_action" face="determined" accessory="hard_hat" />
      <BilbaoFigure x={275} footY={1708} scale={0.15} pose="point_forward" face="confident" accessory="hard_hat" />
      <BilbaoFigure x={415} footY={1708} scale={0.145} pose="proud" face="determined" accessory="hard_hat" />
      <BilbaoFigure x={655} footY={1708} scale={0.145} pose="lunge_action" face="determined" accessory="hard_hat" flipX />
      <BilbaoFigure x={795} footY={1708} scale={0.15} pose="point_forward" face="confident" accessory="hard_hat" flipX />
      <BilbaoFigure x={935} footY={1708} scale={0.155} pose="proud" face="confident" accessory="hard_hat" flipX />
      {/* Ironworkers perched on steel structural shelf */}
      <BilbaoFigure x={245} footY={1488} scale={0.125} pose="lunge_action" face="determined" accessory="hard_hat" zIndex={30} />
      <BilbaoFigure x={785} footY={1488} scale={0.125} pose="point_forward" face="confident" accessory="hard_hat" flipX zIndex={30} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: PANTULAN CAHAYA DINAMIS & TAHAN KOROSI PESISIR ATLANTIK (1670..2007)
// ----------------------------------------------------------------------------
const Scene4CahayaAntiKorosi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Dynamic Sun Sweep shifting the titanium scales from Silver-Blue to Golden-Amber!
  const sunProgress = interpolate(frame, [0, 337], [0, 1], { extrapolateRight: "clamp" });
  const sunX = interpolate(sunProgress, [0, 1], [160, 920]);
  const sunY = 610 - Math.sin(sunProgress * Math.PI) * 120;

  // Coastal Atlantic rain mist drops beading harmlessly off the titanium facade
  const rainDrops = Array.from({ length: 26 }, (_, i) => {
    const rx = (i * 173 + 45) % 1040 + 20;
    const ry = ((i * 197 + frame * (22 + (i % 4) * 5)) % 1260) + 410;
    return { rx, ry };
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          {/* Shifting Coastal Atlantic Sky (Silver-Blue -> Golden Warmth) */}
          <linearGradient id="shiftingCoastalSky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="48%" stopColor={sunProgress > 0.5 ? "#9a3412" : "#0369a1"} />
            <stop offset="100%" stopColor={sunProgress > 0.5 ? "#f59e0b" : "#38bdf8"} />
          </linearGradient>

          <linearGradient id="dynamicTitaniumLeft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="50%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>

          <linearGradient id="dynamicTitaniumRight" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="45%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>

          <linearGradient id="atriumGlassGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        {/* 1. Shifting Basque Coastal Atmosphere */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#shiftingCoastalSky)" />

        {/* Arcing Dynamic Sun Tracking Across Sky */}
        <circle cx={sunX} cy={sunY} r="92" fill="#fef08a" opacity="0.28" />
        <circle cx={sunX} cy={sunY} r="44" fill="#fef9c3" />
        {/* Sunlight Reflection Rays Bouncing off Titanium Curves */}
        <line x1={sunX} y1={sunY + 46} x2="465" y2="965" stroke="#fef08a" strokeWidth="4" strokeDasharray="14 10" opacity="0.6" />
        <line x1={sunX} y1={sunY + 46} x2="725" y2="985" stroke="#fef08a" strokeWidth="4" strokeDasharray="14 10" opacity="0.6" />

        {/* 2. DYNAMIC COLOR-SHIFTING TITANIUM MUSEUM FACADE */}
        <GuggenheimSculpturalFacade
          baseY={1375}
          titaniumPrimary="url(#dynamicTitaniumLeft)"
          titaniumSecondary="url(#dynamicTitaniumRight)"
        />

        {/* Atlantic Coastal Raindrops & Protective Anti-Corrosion Barrier Glow */}
        <g id="atlanticRain" opacity="0.52">
          {rainDrops.map((d, i) => (
            <line
              key={`ar-${i}`}
              x1={d.rx}
              y1={d.ry}
              x2={d.rx - 10}
              y2={d.ry + 32}
              stroke="#bae6fd"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* Clean Scientific Badges (Well clear of Y = 1090..1185 subtitle!) */}
        <g transform="translate(540, 468)">
          <rect x="-265" y="-26" width="530" height="54" rx="12" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#facc15">
            ☀️ PANTULAN DINAMIS: PERAK BIRU → EMAS HANGAT
          </text>
        </g>

        <g transform="translate(540, 1465)">
          <rect x="-285" y="-28" width="570" height="58" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="-3" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
            🛡️ LAPISAN OKSIDA TITANIUM ALAMI • 0% KARAT
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#e2e8f0">
            Kebal Hujan Asam &amp; Uap Garam Iklim Pesisir Atlantik
          </text>
        </g>

        {/* 3. Waterfront Stone Promenade Base (Y = 1700..1920) */}
        <rect x="0" y="1700" width={VIDEO_WIDTH} height="220" fill="#0f172a" />
        <rect x="0" y="1692" width={VIDEO_WIDTH} height="20" fill="#64748b" stroke="#1e293b" strokeWidth="2.5" />

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="FISIKA MATERIAL & KETAHANAN IKLIM"
          title="TITANIUM DINAMIS & ANTI-KOROSI"
          chips={[
            { label: "Efek Cahaya", value: "Berubah Warna Ikuti Surya", color: "#facc15" },
            { label: "Ketahanan Alam", value: "Kebal Karat Pesisir Lembap", color: "#4ade80" },
            { label: "Bobot Material", value: "Ringan & Super Lentur", color: "#38bdf8" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Materials Scientists & Coastal Inspectors on Promenade */}
      <BilbaoFigure x={165} footY={1708} scale={0.15} pose="point_forward" face="confident" accessory="hard_hat" />
      <BilbaoFigure x={335} footY={1708} scale={0.15} pose="proud" face="confident" accessory="none" />
      <BilbaoFigure x={745} footY={1708} scale={0.15} pose="proud" face="confident" accessory="hard_hat" flipX />
      <BilbaoFigure x={915} footY={1708} scale={0.155} pose="point_forward" face="determined" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: PEMELIHARAAN PRESISI & IKON REVITALISASI BILBAO (2007..2401)
// ----------------------------------------------------------------------------
const Scene5PemeliharaanBilbao: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Modern Bilbao Electric Tram gliding smoothly FORWARD left -> right along waterfront boulevard!
  const tramX = interpolate(frame, [10, 340], [-420, 1280], { extrapolateRight: "clamp" });
  const wheelRot = (frame * 15) % 360;
  const sparklePulse = 0.5 + 0.5 * Math.sin(frame * 0.18);
  const cradleY = 865 + Math.sin(frame * 0.08) * 35;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="bilbaoSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="38%" stopColor="#9a3412" />
            <stop offset="76%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <linearGradient id="titaniumSilverGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="48%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>

          <linearGradient id="titaniumWarmGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>

          <linearGradient id="atriumGlassGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <linearGradient id="tramHeadlight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Radiant Golden Sunset over Bilbao */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1320" fill="url(#bilbaoSunsetSky)" />
        <circle cx="540" cy="795" r="145" fill="#fef08a" opacity="0.34" />

        {/* 2. GLEAMING PRESERVED GUGGENHEIM MUSEUM BILBAO */}
        <GuggenheimSculpturalFacade baseY={1315} />

        {/* Precision Non-Abrasive Cleaning Cradle & Laser Joint Scanner on Titanium Wall */}
        <g id="facadeMaintenanceCradle">
          <line x1="745" y1="765" x2="745" y2={cradleY} stroke="#e2e8f0" strokeWidth="2.5" />
          <line x1="815" y1="765" x2="815" y2={cradleY} stroke="#e2e8f0" strokeWidth="2.5" />
          <rect x="735" y={cradleY} width="90" height="32" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          {/* Gentle Cleaning Mist / Laser Inspection Beam */}
          <polygon points="735,905 680,875 680,935" fill="#38bdf8" opacity="0.25" transform={`translate(0, ${cradleY - 885})`} />
        </g>

        {/* Freshly Cleaned Titanium Sparkle Glints */}
        {[
          { cx: 345, cy: 965 },
          { cx: 525, cy: 865 },
          { cx: 715, cy: 980 },
          { cx: 855, cy: 1125 },
        ].map((sp, i) => (
          <g key={`bsp-${i}`} transform={`translate(${sp.cx}, ${sp.cy})`} opacity={sparklePulse}>
            <line x1="-13" y1="0" x2="13" y2="0" stroke="#fef9c3" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="0" y1="-13" x2="0" y2="13" stroke="#fef9c3" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        ))}

        {/* Stone Promenade & Reflecting Pool Wall */}
        <rect x="0" y="1315" width={VIDEO_WIDTH} height="380" fill="#cbd5e1" stroke="#475569" strokeWidth="3" />
        {/* Compact Conservation Status Pill (Cleanly above figures @ Y = 1405) */}
        <g transform="translate(540, 1405)">
          <rect x="-275" y="-26" width="550" height="54" rx="12" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
            ✨ PEMBERSIHAN NON-ABRASIF &amp; PEMANTAUAN SAMBUNGAN PANEL
          </text>
        </g>

        {/* 3. FOREGROUND BILBAO WATERFRONT TRAMWAY BOULEVARD (Y = 1695..1920) */}
        <rect x="0" y="1695" width={VIDEO_WIDTH} height="225" fill="#1e293b" />
        {/* Black-White Curb */}
        {Array.from({ length: 18 }).map((_, i) => (
          <rect key={`tcb-${i}`} x={i * 60} y="1690" width="60" height="16" fill={i % 2 === 0 ? "#f8fafc" : "#0f172a"} stroke="#334155" strokeWidth="1.5" />
        ))}
        {/* Steel Tram Rails Embedded in Boulevard */}
        <line x1="0" y1="1815" x2={VIDEO_WIDTH} y2="1815" stroke="#94a3b8" strokeWidth="6" />
        <line x1="0" y1="1835" x2={VIDEO_WIDTH} y2="1835" stroke="#94a3b8" strokeWidth="6" />

        {/* 4. SLEEK BILBAO ELECTRIC TRAM GLIDING FORWARD LEFT -> RIGHT */}
        <g id="bilbaoElectricTram" transform={`translate(${tramX}, 1705)`}>
          {/* Ground Shadow */}
          <ellipse cx="195" cy="116" rx="195" ry="12" fill="rgba(0,0,0,0.48)" />
          {/* Forward Headlight Cone (Right = Front Nose) */}
          <polygon points="382,66 540,34 540,104 382,86" fill="url(#tramHeadlight)" />
          {/* Sleek Green & Silver Bilbao Euskotren Tram Body (Facing Right!) */}
          <path
            d="M 14 96 L 14 28 Q 14 14 34 14 L 330 14 Q 368 14 388 54 L 392 96 Z"
            fill="#f8fafc"
            stroke="#1e293b"
            strokeWidth="3.5"
          />
          {/* Iconic Bilbao Tram Emerald Accent Stripe */}
          <rect x="16" y="72" width="372" height="18" fill="#15803d" />
          {/* Wide Panoramic Tram Windows */}
          {[36, 110, 184, 258].map((wx, i) => (
            <rect key={`tw-${i}`} x={wx} y="26" width="60" height="36" rx="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          ))}
          {/* Sloped Front Driver Windshield */}
          <polygon points="330,26 364,26 382,62 330,62" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          {/* Front Headlight & Rear Taillight */}
          <rect x="378" y="68" width="14" height="12" rx="3" fill="#fef08a" />
          <rect x="14" y="68" width="10" height="12" rx="2" fill="#ef4444" />
          {/* Forward Clockwise Rotating Tram Wheels */}
          {[82, 162, 248, 326].map((wx, i) => (
            <g key={`twh-${i}`} transform={`translate(${wx}, 98) rotate(${wheelRot})`}>
              <circle cx="0" cy="0" r="16" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3.5" />
              <line x1="-10" y1="0" x2="10" y2="0" stroke="#94a3b8" strokeWidth="2.5" />
            </g>
          ))}
        </g>

        {/* Top Educational Information Card (Z-TOP) */}
        <TimeForgeTopInfoCard
          category="KONSERVASI & WARISAN MODERN"
          title="PEMELIHARAAN PRESISI IKON BILBAO"
          chips={[
            { label: "Teknik Rawat", value: "Cuci Khusus Non-Abrasif", color: "#38bdf8" },
            { label: "Inspeksi Fasad", value: "Pantau Sambungan Panel", color: "#facc15" },
            { label: "Ikon Dunia", value: "Simbol Revitalisasi Kota", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Heritage Conservators & International Museum Visitors */}
      <BilbaoFigure x={140} footY={1690} scale={0.15} pose="point_forward" face="confident" accessory="hard_hat" />
      <BilbaoFigure x={295} footY={1690} scale={0.15} pose="proud" face="confident" accessory="none" />
      <BilbaoFigure x={450} footY={1690} scale={0.145} pose="proud" face="confident" accessory="none" />
      <BilbaoFigure x={645} footY={1690} scale={0.145} pose="point_forward" face="confident" accessory="none" flipX />
      <BilbaoFigure x={795} footY={1690} scale={0.15} pose="proud" face="confident" accessory="hard_hat" flipX />
      <BilbaoFigure x={940} footY={1690} scale={0.15} pose="point_forward" face="confident" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (TimeForge Style / The Architales)
// ----------------------------------------------------------------------------
export const GuggenheimBilbaoExplainer: React.FC = () => {
  return (
    <TimeForgeSceneShell
      narrationFile="audio/guggenheim_bilbao_narasi.mp3"
      subtitleWords={subtitlesData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="SPANYOL • ARSITEKTUR MODERN"
      badgeTitle="GUGGENHEIM BILBAO"
      bgmVolume={0.15}
      sfxLayer={
        <>
          {/* Scene 1: Iconic Bilbao waterfront reveal + river tour pass */}
          <SceneSfxCue from={25} sfx="stamp" volume={0.38} />
          <VehicleSfxCue from={150} kind="car_pass" durationInFrames={95} volume={0.3} />

          {/* Scene 2: CATIA aerospace CAD scan cue */}
          <SceneSfxCue from={SCENE_2_START + 25} sfx="stamp" volume={0.42} />

          {/* Scene 3: Active 3D steel lattice & titanium panel installation */}
          <SceneSfxCue from={SCENE_3_START + 20} sfx="construction" durationInFrames={140} volume={0.48} />
          <SceneSfxCue from={SCENE_3_START + 230} sfx="construction" durationInFrames={120} volume={0.42} />

          {/* Scene 4: Humid Atlantic coastal rain mist */}
          <SceneSfxCue from={SCENE_4_START + 20} sfx="rain" durationInFrames={250} volume={0.26} />

          {/* Scene 5: Modern Bilbao electric tram gliding along waterfront */}
          <VehicleSfxCue from={SCENE_5_START + 30} kind="car_pass" durationInFrames={105} volume={0.42} />
          <SceneSfxCue from={SCENE_5_START + 240} sfx="stamp" volume={0.36} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped cleanly in <Sequence> for exact local frame sync */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1SungaiNervion />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2CatiaAerospace />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3RangkaBajaTitanium />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4CahayaAntiKorosi />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5PemeliharaanBilbao />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
