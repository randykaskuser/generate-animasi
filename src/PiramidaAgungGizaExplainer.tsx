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
} from "./components/timeforge/TimeForgeTemplates";
import type { KineticWord } from "./components/timeforge/KineticSubtitle";
import subtitleData from "../content/piramida-giza/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 324; // 0..324
const SCENE_2_START = 324;
const SCENE_2_DUR = 334; // 324..658
const SCENE_3_START = 658;
const SCENE_3_DUR = 328; // 658..986
const SCENE_4_START = 986;
const SCENE_4_DUR = 329; // 986..1315
const SCENE_5_START = 1315;
const SCENE_5_DUR = 332; // 1315..1647
const SCENE_6_START = 1647;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1647..2006

// ----------------------------------------------------------------------------
// PROPORTIONAL HUMAN FIGURE WRAPPER (1000x1600 Stickman -> scale 0.135..0.15)
// ----------------------------------------------------------------------------
const GizaFigure: React.FC<{
  x: number;
  footY?: number;
  scale?: number;
  accessory?: "headband" | "hard_hat" | "none";
  pose?: "proud" | "point_forward" | "shocked" | "lunge_action";
  face?: "confident" | "determined" | "shocked";
  flipX?: boolean;
}> = ({
  x,
  footY = 1710,
  scale = 0.145,
  accessory = "none",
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
// SHARED GIZA DESERT TWILIGHT BACKDROP & LIMESTONE PLATEAU FLOOR (Y >= 1705)
// ----------------------------------------------------------------------------
const GizaDesertBackdrop: React.FC<{
  cosmicNight?: boolean;
  showSecondaryPyramids?: boolean;
}> = ({ cosmicNight = false, showSecondaryPyramids = true }) => (
  <g>
    <defs>
      <linearGradient id="gzSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#090d16" />
        <stop offset="55%" stopColor={cosmicNight ? "#0f172a" : "#22181c"} />
        <stop offset="100%" stopColor={cosmicNight ? "#1e293b" : "#78350f"} />
      </linearGradient>
      <linearGradient id="gzSunFace" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fde047" />
        <stop offset="55%" stopColor="#d97706" />
        <stop offset="100%" stopColor="#92400e" />
      </linearGradient>
      <linearGradient id="gzShadeFace" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#92400e" />
        <stop offset="100%" stopColor="#451a03" />
      </linearGradient>
    </defs>

    {/* Desert Twilight Sky */}
    <rect x="0" y="0" width="1080" height="1705" fill="url(#gzSky)" />

    {/* Engineering Elevation Gridlines */}
    {Array.from({ length: 10 }).map((_, idx) => (
      <line
        key={`gzvg-${idx}`}
        x1={idx * 108}
        y1="0"
        x2={idx * 108}
        y2="1705"
        stroke="rgba(250, 204, 21, 0.05)"
        strokeWidth="1.5"
      />
    ))}
    {Array.from({ length: 14 }).map((_, idx) => (
      <line
        key={`gzhg-${idx}`}
        x1="0"
        y1={idx * 120}
        x2="1080"
        y2={idx * 120}
        stroke="rgba(250, 204, 21, 0.05)"
        strokeWidth="1.5"
      />
    ))}

    {/* Distant Secondary Giza Pyramids (Khafre & Menkaure) & Desert Dunes */}
    {showSecondaryPyramids && (
      <g opacity="0.52">
        <polygon points="-35,1705 145,1275 325,1705" fill="#78350f" />
        <polygon points="825,1705 955,1415 1095,1705" fill="#78350f" />
      </g>
    )}
    <path
      d="M 0 1635 Q 240 1595 540 1645 T 1080 1625 L 1080 1705 L 0 1705 Z"
      fill="#451a03"
      opacity="0.72"
    />

    {/* Compact Giza Limestone Sand Floor (Y = 1705..1920) */}
    <rect x="0" y="1705" width="1080" height="215" fill="#1c1917" />
    {Array.from({ length: 12 }, (_, i) => (
      <line
        key={`gzt-${i}`}
        x1={i * 95}
        y1="1705"
        x2={i * 95 - 30}
        y2="1920"
        stroke="rgba(251, 191, 36, 0.09)"
        strokeWidth="2"
      />
    ))}
    <line x1="0" y1="1705" x2="1080" y2="1705" stroke="#f59e0b" strokeWidth="3.5" />
  </g>
);

// ----------------------------------------------------------------------------
// REAL-LIFE GREAT PYRAMID OF KHUFU (3D DUAL-FACE STEPPED LIMESTONE + INTERIOR)
// ----------------------------------------------------------------------------
const GreatPyramidMonument: React.FC<{
  cx?: number;
  baseY?: number;
  scale?: number;
  cutawayInterior?: boolean;
  highlightHiddenVoid?: boolean;
}> = ({
  cx = 540,
  baseY = 1705,
  scale = 1,
  cutawayInterior = false,
  highlightHiddenVoid = false,
}) => (
  <g transform={`translate(${cx}, ${baseY}) scale(${scale})`}>
    {/* Left Sunlit Golden-Ochre Face */}
    <polygon
      points="-435,0 0,-1065 115,0"
      fill="url(#gzSunFace)"
      stroke="#451a03"
      strokeWidth="4"
    />
    {/* Right Shaded Desert Limestone Face */}
    <polygon
      points="115,0 0,-1065 445,0"
      fill="url(#gzShadeFace)"
      stroke="#451a03"
      strokeWidth="4"
    />

    {/* Subtle Horizontal Stone Block Courses */}
    {Array.from({ length: 14 }, (_, i) => {
      const frac = (i + 1) / 15;
      const y = -1065 * (1 - frac);
      const lx = -435 * (1 - frac);
      const mx = 115 * (1 - frac);
      const rx = 445 * (1 - frac);
      return (
        <g key={`crs-${i}`} opacity="0.28">
          <line x1={lx} y1={y} x2={mx} y2={y} stroke="#451a03" strokeWidth="2.5" />
          <line x1={mx} y1={y} x2={rx} y2={y} stroke="#1c1917" strokeWidth="2.5" />
        </g>
      );
    })}

    {/* White Polished Tura Limestone Apex Cap Hint (Pyramidion) */}
    <polygon points="-44,-958 0,-1065 12,-958" fill="#fef3c7" opacity="0.88" />
    <polygon points="12,-958 0,-1065 45,-958" fill="#cbd5e1" opacity="0.72" />

    {/* Optional Interior Engineering Cutaway (Grand Gallery, King's Chamber & Hidden Void) */}
    {cutawayInterior && (
      <g>
        {/* Ascending Passage & Grand Gallery */}
        <polygon points="-240,-145 -65,-335 -48,-315 -225,-125" fill="#0f172a" stroke="#facc15" strokeWidth="2.5" />
        {/* Queen's Chamber */}
        <rect x="-20" y="-235" width="70" height="58" fill="#0f172a" stroke="#facc15" strokeWidth="2.5" />
        {/* King's Chamber + Granitic Relieving Chambers Stack */}
        <rect x="-55" y="-445" width="95" height="115" fill="#090d16" stroke="#fb923c" strokeWidth="3" />
        <polygon points="-62,-445 -7.5,-485 47,-445" fill="#0f172a" stroke="#fb923c" strokeWidth="2.5" />
        <text x="-7" y="-365" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fde047">
          RUANG RAJA
        </text>

        {/* ScanPyramids Big Void Hidden Chamber Revealed by Cosmic Muon Rays */}
        {highlightHiddenVoid && (
          <g>
            <polygon
              points="-185,-525 145,-525 135,-575 -175,-575"
              fill="rgba(56, 189, 248, 0.35)"
              stroke="#38bdf8"
              strokeWidth="4"
            />
            <text x="-20" y="-544" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#e0f2fe">
              RONGGA TERSEMBUNYI (MUON)
            </text>
          </g>
        )}
      </g>
    )}
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: REKOR 146,6 METER SELAMA > 3.800 TAHUN DI GURUN GIZA
// ----------------------------------------------------------------------------
const Scene1GreatPyramidHeightRecord: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed card pop-in so CoverBadge frames 0..57 stay clean desert sky
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const rulerProg = interpolate(frame, [62, 185], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heightPx = 1045 * rulerProg;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <GizaDesertBackdrop />
        <GreatPyramidMonument cx={495} baseY={1705} scale={0.98} />

        {/* Live 146.6-Meter Dimension Calliper */}
        <g opacity={rulerProg > 0.05 ? 1 : 0}>
          <line
            x1="835"
            y1="1705"
            x2="835"
            y2={1705 - heightPx}
            stroke="#facc15"
            strokeWidth="4"
            strokeDasharray="10 6"
          />
          <line x1="815" y1="1705" x2="855" y2="1705" stroke="#facc15" strokeWidth="4" />
          <line x1="815" y1={1705 - heightPx} x2="855" y2={1705 - heightPx} stroke="#facc15" strokeWidth="4" />
          <rect x="755" y={1705 - heightPx / 2 - 42} width="260" height="84" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="885" y={1705 - heightPx / 2 - 8} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#94a3b8">
            TINGGI ASLI PIRAMIDA
          </text>
          <text x="885" y={1705 - heightPx / 2 + 24} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#facc15">
            {(146.6 * rulerProg).toFixed(1)} METER
          </text>
        </g>
      </svg>

      {/* Proportional Desert Historians / Surveyors */}
      <GizaFigure x={165} scale={0.14} pose="point_forward" />
      <GizaFigure x={925} scale={0.14} pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <TimeForgeTopInfoCard
            category="KEAJAIBAN DUNIA KUNO"
            title="PIRAMIDA AGUNG GIZA (MESIR)"
            chips={[
              { label: "DIBANGUN", value: "±2560 SM (Firaun Khufu)" },
              { label: "TINGGI AWAL", value: "146,6 Meter", color: "#facc15" },
              { label: "REKOR DUNIA", value: "Tertinggi > 3.800 Tahun", color: "#4ade80" },
            ]}
            accentColor="#facc15"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: 2560 SM — 2,3 JUTA BALOK BATU KAPUR & GRANIT PRESISI TINGGI
// ----------------------------------------------------------------------------
const Scene2KhufuMillionsOfBlocks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const layerCount = Math.min(7, Math.floor(interpolate(frame, [15, 240], [2, 8], { extrapolateRight: "clamp" })));
  const blockCountM = interpolate(frame, [15, 240], [0.4, 2.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <GizaDesertBackdrop />

        {/* Stepped Masonry Courses Rising in Open Giza Desert Yard */}
        <g transform="translate(540, 1705)">
          {Array.from({ length: layerCount }, (_, row) => {
            const width = 760 - row * 82;
            const y = -(row + 1) * 72;
            return (
              <g key={`lyr-${row}`}>
                <rect
                  x={-width / 2}
                  y={y}
                  width={width}
                  height="70"
                  fill={row % 2 === 0 ? "#d97706" : "#b45309"}
                  stroke="#451a03"
                  strokeWidth="3.5"
                />
                {Array.from({ length: Math.max(2, Math.floor(width / 95)) }, (_, c) => (
                  <line
                    key={`blk-${row}-${c}`}
                    x1={-width / 2 + (c + 1) * (width / Math.max(2, Math.floor(width / 95)))}
                    y1={y}
                    x2={-width / 2 + (c + 1) * (width / Math.max(2, Math.floor(width / 95)))}
                    y2={y + 70}
                    stroke="#78350f"
                    strokeWidth="2.5"
                  />
                ))}
              </g>
            );
          })}
        </g>

        {/* Material Specification Placard Hovering Over Quarry Yard */}
        <g transform="translate(540, 625)">
          <rect x="-365" y="0" width="730" height="175" rx="18" fill="rgba(15, 23, 42, 0.92)" stroke="#fb923c" strokeWidth="3.5" />
          <text x="0" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
            SKALA EKSTREM KONSTRUKSI FIRAUN KHUFU (2560 SM)
          </text>
          <text x="0" y="98" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="34" fontWeight="900" fill="#ffffff">
            ± {blockCountM.toFixed(1)} Juta Balok Batu
          </text>
          <text x="0" y="142" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#cbd5e1">
            Batu Kapur Lokal, Batu Kapur Putih Tura &amp; Granit Aswan
          </text>
        </g>
      </svg>

      <GizaFigure x={125} scale={0.145} accessory="headband" pose="point_forward" />
      <GizaFigure x={955} scale={0.145} accessory="headband" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="SEJARAH & SKALA PROYEK"
          title="2,3 JUTA BALOK BATU KAPUR & GRANIT"
          chips={[
            { label: "ERA PEMERINTAHAN", value: "Firaun Khufu (±2560 SM)" },
            { label: "VOLUME BALOK", value: "2,3 Juta Blok Raksasa", color: "#fb923c" },
            { label: "PRESISI PASANG", value: "Celah Milimeter Antarbatu", color: "#4ade80" },
          ]}
          accentColor="#fb923c"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: KERETA LUNCUR KAYU DI ATAS PASIR BASAH (-50% GAYA GESEK)
// ----------------------------------------------------------------------------
const Scene3WetSandSledgePhysics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const wetSledgeX = interpolate(frame, [15, 290], [185, 765], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dryStruggleX = 285 + Math.sin(frame * 0.6) * 4;
  const waterPour = (frame * 4) % 42;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <GizaDesertBackdrop showSecondaryPyramids={false} />

        {/* TOP HAUL TRACK: DRY LOOSE SAND — HIGH FRICTION PILE-UP! */}
        <g transform="translate(0, 775)">
          <rect x="65" y="95" width="950" height="44" rx="8" fill="#b45309" stroke="#78350f" strokeWidth="3" />
          <text x="540" y="123" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
            ✗ PASIR KERING: BUTIR PASIR MENGGUNUNG DI DEPAN KERETA LUNCUR (MACET!)
          </text>
          <g transform={`translate(${dryStruggleX}, 0)`}>
            {/* Wooden Sledge & Granite Block Stuck Behind Sand Mound */}
            <rect x="-75" y="18" width="145" height="65" rx="4" fill="#64748b" stroke="#0f172a" strokeWidth="3" />
            <rect x="-92" y="83" width="184" height="14" rx="4" fill="#78350f" stroke="#451a03" strokeWidth="2.5" />
            {/* Pile-up Dry Sand Mound Blocking Runner */}
            <path d="M 88 95 Q 112 52 142 95 Z" fill="#f59e0b" stroke="#92400e" strokeWidth="2.5" />
          </g>
        </g>

        {/* BOTTOM HAUL TRACK: WETTED COMPACT SAND — SLIDES WITH HALF FRICTION! */}
        <g transform="translate(0, 1295)">
          {/* Compact Wet Darkened Sand Roadbed */}
          <rect x="65" y="110" width="950" height="58" rx="8" fill="#78350f" stroke="#38bdf8" strokeWidth="3" />
          <rect x="65" y="110" width="950" height="16" fill="#0284c7" opacity="0.45" />
          <text x="540" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
            ✓ PASIR DIBASAHI AIR TAKARAN PAS: GAYA GESEK TURUN HAMPIR 50%!
          </text>

          {/* Smooth Gliding Wooden Sledge & Massive Limestone Block */}
          <g transform={`translate(${wetSledgeX}, 0)`}>
            <rect x="-85" y="20" width="165" height="74" rx="6" fill="#fde68a" stroke="#78350f" strokeWidth="3.5" />
            <text x="-2" y="64" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#78350f">
              BALOK 25 TON
            </text>
            {/* Curved Wooden Sledge Runner */}
            <path d="M -105 94 L 105 94 Q 125 94 134 74 L 124 68 Q 114 84 96 84 L -105 84 Z" fill="#92400e" stroke="#451a03" strokeWidth="3" />
            {/* Water Droplets Poured Right Ahead of Sledge Runner */}
            {[148, 166].map((wx, i) => (
              <path
                key={`wdr-${i}`}
                d={`M ${wx} ${52 + waterPour} Q ${wx + 7} ${64 + waterPour} ${wx} ${74 + waterPour} Q ${wx - 7} ${64 + waterPour} ${wx} ${52 + waterPour} Z`}
                fill="#38bdf8"
              />
            ))}
          </g>
        </g>
      </svg>

      {/* Pulling Workers on Wet Track (Moving Synchronously Ahead of Sledge!) */}
      <GizaFigure x={Math.min(960, wetSledgeX + 185)} footY={1405} scale={0.135} accessory="headband" pose="lunge_action" />
      <GizaFigure x={dryStruggleX + 165} footY={870} scale={0.135} accessory="headband" pose="shocked" face="shocked" />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="FISIKA PENGANGKUTAN BATU"
          title="KERETA LUNCUR DI ATAS PASIR BASAH"
          chips={[
            { label: "ALAT ANGKUT", value: "Kereta Luncur Kayu" },
            { label: "TRIK CERDAS", value: "Basahi Pasir di Depan", color: "#38bdf8" },
            { label: "EFEK FISIKA", value: "Gesekan Turun ~50%", color: "#4ade80" },
          ]}
          accentColor="#38bdf8"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: SISTEM JALUR LANDAI (RAMP) BERTINGKAT MENUJU PUNCAK
// ----------------------------------------------------------------------------
const Scene4SteppedRampAscent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const climbProg = interpolate(frame, [15, 295], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const blockClimbX = interpolate(climbProg, [0, 1], [165, 655]);
  const blockClimbY = interpolate(climbProg, [0, 1], [1625, 935]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <GizaDesertBackdrop showSecondaryPyramids={false} />
        <GreatPyramidMonument cx={565} baseY={1705} scale={0.95} />

        {/* Stepped Exterior Construction Ramp Climbing Around Pyramid Flank */}
        <g>
          {/* Tiered Earthen & Brick Ramp Structure */}
          <polygon
            points="95,1705 165,1705 715,935 645,935"
            fill="#b45309"
            stroke="#fef08a"
            strokeWidth="3.5"
          />
          <polygon points="95,1705 165,1705 165,1635 95,1635" fill="#78350f" />

          {/* Moving Limestone Block Being Hauled Steadily Up Ramp */}
          <g transform={`translate(${blockClimbX}, ${blockClimbY - 42}) rotate(-44)`}>
            <rect x="-42" y="-42" width="84" height="58" rx="4" fill="#fef3c7" stroke="#78350f" strokeWidth="3" />
          </g>

          {/* Compact Ramp Explanation Banner */}
          <rect x="75" y="545" width="465" height="72" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="307" y="576" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
            JALUR LANDAI (RAMP) BERTINGKAT
          </text>
          <text x="307" y="602" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#ffffff">
            Meringankan Sudut Tarikan Lapis Demi Lapis ke Puncak
          </text>
        </g>
      </svg>

      <GizaFigure x={125} scale={0.14} accessory="headband" pose="point_forward" />
      <GizaFigure x={965} scale={0.14} accessory="headband" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TEKNIK PENGANGKATAN KUNO"
          title="SISTEM JALUR LANDAI (RAMP) BERTINGKAT"
          chips={[
            { label: "STRUKTUR JALAN", value: "Ramp Mengitari Piramida" },
            { label: "KEUNTUNGAN", value: "Sudut Tarik Landai", color: "#facc15" },
            { label: "SUSUNAN AKHIR", value: "Ratusan Lapis ke Puncak", color: "#4ade80" },
          ]}
          accentColor="#facc15"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: RUANG PELEPAS BEBAN (RELIEVING CHAMBERS) DI ATAS RUANG RAJA
// ----------------------------------------------------------------------------
const Scene5RelievingChambers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const loadDash = -(frame * 4.5) % 60;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <GizaDesertBackdrop />

        {/* Live Architectural Engineering Cutaway: 5 Granite Relieving Chambers Above King's Chamber */}
        <g transform="translate(540, 1465)">
          {/* Outer Limestone Mass Around Core Chambers */}
          <polygon points="-450,240 0,-860 450,240" fill="rgba(180, 83, 9, 0.28)" stroke="#d97706" strokeWidth="3.5" />

          {/* Heavy Downward Weight Arrows Pressing From Millions of Tons Above */}
          {[-95, 0, 95].map((wx, i) => (
            <g key={`wt-${i}`}>
              <line
                x1={wx}
                y1="-720"
                x2={wx}
                y2="-555"
                stroke="#ef4444"
                strokeWidth="7"
                strokeDasharray="16 14"
                strokeDashoffset={loadDash}
              />
              <polygon points={`${wx - 12},-555 ${wx + 12},-555 ${wx},-532`} fill="#ef4444" />
            </g>
          ))}
          <rect x="-185" y="-775" width="370" height="44" rx="10" fill="rgba(127, 29, 29, 0.92)" stroke="#ef4444" strokeWidth="2.5" />
          <text x="0" y="-747" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
            TEKANAN JUTAAN TON BATU DI ATAS
          </text>

          {/* 1. Pitched Triangular Gable Limestone Roof Beams (Top Deflector) */}
          <polygon
            points="-225,-420 0,-545 225,-420 175,-420 0,-510 -175,-420"
            fill="#facc15"
            stroke="#451a03"
            strokeWidth="3.5"
          />

          {/* 2. Five Stacked Granite Relieving Chambers Over King's Chamber */}
          {[0, 1, 2, 3, 4].map((lvl) => {
            const cy = -115 - lvl * 62;
            return (
              <g key={`rc-${lvl}`}>
                <rect x="-155" y={cy} width="310" height="54" fill="#0f172a" stroke="#64748b" strokeWidth="3" />
                <rect x="-165" y={cy - 14} width="330" height="16" fill="#94a3b8" stroke="#1e293b" strokeWidth="2.5" />
              </g>
            );
          })}

          {/* 3. King's Chamber Protected Safely at Bottom */}
          <rect x="-155" y="-42" width="310" height="145" fill="#090d16" stroke="#4ade80" strokeWidth="5" />
          <text x="0" y="25" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#4ade80">
            RUANG RAJA (KING&apos;S CHAMBER)
          </text>
          <text x="0" y="58" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#e2e8f0">
            Langit-Langit Aman Tak Runtuh ✓
          </text>

          {/* Redirected Outward Load Flow Curves Safely Bypassing King's Chamber Ceiling */}
          <path
            d="M 0 -510 Q -255 -415 -265 145"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="7"
            strokeDasharray="16 12"
            strokeDashoffset={loadDash}
          />
          <path
            d="M 0 -510 Q 255 -415 265 145"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="7"
            strokeDasharray="16 12"
            strokeDashoffset={loadDash}
          />
        </g>
      </svg>

      <GizaFigure x={125} scale={0.145} accessory="headband" pose="point_forward" />
      <GizaFigure x={955} scale={0.145} accessory="headband" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TEKNIK ANTI RUNTUH"
          title="5 RUANG PELEPAS BEBAN ATAS RUANG RAJA"
          chips={[
            { label: "ATAP PENAMPIS", value: "Atap Pelana Segitiga", color: "#facc15" },
            { label: "LAPIS PENYANGGA", value: "5 Ruang Balok Granit", color: "#38bdf8" },
            { label: "FUNGSI VITAL", value: "Belokkan Beban ke Samping", color: "#4ade80" },
          ]}
          accentColor="#38bdf8"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: PEMINDAIAN MUON MODERN MEMETAKAN RONGGA TERSEMBUNYI TANPA MERUSAK
// ----------------------------------------------------------------------------
const Scene6CosmicMuonTomography: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const rayOffset = (frame * 14) % 1200;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <GizaDesertBackdrop cosmicNight={true} />

        {/* Pyramid Cutaway Revealing Hidden Void Detected by Cosmic Muons */}
        <GreatPyramidMonument
          cx={540}
          baseY={1705}
          scale={0.94}
          cutawayInterior={true}
          highlightHiddenVoid={true}
        />

        {/* Animated Cosmic Muon Particle Rays Penetrating Stone From Deep Space */}
        {[-220, -110, 0, 110, 220].map((rx, i) => {
          const sx = 540 + rx;
          const curY = 480 + ((rayOffset + i * 210) % 1220);
          return (
            <g key={`mu-${i}`}>
              <line
                x1={sx}
                y1="480"
                x2={sx}
                y2="1690"
                stroke="rgba(56, 189, 248, 0.25)"
                strokeWidth="3"
                strokeDasharray="10 10"
              />
              <circle cx={sx} cy={curY} r="7" fill="#38bdf8" />
            </g>
          );
        })}

        {/* Cyan Muon Scintillator Detector Plates Installed Non-Invasively Below Void */}
        {[-120, 0, 120].map((dx, i) => (
          <rect
            key={`det-${i}`}
            x={540 + dx - 38}
            y="1675"
            width="76"
            height="24"
            rx="6"
            fill="#0284c7"
            stroke="#38bdf8"
            strokeWidth="3"
          />
        ))}

        <rect x="275" y="545" width="530" height="62" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
        <text x="540" y="582" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
          ✓ DETEKTOR MUON KOSMIK: PETA 3D TANPA MERUSAK BATU
        </text>
      </svg>

      {/* Modern Particle Physicists & Conservation Engineers */}
      <GizaFigure x={125} scale={0.145} accessory="hard_hat" pose="point_forward" />
      <GizaFigure x={955} scale={0.145} accessory="hard_hat" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TEKNOLOGI PELESTARIAN MODERN"
          title="PEMINDAIAN PARTIKEL MUON NON-INVASIF"
          chips={[
            { label: "DETEKTOR", value: "Partikel Kosmik Muon", color: "#38bdf8" },
            { label: "TEMUAN BESAR", value: "Rongga & Lorong Baru", color: "#facc15" },
            { label: "KEAMANAN", value: "Tanpa Lubangi Struktur", color: "#4ade80" },
          ]}
          accentColor="#4ade80"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN COMPOSITION
// ----------------------------------------------------------------------------
export const PiramidaAgungGizaExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={25} durationInFrames={60} sfx="stamp" volume={0.48} />
      <SceneSfxCue from={350} durationInFrames={130} sfx="construction" volume={0.42} />
      <SceneSfxCue from={685} durationInFrames={140} sfx="rain" volume={0.14} />
      <SceneSfxCue from={1015} durationInFrames={130} sfx="construction" volume={0.42} />
      <SceneSfxCue from={1345} durationInFrames={60} sfx="stamp" volume={0.48} />
      <SceneSfxCue from={1695} durationInFrames={60} sfx="stamp" volume={0.48} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/piramida_giza_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="KEJAYAAN KONSTRUKSI"
      badgeTitle="PIRAMIDA AGUNG GIZA"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1GreatPyramidHeightRecord />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2KhufuMillionsOfBlocks />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3WetSandSledgePhysics />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4SteppedRampAscent />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5RelievingChambers />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6CosmicMuonTomography />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
