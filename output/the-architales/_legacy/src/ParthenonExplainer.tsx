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
import kineticSubtitlesData from "../content/parthenon-athena/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 1904; // 62.46s @ 30 FPS + 30f padding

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
// AUTHENTIC PENTELIKON MARBLE DORIC COLUMN WITH SUBTLE ENTASIS BULGE
// ============================================================================
const DoricEntasisColumn: React.FC<{
  x: number;
  baseY: number;
  height: number;
  width?: number;
  entasis?: number;
  fill?: string;
}> = ({
  x,
  baseY,
  height,
  width = 44,
  entasis = 4,
  fill = "#f8fafc",
}) => {
  const hw = width / 2;
  const topW = hw * 0.84;
  return (
    <g transform={`translate(${x}, ${baseY})`}>
      {/* Subtle Entasis Swelling Shaft */}
      <path
        d={`M ${-hw} 0 Q ${-hw - entasis} ${-height * 0.45} ${-topW} ${-height + 22} L ${topW} ${-height + 22} Q ${hw + entasis} ${-height * 0.45} ${hw} 0 Z`}
        fill={fill}
        stroke="#334155"
        strokeWidth="3.5"
      />
      {/* Vertical Fluting Shadow Lines */}
      <line x1={-hw * 0.42} y1="-4" x2={-topW * 0.42} y2={-height + 24} stroke="#cbd5e1" strokeWidth="2.5" />
      <line x1="0" y1="-4" x2="0" y2={-height + 24} stroke="#cbd5e1" strokeWidth="2.5" />
      <line x1={hw * 0.42} y1="-4" x2={topW * 0.42} y2={-height + 24} stroke="#cbd5e1" strokeWidth="2.5" />
      {/* Classical Doric Echinus & Square Abacus Capital */}
      <polygon
        points={`${-topW - 2},${-height + 22} ${topW + 2},${-height + 22} ${hw + 6},${-height + 10} ${-hw - 6},${-height + 10}`}
        fill="#e2e8f0"
        stroke="#334155"
        strokeWidth="3"
      />
      <rect
        x={-hw - 8}
        y={-height}
        width={width + 16}
        height="12"
        rx="2"
        fill="#f1f5f9"
        stroke="#334155"
        strokeWidth="3"
      />
    </g>
  );
};

// ============================================================================
// AUTHENTIC PARTHENON ACROPOLIS TEMPLE (OCTASTYLE MARBLE + CREPIDOMA)
// ============================================================================
const ParthenonAcropolisTemple: React.FC<{
  yBase?: number;
  scale?: number;
  mode?: "complete" | "damaged_restoring";
}> = ({ yBase = 1525, scale = 1, mode = "complete" }) => {
  const isDamaged = mode === "damaged_restoring";
  const cols = [-315, -225, -135, -45, 45, 135, 225, 315];

  return (
    <g transform={`translate(540, ${yBase}) scale(${scale})`}>
      {/* Dark Shadowed Inner Cella Behind Colonnade */}
      <rect x="-340" y="-335" width="680" height="260" fill="#1e293b" />

      {/* 8 Octastyle Pentelikon Marble Doric Columns With Subtle Convex Stylobate Curvature */}
      {cols.map((cx, idx) => {
        const distFromCenter = Math.abs(cx) / 315;
        const curveRaise = (1 - distFromCenter * distFromCenter) * 9;
        const missingTop = isDamaged && idx === 6;
        return (
          <DoricEntasisColumn
            key={`doric-${idx}`}
            x={cx}
            baseY={-74 - curveRaise}
            height={missingTop ? 185 : 265}
            width={40}
            entasis={4}
          />
        );
      })}

      {/* 3-Tier Stepped Marble Crepidoma & Slightly Convex Stylobate Platform */}
      <path
        d="M -395 -48 Q 0 -64 395 -48 L 395 -24 L -395 -24 Z"
        fill="#e2e8f0"
        stroke="#334155"
        strokeWidth="4"
      />
      <path
        d="M -375 -74 Q 0 -90 375 -74 L 375 -48 Q 0 -64 -375 -48 Z"
        fill="#f8fafc"
        stroke="#334155"
        strokeWidth="4"
      />
      <rect x="-415" y="-24" width="830" height="24" fill="#cbd5e1" stroke="#334155" strokeWidth="4" />

      {/* Classical Entablature (Architrave + Triglyphs Frieze) */}
      <path
        d={
          isDamaged
            ? "M -378 -395 Q -120 -408 175 -398 L 175 -336 Q -120 -346 -378 -336 Z"
            : "M -378 -395 Q 0 -414 378 -395 L 378 -336 Q 0 -354 -378 -336 Z"
        }
        fill="#f1f5f9"
        stroke="#334155"
        strokeWidth="4.5"
      />
      {/* Triglyph Vertical Marks Along Frieze */}
      {[-320, -240, -160, -80, 0, 80, 160, 240, 320].map((tx, idx) => {
        if (isDamaged && tx > 180) return null;
        return (
          <rect
            key={`trig-${idx}`}
            x={tx - 10}
            y="-388"
            width="20"
            height="28"
            fill="#cbd5e1"
            stroke="#475569"
            strokeWidth="2"
          />
        );
      })}

      {/* Classical Triangular Pediment Crown With Carved Sculpture Niche */}
      {isDamaged ? (
        <polygon
          points="-395,-395 -15,-510 175,-452 175,-398"
          fill="#e2e8f0"
          stroke="#334155"
          strokeWidth="5"
        />
      ) : (
        <g>
          <polygon
            points="-398,-395 0,-518 398,-395"
            fill="#f8fafc"
            stroke="#334155"
            strokeWidth="5"
          />
          <polygon
            points="-315,-406 0,-492 315,-406"
            fill="#94a3b8"
            stroke="#475569"
            strokeWidth="3.5"
          />
          {/* Subtle Relief Pediment Figures */}
          {[-145, -75, 0, 75, 145].map((rx, idx) => (
            <ellipse
              key={`ped-statue-${idx}`}
              cx={rx}
              cy={-424 - (1 - Math.abs(rx) / 220) * 18}
              rx="14"
              ry={26 - Math.abs(rx) * 0.08}
              fill="#f8fafc"
            />
          ))}
        </g>
      )}
    </g>
  );
};

// ============================================================================
// SCENE 1 (0 - 430f | 430f): PARTHENON ABAD KE-5 SM (447-432 SM) ATHENA
// Iktinos & Kallikrates menggunakan puluhan ribu ton marmer Pentelikon!
// ============================================================================
const Scene1SejarahAbad5SMAthena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const revealChips = interpolate(frame, [45, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.14} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="athensGoldenSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1525" fill="url(#athensGoldenSky)" />

        {/* Distant Mount Pentelicus Quarry Horizon */}
        <polygon points="710,1525 945,1075 1170,1525" fill="#1e3a5f" opacity="0.58" />
        <circle cx="540" cy="865" r="195" fill="#fef08a" opacity="0.22" />

        {/* Callout Pills Revealed Cleanly Below CoverBadge Space */}
        <g opacity={revealChips}>
          <g transform="translate(80, 745)">
            <rect x="0" y="0" width="420" height="92" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#fde047" strokeWidth="3.5" />
            <text x="210" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
              📐 IKTINOS &amp; KALLIKRATES
            </text>
            <text x="210" y="72" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="800" fill="#e2e8f0">
              Dibangun Abad ke-5 SM (447–432 SM)
            </text>
          </g>
          <g transform="translate(580, 745)">
            <rect x="0" y="0" width="420" height="92" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3.5" />
            <text x="210" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#38bdf8">
              ⛰️ MARMER PENTELIKON
            </text>
            <text x="210" y="72" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="800" fill="#e2e8f0">
              Puluhan Ribu Ton Tanpa Semen!
            </text>
          </g>
        </g>

        {/* Acropolis Limestone Hill & Rugged Bluff */}
        <path d="M 45 1700 L 115 1525 L 965 1525 L 1035 1700 Z" fill="#57534e" stroke="#0f172a" strokeWidth="5" />

        {/* Authentic Classical Marble Parthenon Rising Atop Acropolis */}
        <ParthenonAcropolisTemple yBase={1525} scale={0.96} />

        {/* Compact Limestone Plaza Foreground (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#44403c" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="KEAJAIBAN YUNANI KUNO (447–432 SM)"
          title="PARTHENON • ACROPOLIS, ATHENA"
          accentColor="#f59e0b"
          chips={[
            { label: "ARSITEK KLASIK", value: "IKTINOS & KALLIKRATES", color: "#fde047" },
            { label: "MATERIAL", value: "MARMER PENTELIKON", color: "#f8fafc" },
            { label: "RAHASIA GEOMETRI", value: "0 GARIS LURUS SEJATI", color: "#38bdf8" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Greek Architects & Sculptors On Acropolis Plaza (8 Characters, scale 0.14..0.16) */}
      {[
        { x: 95, scale: 0.14, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 220, scale: 0.16, accessory: "none" as const, flipX: false, pose: "point_forward" as const },
        { x: 345, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 475, scale: 0.16, accessory: "none" as const, flipX: false, pose: "point_forward" as const },
        { x: 605, scale: 0.16, accessory: "headband" as const, flipX: true, pose: "point_forward" as const },
        { x: 735, scale: 0.15, accessory: "none" as const, flipX: true, pose: "proud" as const },
        { x: 860, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
        { x: 975, scale: 0.14, accessory: "headband" as const, flipX: true, pose: "lunge_action" as const },
      ].map((p, idx) => (
        <div
          key={`s1-g-${idx}`}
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
// SCENE 2 (430 - 870f | 440f): ILUSI OPTIK ARSITEKTUR — ENTASIS & CURVATURE
// Lantai dibuat sedikit melengkung cembung & pilar menggembung halus di tengah!
// ============================================================================
const Scene2IlusiOptikEntasisDanCurvature: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const rayPulse = 0.65 + Math.sin(frame * 0.2) * 0.35;

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617", overflow: "hidden" }}>
      <SpeedLines intensity={0.1} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <pattern id="athensOpticsGrid" width="38" height="38" patternUnits="userSpaceOnUse">
            <path d="M 38 0 L 0 0 0 38" fill="none" stroke="rgba(56, 189, 248, 0.14)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="#0f172a" />
        <rect x="0" y="0" width="1080" height="1700" fill="url(#athensOpticsGrid)" />

        {/* TOP COMPARISON PANELS: STRAIGHT SAGGING ILLUSION VS CONVEX ARCH FIX */}
        <g transform={`translate(55, 435) scale(${cardPop})`}>
          <rect x="0" y="0" width="465" height="150" rx="20" fill="#450a0a" stroke="#ef4444" strokeWidth="4" />
          <text x="232" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fecaca">
            ❌ JIKA DIBUAT LURUS KAKU:
          </text>
          {/* Sagging Optical Concave Red Curve */}
          <path d="M 55 82 Q 232 108 410 82" fill="none" stroke="#ef4444" strokeWidth="6" />
          <text x="232" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="800" fill="#fde047">
            Mata Manusia Melihatnya Cekung!
          </text>
        </g>

        <g transform={`translate(560, 435) scale(${cardPop})`}>
          <rect x="0" y="0" width="465" height="150" rx="20" fill="#14532d" stroke="#4ade80" strokeWidth="4" />
          <text x="232" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#4ade80">
            ✅ TRIK OPTIK PARTHENON:
          </text>
          {/* Perfectly Straight Perceived Line */}
          <line x1="55" y1="88" x2="410" y2="88" stroke="#4ade80" strokeWidth="6" />
          <text x="232" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15.5" fontWeight="800" fill="#dcfce7">
            Terlihat Lurus Sempurna Dari Jauh!
          </text>
        </g>

        {/* CENTER EXAGGERATED ARCHITECTURAL OPTICS CUTAWAY (ENTASIS + CURVATURE) */}
        <g transform="translate(540, 1465)">
          {/* Dotted True Horizontal Line vs Upward Convex Curved Floor ("CURVATURE") */}
          <line x1="-385" y1="0" x2="385" y2="0" stroke="#ef4444" strokeWidth="4" strokeDasharray="12 8" />
          <path
            d="M -395 0 Q 0 -75 395 0 L 395 44 Q 0 -22 -395 44 Z"
            fill="#e2e8f0"
            stroke="#4ade80"
            strokeWidth="5"
          />

          {/* Three Exaggerated Entasis Marble Columns Proving Convex Mid-Shaft Swell */}
          {[-245, 0, 245].map((cx, idx) => {
            const archLift = idx === 1 ? 37 : 22;
            return (
              <g key={`ent-${idx}`} transform={`translate(${cx}, ${-archLift})`}>
                {/* Dotted Vertical Geometric Straight Line */}
                <rect x="-32" y="-520" width="64" height="520" fill="none" stroke="#ef4444" strokeWidth="3" strokeDasharray="10 8" />
                {/* Glowing Gently Swelling Entasis Shaft */}
                <path
                  d="M -36 0 Q -54 -250 -26 -520 L 26 -520 Q 54 -250 36 0 Z"
                  fill="#f8fafc"
                  stroke="#fde047"
                  strokeWidth="5"
                />
                <line x1="0" y1="-15" x2="0" y2="-505" stroke="#cbd5e1" strokeWidth="3" />
                {/* Lateral Swell Arrows On Central Column */}
                {idx === 1 && (
                  <g opacity={rayPulse}>
                    <line x1="-76" y1="-260" x2="-46" y2="-260" stroke="#38bdf8" strokeWidth="5" />
                    <line x1="76" y1="-260" x2="46" y2="-260" stroke="#38bdf8" strokeWidth="5" />
                  </g>
                )}
              </g>
            );
          })}

          {/* Slightly Convex Bowed Roof Entablature Beam */}
          <path
            d="M -385 -555 Q 0 -615 385 -555 L 385 -515 Q 0 -570 -385 -515 Z"
            fill="#f1f5f9"
            stroke="#38bdf8"
            strokeWidth="5"
          />

          {/* Clear Callout Labels Anchored to Curve & Column Swell */}
          <g transform="translate(0, -310)">
            <rect x="-155" y="0" width="310" height="72" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#fde047" strokeWidth="3.5" />
            <text x="0" y="31" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#fde047">
              1. ENTASIS PILAR
            </text>
            <text x="0" y="56" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#ffffff">
              Menggembung Halus di Tengah
            </text>
          </g>

          <g transform="translate(0, 62)">
            <rect x="-205" y="0" width="410" height="70" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
            <text x="0" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
              2. CURVATURE LANTAI (+11 CM CEMBUNG)
            </text>
            <text x="0" y="55" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14.5" fontWeight="800" fill="#dcfce7">
              Kompensasi Optik Agar Tampak Datar Rata!
            </text>
          </g>
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="ILUSI OPTIK ARSITEKTUR YUNANI"
          title="RAHASIA ENTASIS & CURVATURE"
          accentColor="#38bdf8"
          chips={[
            { label: "LANTAI STYLOBATE", value: "MELENGKUNG CEMBUNG", color: "#4ade80" },
            { label: "BATANG PILAR", value: "MENGGEMBUNG HALUS", color: "#fde047" },
            { label: "HASIL VISUAL", value: "LURUS SEMPURNA DI MATA", color: "#38bdf8" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Optical Geometric Surveyors Checking Sightlines (8 Characters) */}
      {[
        { x: 95, scale: 0.14, accessory: "headband" as const, flipX: false, pose: "point_forward" as const },
        { x: 225, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 355, scale: 0.16, accessory: "none" as const, flipX: false, pose: "point_forward" as const },
        { x: 485, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 605, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 735, scale: 0.15, accessory: "none" as const, flipX: true, pose: "proud" as const },
        { x: 860, scale: 0.15, accessory: "headband" as const, flipX: true, pose: "lunge_action" as const },
        { x: 980, scale: 0.14, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
      ].map((p, idx) => (
        <div
          key={`s2-o-${idx}`}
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
// SCENE 3 (870 - 1245f | 375f): PULUHAN RIBU TON MARMER TANPA SEMEN!
// Drum kolom marmer dipahat super presisi menyatu lewat pasak batu kuno
// ============================================================================
const Scene3MarmerPentelikonTanpaSemen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const drumDrop = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 12, stiffness: 95 },
  });
  const topDrumY = interpolate(drumDrop, [0, 1], [-185, 0]);
  const pulse = 0.65 + Math.sin(frame * 0.2) * 0.35;

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617", overflow: "hidden" }}>
      <SpeedLines intensity={0.1} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <pattern id="drumGrid" width="38" height="38" patternUnits="userSpaceOnUse">
            <path d="M 38 0 L 0 0 0 38" fill="none" stroke="rgba(56, 189, 248, 0.14)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="#0f172a" />
        <rect x="0" y="0" width="1080" height="1700" fill="url(#drumGrid)" />

        {/* ZERO CEMENT BANNER */}
        <g transform="translate(320, 445)">
          <rect x="0" y="0" width="440" height="64" rx="16" fill="#450a0a" stroke="#ef4444" strokeWidth="4" />
          <text x="220" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#fecaca">
            🚫 0% SEMEN PEREKAT!
          </text>
        </g>

        {/* CENTER X-RAY CUTAWAY: PRECISION MARBLE COLUMN DRUMS LOCKING TOGETHER */}
        <g transform="translate(540, 1210)">
          {/* Bottom Stationary Marble Column Drum */}
          <rect x="-155" y="10" width="310" height="225" rx="8" fill="#e2e8f0" stroke="#64748b" strokeWidth="5" />
          {/* Internal Centering Empolion Dowel Housing */}
          <rect x="-24" y="10" width="48" height="90" fill="#1e293b" stroke="#facc15" strokeWidth="3.5" />
          {/* Fluted Marble Grooves */}
          {[-95, -55, 55, 95].map((fx) => (
            <line key={`f-bot-${fx}`} x1={fx} y1="18" x2={fx} y2="225" stroke="#94a3b8" strokeWidth="4" />
          ))}

          {/* Top Marble Drum Sliding Precision Downward To Lock Seam */}
          <g transform={`translate(0, ${topDrumY})`}>
            <rect x="-155" y="-235" width="310" height="245" rx="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="5" />
            <rect x="-24" y="-85" width="48" height="95" fill="#1e293b" stroke="#38bdf8" strokeWidth="3.5" />
            {[-95, -55, 55, 95].map((fx) => (
              <line key={`f-top-${fx}`} x1={fx} y1="-225" x2={fx} y2="2" stroke="#cbd5e1" strokeWidth="4" />
            ))}
            {/* Stone Centering Dowel Pin Locked Between Drums */}
            <rect x="-18" y="-75" width="36" height="165" rx="4" fill="#facc15" stroke="#0f172a" strokeWidth="4" />
            <text x="0" y="14" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#0f172a" transform="rotate(-90 0 14)">
              PASAK BATU
            </text>
          </g>
        </g>

        {/* Left & Right Material & Precision Callout Panels */}
        <g transform="translate(55, 760)">
          <rect x="0" y="0" width="315" height="135" rx="18" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3.5" />
          <text x="157" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
            🪨 PAHAT SUPER PRESISI
          </text>
          <text x="157" y="82" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#ffffff">
            Permukaan marmer menyatu
          </text>
          <text x="157" y="112" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#cbd5e1">
            hampir tanpa celah udara!
          </text>
          <line x1="157" y1="135" x2="325" y2="395" stroke="#facc15" strokeWidth="4" strokeDasharray="10 6" opacity={pulse} />
        </g>

        <g transform="translate(710, 760)">
          <rect x="0" y="0" width="315" height="135" rx="18" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
          <text x="157" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#4ade80">
            🛡️ TAHAN RIBUAN TAHUN
          </text>
          <text x="157" y="82" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#ffffff">
            Menopang atap raksasa
          </text>
          <text x="157" y="112" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#bbf7d0">
            &amp; guncangan gempa bumi!
          </text>
          <line x1="157" y1="135" x2="-15" y2="395" stroke="#4ade80" strokeWidth="4" strokeDasharray="10 6" opacity={pulse} />
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="KONSTRUKSI MARMER PENTELIKON"
          title="SUSUNAN PRESISI TANPA SEMEN"
          accentColor="#f59e0b"
          chips={[
            { label: "BERAT TOTAL", value: "PULUHAN RIBU TON", color: "#fde047" },
            { label: "PEREKAT", value: "0% SEMEN (PASAK)", color: "#f87171" },
            { label: "KETAHANAN", value: "RIBUAN TAHUN", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Greek Stone Carvers & Engineers (8 Characters) */}
      {[
        { x: 95, scale: 0.14, accessory: "headband" as const, flipX: false, pose: "lunge_action" as const },
        { x: 220, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 350, scale: 0.16, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 475, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "point_forward" as const },
        { x: 605, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
        { x: 735, scale: 0.15, accessory: "none" as const, flipX: true, pose: "lunge_action" as const },
        { x: 860, scale: 0.15, accessory: "headband" as const, flipX: true, pose: "point_forward" as const },
        { x: 980, scale: 0.14, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s3-m-${idx}`}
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
// SCENE 4 (1245 - 1599f | 354f): RESTORASI MODERN — PASAK TITANIUM ANTI-KARAT
// Memindai & menyusun kembali kepingan marmer asli tanpa merusak batu!
// ============================================================================
const Scene4RestorasiModernPasakTitanium: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const joinSlide = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: { damping: 14 },
  });
  const fragGap = interpolate(joinSlide, [0, 1], [64, 4]);
  const scanY = interpolate(Math.sin(frame * 0.09), [-1, 1], [1085, 1465]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#bae6fd", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="restoreAthensSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="65%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1525" fill="url(#restoreAthensSky)" />
        <circle cx="885" cy="495" r="78" fill="#fde047" opacity="0.68" />

        {/* Acropolis Hill Bluff */}
        <path d="M 45 1700 L 115 1525 L 965 1525 L 1035 1700 Z" fill="#57534e" stroke="#0f172a" strokeWidth="5" />

        {/* Parthenon Under Modern Precision Restoration */}
        <ParthenonAcropolisTemple yBase={1525} scale={0.96} mode="damaged_restoring" />

        {/* Restoration Steel Crane & Scaffolding on Right Wing */}
        <g transform="translate(690, 955)">
          <line x1="0" y1="0" x2="0" y2="570" stroke="#eab308" strokeWidth="10" />
          <line x1="165" y1="0" x2="165" y2="570" stroke="#eab308" strokeWidth="10" />
          {[140, 290, 440].map((sy) => (
            <rect key={`r-plat-${sy}`} x="-18" y={sy} width="200" height="14" rx="4" fill="#b45309" stroke="#0f172a" strokeWidth="3" />
          ))}
        </g>

        {/* Laser Scanning Plane Across Damaged Marble Column Drum */}
        <line x1="205" y1={scanY} x2="875" y2={scanY} stroke="#22d3ee" strokeWidth="5.5" />
        <rect x="205" y={scanY - 14} width="670" height="28" fill="#22d3ee" opacity="0.2" />

        {/* IN-WORLD ZOOM CALLOUT: TITANIUM ANTI-RUST DOWEL JOINING MARBLE FRAGMENTS */}
        <g transform={`translate(185, 510) scale(${cardPop})`}>
          <rect x="0" y="0" width="710" height="310" rx="22" fill="rgba(15, 23, 42, 0.96)" stroke="#22d3ee" strokeWidth="5" />
          <text x="355" y="46" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#67e8f9">
            🔩 RESTORASI PRESISI: PASAK TITANIUM ANTI-KARAT
          </text>

          {/* Left Original Marble Fragment + Right Fragment Snapping Over Titanium Pin */}
          <g transform="translate(355, 165)">
            {/* Silver-Cyan Threaded Titanium Rod Inside Center Seam */}
            <rect x="-95" y="-12" width="190" height="24" rx="5" fill="#22d3ee" stroke="#ffffff" strokeWidth="2.5" />
            <rect x={-195 - fragGap} y="-48" width="165" height="96" rx="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="4" />
            <text x={-112 - fragGap} y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#0f172a">
              KEPING ASLI
            </text>
            <rect x={30 + fragGap} y="-48" width="165" height="96" rx="8" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="4" />
            <text x={112 + fragGap} y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#0f172a">
              KEPING ASLI
            </text>
          </g>

          <text x="355" y="254" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#4ade80">
            ✓ Anti-Karat &amp; Tidak Memuai (🚫 Gantikan Besi Berkarat!)
          </text>
          <text x="355" y="286" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#cbd5e1">
            Dipindai 3D Untuk Menjaga Keaslian Struktur Marmer Pentelikon
          </text>
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="PROYEK RESTORASI PRESISI MODERN"
          title="PENYUSUNAN ULANG & PASAK TITANIUM"
          accentColor="#22c55e"
          chips={[
            { label: "METODE", value: "SCAN 3D KEPINGAN ASLI", color: "#38bdf8" },
            { label: "PENGIKAT BARU", value: "PASAK TITANIUM", color: "#4ade80" },
            { label: "KEUNGGULAN", value: "100% ANTI-KARAT", color: "#fde047" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Modern Conservation Team & Crane Engineers (8 Characters) */}
      {[
        { x: 95, scale: 0.14, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 225, scale: 0.15, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 375, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 525, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 665, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 815, scale: 0.15, accessory: "none" as const, flipX: true, pose: "proud" as const },
        { x: 955, scale: 0.14, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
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

      {/* Foreground Scanner Console & Blueprint Table (Modesty Panel Covers Waist/Legs Cleanly) */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
        <g transform="translate(320, 1660)">
          <rect x="24" y="26" width="392" height="78" fill="#334155" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="44" y="38" width="352" height="52" rx="4" fill="#1e293b" stroke="#22d3ee" strokeWidth="3" />
          <rect x="18" y="26" width="24" height="108" fill="#0f172a" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="398" y="26" width="24" height="108" fill="#0f172a" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="0" y="0" width="440" height="28" rx="6" fill="#475569" stroke="#0f172a" strokeWidth="5" />
          <rect x="145" y="-42" width="150" height="42" rx="4" fill="#0284c7" stroke="#22d3ee" strokeWidth="3" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1599 - 1904f | 305f): PENUTUP & CTA — WARISAN ABADI ATHENA
// ============================================================================
const Scene5PenutupAcropolisAthena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="acropolisSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#9a3412" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1525" fill="url(#acropolisSunsetSky)" />
        <circle cx="540" cy="835" r="195" fill="#fef08a" opacity="0.34" />

        <path d="M 45 1700 L 115 1525 L 965 1525 L 1035 1700 Z" fill="#57534e" stroke="#0f172a" strokeWidth="5" />
        <ParthenonAcropolisTemple yBase={1525} scale={0.96} />

        <rect x="0" y="1700" width="1080" height="220" fill="#44403c" stroke="#0f172a" strokeWidth="6" />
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
            🏛️ PARTHENON ATHENA • KECERDASAN OPTIK ABAD KE-5 SM
          </text>
          <text x="490" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#ffffff">
            Iktinos &amp; Kallikrates • Marmer Pentelikon Tanpa Semen
          </text>
          <text x="490" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#4ade80">
            → Ilusi Optik Entasis &amp; Curvature + Restorasi Pasak Titanium Modern
          </text>
          <text x="490" y="194" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8">
            💬 Keajaiban Arsitektur Dunia Mana Lagi yang Wajib Dibedah Architales?
          </text>
        </g>
      </svg>

      {/* Crowd of Visitors, Archaeologists & Architects Admiring Parthenon */}
      {[
        { x: 105, scale: 0.15, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 240, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 380, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 525, scale: 0.16, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 670, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 810, scale: 0.16, accessory: "headband" as const, flipX: true, pose: "proud" as const },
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
// MAIN COMPOSITION: PARTHENON ATHENA YUNANI (TIMEFORGE STYLE)
// ============================================================================
export const ParthenonExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16" }}>
      <Audio src={staticFile("audio/parthenon_narasi.mp3")} />

      <CoverBadge
        label="ARSITEKTUR KLASIK"
        title="TAK ADA SATU GARIS LURUS?"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark />

      <Series>
        <Series.Sequence durationInFrames={430}>
          <Scene1SejarahAbad5SMAthena />
        </Series.Sequence>
        <Series.Sequence durationInFrames={440}>
          <Scene2IlusiOptikEntasisDanCurvature />
        </Series.Sequence>
        <Series.Sequence durationInFrames={375}>
          <Scene3MarmerPentelikonTanpaSemen />
        </Series.Sequence>
        <Series.Sequence durationInFrames={354}>
          <Scene4RestorasiModernPasakTitanium />
        </Series.Sequence>
        <Series.Sequence durationInFrames={305}>
          <Scene5PenutupAcropolisAthena />
        </Series.Sequence>
      </Series>

      <KineticSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
