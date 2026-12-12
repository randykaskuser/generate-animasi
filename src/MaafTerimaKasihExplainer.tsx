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
import subtitleData from "../content/maaf-terima-kasih/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 350; // 0..350
const SCENE_2_START = 350;
const SCENE_2_DUR = 324; // 350..674
const SCENE_3_START = 674;
const SCENE_3_DUR = 367; // 674..1041
const SCENE_4_START = 1041;
const SCENE_4_DUR = 327; // 1041..1368
const SCENE_5_START = 1368;
const SCENE_5_DUR = 347; // 1368..1715
const SCENE_6_START = 1715;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1715..2087

// ----------------------------------------------------------------------------
// SHARED FAMILY HOME LIVING / DINING BACKDROP (EVENING TO WARM NIGHT REUNION)
// ----------------------------------------------------------------------------
const FamilyHomeInteriorBackdrop: React.FC<{
  clockText?: string;
  warmReunion?: boolean;
  nightRain?: boolean;
}> = ({ clockText = "17:45", warmReunion = false, nightRain = false }) => (
  <g>
    <defs>
      <linearGradient id="mtkWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={warmReunion ? "#fffbeb" : "#fef3c7"} />
        <stop offset="100%" stopColor={warmReunion ? "#fde68a" : "#fcd34d"} />
      </linearGradient>
      <linearGradient id="mtkWin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={nightRain ? "#0f172a" : "#fb923c"} />
        <stop offset="100%" stopColor={nightRain ? "#334155" : "#fef08a"} />
      </linearGradient>
    </defs>

    {/* Warm Living Room Wall */}
    <rect x="0" y="0" width="1080" height="1450" fill="url(#mtkWall)" />
    <rect x="0" y="1450" width="1080" height="470" fill="#b45309" />

    {/* Tall Window Overlooking Twilight Yard */}
    <g transform="translate(365, 625)">
      <rect x="0" y="0" width="350" height="310" rx="8" fill="url(#mtkWin)" stroke="#78350f" strokeWidth="10" />
      <line x1="175" y1="0" x2="175" y2="310" stroke="#78350f" strokeWidth="8" />
      <line x1="0" y1="155" x2="350" y2="155" stroke="#78350f" strokeWidth="8" />
      {nightRain && (
        <g opacity="0.55">
          {[55, 125, 225, 295].map((rx, i) => (
            <line key={`rw-${i}`} x1={rx} y1="35" x2={rx - 14} y2="95" stroke="#bae6fd" strokeWidth="2.5" />
          ))}
        </g>
      )}
    </g>

    {/* Wall Clock & Framed Family Photo */}
    <g transform="translate(215, 735)">
      <circle cx="0" cy="0" r="44" fill="#ffffff" stroke="#78350f" strokeWidth="6" />
      <text x="0" y="7" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#0f172a">
        {clockText}
      </text>
    </g>

    <g transform="translate(815, 685)">
      <rect x="0" y="0" width="145" height="120" rx="8" fill="#fef3c7" stroke="#92400e" strokeWidth="6" />
      <circle cx="52" cy="52" r="14" fill="#ea580c" />
      <circle cx="92" cy="54" r="14" fill="#0284c7" />
      <path d="M 32 95 Q 52 72 72 95" fill="#ea580c" />
      <path d="M 72 95 Q 92 72 112 95" fill="#0284c7" />
    </g>

    {/* Front Wooden Doorway on Left Edge */}
    <rect x="38" y="965" width="165" height="485" fill="#78350f" stroke="#451a03" strokeWidth="5" />
    <circle cx="178" cy="1215" r="9" fill="#facc15" />

    {/* Warm Hanging Dining Lamp */}
    <line x1="540" y1="450" x2="540" y2="690" stroke="#451a03" strokeWidth="5" />
    <polygon points="485,730 595,730 568,690 512,690" fill="#ea580c" stroke="#7c2d12" strokeWidth="3" />
    <circle cx="540" cy="734" r="14" fill="#fef08a" />
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: KEDAI KOPI PAGI — RINGAN UCAPKAN MAAF & TERIMA KASIH KE KASIR
// ----------------------------------------------------------------------------
const Scene1PoliteAtShop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed card pop-in so CoverBadge frames 0..57 remain clear sky/backdrop
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const busX = interpolate(frame, [20, 320], [-280, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [20, 320], [0, 1150], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="cafeSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        {/* Sunlit Cafe Interior + Glass Street Window */}
        <rect x="0" y="0" width="1080" height="1450" fill="#fffbeb" />
        <rect x="0" y="1450" width="1080" height="470" fill="#d97706" />

        {/* Large Cafe Front Window Showing Morning Street & Shuttle Bus */}
        <g transform="translate(85, 620)">
          <defs>
            <clipPath id="cafeWinClip">
              <rect x="0" y="0" width="910" height="430" rx="8" />
            </clipPath>
          </defs>
          <rect x="0" y="0" width="910" height="430" rx="8" fill="url(#cafeSky)" stroke="#92400e" strokeWidth="10" />
          <g clipPath="url(#cafeWinClip)">
            <rect x="0" y="340" width="910" height="90" fill="#475569" />
            <g transform="scale(0.55) translate(0, -820)">
              <DedaunForwardBus x={busX} y={1485} wheelRot={wheelRot} bodyFill="#0284c7" bannerText="KOTA PAGI" />
            </g>
          </g>
        </g>

        {/* Cafe Menu Board */}
        <rect x="520" y="705" width="380" height="135" rx="12" fill="#1e293b" stroke="#92400e" strokeWidth="5" />
        <text x="710" y="752" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#facc15">
          KEDAI KOPI PAGI ☕
        </text>
        <text x="710" y="795" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#e2e8f0">
          Kopi Susu • Roti Bakar • Senyum Hangat
        </text>
      </svg>

      {/* Friendly Customer & Barista Cashier Behind Counter */}
      <div style={{ position: "absolute", left: 165, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 615, top: 1045 }}>
        <DedaunCharacter role="ibu_warung" scale={0.72} facing="left" action="laugh" hideProps />
      </div>

      {/* Cafe Counter Desk + Coffee Cup + Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={485}
          width={450}
          tableY={1435}
          bodyFill="#9a3412"
          panelFill="#7c2d12"
          trimFill="#fdba74"
        >
          {/* Cash Register & Takeaway Coffee Cup Relative to Counter (485, 1435) */}
          <g>
            <rect x="65" y="-42" width="34" height="42" rx="5" fill="#fef3c7" stroke="#78350f" strokeWidth="2.5" />
            <rect x="58" y="-48" width="48" height="10" rx="3" fill="#dc2626" />
            <rect x="280" y="-56" width="95" height="56" rx="6" fill="#334155" stroke="#0f172a" strokeWidth="2.5" />
          </g>
        </DedaunForegroundDesk>

        <g transform="translate(320, 990)">
          <rect x="-185" y="-32" width="370" height="54" rx="16" fill="#ecfdf5" stroke="#16a34a" strokeWidth="3" />
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#14532d">
            “Maaf ya Mbak! Terima kasih kopinya!”
          </text>
        </g>

        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <DedaunTopInfoCard
            title="RINGAN DIUCAPKAN KEPADA ORANG ASING"
            line1="Saat membeli kopi pagi, kita begitu mudah tersenyum ramah"
            line2="Kata maaf dan terima kasih kepada kasir mengalir tanpa beban"
            line3="Refleksi Kehidupan & Hubungan Keluarga"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: DI KANTOR — TUTUR KATA LEMBUT & SOPAN KEPADA REKAN KERJA
// ----------------------------------------------------------------------------
const Scene2PoliteAtOffice: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        {/* Bright Modern Office Interior */}
        <rect x="0" y="0" width="1080" height="1450" fill="#f1f5f9" />
        <rect x="0" y="1450" width="1080" height="470" fill="#cbd5e1" />

        {/* City Office Window */}
        <g transform="translate(115, 610)">
          <rect x="0" y="0" width="850" height="395" rx="8" fill="#e0f2fe" stroke="#475569" strokeWidth="10" />
          {[140, 320, 510, 680].map((bx, i) => (
            <rect key={`ob-${i}`} x={bx} y={145 + (i % 2) * 55} width="85" height={250 - (i % 2) * 55} fill="#94a3b8" opacity="0.55" />
          ))}
        </g>
      </svg>

      {/* Protagonist & Coworker Polite Interaction */}
      <div style={{ position: "absolute", left: 195, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 615, top: 1045 }}>
        <DedaunCharacter role="sarjana" scale={0.72} facing="left" action="laugh" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={475}
          width={450}
          tableY={1435}
          bodyFill="#475569"
          panelFill="#334155"
          trimFill="#cbd5e1"
        >
          {/* Office Laptop & Neat Folders Relative to Desk (475, 1435) */}
          <g>
            <polygon points="185,-4 315,-4 330,-62 205,-62" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
            <rect x="55" y="-26" width="95" height="26" rx="4" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
          </g>
        </DedaunForegroundDesk>

        <g transform="translate(360, 990)">
          <rect x="-195" y="-32" width="390" height="54" rx="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#0c4a6e">
            “Permisi, terima kasih banyak bantuannya!”
          </text>
        </g>

        <DedaunTopInfoCard
          title="SANTUN DI DEPAN REKAN KERJA"
          line1="Di kantor kita menjaga nada bicara sehalus mungkin"
          line2="Ucapan permisi & terima kasih selalu siap terucap"
          line3="Agar tetap ramah di mata rekan sejawat"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: PULANG KE RUMAH — NADA BICARA MENDADAK SINGKAT & DINGIN
// ----------------------------------------------------------------------------
const Scene3ColdArrivalHome: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <FamilyHomeInteriorBackdrop clockText="18:10" />
      </svg>

      {/* Protagonist Walking In Tired/Abrupt vs Elderly Mother Welcoming Warmly */}
      <div style={{ position: "absolute", left: 215, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="right" action="shocked" hideProps />
      </div>
      <div style={{ position: "absolute", left: 665, top: 1075 }}>
        <DedaunCharacter role="nenek" scale={0.68} facing="left" action="proud" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform="translate(730, 990)">
          <rect x="-165" y="-32" width="330" height="54" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#713f12">
            “Baru pulang, Nak? Ini Ibu buatkan teh...”
          </text>
        </g>
        <g transform="translate(315, 990)">
          <rect x="-145" y="-32" width="290" height="54" rx="16" fill="#f1f5f9" stroke="#64748b" strokeWidth="3" />
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#334155">
            “Iya Bu, taruh situ aja dulu.”
          </text>
        </g>

        <DedaunTopInfoCard
          title="RAMAHNYA MEMUDAR SAAT PULANG"
          line1="Begitu melewati pintu rumah, sikap manis mendadak hilang"
          line2="Nada bicara berubah singkat kepada ibu atau pasangan"
          line3="Padahal keluarga menyambut hangat sejak sore"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: BERATNYA DUA KATA KARENA MERASA "MEREKA PASTI MENGERTI"
// ----------------------------------------------------------------------------
const Scene4HeavyWordsAtTable: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const bobWeight = Math.sin(frame * 0.14) * 5;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <FamilyHomeInteriorBackdrop clockText="19:25" />

        {/* Symbolic Heavy Stone Weights Holding Back "MAAF" and "TERIMA KASIH" at Home */}
        <g transform={`translate(345, ${765 + bobWeight})`}>
          <rect x="-145" y="-42" width="290" height="84" rx="14" fill="#334155" stroke="#94a3b8" strokeWidth="4" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#f8fafc">
            “MAAF”
          </text>
          <text x="0" y="24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#facc15">
            TERASA BERAT DI RUMAH
          </text>
        </g>

        <g transform={`translate(735, ${765 - bobWeight})`}>
          <rect x="-145" y="-42" width="290" height="84" rx="14" fill="#334155" stroke="#94a3b8" strokeWidth="4" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#f8fafc">
            “TERIMA KASIH”
          </text>
          <text x="0" y="24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#facc15">
            TERTAHAN KARENA SUDAH DEKAT
          </text>
        </g>
      </svg>

      {/* Silent Protagonist & Spouse Sitting Behind Family Dinner Table (Natural Occlusion: top=1045, scale=0.72) */}
      <div style={{ position: "absolute", left: 215, top: 1045 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>
      <div style={{ position: "absolute", left: 615, top: 1045 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.72} facing="left" action="idle" hideProps />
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
          {/* Dinner Plates & Warm Teapot Relative to Table (135, 1435) */}
          <g>
            <ellipse cx="385" cy="-16" rx="58" ry="16" fill="#ffffff" stroke="#64748b" strokeWidth="3" />
            <rect x="520" y="-42" width="38" height="42" rx="6" fill="#fef3c7" stroke="#78350f" strokeWidth="2.5" />
            <ellipse cx="215" cy="-12" rx="44" ry="12" fill="#f8fafc" stroke="#64748b" strokeWidth="2.5" />
          </g>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="TERASA BERAT KARENA MERASA SUDAH DEKAT"
          line1="Mengucapkan maaf & terima kasih ke keluarga terasa canggung"
          line2="Kita menganggap mereka pasti mengerti meski tanpa terucap"
          line3="Dua kata sederhana pun tersimpan dalam diam"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: HATI ORANG TERDEKAT JUSTRU MEMAKLUMI DALAM DIAM
// ----------------------------------------------------------------------------
const Scene5SilentUnderstandingHome: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <FamilyHomeInteriorBackdrop clockText="21:30" nightRain={true} />
      </svg>

      {/* Elderly Mother Sitting Quietly Alone Waiting by Night Dining Table */}
      <div style={{ position: "absolute", left: 415, top: 1045 }}>
        <DedaunCharacter role="nenek" scale={0.72} facing="left" action="idle" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={245}
          width={590}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#d97706"
        >
          {/* Covered Dinner Dish & Cold Tea Cup Relative to Table (245, 1435) */}
          <g>
            <path d="M 195 -8 Q 285 -62 375 -8 Z" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
            <circle cx="285" cy="-42" r="8" fill="#ea580c" />
            <rect x="425" y="-38" width="32" height="38" rx="6" fill="#e2e8f0" stroke="#475569" strokeWidth="2.5" />
          </g>
        </DedaunForegroundDesk>

        <g transform="translate(540, 985)">
          <rect x="-195" y="-32" width="390" height="54" rx="16" fill="#fef2f2" stroke="#e11d48" strokeWidth="3" />
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#881337">
            “Nggak apa-apa, yang penting kamu sehat di rumah...”
          </text>
        </g>

        <DedaunTopInfoCard
          title="KELUARGA MEMAKLUMI KARENA MENYAYANGI"
          line1="Hati terdekat justru paling sering memaklumi salah kita diam-diam"
          line2="Bukan berarti mereka tidak ingin dihargai dengan kata lembut"
          line3="Mereka hanya tulus menyayangi tanpa syarat"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: BERI KATA "MAAF" & "TERIMA KASIH" YANG TULUS UNTUK KELUARGA
// ----------------------------------------------------------------------------
const Scene6WarmFamilyGratitude: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <FamilyHomeInteriorBackdrop clockText="21:45" warmReunion={true} />
      </svg>

      {/* Warm Sincere Reconciliation With Mother & Spouse at Home */}
      <div style={{ position: "absolute", left: 215, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 565, top: 1075 }}>
        <DedaunCharacter role="nenek" scale={0.68} facing="left" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 735, top: 1075 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform="translate(515, 985)">
          <rect x="-245" y="-36" width="490" height="62" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3.5" />
          <text x="0" y="-2" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#713f12">
            “Maaf ya Bu tadi aku ketus... Terima kasih selalu sabar!”
          </text>
        </g>

        <DedaunTopInfoCard
          title="HADIAHKAN KELEMBUTAN UNTUK KELUARGA"
          line1="Jangan simpan kata maaf & terima kasih hanya bagi orang asing"
          line2="Sampaikan dengan tulus kepada orang tua & keluarga tercinta"
          line3="Refleksi Negeri Dongeng • Hangatkan Rumah Hari Ini"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const MaafTerimaKasihExplainer: React.FC = () => {
  const words = subtitleData.words as WordCue[];

  return (
    <DedaunSceneShell
      narrationFile="audio/maaf_terima_kasih_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="NEGERI DONGENG"
      badgeTitle="MAAF & TERIMA KASIH DI RUMAH"
      bgmVolume={0.14}
      sfxLayer={
        <>
          <VehicleSfxCue from={45} durationInFrames={115} kind="car_pass" volume={0.16} />
          <SceneSfxCue from={1075} durationInFrames={50} sfx="stamp" volume={0.22} />
          <SceneSfxCue from={1385} durationInFrames={310} sfx="rain" volume={0.12} />
          <SceneSfxCue from={1765} durationInFrames={55} sfx="stamp" volume={0.22} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1PoliteAtShop />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2PoliteAtOffice />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3ColdArrivalHome />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4HeavyWordsAtTable />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5SilentUnderstandingHome />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6WarmFamilyGratitude />
      </Sequence>
    </DedaunSceneShell>
  );
};
