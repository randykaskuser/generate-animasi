import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Series,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  KineticWord,
  SceneSfxCue,
  SpeedLines,
  Stickman,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
  VehicleSfxCue,
} from "./components/timeforge";
import kineticSubtitlesData from "../content/istana-maimun/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 2112; // 69.40s @ 30 FPS

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// AUTHENTIC ISTANA MAIMUN FACADE (MEDAN 1888–1891 • MELAYU YELLOW & OCTAGONAL DOME)
// Two-story royal wing, Mughal horseshoe arches, European shutters, copper-zinc domes!
// ============================================================================
const IstanaMaimunFacade: React.FC<{
  x?: number;
  yBase?: number;
  scale?: number;
}> = ({ x = 540, yBase = 1700, scale = 1 }) => {
  const goldWall = "#facc15";
  const goldLight = "#fef08a";
  const goldDark = "#ca8a04";
  const copperDome = "#475569";
  const copperHighlight = "#b45309";

  return (
    <g transform={`translate(${x}, ${yBase}) scale(${scale})`}>
      {/* Elongated Royal 2-Story Palace Wings (Left & Right) */}
      <rect x="-430" y="-280" width="860" height="280" fill={goldWall} stroke="#0f172a" strokeWidth="5" />
      {/* White Horizontal Architectural Cornice & Spanish Veranda Balustrade */}
      <rect x="-435" y="-148" width="870" height="16" fill="#f8fafc" stroke="#0f172a" strokeWidth="3.5" />
      <rect x="-435" y="-288" width="870" height="18" fill="#f8fafc" stroke="#0f172a" strokeWidth="4" />

      {/* Left & Right Multi-Style Arched Windows (Mughal & European Timber Shutters) */}
      {[-370, -295, -220, 220, 295, 370].map((wx, idx) => (
        <g key={`mw-${idx}`} transform={`translate(${wx}, 0)`}>
          {/* 2nd Floor Pointed Mughal Window */}
          <path
            d="M -20 -175 L -20 -235 Q 0 -265 20 -235 L 20 -175 Z"
            fill="#78350f"
            stroke="#0f172a"
            strokeWidth="3.5"
          />
          {/* 1st Floor Ground Arched Colonnade */}
          <path
            d="M -22 0 L -22 -95 Q 0 -130 22 -95 L 22 0 Z"
            fill="#1e293b"
            stroke="#0f172a"
            strokeWidth="3.5"
          />
        </g>
      ))}

      {/* Flanking Corner Octagonal Turrets With Small Copper-Zinc Domes */}
      {[-425, 425].map((tx, ti) => (
        <g key={`tur-${ti}`} transform={`translate(${tx}, 0)`}>
          <rect x="-32" y="-335" width="64" height="335" fill={goldLight} stroke="#0f172a" strokeWidth="4.5" />
          <polygon points="-36,-335 -18,-395 18,-395 36,-335" fill={copperDome} stroke="#0f172a" strokeWidth="4" />
          <line x1="0" y1="-395" x2="0" y2="-435" stroke="#fde047" strokeWidth="4" />
        </g>
      ))}

      {/* Steep Traditional Malay Pitched Copper-Shingle Wing Roofs */}
      <polygon points="-410,-288 -245,-385 -150,-385 -115,-288" fill={copperHighlight} stroke="#0f172a" strokeWidth="4.5" />
      <polygon points="410,-288 245,-385 150,-385 115,-288" fill={copperHighlight} stroke="#0f172a" strokeWidth="4.5" />

      {/* CENTRAL MONUMENTAL PORTE-COCHERE PAVILION & GRAND STAIRWAY */}
      <rect x="-145" y="-345" width="290" height="345" fill={goldLight} stroke="#0f172a" strokeWidth="5" />
      {/* Grand Moorish Triple Horseshoe Arch Entrance */}
      {[-68, 0, 68].map((ax, ai) => (
        <path
          key={`ma-${ai}`}
          d={`M ${ax - 24} 0 L ${ax - 24} -95 Q ${ax} -142 ${ax + 24} -95 L ${ax + 24} 0 Z`}
          fill="#451a03"
          stroke="#0f172a"
          strokeWidth="4"
        />
      ))}
      {/* Second Floor Royal Veranda Arch Gallery */}
      {[-56, 0, 56].map((ax, ai) => (
        <path
          key={`ma2-${ai}`}
          d={`M ${ax - 20} -170 L ${ax - 20} -255 Q ${ax} -295 ${ax + 20} -255 L ${ax + 20} -170 Z`}
          fill="#1e293b"
          stroke="#0f172a"
          strokeWidth="3.5"
        />
      ))}

      {/* Monumental Front Staircase Plinth */}
      <polygon points="-155,0 155,0 185,35 -185,35" fill="#e2e8f0" stroke="#0f172a" strokeWidth="4" />
      <rect x="-185" y="-22" width="370" height="22" fill={goldDark} stroke="#0f172a" strokeWidth="3.5" />

      {/* ICONIC OCTAGONAL CENTRAL DOME ("KUBAH SEGI DELAPAN LAPIS TEMBAGA & SENG") */}
      <g transform="translate(0, -345)">
        {/* Octagonal Neck Drum */}
        <polygon points="-115,0 -95,-72 95,-72 115,0" fill={goldWall} stroke="#0f172a" strokeWidth="4.5" />
        {/* Faceted Octagonal Copper-Zinc Main Dome */}
        <polygon
          points="-108,-72 -68,-185 0,-225 68,-185 108,-72"
          fill={copperDome}
          stroke="#0f172a"
          strokeWidth="5"
        />
        {/* Prominent Octagonal Ribs & Copper Facet Highlights */}
        <polygon points="-68,-185 0,-225 0,-72 -108,-72" fill={copperHighlight} opacity="0.55" />
        <line x1="-68" y1="-185" x2="-42" y2="-72" stroke="#f8fafc" strokeWidth="3" opacity="0.65" />
        <line x1="68" y1="-185" x2="42" y2="-72" stroke="#0f172a" strokeWidth="3" />
        <line x1="0" y1="-225" x2="0" y2="-72" stroke="#facc15" strokeWidth="3.5" />
        {/* Golden Finial Spire */}
        <line x1="0" y1="-225" x2="0" y2="-295" stroke="#fde047" strokeWidth="5.5" />
        <circle cx="0" cy="-265" r="7" fill="#facc15" />
      </g>
    </g>
  );
};

// ============================================================================
// SCENE 1 (0 - 524f | 524f): SEJARAH 1888–1891 & AKULTURASI 4 BUDAYA
// Sultan Ma'mun Al Rasyid Perkasa Alam + Arsitek Belanda Theodoor van Erp!
// ============================================================================
const Scene1Sejarah1888TheodoorVanErp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const revealInfluences = interpolate(frame, [52, 76], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const carX = interpolate(frame, [0, 524], [-260, 1180]);
  const wheelRot = frame * 13;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <SpeedLines intensity={0.14} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="medanDawnSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#medanDawnSky)" />
        <circle cx="540" cy="895" r="205" fill="#fef08a" opacity="0.3" />

        {/* Cultural Fusion Line Revealed Cleanly Below CoverBadge Zone */}
        <g opacity={revealInfluences}>
          <text x="540" y="765" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fef08a" stroke="#0f172a" strokeWidth="6" paintOrder="stroke">
            🎨 AKULTURASI: MELAYU • ISLAM MUGHAL • SPANYOL • EROPA
          </text>
          <text x="540" y="810" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#38bdf8" stroke="#0f172a" strokeWidth="5" paintOrder="stroke">
            Sultan Ma&apos;mun Al Rasyid (1888–1891) &amp; Arsitek Theodoor van Erp
          </text>
        </g>

        {/* Royal Palace Tropical Palm Flanking Trees */}
        {[85, 995].map((px, i) => (
          <g key={`mp-${i}`} transform={`translate(${px}, 1520)`}>
            <rect x="-8" y="-175" width="16" height="175" fill="#78350f" />
            <ellipse cx="-32" cy="-180" rx="42" ry="12" fill="#15803d" transform="rotate(-18 -32 -180)" />
            <ellipse cx="32" cy="-180" rx="42" ry="12" fill="#16a34a" transform="rotate(18 32 -180)" />
          </g>
        ))}

        {/* Authentic Golden Istana Maimun Facade */}
        <IstanaMaimunFacade x={540} yBase={1560} scale={0.96} />

        {/* Palace Roadway & Heritage Boulevard */}
        <rect x="0" y="1560" width="1080" height="140" fill="#475569" stroke="#0f172a" strokeWidth="5" />
        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        {/* Classic Heritage Motorcar Driving Forward Past Palace Gates */}
        <g transform={`translate(${carX}, 1585)`}>
          <path d="M 10 38 L 48 16 L 145 16 L 178 40 L 210 46 L 214 88 L 10 88 Z" fill="#fef08a" stroke="#0f172a" strokeWidth="4" />
          <rect x="198" y="54" width="16" height="14" rx="3" fill="#fde047" />
          <g transform={`translate(54, 88) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="18" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3.5" />
          </g>
          <g transform={`translate(166, 88) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="18" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3.5" />
          </g>
        </g>

        <TimeForgeTopInfoCard
          category="KESULTANAN DELI MEDAN (1888–1891)"
          title="ISTANA MAIMUN • MEDAN"
          accentColor="#facc15"
          chips={[
            { label: "DIDIRIKAN", value: "1888–1891 • SULTAN DELI", color: "#fde047" },
            { label: "ARSITEK BELANDA", value: "THEODOOR VAN ERP", color: "#38bdf8" },
            { label: "PADUAN GAYA", value: "MELAYU-MUGHAL-EROPA", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Deli Royal Nobles, Dutch Architect Theodoor van Erp & Builders */}
      {[
        { x: 105, scale: 0.145, accessory: "turban" as const, flipX: false, pose: "proud" as const },
        { x: 245, scale: 0.155, accessory: "colonial_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 835, scale: 0.155, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 970, scale: 0.145, accessory: "turban" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s1-m-${idx}`}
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
// SCENE 2 (524 - 956f | 432f): KONSTRUKSI 2 LANTAI • FONDASI BATA, KERAMIK ITALIA, KAYU SUMATERA
// ============================================================================
const Scene2Konstruksi2LantaiMaterialLintasBenua: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x="0" y="0" width="1080" height="1700" fill="#0f172a" />

        {/* Subsurface Medan Soil Cutaway (Y = 1480..1700) */}
        <rect x="0" y="1480" width="1080" height="220" fill="#78350f" stroke="#451a03" strokeWidth="5" />

        {/* FULL TWO-STORY ARCHITECTURAL CROSS-SECTION ELEVATION (NO PPT BOX!) */}
        <g transform="translate(540, 1480)">
          {/* Exposed Subsurface Thick Red Brick Masonry Foundation ("FONDASI BATA TEBAL") */}
          <rect x="-365" y="0" width="730" height="65" fill="#b91c1c" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="-405" y="65" width="810" height="75" fill="#991b1b" stroke="#0f172a" strokeWidth="4.5" />
          <text x="0" y="112" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fef08a">
            🧱 FONDASI BATU BATA TEBAL MASIF
          </text>

          {/* Two-Story Structural Masonry Shell */}
          <rect x="-345" y="-560" width="690" height="560" fill="#fef9c3" stroke="#0f172a" strokeWidth="5.5" />
          {/* Dark Structural Columns Separating Bays */}
          {[-215, 0, 215].map((cx) => (
            <rect key={`col2-${cx}`} x={cx - 14} y="-560" width="28" height="560" fill="#ca8a04" stroke="#0f172a" strokeWidth="4" />
          ))}

          {/* 2nd Floor Slab + Patterned Italian Ceramic Tiles ("LANTAI KERAMIK ITALIA") */}
          <rect x="-355" y="-285" width="710" height="32" fill="#e2e8f0" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="-355" y="-32" width="710" height="32" fill="#bae6fd" stroke="#0f172a" strokeWidth="4.5" />
          {/* Italian Ceramic Geometric Tile Diamonds */}
          {Array.from({ length: 14 }).map((_, ti) => (
            <polygon
              key={`tile-${ti}`}
              points={`${-315 + ti * 48},-285 ${-303 + ti * 48},-269 ${-315 + ti * 48},-253 ${-327 + ti * 48},-269`}
              fill={ti % 2 === 0 ? "#0284c7" : "#d97706"}
            />
          ))}
          <text x="-175" y="-210" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#0369a1">
            💠 KERAMIK MOTIF ITALIA (2 LANTAI)
          </text>
          <text x="175" y="-95" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#92400e">
            🏛️ LANTAI 1 &amp; LANTAI 2 KOKOH
          </text>

          {/* EXPOSED HARDWOOD TIMBER ROOF TRUSSES ("RANGKA ATAP KAYU KERAS SUMATERA") */}
          <polygon points="-375,-560 0,-865 375,-560" fill="#451a03" opacity="0.65" />
          <line x1="-385" y1="-560" x2="385" y2="-560" stroke="#78350f" strokeWidth="22" strokeLinecap="round" />
          <line x1="-370" y1="-560" x2="0" y2="-865" stroke="#92400e" strokeWidth="22" strokeLinecap="round" />
          <line x1="370" y1="-560" x2="0" y2="-865" stroke="#92400e" strokeWidth="22" strokeLinecap="round" />
          <line x1="0" y1="-560" x2="0" y2="-860" stroke="#b45309" strokeWidth="18" />
          <line x1="-185" y1="-710" x2="0" y2="-565" stroke="#d97706" strokeWidth="14" />
          <line x1="185" y1="-710" x2="0" y2="-565" stroke="#d97706" strokeWidth="14" />
          <text x="0" y="-895" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fde047" stroke="#0f172a" strokeWidth="5" paintOrder="stroke">
            🪵 RANGKA ATAP KAYU KERAS SUMATERA (TAHAN LEMBAP!)
          </text>
        </g>

        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        <TimeForgeTopInfoCard
          category="REKAYASA MATERIAL LINTAS BENUA"
          title="2 LANTAI • BATA, ITALIA & SUMATERA"
          accentColor="#38bdf8"
          chips={[
            { label: "FONDASI BAWAH", value: "BATU BATA TEBAL MASIF", color: "#f87171" },
            { label: "LANTAI ISTANA", value: "KERAMIK DARI ITALIA", color: "#38bdf8" },
            { label: "ATAP UTAMA", value: "KAYU KERAS SUMATERA", color: "#fde047" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Proportional Craftsmen & Structural Engineers */}
      {[
        { x: 105, scale: 0.145, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 245, scale: 0.155, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 835, scale: 0.155, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 965, scale: 0.145, accessory: "colonial_hat" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s2-m-${idx}`}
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
// SCENE 3 (956 - 1349f | 393f): KUBAH UTAMA SEGI DELAPAN LAPIS TEMBAGA & SENG
// Tahan gempuran hujan deras maupun panas terik iklim tropis Sumatera!
// ============================================================================
const Scene3KubahSegiDelapanTembagaTahanTropis: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const rainSlide = (frame * 22) % 420;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="domeWeatherSky" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0c4a6e" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#9a3412" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#domeWeatherSky)" />

        {/* Left Side: Tropical Heavy Rain Sliding Harmlessly Off Copper-Zinc Cladding */}
        <g stroke="#7dd3fc" strokeWidth="4" opacity="0.72">
          {[85, 165, 245, 325].map((rx, idx) =>
            [0, 1, 2].map((r) => {
              const ry = 480 + ((rainSlide + r * 140 + idx * 55) % 450);
              return <line key={`dr-${idx}-${r}`} x1={rx} y1={ry} x2={rx - 14} y2={ry + 42} />;
            })
          )}
        </g>
        <text x="205" y="545" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#7dd3fc" stroke="#0f172a" strokeWidth="5" paintOrder="stroke">
          🌧️ HUJAN DERAS TROPIS
        </text>

        {/* Right Side: Intense Tropical Sun Rays Deflected Off Copper-Zinc Dome */}
        <circle cx="915" cy="545" r="72" fill="#fde047" opacity="0.85" />
        <text x="865" y="655" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fde047" stroke="#0f172a" strokeWidth="5" paintOrder="stroke">
          ☀️ PANAS TERIK MEDAN
        </text>

        {/* CLOSE-UP MONUMENTAL OCTAGONAL COPPER & ZINC DOME ON YELLOW ROOF PARAPET */}
        <g transform="translate(540, 1500)">
          {/* Upper Golden Malay Parapet Wall Supporting Octagonal Dome */}
          <rect x="-425" y="-190" width="850" height="390" fill="#facc15" stroke="#0f172a" strokeWidth="5.5" />
          <rect x="-245" y="-335" width="490" height="145" fill="#fef08a" stroke="#0f172a" strokeWidth="5" />

          {/* FACETED 8-SIDED COPPER & ZINC CLAD OCTAGONAL DOME */}
          <polygon
            points="-225,-335 -140,-615 0,-705 140,-615 225,-335"
            fill="#475569"
            stroke="#0f172a"
            strokeWidth="6"
          />
          <polygon points="-225,-335 -140,-615 0,-705 0,-335" fill="#b45309" opacity="0.58" />
          <polygon points="0,-705 140,-615 82,-335 0,-335" fill="#64748b" opacity="0.65" />
          {/* Prominent Radial Rib Seams Defining 8 Octagon Faces */}
          {[-140, -72, 0, 72, 140].map((rx, ri) => (
            <line key={`octr-${ri}`} x1="0" y1="-705" x2={rx} y2="-335" stroke="#f8fafc" strokeWidth="4" />
          ))}
          {/* Finial Summit Spire */}
          <line x1="0" y1="-705" x2="0" y2="-820" stroke="#fde047" strokeWidth="7" />
          <circle cx="0" cy="-775" r="12" fill="#facc15" stroke="#0f172a" strokeWidth="3" />
        </g>

        <text x="540" y="545" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#4ade80" stroke="#0f172a" strokeWidth="6" paintOrder="stroke">
          🛡️ SEGI DELAPAN TEMBAGA &amp; SENG TAHAN TROPIS ✓
        </text>

        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        <TimeForgeTopInfoCard
          category="ARSITEKTUR KUBAH TROPIS"
          title="KUBAH SEGI DELAPAN TEMBAGA"
          accentColor="#f97316"
          chips={[
            { label: "BENTUK KUBAH", value: "SEGI DELAPAN SIMETRIS", color: "#fde047" },
            { label: "LAPISAN LUAR", value: "TEMBAGA & SENG KHUSUS", color: "#fb923c" },
            { label: "KETAHANAN", value: "TAHAN HUJAN & PANAS ✓", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Conservation Roof Inspectors On Terrace */}
      {[
        { x: 115, scale: 0.145, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 965, scale: 0.145, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s3-d-${idx}`}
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
// SCENE 4 (1349 - 1793f | 444f): KONSERVASI CAGAR BUDAYA & ORNAMEN BALAIRUNG SERI
// Ruang singgasana kuning keemasan Deli beserta perancah konservasi interior!
// ============================================================================
const Scene4KonservasiInteriorBalairungSeri: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const glowSpark = 0.65 + Math.abs(Math.sin(frame * 0.15)) * 0.35;

  return (
    <AbsoluteFill style={{ backgroundColor: "#78350f", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Authentic Royal Balairung Seri Interior (Malay Gold Walls & Horseshoe Arches) */}
        <rect x="0" y="0" width="1080" height="1500" fill="#fef08a" stroke="#78350f" strokeWidth="6" />

        {/* Grand Ornate Mughal-Malay Interior Archway Colonnade */}
        <path
          d="M 140 1500 L 140 820 Q 540 525 940 820 L 940 1500 Z"
          fill="#facc15"
          stroke="#92400e"
          strokeWidth="12"
        />
        <path
          d="M 225 1500 L 225 890 Q 540 645 855 890 L 855 1500 Z"
          fill="#fffbeb"
          stroke="#b45309"
          strokeWidth="7"
        />

        {/* Sparkling Crystal Chandelier Hanging From High Carved Ceiling */}
        <g transform="translate(540, 560)">
          <line x1="0" y1="0" x2="0" y2="125" stroke="#78350f" strokeWidth="6" />
          <ellipse cx="0" cy="145" rx="95" ry="38" fill="#fef9c3" stroke="#f59e0b" strokeWidth="4" opacity={glowSpark} />
          <ellipse cx="0" cy="185" rx="58" ry="24" fill="#fde047" stroke="#b45309" strokeWidth="3.5" />
        </g>

        {/* Royal Deli Throne Chair ("SINGGASANA SULTAN DELI") Centerpiece */}
        <g transform="translate(540, 1465)">
          <rect x="-155" y="-42" width="310" height="42" rx="6" fill="#dc2626" stroke="#78350f" strokeWidth="4.5" />
          <rect x="-85" y="-225" width="170" height="183" rx="18" fill="#eab308" stroke="#78350f" strokeWidth="5.5" />
          <path d="M -95 -225 Q 0 -305 95 -225 Z" fill="#facc15" stroke="#92400e" strokeWidth="5" />
          <rect x="-65" y="-125" width="130" height="85" rx="10" fill="#fef08a" stroke="#b45309" strokeWidth="3.5" />
        </g>

        {/* Delicate Heritage Conservation Scaffolding Flanking Interior Carvings */}
        {[155, 865].map((sx, idx) => (
          <g key={`isc-${idx}`} stroke="#38bdf8" strokeWidth="5.5" opacity="0.88">
            <line x1={sx} y1="765" x2={sx} y2="1500" />
            <line x1={sx + 60} y1="765" x2={sx + 60} y2="1500" />
            <line x1={sx} y1="985" x2={sx + 60} y2="985" />
            <line x1={sx} y1="1215" x2={sx + 60} y2="1215" />
          </g>
        ))}

        {/* Patterned Italian Marble Floor */}
        <rect x="0" y="1500" width="1080" height="200" fill="#cbd5e1" stroke="#334155" strokeWidth="5" />
        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        <text x="540" y="495" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#92400e" stroke="#ffffff" strokeWidth="6" paintOrder="stroke">
          🖌️ PERAWATAN UKIRAN KAYU &amp; ORNAMEN BALAIRUNG SERI ✓
        </text>

        <TimeForgeTopInfoCard
          category="PELESTARIAN CAGAR BUDAYA"
          title="KONSERVASI ORNAMEN INTERIOR"
          accentColor="#4ade80"
          chips={[
            { label: "STATUS", value: "CAGAR BUDAYA SUMUT", color: "#fde047" },
            { label: "RAWAT INTERIOR", value: "UKIRAN & LENGKUNG ASLI", color: "#38bdf8" },
            { label: "TUJUAN", value: "WARISAN DELI TETAP UTUH", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Heritage Conservators Inspecting Interior Carvings */}
      {[
        { x: 185, scale: 0.145, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 325, scale: 0.15, accessory: "headband" as const, flipX: false, pose: "proud" as const },
        { x: 755, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 895, scale: 0.145, accessory: "turban" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s4-in-${idx}`}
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
// SCENE 5 (1793 - 2112f | 319f): PENUTUP — IKON MELAYU NUSANTARA & CTA
// ============================================================================
const Scene5PenutupAkulturasiMelayuAbadi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="maimunSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#9a3412" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1700" fill="url(#maimunSunsetSky)" />
        <circle cx="540" cy="835" r="205" fill="#fef08a" opacity="0.34" />

        {/* Radiant Preserved Istana Maimun Courtyard */}
        <IstanaMaimunFacade x={540} yBase={1700} scale={0.96} />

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
            👑 ISTANA MAIMUN MEDAN • AKULTURASI ARSITEKTUR DUNIA
          </text>
          <text x="490" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#ffffff">
            1888–1891 Sultan Deli • Van Erp • Bata Tebal, Keramik Italia &amp; Kayu Sumatera
          </text>
          <text x="490" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19.5" fontWeight="800" fill="#4ade80">
            → Kubah Segi Delapan Tembaga Tahan Tropis &amp; Konservasi Interior
          </text>
          <text x="490" y="194" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8">
            💬 Istana Bersejarah Nusantara Mana Lagi yang Wajib Dibedah Architales?
          </text>
        </g>
      </svg>

      {[
        { x: 105, scale: 0.145, accessory: "turban" as const, flipX: false, pose: "proud" as const },
        { x: 245, scale: 0.155, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 835, scale: 0.155, accessory: "colonial_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 965, scale: 0.145, accessory: "headband" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s5-m-${idx}`}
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
// MAIN COMPOSITION: ISTANA MAIMUN MEDAN (LOCKED TIMEFORGE SHELL + BGM + SFX)
// ============================================================================
export const IstanaMaimunExplainer: React.FC = () => {
  return (
    <TimeForgeSceneShell
      narrationFile="audio/istana_maimun_narasi.mp3"
      subtitleWords={SUBTITLE_WORDS}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="ISTANA NUSANTARA"
      badgeTitle="MAIMUN EMPAT BUDAYA!"
      sfxLayer={
        <>
          <VehicleSfxCue from={150} durationInFrames={84} kind="car_pass" volume={0.34} />
          <SceneSfxCue from={590} durationInFrames={66} sfx="construction" volume={0.34} />
          <SceneSfxCue from={1000} durationInFrames={180} sfx="rain" volume={0.24} />
          <SceneSfxCue from={1420} durationInFrames={66} sfx="construction" volume={0.30} />
          <SceneSfxCue from={1650} durationInFrames={30} sfx="stamp" volume={0.38} />
        </>
      }
    >
      <Series>
        <Series.Sequence durationInFrames={524}>
          <Scene1Sejarah1888TheodoorVanErp />
        </Series.Sequence>
        <Series.Sequence durationInFrames={432}>
          <Scene2Konstruksi2LantaiMaterialLintasBenua />
        </Series.Sequence>
        <Series.Sequence durationInFrames={393}>
          <Scene3KubahSegiDelapanTembagaTahanTropis />
        </Series.Sequence>
        <Series.Sequence durationInFrames={444}>
          <Scene4KonservasiInteriorBalairungSeri />
        </Series.Sequence>
        <Series.Sequence durationInFrames={319}>
          <Scene5PenutupAkulturasiMelayuAbadi />
        </Series.Sequence>
      </Series>
    </TimeForgeSceneShell>
  );
};
