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
  DedaunCharacter,
  DedaunForegroundDesk,
  DedaunForwardBus,
  DedaunSceneShell,
  DedaunTopInfoCard,
  SceneSfxCue,
  VehicleSfxCue,
} from "./components/dedaun";
import type { WordCue } from "./components/dedaun/DedaunSubtitle";
import subtitleData from "../content/oleh-oleh-pulang-kerja/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 355; // 0..355
const SCENE_2_START = 355;
const SCENE_2_DUR = 351; // 355..706
const SCENE_3_START = 706;
const SCENE_3_DUR = 385; // 706..1091
const SCENE_4_START = 1091;
const SCENE_4_DUR = 353; // 1091..1444
const SCENE_5_START = 1444;
const SCENE_5_DUR = 347; // 1444..1791
const SCENE_6_START = 1791;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1791..2174

// ----------------------------------------------------------------------------
// SHARED FORWARD-FACING COMMUTER MOTORBIKE (+ OPTIONAL RIDER FOR RIDE-IN)
// Facing direction === travel direction (+X = facing right, positive wheelRot)
// ----------------------------------------------------------------------------
const CommuterMotorbike: React.FC<{
  x: number;
  y?: number;
  wheelRot?: number;
  withRider?: boolean;
  headlightOn?: boolean;
}> = ({
  x,
  y = 1352,
  wheelRot = 0,
  withRider = false,
  headlightOn = true,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Ground Shadow */}
    <ellipse cx="98" cy="112" rx="92" ry="11" fill="rgba(15, 23, 42, 0.42)" />

    {/* Optional Rider Silhouette Sitting Behind Handlebar During Travel */}
    {withRider && (
      <g transform="translate(52, -72)">
        {/* Rider Jacket */}
        <path d="M 10 38 Q 22 22 44 26 L 62 72 L 12 72 Z" fill="#78350f" stroke="#451a03" strokeWidth="3" />
        {/* Orange Scarf */}
        <rect x="26" y="22" width="18" height="10" rx="4" fill="#d97706" />
        {/* Retro Cream Helmet */}
        <circle cx="34" cy="10" r="22" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
        <rect x="34" y="4" width="22" height="14" rx="4" fill="#f5d0b5" />
        {/* Rider Leg & Boot */}
        <rect x="38" y="66" width="16" height="44" rx="5" fill="#475569" />
      </g>
    )}

    {/* Soft Warm Headlight Beam Facing +X */}
    {headlightOn && (
      <polygon points="178,34 315,-4 315,76" fill="rgba(254, 240, 138, 0.28)" />
    )}

    {/* Rear Carrier & Taillight */}
    <rect x="14" y="40" width="22" height="14" rx="4" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />

    {/* Body Frame & Black Leather Seat */}
    <path
      d="M 28 52 Q 55 34 110 34 L 148 18 L 166 24 L 154 78 L 28 78 Z"
      fill="#b91c1c"
      stroke="#451a03"
      strokeWidth="3.5"
    />
    <path d="M 38 36 Q 68 26 98 34 L 94 45 L 36 45 Z" fill="#334155" stroke="#1e293b" strokeWidth="2.5" />

    {/* Handlebar & Mirror Facing Right (+X) */}
    <line x1="148" y1="18" x2="156" y2="-4" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="160" cy="-8" rx="8" ry="5" fill="#e2e8f0" stroke="#334155" strokeWidth="2.5" />

    {/* Front Headlamp */}
    <circle cx="172" cy="34" r="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="2.5" />

    {/* Front & Rear Wheels (positive rotation = clockwise forward) */}
    <g transform={`translate(44, 82) rotate(${wheelRot})`}>
      <circle cx="0" cy="0" r="28" fill="#1e293b" stroke="#cbd5e1" strokeWidth="4" />
      <circle cx="0" cy="0" r="14" fill="#64748b" />
      <line x1="-22" y1="0" x2="22" y2="0" stroke="#94a3b8" strokeWidth="2.5" />
      <line x1="0" y1="-22" x2="0" y2="22" stroke="#94a3b8" strokeWidth="2.5" />
    </g>
    <g transform={`translate(152, 82) rotate(${wheelRot})`}>
      <circle cx="0" cy="0" r="28" fill="#1e293b" stroke="#cbd5e1" strokeWidth="4" />
      <circle cx="0" cy="0" r="14" fill="#64748b" />
      <line x1="-22" y1="0" x2="22" y2="0" stroke="#94a3b8" strokeWidth="2.5" />
      <line x1="0" y1="-22" x2="0" y2="22" stroke="#94a3b8" strokeWidth="2.5" />
    </g>
  </g>
);

// ----------------------------------------------------------------------------
// SHARED ROADSIDE MARTABAK & GORENGAN CART SIGN / TENT DETAILS
// ----------------------------------------------------------------------------
const DuskStreetBackdrop: React.FC<{
  deepNight?: boolean;
  showMartabakTent?: boolean;
}> = ({ deepNight = false, showMartabakTent = false }) => {
  const frame = useCurrentFrame();
  const steamRise = (frame * 1.4) % 45;

  return (
    <g>
      <defs>
        <linearGradient id="ooDuskSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={deepNight ? "#1e1b4b" : "#7c2d12"} />
          <stop offset="55%" stopColor={deepNight ? "#312e81" : "#ea580c"} />
          <stop offset="100%" stopColor={deepNight ? "#6d28d9" : "#fde68a"} />
        </linearGradient>
      </defs>

      {/* Evening Sunset / Twilight Sky */}
      <rect x="0" y="0" width="1080" height="1450" fill="url(#ooDuskSky)" />

      {/* Setting Sun or Soft Twilight Crescent Moon */}
      {!deepNight ? (
        <g>
          <circle cx="865" cy="610" r="76" fill="rgba(254, 240, 138, 0.38)" />
          <circle cx="865" cy="610" r="44" fill="#fde047" />
        </g>
      ) : (
        <g transform="translate(885, 515)">
          <circle cx="0" cy="0" r="36" fill="#fef08a" />
          <circle cx="14" cy="-8" r="32" fill="#272462" />
        </g>
      )}

      {/* Neighborhood Workshops / Shophouses & Trees */}
      <g>
        <rect x="35" y="915" width="315" height="440" fill="#fde68a" stroke="#78350f" strokeWidth="4" />
        <polygon points="15,915 370,915 340,848 45,848" fill="#9a3412" stroke="#451a03" strokeWidth="4" />
        <rect x="65" y="968" width="255" height="52" rx="6" fill="#43604f" stroke="#1e293b" strokeWidth="3" />
        <text x="192" y="1001" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef08a">
          BENGKEL &amp; KIOS PULANG KERJA
        </text>
        <rect x="78" y="1058" width="115" height="145" rx="6" fill="#fef08a" opacity="0.72" stroke="#78350f" strokeWidth="4" />
        <rect x="215" y="1075" width="95" height="280" fill="#78350f" stroke="#451a03" strokeWidth="4" />

        {/* Trees */}
        <rect x="405" y="1145" width="24" height="210" fill="#78350f" />
        <circle cx="417" cy="1095" r="74" fill="#15803d" opacity="0.88" />
        <circle cx="375" cy="1122" r="52" fill="#166534" opacity="0.88" />
      </g>

      {/* Optional Glowing Roadside Martabak & Gorengan Tent on Right */}
      {showMartabakTent ? (
        <g transform="translate(475, 865)">
          <rect x="24" y="135" width="14" height="360" fill="#334155" />
          <rect x="520" y="135" width="14" height="360" fill="#334155" />
          <polygon points="-10,140 568,140 525,42 35,42" fill="#ea580c" stroke="#7c2d12" strokeWidth="4" />
          {/* Striped Tent Banner */}
          <rect x="45" y="140" width="465" height="72" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="4" />
          <text x="277" y="172" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#9a3412">
            MARTABAK &amp; GORENGAN HANGAT
          </text>
          <text x="277" y="198" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#1e293b">
            COKELAT KEJU • PISANG GORENG • BAKWAN
          </text>
          {/* Warm Hanging Incandescent Lightbulb */}
          <line x1="277" y1="212" x2="277" y2="256" stroke="#451a03" strokeWidth="3.5" />
          <circle cx="277" cy="264" r="54" fill="rgba(254, 240, 138, 0.32)" />
          <circle cx="277" cy="264" r="14" fill="#fef08a" stroke="#ca8a04" strokeWidth="2.5" />
          {/* Rising Aromatherapy Steam Wisps */}
          <path
            d={`M 165 ${465 - steamRise} Q 152 ${445 - steamRise} 168 ${425 - steamRise}`}
            fill="none"
            stroke="rgba(255, 255, 255, 0.65)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d={`M 365 ${460 - steamRise} Q 380 ${440 - steamRise} 362 ${420 - steamRise}`}
            fill="none"
            stroke="rgba(255, 255, 255, 0.65)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <g transform="translate(735, 895)">
          <rect x="0" y="75" width="310" height="385" fill="#f1f5f9" stroke="#475569" strokeWidth="4" />
          <polygon points="-18,75 328,75 305,12 10,12" fill="#0284c7" stroke="#0c4a6e" strokeWidth="4" />
          <rect x="48" y="135" width="135" height="140" rx="6" fill="#fef08a" opacity="0.78" stroke="#334155" strokeWidth="4" />
          <rect x="200" y="155" width="84" height="305" fill="#334155" stroke="#1e293b" strokeWidth="4" />
        </g>
      )}

      {/* Clean Sidewalk (Y = 1355..1470) & Black-White Striped Curb (Y = 1470..1492) */}
      <rect x="0" y="1355" width="1080" height="115" fill="#d6d3d1" stroke="#78716c" strokeWidth="3" />
      <rect x="0" y="1470" width="1080" height="22" fill="#f8fafc" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={`curb-${i}`} x={i * 96} y="1470" width="48" height="22" fill="#1e293b" />
      ))}

      {/* Street Road (Y = 1492..1920) */}
      <rect x="0" y="1492" width="1080" height="428" fill="#334155" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect
          key={`rd-ln-${i}`}
          x={i * 145 + 15}
          y="1698"
          width="76"
          height="14"
          rx="4"
          fill="#f8fafc"
          opacity="0.72"
        />
      ))}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: LANGKAH BERAT PULANG KERJA MENJELANG SENJA
// ----------------------------------------------------------------------------
const Scene1TiredDuskCommute: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed card pop-in until frame 58 so CoverBadge docking zone remains clear
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const busX = interpolate(frame, [10, 335], [-360, 1180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [10, 335], [0, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const walkerX = interpolate(frame, [0, 345], [140, 315], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <DuskStreetBackdrop deepNight={false} showMartabakTent={false} />
        {/* Parked Modest Commuter Motorbike Waiting on Curb */}
        <CommuterMotorbike x={565} y={1352} wheelRot={0} withRider={false} headlightOn={false} />
      </svg>

      {/* Tired Working Father Heading Home at Dusk */}
      <div style={{ position: "absolute", left: walkerX, top: 1020 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.67} facing="right" action="walk" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {frame >= 85 && (
          <g transform="translate(565, 965)" opacity={interpolate(frame, [85, 110], [0, 1], { extrapolateRight: "clamp" })}>
            <rect x="-215" y="-32" width="430" height="58" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
            <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#713f12">
              “Badan pegal seharian kerja... nanti mampir
            </text>
            <text x="0" y="15" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#713f12">
              sebentar beli jajanan buat orang rumah ah.”
            </text>
          </g>
        )}

        <DedaunForwardBus
          x={busX}
          y={1518}
          wheelRot={wheelRot}
          bodyFill="#0284c7"
          bannerText="PULANG KERJA SENJA"
        />

        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <DedaunTopInfoCard
            title="PULANG KERJA SENJA DENGAN BAHU LELAH"
            line1="Meski gaji pas-pasan dan badan letih seusai bekerja seharian"
            line2="Hatinya selalu ingat memberi kejutan hangat untuk di rumah"
            line3="Kehangatan Lokal & Keluarga"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: MOTOR MELAMBAT LALU MENEPI KE GEROBAK PINGGIR JALAN
// ----------------------------------------------------------------------------
const Scene2RoadsideStallStop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Bike rides forward from left road (-260 -> 175) between frames 0..125 with matching clockwise wheel rotation
  const bikeX = interpolate(frame, [0, 125], [-260, 175], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [0, 125], [0, 890], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const riderVisibleOpacity = interpolate(frame, [118, 138], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <DuskStreetBackdrop deepNight={true} showMartabakTent={true} />
        <CommuterMotorbike
          x={bikeX}
          y={1352}
          wheelRot={wheelRot}
          withRider={frame < 126}
          headlightOn={true}
        />
      </svg>

      {/* Father Stepped Off Bike Right Next to Cart (smoothly appears once parked) */}
      <div style={{ position: "absolute", left: 260, top: 1025, opacity: riderVisibleOpacity }}>
        <DedaunCharacter role="bapak_motor" scale={0.67} facing="right" action="proud" hideProps />
      </div>

      {/* Friendly Martabak Vendor Behind Illuminated Cart (top=1045 -> legs covered by DedaunForegroundDesk) */}
      <div style={{ position: "absolute", left: 695, top: 1045 }}>
        <DedaunCharacter role="pedagang_martabak" scale={0.72} facing="left" action="laugh" />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={520}
          width={480}
          tableY={1435}
          bodyFill="#9a3412"
          panelFill="#7c2d12"
          trimFill="#facc15"
        >
          {/* Martabak Glass Display Showcase & Frying Fritters Relative to (520, 1435) */}
          <g>
            <rect x="45" y="-102" width="190" height="102" rx="6" fill="rgba(224, 242, 254, 0.42)" stroke="#ca8a04" strokeWidth="3.5" />
            {/* Stack of Golden Gorengan on Tray */}
            <circle cx="95" cy="-22" r="14" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
            <circle cx="122" cy="-24" r="15" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />
            <circle cx="148" cy="-22" r="14" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
            <circle cx="110" cy="-42" r="13" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />
            <circle cx="136" cy="-42" r="13" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />

            {/* Warm Folded Martabak Cardbox on Cart Counter */}
            <rect x="275" y="-54" width="128" height="54" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
            <text x="339" y="-22" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#92400e">
              MARTABAK ★
            </text>
          </g>
        </DedaunForegroundDesk>

        {frame >= 145 && (
          <g transform="translate(650, 975)">
            <rect x="-185" y="-30" width="370" height="52" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
            <text x="0" y="2" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#713f12">
              “Satu martabak hangat buat keluarga, Pak?”
            </text>
          </g>
        )}

        <DedaunTopInfoCard
          title="SELALU MAMPIR KE GEROBAK JAJANAN"
          line1="Di jalan berderet lampu gerobak, motornya melambat lalu menepi"
          line2="Mencari sebungkus martabak manis atau gorengan hangat"
          line3="Titip rasa rindu sederhana di setiap perjalanan pulang"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: MENYISIHKAN UANG RECEH DEMI TAWA ISTRI & ANAK DI RUMAH
// ----------------------------------------------------------------------------
const Scene3PayingWithSmallNotes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const boxSlideX = interpolate(frame, [95, 165], [140, 22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <DuskStreetBackdrop deepNight={true} showMartabakTent={true} />
        <CommuterMotorbike x={35} y={1352} wheelRot={0} withRider={false} headlightOn={true} />
      </svg>

      {/* Father Extending Simple Rupiah Notes Beside Cart vs Vendor Handing Warm Parcel */}
      <div style={{ position: "absolute", left: 225, top: 1025 }}>
        <DedaunCharacter role="bapak_motor" scale={0.68} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 675, top: 1045 }}>
        <DedaunCharacter role="pedagang_martabak" scale={0.72} facing="left" action="laugh" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={485}
          width={510}
          tableY={1435}
          bodyFill="#9a3412"
          panelFill="#7c2d12"
          trimFill="#facc15"
        >
          {/* Modest Banknotes + Warm Tied Martabak & Gorengan Package Sliding Across Counter */}
          <g>
            {/* Modest Rp 20.000 Note */}
            <g transform="translate(22, -32) rotate(-6)">
              <rect x="0" y="0" width="76" height="36" rx="4" fill="#86efac" stroke="#15803d" strokeWidth="2.5" />
              <text x="38" y="23" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#14532d">
                Rp 20.000
              </text>
            </g>

            {/* Warm Parcel Sliding Over to Buyer */}
            <g transform={`translate(${125 + boxSlideX}, -68)`}>
              <rect x="0" y="16" width="138" height="52" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
              <line x1="69" y1="16" x2="69" y2="68" stroke="#dc2626" strokeWidth="4" />
              <text x="69" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#78350f">
                HANGAT ♥
              </text>
            </g>
          </g>
        </DedaunForegroundDesk>

        {/* Warm Thought Bubble Showing Smiling Wife & Child at Home */}
        <g transform="translate(260, 880)">
          <ellipse cx="0" cy="0" rx="142" ry="68" fill="rgba(254, 250, 224, 0.94)" stroke="#f59e0b" strokeWidth="3.5" />
          <text x="0" y="-12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#92400e">
            Teringat Tawa di Rumah:
          </text>
          <text x="0" y="14" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#15803d">
            “Pasti istri &amp; adik senang malam ini ♥”
          </text>
        </g>

        <DedaunTopInfoCard
          title="MENYISIHKAN REZEKI SEDERHANA"
          line1="Meski dompet tinggal lembaran tipis, tangannya tak pernah ragu"
          line2="Lelah seharian seketika luruh membayangkan senyum orang rumah"
          line3="Ketulusan yang tak terukur oleh nominal rupiah"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: LANGKAH RINGAN PULANG MALAM & MENGETUK PINTU RUMAH
// ----------------------------------------------------------------------------
const Scene4ArrivingHomeDoor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const walkHomeX = interpolate(frame, [0, 180], [115, 365], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const knockRing = frame >= 180 ? ((frame - 180) % 40) / 40 : 0;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="homeNightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#4338ca" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1450" fill="url(#homeNightSky)" />
        {/* Crescent Moon & Evening Stars */}
        <g transform="translate(885, 515)">
          <circle cx="0" cy="0" r="38" fill="#fef08a" />
          <circle cx="14" cy="-8" r="34" fill="#252267" />
        </g>

        {/* Modest Warm-Lit Family House Terrace & Wooden Front Door */}
        <g transform="translate(365, 865)">
          <rect x="0" y="125" width="665" height="475" fill="#fef3c7" stroke="#78350f" strokeWidth="4.5" />
          <polygon points="-35,130 700,130 635,12 30,12" fill="#9a3412" stroke="#451a03" strokeWidth="4.5" />

          {/* Glowing Warm Porch Lantern */}
          <circle cx="290" cy="180" r="95" fill="rgba(253, 224, 71, 0.25)" />
          <circle cx="290" cy="175" r="14" fill="#fef08a" stroke="#b45309" strokeWidth="3" />

          {/* Solid Teak Front Door with Glass Transom */}
          <rect x="200" y="245" width="175" height="355" fill="#78350f" stroke="#451a03" strokeWidth="5" />
          <rect x="225" y="268" width="125" height="65" rx="4" fill="#fde68a" stroke="#451a03" strokeWidth="3" />
          <circle cx="352" cy="435" r="8" fill="#facc15" />

          {/* Cozy Curtained Living Window Glowing Golden */}
          <rect x="435" y="265" width="165" height="145" rx="6" fill="#fef08a" stroke="#78350f" strokeWidth="5" />
          <line x1="517" y1="265" x2="517" y2="410" stroke="#78350f" strokeWidth="4" />

          {/* Porch Plants */}
          <rect x="52" y="518" width="56" height="58" rx="4" fill="#b45309" stroke="#451a03" strokeWidth="3" />
          <circle cx="80" cy="495" r="34" fill="#16a34a" />
        </g>

        {/* Cobblestone Home Patio Walkway & Lawn */}
        <rect x="0" y="1450" width="1080" height="470" fill="#475569" />
        <rect x="0" y="1450" width="1080" height="36" fill="#94a3b8" />

        {/* Parked Commuter Motorbike Outside Gate */}
        <CommuterMotorbike x={35} y={1352} wheelRot={0} withRider={false} headlightOn={false} />
      </svg>

      {/* Father Walking Up Porch Steps Carrying Warm Martabak Box */}
      <div style={{ position: "absolute", left: walkHomeX, top: 1025 }}>
        <DedaunCharacter
          role="pekerja_harian"
          scale={0.67}
          facing="right"
          action={frame < 180 ? "walk" : "proud"}
          hideProps
        />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Warm Steaming Martabak & Gorengan Bag Held Gently in Father's Hand */}
        <g transform={`translate(${walkHomeX + 165}, 1255)`}>
          <rect x="-42" y="0" width="84" height="42" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
          <line x1="0" y1="0" x2="0" y2="42" stroke="#dc2626" strokeWidth="3.5" />
          <text x="0" y="26" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#92400e">
            OLEH-OLEH
          </text>
        </g>

        {/* Door Knock Acoustic Ripple When He Knocks */}
        {frame >= 180 && (
          <g transform="translate(565, 1215)">
            <circle
              cx="0"
              cy="0"
              r={18 + knockRing * 48}
              fill="none"
              stroke="#fef08a"
              strokeWidth="3.5"
              opacity={1 - knockRing}
            />
            <rect x="-115" y="-90" width="230" height="48" rx="14" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
            <text x="0" y="-61" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#713f12">
              “Tok.. tok.. Assalamu'alaikum...”
            </text>
          </g>
        )}

        <DedaunTopInfoCard
          title="MENGETUK PINTU DENGAN KANTONG HANGAT"
          line1="Malam turun namun aroma gorengan hangat mengalahkan rasa letih"
          line2="Ketukan pelan di pintu langsung disambut langkah kecil dari dalam"
          line3="Momen kepulangan yang selalu dirindukan seisi rumah"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: PINTU TERBUKA & SENYUM KELUARGA DI MEJA MAKAN HANGAT
// ----------------------------------------------------------------------------
const Scene5WarmFamilyDiningWelcome: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const steamOffset = (frame * 1.2) % 36;

  return (
    <AbsoluteFill>
      {/* Cozy Warm-Lit Indonesian Family Dining Room Interior */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="dinWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffbeb" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1450" fill="url(#dinWall)" />
        <rect x="0" y="1450" width="1080" height="470" fill="#92400e" />

        {/* Hanging Warm Ceiling Pendant Light */}
        <line x1="540" y1="410" x2="540" y2="625" stroke="#451a03" strokeWidth="5" />
        <polygon points="465,675 615,675 585,625 495,625" fill="#d97706" stroke="#78350f" strokeWidth="4" />
        <circle cx="540" cy="740" r="175" fill="rgba(253, 224, 71, 0.22)" />

        {/* Framed Family Photo & Wall Clock on Cozy Cream Wall */}
        <g transform="translate(155, 650)">
          <rect x="0" y="0" width="165" height="125" rx="6" fill="#fefae0" stroke="#78350f" strokeWidth="8" />
          <circle cx="58" cy="58" r="18" fill="#f59e0b" opacity="0.7" />
          <circle cx="106" cy="58" r="18" fill="#16a34a" opacity="0.7" />
          <text x="82" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#78350f">
            KELUARGA KECIL ♥
          </text>
        </g>

        <g transform="translate(825, 705)">
          <circle cx="0" cy="0" r="52" fill="#ffffff" stroke="#78350f" strokeWidth="6" />
          <line x1="0" y1="0" x2="0" y2="-28" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
          <line x1="0" y1="0" x2="22" y2="10" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </svg>

      {/* Father, Child & Wife Behind Family Wooden Dining Table (top=1045 -> legs occluded behind tableY=1435!) */}
      <div style={{ position: "absolute", left: 165, top: 1045 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.72} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 405, top: 1075 }}>
        <DedaunCharacter role="murid" scale={0.62} facing="left" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 655, top: 1045 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.72} facing="left" action="proud" hideProps />
      </div>

      {/* Foreground Family Dining Table with Open Warm Martabak Box, Fritters & Tea */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={115}
          width={850}
          tableY={1435}
          bodyFill="#92400e"
          panelFill="#78350f"
          trimFill="#b45309"
        >
          {/* Open Martabak Box + Plate of Golden Gorengan + Teapot Relative to (115, 1435) */}
          <g>
            {/* Open Chocolate Cheese Martabak Box in Center */}
            <rect x="275" y="-32" width="175" height="32" rx="4" fill="#fef3c7" stroke="#92400e" strokeWidth="3" />
            <rect x="292" y="-44" width="142" height="16" rx="3" fill="#f59e0b" stroke="#78350f" strokeWidth="2.5" />
            <text x="362" y="-11" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#78350f">
              MARTABAK MANIS HANGAT
            </text>

            {/* Warm Ceramic Plate of Fritters on Left */}
            <ellipse cx="145" cy="-10" rx="58" ry="12" fill="#e2e8f0" stroke="#64748b" strokeWidth="2.5" />
            <circle cx="128" cy="-24" r="12" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />
            <circle cx="156" cy="-24" r="12" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />

            {/* Warm Teapot & Tea Mugs on Right */}
            <rect x="595" y="-58" width="54" height="58" rx="14" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
            <rect x="678" y="-36" width="32" height="36" rx="6" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2.5" />
            <rect x="726" y="-36" width="32" height="36" rx="6" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2.5" />

            {/* Gentle Aromatic Steam Rising Above Table Food */}
            <path
              d={`M 362 ${-54 - steamOffset} Q 348 ${-72 - steamOffset} 364 ${-88 - steamOffset}`}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </g>
        </DedaunForegroundDesk>

        <g transform="translate(530, 965)">
          <rect x="-220" y="-30" width="440" height="54" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="3" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#713f12">
            “Horeee! Ayah pulang bawa martabak kesukaan kita!”
          </text>
        </g>

        <DedaunTopInfoCard
          title="DISAMBUT SENYUM LEBAR DI MEJA MAKAN"
          line1="Wajah letih seketika mencair saat pintu disambut sorak anak tercinta"
          line2="Kotak jajanan sederhana dibuka penuh syukur di meja makan kayu"
          line3="Kehangatan sejati hadir lewat perhatian yang tak pernah absen"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: KEBAHAGIAAN DIBANGUN DARI HAL-HAL KECIL YANG HANGAT
// ----------------------------------------------------------------------------
const Scene6HappinessInSmallThings: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const busX = interpolate(frame, [20, 355], [-360, 1180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [20, 355], [0, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="warmHomeEvening" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#312e81" />
            <stop offset="55%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1450" fill="url(#warmHomeEvening)" />

        {/* Cozy Golden-Lit Home Veranda */}
        <g transform="translate(155, 900)">
          <rect x="0" y="105" width="770" height="360" fill="#fef3c7" stroke="#78350f" strokeWidth="4.5" />
          <polygon points="-35,110 805,110 740,12 30,12" fill="#9a3412" stroke="#451a03" strokeWidth="4.5" />
          <rect x="305" y="195" width="160" height="270" fill="#78350f" stroke="#451a03" strokeWidth="4" />
          <rect x="75" y="190" width="160" height="140" rx="6" fill="#fef08a" stroke="#78350f" strokeWidth="4" />
          <rect x="535" y="190" width="160" height="140" rx="6" fill="#fef08a" stroke="#78350f" strokeWidth="4" />

          {/* Hanging Warm Hearth Banner */}
          <rect x="200" y="128" width="370" height="46" rx="8" fill="#43604f" stroke="#facc15" strokeWidth="3" />
          <text x="385" y="158" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef08a">
            RUMAH HANGAT PENUH CINTA ♥
          </text>
        </g>

        {/* Floating Golden Bokeh Hearts / Warm Sparks */}
        {[195, 365, 540, 715, 880].map((bx, idx) => {
          const driftY = 820 - ((frame * 1.1 + idx * 75) % 210);
          return <circle key={`bk-${idx}`} cx={bx} cy={driftY} r={10 + (idx % 3) * 4} fill="#fef08a" opacity="0.45" />;
        })}

        {/* Clean Front Sidewalk, Curb & Calm Evening Neighborhood Road */}
        <rect x="0" y="1365" width="1080" height="105" fill="#d6d3d1" stroke="#78716c" strokeWidth="3" />
        <rect x="0" y="1470" width="1080" height="22" fill="#f8fafc" />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={`hcurb-${i}`} x={i * 96} y="1470" width="48" height="22" fill="#1e293b" />
        ))}
        <rect x="0" y="1492" width="1080" height="428" fill="#334155" />
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={`hrd-${i}`} x={i * 145 + 15} y="1698" width="76" height="14" rx="4" fill="#f8fafc" opacity="0.72" />
        ))}
      </svg>

      {/* Happy Family Standing Together on Front Porch */}
      <div style={{ position: "absolute", left: 205, top: 1020 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.66} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 410, top: 1030 }}>
        <DedaunCharacter role="murid" scale={0.62} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 615, top: 1020 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.66} facing="left" action="proud" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForwardBus
          x={busX}
          y={1518}
          wheelRot={wheelRot}
          bodyFill="#0284c7"
          bannerText="PULANG MEMBAWA CINTA ✨"
        />

        <DedaunTopInfoCard
          title="BAHAGIA DIBANGUN DARI HAL KECIL"
          line1="Oleh-oleh sederhana itu mungkin tak bernilai mahal di luar sana"
          line2="Namun tangan yang pulang membawa kasih tak pernah ternilai harganya"
          line3="Refleksi Negeri Dongeng • Kehangatan Keluarga"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const OlehOlehPulangKerjaExplainer: React.FC = () => {
  const words = subtitleData.words as WordCue[];

  return (
    <DedaunSceneShell
      narrationFile="audio/oleh_oleh_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="NEGERI DONGENG"
      badgeTitle="OLEH-OLEH PULANG KERJA"
      bgmVolume={0.14}
      sfxLayer={
        <>
          <VehicleSfxCue from={35} durationInFrames={105} kind="car_pass" volume={0.2} />
          <VehicleSfxCue from={SCENE_2_START + 12} durationInFrames={95} kind="motorcycle" volume={0.28} />
          <VehicleSfxCue from={SCENE_2_START + 92} durationInFrames={45} kind="horn" volume={0.18} />
          <SceneSfxCue from={SCENE_3_START + 145} durationInFrames={50} sfx="stamp" volume={0.2} />
          <SceneSfxCue from={SCENE_4_START + 188} durationInFrames={45} sfx="stamp" volume={0.24} />
          <SceneSfxCue from={SCENE_5_START + 60} durationInFrames={50} sfx="stamp" volume={0.18} />
          <VehicleSfxCue from={SCENE_6_START + 55} durationInFrames={110} kind="car_pass" volume={0.18} />
          <SceneSfxCue from={SCENE_6_START + 230} durationInFrames={50} sfx="stamp" volume={0.16} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1TiredDuskCommute />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2RoadsideStallStop />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3PayingWithSmallNotes />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4ArrivingHomeDoor />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5WarmFamilyDiningWelcome />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6HappinessInSmallThings />
      </Sequence>
    </DedaunSceneShell>
  );
};
