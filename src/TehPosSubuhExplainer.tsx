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
import subtitleData from "../content/teh-pos-subuh/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 354; // 0..354
const SCENE_2_START = 354;
const SCENE_2_DUR = 345; // 354..699
const SCENE_3_START = 699;
const SCENE_3_DUR = 337; // 699..1036
const SCENE_4_START = 1036;
const SCENE_4_DUR = 327; // 1036..1363
const SCENE_5_START = 1363;
const SCENE_5_DUR = 362; // 1363..1725
const SCENE_6_START = 1725;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1725..2060

// ----------------------------------------------------------------------------
// SHARED INDONESIAN HOUSING COMPLEX SECURITY POST & DAWN MIST BACKDROP
// ----------------------------------------------------------------------------
const ComplexSecurityPostBackdrop: React.FC<{
  dawnProgress?: number; // 0 = dark pre-dawn -> 1 = warm sunrise glow
  clockText?: string;
  showBambooBench?: boolean;
}> = ({ dawnProgress = 0.2, clockText = "04:40", showBambooBench = true }) => {
  const frame = useCurrentFrame();
  const mistDrift = Math.sin(frame * 0.04) * 28;

  return (
    <g>
      <defs>
        <linearGradient id="psSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dawnProgress > 0.65 ? "#1e3a8a" : "#090d16"} />
          <stop offset="55%" stopColor={dawnProgress > 0.65 ? "#4338ca" : "#1e1b4b"} />
          <stop offset="100%" stopColor={dawnProgress > 0.65 ? "#fb923c" : "#334155"} />
        </linearGradient>
        <radialGradient id="psWarmLamp" cx="0.5" cy="0.25" r="0.7">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Pre-Dawn / Dawn Sky */}
      <rect x="0" y="0" width="1080" height="1430" fill="url(#psSky)" />

      {/* Fading Stars & Soft Crescent Moon During Pre-Dawn */}
      {dawnProgress < 0.7 && (
        <g opacity={1 - dawnProgress * 0.8}>
          <circle cx="885" cy="520" r="30" fill="#fef08a" />
          <circle cx="900" cy="512" r="26" fill="#090d16" />
          {[
            [140, 485],
            [310, 540],
            [520, 470],
            [725, 555],
            [975, 610],
          ].map(([sx, sy], idx) => (
            <circle key={`str-${idx}`} cx={sx} cy={sy} r="3.2" fill="#e2e8f0" />
          ))}
        </g>
      )}

      {/* Distant Complex Houses with Warm Lit Porch Lamps */}
      <g>
        <rect x="40" y="1095" width="235" height="330" fill="#334155" stroke="#1e293b" strokeWidth="3" />
        <polygon points="22,1095 292,1095 250,1015 64,1015" fill="#9a3412" />
        <rect x="85" y="1145" width="62" height="72" rx="4" fill="#fde047" opacity="0.65" />
        <rect x="175" y="1145" width="62" height="72" rx="4" fill="#1e293b" />

        {/* Tropical Mango Tree Silhouette */}
        <rect x="335" y="1125" width="26" height="300" fill="#292524" />
        <circle cx="348" cy="1075" r="88" fill="#14532d" />
        <circle cx="295" cy="1115" r="65" fill="#166534" />
        <circle cx="400" cy="1110" r="68" fill="#15803d" />
      </g>

      {/* Main Guardhouse: POS KEAMANAN KOMPLEKS RT 04 */}
      <g transform="translate(565, 925)">
        {/* Guardhouse Wall & Window Counter */}
        <rect x="0" y="115" width="445" height="385" fill="#f8fafc" stroke="#334155" strokeWidth="4" />
        <rect x="42" y="175" width="210" height="145" rx="6" fill="#fef3c7" stroke="#78350f" strokeWidth="4" />
        {/* Wooden Slanted Canopy Awning & Red-Tile Roof */}
        <polygon points="-28,120 475,120 430,28 18,28" fill="#b91c1c" stroke="#450a0a" strokeWidth="4" />
        <rect x="28" y="48" width="388" height="52" rx="8" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
        <text x="222" y="81" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#facc15">
          POS KEAMANAN KOMPLEKS RT 04
        </text>

        {/* Duty Clock & Hanging Bamboo Kentongan */}
        <circle cx="330" cy="215" r="38" fill="#ffffff" stroke="#0f172a" strokeWidth="4" />
        <text x="330" y="222" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#0f172a">
          {clockText}
        </text>

        {/* Hanging Traditional Bamboo Kentongan */}
        <line x1="402" y1="120" x2="402" y2="165" stroke="#1e293b" strokeWidth="3" />
        <rect x="390" y="165" width="24" height="82" rx="6" fill="#d97706" stroke="#78350f" strokeWidth="3" />
        <rect x="399" y="182" width="6" height="44" rx="2" fill="#451a03" />

        {/* Warm Glowing Porch Bulb Halo */}
        <circle cx="145" cy="145" r="12" fill="#fef08a" />
        <circle cx="145" cy="215" r="165" fill="url(#psWarmLamp)" />

        {/* Striped Red-White Boom Barrier Pole Extending Left */}
        <rect x="-145" y="345" width="148" height="14" rx="4" fill="#ef4444" stroke="#450a0a" strokeWidth="2.5" />
        {[-125, -80, -35].map((bx, i) => (
          <rect key={`boom-${i}`} x={bx} y="345" width="22" height="14" fill="#f8fafc" />
        ))}
      </g>

      {/* Authentic Woven Bamboo Bench (Kursi Bambu) on Porch Apron */}
      {showBambooBench && (
        <g transform="translate(520, 1320)">
          {/* Bamboo Legs & Cross Rails */}
          <rect x="18" y="35" width="16" height="72" rx="4" fill="#ca8a04" stroke="#713f12" strokeWidth="2.5" />
          <rect x="315" y="35" width="16" height="72" rx="4" fill="#ca8a04" stroke="#713f12" strokeWidth="2.5" />
          {/* Segmented Green-Gold Bamboo Seat Slats */}
          <rect x="0" y="22" width="350" height="20" rx="8" fill="#eab308" stroke="#713f12" strokeWidth="3" />
          {[65, 140, 215, 290].map((nx, i) => (
            <line key={`bnode-${i}`} x1={nx} y1="22" x2={nx} y2="42" stroke="#78350f" strokeWidth="3.5" />
          ))}
          <rect x="12" y="-12" width="326" height="16" rx="6" fill="#ca8a04" stroke="#713f12" strokeWidth="2.5" />
        </g>
      )}

      {/* Sidewalk & Black-White Striped Complex Curb */}
      <rect x="0" y="1425" width="1080" height="45" fill="#94a3b8" />
      <rect x="0" y="1470" width="1080" height="22" fill="#e2e8f0" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={`curb-${i}`} x={i * 96} y="1470" width="48" height="22" fill="#1e293b" />
      ))}

      {/* Clean Residential Asphalt Road */}
      <rect x="0" y="1492" width="1080" height="428" fill="#334155" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={`ln-${i}`} x={i * 145 + 15} y="1690" width="76" height="14" rx="4" fill="#e2e8f0" opacity="0.72" />
      ))}

      {/* Cool Pre-Dawn Morning Mist Floating Low */}
      <g opacity={0.32 * (1 - dawnProgress * 0.5)} transform={`translate(${mistDrift}, 0)`}>
        <ellipse cx="260" cy="1495" rx="220" ry="26" fill="#e2e8f0" />
        <ellipse cx="780" cy="1535" rx="260" ry="28" fill="#cbd5e1" />
      </g>
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: SUASANA HENING SUBUH & PETUGAS USAI BERKELILING BLOK
// ----------------------------------------------------------------------------
const Scene1QuietDawnPatrol: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed card pop-in until frame 58 so CoverBadge landing zone stays clear
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const guardX = interpolate(frame, [0, 340], [115, 435], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <ComplexSecurityPostBackdrop dawnProgress={0.12} clockText="04:38" />
      </svg>

      {/* Guard Returning From Late-Night Block Patrol */}
      <div style={{ position: "absolute", left: guardX, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="right" action="walk" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Patrol Flashlight Beam Sweeping Forward */}
        <polygon
          points={`${guardX + 185},1325 ${guardX + 435},1265 ${guardX + 435},1415`}
          fill="#fef08a"
          opacity="0.22"
        />

        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <DedaunTopInfoCard
            title="HENING SUBUH DI POS KEAMANAN"
            line1="Udara dingin dan embun pagi masih menyelimuti kompleks"
            line2="Lampu pos jaga tetap menyala menemani petugas semalaman"
            line3="Kehangatan Lokal • Pos Keamanan Kompleks"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: PETUGAS KEMBALI KE POS & BAPAK BERANGKAT PAGI SINGGAH MENYAPA
// ----------------------------------------------------------------------------
const Scene2MorningGreeting: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const bapakX = interpolate(frame, [20, 210], [85, 345], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const arrived = frame >= 210;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <ComplexSecurityPostBackdrop dawnProgress={0.25} clockText="04:45" />
      </svg>

      {/* Neighbor Walking Up Friendly With Morning Snacks */}
      <div style={{ position: "absolute", left: bapakX, top: 1075 }}>
        <DedaunCharacter
          role="bapak_motor"
          scale={0.68}
          facing="right"
          action={arrived ? "proud" : "walk"}
          hideProps
        />
      </div>

      {/* Security Guard Greeting Warmly Beside Bamboo Bench */}
      <div style={{ position: "absolute", left: 615, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {arrived && (
          <g>
            <g transform="translate(360, 995)">
              <rect x="-150" y="-30" width="300" height="50" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
              <text x="0" y="1" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#713f12">
                “Subuh, Pak! Baru selesai ronda?”
              </text>
            </g>
            <g transform="translate(740, 995)">
              <rect x="-145" y="-30" width="290" height="50" rx="16" fill="#ecfdf5" stroke="#16a34a" strokeWidth="3" />
              <text x="0" y="1" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#14532d">
                “Alhamdulillah aman, mari duduk!”
              </text>
            </g>
          </g>
        )}

        <DedaunTopInfoCard
          title="SAPAAN RAMAH DI DINGINNYA SUBUH"
          line1="Usai berkeliling blok, petugas kembali beristirahat di pos"
          line2="Bapak yang hendak ke masjid & kerja singgah menyapa"
          line3="Membawa kehangatan di awal pagi"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: KURSI BAMBU, GELAS TEH MANIS PANAS & GORENGAN PAGI
// ----------------------------------------------------------------------------
const Scene3HotTeaAndGorengan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const steamY = (frame * 1.15) % 44;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <ComplexSecurityPostBackdrop dawnProgress={0.38} clockText="04:52" showBambooBench={false} />
      </svg>

      {/* Guard & Neighbor Seated Behind Guardhouse Bamboo-Trimmed Table (Natural Occlusion: top=1045, scale=0.72) */}
      <div style={{ position: "absolute", left: 225, top: 1045 }}>
        <DedaunCharacter role="bapak_motor" scale={0.72} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 575, top: 1045 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.72} facing="left" action="laugh" hideProps />
      </div>

      {/* Bamboo Porch Counter Table + Steaming Glass Mugs of Hot Tea + Plate of Gorengan */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={195}
          width={690}
          tableY={1435}
          bodyFill="#a16207"
          panelFill="#713f12"
          trimFill="#eab308"
        >
          {/* Two Clear Glass Mugs of Steaming Sweet Amber Tea + Enamel Plate of Gorengan + HT Radio */}
          <g>
            {[170, 485].map((tx, idx) => (
              <g key={`tea-${idx}`} transform={`translate(${tx}, 0)`}>
                <rect x="-18" y="-44" width="36" height="44" rx="4" fill="#e0f2fe" opacity="0.88" stroke="#475569" strokeWidth="2.5" />
                <rect x="-14" y="-32" width="28" height="29" rx="2" fill="#b45309" />
                <path d="M 18 -34 Q 30 -34 30 -22 Q 30 -10 18 -10" fill="none" stroke="#475569" strokeWidth="3.5" />
                {/* Animated Hot Tea Steam Wisps */}
                {[-7, 6].map((sx, j) => (
                  <path
                    key={`st-${j}`}
                    d={`M ${sx} ${-48 - steamY} Q ${sx + 7} ${-64 - steamY} ${sx - 2} ${-82 - steamY}`}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="3"
                    opacity={1 - steamY / 44}
                  />
                ))}
              </g>
            ))}

            {/* Central Enamel Plate of Warm Morning Gorengan (Bakwan & Tempe) */}
            <ellipse cx="330" cy="-8" rx="64" ry="12" fill="#f8fafc" stroke="#1d4ed8" strokeWidth="3" />
            <ellipse cx="308" cy="-18" rx="22" ry="12" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
            <ellipse cx="350" cy="-18" rx="22" ry="12" fill="#d97706" stroke="#78350f" strokeWidth="2" />
            <ellipse cx="330" cy="-28" rx="22" ry="11" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />

            {/* Handheld Walkie-Talkie HT Radio & Patrol Flashlight */}
            <rect x="65" y="-52" width="22" height="52" rx="4" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
            <line x1="72" y1="-52" x2="72" y2="-78" stroke="#0f172a" strokeWidth="4" />
            <rect x="575" y="-14" width="66" height="14" rx="4" fill="#dc2626" stroke="#0f172a" strokeWidth="2" />
          </g>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="TEH MANIS PANAS & GORENGAN PAGI"
          line1="Di atas kursi bambu sederhana, uap teh panas mengepul"
          line2="Gorengan hangat ikut dinikmati bersama tanpa canggung"
          line3="Penawar hawa dingin sebelum subuh berakhir"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: OBROLAN HANGAT PENGHILANG LELAH PIKET MALAM
// ----------------------------------------------------------------------------
const Scene4WarmDawnChat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <ComplexSecurityPostBackdrop dawnProgress={0.55} clockText="05:02" showBambooBench={true} />
      </svg>

      {/* Guard & Neighbor Chatting Happily Beside Bamboo Bench */}
      <div style={{ position: "absolute", left: 265, top: 1075 }}>
        <DedaunCharacter role="bapak_motor" scale={0.68} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 585, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform="translate(335, 995)">
          <rect x="-165" y="-32" width="330" height="54" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#713f12">
            “Anak-anak sehat, Pak? Lancar sekolah?”
          </text>
        </g>
        <g transform="translate(745, 995)">
          <rect x="-165" y="-32" width="330" height="54" rx="16" fill="#ecfdf5" stroke="#16a34a" strokeWidth="3" />
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#14532d">
            “Sehat semua Pak, hilang ngantuknya!”
          </text>
        </g>

        <DedaunTopInfoCard
          title="OBROLAN AKRAB PENGHILANG LELAH"
          line1="Cerita kondisi kompleks hingga kabar keluarga di rumah"
          line2="Lelah piket semalaman sirna oleh tulusnya sapaan tetangga"
          line3="Rasa kekeluargaan tumbuh alami di pos jaga"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: FAJAR MEREKAH & PAMITAN MEMULAI AKTIVITAS PAGI
// ----------------------------------------------------------------------------
const Scene5SunriseFarewell: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const busX = interpolate(frame, [45, 340], [-360, 1180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [45, 340], [0, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <ComplexSecurityPostBackdrop dawnProgress={0.82} clockText="05:18" showBambooBench={true} />
      </svg>

      {/* Neighbor & Security Guard Exchanging Morning Blessings Before Separating */}
      <div style={{ position: "absolute", left: 260, top: 1075 }}>
        <DedaunCharacter role="bapak_motor" scale={0.68} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 615, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="left" action="proud" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForwardBus
          x={busX}
          y={1525}
          wheelRot={wheelRot}
          bodyFill="#0284c7"
          bannerText="AKTIVITAS PAGI"
        />

        <g transform="translate(465, 995)">
          <rect x="-195" y="-32" width="390" height="54" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#713f12">
            “Mari Pak, saya ke masjid &amp; kerja dulu ya!”
          </text>
        </g>

        <DedaunTopInfoCard
          title="FAJAR MEREKAH & PAMITAN HANGAT"
          line1="Semburat cahaya pagi mulai mewarnai ufuk timur"
          line2="Keduanya saling mendoakan kelancaran aktivitas sepanjang hari"
          line3="Bersiap melangkah menuju masjid & tempat kerja"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: KEBERSAMAAN SEDERHANA PENGHANGAT AWAL HARI
// ----------------------------------------------------------------------------
const Scene6WarmClosingSunrise: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const walkAwayX = interpolate(frame, [20, 315], [320, 885], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <ComplexSecurityPostBackdrop dawnProgress={0.95} clockText="05:25" showBambooBench={true} />
      </svg>

      {/* Guard Waving Warmly From Security Post Porch */}
      <div style={{ position: "absolute", left: 165, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="right" action="proud" hideProps />
      </div>

      {/* Neighbor Walking Off Cheerfully Into Golden Sunrise */}
      <div style={{ position: "absolute", left: walkAwayX, top: 1075 }}>
        <DedaunCharacter role="bapak_motor" scale={0.68} facing="right" action="walk" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunTopInfoCard
          title="KURSI BAMBU & SEGELAS TEH SUBUH"
          line1="Tak butuh perjamuan mewah untuk merawat kedekatan warga"
          line2="Cukup kursi bambu dan segelas teh hangat saat subuh"
          line3="Kehangatan Negeri Dongeng • Kebersamaan Tetangga"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const TehPosSubuhExplainer: React.FC = () => {
  const words = subtitleData.words as WordCue[];

  return (
    <DedaunSceneShell
      narrationFile="audio/pos_subuh_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="NEGERI DONGENG"
      badgeTitle="TEH HANGAT POS SUBUH"
      bgmVolume={0.14}
      sfxLayer={
        <>
          <SceneSfxCue from={35} durationInFrames={160} sfx="rain" volume={0.08} />
          <SceneSfxCue from={730} durationInFrames={50} sfx="stamp" volume={0.2} />
          <VehicleSfxCue from={1435} durationInFrames={120} kind="car_pass" volume={0.22} />
          <VehicleSfxCue from={1765} durationInFrames={40} kind="horn" volume={0.22} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1QuietDawnPatrol />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2MorningGreeting />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3HotTeaAndGorengan />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4WarmDawnChat />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5SunriseFarewell />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6WarmClosingSunrise />
      </Sequence>
    </DedaunSceneShell>
  );
};
