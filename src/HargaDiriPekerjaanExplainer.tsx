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
import subtitleData from "../content/harga-diri-pekerjaan/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 339; // 0..339
const SCENE_2_START = 339;
const SCENE_2_DUR = 325; // 339..664
const SCENE_3_START = 664;
const SCENE_3_DUR = 415; // 664..1079
const SCENE_4_START = 1079;
const SCENE_4_DUR = 352; // 1079..1431
const SCENE_5_START = 1431;
const SCENE_5_DUR = 378; // 1431..1809
const SCENE_6_START = 1809;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1809..2144

// ----------------------------------------------------------------------------
// SHARED SUNLIT WORKSHOP / CREATIVE TRADE STUDIO BACKDROP
// ----------------------------------------------------------------------------
const WorkshopStudioBackdrop: React.FC<{ showBus?: boolean }> = ({
  showBus = false,
}) => {
  const frame = useCurrentFrame();
  const busX = ((frame * 3.8 + 120) % 1200) - 240;
  const wheelRot = frame * 7;

  return (
    <g>
      <defs>
        <linearGradient id="hdWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="100%" stopColor="#fef3c7" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="1080" height="1450" fill="url(#hdWall)" />
      <rect x="0" y="1450" width="1080" height="470" fill="#b45309" />

      {/* Workshop Street Window */}
      <g transform="translate(115, 625)">
        <defs>
          <clipPath id="hdWinClip">
            <rect x="0" y="0" width="445" height="365" rx="8" />
          </clipPath>
        </defs>
        <rect x="0" y="0" width="445" height="365" rx="8" fill="#bae6fd" stroke="#78350f" strokeWidth="10" />
        <g clipPath="url(#hdWinClip)">
          <circle cx="355" cy="85" r="42" fill="#fef08a" />
          <circle cx="95" cy="310" r="72" fill="#22c55e" />
          {showBus && (
            <g transform="scale(0.32) translate(0, -480)">
              <DedaunForwardBus x={busX + 180} y={1485} wheelRot={wheelRot} bodyFill="#0284c7" bannerText="PAGI" />
            </g>
          )}
        </g>
        <line x1="222" y1="0" x2="222" y2="365" stroke="#78350f" strokeWidth="8" />
      </g>

      {/* Craft Shop Wall Shelves & Handcrafted Sign */}
      <g transform="translate(645, 665)">
        <rect x="0" y="0" width="320" height="22" rx="4" fill="#78350f" />
        <rect x="28" y="-68" width="54" height="68" rx="4" fill="#ea580c" stroke="#7c2d12" strokeWidth="2" />
        <rect x="102" y="-82" width="58" height="82" rx="4" fill="#0284c7" stroke="#0c4a6e" strokeWidth="2" />
        <rect x="182" y="-58" width="64" height="58" rx="4" fill="#16a34a" stroke="#14532d" strokeWidth="2" />

        <rect x="15" y="95" width="290" height="72" rx="10" fill="#1e293b" stroke="#facc15" strokeWidth="3" />
        <text x="160" y="138" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#facc15">
          KARYA HALAL &amp; RAPI
        </text>
      </g>
    </g>
  );
};

// ----------------------------------------------------------------------------
// SHARED GLAMOROUS ALUMNI REUNION BANQUET HALL BACKDROP
// ----------------------------------------------------------------------------
const AlumniReunionHallBackdrop: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="reuWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1e1b4b" />
        <stop offset="100%" stopColor="#312e81" />
      </linearGradient>
    </defs>

    <rect x="0" y="0" width="1080" height="1450" fill="url(#reuWall)" />
    <rect x="0" y="1450" width="1080" height="470" fill="#451a03" />

    {/* Warm Chandelier Globes */}
    {[240, 540, 840].map((lx, i) => (
      <g key={`chd-${i}`}>
        <line x1={lx} y1="450" x2={lx} y2="635" stroke="#facc15" strokeWidth="4" />
        <circle cx={lx} cy="645" r="22" fill="#fef08a" />
        <circle cx={lx} cy="645" r="65" fill="rgba(253, 224, 71, 0.22)" />
      </g>
    ))}

    {/* Reunion Event Banner */}
    <g transform="translate(215, 685)">
      <rect x="0" y="0" width="650" height="95" rx="12" fill="#0f172a" stroke="#facc15" strokeWidth="4" />
      <text x="325" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#facc15">
        REUNI AKBAR ALUMNI ANGKATAN ★
      </text>
      <text x="325" y="72" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#e2e8f0">
        TEMU KANGEN • SUKSES BERKARIER
      </text>
    </g>
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: BEKERJA DENGAN HATI RIANG & PENUH RASA SYUKUR
// ----------------------------------------------------------------------------
const Scene1HappyGratitudeWork: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed card pop-in until frame 58 so CoverBadge frames 0..57 remain clear
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <WorkshopStudioBackdrop showBus={true} />
      </svg>

      {/* Joyful Craftsman Working Behind Desk (Natural Occlusion: top=1045, scale=0.72) */}
      <div style={{ position: "absolute", left: 315, top: 1045 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="laugh" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={215}
          width={650}
          tableY={1435}
          bodyFill="#92400e"
          panelFill="#78350f"
          trimFill="#fbbf24"
        >
          {/* Finished Orders & Honest Income Box Relative to Desk (215, 1435) */}
          <g>
            <rect x="405" y="-58" width="95" height="58" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
            <text x="452" y="-24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#78350f">
              PESANAN ✓
            </text>
            <rect x="95" y="-42" width="38" height="42" rx="6" fill="#0284c7" stroke="#0c4a6e" strokeWidth="2.5" />
          </g>
        </DedaunForegroundDesk>

        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <DedaunTopInfoCard
            title="HATI RIANG MENCINTAI PEKERJAANNYA"
            line1="Penghasilan sederhana terasa cukup menopang kebutuhan"
            line2="Hati tenang dan bersyukur setiap pagi bekerja jujur"
            line3="Refleksi Kehidupan & Perjalanan Diri"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: HADIR DI ACARA REUNI TEMAN SEKOLAH DI KOTA
// ----------------------------------------------------------------------------
const Scene2AlumniReunionArrival: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <AlumniReunionHallBackdrop />
      </svg>

      {/* Modest Protagonist Entering Hall Facing Proudly Dressed Friends */}
      <div style={{ position: "absolute", left: 135, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="right" action="idle" hideProps />
      </div>
      <div style={{ position: "absolute", left: 505, top: 1075 }}>
        <DedaunCharacter role="pejabat" scale={0.68} facing="left" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 705, top: 1075 }}>
        <DedaunCharacter role="sarjana" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform="translate(655, 985)">
          <rect x="-195" y="-32" width="390" height="54" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#713f12">
            “Wah lama tak jumpa! Kamu kerja di mana nih?”
          </text>
        </g>

        <DedaunTopInfoCard
          title="DATANG KE ACARA REUNI SEKOLAH"
          line1="Suasana berubah saat menghadiri reuni sahabat lama"
          line2="Masing-masing kawan datang memamerkan posisi baru"
          line3="Semua tampak berkilau di panggung pencapaian"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: OBROLAN JABATAN BERGENGSI & STANDAR MASYARAKAT
// ----------------------------------------------------------------------------
const Scene3PrestigiousJobCompare: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <AlumniReunionHallBackdrop />

        {/* Boastful Prestigious Career Badges Floating Over Friends */}
        <g transform="translate(725, 845)">
          <rect x="-175" y="-38" width="350" height="76" rx="14" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3.5" />
          <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#713f12">
            “Sekarang Kepala Divisi Korporat!”
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#b45309">
            Gaji Fantastis &amp; Mobil Baru
          </text>
        </g>
      </svg>

      {/* Shrinking Protagonist vs Confident Boasting Classmates Behind Reunion Table */}
      <div style={{ position: "absolute", left: 135, top: 1045 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>
      <div style={{ position: "absolute", left: 445, top: 1045 }}>
        <DedaunCharacter role="pejabat" scale={0.72} facing="left" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 705, top: 1045 }}>
        <DedaunCharacter role="sarjana" scale={0.72} facing="left" action="proud" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={105}
          width={870}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#facc15"
        >
          {/* Banquet Glasses & Business Cards Relative to Table (105, 1435) */}
          <g>
            {[185, 485, 715].map((gx, i) => (
              <rect key={`gls-${i}`} x={gx} y="-40" width="22" height="40" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
            ))}
          </g>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="PEKERJAAN TERASA KECIL DI MEJA REUNI"
          line1="Cerita jabatan tinggi hingga penghasilan besar bersahutan"
          line2="Usaha sederhana seketika terasa kecil dibanding gengsi"
          line3="Padahal kemarin pekerjaan itu cukup memberi bahagia"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: RASA MINDER SEPULANG DARI REUNI DI MALAM SUNYI
// ----------------------------------------------------------------------------
const Scene4MidnightSelfDoubt: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        {/* Dim Quiet Night Room */}
        <rect x="0" y="0" width="1080" height="1450" fill="#1e293b" />
        <rect x="0" y="1450" width="1080" height="470" fill="#0f172a" />

        {/* Night Window With Soft Rain Streaks */}
        <g transform="translate(615, 620)">
          <rect x="0" y="0" width="350" height="330" rx="8" fill="#090d16" stroke="#475569" strokeWidth="8" />
          {[55, 125, 205, 285].map((rx, i) => (
            <line key={`nr-${i}`} x1={rx} y1="65" x2={rx - 14} y2="125" stroke="#bae6fd" strokeWidth="2.5" opacity="0.45" />
          ))}
        </g>

        {/* Self-Doubt Thought Bubble */}
        <g transform="translate(345, 765)">
          <rect x="-195" y="-42" width="390" height="84" rx="16" fill="#0f172a" stroke="#ef4444" strokeWidth="3.5" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#f87171">
            “Apa aku gagal karena tak punya jabatan?”
          </text>
          <text x="0" y="22" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#94a3b8">
            Rasa minder melupakan syukur kemarin pagi
          </text>
        </g>
      </svg>

      {/* Dejected Protagonist Sitting at Night Desk */}
      <div style={{ position: "absolute", left: 265, top: 1045 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={205}
          width={560}
          tableY={1435}
          bodyFill="#334155"
          panelFill="#1e293b"
          trimFill="#64748b"
        >
          {/* Dim Desk Lamp & Work Apron */}
          <g>
            <rect x="415" y="-16" width="46" height="16" rx="4" fill="#475569" />
            <polygon points="385,-115 445,-140 432,-95" fill="#fde047" opacity="0.7" />
            <rect x="95" y="-22" width="120" height="22" rx="4" fill="#ea580c" stroke="#7c2d12" strokeWidth="2" />
          </g>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="MINDER AKIBAT STANDAR ORANG LAIN"
          line1="Pulang dari reuni, muncul pikiran hidup tak cukup berarti"
          line2="Padahal kemarin pekerjaan sama membuat tidur nyenyak"
          line3="Hanya tolok ukur yang diam-diam bergeser"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: MANFAAT NYATA & KEBERKAHAN PEKERJAAN HALAL
// ----------------------------------------------------------------------------
const Scene5HonestValueRecognized: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <WorkshopStudioBackdrop showBus={true} />
      </svg>

      {/* Happy Neighborhood Customer Expressing Sincere Gratitude */}
      <div style={{ position: "absolute", left: 215, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 615, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform="translate(535, 985)">
          <rect x="-215" y="-32" width="430" height="54" rx="16" fill="#ecfdf5" stroke="#16a34a" strokeWidth="3.5" />
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#14532d">
            “Hasil kerjamu rapi banget Mas, sangat membantu kami!”
          </text>
        </g>

        <DedaunTopInfoCard
          title="NILAI MULIA DARI MANFAAT NYATA"
          line1="Kebahagiaan rusak saat kita memakai ukuran gengsi semata"
          line2="Kerja halal, jujur, dan bermanfaat bagi sesama sangat mulia"
          line3="Rezeki bersih menghadirkan ketenangan sejati"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: BERHENTI MENGUKUR HARGA DIRI DARI KARIER ORANG LAIN
// ----------------------------------------------------------------------------
const Scene6ProudOwnJourney: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <WorkshopStudioBackdrop />

        {/* Balanced Dignity Pillars in Sunlit Shop */}
        <g transform="translate(745, 925)">
          <rect x="-155" y="-38" width="310" height="125" rx="16" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="3.5" />
          <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
            ✓ UKURAN HIDUP YANG SEHAT
          </text>
          <text x="0" y="28" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#ffffff">
            Halal • Cukup • Tidur Nyenyak
          </text>
          <text x="0" y="56" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#fde047">
            Bermanfaat Tanpa Minder!
          </text>
        </g>
      </svg>

      {/* Protagonist Standing Proud & Peaceful Behind His Own Craft Desk */}
      <div style={{ position: "absolute", left: 315, top: 1045 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={215}
          width={650}
          tableY={1435}
          bodyFill="#92400e"
          panelFill="#78350f"
          trimFill="#fbbf24"
        >
          <g>
            <rect x="405" y="-58" width="95" height="58" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
            <text x="452" y="-24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#78350f">
              SUKSES HALAL
            </text>
          </g>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="BANGGALAH ATAS PERJUANGANMU SENDIRI"
          line1="Setiap insan berjalan di panggilan rezeki yang berbeda"
          line2="Jangan biarkan karier orang lain merampas rasa syukurmu"
          line3="Refleksi Negeri Dongeng • Utamakan Damai & Manfaat"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const HargaDiriPekerjaanExplainer: React.FC = () => {
  const words = subtitleData.words as WordCue[];

  return (
    <DedaunSceneShell
      narrationFile="audio/harga_diri_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="NEGERI DONGENG"
      badgeTitle="HARGA DIRI & PEKERJAAN"
      bgmVolume={0.14}
      sfxLayer={
        <>
          <VehicleSfxCue from={35} durationInFrames={115} kind="car_pass" volume={0.16} />
          <SceneSfxCue from={700} durationInFrames={45} sfx="stamp" volume={0.18} />
          <SceneSfxCue from={1095} durationInFrames={315} sfx="rain" volume={0.14} />
          <VehicleSfxCue from={1470} durationInFrames={110} kind="car_pass" volume={0.16} />
          <SceneSfxCue from={1845} durationInFrames={55} sfx="stamp" volume={0.22} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1HappyGratitudeWork />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2AlumniReunionArrival />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3PrestigiousJobCompare />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4MidnightSelfDoubt />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5HonestValueRecognized />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6ProudOwnJourney />
      </Sequence>
    </DedaunSceneShell>
  );
};
