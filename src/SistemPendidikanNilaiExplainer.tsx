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
import subtitleData from "../content/sistem-pendidikan-nilai/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 376; // 0..376
const SCENE_2_START = 376;
const SCENE_2_DUR = 386; // 376..762
const SCENE_3_START = 762;
const SCENE_3_DUR = 374; // 762..1136
const SCENE_4_START = 1136;
const SCENE_4_DUR = 425; // 1136..1561
const SCENE_5_START = 1561;
const SCENE_5_DUR = 403; // 1561..1964
const SCENE_6_START = 1964;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1964..2435

// ----------------------------------------------------------------------------
// SHARED CLASSROOM INTERIOR BACKDROP WITH GREEN CHALKBOARD & FORMULAS
// ----------------------------------------------------------------------------
const ClassroomBackdrop: React.FC<{
  rankingBoard?: boolean;
  eveningLight?: boolean;
}> = ({ rankingBoard = false, eveningLight = false }) => {
  return (
    <g>
      <defs>
        <linearGradient id="clsWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={eveningLight ? "#fef3c7" : "#fffbeb"} />
          <stop offset="100%" stopColor={eveningLight ? "#fde68a" : "#fef08a"} />
        </linearGradient>
      </defs>

      {/* Classroom Wall */}
      <rect x="0" y="0" width="1080" height="1450" fill="url(#clsWall)" />

      {/* Wooden Baseboard & Floor */}
      <rect x="0" y="1450" width="1080" height="470" fill="#78350f" />
      <line x1="0" y1="1450" x2="1080" y2="1450" stroke="#451a03" strokeWidth="6" />

      {/* Classroom Windows Overlooking School Courtyard */}
      <g transform="translate(65, 520)">
        <rect x="0" y="0" width="245" height="315" rx="8" fill="#bae6fd" stroke="#78350f" strokeWidth="8" />
        <circle cx="185" cy="80" r="34" fill="#fef08a" />
        <polygon points="-10,315 255,315 210,230 35,230" fill="#16a34a" opacity="0.8" />
        <line x1="122" y1="0" x2="122" y2="315" stroke="#78350f" strokeWidth="6" />
        <line x1="0" y1="157" x2="245" y2="157" stroke="#78350f" strokeWidth="6" />
      </g>

      {/* Large Olive Green Chalkboard (Wall Prop) */}
      <g transform="translate(365, 500)">
        <rect x="0" y="0" width="650" height="360" rx="10" fill="#365314" stroke="#78350f" strokeWidth="12" />

        {rankingBoard ? (
          <>
            <text x="325" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#facc15">
              PAPAN PERINGKAT KELAS
            </text>
            <line x1="30" y1="68" x2="620" y2="68" stroke="#65a30d" strokeWidth="2.5" />
            <text x="60" y="115" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#ffffff">
              JUARA 1 : NILAI 98,8 (SEMPURNA)
            </text>
            <text x="60" y="160" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#fef08a">
              JUARA 2 : NILAI 96,5 (TEKUN)
            </text>
            <text x="60" y="205" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#cbd5e1">
              JUARA 3 : NILAI 94,2 (KERAS)
            </text>
            <rect x="40" y="240" width="570" height="85" rx="8" fill="rgba(0,0,0,0.3)" stroke="#ca8a04" strokeWidth="2" />
            <text x="325" y="275" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fca5a5">
              *TIDAK ADA MATA PELAJARAN MENATA EMOSI &amp;
            </text>
            <text x="325" y="305" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fca5a5">
              CARA BANGKIT DARI KEGAGALAN
            </text>
          </>
        ) : (
          <>
            <text x="325" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fef08a">
              HAFALAN RUMUS UJIAN NASIONAL
            </text>
            <line x1="30" y1="68" x2="620" y2="68" stroke="#65a30d" strokeWidth="2.5" />
            <text x="50" y="115" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#ffffff">
              E = mc²  •  (a + b)² = a² + 2ab + b²
            </text>
            <text x="50" y="165" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#bae6fd">
              ∫ (3x² - 4x + 7) dx  =  x³ - 2x² + 7x + C
            </text>
            <text x="50" y="215" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#fde047">
              x = [-b ± √(b² - 4ac)] / 2a
            </text>
            <rect x="40" y="250" width="570" height="75" rx="6" fill="#1e293b" stroke="#facc15" strokeWidth="2" />
            <text x="325" y="295" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#facc15">
              TARGET: NILAI 100 ANGKA MUTLAK
            </text>
          </>
        )}
      </g>
    </g>
  );
};

// ----------------------------------------------------------------------------
// SHARED GRADUATION & OUTDOOR AVENUE BACKDROP
// ----------------------------------------------------------------------------
const GraduationAndStreetBackdrop: React.FC<{
  graduationStage?: boolean;
  raining?: boolean;
}> = ({ graduationStage = false, raining = false }) => {
  const frame = useCurrentFrame();

  return (
    <g>
      <defs>
        <linearGradient id="stSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={raining ? "#475569" : "#38bdf8"} />
          <stop offset="100%" stopColor={raining ? "#cbd5e1" : "#fef3c7"} />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect x="0" y="0" width="1080" height="1450" fill="url(#stSky)" />

      {!raining ? (
        <g>
          <circle cx="915" cy="515" r="76" fill="rgba(254, 240, 138, 0.45)" />
          <circle cx="915" cy="515" r="44" fill="#fef08a" />
        </g>
      ) : (
        <g opacity="0.6">
          <ellipse cx="320" cy="510" rx="210" ry="65" fill="#64748b" />
          <ellipse cx="780" cy="490" rx="250" ry="75" fill="#64748b" />
        </g>
      )}

      {/* School Buildings or Shophouse Backdrop */}
      <g>
        <rect x="40" y="910" width="340" height="450" fill="#fef3c7" stroke="#78350f" strokeWidth="4" />
        <polygon points="20,910 395,910 365,840 50,840" fill="#9a3412" stroke="#451a03" strokeWidth="4" />
        <rect x="75" y="965" width="270" height="52" rx="6" fill="#1e293b" stroke="#facc15" strokeWidth="3" />
        <text x="210" y="998" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
          {graduationStage ? "GERBANG KELULUSAN" : "KANTOR &amp; DUNIA KERJA"}
        </text>

        {/* Graduation Stage Arch or Shophouse Right */}
        <rect x="705" y="890" width="340" height="470" fill="#f1f5f9" stroke="#475569" strokeWidth="4" />
        <polygon points="685,890 1065,890 1035,820 715,820" fill="#0284c7" stroke="#0c4a6e" strokeWidth="4" />
        <rect x="735" y="955" width="280" height="52" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
        <text x="875" y="988" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#38bdf8">
          REALITA MASYARAKAT
        </text>

        {/* Trees */}
        <rect x="440" y="1135" width="24" height="225" fill="#78350f" />
        <circle cx="452" cy="1080" r="76" fill="#15803d" />
        <circle cx="410" cy="1110" r="54" fill="#166534" />
      </g>

      {/* Graduation Banner in Center if Active */}
      {graduationStage && (
        <g transform="translate(330, 840)">
          <rect x="0" y="0" width="420" height="96" rx="10" fill="#fef9c3" stroke="#ca8a04" strokeWidth="4.5" />
          <text x="210" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#b45309">
            WISUDA &amp; KELULUSAN AKBAR
          </text>
          <text x="210" y="70" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#1e293b">
            “SELAMAT MENEMPUH DUNIA NYATA”
          </text>
        </g>
      )}

      {/* Rain Drizzle Streaks if Raining */}
      {raining && (
        <g>
          {Array.from({ length: 24 }).map((_, i) => {
            const rx = (i * 50 + ((frame * 5) % 50)) % 1080;
            const ry = ((i * 91 + frame * 22) % 1350) + 120;
            return (
              <line
                key={`rn-${i}`}
                x1={rx}
                y1={ry}
                x2={rx - 10}
                y2={ry + 32}
                stroke="#bae6fd"
                strokeWidth="2.5"
                opacity="0.55"
              />
            );
          })}
        </g>
      )}

      {/* Sidewalk & Black-White Curb (Y = 1355..1492) */}
      <rect x="0" y="1355" width="1080" height="115" fill="#d6d3d1" stroke="#78716c" strokeWidth="3" />
      <rect x="0" y="1470" width="1080" height="22" fill="#f8fafc" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={`curb-${i}`} x={i * 96} y="1470" width="48" height="22" fill="#1e293b" />
      ))}

      {/* Road (Y = 1492..1920) */}
      <rect x="0" y="1492" width="1080" height="428" fill="#334155" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect
          key={`rd-${i}`}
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
// SCENE 1: TUNTUTAN NILAI SEMPURNA & HAFALAN RUMUS TEBAL
// ----------------------------------------------------------------------------
const Scene1SchoolFormulaFocus: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed card pop-in until frame 58 so CoverBadge landing area is clean
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <ClassroomBackdrop rankingBoard={false} eveningLight={false} />
      </svg>

      {/* Student Studying Hard at Desk (natural occlusion: top=1045, scale=0.72 behind desk) */}
      <div style={{ position: "absolute", left: 195, top: 1045 }}>
        <DedaunCharacter role="murid" scale={0.72} facing="right" action="idle" hideProps />
      </div>

      {/* Teacher Monitoring in Front of Class */}
      <div style={{ position: "absolute", left: 745, top: 1025 }}>
        <DedaunCharacter role="guru_honorer" scale={0.68} facing="left" action="proud" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={115}
          width={580}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#b45309"
        >
          {/* Textbooks Stacks + Exam Paper with Red 100 Stamp Relative to (115, 1435) */}
          <g>
            {/* Textbook Stack on Left */}
            {[0, 1, 2].map((bk) => (
              <rect
                key={`bk-${bk}`}
                x="35"
                y={-65 + bk * 18}
                width="125"
                height="16"
                rx="3"
                fill={bk === 0 ? "#dc2626" : bk === 1 ? "#0284c7" : "#16a34a"}
                stroke="#1e293b"
                strokeWidth="2.5"
              />
            ))}
            <text x="97" y="-72" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#78350f">
              BUKU TEBAL
            </text>

            {/* Exam Paper with Red Stamp 100 A+ */}
            <rect x="220" y="-48" width="165" height="48" rx="4" fill="#ffffff" stroke="#334155" strokeWidth="2.5" />
            <line x1="235" y1="-32" x2="310" y2="-32" stroke="#94a3b8" strokeWidth="2" />
            <line x1="235" y1="-18" x2="310" y2="-18" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="345" cy="-24" r="16" fill="none" stroke="#dc2626" strokeWidth="3" />
            <text x="345" y="-18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#dc2626">
              100
            </text>

            {/* Pencil Holder on Right */}
            <rect x="450" y="-42" width="36" height="42" rx="4" fill="#f59e0b" stroke="#78350f" strokeWidth="2.5" />
            <line x1="462" y1="-56" x2="462" y2="-42" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
            <line x1="474" y1="-62" x2="474" y2="-42" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
          </g>
        </DedaunForegroundDesk>

        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <DedaunTopInfoCard
            title="DIKEJAR ANGKA SERATUS DI ATAS KERTAS"
            line1="Hari-hari sekolah diisi hafalan rumus & tumpukan buku tebal"
            line2="Nilai rapor diagungkan seolah penentu tunggal masa depan"
            line3="Sentilan Realita Sosial & Pendidikan"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: TEKANAN PERINGKAT & LUPA MENGENALI EMOSI DIRI
// ----------------------------------------------------------------------------
const Scene2RankingPressureSelfCare: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <ClassroomBackdrop rankingBoard={true} eveningLight={true} />
      </svg>

      {/* Stressed Student Sitting Studying at Night */}
      <div style={{ position: "absolute", left: 175, top: 1045 }}>
        <DedaunCharacter role="murid" scale={0.72} facing="right" action="shocked" hideProps />
      </div>

      {/* Parent / Mentor Watching Beside Desk */}
      <div style={{ position: "absolute", left: 715, top: 1025 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="left" action="idle" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={95}
          width={590}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#b45309"
        >
          {/* Desk Lamp Glowing at Night + Report Card Ranking 1 Ribbon */}
          <g>
            <circle cx="95" cy="-78" r="62" fill="rgba(254, 240, 138, 0.35)" />
            <rect x="75" y="-88" width="40" height="32" rx="4" fill="#f59e0b" stroke="#78350f" strokeWidth="3" />
            <line x1="95" y1="-56" x2="95" y2="0" stroke="#451a03" strokeWidth="4" />

            {/* Ranking Certificate */}
            <rect x="220" y="-52" width="185" height="52" rx="6" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
            <text x="312" y="-22" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#854d0e">
              PERINGKAT 1 KELAS ★
            </text>
          </g>
        </DedaunForegroundDesk>

        {/* Thought Bubble: Stressed Questioning */}
        <g transform="translate(360, 960)">
          <rect x="-195" y="-30" width="390" height="56" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="-5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#713f12">
            “Harus selalu ranking satu... tapi bagaimana kalau
          </text>
          <text x="0" y="16" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#713f12">
            nanti aku gagal dan mentalnya hancur?”
          </text>
        </g>

        <DedaunTopInfoCard
          title="TEKANAN PERINGKAT & MINIM PENGENALAN DIRI"
          line1="Jam belajar digenjot demi menduduki peringkat teratas"
          line2="Namun cara mengenali emosi dan berdamai dengan gagal tak diajarkan"
          line3="Anak-anak dilatih mengejar angka, bukan ketahanan jiwa"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: LULUS DENGAN IJAZAH BERKILAU MENATAP DUNIA NYATA
// ----------------------------------------------------------------------------
const Scene3ProudGraduationExit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const busX = interpolate(frame, [10, 350], [-360, 1180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [10, 350], [0, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <GraduationAndStreetBackdrop graduationStage={true} raining={false} />
      </svg>

      {/* Graduate in Suit & Rolled Diploma Smiling Beside Proud Teacher */}
      <div style={{ position: "absolute", left: 245, top: 1020 }}>
        <DedaunCharacter role="sarjana" scale={0.68} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 665, top: 1025 }}>
        <DedaunCharacter role="guru_honorer" scale={0.68} facing="left" action="proud" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Golden Diploma Scroll in Hands */}
        <g transform="translate(385, 1245)">
          <rect x="-35" y="-12" width="70" height="24" rx="10" fill="#fef3c7" stroke="#ca8a04" strokeWidth="3" />
          <line x1="0" y1="-12" x2="0" y2="12" stroke="#dc2626" strokeWidth="4" />
          <circle cx="0" cy="0" r="6" fill="#facc15" />
        </g>

        {/* Speech Bubble */}
        <g transform="translate(540, 975)">
          <rect x="-210" y="-30" width="420" height="54" rx="16" fill="#ecfdf5" stroke="#16a34a" strokeWidth="3" />
          <text x="0" y="4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#15803d">
            “Ijazah sudah di tangan, siap taklukkan dunia!”
          </text>
        </g>

        <DedaunForwardBus
          x={busX}
          y={1518}
          wheelRot={wheelRot}
          bodyFill="#0284c7"
          bannerText="MENUJU DUNIA KERJA ✨"
        />

        <DedaunTopInfoCard
          title="LULUS DENGAN IJAZAH BERKILAU"
          line1="Toga berkibar dan selempang prestasi disambut bangga"
          line2="Merasa nilai ujian yang tinggi sudah cukup menghadapi dunia"
          line3="Pintu gerbang sekolah terbuka menyongsong realita"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: DUNIA NYATA TAK PERNAH MEMBAGIKAN SOAL PILIHAN GANDA
// ----------------------------------------------------------------------------
const Scene4RealWorldFinancialShock: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <GraduationAndStreetBackdrop graduationStage={false} raining={false} />
      </svg>

      {/* Young Graduate Sitting in Office / Boarding Room Stunned (top=1045, scale=0.72) */}
      <div style={{ position: "absolute", left: 195, top: 1045 }}>
        <DedaunCharacter role="sarjana" scale={0.72} facing="right" action="shocked" hideProps />
      </div>

      {/* Senior Worker / Colleague on Right Desk */}
      <div style={{ position: "absolute", left: 725, top: 1045 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.72} facing="left" action="idle" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={115}
          width={840}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#d97706"
        >
          {/* Bills, Rent Notices & Empty Wallet Relative to (115, 1435) */}
          <g>
            {/* Rent Bill Paper */}
            <rect x="55" y="-54" width="135" height="54" rx="4" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.5" />
            <text x="122" y="-30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#991b1b">
              TAGIHAN SEWA KOST
            </text>
            <text x="122" y="-12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="800" fill="#7f1d1d">
              Jatuh Tempo: Hari Ini!
            </text>

            {/* Tax & Financial Budget Spreadsheet */}
            <rect x="235" y="-68" width="185" height="68" rx="6" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
            <text x="327" y="-42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#facc15">
              PAJAK &amp; BIAYA HIDUP
            </text>
            <text x="327" y="-18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#4ade80">
              Gaji Pas-pasan: Bingung!
            </text>

            {/* Empty Wallet on Right Desk */}
            <rect x="475" y="-44" width="95" height="44" rx="6" fill="#92400e" stroke="#451a03" strokeWidth="3" />
            <text x="522" y="-18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#fef3c7">
              DOMPET KOSONG
            </text>
          </g>
        </DedaunForegroundDesk>

        {/* Thought Bubble */}
        <g transform="translate(530, 960)">
          <rect x="-240" y="-30" width="480" height="56" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="-5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#713f12">
            “Rumus rumit dihafal bertahun-tahun, tapi cara atur uang,
          </text>
          <text x="0" y="16" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#713f12">
            investasi, dan bertahan hidup tak pernah diajarkan...”
          </text>
        </g>

        <DedaunTopInfoCard
          title="DUNIA NYATA BUKAN SOAL PILIHAN GANDA"
          line1="Memasuki dunia kerja, tak ada lagi kertas ujian pilihan ganda"
          line2="Gagap mengelola gaji bulanan, bingung pajak, dan cemas tanpa bekal"
          line3="Tantangan hidup nyata jauh lebih rumit dari lembaran ujian"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: GAGAP MENJAGA MENTAL SAAT GAGAL & BERKONFLIK
// ----------------------------------------------------------------------------
const Scene5MentalHealthAndRejection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <GraduationAndStreetBackdrop graduationStage={false} raining={true} />
      </svg>

      {/* Dejected Applicant Standing in Raining Street Under Umbrella */}
      <div style={{ position: "absolute", left: 245, top: 1025 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="right" action="shocked" hideProps />
      </div>

      {/* Caring Elder / Neighbor Offering Warm Encouragement */}
      <div style={{ position: "absolute", left: 665, top: 1025 }}>
        <DedaunCharacter role="ibu_warung" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Rejection Letter Stamped in Red */}
        <g transform="translate(390, 1225)">
          <rect x="-55" y="-35" width="110" height="70" rx="6" fill="#ffffff" stroke="#dc2626" strokeWidth="3" />
          <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#991b1b">
            LAMARAN KERJA
          </text>
          <rect x="-42" y="5" width="84" height="22" rx="4" fill="#ef4444" />
          <text x="0" y="21" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#ffffff">
            BELUM LOLOS
          </text>
        </g>

        {/* Speech Bubble from Caring Elder */}
        <g transform="translate(530, 960)">
          <rect x="-240" y="-30" width="480" height="56" rx="16" fill="#ecfdf5" stroke="#16a34a" strokeWidth="3" />
          <text x="0" y="-5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#14532d">
            “Gagal kerja itu wajar nak, jangan patah semangat.
          </text>
          <text x="0" y="16" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#14532d">
            Kuatkan mentalmu, jalan hidup masih panjang!”
          </text>
        </g>

        <DedaunTopInfoCard
          title="GAGAP MENJAGA MENTAL KETIKA GAGAL"
          line1="Tak ada pelajaran cara bangkit saat berkali-kali ditolak kerja"
          line2="Nilai rapor seratus mendadak bisu saat mental dihantam kenyataan"
          line3="Pentingnya kecerdasan emosional dan daya lentur jiwa"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: PENDIDIKAN SEJATI MEMBENTUK JIWA YANG TANGGUH MENGHADAPI HIDUP
// ----------------------------------------------------------------------------
const Scene6TrueEducationForLife: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const busX = interpolate(frame, [20, 360], [-360, 1180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [20, 360], [0, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <GraduationAndStreetBackdrop graduationStage={false} raining={false} />
      </svg>

      {/* Harmonious Group of Citizens: Student, Teacher, Worker, Graduate Walking Confidently */}
      <div style={{ position: "absolute", left: 105, top: 1025 }}>
        <DedaunCharacter role="murid" scale={0.65} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 325, top: 1020 }}>
        <DedaunCharacter role="guru_honorer" scale={0.67} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 565, top: 1020 }}>
        <DedaunCharacter role="sarjana" scale={0.67} facing="left" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 785, top: 1025 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.65} facing="left" action="proud" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForwardBus
          x={busX}
          y={1518}
          wheelRot={wheelRot}
          bodyFill="#16a34a"
          bannerText="PENDIDIKAN UNTUK KEHIDUPAN NYATA ✓"
        />

        <DedaunTopInfoCard
          title="PENDIDIKAN SEJATI UNTUK HIDUP"
          line1="Nilai di atas kertas berharga, tapi hidup butuh ketangguhan jiwa"
          line2="Membentuk manusia yang bijak, empati, dan siap hadapi dunia"
          line3="Refleksi Negeri Dongeng • Sentilan Realita Pendidikan"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const SistemPendidikanNilaiExplainer: React.FC = () => {
  const words = subtitleData.words as WordCue[];

  return (
    <DedaunSceneShell
      narrationFile="audio/sistem_pendidikan_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="NEGERI DONGENG"
      badgeTitle="PENDIDIKAN VS REALITA HIDUP"
      bgmVolume={0.14}
      sfxLayer={
        <>
          <SceneSfxCue from={35} durationInFrames={65} sfx="stamp" volume={0.24} />
          <SceneSfxCue from={SCENE_2_START + 80} durationInFrames={60} sfx="stamp" volume={0.22} />
          <VehicleSfxCue from={SCENE_3_START + 30} durationInFrames={110} kind="car_pass" volume={0.2} />
          <SceneSfxCue from={SCENE_4_START + 120} durationInFrames={65} sfx="stamp" volume={0.25} />
          <SceneSfxCue from={SCENE_5_START + 15} durationInFrames={230} sfx="rain" volume={0.26} />
          <VehicleSfxCue from={SCENE_6_START + 55} durationInFrames={115} kind="car_pass" volume={0.2} />
          <SceneSfxCue from={SCENE_6_START + 230} durationInFrames={50} sfx="stamp" volume={0.18} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1SchoolFormulaFocus />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2RankingPressureSelfCare />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3ProudGraduationExit />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4RealWorldFinancialShock />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5MentalHealthAndRejection />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6TrueEducationForLife />
      </Sequence>
    </DedaunSceneShell>
  );
};
