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
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
  VehicleSfxCue,
} from "./components/timeforge/TimeForgeTemplates";
import type { KineticWord } from "./components/timeforge/KineticSubtitle";
import subtitleData from "../content/gedung-merdeka/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Exact scene boundaries derived from audio narration pauses
const SCENE_1_START = 0;
const SCENE_1_DUR = 511; // 0..511: Sociëteit Concordia 1895
const SCENE_2_START = 511;
const SCENE_2_DUR = 529; // 511..1040: Transformasi Art Deco Tropis 1926
const SCENE_3_START = 1040;
const SCENE_3_DUR = 444; // 1040..1484: Lantai Marmer Italia & Akustik Cikenhout
const SCENE_4_START = 1484;
const SCENE_4_DUR = 556; // 1484..2040: Renovasi Kilat Sukarno Jelang KAA 1955
const SCENE_5_START = 2040;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 2040..2551: Panggung Diplomasi Dunia & Museum KAA

// ----------------------------------------------------------------------------
// PROPORTIONAL HISTORICAL FIGURE (Stickman scale 0.14..0.165, real-world proportion)
// ----------------------------------------------------------------------------
const HistoricalFigure: React.FC<{
  x: number;
  footY?: number;
  scale?: number;
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  accessory?: "hard_hat" | "headband" | "none";
  flipX?: boolean;
  zIndex?: number;
}> = ({
  x,
  footY = 1710,
  scale = 0.155,
  pose = "proud",
  face = "confident",
  accessory = "none",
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
// VECTOR DRAWING: GEDUNG MERDEKA ART DECO FACADE (Jalan Asia Afrika, Bandung)
// ----------------------------------------------------------------------------
const GedungMerdekaArtDecoFacade: React.FC<{
  wireframe?: boolean;
  renovationStage?: number; // 0: 1895/Concordia, 1: 1926/1955 Art Deco, 2: Modern Museum
  flagWave?: number;
}> = ({ wireframe = false, renovationStage = 1, flagWave = 0 }) => {
  const wallFill = wireframe ? "none" : "#f8fafc";
  const wallStroke = wireframe ? "#38bdf8" : "#334155";
  const trimFill = wireframe ? "none" : "#e2e8f0";
  const glassFill = wireframe ? "none" : "#0284c7";
  const goldAccent = wireframe ? "#38bdf8" : "#facc15";

  return (
    <g id="gedungMerdekaFacade">
      {/* Distant Bandung Mountain Silhouette (Gunung Tangkuban Perahu) */}
      <path
        d="M 0 1020 Q 320 860 620 890 Q 860 910 1080 1000 L 1080 1520 L 0 1520 Z"
        fill="#1e293b"
        opacity="0.35"
      />

      {/* Street Trees & Vintage Streetlights along Jalan Asia Afrika */}
      {[60, 220, 860, 1020].map((lx, i) => (
        <g key={`lamp-${i}`} transform={`translate(${lx}, 1640)`}>
          {/* Cast-iron vintage lamppost */}
          <line x1="0" y1="0" x2="0" y2="-210" stroke="#334155" strokeWidth="4.5" />
          <line x1="-12" y1="0" x2="12" y2="0" stroke="#0f172a" strokeWidth="6" />
          <path d="M 0 -210 Q 15 -235 25 -225" fill="none" stroke="#334155" strokeWidth="3" />
          <circle cx="25" cy="-225" r="14" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
          <circle cx="25" cy="-225" r="26" fill="#fef08a" opacity="0.25" />
        </g>
      ))}

      {/* Main Base Plinth & Granite Entrance Steps (Y = 1480..1580) */}
      <rect x="50" y="1530" width="980" height="50" rx="4" fill={trimFill} stroke={wallStroke} strokeWidth="3.5" />
      <rect x="90" y="1495" width="900" height="35" rx="4" fill="#cbd5e1" stroke={wallStroke} strokeWidth="2.5" />
      <rect x="130" y="1465" width="820" height="30" rx="4" fill="#94a3b8" stroke={wallStroke} strokeWidth="2.5" />

      {/* Ground Floor Main Wall Body (Y = 1140..1465) */}
      <rect x="80" y="1140" width="920" height="330" rx="4" fill={wallFill} stroke={wallStroke} strokeWidth="4" />
      {/* Rusticated horizontal architectural grooves */}
      {[1190, 1250, 1310, 1370, 1430].map((gy, i) => (
        <line key={`groove-${i}`} x1="82" y1={gy} x2="998" y2={gy} stroke="#e2e8f0" strokeWidth="2.5" />
      ))}

      {/* Left Colonnade Windows (Jalan Asia Afrika wing) */}
      {[0, 1, 2].map((i) => (
        <g key={`l-win-${i}`} transform={`translate(${130 + i * 85}, 1200)`}>
          <rect x="0" y="0" width="55" height="190" rx="4" fill={glassFill} opacity={wireframe ? 0.3 : 0.85} stroke={wallStroke} strokeWidth="2" />
          <line x1="27" y1="0" x2="27" y2="190" stroke={wallStroke} strokeWidth="1.5" />
          <line x1="0" y1="65" x2="55" y2="65" stroke={wallStroke} strokeWidth="2" />
          <line x1="0" y1="130" x2="55" y2="130" stroke={wallStroke} strokeWidth="2" />
          {/* Louver transoms */}
          {[16, 32, 48].map((ly) => (
            <line key={`ll-${ly}`} x1="3" y1={ly} x2="52" y2={ly} stroke="#0f172a" strokeWidth="1.5" opacity="0.6" />
          ))}
        </g>
      ))}

      {/* Right Colonnade Windows (Jalan Braga wing) */}
      {[0, 1, 2].map((i) => (
        <g key={`r-win-${i}`} transform={`translate(${715 + i * 85}, 1200)`}>
          <rect x="0" y="0" width="55" height="190" rx="4" fill={glassFill} opacity={wireframe ? 0.3 : 0.85} stroke={wallStroke} strokeWidth="2" />
          <line x1="27" y1="0" x2="27" y2="190" stroke={wallStroke} strokeWidth="1.5" />
          <line x1="0" y1="65" x2="55" y2="65" stroke={wallStroke} strokeWidth="2" />
          <line x1="0" y1="130" x2="55" y2="130" stroke={wallStroke} strokeWidth="2" />
          {[16, 32, 48].map((ly) => (
            <line key={`rl-${ly}`} x1="3" y1={ly} x2="52" y2={ly} stroke="#0f172a" strokeWidth="1.5" opacity="0.6" />
          ))}
        </g>
      ))}

      {/* Upper Floor Wall & Symmetrical Windows (Y = 880..1140) */}
      <rect x="110" y="880" width="860" height="260" rx="4" fill={wallFill} stroke={wallStroke} strokeWidth="4" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={`up-win-${i}`} transform={`translate(${155 + i * 130}, 920)`}>
          <rect x="0" y="0" width="70" height="135" rx="3" fill={glassFill} opacity={wireframe ? 0.3 : 0.8} stroke={wallStroke} strokeWidth="2" />
          <line x1="35" y1="0" x2="35" y2="135" stroke={wallStroke} strokeWidth="1.5" />
          <line x1="0" y1="45" x2="70" y2="45" stroke={wallStroke} strokeWidth="1.5" />
          <line x1="0" y1="90" x2="70" y2="90" stroke={wallStroke} strokeWidth="1.5" />
        </g>
      ))}

      {/* Stepped Art Deco Roof Cornice along Wings */}
      <rect x="60" y="855" width="960" height="28" rx="4" fill={trimFill} stroke={wallStroke} strokeWidth="3" />
      <rect x="40" y="835" width="1000" height="22" rx="4" fill="#cbd5e1" stroke={wallStroke} strokeWidth="2.5" />

      {/* ================================================================== */}
      {/* ICONIC CENTRAL ART DECO CURVED CORNER ROTUNDA (Wolff Schoemaker)    */}
      {/* ================================================================== */}
      <g id="centerRotunda" transform="translate(390, 710)">
        {/* Upper Stepped Art Deco Pediment & Flag Spire */}
        <polygon points="150,-10 215,35 215,160 85,160 85,35" fill={trimFill} stroke={wallStroke} strokeWidth="3.5" />
        <rect x="105" y="45" width="90" height="115" rx="3" fill="#cbd5e1" stroke={wallStroke} strokeWidth="2" />

        {/* Central Flagpole */}
        <line x1="150" y1="-10" x2="150" y2="-120" stroke="#94a3b8" strokeWidth="4.5" />
        <circle cx="150" cy="-124" r="5" fill="#facc15" />
        {/* Indonesian National Flag */}
        <path
          d={`M 150 -120 Q 185 ${-125 + Math.sin(flagWave) * 6} 220 -120 L 220 -92 Q 185 ${-97 + Math.sin(flagWave) * 6} 150 -92 Z`}
          fill="#ef4444"
          stroke="#991b1b"
          strokeWidth="1.5"
        />
        <path
          d={`M 150 -92 Q 185 ${-97 + Math.sin(flagWave) * 6} 220 -92 L 220 -64 Q 185 ${-69 + Math.sin(flagWave) * 6} 150 -64 Z`}
          fill="#ffffff"
          stroke="#cbd5e1"
          strokeWidth="1.5"
        />

        {/* Cylindrical Main Drum Body */}
        <rect x="30" y="160" width="240" height="610" rx="8" fill={wallFill} stroke={wallStroke} strokeWidth="4" />

        {/* Vertical Art Deco Fins / Brise-Soleil Spanning Both Floors */}
        {[-60, -20, 20, 60].map((dx, i) => (
          <rect
            key={`fin-${i}`}
            x={150 + dx - 6}
            y="175"
            width="12"
            height="340"
            rx="3"
            fill={trimFill}
            stroke={wallStroke}
            strokeWidth="2"
          />
        ))}

        {/* AUTHENTIC EMBOSSED TYPOGRAPHY ON UPPER PARAPET (Y = 745..785, Clear of Subtitles) */}
        {renovationStage >= 1 && (
          <g transform="translate(150, 40)">
            <rect x="-135" y="-18" width="270" height="36" rx="6" fill="#0f172a" stroke={goldAccent} strokeWidth="2.5" />
            <text
              x="0"
              y="6"
              textAnchor="middle"
              fontFamily="Plus Jakarta Sans"
              fontSize="16"
              fontWeight="900"
              fill={goldAccent}
              letterSpacing="3"
            >
              GEDUNG MERDEKA
            </text>
          </g>
        )}

        {renovationStage === 0 && (
          <g transform="translate(150, 40)">
            <rect x="-140" y="-18" width="280" height="36" rx="6" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
            <text
              x="0"
              y="6"
              textAnchor="middle"
              fontFamily="Plus Jakarta Sans"
              fontSize="14"
              fontWeight="900"
              fill="#f1f5f9"
              letterSpacing="2"
            >
              SOCIËTEIT CONCORDIA
            </text>
          </g>
        )}

        {/* Famous Curved Cantilever Entrance Canopy (Luifel Melengkung Ikonik) */}
        <g id="curvedCanopy" transform="translate(0, 520)">
          <path
            d="M -30 20 Q 150 -15 330 20 L 320 50 Q 150 15 -20 50 Z"
            fill="#1e293b"
            stroke={wallStroke}
            strokeWidth="3.5"
          />
          {/* Canopy Warm Under-Glow */}
          <ellipse cx="150" cy="35" rx="140" ry="14" fill="#fef08a" opacity="0.35" />
        </g>

        {/* Grand Portico Glass Entrance Doors (Y = 580..760) */}
        <rect x="90" y="580" width="120" height="185" rx="4" fill="#0f172a" stroke={wallStroke} strokeWidth="3" />
        <rect x="100" y="595" width="46" height="165" rx="2" fill="#38bdf8" opacity="0.75" />
        <rect x="154" y="595" width="46" height="165" rx="2" fill="#38bdf8" opacity="0.75" />
        <line x1="150" y1="580" x2="150" y2="765" stroke="#facc15" strokeWidth="3" />
      </g>

      {/* KAA International Flagpoles along Jalan Asia Afrika (29 Participating Nations) */}
      {renovationStage >= 1 && (
        <g id="kaaFlagpoles">
          {[
            { x: 100, c1: "#ef4444", c2: "#ffffff" }, // Indonesia
            { x: 170, c1: "#ea580c", c2: "#16a34a" }, // India
            { x: 240, c1: "#dc2626", c2: "#0284c7" }, // Burma
            { x: 310, c1: "#059669", c2: "#ffffff" }, // Pakistan
            { x: 770, c1: "#d97706", c2: "#2563eb" }, // Ceylon / Sri Lanka
            { x: 840, c1: "#b91c1c", c2: "#facc15" }, // PR China
            { x: 910, c1: "#000000", c2: "#dc2626" }, // Egypt
            { x: 980, c1: "#16a34a", c2: "#facc15" }, // Ethiopia
          ].map((flg, idx) => {
            const wave = Math.sin(flagWave + idx * 0.75) * 5;
            return (
              <g key={`kaa-pole-${idx}`} transform={`translate(${flg.x}, 1550)`}>
                <line x1="0" y1="0" x2="0" y2="-360" stroke="#cbd5e1" strokeWidth="3.5" />
                <circle cx="0" cy="-364" r="4" fill="#facc15" />
                <path
                  d={`M 0 -360 Q 22 ${-365 + wave} 44 -360 L 44 -328 Q 22 ${-333 + wave} 0 -328 Z`}
                  fill={flg.c1}
                  stroke="rgba(0,0,0,0.2)"
                  strokeWidth="1"
                />
                <path
                  d={`M 0 -328 Q 22 ${-333 + wave} 44 -328 L 44 -308 Q 22 ${-313 + wave} 0 -308 Z`}
                  fill={flg.c2}
                  stroke="rgba(0,0,0,0.2)"
                  strokeWidth="1"
                />
              </g>
            );
          })}
        </g>
      )}

      {/* Streetscape: Jalan Asia Afrika Asphalt & Kanstin Curb (Y = 1640..1920) */}
      <rect x="0" y="1640" width="1080" height="280" fill="#1e293b" />
      {/* Kanstin (Black & White Striped Curb) */}
      <g id="curbKanstin">
        {Array.from({ length: 18 }).map((_, i) => (
          <rect
            key={`k-cb-${i}`}
            x={i * 60}
            y="1630"
            width="60"
            height="18"
            fill={i % 2 === 0 ? "#f8fafc" : "#0f172a"}
            stroke="#475569"
            strokeWidth="1"
          />
        ))}
      </g>
      {/* Dashed Road Markings */}
      {Array.from({ length: 6 }).map((_, i) => (
        <rect key={`rm-${i}`} x={i * 180 + 35} y="1770" width="90" height="12" rx="3" fill="#ffffff" opacity="0.35" />
      ))}
    </g>
  );
};

// ----------------------------------------------------------------------------
// VECTOR DRAWING: MAIN ASSEMBLY HALL INTERIOR (Marmer Italia & Kayu Cikenhout)
// ----------------------------------------------------------------------------
const MainAssemblyHallInterior: React.FC<{
  soundwaveProgress?: number;
  highlightAcoustics?: boolean;
}> = ({ soundwaveProgress = 0, highlightAcoustics = false }) => {
  return (
    <g id="mainHallInterior">
      {/* Deep Atmospheric Hall Background */}
      <rect x="0" y="440" width="1080" height="1240" fill="#0f172a" />

      {/* Ceiling & Acoustic Wood Baffles (Kayu Cikenhout / Jati Akustik) */}
      <g id="acousticCeiling">
        <polygon points="0,440 1080,440 920,680 160,680" fill="#451a03" stroke="#78350f" strokeWidth="3" />
        {/* Coffered Acoustic Baffle Slots */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line
            key={`cb-${i}`}
            x1={200 + i * 110}
            y1="460"
            x2={230 + i * 90}
            y2="660"
            stroke={highlightAcoustics ? "#facc15" : "#92400e"}
            strokeWidth={highlightAcoustics ? "4" : "3"}
            strokeDasharray={highlightAcoustics ? "8 4" : "none"}
          />
        ))}
        {/* Chandeliers hanging from acoustic ceiling */}
        {[300, 540, 780].map((cx, idx) => (
          <g key={`chnd-${idx}`} transform={`translate(${cx}, 680)`}>
            <line x1="0" y1="-80" x2="0" y2="0" stroke="#facc15" strokeWidth="2.5" />
            <polygon points="-25,0 25,0 0,30" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
            <circle cx="0" cy="12" r="16" fill="#fef08a" opacity="0.6" />
          </g>
        ))}
      </g>

      {/* Side Acoustic Wall Paneling (Panel Kayu Cikenhout Khusus Peredam Gema) */}
      <g id="cikenhoutWallPanels">
        {/* Left Wall */}
        <polygon points="0,440 160,680 160,1380 0,1460" fill="#291305" stroke="#78350f" strokeWidth="3" />
        {/* Right Wall */}
        <polygon points="1080,440 920,680 920,1380 1080,1460" fill="#291305" stroke="#78350f" strokeWidth="3" />
        {/* Slatted Wood Texture */}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={`slat-${i}`}>
            <line x1="25" y1={700 + i * 140} x2="145" y2={750 + i * 130} stroke={highlightAcoustics ? "#facc15" : "#5a2508"} strokeWidth="3" />
            <line x1="1055" y1={700 + i * 140} x2="935" y2={750 + i * 130} stroke={highlightAcoustics ? "#facc15" : "#5a2508"} strokeWidth="3" />
          </g>
        ))}
      </g>

      {/* Back Wall of Assembly Hall with Velvet Curtains & Indonesian Coat of Arms */}
      <rect x="160" y="680" width="760" height="660" fill="#1e1b4b" stroke="#312e81" strokeWidth="3" />
      <rect x="220" y="700" width="640" height="340" rx="10" fill="#831843" stroke="#9d174d" strokeWidth="4" />
      {/* Garuda Pancasila / KAA 1955 Emblem on Wall */}
      <circle cx="540" cy="780" r="48" fill="#facc15" stroke="#ca8a04" strokeWidth="3" />
      <polygon points="540,740 565,770 540,810 515,770" fill="#78350f" />
      <text x="540" y="855" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fef08a" letterSpacing="3">
        KONFERENSI ASIA AFRIKA 1955
      </text>

      {/* Central Podium & Speaker Stage */}
      <rect x="360" y="960" width="360" height="180" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="4" />
      {/* Speaker Rostrum */}
      <rect x="470" y="930" width="140" height="90" rx="6" fill="#451a03" stroke="#facc15" strokeWidth="2.5" />
      {/* Shure Vintage Ribbon Microphones on Rostrum */}
      <line x1="520" y1="930" x2="520" y2="895" stroke="#cbd5e1" strokeWidth="4" />
      <ellipse cx="520" cy="890" rx="8" ry="12" fill="#94a3b8" stroke="#334155" strokeWidth="2" />
      <line x1="560" y1="930" x2="560" y2="895" stroke="#cbd5e1" strokeWidth="4" />
      <ellipse cx="560" cy="890" rx="8" ry="12" fill="#94a3b8" stroke="#334155" strokeWidth="2" />

      {/* GLEAMING ITALIAN IMPORTED MARBLE FLOOR (Lantai Marmer Italia Mengkilap) */}
      <g id="italianMarbleFloor">
        {/* Polished Marble Ground Plane */}
        <polygon points="0,1460 160,1340 920,1340 1080,1460 1080,1880 0,1880" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="3" />
        {/* Geometric Checkerboard / Grid Tile Lines in Perspective */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <line
            key={`mg-${i}`}
            x1={i * 154}
            y1="1880"
            x2={160 + i * 95}
            y2="1340"
            stroke="#cbd5e1"
            strokeWidth="2"
          />
        ))}
        {[1390, 1450, 1530, 1630, 1750].map((my, idx) => (
          <line key={`mh-${idx}`} x1="0" y1={my} x2="1080" y2={my} stroke="#cbd5e1" strokeWidth="2" />
        ))}
        {/* High Gloss Specular Reflection (Pantulan Cahaya Lampu di Marmer Italia) */}
        <ellipse cx="340" cy="1540" rx="90" ry="14" fill="#ffffff" opacity="0.5" />
        <ellipse cx="540" cy="1510" rx="130" ry="18" fill="#ffffff" opacity="0.65" />
        <ellipse cx="740" cy="1540" rx="90" ry="14" fill="#ffffff" opacity="0.5" />
      </g>

      {/* Dynamic Sound Propagation Waves (Simulasi Akustik Cikenhout Tanpa Distorsi) */}
      {soundwaveProgress > 0 && (
        <g id="acousticSoundwaves">
          {[1, 2, 3].map((ring) => {
            const rad = soundwaveProgress * 180 * ring;
            const op = Math.max(0, 1 - (rad / 520));
            return (
              <ellipse
                key={`sw-${ring}`}
                cx="540"
                cy="890"
                rx={rad * 1.5}
                ry={rad * 0.9}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="4"
                opacity={op}
                strokeDasharray="10 6"
              />
            );
          })}
        </g>
      )}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: AWAL MULA SOCIËTEIT CONCORDIA 1895 (0..511)
// ----------------------------------------------------------------------------
const Scene1SocieteitConcordia: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Sepia tone transition to daylight
  const vintageSepia = interpolate(frame, [0, 60], [0.85, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ filter: `sepia(${vintageSepia})` }}>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        {/* Morning Parahyangan Sky & Distant Mount Tangkuban Perahu Silhouette */}
        <defs>
          <linearGradient id="bandungSky1895" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="45%" stopColor="#1e293b" />
            <stop offset="75%" stopColor="#78350f" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#bandungSky1895)" />

        {/* Tangkuban Perahu Mountain Ridge */}
        <path d="M 0 980 Q 280 840 540 850 Q 820 860 1080 960 L 1080 1480 L 0 1480 Z" fill="#334155" opacity="0.5" />

        {/* Gedung Awal Sociëteit Concordia (1895 Colonial Predecessor) */}
        <GedungMerdekaArtDecoFacade wireframe={false} renovationStage={0} flagWave={frame * 0.1} />

        {/* 1895 Groote Postweg Vintage Street Signpost on Sidewalk */}
        <g transform="translate(45, 1430)">
          <line x1="0" y1="0" x2="0" y2="200" stroke="#334155" strokeWidth="4.5" />
          <line x1="-10" y1="200" x2="10" y2="200" stroke="#0f172a" strokeWidth="5" />
          <path d="M 0 25 Q 30 10 65 18" fill="none" stroke="#334155" strokeWidth="3" />
          <rect x="15" y="8" width="135" height="42" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
          <text x="82" y="25" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="10" fontWeight="900" fill="#fef08a" letterSpacing="1.5">
            GROOTE POSTWEG
          </text>
          <text x="82" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="8.5" fontWeight="800" fill="#94a3b8">
            BANDOENG • 1895
          </text>
        </g>

        <TimeForgeTopInfoCard
          category="SEJARAH & ASAL-USUL"
          title="SOCIËTEIT CONCORDIA 1895"
          chips={[
            { label: "Tahun Berdiri", value: "1895 (131 Tahun Lalu)", color: "#facc15" },
            { label: "Fungsi Awal", value: "Klub Sosial Elite Teh", color: "#38bdf8" },
            { label: "Lokasi", value: "Groote Postweg Bandung", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Proportional Colonial Figures: Dutch Tea Planters & Local Sundanese Citizens */}
      <HistoricalFigure x={330} footY={1650} scale={0.16} pose="proud" face="confident" accessory="none" />
      <HistoricalFigure x={450} footY={1650} scale={0.155} pose="point_forward" face="confident" accessory="none" flipX />
      <HistoricalFigure x={630} footY={1650} scale={0.155} pose="proud" face="confident" accessory="none" />
      <HistoricalFigure x={760} footY={1650} scale={0.15} pose="point_forward" face="confident" accessory="none" flipX />
      {/* Background Figures on Steps */}
      <HistoricalFigure x={240} footY={1530} scale={0.13} pose="proud" face="confident" accessory="none" />
      <HistoricalFigure x={870} footY={1530} scale={0.135} pose="point_forward" face="confident" accessory="none" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: TRANSFORMASI ART DECO TROPIS 1926 (511..1040)
// ----------------------------------------------------------------------------
const Scene2ArtDecoTropis1926: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Blueprint grid sweep animation
  const gridAlpha = interpolate(frame, [0, 80], [0.8, 0.25], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        {/* Architect Blueprint Grid Backdrop */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="#0b132b" />
        <g opacity={gridAlpha}>
          {Array.from({ length: 27 }).map((_, i) => (
            <line key={`bg-v-${i}`} x1={i * 40} y1="0" x2={i * 40} y2={VIDEO_HEIGHT} stroke="#1e3a8a" strokeWidth="1" />
          ))}
          {Array.from({ length: 48 }).map((_, i) => (
            <line key={`bg-h-${i}`} x1="0" y1={i * 40} x2={VIDEO_WIDTH} y2={i * 40} stroke="#1e3a8a" strokeWidth="1" />
          ))}
        </g>

        {/* Rising Art Deco Facade */}
        <GedungMerdekaArtDecoFacade wireframe={false} renovationStage={1} flagWave={frame * 0.12} />

        <TimeForgeTopInfoCard
          category="TRANSFORMASI ARSITEKTUR"
          title="MAHAKARYA ART DECO TROPIS 1926"
          chips={[
            { label: "Arsitek Utama", value: "C.P. Wolff Schoemaker", color: "#facc15" },
            { label: "Gaya Desain", value: "Art Deco Tropis Lengkung", color: "#38bdf8" },
            { label: "Inovasi Fasad", value: "Kanopi & Kisi Ventilasi", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Architect Wolff Schoemaker & Engineers Inspecting Construction */}
      <HistoricalFigure x={310} footY={1650} scale={0.165} pose="point_forward" face="determined" accessory="hard_hat" />
      <HistoricalFigure x={450} footY={1650} scale={0.155} pose="proud" face="confident" accessory="none" />
      <HistoricalFigure x={620} footY={1650} scale={0.155} pose="lunge_action" face="determined" accessory="hard_hat" flipX />
      <HistoricalFigure x={770} footY={1650} scale={0.15} pose="proud" face="confident" accessory="hard_hat" flipX />
      {/* Background Workers on Scaffold Steps */}
      <HistoricalFigure x={200} footY={1530} scale={0.13} pose="lunge_action" face="determined" accessory="headband" />
      <HistoricalFigure x={880} footY={1530} scale={0.13} pose="point_forward" face="determined" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// FOREGROUND DELEGATE DESKS (Natural Occlusion: covers delegates' legs & lower body)
// ----------------------------------------------------------------------------
const DelegateDesksFront: React.FC = () => {
  return (
    <g id="delegateTablesForeground">
      {/* Left Block: India & Indonesia Desks (X = 90..460) */}
      <g id="desksLeftRow">
        {/* Modesty Panel (Solid wood covering legs down to floor) */}
        <polygon points="90,1190 460,1190 460,1360 90,1360" fill="#78350f" stroke="#451a03" strokeWidth="3" />
        {/* Panel Groove Lines */}
        <line x1="275" y1="1190" x2="275" y2="1360" stroke="#451a03" strokeWidth="2.5" />
        {/* Green Baize Tabletop Surface */}
        <polygon points="80,1170 470,1170 460,1210 90,1210" fill="#15803d" stroke="#14532d" strokeWidth="3" />
        {/* Country Placards */}
        <rect x="155" y="1225" width="90" height="25" rx="3" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
        <text x="200" y="1242" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#0f172a">
          INDIA
        </text>
        <rect x="315" y="1225" width="105" height="25" rx="3" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
        <text x="367" y="1242" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11.5" fontWeight="900" fill="#0f172a">
          INDONESIA
        </text>
      </g>

      {/* Right Block: Burma & Egypt Desks (X = 620..990) */}
      <g id="desksRightRow">
        {/* Modesty Panel */}
        <polygon points="620,1190 990,1190 990,1360 620,1360" fill="#78350f" stroke="#451a03" strokeWidth="3" />
        <line x1="805" y1="1190" x2="805" y2="1360" stroke="#451a03" strokeWidth="2.5" />
        {/* Green Baize Tabletop Surface */}
        <polygon points="610,1170 1000,1170 990,1210 620,1210" fill="#15803d" stroke="#14532d" strokeWidth="3" />
        {/* Country Placards */}
        <rect x="675" y="1225" width="90" height="25" rx="3" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
        <text x="720" y="1242" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#0f172a">
          BURMA
        </text>
        <rect x="835" y="1225" width="90" height="25" rx="3" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
        <text x="880" y="1242" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#0f172a">
          EGYPT
        </text>
      </g>
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: LANTAI MARMER ITALIA & AKUSTIK KAYU CIKENHOUT (1040..1484)
// ----------------------------------------------------------------------------
const Scene3LantaiMarmerAkustik: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Soundwave cycle
  const waveProg = ((frame % 90) / 90);

  return (
    <AbsoluteFill>
      {/* Layer 1 (Z: 10): Hall Interior Backdrop, Acoustics, Podium, Marble Floor */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 10 }}>
        <MainAssemblyHallInterior soundwaveProgress={waveProg} highlightAcoustics={true} />
      </svg>

      {/* Layer 2 (Z: 20): Delegates seated behind tables (Split by central aisle) */}
      <HistoricalFigure x={200} footY={1340} scale={0.135} pose="proud" face="confident" accessory="none" zIndex={20} />
      <HistoricalFigure x={365} footY={1340} scale={0.135} pose="point_forward" face="confident" accessory="none" zIndex={20} />
      <HistoricalFigure x={715} footY={1340} scale={0.135} pose="proud" face="confident" accessory="none" flipX zIndex={20} />
      <HistoricalFigure x={880} footY={1340} scale={0.135} pose="proud" face="confident" accessory="none" flipX zIndex={20} />

      {/* Layer 3 (Z: 30): Foreground Desks with Modesty Panel - Naturally Occludes Delegates' Legs */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DelegateDesksFront />
      </svg>

      {/* Layer 4 (Z: 40): Foreground Sound Engineer & Marble Craftsman */}
      <HistoricalFigure x={320} footY={1650} scale={0.16} pose="lunge_action" face="determined" accessory="hard_hat" zIndex={40} />
      <HistoricalFigure x={760} footY={1650} scale={0.16} pose="proud" face="confident" accessory="headband" flipX zIndex={40} />

      {/* Layer 5 (Z: 50): Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 50, pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="MATERIAL & REKAYASA AKUSTIK"
          title="MARMER ITALIA & KAYU CIKENHOUT"
          chips={[
            { label: "Lantai Aula", value: "Marmer Impor Asli Italia", color: "#facc15" },
            { label: "Peredam Gema", value: "Panel Kayu Cikenhout", color: "#38bdf8" },
            { label: "Kualitas Suara", value: "Jernih Tanpa Distorsi", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: RENOVASI KILAT SUKARNO JELANG KAA 1955 (1484..2040)
// ----------------------------------------------------------------------------
const Scene4RenovasiKilat1955: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        {/* Sky with golden evening dramatic lighting */}
        <defs>
          <linearGradient id="kaaRushSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="50%" stopColor="#312e81" />
            <stop offset="85%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#kaaRushSky)" />

        {/* Facade with new "GEDUNG MERDEKA" lettering & KAA flagpoles */}
        <GedungMerdekaArtDecoFacade wireframe={false} renovationStage={1} flagWave={frame * 0.15} />

        <TimeForgeTopInfoCard
          category="RENOVASI KILAT NASIONAL"
          title="PERINTAH SUKARNO JELANG KAA 1955"
          chips={[
            { label: "Instruksi", value: "Presiden RI Sukarno", color: "#facc15" },
            { label: "Durasi Kerja", value: "Kilat Beberapa Minggu", color: "#ef4444" },
            { label: "Tenaga Ahli", value: "Ribuan Perajin Bandung", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* President Sukarno Inspiring the Multi-Layered Rush Renovation Crew */}
      <HistoricalFigure x={350} footY={1650} scale={0.168} pose="point_forward" face="confident" accessory="none" />
      <HistoricalFigure x={480} footY={1650} scale={0.155} pose="proud" face="confident" accessory="none" />
      <HistoricalFigure x={640} footY={1650} scale={0.155} pose="lunge_action" face="determined" accessory="headband" />
      <HistoricalFigure x={780} footY={1650} scale={0.15} pose="point_forward" face="determined" accessory="hard_hat" flipX />
      {/* Background Craftsmen on Steps */}
      <HistoricalFigure x={210} footY={1530} scale={0.13} pose="lunge_action" face="determined" accessory="headband" />
      <HistoricalFigure x={870} footY={1530} scale={0.13} pose="lunge_action" face="determined" accessory="hard_hat" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: PANGGUNG SEJARAH DUNIA & MUSEUM KAA (2040..2551)
// ----------------------------------------------------------------------------
const Scene5PanggungSejarahMuseum: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Camera slow cinematic zoom in
  const zoomScale = interpolate(frame, [0, 511], [1.0, 1.05], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ transform: `scale(${zoomScale})`, transformOrigin: "center 75%" }}>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        {/* Bright Sunny Modern Day Bandung Sky */}
        <defs>
          <linearGradient id="modernBandungSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="85%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#modernBandungSky)" />

        {/* Gedung Merdeka in its Fully Preserved Splendor */}
        <GedungMerdekaArtDecoFacade wireframe={false} renovationStage={2} flagWave={frame * 0.12} />

        <TimeForgeTopInfoCard
          category="WARISAN DIPLOMASI DUNIA"
          title="MUSEUM KAA & CAGAR BUDAYA ABADI"
          chips={[
            { label: "Warisan Sejarah", value: "Dasa Sila Bandung 1955", color: "#facc15" },
            { label: "Dampak Global", value: "Kemerdekaan Asia-Afrika", color: "#38bdf8" },
            { label: "Status Cagar", value: "Museum Konferensi Asia Afrika", color: "#4ade80" },
          ]}
          popScale={infoPop}
        />
      </svg>

      {/* Diplomatic Figures & Museum Visitors in Front of Gedung Merdeka */}
      <HistoricalFigure x={260} footY={1650} scale={0.16} pose="proud" face="confident" accessory="none" />
      <HistoricalFigure x={400} footY={1650} scale={0.165} pose="point_forward" face="confident" accessory="none" />
      <HistoricalFigure x={680} footY={1650} scale={0.165} pose="proud" face="confident" accessory="none" flipX />
      <HistoricalFigure x={820} footY={1650} scale={0.16} pose="point_forward" face="confident" accessory="none" flipX />
      {/* Background Citizens */}
      <HistoricalFigure x={150} footY={1530} scale={0.135} pose="proud" face="confident" accessory="none" />
      <HistoricalFigure x={930} footY={1530} scale={0.135} pose="point_forward" face="confident" accessory="none" flipX />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MASTER EXPORTED COMPOSITION: GEDUNG MERDEKA EXPLAINER
// ----------------------------------------------------------------------------
export const GedungMerdekaExplainer: React.FC = () => {
  const words = subtitleData.words as KineticWord[];

  return (
    <TimeForgeSceneShell
      narrationFile="audio/gedung_merdeka_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="INDONESIA • BANDUNG"
      badgeTitle="GEDUNG MERDEKA (KAA 1955)"
      bgmVolume={0.14}
      sfxLayer={
        <>
          {/* Construction SFX in Scene 2 & Scene 4 */}
          <SceneSfxCue from={SCENE_2_START + 30} sfx="construction" />
          <SceneSfxCue from={SCENE_4_START + 25} sfx="construction" />

          {/* Stamp / Gavel SFX in Scene 3 & Scene 5 */}
          <SceneSfxCue from={SCENE_3_START + 20} sfx="stamp" />
          <SceneSfxCue from={SCENE_5_START + 20} sfx="stamp" />

          {/* Vehicle passing SFX on Jalan Asia Afrika */}
          <VehicleSfxCue from={SCENE_1_START + 40} kind="car_pass" />
          <VehicleSfxCue from={SCENE_5_START + 120} kind="car_pass" />
        </>
      }
    >
      {/* SCENE 1: Asal-usul Sociëteit Concordia 1895 */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1SocieteitConcordia />
      </Sequence>

      {/* SCENE 2: Perombakan Total Art Deco Tropis 1926 */}
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2ArtDecoTropis1926 />
      </Sequence>

      {/* SCENE 3: Lantai Marmer Italia & Akustik Kayu Cikenhout */}
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3LantaiMarmerAkustik />
      </Sequence>

      {/* SCENE 4: Renovasi Kilat Menjelang KAA 1955 */}
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4RenovasiKilat1955 />
      </Sequence>

      {/* SCENE 5: Panggung Sejarah Dunia & Museum KAA Abadi */}
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5PanggungSejarahMuseum />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
