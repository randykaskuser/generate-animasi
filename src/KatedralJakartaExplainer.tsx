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
  BackgroundBgm,
  CoverBadge,
  KineticSubtitle,
  KineticWord,
  SceneSfxCue,
  SpeedLines,
  Stickman,
  VehicleSfxCue,
  Watermark,
} from "./components/timeforge";
import kineticSubtitlesData from "../content/katedral-jakarta/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 2237; // 73.56s @ 30 FPS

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
// AUTHENTIC GEREJA KATEDRAL JAKARTA NEO-GOTIK TROPIS FACADE (1891–1901)
// Twin 60m cast-iron filigree spires, rose stained glass, cream masonry & buttresses!
// ============================================================================
const KatedralJakartaFacade: React.FC<{
  x?: number;
  yBase?: number;
  scale?: number;
  showAirflow?: boolean;
  airPhase?: number;
}> = ({ x = 540, yBase = 1700, scale = 1, showAirflow = false, airPhase = 0 }) => {
  const towerPositions = [-172, 172];
  const roseSlices = 12;

  return (
    <g transform={`translate(${x}, ${yBase}) scale(${scale})`}>
      {/* Outer Lateral Stepped Masonry Buttresses ("Dinding Penopang Luar") */}
      {[-1, 1].map((side) => (
        <g key={`lat-wing-${side}`}>
          <polygon
            points={`${side * 255},-320 ${side * 375},-235 ${side * 395},0 ${side * 255},0`}
            fill="#e2e8f0"
            stroke="#0f172a"
            strokeWidth="4.5"
          />
          {/* Sloped Outer Buttress Pier Ribs */}
          <polygon
            points={`${side * 345},-245 ${side * 425},-125 ${side * 435},0 ${side * 370},0`}
            fill="#cbd5e1"
            stroke="#0f172a"
            strokeWidth="4.5"
          />
          {/* Tropical Louvered Lancet Windows on Side Wing */}
          <path
            d={`M ${side * 290} -85 L ${side * 290} -175 Q ${side * 315} -220 ${side * 340} -175 L ${side * 340} -85 Z`}
            fill="#0284c7"
            stroke="#0f172a"
            strokeWidth="3.5"
          />
        </g>
      ))}

      {/* Main Nave Brick-Core Plastered Cream Neo-Gothic Facade */}
      <rect
        x="-260"
        y="-430"
        width="520"
        height="430"
        fill="#fefce8"
        stroke="#0f172a"
        strokeWidth="5"
      />
      {/* Warm Dark-Stone Base Plinth & Monumental Front Stairs */}
      <rect
        x="-275"
        y="-36"
        width="550"
        height="36"
        fill="#64748b"
        stroke="#0f172a"
        strokeWidth="4.5"
      />
      <rect x="-150" y="-14" width="300" height="14" fill="#94a3b8" stroke="#0f172a" strokeWidth="3.5" />

      {/* Central Steep Neo-Gothic Triangular Gable Roof & Tropical Louvered Arcade */}
      <polygon
        points="-125,-430 0,-645 125,-430"
        fill="#fef3c7"
        stroke="#0f172a"
        strokeWidth="5"
      />
      {/* Steep Pitched Main Timber Roof Behind Gable */}
      <polygon
        points="-110,-625 0,-705 110,-625"
        fill="#b45309"
        stroke="#0f172a"
        strokeWidth="4.5"
      />
      {/* High Tropical Ventilation Lancet Louvers in Gable */}
      {[-38, 0, 38].map((vx) => (
        <path
          key={`g-vent-${vx}`}
          d={`M ${vx - 11} -455 L ${vx - 11} -525 Q ${vx} -552 ${vx + 11} -525 L ${vx + 11} -455 Z`}
          fill="#1e293b"
          stroke="#0f172a"
          strokeWidth="3"
        />
      ))}
      {/* Cross Finial On Central Gable Peak */}
      <line x1="0" y1="-705" x2="0" y2="-755" stroke="#fde047" strokeWidth="5" />
      <line x1="-18" y1="-736" x2="18" y2="-736" stroke="#fde047" strokeWidth="4.5" />

      {/* Iconic Central Stained-Glass Rose Window */}
      <g transform="translate(0, -320)">
        <circle cx="0" cy="0" r="78" fill="#1e293b" stroke="#0f172a" strokeWidth="5" />
        <circle cx="0" cy="0" r="66" fill="#0284c7" stroke="#facc15" strokeWidth="3.5" />
        {Array.from({ length: roseSlices }).map((_, i) => {
          const deg = (i * 360) / roseSlices;
          const colors = ["#ef4444", "#facc15", "#38bdf8", "#4ade80"];
          return (
            <g key={`rose-${i}`} transform={`rotate(${deg})`}>
              <line x1="0" y1="0" x2="0" y2="-66" stroke="#fef08a" strokeWidth="2.5" />
              <circle cx="0" cy="-46" r="7" fill={colors[i % colors.length]} opacity="0.9" />
            </g>
          );
        })}
        <circle cx="0" cy="0" r="18" fill="#fef08a" stroke="#0f172a" strokeWidth="3.5" />
      </g>

      {/* Three Neo-Gothic Pointed Arch Entrances (Ogive Portals) */}
      {[-76, 0, 76].map((dx, idx) => {
        const isMain = idx === 1;
        const w = isMain ? 44 : 26;
        const h = isMain ? 165 : 130;
        return (
          <g key={`portal-${idx}`} transform={`translate(${dx}, -36)`}>
            <path
              d={`M ${-w} 0 L ${-w} ${-h + 45} Q 0 ${-h - 22} ${w} ${-h + 45} L ${w} 0 Z`}
              fill="#451a03"
              stroke="#0f172a"
              strokeWidth="4"
            />
            {/* Carved Gable Trim Above Main Portal */}
            {isMain && (
              <polyline
                points={`${-w - 14},${-h + 50} 0,${-h - 48} ${w + 14},${-h + 50}`}
                fill="none"
                stroke="#d97706"
                strokeWidth="5"
              />
            )}
          </g>
        );
      })}

      {/* TWIN 60-METER CAST-IRON FILIGREE TOWERS (Menara Benteng Daud & Menara Gading) */}
      {towerPositions.map((tx, tIdx) => (
        <g key={`tower-${tIdx}`} transform={`translate(${tx}, 0)`}>
          {/* Lower Masonry Shaft With Vertical Corner Buttresses */}
          <rect x="-78" y="-560" width="156" height="560" fill="#fef9c3" stroke="#0f172a" strokeWidth="5" />
          <rect x="-86" y="-560" width="20" height="560" fill="#e2e8f0" stroke="#0f172a" strokeWidth="4" />
          <rect x="66" y="-560" width="20" height="560" fill="#e2e8f0" stroke="#0f172a" strokeWidth="4" />

          {/* Vertical Lancet Tropical Louvered Windows */}
          <path
            d="M -28 -330 L -28 -490 Q 0 -532 28 -490 L 28 -330 Z"
            fill="#1e293b"
            stroke="#0f172a"
            strokeWidth="3.5"
          />
          <path
            d="M -28 -110 L -28 -255 Q 0 -292 28 -255 L 28 -110 Z"
            fill="#0284c7"
            stroke="#0f172a"
            strokeWidth="3.5"
          />

          {/* 4 Decorative Octagonal Masonry Corner Pinnacles Around Spire Base */}
          <polygon points="-82,-560 -72,-640 -62,-560" fill="#e2e8f0" stroke="#0f172a" strokeWidth="3.5" />
          <polygon points="62,-560 72,-640 82,-560" fill="#e2e8f0" stroke="#0f172a" strokeWidth="3.5" />

          {/* 60m OPENWORK CAST-IRON SPIRE ("Besi Cor Berongga") */}
          <polygon
            points="-64,-560 0,-1045 64,-560"
            fill="#1e293b"
            fillOpacity="0.45"
            stroke="#0f172a"
            strokeWidth="5"
          />
          {/* Horizontal Cast-Iron Tiers & Open Filigree Lattice Bracing */}
          {[-640, -720, -800, -880, -955].map((yTier, li) => {
            const halfW = ((yTier + 1045) / 485) * 64;
            return (
              <g key={`filigree-${tIdx}-${li}`}>
                <line
                  x1={-halfW}
                  y1={yTier}
                  x2={halfW}
                  y2={yTier}
                  stroke="#94a3b8"
                  strokeWidth="3.5"
                />
                <line
                  x1={-halfW}
                  y1={yTier}
                  x2={halfW * 0.85}
                  y2={yTier + 75}
                  stroke="#cbd5e1"
                  strokeWidth="2.5"
                />
                <line
                  x1={halfW}
                  y1={yTier}
                  x2={-halfW * 0.85}
                  y2={yTier + 75}
                  stroke="#cbd5e1"
                  strokeWidth="2.5"
                />
              </g>
            );
          })}
          {/* Tower Summit Cross */}
          <line x1="0" y1="-1045" x2="0" y2="-1112" stroke="#fde047" strokeWidth="5.5" />
          <line x1="-20" y1="-1086" x2="20" y2="-1086" stroke="#fde047" strokeWidth="4.5" />
        </g>
      ))}

      {/* Optional Tropical Breeze Airflow Lines Through Louver Vents */}
      {showAirflow && (
        <g stroke="#38bdf8" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.88">
          {[0, 1, 2].map((wIdx) => {
            const offset = (airPhase + wIdx * 55) % 165;
            return (
              <g key={`air-${wIdx}`}>
                <path
                  d={`M ${-340 + offset} -505 Q ${-285 + offset} -528 ${-230 + offset} -505`}
                />
                <path
                  d={`M ${210 + offset * 0.7} -155 Q ${265 + offset * 0.7} -178 ${320 + offset * 0.7} -155`}
                />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

// ============================================================================
// SCENE 1 (0 - 531f | 531f): SEJARAH 1891–1901, RUNTUHNYA GEREJA LAMA & ARSITEK
// ============================================================================
const Scene1Sejarah1891DijkmansHulswit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const revealMilestones = interpolate(frame, [52, 76], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const collapseFade = interpolate(frame, [85, 195], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const neoRise = interpolate(frame, [105, 235], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const airPhase = frame * 4.5;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.14} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="cathedralDawnSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#0c4a6e" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#cathedralDawnSky)" />
        <circle cx="540" cy="860" r="195" fill="#fef08a" opacity="0.28" />

        {/* Phase 1 Ghost Silhouette: Collapsed Pre-1890 Church Transforming Into New Cathedral */}
        {collapseFade > 0.02 && (
          <g opacity={collapseFade} transform="translate(540, 1700)">
            <rect x="-220" y="-260" width="440" height="260" fill="#475569" stroke="#ef4444" strokeWidth="4" strokeDasharray="10 6" />
            <polygon points="-240,-260 0,-365 240,-260" fill="#7f1d1d" stroke="#ef4444" strokeWidth="4" />
            <polyline points="-80,-255 -30,-165 -65,-85 -20,0" fill="none" stroke="#ef4444" strokeWidth="6" />
            <polyline points="85,-225 45,-140 75,-50" fill="none" stroke="#f87171" strokeWidth="5" />
            <rect x="-200" y="-445" width="400" height="58" rx="14" fill="rgba(127, 29, 29, 0.94)" stroke="#fecaca" strokeWidth="3.5" />
            <text x="0" y="-409" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fef08a">
              ⚠️ GEREJA SEBELUMNYA RUNTUH (1890)
            </text>
          </g>
        )}

        {/* Phase 2: Gleaming Gereja Katedral Jakarta Rising To Full Glory */}
        <g opacity={neoRise}>
          <KatedralJakartaFacade
            x={540}
            yBase={1700}
            scale={0.94}
            showAirflow
            airPhase={airPhase}
          />
        </g>

        {/* Secondary Milestone Badges Below CoverBadge Clearance (Y = 745) */}
        <g opacity={revealMilestones}>
          <g transform="translate(65, 745)">
            <rect x="0" y="0" width="455" height="90" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3.5" />
            <text x="227" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17.5" fontWeight="900" fill="#fde047">
              📐 ANTONIUS DIJKMANS &amp; MARIUS HULSWIT
            </text>
            <text x="227" y="70" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#e2e8f0">
              Pembangunan Kembali Tahun 1891–1901
            </text>
          </g>
          <g transform="translate(560, 745)">
            <rect x="0" y="0" width="455" height="90" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3.5" />
            <text x="227" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17.5" fontWeight="900" fill="#38bdf8">
              🌴 NEO-GOTIK EROPA ADAPTASI TROPIS
            </text>
            <text x="227" y="70" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#e2e8f0">
              Jendela Tinggi &amp; Ventilasi Iklim Indonesia
            </text>
          </g>
        </g>

        {/* Compact Cathedral Forecourt Ground (Y: 1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="ARSITEKTUR & SEJARAH JAKARTA (1891–1901)"
          title="GEREJA KATEDRAL JAKARTA"
          accentColor="#facc15"
          chips={[
            { label: "DIBANGUN ULANG", value: "1891–1901 (PASCA RUNTUH)", color: "#fde047" },
            { label: "ARSITEK BELANDA", value: "DIJKMANS & HULSWIT", color: "#38bdf8" },
            { label: "GAYA ADAPTIF", value: "NEO-GOTIK TROPIS", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Dutch Architects & Local Builders Standing On Cathedral Courtyard (8 Characters) */}
      {[
        { x: 95, scale: 0.14, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 220, scale: 0.16, accessory: "colonial_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 350, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 480, scale: 0.16, accessory: "colonial_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 605, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 735, scale: 0.15, accessory: "headband" as const, flipX: true, pose: "proud" as const },
        { x: 860, scale: 0.16, accessory: "colonial_hat" as const, flipX: true, pose: "proud" as const },
        { x: 980, scale: 0.14, accessory: "hard_hat" as const, flipX: true, pose: "lunge_action" as const },
      ].map((p, idx) => (
        <div
          key={`s1-c-${idx}`}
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
// SCENE 2 (531 - 960f | 429f): RANGKA ATAP KAYU JATI & MENARA BESI COR 60M
// Teknik konstruksi kayu jati tanpa paku modern & menara berongga tahan angin!
// ============================================================================
const Scene2AtapKayuJatiDanMenaraBesiCor60M: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const trussHighlight = spring({
    frame: Math.max(0, frame - 85),
    fps,
    config: { damping: 12 },
  });
  const windOffset = (frame * 12) % 340;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.12} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x="0" y="0" width="1080" height="1700" fill="#0f172a" />

        {/* Subtle Architectural Grid */}
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={`gv-${i}`}
            x1={i * 95}
            y1="400"
            x2={i * 95}
            y2="1700"
            stroke="rgba(56, 189, 248, 0.08)"
            strokeWidth="2"
          />
        ))}

        {/* LEFT HALF: EXPOSED TEAK TIMBER ROOF TRUSS ("RANGKA ATAP KAYU JATI") */}
        <g transform="translate(310, 1280)">
          {/* Masonry Support Walls Underneath Teak Roof Truss */}
          <rect x="-245" y="0" width="490" height="420" fill="#fef3c7" stroke="#0f172a" strokeWidth="5" />
          <path d="M -85 420 L -85 165 Q 0 85 85 165 L 85 420 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="4.5" />

          {/* Steep King-Post & Scissors High Teak Roof Frame */}
          <polygon points="-260,0 0,-390 260,0" fill="#451a03" opacity="0.65" />
          <line x1="-265" y1="0" x2="265" y2="0" stroke="#92400e" strokeWidth="22" strokeLinecap="round" />
          <line x1="-255" y1="0" x2="0" y2="-390" stroke="#b45309" strokeWidth="22" strokeLinecap="round" />
          <line x1="255" y1="0" x2="0" y2="-390" stroke="#b45309" strokeWidth="22" strokeLinecap="round" />
          {/* Vertical King-Post & Diagonal Struts */}
          <line x1="0" y1="0" x2="0" y2="-380" stroke="#d97706" strokeWidth="18" />
          <line x1="-130" y1="-195" x2="0" y2="-20" stroke="#d97706" strokeWidth="14" />
          <line x1="130" y1="-195" x2="0" y2="-20" stroke="#d97706" strokeWidth="14" />
          <line x1="-175" y1="-125" x2="175" y2="-125" stroke="#b45309" strokeWidth="14" />

          {/* Wooden Dowel Pegs Highlight ("PASAK KAYU • TANPA PAKU MODERN") */}
          {[
            { x: 0, y: -355 },
            { x: -130, y: -195 },
            { x: 130, y: -195 },
            { x: 0, y: -125 },
            { x: -230, y: -12 },
            { x: 230, y: -12 },
          ].map((pin, idx) => (
            <g key={`pin-${idx}`} transform={`translate(${pin.x}, ${pin.y})`}>
              <circle cx="0" cy="0" r="11" fill="#fde047" stroke="#0f172a" strokeWidth="3.5" />
              <circle cx="0" cy="0" r="4.5" fill="#78350f" />
            </g>
          ))}

          {/* Wooden Roof Label */}
          <g transform={`translate(-225, -515) scale(${trussHighlight})`}>
            <rect x="0" y="0" width="450" height="96" rx="16" fill="rgba(120, 53, 15, 0.94)" stroke="#fde047" strokeWidth="4" />
            <text x="225" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fef08a">
              🪵 RANGKA ATAP KAYU JATI TINGGI
            </text>
            <text x="225" y="74" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#ffffff">
              Sambungan Pasak &amp; Kuncian Tanpa Paku Modern!
            </text>
          </g>
        </g>

        {/* RIGHT HALF: CLOSE-UP OF 60-METER PERFORATED CAST-IRON SPIRE ("BESI COR BERONGGA") */}
        <g transform="translate(805, 1700)">
          {/* Masonry Tower Base */}
          <rect x="-105" y="-540" width="210" height="540" fill="#fef9c3" stroke="#0f172a" strokeWidth="5" />
          <path d="M -38 -150 L -38 -435 Q 0 -485 38 -435 L 38 -150 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />

          {/* Soaring Openwork Cast-Iron Spire Rising To Y ~ 470 */}
          <polygon
            points="-92,-540 0,-1185 92,-540"
            fill="#0f172a"
            fillOpacity="0.45"
            stroke="#94a3b8"
            strokeWidth="6"
          />
          {[-640, -740, -840, -940, -1040].map((yTier, li) => {
            const halfW = ((yTier + 1185) / 645) * 92;
            return (
              <g key={`spire2-${li}`}>
                <line x1={-halfW} y1={yTier} x2={halfW} y2={yTier} stroke="#38bdf8" strokeWidth="4.5" />
                <line x1={-halfW} y1={yTier} x2={halfW * 0.84} y2={yTier + 100} stroke="#cbd5e1" strokeWidth="3.5" />
                <line x1={halfW} y1={yTier} x2={-halfW * 0.84} y2={yTier + 100} stroke="#cbd5e1" strokeWidth="3.5" />
              </g>
            );
          })}
          <line x1="0" y1="-1185" x2="0" y2="-1255" stroke="#fde047" strokeWidth="6" />
          <line x1="-24" y1="-1228" x2="24" y2="-1228" stroke="#fde047" strokeWidth="5" />

          {/* Brisk Wind Flowing Cleanly Through Hollow Cast-Iron Spire */}
          {[-690, -810, -930].map((wy, wi) => (
            <path
              key={`wind-${wi}`}
              d={`M ${-240 + windOffset} ${wy} Q ${-140 + windOffset} ${wy - 18} ${-40 + windOffset} ${wy}`}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="4.5"
              strokeDasharray="16 10"
            />
          ))}

          {/* Spire Elevation Metric Ruler On Right Edge (60 METER) */}
          <line x1="145" y1="0" x2="145" y2="-1185" stroke="#fde047" strokeWidth="4.5" />
          <line x1="128" y1="0" x2="162" y2="0" stroke="#fde047" strokeWidth="4.5" />
          <line x1="128" y1="-1185" x2="162" y2="-1185" stroke="#fde047" strokeWidth="4.5" />
          <rect x="35" y="-610" width="195" height="62" rx="12" fill="rgba(15, 23, 42, 0.95)" stroke="#38bdf8" strokeWidth="3.5" />
          <text x="132" y="-572" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
            🗼 60 METER!
          </text>
        </g>

        {/* Banner On Left Clear Of 60m Right Spire Explaining Hollow Iron Wind Benefit */}
        <g transform="translate(55, 465)">
          <rect x="0" y="0" width="490" height="86" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3.5" />
          <text x="245" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#38bdf8">
            💨 BESI COR BERONGGA 60 METER
          </text>
          <text x="245" y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#e2e8f0">
            Ringan Di Puncak &amp; Loloskan Terpaan Angin!
          </text>
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="TEKNIK KONSTRUKSI ATAP & MENARA"
          title="KAYU JATI & BESI COR 60 METER"
          accentColor="#38bdf8"
          chips={[
            { label: "RANGKA ATAP", value: "KAYU JATI TINGGI", color: "#fde047" },
            { label: "2 MENARA PUNCAK", value: "60M BESI COR BERONGGA", color: "#38bdf8" },
            { label: "SAMBUNGAN KUNO", value: "TANPA PAKU MODERN", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Structural Carpenters & Ironworkers On Site Platform (8 Characters) */}
      {[
        { x: 95, scale: 0.14, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 225, scale: 0.16, accessory: "headband" as const, flipX: false, pose: "point_forward" as const },
        { x: 355, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 485, scale: 0.16, accessory: "colonial_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 615, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
        { x: 745, scale: 0.16, accessory: "headband" as const, flipX: true, pose: "point_forward" as const },
        { x: 870, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
        { x: 985, scale: 0.14, accessory: "colonial_hat" as const, flipX: true, pose: "lunge_action" as const },
      ].map((p, idx) => (
        <div
          key={`s2-w-${idx}`}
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
// SCENE 3 (960 - 1400f | 440f): FONDASI BATA TEBAL & PENOPANG LUAR (BUTTRESS)
// Memvisualisasikan gaya dorong lateral disalurkan buttress ke fondasi bata masif!
// ============================================================================
const Scene3FondasiBataTebalDanButtress: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const revealButtress = interpolate(frame, [160, 220], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const loadPulse = (frame * 5) % 90;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="structCutSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e3a5f" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1430" fill="url(#structCutSky)" />

        {/* Subsurface Soft Alluvial Jakarta Soil Cutaway (Y: 1430..1700) */}
        <rect x="0" y="1430" width="1080" height="270" fill="#78350f" stroke="#451a03" strokeWidth="5" />
        <rect x="0" y="1570" width="1080" height="130" fill="#451a03" opacity="0.65" />

        {/* CROSS-SECTION OF NAVE MASONRY WALL + OUTER STEPPED BUTTRESSES */}
        <g transform="translate(540, 1430)">
          {/* Central Vaulted Nave Shell */}
          <rect x="-200" y="-560" width="400" height="560" fill="#fef3c7" stroke="#0f172a" strokeWidth="5.5" />
          {/* Tall Steep Roof Triangle Overhead */}
          <polygon points="-215,-560 0,-820 215,-560" fill="#92400e" stroke="#0f172a" strokeWidth="5.5" />
          {/* Inner Pointed Vault Arch Cutaway */}
          <path
            d="M -155 0 L -155 -355 Q 0 -515 155 -355 L 155 0 Z"
            fill="#1e293b"
            stroke="#d97706"
            strokeWidth="5"
          />

          {/* LEFT & RIGHT OUTER STEPPED MASONRY BUTTRESSES ("DINDING PENOPANG LUAR") */}
          {[-1, 1].map((side) => (
            <g key={`buttress-${side}`}>
              {/* Main Buttress Pier Stepping Outward */}
              <polygon
                points={`${side * 200},-465 ${side * 270},-400 ${side * 270},-260 ${side * 340},-185 ${side * 340},0 ${side * 200},0`}
                fill="#e2e8f0"
                stroke="#0f172a"
                strokeWidth="5"
              />
              {/* Brick Wall Coursing Lines */}
              {[-80, -160, -240, -320].map((by) => (
                <line
                  key={`bl-${side}-${by}`}
                  x1={side * 200}
                  y1={by}
                  x2={side * (by > -200 ? 340 : 270)}
                  y2={by}
                  stroke="#94a3b8"
                  strokeWidth="2.5"
                />
              ))}

              {/* SUBSURFACE BROAD STEPPED MASSIVE RED-BRICK FOOTINGS ("FONDASI BATA TEBAL") */}
              <rect
                x={side === -1 ? -375 : 175}
                y="0"
                width="200"
                height="55"
                fill="#b91c1c"
                stroke="#0f172a"
                strokeWidth="4.5"
              />
              <rect
                x={side === -1 ? -415 : 150}
                y="55"
                width="265"
                height="65"
                fill="#991b1b"
                stroke="#0f172a"
                strokeWidth="4.5"
              />
              <rect
                x={side === -1 ? -455 : 125}
                y="120"
                width="330"
                height="70"
                fill="#7f1d1d"
                stroke="#0f172a"
                strokeWidth="4.5"
              />
            </g>
          ))}

          {/* Subsurface Central Brick Tie-Foundation Plinth */}
          <rect x="-150" y="0" width="300" height="90" fill="#991b1b" stroke="#0f172a" strokeWidth="4.5" />

          {/* ANIMATED LATERAL FORCE VECTORS CHANNELED FROM ROOF THROUGH BUTTRESS INTO SOIL */}
          <g opacity={0.35 + revealButtress * 0.65}>
            {[-1, 1].map((side) => (
              <g key={`vec-${side}`}>
                {/* Roof Thrust Outward -> Buttress Redirects Downward */}
                <path
                  d={`M ${side * 115} -515 Q ${side * 245} -395 ${side * 275} -160 L ${side * 275} 145`}
                  fill="none"
                  stroke="#facc15"
                  strokeWidth="9"
                  strokeDasharray="24 14"
                  strokeDashoffset={-loadPulse}
                />
                {/* Arrowheads Spreading Into Soil Footings */}
                <polygon
                  points={`${side * 275},175 ${side * 255},135 ${side * 295},135`}
                  fill="#4ade80"
                  stroke="#0f172a"
                  strokeWidth="3"
                />
              </g>
            ))}
          </g>
        </g>

        {/* Subsurface & Buttress Floating Callout Plaques */}
        <g opacity={revealButtress} transform="translate(55, 920)">
          <rect x="0" y="0" width="245" height="98" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="3.5" />
          <text x="122" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fde047">
            🧱 BUTTRESS LUAR
          </text>
          <text x="122" y="74" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#e2e8f0">
            Salurkan Gaya Dorong!
          </text>
        </g>

        <g transform="translate(275, 1618)">
          <rect x="0" y="0" width="530" height="58" rx="14" fill="rgba(15, 23, 42, 0.95)" stroke="#4ade80" strokeWidth="3.5" />
          <text x="265" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#4ade80">
            🧱 FONDASI BATA TEBAL MENYEBAR KE TANAH JAKARTA ✓
          </text>
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        <TopInfoCard
          category="MEKANIKA FONDASI & DINDING PENOPANG"
          title="FONDASI BATA & BUTTRESS LUAR"
          accentColor="#4ade80"
          chips={[
            { label: "FONDASI BAWAH", value: "BATA TEBAL MASIF", color: "#f87171" },
            { label: "DINDING PENOPANG", value: "BUTTRESS LUAR BERTINGKAT", color: "#fde047" },
            { label: "GAYA STRUKTUR", value: "DISALURKAN KE TANAH", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Geotechnical & Brickwork Engineers Inspecting Footings (8 Characters) */}
      {[
        { x: 95, scale: 0.14, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 220, scale: 0.15, accessory: "colonial_hat" as const, flipX: false, pose: "proud" as const },
        { x: 350, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 480, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 605, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
        { x: 735, scale: 0.16, accessory: "colonial_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 860, scale: 0.15, accessory: "headband" as const, flipX: true, pose: "proud" as const },
        { x: 980, scale: 0.14, accessory: "hard_hat" as const, flipX: true, pose: "lunge_action" as const },
      ].map((p, idx) => (
        <div
          key={`s3-e-${idx}`}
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
// SCENE 4 (1400 - 1831f | 431f): PEMUGARAN MODERN & TEROWONGAN SILATURAHMI
// Menghubungkan langsung Gereja Katedral Jakarta & Masjid Istiqlal di bawah tanah!
// ============================================================================
const Scene4PemugaranDanTerowonganSilaturahmi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const revealTunnel = interpolate(frame, [155, 215], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const carX = interpolate(frame, [0, 431], [350, 960]);
  const walkX = Math.sin(frame * 0.05) * 45;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="unityHorizonSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1430" fill="url(#unityHorizonSky)" />

        {/* ABOVE GROUND LEFT (x=250): PRESERVED GEREJA KATEDRAL JAKARTA */}
        <KatedralJakartaFacade x={250} yBase={1360} scale={0.56} />

        {/* Restoration Scaffolding Around Katedral Left Spire */}
        <g stroke="#eab308" strokeWidth="4" opacity="0.85">
          <line x1="95" y1="900" x2="95" y2="1360" />
          <line x1="155" y1="900" x2="155" y2="1360" />
          <line x1="95" y1="1030" x2="155" y2="1030" />
          <line x1="95" y1="1170" x2="155" y2="1170" />
        </g>
        <g transform="translate(55, 650)">
          <rect x="0" y="0" width="380" height="62" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#4ade80" strokeWidth="3.5" />
          <text x="190" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#4ade80">
            🛠️ PEMUGARAN CAGAR BUDAYA ✓
          </text>
        </g>

        {/* ABOVE GROUND RIGHT (x=820): ICONIC MASJID ISTIQLAL JAKARTA */}
        <g transform="translate(820, 1360)">
          {/* Main Istiqlal Modernist Marble Wing + Louver Facade */}
          <rect x="-215" y="-235" width="430" height="235" fill="#f8fafc" stroke="#0f172a" strokeWidth="5" />
          {[-175, -125, -75, 75, 125, 175].map((ix) => (
            <rect key={`ist-col-${ix}`} x={ix - 6} y="-225" width="12" height="215" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
          ))}
          {/* Main Central Stainless Steel Dome */}
          <path d="M -125 -235 Q 0 -415 125 -235 Z" fill="#cbd5e1" stroke="#0f172a" strokeWidth="5" />
          <path d="M -90 -235 Q 0 -375 90 -235 Z" fill="#e2e8f0" opacity="0.65" />
          {/* Dome Spire & Crescent */}
          <line x1="0" y1="-325" x2="0" y2="-380" stroke="#facc15" strokeWidth="5" />
          <circle cx="0" cy="-386" r="10" fill="none" stroke="#facc15" strokeWidth="4" />

          {/* Tall Slender Single Istiqlal Minaret */}
          <rect x="155" y="-515" width="38" height="280" fill="#e2e8f0" stroke="#0f172a" strokeWidth="4.5" />
          <polygon points="150,-515 174,-590 198,-515" fill="#94a3b8" stroke="#0f172a" strokeWidth="4" />

          {/* Istiqlal Label */}
          <rect x="-150" y="-120" width="300" height="48" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="-89" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#38bdf8">
            🕌 MASJID ISTIQLAL
          </text>
        </g>

        {/* JAKARTA STREET SURFACE ABOVE TUNNEL (Jalan Katedral, Y: 1360..1430) */}
        <rect x="0" y="1360" width="1080" height="70" fill="#334155" stroke="#0f172a" strokeWidth="5" />
        <line x1="0" y1="1395" x2="1080" y2="1395" stroke="#facc15" strokeWidth="4" strokeDasharray="36 28" />

        {/* Forward-Moving Jakarta Sedan On Road Overhead (Facing RIGHT) */}
        <g transform={`translate(${carX}, 1316)`}>
          <path d="M 0 18 L 62 18 L 80 34 L 96 44 L 0 44 Z" fill="#0284c7" stroke="#0f172a" strokeWidth="3" />
          <rect x="86" y="34" width="10" height="8" rx="2" fill="#fef08a" />
          <circle cx="20" cy="46" r="10" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2.5" />
          <circle cx="76" cy="46" r="10" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2.5" />
        </g>

        {/* SUBSURFACE CROSS-SECTION: TEROWONGAN SILATURAHMI (Y: 1430..1700) */}
        <rect x="0" y="1430" width="1080" height="270" fill="#451a03" stroke="#0f172a" strokeWidth="5" />

        <g opacity={0.4 + revealTunnel * 0.6}>
          {/* Left Courtyard Descent Ramp (Katedral) */}
          <polygon points="155,1430 235,1430 235,1668 155,1668" fill="#1e293b" stroke="#facc15" strokeWidth="4" />
          {/* Right Courtyard Ascent Ramp (Istiqlal) */}
          <polygon points="845,1430 925,1430 925,1668 845,1668" fill="#1e293b" stroke="#facc15" strokeWidth="4" />

          {/* Main Illuminated Subterranean Concrete Pedestrian Tunnel */}
          <rect x="155" y="1485" width="770" height="183" rx="12" fill="#f8fafc" stroke="#facc15" strokeWidth="5.5" />
          {/* Warm LED Ceiling Strip Lights */}
          {[220, 355, 490, 625, 760].map((lx) => (
            <rect key={`led-${lx}`} x={lx} y="1494" width="90" height="10" rx="4" fill="#fde047" />
          ))}
          {/* Gallery Wall Art & Granite Walkway Floor */}
          {[280, 505, 730].map((px) => (
            <rect key={`art-${px}`} x={px} y="1528" width="90" height="62" rx="6" fill="#0ea5e9" opacity="0.24" stroke="#0284c7" strokeWidth="2.5" />
          ))}
          <rect x="155" y="1648" width="770" height="20" fill="#64748b" stroke="#0f172a" strokeWidth="3" />
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />
        {/* Keep tunnel sign on top of bottom ground strip */}
        <g transform="translate(275, 1745)" opacity={0.4 + revealTunnel * 0.6}>
          <rect x="0" y="0" width="530" height="58" rx="14" fill="rgba(15, 23, 42, 0.96)" stroke="#fde047" strokeWidth="4" />
          <text x="265" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
            🤝 TEROWONGAN SILATURAHMI • KATEDRAL ↔ ISTIQLAL
          </text>
        </g>

        <TopInfoCard
          category="PELESTARIAN & HARMONI ANTARUMAT"
          title="PEMUGARAN & TEROWONGAN"
          accentColor="#facc15"
          chips={[
            { label: "KONSERVASI", value: "PEMUGARAN STRUKTUR RUTIN", color: "#4ade80" },
            { label: "AKSES BAWAH TANAH", value: "TEROWONGAN SILATURAHMI", color: "#fde047" },
            { label: "PENGHUBUNG", value: "KATEDRAL ↔ ISTIQLAL", color: "#38bdf8" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Restoration Crew On Cathedral Courtyard Above (feet at 1360) */}
      {[
        { x: 115, scale: 0.12, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 375, scale: 0.12, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s4-top-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1362 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="confident" />
        </div>
      ))}

      {/* Citizens & Interfaith Visitors Walking Smoothly Inside Glowing Terowongan Silaturahmi (feet at 1650) */}
      {[
        { x: 285 + walkX * 0.6, scale: 0.105, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 425 + walkX, scale: 0.105, accessory: "turban" as const, flipX: false, pose: "point_forward" as const },
        { x: 565 - walkX, scale: 0.105, accessory: "none" as const, flipX: true, pose: "proud" as const },
        { x: 705 - walkX * 0.7, scale: 0.105, accessory: "turban" as const, flipX: true, pose: "proud" as const },
        { x: 810 + walkX * 0.4, scale: 0.105, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s4-tun-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1650 - 1460 * p.scale,
          }}
        >
          <Stickman scale={p.scale} flipX={p.flipX} pose={p.pose} accessory={p.accessory} face="confident" />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1831 - 2237f | 406f): PENUTUP & CTA ARCHITALES
// Bukti harmoni teknik abad ke-19, pelestarian sejarah & toleransi Indonesia!
// ============================================================================
const Scene5PenutupWarisanAbadiJakarta: React.FC = () => {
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
          <linearGradient id="cathedralSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#9a3412" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#cathedralSunsetSky)" />
        <circle cx="540" cy="835" r="205" fill="#fef08a" opacity="0.34" />

        {/* Subtle Istiqlal Dome Silhouette Glowing In Harmony On Right Horizon */}
        <g transform="translate(880, 1700)" opacity="0.58">
          <rect x="-150" y="-175" width="300" height="175" fill="#334155" stroke="#0f172a" strokeWidth="4" />
          <path d="M -95 -175 Q 0 -295 95 -175 Z" fill="#475569" stroke="#0f172a" strokeWidth="4" />
        </g>

        {/* Preserved Towering Gereja Katedral Jakarta Foreground Centerpiece */}
        <KatedralJakartaFacade x={500} yBase={1700} scale={0.94} />

        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />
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
            ⛪ GEREJA KATEDRAL JAKARTA • HARMONI TEKNIK &amp; TOLERANSI
          </text>
          <text x="490" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#ffffff">
            1891–1901 Dijkmans &amp; Hulswit • Kayu Jati &amp; Menara Besi Cor 60M
          </text>
          <text x="490" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#4ade80">
            → Fondasi Bata &amp; Buttress Kokoh • Terhubung Terowongan Silaturahmi
          </text>
          <text x="490" y="194" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8">
            💬 Bangunan Bersejarah Mana Lagi yang Wajib Dibedah Architales?
          </text>
        </g>
      </svg>

      {/* Proportional Citizens, Historians, Interfaith Visitors & Engineers On Plaza */}
      {[
        { x: 100, scale: 0.14, accessory: "turban" as const, flipX: false, pose: "proud" as const },
        { x: 230, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 365, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 500, scale: 0.16, accessory: "none" as const, flipX: false, pose: "proud" as const },
        { x: 640, scale: 0.15, accessory: "turban" as const, flipX: true, pose: "point_forward" as const },
        { x: 775, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
        { x: 905, scale: 0.15, accessory: "headband" as const, flipX: true, pose: "proud" as const },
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
// MAIN COMPOSITION: GEREJA KATEDRAL JAKARTA (TIMEFORGE STYLE)
// ============================================================================
export const KatedralJakartaExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16" }}>
      <Audio src={staticFile("audio/katedral_jakarta_narasi.mp3")} />
      <BackgroundBgm preset="timeforge_epik" durationInFrames={DURATION_IN_FRAMES} volume={0.14} />
      <SceneSfxCue from={45} durationInFrames={105} sfx="earthquake" volume={0.36} />
      <SceneSfxCue from={260} durationInFrames={66} sfx="construction" volume={0.32} />
      <SceneSfxCue from={620} durationInFrames={66} sfx="construction" volume={0.32} />
      <VehicleSfxCue from={1510} durationInFrames={84} kind="car_pass" volume={0.34} />

      <CoverBadge
        label="ARSITEKTUR & SEJARAH"
        title="KATEDRAL BESI COR 60M!"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark />

      <Series>
        <Series.Sequence durationInFrames={531}>
          <Scene1Sejarah1891DijkmansHulswit />
        </Series.Sequence>
        <Series.Sequence durationInFrames={429}>
          <Scene2AtapKayuJatiDanMenaraBesiCor60M />
        </Series.Sequence>
        <Series.Sequence durationInFrames={440}>
          <Scene3FondasiBataTebalDanButtress />
        </Series.Sequence>
        <Series.Sequence durationInFrames={431}>
          <Scene4PemugaranDanTerowonganSilaturahmi />
        </Series.Sequence>
        <Series.Sequence durationInFrames={406}>
          <Scene5PenutupWarisanAbadiJakarta />
        </Series.Sequence>
      </Series>

      <KineticSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
