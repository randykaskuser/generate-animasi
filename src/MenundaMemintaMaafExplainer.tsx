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
import subtitleData from "../content/menunda-meminta-maaf/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 345; // 0..345
const SCENE_2_START = 345;
const SCENE_2_DUR = 334; // 345..679
const SCENE_3_START = 679;
const SCENE_3_DUR = 353; // 679..1032
const SCENE_4_START = 1032;
const SCENE_4_DUR = 362; // 1032..1394
const SCENE_5_START = 1394;
const SCENE_5_DUR = 367; // 1394..1761
const SCENE_6_START = 1761;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1761..2118

// ----------------------------------------------------------------------------
// SHARED PARK AVENUE, BENCH & NEIGHBORHOOD ROAD BACKDROP
// ----------------------------------------------------------------------------
const FriendshipParkBackdrop: React.FC<{
  rainyMode?: boolean;
  goldenSunrise?: boolean;
  showParkBench?: boolean;
}> = ({ rainyMode = false, goldenSunrise = false, showParkBench = false }) => {
  const frame = useCurrentFrame();

  return (
    <g>
      <defs>
        <linearGradient id="mmParkSky" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor={rainyMode ? "#475569" : goldenSunrise ? "#0284c7" : "#38bdf8"}
          />
          <stop
            offset="100%"
            stopColor={rainyMode ? "#cbd5e1" : goldenSunrise ? "#fde68a" : "#fef3c7"}
          />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect x="0" y="0" width="1080" height="1450" fill="url(#mmParkSky)" />

      {/* Warm Sun in Sunny / Golden Modes */}
      {!rainyMode && (
        <g>
          <circle cx="885" cy="540" r="76" fill="rgba(254, 240, 138, 0.45)" />
          <circle cx="885" cy="540" r="44" fill="#fef08a" />
        </g>
      )}

      {/* Distant Neighborhood Houses & Park Canopy Trees */}
      <g>
        <rect x="35" y="965" width="235" height="390" fill="#fef3c7" stroke="#78350f" strokeWidth="4" />
        <polygon points="18,965 288,965 262,900 44,900" fill="#9a3412" stroke="#451a03" strokeWidth="4" />
        <rect x="820" y="975" width="225" height="380" fill="#f1f5f9" stroke="#475569" strokeWidth="4" />
        <polygon points="802,975 1062,975 1036,912 828,912" fill="#43604f" stroke="#1e293b" strokeWidth="4" />

        {/* Central Shade Banyan Trees */}
        <rect x="526" y="1095" width="28" height="260" fill="#78350f" />
        <circle cx="540" cy="1025" r="105" fill={rainyMode ? "#4d7c0f" : "#16a34a"} opacity="0.88" />
        <circle cx="468" cy="1065" r="72" fill={rainyMode ? "#3f6212" : "#15803d"} opacity="0.88" />
        <circle cx="612" cy="1065" r="72" fill={rainyMode ? "#3f6212" : "#22c55e"} opacity="0.88" />
      </g>

      {/* Wooden Park Bench in Center for Scene 1 */}
      {showParkBench && (
        <g transform="translate(345, 1275)">
          <rect x="0" y="0" width="390" height="44" rx="6" fill="#92400e" stroke="#451a03" strokeWidth="3.5" />
          <rect x="-15" y="44" width="420" height="26" rx="5" fill="#b45309" stroke="#451a03" strokeWidth="3.5" />
          <rect x="28" y="70" width="22" height="65" fill="#451a03" />
          <rect x="340" y="70" width="22" height="65" fill="#451a03" />
          {/* Two Unfinished Coffee Mugs + Small Dashed Gap Line Between Friends */}
          <rect x="75" y="16" width="28" height="28" rx="4" fill="#e2e8f0" stroke="#334155" strokeWidth="2.5" />
          <rect x="288" y="16" width="28" height="28" rx="4" fill="#e2e8f0" stroke="#334155" strokeWidth="2.5" />
          <line x1="150" y1="30" x2="240" y2="30" stroke="#dc2626" strokeWidth="3" strokeDasharray="7 7" />
        </g>
      )}

      {/* Optional Drizzle & Falling Autumn Leaves in Rainy Mode */}
      {rainyMode && (
        <g>
          {Array.from({ length: 22 }, (_, i) => {
            const rx = (i * 55 + ((frame * 4) % 55)) % 1080;
            const ry = ((i * 93 + frame * 20) % 1350) + 120;
            return (
              <line
                key={`rn-${i}`}
                x1={rx}
                y1={ry}
                x2={rx - 10}
                y2={ry + 32}
                stroke="#e2e8f0"
                strokeWidth="2.2"
                opacity="0.52"
              />
            );
          })}
          {[210, 465, 740, 910].map((lx, idx) => {
            const ly = ((frame * 2.5 + idx * 185) % 920) + 460;
            const sway = Math.sin(frame * 0.09 + idx) * 26;
            return (
              <ellipse
                key={`lf-${idx}`}
                cx={lx + sway}
                cy={ly}
                rx="12"
                ry="6"
                transform={`rotate(${(frame * 3 + idx * 45) % 360} ${lx + sway} ${ly})`}
                fill="#d97706"
                opacity="0.85"
              />
            );
          })}
        </g>
      )}

      {/* Sidewalk & Black-White Striped Curb Y = 1355..1492 */}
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
// SCENE 1: DUA SAHABAT LAMA MEMBISU SALING MEMUNGGUNGI KARENA SALAH PAHAM
// ----------------------------------------------------------------------------
const Scene1SmallMisunderstanding: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed card pop-in until frame 58 so CoverBadge landing zone stays unobstructed
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const busX = interpolate(frame, [10, 330], [-360, 1180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [10, 330], [0, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <FriendshipParkBackdrop showParkBench={true} />
      </svg>

      {/* Close Friends Turning Back-to-Back After Minor Misunderstanding */}
      <div style={{ position: "absolute", left: 165, top: 1020 }}>
        <DedaunCharacter role="perantau" scale={0.67} facing="left" action="idle" hideProps />
      </div>
      <div style={{ position: "absolute", left: 655, top: 1020 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.67} facing="right" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform="translate(540, 1005)">
          <rect x="-155" y="-28" width="310" height="48" rx="14" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="3" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#713f12">
            Hanya salah paham kecil 5 menit...
          </text>
        </g>

        <DedaunForwardBus
          x={busX}
          y={1518}
          wheelRot={wheelRot}
          bodyFill="#0284c7"
          bannerText="WAKTU TERUS BERJALAN..."
        />

        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <DedaunTopInfoCard
            title="TERPISAH KESALAHPAHAMAN KECIL"
            line1="Dua sahabat dekat memilih membisu dan saling memunggungi"
            line2="Padahal persoalan kecil itu bisa selesai bila saling berbicara"
            line3="Refleksi Kehidupan & Hubungan Sesama"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: SAMA-SAMA MENATAP LAYAR PONSEL MENUNGGU SIAPA MULAI DULUAN
// ----------------------------------------------------------------------------
const Scene2WaitingByPhoneScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const phonePulse = 0.55 + 0.45 * Math.sin(frame * 0.14);

  return (
    <AbsoluteFill>
      {/* Neighboring Quiet Night Rooms Separated by Brick Courtyard */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="nightLeftWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>
          <linearGradient id="nightRightWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#312e81" />
            <stop offset="100%" stopColor="#4338ca" />
          </linearGradient>
        </defs>

        {/* Left House Room */}
        <rect x="0" y="0" width="515" height="1450" fill="url(#nightLeftWall)" />
        {/* Brick Alley Divider */}
        <rect x="515" y="0" width="50" height="1450" fill="#475569" stroke="#1e293b" strokeWidth="4" />
        {/* Right House Room */}
        <rect x="565" y="0" width="515" height="1450" fill="url(#nightRightWall)" />

        {/* Wooden Room Floors */}
        <rect x="0" y="1450" width="1080" height="470" fill="#451a03" />

        {/* Quiet Night Windows with Crescent Moon Sighting */}
        <rect x="115" y="615" width="215" height="225" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="8" />
        <circle cx="255" cy="680" r="22" fill="#fef08a" />
        <circle cx="264" cy="675" r="20" fill="#0f172a" />

        <rect x="755" y="615" width="215" height="225" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="8" />
        <circle cx="815" cy="685" r="5" fill="#fef08a" opacity="0.8" />
        <circle cx="910" cy="665" r="4" fill="#fef08a" opacity="0.8" />
      </svg>

      {/* Left Friend & Right Friend Both Behind Study/Desk Tables (natural occlusion at top=1045) */}
      <div style={{ position: "absolute", left: 120, top: 1045 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="idle" hideProps />
      </div>
      <div style={{ position: "absolute", left: 695, top: 1045 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.72} facing="left" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Left Bedroom Study Desk */}
        <DedaunForegroundDesk
          x={30}
          width={455}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#b45309"
        >
          <g>
            {/* Glowing Phone on Left Desk */}
            <circle cx="295" cy="-28" r={45 + phonePulse * 8} fill="rgba(56, 189, 248, 0.25)" />
            <rect x="260" y="-44" width="70" height="44" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
            <text x="295" y="-17" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#bae6fd">
              [Draft] Maaf...
            </text>
          </g>
        </DedaunForegroundDesk>

        {/* Right Living Room Study Desk */}
        <DedaunForegroundDesk
          x={595}
          width={455}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#b45309"
        >
          <g>
            <circle cx="155" cy="-28" r={45 + phonePulse * 8} fill="rgba(250, 204, 21, 0.22)" />
            <rect x="120" y="-44" width="70" height="44" rx="8" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
            <text x="155" y="-17" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#fef08a">
              0 Pesan Baru
            </text>
          </g>
        </DedaunForegroundDesk>

        {/* Quiet Thought Bubbles in Parallel */}
        <g transform="translate(260, 965)">
          <rect x="-180" y="-28" width="360" height="48" rx="14" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="2" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#713f12">
            “Nanti ah... tunggu dia duluan yang chat.”
          </text>
        </g>
        <g transform="translate(815, 965)">
          <rect x="-180" y="-28" width="360" height="48" rx="14" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="2" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#713f12">
            “Kenapa harus aku duluan yang nyapa?”
          </text>
        </g>

        <DedaunTopInfoCard
          title="MENUNGGU DI BALIK LAYAR PONSEL"
          line1="Malam demi malam dingin berlalu menatap layar telepon masing-masing"
          line2="Keduanya diam-diam berharap nama sahabatnya muncul duluan"
          line3="Saling menanti hingga keheningan semakin mengeras"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: DINDING GENGSI YANG MENGGANJAL KATA MAAF SEDERHANA
// ----------------------------------------------------------------------------
const Scene3WallOfPrideAndEgo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Masonry wall rises steadily brick-by-brick between them
  const wallHeight = interpolate(frame, [20, 210], [85, 365], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wallTopY = 1355 - wallHeight;

  const brickLabels = ["NANTI SAJA", "TUNGGU DIA", "BUKAN SALAHKU", "TAHAN GENGSI"];

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <FriendshipParkBackdrop showParkBench={false} />
      </svg>

      {/* Friends Still Standing Facing Wall From Opposite Sides */}
      <div style={{ position: "absolute", left: 135, top: 1020 }}>
        <DedaunCharacter role="perantau" scale={0.67} facing="right" action="idle" hideProps />
      </div>
      <div style={{ position: "absolute", left: 685, top: 1020 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.67} facing="left" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Growing Central Masonry Brick Wall of Pride (DINDING GENGSI) */}
        <g>
          <rect
            x="435"
            y={wallTopY}
            width="210"
            height={wallHeight}
            fill="#9a3412"
            stroke="#451a03"
            strokeWidth="4.5"
          />
          {brickLabels.map((lbl, idx) => {
            const brickY = 1275 - idx * 84;
            if (brickY < wallTopY + 12) return null;
            return (
              <g key={`brk-${idx}`} transform={`translate(448, ${brickY})`}>
                <rect x="0" y="0" width="184" height="68" rx="4" fill="#b45309" stroke="#451a03" strokeWidth="3" />
                <text x="92" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#fef3c7">
                  {lbl}
                </text>
              </g>
            );
          })}
        </g>

        <DedaunTopInfoCard
          title="DINDING GENGSI MENGALAHKAN RASA SAYANG"
          line1="Bukan karena kasih sayang hilang, melainkan dinding tinggi gengsi"
          line2="Masing-masing takut dianggap paling bersalah bila meminta maaf duluan"
          line3="Padahal gengsi tak pernah menenangkan hati yang rindu"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: KALENDER TAHUN BERGANTI & KESIBUKAN MEMPERLEBAR JARAK
// ----------------------------------------------------------------------------
const Scene4SeasonsPassingAndDistance: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const years = ["2021", "2022", "2023", "2024", "2025", "2026"];
  const yearIdx = Math.min(years.length - 1, Math.floor(frame / 56));

  const leftWalkX = interpolate(frame, [0, 355], [260, 85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightWalkX = interpolate(frame, [0, 355], [555, 735], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const busX = interpolate(frame, [30, 345], [-360, 1180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [30, 345], [0, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <FriendshipParkBackdrop rainyMode={true} showParkBench={false} />

        {/* Large Street-Corner Flipping Year Clock / Kiosk */}
        <g transform="translate(420, 745)">
          <rect x="112" y="210" width="16" height="400" fill="#334155" />
          <rect x="0" y="0" width="240" height="215" rx="10" fill="#1e293b" stroke="#facc15" strokeWidth="4" />
          <text x="120" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fde047">
            KALENDER WAKTU
          </text>
          <rect x="28" y="68" width="184" height="118" rx="8" fill="#ffffff" />
          <text x="120" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="54" fontWeight="900" fill="#dc2626">
            {years[yearIdx]}
          </text>
        </g>
      </svg>

      {/* Drifting Further Apart Every Year Under Drizzle */}
      <div style={{ position: "absolute", left: leftWalkX, top: 1020 }}>
        <DedaunCharacter role="perantau" scale={0.66} facing="left" action="walk" hideProps />
      </div>
      <div style={{ position: "absolute", left: rightWalkX, top: 1020 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.66} facing="right" action="walk" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForwardBus
          x={busX}
          y={1518}
          wheelRot={wheelRot}
          bodyFill="#64748b"
          bannerText="TAHUN DEMI TAHUN TERLEWAT..."
        />

        <DedaunTopInfoCard
          title="KALENDER BERGANTI & JARAK MELEBAR"
          line1="Sementara terus menunda, tahun demi tahun diam-diam berlalu"
          line2="Kesibukan baru mengubah celah sunyi menjadi jurang yang asing"
          line3="Semakin lama ditunggu, semakin canggung untuk memulai"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: TERLAMBAT DI DEPAN PINTU RUMAH YANG LAMA TERTUTUP SEPI
// ----------------------------------------------------------------------------
const Scene5StandingOutsideClosedDoorTooLate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="lateMistySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1450" fill="url(#lateMistySky)" />

        {/* Empty Old House Porch with Locked Door & Withered Flowers */}
        <g transform="translate(390, 865)">
          <rect x="0" y="115" width="615" height="390" fill="#cbd5e1" stroke="#475569" strokeWidth="4" />
          <polygon points="-30,120 645,120 585,15 25,15" fill="#78350f" stroke="#451a03" strokeWidth="4" />

          {/* Padlocked Silent Teak Front Door */}
          <rect x="195" y="210" width="175" height="295" fill="#451a03" stroke="#1e293b" strokeWidth="5" />
          {/* Notice Board Hanging on Door: Pindah Lama */}
          <g transform="translate(215, 295) rotate(-3)">
            <rect x="0" y="0" width="138" height="68" rx="6" fill="#fef3c7" stroke="#92400e" strokeWidth="3" />
            <text x="69" y="28" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#991b1b">
              LAMA KOSONG
            </text>
            <text x="69" y="50" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#475569">
              (Sudah Pindah Jauh)
            </text>
          </g>

          {/* Dark Unlit Window */}
          <rect x="420" y="235" width="135" height="135" rx="6" fill="#334155" stroke="#475569" strokeWidth="5" />
          <rect x="45" y="235" width="115" height="135" rx="6" fill="#334155" stroke="#475569" strokeWidth="5" />
        </g>

        {/* Quiet Cobblestone Porch & Sidewalk */}
        <rect x="0" y="1370" width="1080" height="100" fill="#94a3b8" stroke="#64748b" strokeWidth="3" />
        <rect x="0" y="1470" width="1080" height="450" fill="#334155" />

        {/* Gentle Drizzle Streaks */}
        {Array.from({ length: 20 }, (_, i) => {
          const rx = (i * 58 + ((frame * 4) % 58)) % 1080;
          const ry = ((i * 89 + frame * 18) % 1350) + 120;
          return (
            <line
              key={`late-rn-${i}`}
              x1={rx}
              y1={ry}
              x2={rx - 10}
              y2={ry + 30}
              stroke="#e2e8f0"
              strokeWidth="2"
              opacity="0.45"
            />
          );
        })}
      </svg>

      {/* Regretful Friend Standing Before Silent Locked House */}
      <div style={{ position: "absolute", left: 225, top: 1020 }}>
        <DedaunCharacter role="perantau" scale={0.67} facing="right" action="idle" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Small Peace-Offering Letter in Hand */}
        <g transform="translate(385, 1250)">
          <rect x="0" y="0" width="66" height="44" rx="4" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
          <text x="33" y="27" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#92400e">
            MAAF
          </text>
        </g>

        <g transform="translate(315, 955)">
          <rect x="-215" y="-32" width="430" height="58" rx="14" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#713f12">
            “Kenapa aku tidak mengetuk pintunya bertahun-tahun
          </text>
          <text x="0" y="15" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#713f12">
            yang lalu sebelum semuanya terlanjur jauh?”
          </text>
        </g>

        <DedaunTopInfoCard
          title="MAHALNYA KATA MAAF YANG DISIMPAN LAMA"
          line1="Saat rindu akhirnya mengalahkan ego, pintu rumah sudah lama sepi"
          line2="Kita baru tersadar betapa menyesakkan kehilangan kesempatan meminta maaf"
          line3="Penyesalan selalu datang tepat setelah waktu tak bisa diputar"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: RUNTUHKAN GENGSI SELAGI MASIH SEMPAT HARI INI
// ----------------------------------------------------------------------------
const Scene6BreakPrideBeforeTooLate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const leftApproachX = interpolate(frame, [0, 145], [225, 345], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightApproachX = interpolate(frame, [0, 145], [615, 485], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heartPop = spring({
    frame: Math.max(0, frame - 110),
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  const busX = interpolate(frame, [20, 345], [-360, 1180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [20, 345], [0, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <FriendshipParkBackdrop goldenSunrise={true} showParkBench={false} />

        {/* Crumbled Pride Bricks Gently Cleared Aside Behind Bridge */}
        <g transform="translate(465, 1345)" opacity="0.72">
          <rect x="0" y="0" width="44" height="20" rx="3" fill="#b45309" stroke="#451a03" strokeWidth="2" />
          <rect x="52" y="4" width="44" height="18" rx="3" fill="#9a3412" stroke="#451a03" strokeWidth="2" />
          <rect x="104" y="0" width="44" height="20" rx="3" fill="#b45309" stroke="#451a03" strokeWidth="2" />
        </g>
      </svg>

      {/* Two Friends Stepping Together Warmly Face-to-Face */}
      <div style={{ position: "absolute", left: leftApproachX, top: 1020 }}>
        <DedaunCharacter
          role="perantau"
          scale={0.67}
          facing="right"
          action={frame < 145 ? "walk" : "proud"}
          hideProps
        />
      </div>
      <div style={{ position: "absolute", left: rightApproachX, top: 1020 }}>
        <DedaunCharacter
          role="tuan_rumah"
          scale={0.67}
          facing="left"
          action={frame < 145 ? "walk" : "idle"}
          hideProps
        />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Golden Forgiveness Badge Glowing Above Joined Greeting */}
        <g transform={`translate(540, 1025) scale(${heartPop})`}>
          <circle cx="0" cy="-24" r="36" fill="#fef08a" opacity="0.45" />
          <rect x="-195" y="-58" width="390" height="58" rx="16" fill="#ecfdf5" stroke="#16a34a" strokeWidth="3.5" />
          <text x="0" y="-23" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#15803d">
            ♥ “Maafkan aku kemarin... jangan putus silaturahmi!”
          </text>
        </g>

        <DedaunForwardBus
          x={busX}
          y={1518}
          wheelRot={wheelRot}
          bodyFill="#16a34a"
          bannerText="RUNTUHKAN GENGSI HARI INI ♥"
        />

        <DedaunTopInfoCard
          title="MINTA MAAF SELAGI MASIH SEMPAT"
          line1="Hidup tak pernah menjamin esok menyisakan kesempatan yang sama"
          line2="Selagi suaranya masih dapat didengar hari ini, kalahkan gengsimu"
          line3="Refleksi Negeri Dongeng • Jaga Ikatan Sebelum Terlambat"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const MenundaMemintaMaafExplainer: React.FC = () => {
  const words = subtitleData.words as WordCue[];

  return (
    <DedaunSceneShell
      narrationFile="audio/menunda_maaf_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="NEGERI DONGENG"
      badgeTitle="MENUNDA MEMINTA MAAF"
      bgmVolume={0.14}
      sfxLayer={
        <>
          <VehicleSfxCue from={35} durationInFrames={105} kind="car_pass" volume={0.18} />
          <SceneSfxCue from={SCENE_2_START + 135} durationInFrames={45} sfx="stamp" volume={0.18} />
          <SceneSfxCue from={SCENE_3_START + 70} durationInFrames={80} sfx="construction" volume={0.22} />
          <SceneSfxCue from={SCENE_3_START + 215} durationInFrames={45} sfx="stamp" volume={0.18} />
          <SceneSfxCue from={SCENE_4_START + 15} durationInFrames={220} sfx="rain" volume={0.22} />
          <VehicleSfxCue from={SCENE_4_START + 120} durationInFrames={105} kind="car_pass" volume={0.16} />
          <SceneSfxCue from={SCENE_5_START + 15} durationInFrames={215} sfx="rain" volume={0.24} />
          <VehicleSfxCue from={SCENE_6_START + 55} durationInFrames={110} kind="car_pass" volume={0.18} />
          <SceneSfxCue from={SCENE_6_START + 225} durationInFrames={50} sfx="stamp" volume={0.16} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1SmallMisunderstanding />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2WaitingByPhoneScreen />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3WallOfPrideAndEgo />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4SeasonsPassingAndDistance />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5StandingOutsideClosedDoorTooLate />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6BreakPrideBeforeTooLate />
      </Sequence>
    </DedaunSceneShell>
  );
};
