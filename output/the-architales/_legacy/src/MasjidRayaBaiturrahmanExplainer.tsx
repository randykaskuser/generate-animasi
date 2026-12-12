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
import kineticSubtitlesData from "../content/masjid-raya-baiturrahman/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 2114; // 69.46s @ 30 FPS + 30f padding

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
// SIGNATURE BLACK SHINGLED BULBOUS MUGHAL DOME (SIRAP KAYU ULIN)
// ============================================================================
const BlackUlinDome: React.FC<{
  cx: number;
  baseY: number;
  width: number;
  height: number;
}> = ({ cx, baseY, width, height }) => {
  const hw = width / 2;
  return (
    <g transform={`translate(${cx}, ${baseY})`}>
      {/* Octagonal White Drum Base */}
      <rect
        x={-hw * 0.78}
        y={-height * 0.24}
        width={width * 0.78}
        height={height * 0.24}
        fill="#f8fafc"
        stroke="#0f172a"
        strokeWidth="4"
      />
      {/* Bulbous Dark Charcoal Wood-Shingled Onion Dome */}
      <path
        d={`M ${-hw * 0.84} ${-height * 0.22} C ${-hw * 1.18} ${-height * 0.52}, ${-hw * 0.65} ${-height * 0.88}, 0 ${-height} C ${hw * 0.65} ${-height * 0.88}, ${hw * 1.18} ${-height * 0.52}, ${hw * 0.84} ${-height * 0.22} Z`}
        fill="#1e293b"
        stroke="#020617"
        strokeWidth="4.5"
      />
      {/* Vertical Timber Shingle Ribs & Shading */}
      <path
        d={`M 0 ${-height} C ${-hw * 0.42} ${-height * 0.75}, ${-hw * 0.45} ${-height * 0.4}, ${-hw * 0.36} ${-height * 0.22}`}
        fill="none"
        stroke="#475569"
        strokeWidth="3"
      />
      <path
        d={`M 0 ${-height} C ${hw * 0.42} ${-height * 0.75}, ${hw * 0.45} ${-height * 0.4}, ${hw * 0.36} ${-height * 0.22}`}
        fill="none"
        stroke="#475569"
        strokeWidth="3"
      />
      {/* Golden Mustaka / Crescent Spire */}
      <line x1="0" y1={-height} x2="0" y2={-height - height * 0.24} stroke="#facc15" strokeWidth="4.5" />
      <circle cx="0" cy={-height - height * 0.14} r="6" fill="#fde047" stroke="#0f172a" strokeWidth="2" />
      <circle cx="0" cy={-height - height * 0.28} r="8" fill="none" stroke="#facc15" strokeWidth="3.5" />
    </g>
  );
};

// ============================================================================
// AUTHENTIC MASJID RAYA BAITURRAHMAN ELEVATION (MUGHAL + EROPA + NUSANTARA)
// ============================================================================
const BaiturrahmanMosqueElevation: React.FC<{
  yBase?: number;
  scale?: number;
}> = ({ yBase = 1700, scale = 1 }) => {
  return (
    <g transform={`translate(540, ${yBase}) scale(${scale})`}>
      {/* Tall Iconic White-and-Black Banded Minaret Rising on Right Wing */}
      <g transform="translate(390, -280)">
        <rect x="-26" y="-430" width="52" height="430" fill="#f8fafc" stroke="#0f172a" strokeWidth="4.5" />
        <rect x="-34" y="-335" width="68" height="16" fill="#0f172a" />
        <rect x="-34" y="-215" width="68" height="16" fill="#0f172a" />
        <BlackUlinDome cx={0} baseY={-430} width={58} height={74} />
      </g>

      {/* Outer Flanking Pavilion Domes (Left & Right) */}
      <BlackUlinDome cx={-355} baseY={-255} width={108} height={118} />
      <BlackUlinDome cx={355} baseY={-255} width={108} height={118} />

      {/* Inner Flanking Mughal Domes */}
      <BlackUlinDome cx={-205} baseY={-275} width={132} height={145} />
      <BlackUlinDome cx={205} baseY={-275} width={132} height={145} />

      {/* Grand Central Bulbous Black Ulin Dome */}
      <BlackUlinDome cx={0} baseY={-330} width={220} height={240} />

      {/* Main Whitewashed Mosque Hall Body + European Classical Cornice */}
      <rect
        x="-445"
        y="-275"
        width="890"
        height="250"
        fill="#f8fafc"
        stroke="#0f172a"
        strokeWidth="5.5"
      />
      <rect
        x="-455"
        y="-290"
        width="910"
        height="22"
        fill="#e2e8f0"
        stroke="#0f172a"
        strokeWidth="4"
      />

      {/* Elevated Center Portico Iwan (Gerrit Bruins Mughal Portal) */}
      <rect
        x="-145"
        y="-335"
        width="290"
        height="310"
        fill="#ffffff"
        stroke="#0f172a"
        strokeWidth="5.5"
      />
      <rect x="-155" y="-348" width="310" height="20" fill="#cbd5e1" stroke="#0f172a" strokeWidth="4" />

      {/* Three Pointed Mughal Arches In Center Portico */}
      {[-88, 0, 88].map((ax, idx) => (
        <g key={`c-arch-${idx}`} transform={`translate(${ax}, -25)`}>
          <path
            d="M -32 0 L -32 -165 Q 0 -235 32 -165 L 32 0 Z"
            fill="#0f172a"
            stroke="#f59e0b"
            strokeWidth="3.5"
          />
          {/* Nusantara Floral Medallion Above Pointed Arch */}
          <circle cx="0" cy="-242" r="9" fill="#d97706" />
        </g>
      ))}

      {/* Symmetrical Wing Colonnade Arches */}
      {[-395, -325, -255, -185, 185, 255, 325, 395].map((wx, idx) => (
        <path
          key={`w-arch-${idx}`}
          d={`M ${wx - 22} -25 L ${wx - 22} -175 Q ${wx} -222 ${wx + 22} -175 L ${wx + 22} -25 Z`}
          fill="#1e293b"
          stroke="#94a3b8"
          strokeWidth="3"
        />
      ))}

      {/* Raised Mosque Granite Plinth Base */}
      <rect
        x="-465"
        y="-25"
        width="930"
        height="25"
        fill="#64748b"
        stroke="#0f172a"
        strokeWidth="4.5"
      />
    </g>
  );
};

// ============================================================================
// GIANT ELECTRIC NABAWI-STYLE UMBRELLA (RENOVASI 2017 - OPEN/CLOSE)
// ============================================================================
const NabawiElectricUmbrella: React.FC<{
  x: number;
  yBase: number;
  scale?: number;
  openRatio?: number;
}> = ({ x, yBase, scale = 1, openRatio = 1 }) => {
  const spread = interpolate(openRatio, [0, 1], [30, 138]);
  const canopyDip = interpolate(openRatio, [0, 1], [-85, -245]);

  return (
    <g transform={`translate(${x}, ${yBase}) scale(${scale})`}>
      {/* Decorative Gold-Banded Mechanical Steel Column */}
      <rect x="-9" y="-260" width="18" height="260" fill="#e2e8f0" stroke="#0f172a" strokeWidth="3.5" />
      <rect x="-15" y="-42" width="30" height="42" rx="4" fill="#d97706" stroke="#0f172a" strokeWidth="3" />

      {/* Mechanical Tilting Arms */}
      <line x1="0" y1="-195" x2={-spread * 0.65} y2={canopyDip + 25} stroke="#ca8a04" strokeWidth="4" />
      <line x1="0" y1="-195" x2={spread * 0.65} y2={canopyDip + 25} stroke="#ca8a04" strokeWidth="4" />

      {/* Cream-Gold Pleated Nabawi Canopy Bloom */}
      <path
        d={`M ${-spread} ${canopyDip + 16} Q ${-spread * 0.45} ${canopyDip - 28} 0 ${canopyDip} Q ${spread * 0.45} ${canopyDip - 28} ${spread} ${canopyDip + 16} L ${spread * 0.72} ${canopyDip + 36} L 0 ${canopyDip + 18} L ${-spread * 0.72} ${canopyDip + 36} Z`}
        fill="#fffbeb"
        stroke="#b45309"
        strokeWidth="4"
      />
      {/* Gold Trim Ornament Along Canopy Rim */}
      <line
        x1={-spread * 0.78}
        y1={canopyDip + 22}
        x2={spread * 0.78}
        y2={canopyDip + 22}
        stroke="#facc15"
        strokeWidth="4"
      />
    </g>
  );
};

// ============================================================================
// SCENE 1 (0 - 534f | 534f): SEJARAH 1879-1881 — DESAIN GERRIT BRUINS
// Memadukan gaya Mughal (India), Eropa, dan ornamen Nusantara di Banda Aceh!
// ============================================================================
const Scene1Sejarah1879GerritBruins: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const fusionReveal = interpolate(frame, [45, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.14} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="acehDawnSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#0c4a6e" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#acehDawnSky)" />
        <circle cx="540" cy="860" r="195" fill="#fef08a" opacity="0.22" />

        {/* Three Cultural Architectural Influence Pills Above Mosque Domes */}
        <g opacity={fusionReveal}>
          <g transform="translate(55, 735)">
            <rect x="0" y="0" width="295" height="96" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#fde047" strokeWidth="3.5" />
            <text x="147" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
              🕌 GAYA MUGHAL
            </text>
            <text x="147" y="74" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#e2e8f0">
              Kubah Bawang &amp; Gerbang Runcing
            </text>
          </g>
          <g transform="translate(392, 735)">
            <rect x="0" y="0" width="295" height="96" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3.5" />
            <text x="147" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#38bdf8">
              🏛️ PRESISI EROPA
            </text>
            <text x="147" y="74" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#e2e8f0">
              Pilar &amp; Simetri Klasik 1879
            </text>
          </g>
          <g transform="translate(730, 735)">
            <rect x="0" y="0" width="295" height="96" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
            <text x="147" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#4ade80">
              🌿 NUSANTARA
            </text>
            <text x="147" y="74" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#e2e8f0">
              Ornamen &amp; Sirap Kayu Ulin
            </text>
          </g>
        </g>

        {/* Authentic Masjid Raya Baiturrahman Facade Standing Proud */}
        <BaiturrahmanMosqueElevation yBase={1700} scale={0.96} />

        {/* Courtyard Reflecting Pool & Compact Pavement (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />
        <rect x="340" y="1700" width="400" height="44" rx="8" fill="#0284c7" stroke="#bae6fd" strokeWidth="3" />

        <TopInfoCard
          category="WARISAN SEJARAH BANDA ACEH (1879–1881)"
          title="MASJID RAYA BAITURRAHMAN"
          accentColor="#f59e0b"
          chips={[
            { label: "DIBANGUN KEMBALI", value: "TAHUN 1879 — 1881", color: "#fde047" },
            { label: "ARSITEK", value: "GERRIT BRUINS", color: "#38bdf8" },
            { label: "AKULTURASI", value: "MUGHAL • EROPA • NUSANTARA", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Historical Architects, Elders & Craftsmen (8 Characters, scale 0.14..0.16) */}
      {[
        { x: 95, scale: 0.14, accessory: "turban" as const, flipX: false, pose: "proud" as const },
        { x: 215, scale: 0.16, accessory: "colonial_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 335, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 465, scale: 0.16, accessory: "turban" as const, flipX: false, pose: "point_forward" as const },
        { x: 605, scale: 0.16, accessory: "colonial_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 735, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
        { x: 855, scale: 0.16, accessory: "turban" as const, flipX: true, pose: "proud" as const },
        { x: 975, scale: 0.14, accessory: "headband" as const, flipX: true, pose: "lunge_action" as const },
      ].map((p, idx) => (
        <div
          key={`s1-a-${idx}`}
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
// SCENE 2 (534 - 947f | 413f): BATA MERAH, PILAR BETON & KUBAH SIRAP ULIN
// X-Ray konstruksi lentur peredam gempa di kubah kayu & kokoh di pilar beton!
// ============================================================================
const Scene2KonstruksiKubahUlinDanBeton: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const flexSway = Math.sin(frame * 0.16) * 2.5;

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617", overflow: "hidden" }}>
      <SpeedLines intensity={0.1} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <pattern id="acehGrid" width="38" height="38" patternUnits="userSpaceOnUse">
            <path d="M 38 0 L 0 0 0 38" fill="none" stroke="rgba(56, 189, 248, 0.14)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="#0f172a" />
        <rect x="0" y="0" width="1080" height="1700" fill="url(#acehGrid)" />

        {/* X-RAY CENTRAL STRUCTURAL BAY OF BAITURRAHMAN */}
        <g transform="translate(540, 1700)">
          {/* 1. UPPER KUBAH KAYU BERLAPIS SIRAP KAYU ULIN (Flexing gently!) */}
          <g transform={`translate(0, -685) rotate(${flexSway * 0.25})`}>
            {/* Left Exterior Black Ulin Shingle Shell */}
            <path
              d="M -210 0 C -265 -140, -145 -290, 0 -335 L 0 0 Z"
              fill="#1e293b"
              stroke="#94a3b8"
              strokeWidth="4.5"
            />
            {/* Horizontal Overlapping Wooden Shingle Lines on Left */}
            {[-45, -95, -145, -195, -245].map((sy, idx) => (
              <line
                key={`shingle-${idx}`}
                x1={-200 + idx * 24}
                y1={sy}
                x2="0"
                y2={sy}
                stroke="#475569"
                strokeWidth="3.5"
              />
            ))}
            {/* Right Cutaway Revealing Internal Curved Timber Frame ("RANGKA KAYU LENTUR") */}
            <path
              d="M 0 -335 C 145 -290, 265 -140, 210 0 L 0 0 Z"
              fill="#78350f"
              stroke="#fde047"
              strokeWidth="4.5"
            />
            {/* Curved Structural Timber Ribs Inside Right Dome */}
            {[0.35, 0.65].map((r, idx) => (
              <path
                key={`rib-${idx}`}
                d={`M 0 -325 Q ${190 * r} -185 ${185 * r} 0`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="7"
              />
            ))}
            <line x1="0" y1="-215" x2="180" y2="-85" stroke="#fbbf24" strokeWidth="6" />
            <line x1="0" y1="-125" x2="195" y2="0" stroke="#fbbf24" strokeWidth="6" />
            <line x1="0" y1="-335" x2="0" y2="-400" stroke="#facc15" strokeWidth="5" />
            <circle cx="0" cy="-412" r="10" fill="none" stroke="#facc15" strokeWidth="4" />
          </g>

          {/* Horizontal Concrete Ring Beam Supporting Dome */}
          <rect x="-245" y="-685" width="490" height="44" fill="#cbd5e1" stroke="#0f172a" strokeWidth="4.5" />

          {/* 2. LEFT COLUMN: EARLY REINFORCED CONCRETE PILLAR CUTAWAY ("PILAR BETON BERTULANG AWAL") */}
          <g transform="translate(-195, -641)">
            <rect x="-42" y="0" width="84" height="641" fill="#e2e8f0" stroke="#0f172a" strokeWidth="4.5" />
            {/* Exposed Internal Early Steel Rebars Inside Cutaway Window */}
            <rect x="-24" y="95" width="48" height="390" fill="#334155" stroke="#38bdf8" strokeWidth="3" />
            <line x1="-10" y1="105" x2="-10" y2="475" stroke="#38bdf8" strokeWidth="4" />
            <line x1="10" y1="105" x2="10" y2="475" stroke="#38bdf8" strokeWidth="4" />
            {[155, 225, 295, 365, 435].map((ty) => (
              <line key={`tie-${ty}`} x1="-20" y1={ty} x2="20" y2={ty} stroke="#fde047" strokeWidth="3" />
            ))}
          </g>

          {/* 3. RIGHT WALL: MASSIVE RED-BRICK MASONRY CUTAWAY ("BATA MERAH MASIF") */}
          <g transform="translate(110, -641)">
            <rect x="0" y="0" width="135" height="641" fill="#f8fafc" stroke="#0f172a" strokeWidth="4.5" />
            <rect x="12" y="110" width="111" height="410" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3" />
            {Array.from({ length: 10 }).map((_, row) => (
              <g key={`mb-${row}`} transform={`translate(18, ${120 + row * 40})`}>
                <rect x="0" y="0" width="44" height="28" rx="3" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="2.5" />
                <rect x="52" y="0" width="46" height="28" rx="3" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
              </g>
            ))}
          </g>

          {/* Open Main Sanctuary Arch Between Pillar & Brick Wall */}
          <path d="M -110 0 L -110 -435 Q 0 -555 110 -435 L 110 0 Z" fill="#1e293b" stroke="#f59e0b" strokeWidth="4" />
        </g>

        {/* Left Annotations: Dome & Concrete Pillar */}
        <g transform="translate(45, 745)">
          <rect x="0" y="0" width="275" height="135" rx="18" fill="rgba(15, 23, 42, 0.94)" stroke="#fde047" strokeWidth="3.5" />
          <text x="137" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
            🪵 KUBAH SIRAP ULIN
          </text>
          <text x="137" y="80" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#ffffff">
            Ringan, Lentur &amp; Tahan
          </text>
          <text x="137" y="110" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#4ade80">
            Redam Guncangan Gempa!
          </text>
        </g>

        <g transform="translate(45, 1185)">
          <rect x="0" y="0" width="275" height="125" rx="18" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3.5" />
          <text x="137" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#38bdf8">
            🏛️ PILAR BETON AWAL
          </text>
          <text x="137" y="86" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#e2e8f0">
            Penopang Kokoh Tulang Baja
          </text>
        </g>

        {/* Right Annotation: Massive Red Brick Wall */}
        <g transform="translate(765, 1185)">
          <rect x="0" y="0" width="275" height="125" rx="18" fill="rgba(15, 23, 42, 0.94)" stroke="#ef4444" strokeWidth="3.5" />
          <text x="137" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#f87171">
            🧱 BATA MERAH MASIF
          </text>
          <text x="137" y="86" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#e2e8f0">
            Tebal &amp; Tahan Hantaman
          </text>
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="REKAYASA STRUKTUR TAHAN GEMPA"
          title="BATA, BETON AWAL & KUBAH ULIN"
          accentColor="#38bdf8"
          chips={[
            { label: "DINDING", value: "BATA MERAH MASIF", color: "#f87171" },
            { label: "PENYANGGA", value: "PILAR BETON BERTULANG", color: "#38bdf8" },
            { label: "ATAP LENTUR", value: "RANGKA KAYU SIRAP ULIN", color: "#fde047" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Structural Engineers & Carpenters Studying Cross-Section (8 Characters) */}
      {[
        { x: 95, scale: 0.14, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 225, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 355, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 485, scale: 0.15, accessory: "turban" as const, flipX: false, pose: "proud" as const },
        { x: 605, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 735, scale: 0.15, accessory: "headband" as const, flipX: true, pose: "lunge_action" as const },
        { x: 860, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
        { x: 980, scale: 0.14, accessory: "turban" as const, flipX: true, pose: "point_forward" as const },
      ].map((p, idx) => (
        <div
          key={`s2-e-${idx}`}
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
// SCENE 3 (947 - 1371f | 424f): GEMPA & TSUNAMI BESAR ACEH 2004
// Bangunan sekitar hancur diterjang gelombang, namun Masjid tetap berdiri tegak!
// ============================================================================
const Scene3TsunamiAceh2004BerdiriTegak: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const surgeWave = Math.sin(frame * 0.15) * 14;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="tsunamiSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="65%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#tsunamiSky)" />

        {/* Collapsed City Flanking Houses Swept Back Behind Surge on Far Edges */}
        <g transform="translate(25, 1370) rotate(-14)" opacity="0.72">
          <rect x="0" y="45" width="95" height="90" fill="#475569" stroke="#0f172a" strokeWidth="4" />
          <polygon points="-10,45 48,0 105,45" fill="#7c2d12" stroke="#0f172a" strokeWidth="4" />
        </g>
        <g transform="translate(945, 1380) rotate(12)" opacity="0.72">
          <rect x="0" y="45" width="95" height="90" fill="#475569" stroke="#0f172a" strokeWidth="4" />
          <polygon points="-10,45 48,0 105,45" fill="#7c2d12" stroke="#0f172a" strokeWidth="4" />
        </g>

        {/* Towering Masjid Raya Baiturrahman Standing 100% Intact & Unshaken */}
        <BaiturrahmanMosqueElevation yBase={1700} scale={0.96} />

        {/* Raging Dark-Blue Tsunami Wave Surging Around Base Without Moving the Mosque! */}
        <path
          d={`M 0 ${1540 + surgeWave * 0.5} Q 140 ${1465 - surgeWave} 270 ${1575 + surgeWave * 0.4} L 270 1700 L 0 1700 Z`}
          fill="#0284c7"
          stroke="#bae6fd"
          strokeWidth="5"
          opacity="0.86"
        />
        <path
          d={`M 810 ${1575 - surgeWave * 0.4} Q 940 ${1465 + surgeWave} 1080 ${1540 - surgeWave * 0.5} L 1080 1700 L 810 1700 Z`}
          fill="#0284c7"
          stroke="#bae6fd"
          strokeWidth="5"
          opacity="0.86"
        />

        {/* Standing Strong Banner Overhead */}
        <g transform={`translate(215, 760) scale(${cardPop})`}>
          <rect x="0" y="0" width="650" height="84" rx="20" fill="#14532d" stroke="#4ade80" strokeWidth="4.5" />
          <text x="325" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#4ade80">
            🛡️ TETAP BERDIRI TEGAK DI TENGAH TSUNAMI 2004
          </text>
          <text x="325" y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#dcfce7">
            Menjadi Tempat Berlindung &amp; Menyelamatkan Ribuan Warga Aceh
          </text>
        </g>

        {/* Elevated Safe Foreground Stone Courtyard Step (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="UJI KETANGGUHAN 26 DESEMBER 2004"
          title="GEMPA & TSUNAMI BESAR ACEH"
          accentColor="#ef4444"
          chips={[
            { label: "BENCANA", value: "GEMPA & TSUNAMI 2004", color: "#f87171" },
            { label: "KONDISI MASJID", value: "TETAP BERDIRI TEGAK", color: "#4ade80" },
            { label: "PERLINDUNGAN", value: "RIBUAN WARGA SELAMAT", color: "#fde047" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Multi-Layered Crowd of Saved Residents Sheltering on Elevated Mosque Portico & Terrace (11 Characters!) */}
      {[
        { x: 450, feetY: 1675, scale: 0.085, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 540, feetY: 1675, scale: 0.085, accessory: "turban" as const, flipX: false, pose: "proud" as const },
        { x: 630, feetY: 1675, scale: 0.085, accessory: "headband" as const, flipX: true, pose: "proud" as const },
        { x: 245, feetY: 1745, scale: 0.14, accessory: "turban" as const, flipX: false, pose: "shocked" as const },
        { x: 365, feetY: 1745, scale: 0.15, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 490, feetY: 1745, scale: 0.16, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 615, feetY: 1745, scale: 0.16, accessory: "turban" as const, flipX: true, pose: "proud" as const },
        { x: 740, feetY: 1745, scale: 0.15, accessory: "none" as const, flipX: true, pose: "shocked" as const },
        { x: 855, feetY: 1745, scale: 0.14, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
      ].map((p, idx) => (
        <div
          key={`s3-w-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: p.feetY - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="determined" />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1371 - 1757f | 386f): RENOVASI 2017 — 12 PAYUNG ELEKTRIK NABAWI
// Pelataran marmer putih dengan payung raksasa mengembang otomatis!
// ============================================================================
const Scene4Renovasi12PayungNabawi2017: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  // Umbrellas smoothly bloom open from compact vertical fold to wide shade canopy!
  const umbrellaOpen = interpolate(frame, [20, 145], [0.18, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#bae6fd", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="nabawiDaySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="65%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1500" fill="url(#nabawiDaySky)" />
        <circle cx="880" cy="510" r="82" fill="#fde047" opacity="0.72" />

        {/* Majestic Mosque Rising Behind White Marble Renovation Courtyard */}
        <BaiturrahmanMosqueElevation yBase={1515} scale={0.72} />

        {/* Sleek White & Gold Marble Courtyard Grid Floor (Y: 1495..1700) */}
        <rect x="0" y="1495" width="1080" height="205" fill="#f8fafc" stroke="#94a3b8" strokeWidth="4" />
        {[180, 360, 540, 720, 900].map((gx) => (
          <line key={`mgrid-${gx}`} x1={gx} y1="1495" x2={gx} y2="1700" stroke="#cbd5e1" strokeWidth="2.5" />
        ))}

        {/* Back Row of 6 Opening Nabawi Electric Umbrellas */}
        {[100, 275, 450, 630, 805, 980].map((ux, idx) => (
          <NabawiElectricUmbrella
            key={`um-bg-${idx}`}
            x={ux}
            yBase={1525}
            scale={0.52}
            openRatio={umbrellaOpen}
          />
        ))}

        {/* Front Row of 6 Giant Electric Umbrellas Opening Smoothly (Total = 12!) */}
        {[85, 265, 445, 635, 815, 995].map((ux, idx) => (
          <NabawiElectricUmbrella
            key={`um-fg-${idx}`}
            x={ux}
            yBase={1685}
            scale={0.72}
            openRatio={umbrellaOpen}
          />
        ))}

        {/* Banner Callout Explaining 2017 Nabawi Electric Umbrellas */}
        <g transform={`translate(175, 445) scale(${cardPop})`}>
          <rect x="0" y="0" width="730" height="88" rx="18" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="4" />
          <text x="365" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fde047">
            ☂️ 12 PAYUNG ELEKTRIK RAKSASA • GAYA MASJID NABAWI
          </text>
          <text x="365" y="69" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#bbf7d0">
            Membuka &amp; Menutup Otomatis Menaungi Jemaah Sejak 2017
          </text>
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="RENOVASI PELATARAN MODERN (2017)"
          title="12 PAYUNG ELEKTRIK MASJID NABAWI"
          accentColor="#22c55e"
          chips={[
            { label: "TAHUN RENOVASI", value: "2017", color: "#fde047" },
            { label: "FASILITAS BARU", value: "12 PAYUNG ELEKTRIK", color: "#38bdf8" },
            { label: "INSPIRASI", value: "MASJID NABAWI MADINAH", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Worshippers & Renovation Engineers Walking Beneath Opened Umbrellas (8 Characters) */}
      {[
        { x: 105, scale: 0.15, accessory: "turban" as const, flipX: false, pose: "proud" as const },
        { x: 235, scale: 0.16, accessory: "none" as const, flipX: false, pose: "point_forward" as const },
        { x: 375, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 515, scale: 0.16, accessory: "turban" as const, flipX: false, pose: "proud" as const },
        { x: 655, scale: 0.15, accessory: "none" as const, flipX: true, pose: "point_forward" as const },
        { x: 795, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
        { x: 935, scale: 0.14, accessory: "turban" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s4-j-${idx}`}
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
// SCENE 5 (1757 - 2114f | 357f): PENUTUP & CTA — SIMBOL ABADI BANDA ACEH
// ============================================================================
const Scene5PenutupSimbolAbadiAceh: React.FC = () => {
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
          <linearGradient id="acehSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#9a3412" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#acehSunsetSky)" />
        <circle cx="540" cy="830" r="195" fill="#fef08a" opacity="0.34" />

        {/* Full Restored Masjid Raya Baiturrahman + Opened Electric Umbrellas */}
        <BaiturrahmanMosqueElevation yBase={1700} scale={0.9} />
        <NabawiElectricUmbrella x={150} yBase={1700} scale={0.95} openRatio={1} />
        <NabawiElectricUmbrella x={930} yBase={1700} scale={0.95} openRatio={1} />

        {/* Compact Marble Courtyard Promenade (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />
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
            🕌 MASJID RAYA BAITURRAHMAN • BANDA ACEH
          </text>
          <text x="490" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#ffffff">
            1879–1881 Gerrit Bruins • Bata, Beton Awal &amp; Kubah Sirap Ulin
          </text>
          <text x="490" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#4ade80">
            → Tegak Selamatkan Ribuan Warga 2004 + 12 Payung Nabawi 2017
          </text>
          <text x="490" y="194" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8">
            💬 Mahakarya Arsitektur Nusantara Mana Lagi yang Wajib Dibedah Architales?
          </text>
        </g>
      </svg>

      {/* Crowd Celebrating Aceh's Living Architectural Monument */}
      {[
        { x: 105, scale: 0.15, accessory: "turban" as const, flipX: false, pose: "proud" as const },
        { x: 240, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 380, scale: 0.15, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 530, scale: 0.16, accessory: "turban" as const, flipX: false, pose: "proud" as const },
        { x: 675, scale: 0.15, accessory: "headband" as const, flipX: true, pose: "point_forward" as const },
        { x: 815, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
        { x: 945, scale: 0.14, accessory: "none" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s5-p-${idx}`}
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
// MAIN COMPOSITION: MASJID RAYA BAITURRAHMAN BANDA ACEH (TIMEFORGE STYLE)
// ============================================================================
export const MasjidRayaBaiturrahmanExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16" }}>
      <Audio src={staticFile("audio/masjid_baiturrahman_narasi.mp3")} />

      <CoverBadge
        label="ARSITEKTUR & SEJARAH"
        title="MASJID KUBAH SIRAP ULIN!"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark />

      <Series>
        <Series.Sequence durationInFrames={534}>
          <Scene1Sejarah1879GerritBruins />
        </Series.Sequence>
        <Series.Sequence durationInFrames={413}>
          <Scene2KonstruksiKubahUlinDanBeton />
        </Series.Sequence>
        <Series.Sequence durationInFrames={424}>
          <Scene3TsunamiAceh2004BerdiriTegak />
        </Series.Sequence>
        <Series.Sequence durationInFrames={386}>
          <Scene4Renovasi12PayungNabawi2017 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={357}>
          <Scene5PenutupSimbolAbadiAceh />
        </Series.Sequence>
      </Series>

      <KineticSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
