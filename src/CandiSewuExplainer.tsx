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
import subtitleData from "../content/candi-sewu/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 327; // 0..327
const SCENE_2_START = 327;
const SCENE_2_DUR = 403; // 327..730
const SCENE_3_START = 730;
const SCENE_3_DUR = 367; // 730..1097
const SCENE_4_START = 1097;
const SCENE_4_DUR = 347; // 1097..1444
const SCENE_5_START = 1444;
const SCENE_5_DUR = 376; // 1444..1820
const SCENE_6_START = 1820;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1820..2228

// ----------------------------------------------------------------------------
// PROPORTIONAL HUMAN FIGURE WRAPPER (1000x1600 Stickman -> scale 0.135..0.15)
// ----------------------------------------------------------------------------
const SewuFigure: React.FC<{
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
// SHARED KLATEN VOLCANIC TWILIGHT & MERAPI HORIZON BACKDROP (Y >= 1705 FLOOR)
// ----------------------------------------------------------------------------
const KlatenVolcanicBackdrop: React.FC<{ warmGlow?: boolean }> = ({
  warmGlow = false,
}) => (
  <g>
    <defs>
      <linearGradient id="csSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#090d16" />
        <stop offset="55%" stopColor={warmGlow ? "#1c1917" : "#0f172a"} />
        <stop offset="100%" stopColor={warmGlow ? "#431407" : "#1e293b"} />
      </linearGradient>
      <linearGradient id="andesiteStone" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#334155" />
        <stop offset="50%" stopColor="#64748b" />
        <stop offset="100%" stopColor="#1e293b" />
      </linearGradient>
    </defs>

    <rect x="0" y="0" width="1080" height="1705" fill="url(#csSky)" />

    {/* Blueprint Structural Grid */}
    {Array.from({ length: 10 }).map((_, idx) => (
      <line
        key={`csvg-${idx}`}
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
        key={`cshg-${idx}`}
        x1="0"
        y1={idx * 120}
        x2="1080"
        y2={idx * 120}
        stroke="rgba(250, 204, 21, 0.05)"
        strokeWidth="1.5"
      />
    ))}

    {/* Distant Mount Merapi Volcanic Cone Silhouette */}
    <path
      d="M -40 1705 L 145 1295 L 220 1295 L 395 1705 Z"
      fill="rgba(30, 41, 59, 0.72)"
    />
    <path
      d="M 650 1705 Q 840 1445 1120 1510 L 1120 1705 Z"
      fill="rgba(20, 83, 45, 0.35)"
    />

    {/* Compact Javanese Andesite Stone Courtyard Floor (Y = 1705..1920) */}
    <rect x="0" y="1705" width="1080" height="215" fill="#1c1917" />
    {Array.from({ length: 12 }, (_, i) => (
      <line
        key={`cst-${i}`}
        x1={i * 95}
        y1="1705"
        x2={i * 95 - 30}
        y2="1920"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="2"
      />
    ))}
    <line x1="0" y1="1705" x2="1080" y2="1705" stroke="#94a3b8" strokeWidth="3" />
  </g>
);

// ----------------------------------------------------------------------------
// REAL-LIFE CANDI SEWU MAIN TEMPLE (30M CRUCIFORM ANDESITE BUDDHIST TEMPLE)
// ----------------------------------------------------------------------------
const CandiSewuMainTemple: React.FC<{
  cx?: number;
  baseY?: number;
  scale?: number;
}> = ({ cx = 540, baseY = 1705, scale = 1 }) => (
  <g transform={`translate(${cx}, ${baseY}) scale(${scale})`}>
    {/* Stepped Cruciform Base Terrace (Kaki Candi) */}
    <rect x="-285" y="-72" width="570" height="72" fill="url(#andesiteStone)" stroke="#0f172a" strokeWidth="3.5" />
    <rect x="-235" y="-145" width="470" height="73" fill="url(#andesiteStone)" stroke="#0f172a" strokeWidth="3.5" />
    {/* Ceremonial Central Stairway & Kala Portal Gate */}
    <polygon points="-58,0 -38,-145 38,-145 58,0" fill="#475569" stroke="#0f172a" strokeWidth="3" />
    {Array.from({ length: 7 }, (_, i) => (
      <line key={`stair-${i}`} x1={-52 + i * 2} y1={-18 - i * 18} x2={52 - i * 2} y2={-18 - i * 18} stroke="#94a3b8" strokeWidth="2.5" />
    ))}

    {/* Main Temple Body & Carved Sanctuary Relung */}
    <rect x="-175" y="-445" width="350" height="300" fill="url(#andesiteStone)" stroke="#0f172a" strokeWidth="4" />
    {/* Horizontal Carved Stone Cornices */}
    {[-175, -265, -355, -430].map((cy, i) => (
      <rect key={`mc-${i}`} x="-185" y={cy} width="370" height="16" fill="#64748b" stroke="#0f172a" strokeWidth="2.5" />
    ))}
    {/* Central Kala-Makara Carved Doorway & Flanking Niches */}
    <rect x="-34" y="-315" width="68" height="170" fill="#0f172a" stroke="#94a3b8" strokeWidth="3" />
    <polygon points="-42,-315 0,-362 42,-315" fill="#475569" stroke="#0f172a" strokeWidth="3" />
    {[-115, 115].map((nx, i) => (
      <rect key={`nch-${i}`} x={nx - 22} y="-315" width="44" height="110" rx="4" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
    ))}

    {/* Tiered Roof Superstructure Dotted With Secondary Stupas */}
    <polygon points="-165,-445 165,-445 125,-565 -125,-565" fill="#475569" stroke="#0f172a" strokeWidth="3.5" />
    <polygon points="-115,-565 115,-565 78,-675 -78,-675" fill="#64748b" stroke="#0f172a" strokeWidth="3.5" />
    <polygon points="-68,-675 68,-675 38,-765 -38,-765" fill="#475569" stroke="#0f172a" strokeWidth="3.5" />

    {/* Miniature Corner Stupas Along Roof Tiers */}
    {[-145, 145].map((sx, i) => (
      <g key={`mst1-${i}`} transform={`translate(${sx}, -445)`}>
        <path d="M -18 0 A 18 28 0 0 1 18 0 Z" fill="#64748b" stroke="#0f172a" strokeWidth="2.5" />
        <polygon points="-5,-28 5,-28 0,-55" fill="#94a3b8" />
      </g>
    ))}
    {[-95, 95].map((sx, i) => (
      <g key={`mst2-${i}`} transform={`translate(${sx}, -565)`}>
        <path d="M -16 0 A 16 26 0 0 1 16 0 Z" fill="#64748b" stroke="#0f172a" strokeWidth="2.5" />
        <polygon points="-4,-26 4,-26 0,-48" fill="#94a3b8" />
      </g>
    ))}

    {/* Towering Central Bell-Shaped Lotus Stupa Peak (Total Height 30m!) */}
    <path d="M -42 -765 C -46 -845 -22 -885 0 -895 C 22 -885 46 -845 42 -765 Z" fill="#64748b" stroke="#0f172a" strokeWidth="3.5" />
    <rect x="-12" y="-925" width="24" height="34" fill="#475569" stroke="#0f172a" strokeWidth="2.5" />
    <polygon points="-10,-925 10,-925 0,-995" fill="#94a3b8" stroke="#0f172a" strokeWidth="2.5" />
  </g>
);

// ----------------------------------------------------------------------------
// SMALLER PERWARA (GUARDIAN SHRINE) WITH OPTIONAL TILT COLLAPSE PIVOT
// ----------------------------------------------------------------------------
const PerwaraShrine: React.FC<{
  x: number;
  baseY?: number;
  scale?: number;
  topTiltDeg?: number;
}> = ({ x, baseY = 1705, scale = 1, topTiltDeg = 0 }) => (
  <g transform={`translate(${x}, ${baseY}) scale(${scale})`}>
    {/* Stable Stone Base */}
    <rect x="-58" y="-65" width="116" height="65" fill="url(#andesiteStone)" stroke="#0f172a" strokeWidth="3" />
    <rect x="-42" y="-165" width="84" height="100" fill="#475569" stroke="#0f172a" strokeWidth="3" />
    {/* Tilting Upper Roof & Stupa Finial Pivoting Around Corner */}
    <g transform={`rotate(${topTiltDeg}, 38, -165)`}>
      <polygon points="-48,-165 48,-165 26,-235 -26,-235" fill="#64748b" stroke="#0f172a" strokeWidth="3" />
      <path d="M -20 -235 A 20 32 0 0 1 20 -235 Z" fill="#64748b" stroke="#0f172a" strokeWidth="2.5" />
      <polygon points="-5,-267 5,-267 0,-305" fill="#94a3b8" />
    </g>
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: CANDI SEWU 30 METER & KOMPLEKS BUDDHA TERBESAR KEDUA
// ----------------------------------------------------------------------------
const Scene1IconicCandiSewu: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delay pop-in until frame 58 so CoverBadge landing zone stays clean sky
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
        <KlatenVolcanicBackdrop warmGlow />

        {/* Flanking Candi Perwara Guardian Shrines */}
        <PerwaraShrine x={165} scale={0.95} />
        <PerwaraShrine x={915} scale={0.95} />

        {/* Towering 30-Meter Main Temple */}
        <CandiSewuMainTemple cx={540} baseY={1705} scale={1.04} />

        {/* Live 30-Meter Height Engineering Dimension Ruler */}
        <g opacity={rulerProg > 0.05 ? 1 : 0}>
          <line
            x1="810"
            y1="1705"
            x2="810"
            y2={1705 - heightPx}
            stroke="#facc15"
            strokeWidth="4"
            strokeDasharray="10 6"
          />
          <line x1="790" y1="1705" x2="830" y2="1705" stroke="#facc15" strokeWidth="4" />
          <line x1="790" y1={1705 - heightPx} x2="830" y2={1705 - heightPx} stroke="#facc15" strokeWidth="4" />
          <rect x="838" y={1705 - heightPx / 2 - 34} width="190" height="68" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="933" y={1705 - heightPx / 2 - 4} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#94a3b8">
            CANDI UTAMA
          </text>
          <text x="933" y={1705 - heightPx / 2 + 22} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#facc15">
            {(30 * rulerProg).toFixed(1)} METER
          </text>
        </g>
      </svg>

      {/* Proportional Visitors & Historians in Courtyard */}
      <SewuFigure x={295} scale={0.14} pose="point_forward" />
      <SewuFigure x={785} scale={0.14} pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <TimeForgeTopInfoCard
            category="MAHA KARYA MATARAM KUNO"
            title="CANDI SEWU (KLATEN, JAWA TENGAH)"
            chips={[
              { label: "PERINGKAT RI", value: "Terbesar Ke-2 (Buddha)" },
              { label: "TINGGI UTAMA", value: "30 Meter Batu Andesit", color: "#facc15" },
              { label: "JUMLAH CANDI", value: "249 Total Kompleks", color: "#4ade80" },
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
// SCENE 2: ABAD KE-8 M (782–792 M) — RAKAI PANANGKARAN & RAKAI PIKATAN
// ----------------------------------------------------------------------------
const Scene2EighthCenturyHistory: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const blockLift = Math.sin(frame * 0.08) * 35;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <KlatenVolcanicBackdrop warmGlow />

        {/* Rising Temple Course Under Ancient Wooden Construction Crane */}
        <g transform="translate(540, 1705)">
          <rect x="-255" y="-140" width="510" height="140" fill="url(#andesiteStone)" stroke="#0f172a" strokeWidth="4" />
          <rect x="-175" y="-330" width="350" height="190" fill="#475569" stroke="#0f172a" strokeWidth="4" />

          {/* Timber Pulley Frame Lifting Carved Andesite Block */}
          <rect x="-320" y="-660" width="20" height="660" fill="#78350f" />
          <line x1="-310" y1="-650" x2="-85" y2="-650" stroke="#92400e" strokeWidth="14" />
          <line x1="-95" y1="-650" x2="-95" y2={-445 + blockLift} stroke="#facc15" strokeWidth="4" />
          <rect x="-140" y={-445 + blockLift} width="90" height="58" fill="#64748b" stroke="#0f172a" strokeWidth="3" />
        </g>

        {/* Illuminated Historical Inscription Stone (Prasasti Manjusrigrha 792 M) */}
        <g transform="translate(540, 625)">
          <rect x="-385" y="0" width="770" height="175" rx="18" fill="rgba(15, 23, 42, 0.9)" stroke="#fb923c" strokeWidth="3.5" />
          <text x="0" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
            LINIMASA PEMBANGUNAN ABAD KE-8 (782–792 M)
          </text>
          <text x="-195" y="95" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#38bdf8">
            782 M • RAKAI PANANGKARAN
          </text>
          <text x="-195" y="125" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="700" fill="#cbd5e1">
            Perintis Pembangunan Awal
          </text>
          <text x="195" y="95" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#4ade80">
            792 M+ • RAKAI PIKATAN
          </text>
          <text x="195" y="125" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="700" fill="#cbd5e1">
            Perluasan &amp; Harmoni Mataram Kuno
          </text>
        </g>
      </svg>

      {/* Ancient Javanese Master Builders & Craftsmen */}
      <SewuFigure x={165} scale={0.145} accessory="headband" pose="point_forward" />
      <SewuFigure x={915} scale={0.145} accessory="headband" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="SEJARAH ABAD KE-8 MASEHI"
          title="RAKAI PANANGKARAN & RAKAI PIKATAN"
          chips={[
            { label: "TAHUN BANGUN", value: "Sekitar 782–792 Masehi" },
            { label: "PEMRAKARSA", value: "Rakai Panangkaran", color: "#38bdf8" },
            { label: "PENYEMPURNA", value: "Rakai Pikatan (Harmoni)", color: "#4ade80" },
          ]}
          accentColor="#fb923c"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: DENAH SIMETRIS MANDALA (1 CANDI UTAMA + 4 BARIS 240 PERWARA)
// ----------------------------------------------------------------------------
const Scene3MandalaLayout: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const ringProgress = interpolate(frame, [20, 220], [0, 4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Concentric 4 square rings around central main temple (mandala sacred symmetry)
  const rings = [
    { size: 175, countPerSide: 7, color: "#38bdf8", idx: 1 },
    { size: 245, countPerSide: 10, color: "#4ade80", idx: 2 },
    { size: 315, countPerSide: 13, color: "#facc15", idx: 3 },
    { size: 385, countPerSide: 16, color: "#fb923c", idx: 4 },
  ];

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <KlatenVolcanicBackdrop />

        {/* Overhead Symmetric Sacred Mandala Geometric Floor Plan in Open Canvas */}
        <g transform="translate(540, 1065)">
          {/* Cardinal Gate Axes */}
          <line x1="-430" y1="0" x2="430" y2="0" stroke="rgba(255,255,255,0.18)" strokeWidth="3" strokeDasharray="10 8" />
          <line x1="0" y1="-430" x2="0" y2="430" stroke="rgba(255,255,255,0.18)" strokeWidth="3" strokeDasharray="10 8" />

          {/* 4 Concentric Rings of 240 Guardian Perwara Shrines */}
          {rings.map((ring) => {
            const visible = ringProgress >= ring.idx - 0.8;
            if (!visible) return null;
            const op = Math.min(1, ringProgress - (ring.idx - 1));
            const s = ring.size;
            const dots: Array<[number, number]> = [];
            for (let k = 0; k < ring.countPerSide; k++) {
              const frac = -s + (k / (ring.countPerSide - 1)) * (2 * s);
              dots.push([frac, -s], [frac, s]);
              if (k > 0 && k < ring.countPerSide - 1) {
                dots.push([-s, frac], [s, frac]);
              }
            }
            return (
              <g key={`ring-${ring.idx}`} opacity={op}>
                <rect x={-s} y={-s} width={s * 2} height={s * 2} fill="none" stroke={ring.color} strokeWidth="2" opacity="0.32" />
                {dots.map(([dx, dy], idx) => (
                  <rect
                    key={`pd-${ring.idx}-${idx}`}
                    x={dx - 7}
                    y={dy - 7}
                    width="14"
                    height="14"
                    rx="2"
                    fill={ring.color}
                  />
                ))}
              </g>
            );
          })}

          {/* Central Golden Cruciform Main Sanctuary */}
          <rect x="-58" y="-58" width="116" height="116" rx="10" fill="#facc15" stroke="#ffffff" strokeWidth="4" />
          <circle cx="0" cy="0" r="26" fill="#0f172a" stroke="#fef08a" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            INDUK
          </text>

          <rect x="-175" y="425" width="350" height="58" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="461" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#facc15">
            4 BARIS SIMETRIS: 240 CANDI PERWARA ✓
          </text>
        </g>
      </svg>

      <SewuFigure x={125} scale={0.14} pose="point_forward" />
      <SewuFigure x={955} scale={0.14} pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TATA LETAK ARSITEKTUR SUCI"
          title="DENAH SIMETRIS MANDALA (240 PERWARA)"
          chips={[
            { label: "PUSAT DENAH", value: "1 Candi Induk Utama", color: "#facc15" },
            { label: "PENGELILING", value: "4 Baris Konsentris", color: "#38bdf8" },
            { label: "PENGAWAL", value: "240 Candi Perwara", color: "#4ade80" },
          ]}
          accentColor="#38bdf8"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: TEKNIK PASAK & TAKIK INTERLOCKING BATU ANDESIT TANPA SEMEN
// ----------------------------------------------------------------------------
const Scene4InterlockingAndesite: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const lockDrop = interpolate(frame, [25, 130], [-145, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flexOsc =
    frame >= 165 ? Math.sin((frame - 165) * 0.35) * 8 : 0;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <KlatenVolcanicBackdrop warmGlow />

        {/* Live Interlocking Andesite Stone Joinery Mechanism Centered on Courtyard */}
        <g transform="translate(540, 1185)">
          <rect x="-320" y="-445" width="640" height="72" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="-402" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8">
            SAMBUNGAN PASAK &amp; TAKIK ANDESIT (0 MM SEMEN)
          </text>

          {/* Upper Carved Andesite Stone With Tapered Protruding Tenon Peg */}
          <g transform={`translate(${flexOsc}, ${lockDrop})`}>
            <path
              d="M -255 -245 L 255 -245 L 255 -75 L 95 -75 L 70 -10 L -70 -10 L -95 -75 L -255 -75 Z"
              fill="#64748b"
              stroke="#e2e8f0"
              strokeWidth="4"
            />
            <text x="0" y="-155" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#ffffff">
              BLOK BATU ATAS + PASAK PENGUNCI
            </text>
          </g>

          {/* Lower Stationary Andesite Block With Recessed Mortise Slot */}
          <path
            d="M -255 -70 L -98 -70 L -72 -4 L 72 -4 L 98 -70 L 255 -70 L 255 155 L -255 155 Z"
            fill="#334155"
            stroke="#94a3b8"
            strokeWidth="4"
          />
          <text x="0" y="75" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#facc15">
            BLOK BATU BAWAH + ALUR TAKIK
          </text>

          {/* Lock & Seismic Flex Explanation Badge */}
          <rect x="-275" y="215" width="550" height="78" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
          <text x="0" y="248" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
            ✓ SALING MENGUNCI TANPA PEREKAT SEMEN
          </text>
          <text x="0" y="276" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="700" fill="#cbd5e1">
            Fleksibel menggeser mikro &amp; meredam getaran gempa bumi
          </text>
        </g>
      </svg>

      <SewuFigure x={135} scale={0.145} accessory="headband" pose="point_forward" />
      <SewuFigure x={945} scale={0.145} accessory="headband" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="TEKNIK KONSTRUKSI INTERLOCKING"
          title="PASAK & TAKIK BATU ANDESIT"
          chips={[
            { label: "MATERIAL", value: "Batu Andesit Vulkanik" },
            { label: "SAMBUNGAN", value: "Pasak & Takik Mengunci", color: "#38bdf8" },
            { label: "TANPA SEMEN", value: "Fleksibel Redam Gempa", color: "#4ade80" },
          ]}
          accentColor="#4ade80"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: GEMPA YOGYAKARTA–KLATEN 2006 (REAL SEISMIC & STONE COLLAPSE)
// ----------------------------------------------------------------------------
const Scene5Quake2006Damage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const sim = computeSeismicSimulation(frame, 45, 225, 0, 56);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <KlatenVolcanicBackdrop />

        <g transform={`translate(${sim.quakeX}, ${sim.quakeY})`}>
          <CandiSewuMainTemple cx={540} baseY={1705} scale={0.94} />

          {/* Flanking Perwara Guardian Shrines Tilting Outward Under 2006 Quake! */}
          <PerwaraShrine x={195} scale={0.95} topTiltDeg={-sim.effectiveTiltDeg} />
          <PerwaraShrine x={885} scale={0.95} topTiltDeg={sim.effectiveTiltDeg} />
        </g>

        {/* Active Red Tectonic Fault Wave + Outward Dust Plumes at Base */}
        <SeismicFaultWave
          y={1712}
          frame={frame}
          active={sim.active}
          dustExpand={sim.dustExpand}
          dustPositionsX={[155, 925]}
        />

        {/* Historical Event Tag */}
        <rect x="295" y="535" width="490" height="62" rx="14" fill="rgba(127, 29, 29, 0.94)" stroke="#ef4444" strokeWidth="3.5" />
        <text x="540" y="573" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fef08a">
          ⚠ GEMPA TEKTONIK YOGYAKARTA–KLATEN 2006
        </text>
      </svg>

      <SewuFigure x={125} scale={0.14} pose="shocked" face="shocked" />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="UJIAN ALAM TAHUN 2006"
          title="DAMPAK GEMPA TEKTONIK YOGYAKARTA"
          chips={[
            { label: "BENCANA ALAM", value: "Gempa Besar Mei 2006", color: "#ef4444" },
            { label: "KERUSAKAN", value: "Blok Perwara Runtuh" },
            { label: "KONDISI LAPANGAN", value: "Ratusan Batu Berserakan", color: "#fb923c" },
          ]}
          accentColor="#ef4444"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: PEMUGARAN EKSTREM PASCA 2006 — ANASTILOSIS & PEMETAAN 3D
// ----------------------------------------------------------------------------
const Scene6ThreeDAnastilosis: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const scanX = interpolate((frame % 140) / 140, [0, 1], [150, 930]);
  const hoistY = interpolate(frame, [45, 240], [1645, 1345], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <KlatenVolcanicBackdrop warmGlow />

        <CandiSewuMainTemple cx={540} baseY={1705} scale={0.94} />
        <PerwaraShrine x={200} scale={0.95} />
        <PerwaraShrine x={880} scale={0.95} />

        {/* Numbered Fallen Andesite Stones Being Scanned & Hoisted Back Into Place */}
        <g>
          {/* Steel Restoration Crane Hoisting Tagged Block Back to Shrine */}
          <line x1="200" y1="840" x2="200" y2={hoistY - 30} stroke="#38bdf8" strokeWidth="4" strokeDasharray="8 6" />
          <rect x="172" y={hoistY - 30} width="56" height="44" rx="4" fill="#64748b" stroke="#4ade80" strokeWidth="3" />
          <text x="200" y={hoistY - 3} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#ffffff">
            #142
          </text>

          {/* Tagged Stone Blocks Laid Out on Courtyard Grid */}
          {[335, 745].map((bx, i) => (
            <g key={`blk-${i}`} transform={`translate(${bx}, 1665)`}>
              <rect x="-34" y="0" width="68" height="38" rx="4" fill="#475569" stroke="#38bdf8" strokeWidth="2.5" />
              <text x="0" y="24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#bae6fd">
                {i === 0 ? "#089 • 3D" : "#203 • 3D"}
              </text>
            </g>
          ))}
        </g>

        {/* Sweeping Cyan 3D Photogrammetry Laser Scan Plane */}
        <line x1={scanX} y1="620" x2={scanX} y2="1705" stroke="#38bdf8" strokeWidth="4" opacity="0.82" />
        <rect x={scanX - 18} y="620" width="36" height="1085" fill="rgba(56, 189, 248, 0.14)" />

        <rect x="285" y="545" width="510" height="62" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
        <text x="540" y="582" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
          ✓ PEMETAAN TIGA DIMENSI &amp; ANASTILOSIS PRESISI
        </text>
      </svg>

      {/* Modern BPCB Heritage Engineers Operating 3D Scan */}
      <SewuFigure x={115} scale={0.145} accessory="hard_hat" pose="point_forward" />
      <SewuFigure x={965} scale={0.145} accessory="hard_hat" pose="proud" flipX />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <TimeForgeTopInfoCard
          category="PEMUGARAN EKSTREM PASCA-2006"
          title="PEMETAAN 3D & PENATAAN ANASTILOSIS"
          chips={[
            { label: "TEKNOLOGI", value: "Pemetaan Digital 3D", color: "#38bdf8" },
            { label: "METODE KUNO", value: "Anastilosis Ribuan Batu" },
            { label: "HASIL", value: "Candi Sewu Utuh Kembali", color: "#4ade80" },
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
export const CandiSewuExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={25} durationInFrames={60} sfx="stamp" volume={0.48} />
      <SceneSfxCue from={355} durationInFrames={130} sfx="construction" volume={0.44} />
      <SceneSfxCue from={755} durationInFrames={55} sfx="stamp" volume={0.42} />
      <SceneSfxCue from={1125} durationInFrames={110} sfx="construction" volume={0.45} />
      <SceneSfxCue from={1245} durationInFrames={55} sfx="stamp" volume={0.46} />
      <SceneSfxCue from={1475} durationInFrames={180} sfx="earthquake" volume={0.5} />
      <SceneSfxCue from={1865} durationInFrames={120} sfx="construction" volume={0.38} />
      <SceneSfxCue from={2050} durationInFrames={60} sfx="stamp" volume={0.5} />
    </>
  );

  return (
    <TimeForgeSceneShell
      narrationFile="audio/candi_sewu_narasi.mp3"
      subtitleWords={subtitleData.words as KineticWord[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="ARSITEKTUR NUSANTARA"
      badgeTitle="CANDI SEWU (ABAD KE-8 M)"
      bgmVolume={0.16}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1IconicCandiSewu />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2EighthCenturyHistory />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3MandalaLayout />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4InterlockingAndesite />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5Quake2006Damage />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6ThreeDAnastilosis />
      </Sequence>
    </TimeForgeSceneShell>
  );
};
