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
import subtitleData from "../content/bantuan-simbolis/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 319; // 0..319
const SCENE_2_START = 319;
const SCENE_2_DUR = 332; // 319..651
const SCENE_3_START = 651;
const SCENE_3_DUR = 341; // 651..992
const SCENE_4_START = 992;
const SCENE_4_DUR = 360; // 992..1352
const SCENE_5_START = 1352;
const SCENE_5_DUR = 365; // 1352..1717
const SCENE_6_START = 1717;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1717..2093

// ----------------------------------------------------------------------------
// SHARED NEIGHBORHOOD RELIEF TENT & STREET BACKDROP
// ----------------------------------------------------------------------------
const DisasterAidPostBackdrop: React.FC<{
  showCeremonialBanner?: boolean;
  warmSincereMode?: boolean;
}> = ({ showCeremonialBanner = false, warmSincereMode = false }) => (
  <g>
    <defs>
      <linearGradient id="bsSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={warmSincereMode ? "#38bdf8" : "#64748b"} />
        <stop offset="100%" stopColor={warmSincereMode ? "#fef3c7" : "#e2e8f0"} />
      </linearGradient>
    </defs>

    {/* Sky */}
    <rect x="0" y="0" width="1080" height="1435" fill="url(#bsSky)" />

    {/* Distant Kampung Houses & Banana Trees */}
    <g>
      <rect x="40" y="1095" width="225" height="335" fill="#cbd5e1" stroke="#475569" strokeWidth="3" />
      <polygon points="20,1095 285,1095 245,1015 62,1015" fill="#b45309" />
      <rect x="820" y="1120" width="220" height="310" fill="#e2e8f0" stroke="#475569" strokeWidth="3" />
      <polygon points="800,1120 1060,1120 1020,1045 840,1045" fill="#9a3412" />

      <circle cx="945" cy="1075" r="72" fill="#16a34a" opacity="0.82" />
      <circle cx="145" cy="1065" r="65" fill="#15803d" opacity="0.82" />
    </g>

    {/* Relief Tent OR Sincere Home Porch */}
    {!warmSincereMode ? (
      <g transform="translate(155, 865)">
        {/* Steel Tent Poles & Open Canopy Tent */}
        <rect x="28" y="155" width="14" height="410" fill="#334155" />
        <rect x="728" y="155" width="14" height="410" fill="#334155" />
        <polygon points="-25,165 795,165 735,45 35,45" fill="#0284c7" stroke="#0c4a6e" strokeWidth="4" />

        {/* Huge Ceremonial Backdrop Banner Only in Ceremony Scenes */}
        {showCeremonialBanner ? (
          <g transform="translate(55, 175)">
            <rect x="0" y="0" width="660" height="190" rx="8" fill="#fef3c7" stroke="#dc2626" strokeWidth="5" />
            <text x="330" y="55" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#dc2626">
              PENYERAHAN BANTUAN SIMBOLIS
            </text>
            <text x="330" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#1e293b">
              ACARA DOKUMENTASI &amp; PUBLIKASI KEGIATAN SOSIAL
            </text>
            <rect x="195" y="118" width="270" height="38" rx="8" fill="#0284c7" />
            <text x="330" y="143" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#ffffff">
              PROGRAM PEDULI WARGA
            </text>
          </g>
        ) : (
          <g transform="translate(155, 82)">
            <rect x="0" y="0" width="460" height="58" rx="8" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
            <text x="230" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#facc15">
              POSKO BANTUAN BENCANA WARGA
            </text>
          </g>
        )}
      </g>
    ) : (
      <g transform="translate(175, 925)">
        <rect x="0" y="95" width="730" height="415" fill="#fef3c7" stroke="#92400e" strokeWidth="4" />
        <polygon points="-35,105 765,105 710,15 20,15" fill="#9a3412" stroke="#451a03" strokeWidth="4" />
        <rect x="290" y="215" width="165" height="295" fill="#78350f" stroke="#451a03" strokeWidth="4" />
        <rect x="85" y="205" width="145" height="145" rx="6" fill="#bae6fd" stroke="#78350f" strokeWidth="4" />
      </g>
    )}

    {/* Sidewalk & Black-White Striped Curb */}
    <rect x="0" y="1425" width="1080" height="45" fill="#94a3b8" />
    <rect x="0" y="1470" width="1080" height="22" fill="#e2e8f0" />
    {Array.from({ length: 12 }, (_, i) => (
      <rect key={`curb-${i}`} x={i * 96} y="1470" width="48" height="22" fill="#1e293b" />
    ))}

    {/* Neighborhood Road (Y = 1492..1920) */}
    <rect x="0" y="1492" width="1080" height="428" fill="#334155" />
    {Array.from({ length: 9 }, (_, i) => (
      <rect key={`ln-${i}`} x={i * 145 + 15} y="1690" width="76" height="14" rx="4" fill="#f8fafc" opacity="0.72" />
    ))}
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: WARGA TERJEPIT MUSIBAH MENGANTRE PANJANG DI POSKO BANTUAN
// ----------------------------------------------------------------------------
const Scene1AidQueueWait: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed card pop-in until frame 58 so CoverBadge landing zone stays clear
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const busX = interpolate(frame, [10, 300], [-360, 1180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [10, 300], [0, 1200], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <DisasterAidPostBackdrop showCeremonialBanner={false} />
      </svg>

      {/* Tired Citizens Queuing Patiently Under Posko Tent */}
      <div style={{ position: "absolute", left: 115, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.66} facing="right" action="shocked" hideProps />
      </div>
      <div style={{ position: "absolute", left: 325, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" scale={0.66} facing="right" action="idle" hideProps />
      </div>
      <div style={{ position: "absolute", left: 535, top: 1075 }}>
        <DedaunCharacter role="nenek" scale={0.66} facing="right" action="idle" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Modest Aid Parcels Waiting on Distribution Bench */}
        <g transform="translate(835, 1345)">
          <rect x="-55" y="0" width="110" height="75" rx="6" fill="#fef3c7" stroke="#92400e" strokeWidth="3" />
          <text x="0" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#78350f">
            SEMBAKO 3 KG
          </text>
        </g>

        <DedaunForwardBus
          x={busX}
          y={1525}
          wheelRot={wheelRot}
          bodyFill="#0284c7"
          bannerText="JALUR POSKO WARGA"
        />

        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <DedaunTopInfoCard
            title="ANTREAN PANJANG DI POSKO BANTUAN"
            line1="Saat tertimpa musibah, sekantong sembako sangat dinanti"
            line2="Warga rela menunggu tertib sejak pagi di posko bantuan"
            line3="Sentilan Realita Sosial & Birokrasi"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: BANTUAN KECIL TERTAHAN MENUNGGU ACARA SEREMONIAL DIMULAI
// ----------------------------------------------------------------------------
const Scene2CeremonyHoldUp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <DisasterAidPostBackdrop showCeremonialBanner={true} />
      </svg>

      {/* Citizen Waiting Eagerly on Left vs Officials Behind Distribution Desk */}
      <div style={{ position: "absolute", left: 105, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="right" action="shocked" hideProps />
      </div>
      <div style={{ position: "absolute", left: 465, top: 1045 }}>
        <DedaunCharacter role="pejabat" scale={0.72} facing="left" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 685, top: 1045 }}>
        <DedaunCharacter role="sarjana" scale={0.72} facing="left" action="idle" hideProps />
      </div>

      {/* Committee Table Holding Modest Bags Behind Ceremony Protocol */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={405}
          width={560}
          tableY={1435}
          bodyFill="#1e3a8a"
          panelFill="#172554"
          trimFill="#facc15"
        >
          {/* Small Modest Aid Bag & Clipboard Relative to Table (405, 1435) */}
          <g>
            <rect x="85" y="-58" width="68" height="58" rx="6" fill="#fef3c7" stroke="#92400e" strokeWidth="2.5" />
            <text x="119" y="-24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#78350f">
              3 KG
            </text>
            <rect x="285" y="-12" width="110" height="12" rx="3" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
          </g>
        </DedaunForegroundDesk>

        <g transform="translate(555, 995)">
          <rect x="-185" y="-32" width="370" height="54" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#713f12">
            “Belum boleh dibawa ya, tunggu foto dulu!”
          </text>
        </g>

        <DedaunTopInfoCard
          title="TERTAHAN MENUNGGU ACARA SEREMONIAL"
          line1="Kantong sembako tak seberapa belum bisa langsung diserahkan"
          line2="Warga diminta menunggu rombongan & sesi dokumentasi"
          line3="Urusan administrasi konten lebih diutamakan"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: DIMINTA BERBARIS MEMEGANG PAPAN SIMBOLIS RAKSASA
// ----------------------------------------------------------------------------
const Scene3GiantSymbolicPlaque: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const plaquePop = spring({ frame: Math.max(0, frame - 25), fps, config: { damping: 13, stiffness: 140 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <DisasterAidPostBackdrop showCeremonialBanner={true} />
      </svg>

      {/* Elderly Citizen & Worker Holding Left Side While Official Poses Proudly on Right */}
      <div style={{ position: "absolute", left: 115, top: 1075 }}>
        <DedaunCharacter role="nenek" scale={0.68} facing="right" action="shocked" hideProps />
      </div>
      <div style={{ position: "absolute", left: 685, top: 1075 }}>
        <DedaunCharacter role="pejabat" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      {/* Ridiculously Oversized Ceremonial Check Plaque Between Them vs Tiny Bag! */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform={`translate(525, 1235) scale(${plaquePop})`}>
          <rect x="-255" y="-92" width="510" height="175" rx="12" fill="#ffffff" stroke="#dc2626" strokeWidth="6" />
          <rect x="-240" y="-76" width="480" height="44" rx="6" fill="#0284c7" />
          <text x="0" y="-47" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#ffffff">
            BANTUAN SOSIAL SIMBOLIS WARGA
          </text>
          <text x="0" y="16" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="34" fontWeight="900" fill="#dc2626">
            RP 150.000,-
          </text>
          <text x="0" y="55" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#475569">
            (Papan Simbolis Jauh Lebih Besar Dari Bingkisan)
          </text>
        </g>

        <DedaunTopInfoCard
          title="PAPAN SIMBOLIS BERUKURAN RAKSASA"
          line1="Warga yang lelah diminta berbaris rapi di depan spanduk"
          line2="Memegang papan simbolis lebar demi foto penyerahan"
          line3="Sering lebih megah daripada isi bantuannya"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: DIPAKSA TERSENYUM KE ARAH KAMERA DEMI LAPORAN & MEDSOS
// ----------------------------------------------------------------------------
const Scene4SmileForCameraFlash: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Bright camera flash bursts around frames 60, 155, 250
  const flashWave = (center: number) =>
    interpolate(Math.abs(frame - center), [0, 14], [0.82, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const flashAlpha = Math.max(flashWave(60), flashWave(155), flashWave(250));

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <DisasterAidPostBackdrop showCeremonialBanner={true} />
      </svg>

      {/* Tired Citizens Forced to Smile Holding Plaque While Photographer Aims Tripod */}
      <div style={{ position: "absolute", left: 145, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.66} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 325, top: 1075 }}>
        <DedaunCharacter role="pejabat" scale={0.66} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 745, top: 1075 }}>
        <DedaunCharacter role="sarjana" scale={0.66} facing="left" action="proud" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* DSLR Camera Mounted on Tripod Facing Left Toward Recipients */}
        <g transform="translate(695, 1345)">
          <line x1="0" y1="0" x2="-38" y2="145" stroke="#0f172a" strokeWidth="6" />
          <line x1="0" y1="0" x2="0" y2="148" stroke="#0f172a" strokeWidth="6" />
          <line x1="0" y1="0" x2="38" y2="145" stroke="#0f172a" strokeWidth="6" />
          <rect x="-32" y="-36" width="64" height="42" rx="6" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
          <rect x="-56" y="-26" width="24" height="22" rx="3" fill="#475569" stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="0" cy="-50" r="10" fill="#fef08a" opacity={0.4 + flashAlpha} />
        </g>

        <g transform="translate(765, 995)">
          <rect x="-175" y="-32" width="350" height="54" rx="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#0c4a6e">
            “Ayo senyum ke kamera! 1... 2... 3... CEKREK!”
          </text>
        </g>

        {/* Camera Flash Burst Halo */}
        {flashAlpha > 0.02 && (
          <circle cx="645" cy="1305" r="460" fill="#ffffff" opacity={flashAlpha * 0.55} />
        )}

        <DedaunTopInfoCard
          title="TAHAN SENYUM DI DEPAN LENSA KAMERA"
          line1="Lampu kilat menyala berkali-kali sebelum bantuan berpindah"
          line2="Warga diarahkan tersenyum demi laporan & media sosial"
          line3="Momen kepedulian sering kalah oleh kewajiban konten"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: KONTRAS BIAYA PUBLIKASI VS ISI BANTUAN SEDERHANA
// ----------------------------------------------------------------------------
const Scene5PublicationVsValue: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <DisasterAidPostBackdrop showCeremonialBanner={true} />

        {/* Discarded Giant Board Leaning Behind Table While Phone Shows Social Post */}
        <g transform="translate(835, 1345) rotate(8)">
          <rect x="-125" y="-110" width="250" height="105" rx="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="4" />
          <text x="0" y="-52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#64748b">
            PAPAN BEKAS FOTO
          </text>
        </g>
      </svg>

      {/* Official Reviewing Uploaded Ceremony Photo Behind Posko Desk (Natural Occlusion: top=1045, scale=0.72) */}
      <div style={{ position: "absolute", left: 410, top: 1045 }}>
        <DedaunCharacter role="pejabat" scale={0.72} facing="right" action="laugh" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={145}
          width={790}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#f59e0b"
        >
          {/* Contrast: Giant Invoice vs Tiny Grocery Packet Relative to Table (145, 1435) */}
          <g>
            {/* Tiny Parcel on Left */}
            <rect x="65" y="-54" width="66" height="54" rx="6" fill="#fef3c7" stroke="#92400e" strokeWidth="2.5" />
            <text x="98" y="-22" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#78350f">
              PAKET KECIL
            </text>

            {/* Social Media Post Glowing on Right */}
            <rect x="520" y="-76" width="175" height="76" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
            <text x="607" y="-44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#38bdf8">
              ♥ UPLOAD SELESAI ✓
            </text>
            <text x="607" y="-20" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="700" fill="#fde047">
              Spanduk + Cetak + Foto
            </text>
          </g>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="KONTRAS BIAYA PUBLIKASI VS BANTUAN"
          line1="Cetak spanduk & plakat terkadang menelan biaya tak sedikit"
          line2="Kesusahan warga menjadi latar belakang panggung pencitraan"
          line3="Padahal esensi bantuan adalah kecepatan & manfaat"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: TANGAN MEMBERI TULUS TANPA SOROT KAMERA & JAGA MARTABAT
// ----------------------------------------------------------------------------
const Scene6SincereAidDignity: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <DisasterAidPostBackdrop warmSincereMode={true} />
      </svg>

      {/* Neighbor Directly Handing Over Generous Grocery Box Warmly Without Cameras */}
      <div style={{ position: "absolute", left: 215, top: 1075 }}>
        <DedaunCharacter role="bapak_motor" scale={0.68} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 615, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Generous Unwrapped Grocery Box Shared Directly Between Hands */}
        <g transform="translate(495, 1345)">
          <rect x="-56" y="-25" width="112" height="72" rx="8" fill="#fef3c7" stroke="#ca8a04" strokeWidth="3.5" />
          <text x="0" y="16" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#78350f">
            BANTUAN TULUS
          </text>
        </g>

        <g transform="translate(485, 985)">
          <rect x="-220" y="-32" width="440" height="54" rx="16" fill="#ecfdf5" stroke="#16a34a" strokeWidth="3" />
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#14532d">
            “Ini titipan warga Bu, semoga cepat pulih tanpa repot foto!”
          </text>
        </g>

        <DedaunTopInfoCard
          title="MEMBERI TULUS TANPA SOROT KAMERA"
          line1="Bantuan mestinya meringankan beban, bukan menambah lelah"
          line2="Tangan yang ikhlas cukup menjaga martabat penerima"
          line3="Refleksi Negeri Dongeng • Peduli Tanpa Pencitraan"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const BantuanSimbolisExplainer: React.FC = () => {
  const words = subtitleData.words as WordCue[];

  return (
    <DedaunSceneShell
      narrationFile="audio/bantuan_simbolis_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="NEGERI DONGENG"
      badgeTitle="BANTUAN & FOTO SIMBOLIS"
      bgmVolume={0.14}
      sfxLayer={
        <>
          <VehicleSfxCue from={35} durationInFrames={115} kind="car_pass" volume={0.22} />
          <SceneSfxCue from={1052} durationInFrames={35} sfx="stamp" volume={0.24} />
          <SceneSfxCue from={1147} durationInFrames={35} sfx="stamp" volume={0.24} />
          <SceneSfxCue from={1242} durationInFrames={35} sfx="stamp" volume={0.24} />
          <SceneSfxCue from={1765} durationInFrames={50} sfx="stamp" volume={0.18} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1AidQueueWait />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2CeremonyHoldUp />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3GiantSymbolicPlaque />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4SmileForCameraFlash />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5PublicationVsValue />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6SincereAidDignity />
      </Sequence>
    </DedaunSceneShell>
  );
};
