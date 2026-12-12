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
import subtitleData from "../content/mesin-jahit-sarjana/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 312; // 0..312
const SCENE_2_START = 312;
const SCENE_2_DUR = 360; // 312..672
const SCENE_3_START = 672;
const SCENE_3_DUR = 339; // 672..1011
const SCENE_4_START = 1011;
const SCENE_4_DUR = 344; // 1011..1355
const SCENE_5_START = 1355;
const SCENE_5_DUR = 357; // 1355..1712
const SCENE_6_START = 1712;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1712..2003

// ----------------------------------------------------------------------------
// VINTAGE BLACK-AND-GOLD SEWING MACHINE (RELATIVE TO DEDAUN FOREGROUND DESK TOP)
// ----------------------------------------------------------------------------
const VintageSewingMachine: React.FC<{
  x: number;
  needleMotion?: boolean;
  wheelRot?: number;
}> = ({ x, needleMotion = true, wheelRot = 0 }) => {
  const frame = useCurrentFrame();
  const needleY = needleMotion ? Math.sin(frame * 0.55) * 6 : 0;

  return (
    <g transform={`translate(${x}, 0)`}>
      {/* Wooden Base & Black Cast-Iron Arm */}
      <rect x="-85" y="-16" width="175" height="16" rx="4" fill="#451a03" stroke="#0f172a" strokeWidth="2.5" />
      <path
        d="M 48 -16 L 48 -98 Q 48 -118 18 -118 L -55 -118 Q -72 -118 -72 -96 L -72 -76 L -44 -76 L -44 -92 L 22 -92 L 22 -16 Z"
        fill="#1e293b"
        stroke="#0f172a"
        strokeWidth="3"
      />
      {/* Gold Filigree Trim */}
      <line x1="-38" y1="-104" x2="22" y2="-104" stroke="#facc15" strokeWidth="3" />
      {/* Thread Spool on Top */}
      <rect x="-12" y="-142" width="18" height="24" rx="2" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
      {/* Rotating Handwheel */}
      <g transform={`translate(56, -86) rotate(${wheelRot})`}>
        <circle cx="0" cy="0" r="24" fill="none" stroke="#94a3b8" strokeWidth="5" />
        <line x1="-22" y1="0" x2="22" y2="0" stroke="#cbd5e1" strokeWidth="3" />
        <line x1="0" y1="-22" x2="0" y2="22" stroke="#cbd5e1" strokeWidth="3" />
      </g>
      {/* Moving Needle & Bright Sewn Fabric */}
      <line x1="-60" y1="-76" x2="-60" y2={-42 + needleY} stroke="#e2e8f0" strokeWidth="3" />
      <rect x="-92" y="-24" width="68" height="10" rx="3" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
    </g>
  );
};

// ----------------------------------------------------------------------------
// SHARED COZY INDONESIAN HOME SEWING CORNER BACKDROP (DAYLIGHT VS MIDNIGHT)
// ----------------------------------------------------------------------------
const SewingCornerBackdrop: React.FC<{
  nightMode?: boolean;
  clockText?: string;
  showStreetShuttle?: boolean;
}> = ({ nightMode = false, clockText = "06:30", showStreetShuttle = false }) => {
  const frame = useCurrentFrame();
  const busX = ((frame * 3.8 + 120) % 1200) - 240;
  const wheelRot = frame * 7;

  return (
    <g>
      <defs>
        <linearGradient id="mjWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={nightMode ? "#1e293b" : "#fffbeb"} />
          <stop offset="100%" stopColor={nightMode ? "#334155" : "#fef3c7"} />
        </linearGradient>
        <linearGradient id="mjWin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={nightMode ? "#090d16" : "#38bdf8"} />
          <stop offset="100%" stopColor={nightMode ? "#1e293b" : "#fef08a"} />
        </linearGradient>
      </defs>

      {/* Main Home Wall & Wood Wainscoting */}
      <rect x="0" y="0" width="1080" height="1450" fill="url(#mjWall)" />
      <rect
        x="0"
        y="1245"
        width="1080"
        height="205"
        fill={nightMode ? "#1e293b" : "#d97706"}
        opacity={nightMode ? 0.65 : 0.25}
      />
      <rect x="0" y="1450" width="1080" height="470" fill={nightMode ? "#292524" : "#b45309"} />

      {/* Tall Window Overlooking Neighborhood */}
      <g transform="translate(615, 625)">
        <defs>
          <clipPath id="mjWinClip">
            <rect x="0" y="0" width="365" height="365" rx="8" />
          </clipPath>
        </defs>
        <rect x="0" y="0" width="365" height="365" rx="8" fill="url(#mjWin)" stroke="#78350f" strokeWidth="10" />
        <g clipPath="url(#mjWinClip)">
          {nightMode ? (
            <g>
              <circle cx="275" cy="75" r="26" fill="#fef08a" />
              <circle cx="288" cy="68" r="22" fill="#090d16" />
              {[65, 135, 215, 295].map((rx, i) => (
                <line key={`mrw-${i}`} x1={rx} y1="115" x2={rx - 14} y2="185" stroke="#bae6fd" strokeWidth="2.2" opacity="0.45" />
              ))}
            </g>
          ) : (
            <g>
              <circle cx="285" cy="85" r="38" fill="#fef08a" />
              <circle cx="85" cy="310" r="65" fill="#16a34a" />
              {showStreetShuttle && (
                <g transform="scale(0.32) translate(0, -480)">
                  <DedaunForwardBus x={busX + 180} y={1485} wheelRot={wheelRot} bodyFill="#0284c7" bannerText="PAGI" />
                </g>
              )}
            </g>
          )}
        </g>
        <line x1="182" y1="0" x2="182" y2="365" stroke="#78350f" strokeWidth="8" />
        <line x1="0" y1="182" x2="365" y2="182" stroke="#78350f" strokeWidth="8" />
      </g>

      {/* Wall Rack With Colorful Thread Spools & Tailored Garments */}
      <g transform="translate(88, 665)">
        <rect x="0" y="0" width="290" height="20" rx="4" fill="#78350f" />
        {[
          { x: 24, col: "#dc2626" },
          { x: 64, col: "#2563eb" },
          { x: 104, col: "#eab308" },
          { x: 144, col: "#16a34a" },
          { x: 184, col: "#ec4899" },
          { x: 224, col: "#f97316" },
        ].map((sp, i) => (
          <rect key={`sp-${i}`} x={sp.x} y="-46" width="26" height="46" rx="3" fill={sp.col} stroke="#0f172a" strokeWidth="2" />
        ))}
        {/* Ironed School Uniform & Shirt Hanging Below */}
        <path d="M 35 165 L 85 115 L 135 165 L 118 275 L 52 275 Z" fill="#ffffff" stroke="#64748b" strokeWidth="3" />
        <path d="M 165 165 L 215 115 L 265 165 L 248 275 L 182 275 Z" fill="#38bdf8" stroke="#0369a1" strokeWidth="3" />
      </g>

      {/* Home Wall Clock */}
      <g transform="translate(465, 720)">
        <circle cx="0" cy="0" r="44" fill={nightMode ? "#0f172a" : "#ffffff"} stroke="#78350f" strokeWidth="6" />
        <text
          x="0"
          y="7"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans"
          fontSize="18"
          fontWeight="900"
          fill={nightMode ? "#facc15" : "#0f172a"}
        >
          {clockText}
        </text>
      </g>
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: SUARA MESIN JAHIT DI SUDUT RUMAH SEJAK PAGI
// ----------------------------------------------------------------------------
const Scene1MorningSewingCorner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delay pop-in until frame 58 so CoverBadge frames 0..57 remain clear sky/wall
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <SewingCornerBackdrop clockText="06:30" />
      </svg>

      {/* Hardworking Seamstress Mother Behind Sewing Table (Natural Occlusion: top=1045, scale=0.72) */}
      <div style={{ position: "absolute", left: 265, top: 1045 }}>
        <DedaunCharacter role="ibu_warung" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={205}
          width={645}
          tableY={1435}
          bodyFill="#92400e"
          panelFill="#78350f"
          trimFill="#fbbf24"
        >
          {/* Vintage Sewing Machine & Folded Fabric Relative to Table (205, 1435) */}
          <g>
            <VintageSewingMachine x={355} wheelRot={frame * 12} />
            <rect x="65" y="-32" width="88" height="32" rx="4" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
            <rect x="520" y="-14" width="64" height="14" rx="4" fill="#64748b" />
          </g>
        </DedaunForegroundDesk>

        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <DedaunTopInfoCard
            title="KETEKUNAN MESIN JAHIT SEJAK PAGI"
            line1="Dari sudut rumah sederhana suara mesin jahit sudah terdengar"
            line2="Seorang ibu merapikan tumpukan kain dan benang penuh semangat"
            line3="Kehangatan Lokal & Perjuangan Orang Tua"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: PESANAN JAHITAN TETANGGA DATANG SILIH BERGANTI
// ----------------------------------------------------------------------------
const Scene2NeighborOrders: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <SewingCornerBackdrop clockText="10:15" showStreetShuttle={true} />
      </svg>

      {/* Friendly Neighbor Dropping Off Uniform Alterations */}
      <div style={{ position: "absolute", left: 175, top: 1075 }}>
        <DedaunCharacter role="bapak_motor" scale={0.68} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 625, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform="translate(335, 995)">
          <rect x="-155" y="-32" width="310" height="54" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#713f12">
            “Minta tolong kecilkan seragam anak ya Bu!”
          </text>
        </g>
        <g transform="translate(755, 995)">
          <rect x="-145" y="-32" width="290" height="54" rx="16" fill="#ecfdf5" stroke="#16a34a" strokeWidth="3" />
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#14532d">
            “Siap Pak, besok pagi sudah rapi!”
          </text>
        </g>

        <DedaunTopInfoCard
          title="PESANAN TETANGGA DIKERJAKAN AMANAH"
          line1="Seragam sekolah hingga pakaian warga datang silih berganti"
          line2="Setiap jahitan diselesaikan rapi demi menjaga kepercayaan"
          line3="Upah kecil dikumpulkan dengan sabar tiap hari"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: MENJAHIT HINGGA LARUT MALAM DI BAWAH CAHAYA LAMPU MEJA HANGAT
// ----------------------------------------------------------------------------
const Scene3LateNightDeskLamp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <SewingCornerBackdrop nightMode={true} clockText="23:25" />
      </svg>

      {/* Mother Sewing Late at Night Under Warm Table Lamp */}
      <div style={{ position: "absolute", left: 265, top: 1045 }}>
        <DedaunCharacter role="ibu_warung" scale={0.72} facing="right" action="idle" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={205}
          width={645}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#d97706"
        >
          {/* Vintage Sewing Machine + Glowing Amber Desk Lamp Relative to Desk (205, 1435) */}
          <g>
            {/* Warm Golden Desk Lamp Beam Cone Over Work Area */}
            <polygon points="525,-128 245,0 620,0 565,-128" fill="#fef08a" opacity="0.24" />
            <rect x="520" y="-14" width="52" height="14" rx="4" fill="#475569" />
            <path d="M 546 -14 L 560 -115 L 518 -135" fill="none" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
            <polygon points="485,-126 552,-152 540,-105" fill="#facc15" />

            <VintageSewingMachine x={355} wheelRot={frame * 11} />
          </g>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="LARUT MALAM DI BAWAH LAMPU MEJA"
          line1="Saat rumah lain terlelap, lampu meja hangat tetap menyala"
          line2="Jemarinya mengarahkan jarum tanpa pernah mengeluh capek"
          line3="Demi masa depan terbaik bagi anak-anaknya"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: MENGUMPULKAN RECEHAN RUPIAH BIAYA SEKOLAH & KULIAH ANAK
// ----------------------------------------------------------------------------
const Scene4SavingTuitionCoins: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const jarFill = interpolate(frame, [20, 265], [0.22, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <SewingCornerBackdrop clockText="15:40" />
      </svg>

      {/* Mother Carefully Sorting Savings Beside Her Sewing Machine */}
      <div style={{ position: "absolute", left: 215, top: 1045 }}>
        <DedaunCharacter role="ibu_warung" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={185}
          width={710}
          tableY={1435}
          bodyFill="#92400e"
          panelFill="#78350f"
          trimFill="#fbbf24"
        >
          {/* Vintage Machine Left + Rising Rupiah Savings Jar & Tuition Envelopes Right */}
          <g>
            <VintageSewingMachine x={225} needleMotion={false} />

            {/* Transparent Glass Tuition Jar Filling Up With Rupiah Notes & Coins */}
            <rect x="445" y="-118" width="98" height="118" rx="10" fill="rgba(224, 242, 254, 0.45)" stroke="#0284c7" strokeWidth="3.5" />
            <rect
              x="449"
              y={-114 + (1 - jarFill) * 110}
              width="90"
              height={jarFill * 110}
              rx="6"
              fill="#facc15"
            />
            <text x="494" y="-42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#78350f">
              BIAYA KULIAH
            </text>

            {/* Stacked Tuition Notebooks */}
            <rect x="575" y="-36" width="88" height="18" rx="3" fill="#dc2626" stroke="#450a0a" strokeWidth="2" />
            <rect x="575" y="-18" width="88" height="18" rx="3" fill="#2563eb" stroke="#1e3a8a" strokeWidth="2" />
          </g>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="RECEHAN RUPIAH BIAYA SEKOLAH & KULIAH"
          line1="Upah jahit disisihkan rapi lembar demi lembar"
          line2="Dari uang buku sekolah hingga biaya semester kuliah"
          line3="Semua terbayar lewat tetesan keringat penuh cinta"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: ANAK TUMBUH MERAIH TOGA SARJANA DI SUDUT RUMAH
// ----------------------------------------------------------------------------
const Scene5GraduationTogaPride: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <SewingCornerBackdrop clockText="09:00" />
      </svg>

      {/* Elderly Proud Mother & Grown-Up Graduate Child Standing Together in Home Corner */}
      <div style={{ position: "absolute", left: 215, top: 1075 }}>
        <DedaunCharacter role="nenek" scale={0.68} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 615, top: 1075 }}>
        <DedaunCharacter role="sarjana" scale={0.68} facing="left" action="proud" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Golden Graduation Emblem & Diploma Badge Above Proud Family */}
        <g transform="translate(540, 1005)">
          <rect x="-195" y="-34" width="390" height="58" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3.5" />
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#713f12">
            🎓 LULUS SARJANA! TERIMA KASIH BU!
          </text>
        </g>

        <DedaunTopInfoCard
          title="BERBUAH MANIS HINGGA TOGA SARJANA"
          line1="Bertahun-tahun berpacu bersama putaran mesin jahit"
          line2="Anak-anak yang tekun belajar akhirnya lulus bergelar sarjana"
          line3="Momen paling membanggakan sepanjang hidup orang tua"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: SAKSI SUNYI CINTA TAK TERBATAS ORANG TUA
// ----------------------------------------------------------------------------
const Scene6SilentWitnessLove: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <SewingCornerBackdrop clockText="08:45" />
      </svg>

      {/* Graduate & Parents Standing Harmoniously Behind Cherished Corner Sewing Table */}
      <div style={{ position: "absolute", left: 165, top: 1045 }}>
        <DedaunCharacter role="bapak_motor" scale={0.72} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 410, top: 1045 }}>
        <DedaunCharacter role="nenek" scale={0.72} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 655, top: 1045 }}>
        <DedaunCharacter role="sarjana" scale={0.72} facing="left" action="laugh" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={135}
          width={810}
          tableY={1435}
          bodyFill="#9a3412"
          panelFill="#7c2d12"
          trimFill="#fdba74"
        >
          {/* Cherished Vintage Sewing Machine + Framed Family Photo + Diploma */}
          <g>
            <VintageSewingMachine x={410} needleMotion={false} />
            <rect x="115" y="-58" width="96" height="58" rx="6" fill="#fef3c7" stroke="#ca8a04" strokeWidth="3" />
            <text x="163" y="-24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#78350f">
              IJAZAH SARJANA
            </text>
          </g>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="SAKSI SUNYI CINTA ORANG TUA"
          line1="Mesin jahit tua di sudut rumah tetap dikenang sepanjang masa"
          line2="Dari ritme jarumnya tumbuh sarjana dan harapan keluarga"
          line3="Kehangatan Negeri Dongeng • Hormati Jasa Orang Tua"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const MesinJahitSarjanaExplainer: React.FC = () => {
  const words = subtitleData.words as WordCue[];

  return (
    <DedaunSceneShell
      narrationFile="audio/mesin_jahit_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="NEGERI DONGENG"
      badgeTitle="MESIN JAHIT PENGGAPAI SARJANA"
      bgmVolume={0.14}
      sfxLayer={
        <>
          <SceneSfxCue from={45} durationInFrames={45} sfx="stamp" volume={0.18} />
          <VehicleSfxCue from={355} durationInFrames={115} kind="car_pass" volume={0.18} />
          <SceneSfxCue from={685} durationInFrames={315} sfx="rain" volume={0.14} />
          <SceneSfxCue from={1055} durationInFrames={45} sfx="stamp" volume={0.22} />
          <SceneSfxCue from={1425} durationInFrames={55} sfx="stamp" volume={0.24} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1MorningSewingCorner />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2NeighborOrders />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3LateNightDeskLamp />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4SavingTuitionCoins />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5GraduationTogaPride />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6SilentWitnessLove />
      </Sequence>
    </DedaunSceneShell>
  );
};
