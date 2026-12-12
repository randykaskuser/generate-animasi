import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Series,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CoverBadge,
  KineticSubtitle,
  KineticWord,
  SpeedLines,
  Stickman,
  Watermark,
} from "./components/timeforge";
import kineticSubtitlesData from "../content/benteng-van-der-wijck/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 2064; // 67.80s @ 30 FPS + 30f padding

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// REUSABLE FOREGROUND INFO CONTAINER (Y = 168..373, GUARANTEED UNOCCLUDED)
// ============================================================================
interface TopInfoCardProps {
  category: string;
  title: string;
  chips: Array<{ label: string; value: string; color?: string }>;
  accentColor?: string;
  popScale?: number;
}

const TopInfoCard: React.FC<TopInfoCardProps> = ({
  category,
  title,
  chips,
  accentColor = "#facc15",
  popScale = 1,
}) => (
  <g transform={`translate(55, 168) scale(${popScale})`}>
    <rect
      x="0"
      y="0"
      width="970"
      height="205"
      rx="24"
      fill="rgba(15, 23, 42, 0.96)"
      stroke={accentColor}
      strokeWidth="5"
    />
    <text
      x="28"
      y="48"
      fontFamily="Plus Jakarta Sans"
      fontSize="19"
      fontWeight="900"
      fill={accentColor}
      letterSpacing="2"
    >
      {category}
    </text>
    <text
      x="942"
      y="48"
      textAnchor="end"
      fontFamily="Plus Jakarta Sans"
      fontSize="21"
      fontWeight="900"
      fill="#ffffff"
    >
      {title}
    </text>
    <line
      x1="24"
      y1="68"
      x2="946"
      y2="68"
      stroke="rgba(255,255,255,0.16)"
      strokeWidth="2"
    />
    {chips.map((chip, idx) => {
      const cw = 296;
      const cx = 24 + idx * 313;
      return (
        <g key={`chip-${idx}`} transform={`translate(${cx}, 86)`}>
          <rect
            x="0"
            y="0"
            width={cw}
            height="94"
            rx="14"
            fill="rgba(30, 41, 59, 0.85)"
            stroke="rgba(148, 163, 184, 0.25)"
            strokeWidth="2"
          />
          <text
            x={cw / 2}
            y="34"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="15"
            fontWeight="800"
            fill="#94a3b8"
          >
            {chip.label}
          </text>
          <text
            x={cw / 2}
            y="68"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize={chip.value.length > 20 ? 15.5 : 18}
            fontWeight="900"
            fill={chip.color || "#ffffff"}
          >
            {chip.value}
          </text>
        </g>
      );
    })}
  </g>
);

// ============================================================================
// HELPER: COMPUTE REGULAR OCTAGON POINTS (SEGI DELAPAN KHAS VAN DER WIJCK)
// ============================================================================
function octagonPoints(cx: number, cy: number, radius: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 8; i++) {
    const angle = ((i * 45 + 22.5) * Math.PI) / 180;
    const px = cx + radius * Math.cos(angle);
    const py = cy + radius * Math.sin(angle);
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }
  return pts.join(" ");
}

// ============================================================================
// REUSABLE AERIAL OCTAGONAL PLAN OF BENTENG VAN DER WIJCK
// ============================================================================
const OctagonalFortPlan: React.FC<{
  cx: number;
  cy: number;
  outerR?: number;
  rotation?: number;
  showSightlines?: boolean;
  pulse?: number;
  label?: string;
}> = ({
  cx,
  cy,
  outerR = 148,
  rotation = 0,
  showSightlines = false,
  pulse = 1,
  label = "DENAH SEGI DELAPAN (OKTAGONAL)",
}) => {
  const outerPts = octagonPoints(0, 0, outerR);
  const roofMidPts = octagonPoints(0, 0, outerR * 0.78);
  const innerCorridorPts = octagonPoints(0, 0, outerR * 0.56);
  const courtyardPts = octagonPoints(0, 0, outerR * 0.38);

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {showSightlines &&
        Array.from({ length: 8 }).map((_, i) => {
          const ang = ((i * 45) * Math.PI) / 180;
          const x1 = Math.cos(ang) * outerR * 0.85;
          const y1 = Math.sin(ang) * outerR * 0.85;
          const x2 = Math.cos(ang) * (outerR + 82);
          const y2 = Math.sin(ang) * (outerR + 82);
          return (
            <g key={`sight-${i}`} opacity={pulse}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#facc15"
                strokeWidth="3.5"
                strokeDasharray="10 6"
              />
              <circle cx={x2} cy={y2} r="6" fill="#4ade80" />
            </g>
          );
        })}

      <g transform={`rotate(${rotation})`}>
        {/* Outer Terracotta Wall Polygon */}
        <polygon
          points={outerPts}
          fill="#991b1b"
          stroke="#fef08a"
          strokeWidth="4.5"
        />
        {/* Pitched Terracotta Roof Ridge Over Circular Galleries */}
        <polygon
          points={roofMidPts}
          fill="#c2410c"
          stroke="#451a03"
          strokeWidth="3.5"
        />
        {/* 8 Symmetrical Corridor Wings & Corner Stair Turrets */}
        {Array.from({ length: 8 }).map((_, i) => {
          const ang = ((i * 45 + 22.5) * Math.PI) / 180;
          const bx = Math.cos(ang) * outerR * 0.96;
          const by = Math.sin(ang) * outerR * 0.96;
          return (
            <circle
              key={`bastion-${i}`}
              cx={bx}
              cy={by}
              r="11"
              fill="#7f1d1d"
              stroke="#fde047"
              strokeWidth="2.5"
            />
          );
        })}
        {/* Inner Arched Gallery Ring */}
        <polygon
          points={innerCorridorPts}
          fill="#78350f"
          stroke="#fed7aa"
          strokeWidth="3"
        />
        {/* Lush Green Central Courtyard ("Asrama & Lapangan Dalam") */}
        <polygon
          points={courtyardPts}
          fill="#15803d"
          stroke="#4ade80"
          strokeWidth="3"
        />
        <circle cx="0" cy="0" r={outerR * 0.14} fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
      </g>

      {/* Callout Banner Below Octagon */}
      <g transform={`translate(0, ${outerR + 34})`}>
        <rect
          x="-210"
          y="0"
          width="420"
          height="42"
          rx="12"
          fill="rgba(15, 23, 42, 0.92)"
          stroke="#facc15"
          strokeWidth="3"
        />
        <text
          x="0"
          y="27"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans"
          fontSize="16"
          fontWeight="900"
          fill="#fde047"
        >
          {label}
        </text>
      </g>
    </g>
  );
};

// ============================================================================
// AUTHENTIC 2-STORY TERRACOTTA FACADE OF BENTENG VAN DER WIJCK (GOMBONG)
// Repeated Roman brick arches across Lantai 1 & Lantai 2 + central gable gate!
// ============================================================================
const VanDerWijckFrontFacade: React.FC<{
  yBase?: number;
  weathered?: boolean;
  scale?: number;
}> = ({ yBase = 1700, weathered = false, scale = 1 }) => {
  const brickWall = weathered ? "#7f1d1d" : "#b91c1c";
  const brickDark = "#7f1d1d";
  const roofTile = weathered ? "#7c2d12" : "#c2410c";
  const archHighlight = weathered ? "#cbd5e1" : "#fef3c7";

  const renderArchedBay = (startX: number, archCount: number, bayPrefix: string) =>
    Array.from({ length: archCount }).map((_, idx) => {
      const ax = startX + idx * 62;
      return (
        <g key={`${bayPrefix}-${idx}`} transform={`translate(${ax}, 0)`}>
          {/* Upper Floor (Lantai 2) Arched Gallery */}
          <path
            d="M 8 245 L 8 158 Q 28 122 48 158 L 48 245 Z"
            fill="#1e293b"
            stroke={archHighlight}
            strokeWidth="3.5"
          />
          <line x1="6" y1="232" x2="50" y2="232" stroke="#f8fafc" strokeWidth="3" />
          {/* Lower Floor (Lantai 1) Tall Roman Arch Opening */}
          <path
            d="M 6 435 L 6 312 Q 28 272 50 312 L 50 435 Z"
            fill="#0f172a"
            stroke={archHighlight}
            strokeWidth="3.5"
          />
        </g>
      );
    });

  return (
    <g transform={`translate(540, ${yBase}) scale(${scale})`}>
      {/* Massive Terracotta Roof (Lantai 2 Cornice + Clay Tiles) */}
      <polygon
        points="-475,-430 -435,-510 435,-510 475,-430"
        fill={roofTile}
        stroke="#0f172a"
        strokeWidth="5"
      />
      {/* Roof Ridge Tiles Detail */}
      <line x1="-430" y1="-505" x2="430" y2="-505" stroke="#fef08a" strokeWidth="4" />

      {/* Main 2-Story Massive Red-Brick Masonry Body (>1m thick walls) */}
      <rect
        x="-460"
        y="-430"
        width="920"
        height="430"
        fill={brickWall}
        stroke="#0f172a"
        strokeWidth="6"
      />
      {/* Horizontal Stringcourse Molding Between Lantai 1 & Lantai 2 */}
      <rect
        x="-464"
        y="-195"
        width="928"
        height="16"
        fill={brickDark}
        stroke="#0f172a"
        strokeWidth="3.5"
      />
      {/* Heavy Stone Foundation Plinth */}
      <rect
        x="-468"
        y="-24"
        width="936"
        height="24"
        fill="#475569"
        stroke="#0f172a"
        strokeWidth="4"
      />

      {/* Left Wing 5-Arch Colonnade */}
      {renderArchedBay(-442, 5, "left-bay")}
      {/* Right Wing 5-Arch Colonnade */}
      {renderArchedBay(134, 5, "right-bay")}

      {/* Central Historic Gable Gate Pavilion ("BENTENG VAN DER WIJCK 1820-an") */}
      <g transform="translate(-122, -455)">
        <polygon
          points="-12,25 122,-82 256,25"
          fill="#991b1b"
          stroke="#0f172a"
          strokeWidth="5.5"
        />
        <rect
          x="0"
          y="25"
          width="244"
          height="430"
          fill="#dc2626"
          stroke="#0f172a"
          strokeWidth="5.5"
        />
        {/* Year Plaque on Gable */}
        <rect x="42" y="42" width="160" height="42" rx="8" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
        <text
          x="122"
          y="69"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans"
          fontSize="16"
          fontWeight="900"
          fill="#fde047"
        >
          FORT VAN DER WIJCK
        </text>
        {/* Upper Balustrade Window */}
        <path
          d="M 78 240 L 78 145 Q 122 102 166 145 L 166 240 Z"
          fill="#fef08a"
          opacity="0.88"
          stroke="#0f172a"
          strokeWidth="4.5"
        />
        {/* Grand Main Fortress Arch Entrance */}
        <path
          d="M 62 455 L 62 325 Q 122 268 182 325 L 182 455 Z"
          fill="#1e293b"
          stroke="#fef3c7"
          strokeWidth="5"
        />
        {/* Historic Double Wooden Gate Leaf */}
        <path
          d="M 72 455 L 72 332 Q 122 284 172 332 L 172 455 Z"
          fill="#78350f"
          stroke="#451a03"
          strokeWidth="3.5"
        />
        <line x1="122" y1="286" x2="122" y2="455" stroke="#0f172a" strokeWidth="4" />
      </g>

      {/* Weathered Mortar Cracks Only When Highlighting Restoration Need */}
      {weathered && (
        <g stroke="#0f172a" strokeWidth="3.5" fill="none" opacity="0.72">
          <path d="M -335 -370 L -318 -330 L -330 -295" />
          <path d="M 275 -385 L 292 -345 L 278 -310" />
          <path d="M 225 -140 L 245 -95 L 230 -60" />
        </g>
      )}
    </g>
  );
};

// ============================================================================
// SCENE 1 (0 - 450f | 450f): SEJARAH 1820-AN — BENTENG SEGI DELAPAN KEBUMEN
// Benteng pertahanan + asrama militer berdenah oktagonal sangat langka di RI!
// ============================================================================
const Scene1BentengSegiDelapan1820: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const planReveal = interpolate(frame, [42, 68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const planRotate = interpolate(frame, [60, 450], [0, 45], {
    extrapolateLeft: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.14} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="kebumenHistoricSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#7c2d12" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        {/* Dramatic Colonial Java Morning Sky */}
        <rect x="0" y="0" width="1080" height="1700" fill="url(#kebumenHistoricSky)" />

        {/* Distant Kebumen Mountains & Tropical Palm Silhouette */}
        <path
          d="M 0 1320 Q 250 1180 540 1280 T 1080 1230 L 1080 1700 L 0 1700 Z"
          fill="#451a03"
          opacity="0.7"
        />

        {/* Iconic Aerial 8-Sided Octagonal Fortress Blueprint Plan Above Facade */}
        <g opacity={planReveal}>
          <OctagonalFortPlan
            cx={540}
            cy={895}
            outerR={142}
            rotation={planRotate}
            showSightlines
            pulse={0.75}
            label="BENTUK SEGI DELAPAN LANGKA DI INDONESIA!"
          />
        </g>

        {/* Authentic 2-Story Terracotta Benteng Van der Wijck Facade Standing at Base */}
        <VanDerWijckFrontFacade yBase={1700} scale={0.95} />

        {/* Historic Colonial Fortress Courtyard Lawn (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#14532d" stroke="#0f172a" strokeWidth="6" />
        <rect x="0" y="1700" width="1080" height="28" fill="#64748b" stroke="#0f172a" strokeWidth="4" />

        <TopInfoCard
          category="ARSITEKTUR & SEJARAH INDONESIA (1820-AN)"
          title="BENTENG VAN DER WIJCK • KEBUMEN"
          accentColor="#ef4444"
          chips={[
            { label: "DIDIRIKAN", value: "TAHUN 1820-AN", color: "#fde047" },
            { label: "BENTUK UNIK", value: "SEGI DELAPAN LANGKA", color: "#fb923c" },
            { label: "FUNGSI GANDA", value: "BENTENG & ASRAMA", color: "#38bdf8" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Historical Dutch Garrison & Survey Builders (8 Characters, scale 0.14..0.17) */}
      {[
        { x: 105, scale: 0.14, accessory: "colonial_hat" as const, flipX: false, pose: "hold_weapon" as const },
        { x: 230, scale: 0.16, accessory: "colonial_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 355, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 480, scale: 0.16, accessory: "colonial_hat" as const, flipX: false, pose: "hold_weapon" as const },
        { x: 615, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 740, scale: 0.16, accessory: "colonial_hat" as const, flipX: true, pose: "hold_weapon" as const },
        { x: 865, scale: 0.15, accessory: "colonial_hat" as const, flipX: true, pose: "proud" as const },
        { x: 980, scale: 0.14, accessory: "headband" as const, flipX: true, pose: "lunge_action" as const },
      ].map((p, idx) => (
        <div
          key={`s1-g-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman
            scale={p.scale}
            flipX={p.flipX}
            pose={p.pose}
            accessory={p.accessory}
            face="determined"
            prop={p.pose === "hold_weapon" ? "sword" : "none"}
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (450 - 927f | 477f): DINDING BATA >1M & SPESI KUNO TANPA SEMEN
// X-Ray irisan dinding bata merah masif direkatkan kapur, pasir & adonan organik!
// ============================================================================
const Scene2DindingBataDanSpesiKuno: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const pulse = 0.65 + Math.sin(frame * 0.22) * 0.35;

  const ingredients = [
    { y: 745, icon: "🪨", title: "KAPUR TOHOR", sub: "Perekat mineral utama" },
    { y: 955, icon: "🏜️", title: "PASIR ALAMI", sub: "Agregat pengisi padat" },
    { y: 1165, icon: "🌿", title: "ADONAN ORGANIK", sub: "Penahan lembab & retak" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617", overflow: "hidden" }}>
      <SpeedLines intensity={0.1} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <pattern id="fortGrid" width="38" height="38" patternUnits="userSpaceOnUse">
            <path d="M 38 0 L 0 0 0 38" fill="none" stroke="rgba(56, 189, 248, 0.14)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="#0f172a" />
        <rect x="0" y="0" width="1080" height="1700" fill="url(#fortGrid)" />

        {/* TOP DIMENSION GAUGE: WALL THICKNESS > 1 METER */}
        <g transform="translate(390, 615)">
          <line x1="0" y1="0" x2="300" y2="0" stroke="#fde047" strokeWidth="5" />
          <line x1="0" y1="-20" x2="0" y2="20" stroke="#fde047" strokeWidth="5" />
          <line x1="300" y1="-20" x2="300" y2="20" stroke="#fde047" strokeWidth="5" />
          <rect x="35" y="-58" width="230" height="44" rx="10" fill="#7c2d12" stroke="#fde047" strokeWidth="3.5" />
          <text x="150" y="-29" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fef08a">
            TEBAL &gt; 1 METER!
          </text>
        </g>

        {/* CENTER MASSIVE RED-BRICK CROSS SECTION ("BATA MERAH + SPESI KUNO") */}
        <g transform="translate(390, 650)">
          {/* Cream-Amber Spesi Kuno Mortar Core Backdrop */}
          <rect
            x="0"
            y="0"
            width="300"
            height="1050"
            rx="6"
            fill="#fef3c7"
            stroke="#facc15"
            strokeWidth="4"
          />

          {/* Interlocking Multi-Wythe Terracotta Red Bricks */}
          {Array.from({ length: 16 }).map((_, row) => {
            const ry = 14 + row * 64;
            const offset = row % 2 === 0 ? 0 : 28;
            return (
              <g key={`row-${row}`}>
                <rect
                  x={10 + offset}
                  y={ry}
                  width="118"
                  height="48"
                  rx="4"
                  fill="#b91c1c"
                  stroke="#7f1d1d"
                  strokeWidth="3"
                />
                <rect
                  x={140 + offset}
                  y={ry}
                  width={row % 2 === 0 ? 148 : 118}
                  height="48"
                  rx="4"
                  fill="#dc2626"
                  stroke="#7f1d1d"
                  strokeWidth="3"
                />
                {row % 2 === 1 && (
                  <rect
                    x="10"
                    y={ry}
                    width="20"
                    height="48"
                    rx="3"
                    fill="#dc2626"
                    stroke="#7f1d1d"
                    strokeWidth="2.5"
                  />
                )}
              </g>
            );
          })}

          {/* Label Callout Over Mortar Seam */}
          <rect x="25" y="425" width="250" height="62" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3.5" />
          <text x="150" y="454" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fde047">
            SPESI KUNO ASLI
          </text>
          <text x="150" y="476" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#ffffff">
            Menyatu Kuat Hingga 2 Abad
          </text>
        </g>

        {/* LEFT COLUMN: THREE TRADITIONAL MORTAR INGREDIENTS LINKING TO SEAM */}
        {ingredients.map((ing, idx) => (
          <g key={`ing-${idx}`} transform={`translate(45, ${ing.y})`}>
            <line
              x1="285"
              y1="62"
              x2="345"
              y2="62"
              stroke="#38bdf8"
              strokeWidth="4.5"
              strokeDasharray="10 6"
              opacity={pulse}
            />
            <circle cx="345" cy="62" r="8" fill="#facc15" />
            <rect
              x="0"
              y="0"
              width="285"
              height="125"
              rx="18"
              fill="rgba(15, 23, 42, 0.92)"
              stroke="#38bdf8"
              strokeWidth="3.5"
            />
            <text x="142" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fde047">
              {ing.icon} {ing.title}
            </text>
            <text x="142" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#e2e8f0">
              {ing.sub}
            </text>
          </g>
        ))}

        {/* RIGHT COLUMN: ZERO MODERN CEMENT & VIBRATION/MOISTURE DAMPING */}
        <g transform="translate(735, 765)">
          <rect x="0" y="0" width="305" height="165" rx="20" fill="#450a0a" stroke="#ef4444" strokeWidth="4" />
          <text x="152" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fecaca">
            🚫 TANPA SEMEN MODERN
          </text>
          <text x="152" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#ffffff">
            Belum ada semen Portland
          </text>
          <text x="152" y="126" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fde047">
            di era 1820-an Jawa!
          </text>
        </g>

        <g transform="translate(735, 1020)">
          <rect x="0" y="0" width="305" height="175" rx="20" fill="#14532d" stroke="#4ade80" strokeWidth="4" />
          <text x="152" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#4ade80">
            🛡️ KEUNGGULAN SPESI
          </text>
          <text x="152" y="94" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#ffffff">
            • Tahan Lembab Tropis
          </text>
          <text x="152" y="132" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#bbf7d0">
            • Lentur Redam Guncangan
          </text>
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="TEKNOLOGI KONSTRUKSI 1820-AN"
          title="DINDING BATA > 1M & SPESI KUNO"
          accentColor="#38bdf8"
          chips={[
            { label: "KETEBALAN DINDING", value: "> 1 METER MASIF", color: "#f87171" },
            { label: "PEREKAT TRADISIONAL", value: "KAPUR + PASIR + ORGANIK", color: "#fde047" },
            { label: "SEMEN MODERN", value: "0% PORTLAND", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Masons & Historical Engineers Inspecting Cross-Section (9 Characters) */}
      {[
        { x: 85, scale: 0.14, accessory: "headband" as const, flipX: false, pose: "point_forward" as const },
        { x: 205, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 325, scale: 0.16, accessory: "headband" as const, flipX: false, pose: "point_forward" as const },
        { x: 450, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "lunge_action" as const },
        { x: 565, scale: 0.15, accessory: "colonial_hat" as const, flipX: false, pose: "proud" as const },
        { x: 685, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 805, scale: 0.15, accessory: "headband" as const, flipX: true, pose: "proud" as const },
        { x: 915, scale: 0.14, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 1005, scale: 0.14, accessory: "headband" as const, flipX: true, pose: "lunge_action" as const },
      ].map((p, idx) => (
        <div
          key={`s2-m-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="determined" />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (927 - 1337f | 410f): SISTEM LORONG MELINGKAR DUA LANTAI
// Arsitektur simetris berderet pelengkung bata merah tanpa titik buta (8 penjuru)
// ============================================================================
const Scene3LorongMelingkarDuaLantai: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const patrolShift = interpolate(frame, [0, 410], [0, 120]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="galleryArchSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#galleryArchSky)" />

        {/* UPPER SECTION: 8-DIRECTION SURVEILLANCE OCTAGONAL PLAN ("TANPA TITIK BUTA") */}
        <OctagonalFortPlan
          cx={540}
          cy={620}
          outerR={125}
          showSightlines
          pulse={0.85}
          label="8 PENJURU PENGAWASAN • TANPA TITIK BUTA"
        />

        {/* LOWER SECTION (Y = 895..1700): 2-STORY CURVED RED-BRICK CORRIDOR CUTAWAY */}
        <g transform="translate(50, 895)">
          {/* Exterior Sunlit Courtyard Backdrop Glimpsed Behind Arches */}
          <rect x="0" y="75" width="980" height="730" fill="#bae6fd" stroke="#0f172a" strokeWidth="6" />
          <rect x="0" y="695" width="980" height="110" fill="#15803d" />

          {/* Timber & Tile Roof Overhead Covering Upper Corridor */}
          <polygon points="-15,75 995,75 965,0 15,0" fill="#c2410c" stroke="#0f172a" strokeWidth="5.5" />

          {/* Red Brick Arcade Facade Framing Two-Story Circular Corridor */}
          <rect x="0" y="75" width="980" height="730" fill="#b91c1c" stroke="#0f172a" strokeWidth="6" />

          {/* LANTAI 2 FLOOR SLAB & BALUSTRADE */}
          <rect x="0" y="388" width="980" height="32" fill="#78350f" stroke="#0f172a" strokeWidth="4.5" />

          {/* Left Brick Staircase Connecting Lantai 1 & Lantai 2 */}
          <g transform="translate(26, 420)">
            <rect x="0" y="0" width="128" height="385" fill="#451a03" stroke="#0f172a" strokeWidth="4" />
            {[40, 85, 130, 175, 220, 265, 310].map((sy, idx) => (
              <rect
                key={`step-${idx}`}
                x={12 + idx * 14}
                y={sy}
                width="36"
                height="16"
                fill="#d97706"
                stroke="#0f172a"
                strokeWidth="2.5"
              />
            ))}
            <text x="64" y="28" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fde047">
              TANGGA
            </text>
          </g>

          {/* 5 Symmetrical Brick Arches on LANTAI 2 & LANTAI 1 */}
          {[185, 342, 499, 656, 813].map((ax, idx) => (
            <g key={`corridor-arch-${idx}`} transform={`translate(${ax}, 0)`}>
              {/* Upper Floor Archway Opening */}
              <path
                d="M 0 388 L 0 185 Q 64 115 128 185 L 128 388 Z"
                fill="#fffbeb"
                stroke="#fef08a"
                strokeWidth="4.5"
              />
              {/* Lantai 2 Guard Rail */}
              <line x1="0" y1="352" x2="128" y2="352" stroke="#1e293b" strokeWidth="5" />
              <line x1="32" y1="352" x2="32" y2="388" stroke="#1e293b" strokeWidth="4" />
              <line x1="96" y1="352" x2="96" y2="388" stroke="#1e293b" strokeWidth="4" />

              {/* Lower Floor Archway Opening Framing Courtyard */}
              <path
                d="M 0 805 L 0 545 Q 64 468 128 545 L 128 805 Z"
                fill="#0284c7"
                opacity="0.35"
                stroke="#fef08a"
                strokeWidth="4.5"
              />
              <rect x="4" y="695" width="120" height="110" fill="#16a34a" opacity="0.65" />
            </g>
          ))}

          {/* Floor Tags */}
          <rect x="720" y="96" width="235" height="44" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="#facc15" strokeWidth="3" />
          <text x="837" y="125" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fde047">
            LANTAI 2 • PENGAWASAN
          </text>
          <rect x="720" y="438" width="235" height="44" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="#38bdf8" strokeWidth="3" />
          <text x="837" y="467" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#38bdf8">
            LANTAI 1 • ASRAMA &amp; MOBILITAS
          </text>
        </g>

        {/* Compact Brick Floor Pavement (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#7c2d12" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="SISTEM SIRKULASI TAKTIS OKTAGONAL"
          title="LORONG MELINGKAR DUA LANTAI"
          accentColor="#f59e0b"
          chips={[
            { label: "ARSITEKTUR", value: "LENGKUNG BATA SIMETRIS", color: "#fb923c" },
            { label: "KEUNTUNGAN TAKTIS", value: "0 TITIK BUTA (8 ARAH)", color: "#fde047" },
            { label: "KAPASITAS", value: "AKSES CEPAT DUA LANTAI", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Guards Patrolling Both Lantai 2 (scale 0.11, feetY 1283) & Foreground Floor */}
      {[
        { x: 295 + patrolShift * 0.5, feetY: 1283, scale: 0.11, flipX: false, pose: "hold_weapon" as const },
        { x: 585 + patrolShift * 0.5, feetY: 1283, scale: 0.11, flipX: false, pose: "point_forward" as const },
        { x: 855 - patrolShift * 0.4, feetY: 1283, scale: 0.11, flipX: true, pose: "hold_weapon" as const },
        { x: 145, feetY: 1745, scale: 0.15, flipX: false, pose: "hold_weapon" as const },
        { x: 350 + patrolShift * 0.6, feetY: 1745, scale: 0.16, flipX: false, pose: "lunge_action" as const },
        { x: 590, feetY: 1745, scale: 0.15, flipX: true, pose: "proud" as const },
        { x: 785 - patrolShift * 0.5, feetY: 1745, scale: 0.16, flipX: true, pose: "hold_weapon" as const },
        { x: 945, feetY: 1745, scale: 0.15, flipX: true, pose: "point_forward" as const },
      ].map((p, idx) => (
        <div
          key={`s3-p-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: p.feetY - 1460 * p.scale,
          }}
        >
          <Stickman
            scale={p.scale}
            flipX={p.flipX}
            pose={p.pose}
            accessory="colonial_hat"
            face="determined"
            prop={p.pose === "hold_weapon" ? "sword" : "none"}
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1337 - 1753f | 416f): PEMUGARAN CAGAR BUDAYA TELITI
// Perancah pemugaran merawat bata merah & mereparasi celah pakai kapur tradisional!
// ============================================================================
const Scene4PemugaranCagarBudaya: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const liftY = interpolate(Math.sin(frame * 0.08), [-1, 1], [1235, 1460]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#e0f2fe", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="restorationSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="65%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#restorationSky)" />
        <circle cx="885" cy="525" r="78" fill="#fde047" opacity="0.65" />

        {/* Kebumen Foothills Horizon */}
        <path
          d="M 0 1440 Q 310 1320 620 1400 T 1080 1350 L 1080 1700 L 0 1700 Z"
          fill="#86efac"
        />

        {/* Restored Terracotta Benteng Van der Wijck Elevation */}
        <VanDerWijckFrontFacade yBase={1700} weathered={false} scale={0.95} />

        {/* Conservation Bamboo/Steel Scaffolding Rig Erected Along Right Wing */}
        <g transform="translate(625, 1185)">
          {[0, 115, 230, 345].map((sx) => (
            <line key={`scaf-v-${sx}`} x1={sx} y1="0" x2={sx} y2="515" stroke="#eab308" strokeWidth="8" />
          ))}
          {[85, 225, 365].map((sy) => (
            <rect
              key={`scaf-h-${sy}`}
              x="-10"
              y={sy}
              width="365"
              height="14"
              rx="4"
              fill="#b45309"
              stroke="#0f172a"
              strokeWidth="3"
            />
          ))}
          <rect x="25" y="-54" width="295" height="44" rx="10" fill="#14532d" stroke="#4ade80" strokeWidth="3.5" />
          <text x="172" y="-25" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#bbf7d0">
            🔧 ZONA PEMUGARAN TELITI
          </text>
        </g>

        {/* Moving Restoration Bucket Hoist Applying Traditional Lime Mortar */}
        <g transform={`translate(765, ${liftY})`}>
          <line x1="35" y1={1185 - liftY} x2="35" y2="0" stroke="#f8fafc" strokeWidth="4" />
          <rect x="0" y="0" width="90" height="58" rx="8" fill="#facc15" stroke="#0f172a" strokeWidth="4" />
          <text x="45" y="36" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#0f172a">
            KAPUR ✓
          </text>
        </g>

        {/* Three Heritage Conservation Notes Above Fort Roof */}
        {[
          { x: 65, title: "🧱 BATA ASLI", sub: "Warna terakota dijaga", color: "#fb923c" },
          { x: 385, title: "🥣 SPESI KAPUR", sub: "Tambal celah tanpa semen", color: "#fde047" },
          { x: 705, title: "🏛️ CAGAR BUDAYA", sub: "Utuh & terawat lestari", color: "#4ade80" },
        ].map((note, idx) => (
          <g key={`cnote-${idx}`} transform={`translate(${note.x}, 445) scale(${cardPop})`}>
            <rect x="0" y="0" width="310" height="108" rx="18" fill="rgba(15, 23, 42, 0.94)" stroke={note.color} strokeWidth="4" />
            <text x="155" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill={note.color}>
              {note.title}
            </text>
            <text x="155" y="82" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="800" fill="#e2e8f0">
              {note.sub}
            </text>
          </g>
        ))}

        {/* Compact Conservation Courtyard Stone Floor (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="PELESTARIAN CAGAR BUDAYA KEBUMEN"
          title="PEMUGARAN BERBASIS KEASLIAN"
          accentColor="#22c55e"
          chips={[
            { label: "TANTANGAN", value: "IKLIM TROPIS & LEMBAB", color: "#38bdf8" },
            { label: "METODE REPARASI", value: "SPESI KAPUR ASLI", color: "#fde047" },
            { label: "HASIL AKHIR", value: "KEASLIAN TETAP UTUH", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Restoration Engineers & Craftsmen (8 Characters, scale 0.14..0.16) */}
      {[
        { x: 95, scale: 0.14, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 225, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 375, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 515, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 655, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 785, scale: 0.15, accessory: "headband" as const, flipX: true, pose: "lunge_action" as const },
        { x: 900, scale: 0.14, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
        { x: 995, scale: 0.14, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
      ].map((p, idx) => (
        <div
          key={`s4-r-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="confident" />
        </div>
      ))}

      {/* Foreground Blueprint Table With Solid Modesty Panel Covering Waist/Legs (1660..1765) */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
        <g transform="translate(320, 1660)">
          <rect x="24" y="26" width="392" height="78" fill="#92400e" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="44" y="38" width="352" height="52" rx="4" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="18" y="26" width="24" height="108" fill="#451a03" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="398" y="26" width="24" height="108" fill="#451a03" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="0" y="0" width="440" height="28" rx="6" fill="#b45309" stroke="#0f172a" strokeWidth="5" />
          <rect x="135" y="-12" width="170" height="12" fill="#0284c7" stroke="#38bdf8" strokeWidth="2.5" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1753 - 2064f | 311f): PENUTUP & CTA — WARISAN MEGAH KEBUMEN
// ============================================================================
const Scene5PenutupWarisanKebumen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const crestRotate = frame * 0.25;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="kebumenSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#7c2d12" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#kebumenSunsetSky)" />
        <circle cx="540" cy="695" r="135" fill="#fef08a" opacity="0.45" />

        {/* Iconic Octagonal Crest Rising Over Golden Sunset */}
        <OctagonalFortPlan
          cx={540}
          cy={685}
          outerR={120}
          rotation={crestRotate}
          label="IKON OKTAGONAL LESTARI • GOMBONG, KEBUMEN"
        />

        {/* Restored Terracotta Benteng Van der Wijck Standing Proud */}
        <VanDerWijckFrontFacade yBase={1700} weathered={false} scale={0.95} />

        {/* Compact Historic Promenade Terrace (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#7c2d12" stroke="#0f172a" strokeWidth="6" />
        <rect x="0" y="1678" width="1080" height="22" fill="#facc15" stroke="#0f172a" strokeWidth="4" />

        {/* Closing Summary & CTA Architales Container */}
        <g transform={`translate(50, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="980"
            height="225"
            rx="24"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#facc15"
            strokeWidth="5"
          />
          <text x="490" y="50" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fef08a">
            🏰 BENTENG VAN DER WIJCK • WARISAN SEJARAH KEBUMEN
          </text>
          <text x="490" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#ffffff">
            1820-an Oktagonal Langka • Bata &gt;1m &amp; Spesi Kuno Tanpa Semen
          </text>
          <text x="490" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#4ade80">
            → Sistem Lorong Melingkar 2 Lantai Tetap Utuh &amp; Terawat Kini
          </text>
          <text x="490" y="194" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8">
            💬 Bangunan Bersejarah Indonesia Mana Lagi yang Wajib Dibedah Architales?
          </text>
        </g>
      </svg>

      {/* Crowd of Visitors & Heritage Architects Celebrating Preservation */}
      {[
        { x: 105, scale: 0.15, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 235, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 375, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 525, scale: 0.16, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 675, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 815, scale: 0.16, accessory: "headband" as const, flipX: true, pose: "proud" as const },
        { x: 945, scale: 0.14, accessory: "none" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s5-v-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="confident" />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: BENTENG VAN DER WIJCK KEBUMEN (TIMEFORGE STYLE)
// ============================================================================
export const BentengVanDerWijckExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16" }}>
      <Audio src={staticFile("audio/benteng_van_der_wijck_narasi.mp3")} />

      <CoverBadge
        label="ARSITEKTUR & SEJARAH"
        title="BENTENG SEGI DELAPAN?"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark />

      <Series>
        <Series.Sequence durationInFrames={450}>
          <Scene1BentengSegiDelapan1820 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={477}>
          <Scene2DindingBataDanSpesiKuno />
        </Series.Sequence>
        <Series.Sequence durationInFrames={410}>
          <Scene3LorongMelingkarDuaLantai />
        </Series.Sequence>
        <Series.Sequence durationInFrames={416}>
          <Scene4PemugaranCagarBudaya />
        </Series.Sequence>
        <Series.Sequence durationInFrames={311}>
          <Scene5PenutupWarisanKebumen />
        </Series.Sequence>
      </Series>

      <KineticSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
