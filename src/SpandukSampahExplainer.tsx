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
import subtitleData from "../content/spanduk-sampah/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 325; // 0..325
const SCENE_2_START = 325;
const SCENE_2_DUR = 326; // 325..651
const SCENE_3_START = 651;
const SCENE_3_DUR = 290; // 651..941
const SCENE_4_START = 941;
const SCENE_4_DUR = 370; // 941..1311
const SCENE_5_START = 1311;
const SCENE_5_DUR = 320; // 1311..1631
const SCENE_6_START = 1631;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1631..2021

// ----------------------------------------------------------------------------
// SHARED URBAN RIVERSIDE STREET CORNER BACKDROP + OPTIONAL TRASH PILE & BANNER
// ----------------------------------------------------------------------------
const CanalCornerBackdrop: React.FC<{
  rainy?: boolean;
  cleanMorning?: boolean;
  bannerSubtitle?: string;
  bagCount?: number;
  showBanner?: boolean;
}> = ({
  rainy = false,
  cleanMorning = false,
  bannerSubtitle = "DILARANG BUANG SAMPAH DI SINI!",
  bagCount = 7,
  showBanner = true,
}) => {
  const frame = useCurrentFrame();
  const riverFlow = (frame * 1.4) % 90;

  const trashBags = [
    { cx: 195, cy: 1372, r: 30, col: "#1e293b" },
    { cx: 250, cy: 1374, r: 28, col: "#0284c7" },
    { cx: 310, cy: 1370, r: 32, col: "#1e293b" },
    { cx: 368, cy: 1374, r: 28, col: "#dc2626" },
    { cx: 425, cy: 1372, r: 30, col: "#1e293b" },
    { cx: 230, cy: 1335, r: 26, col: "#15803d" },
    { cx: 285, cy: 1330, r: 29, col: "#0f172a" },
    { cx: 345, cy: 1334, r: 26, col: "#ca8a04" },
    { cx: 270, cy: 1295, r: 25, col: "#1e293b" },
    { cx: 325, cy: 1296, r: 24, col: "#0284c7" },
  ];

  return (
    <g>
      <defs>
        <linearGradient id={`spSky-${rainy ? "r" : cleanMorning ? "c" : "d"}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={rainy ? "#64748b" : "#bae6fd"} />
          <stop offset="100%" stopColor={rainy ? "#94a3b8" : "#fef9c3"} />
        </linearGradient>
      </defs>

      <rect
        x="0"
        y="0"
        width="1080"
        height="1420"
        fill={`url(#spSky-${rainy ? "r" : cleanMorning ? "c" : "d"})`}
      />

      {/* Sun in Clear Morning */}
      {!rainy && (
        <g>
          <circle cx="885" cy="520" r="80" fill="rgba(254, 240, 138, 0.4)" />
          <circle cx="885" cy="520" r="46" fill="#fef08a" />
        </g>
      )}

      {/* Urban Canal Water & Concrete Embankment Retaining Wall Behind Sidewalk */}
      <rect x="0" y="1225" width="1080" height="165" fill="#0284c7" opacity="0.72" />
      <line
        x1="20"
        y1="1265"
        x2="1060"
        y2="1265"
        stroke="#bae6fd"
        strokeWidth="3"
        strokeDasharray="24 28"
        strokeDashoffset={-riverFlow}
        opacity="0.6"
      />
      {/* Canal Safety Railing */}
      <rect x="0" y="1310" width="1080" height="78" fill="#cbd5e1" stroke="#475569" strokeWidth="3.5" />
      <line x1="0" y1="1275" x2="1080" y2="1275" stroke="#15803d" strokeWidth="6" />
      {Array.from({ length: 10 }).map((_, idx) => (
        <line key={idx} x1={55 + idx * 110} y1="1275" x2={55 + idx * 110} y2="1310" stroke="#15803d" strokeWidth="5" />
      ))}

      {/* Roadside Banner Stretched Between Steel Posts ("DILARANG BUANG SAMPAH!") */}
      {showBanner && (
        <g transform="translate(85, 1025)">
          <rect x="0" y="0" width="12" height="360" fill="#475569" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="455" y="0" width="12" height="360" fill="#475569" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="8" y="16" width="450" height="112" rx="8" fill="#fef08a" stroke="#dc2626" strokeWidth="5" />
          <rect x="8" y="16" width="450" height="36" rx="4" fill="#dc2626" />
          <text x="233" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#ffffff">
            PERINGATAN TEGAS!
          </text>
          <text x="233" y="84" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#991b1b">
            {bannerSubtitle}
          </text>
          <text x="233" y="112" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#1e293b">
            MELANGGAR KENA DENDA!
          </text>
        </g>
      )}

      {/* Paved Sidewalk Curb & City Roadway */}
      <rect x="0" y="1385" width="1080" height="65" fill="#e2e8f0" stroke="#64748b" strokeWidth="3" />
      <rect x="0" y="1445" width="1080" height="24" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
      {Array.from({ length: 9 }).map((_, idx) => (
        <rect key={idx} x={idx * 120} y="1445" width="60" height="24" fill="#0f172a" />
      ))}
      <rect x="0" y="1469" width="1080" height="451" fill="#334155" />
      <line x1="0" y1="1595" x2="1080" y2="1595" stroke="#fef08a" strokeWidth="5" strokeDasharray="34 26" opacity="0.65" />

      {/* Trash Pile Directly Underneath Banner Signposts! */}
      {bagCount > 0 && (
        <g>
          {trashBags.slice(0, bagCount).map((b, idx) => (
            <g key={`bag-${idx}`} transform={`translate(${b.cx}, ${b.cy})`}>
              <ellipse cx="0" cy="6" rx={b.r} ry={b.r * 0.72} fill={b.col} stroke="#0f172a" strokeWidth="3" />
              <polygon points="-8,-14 8,-14 4,-22 -4,-22" fill={b.col} stroke="#0f172a" strokeWidth="2" />
            </g>
          ))}
          {/* Buzzing Flies circling Trash Heap */}
          {[0, 1, 2].map((fIdx) => (
            <circle
              key={`fly-${fIdx}`}
              cx={260 + Math.sin(frame * 0.25 + fIdx * 2) * 55}
              cy={1275 + Math.cos(frame * 0.3 + fIdx * 2) * 20}
              r="3.5"
              fill="#0f172a"
            />
          ))}
        </g>
      )}

      {/* Rain Overlay When Rainy */}
      {rainy && (
        <g opacity="0.55">
          {Array.from({ length: 18 }).map((_, idx) => {
            const rx = ((idx * 65 + frame * 5) % 1140) - 30;
            const ry = ((idx * 110 + frame * 18) % 1500) + 180;
            return <line key={idx} x1={rx} y1={ry} x2={rx - 14} y2={ry + 42} stroke="#e0f2fe" strokeWidth="3" />;
          })}
        </g>
      )}
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: SUDUT JALAN PINGGIR KALI — SPANDUK LARANGAN VS TUMPUKAN SAMPAH
// ----------------------------------------------------------------------------
const Scene1IronicBannerCorner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed pop-in so CoverBadge frames 0..57 remain clean sky
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const busX = interpolate(frame, [20, 270], [-360, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [20, 270], [0, 900], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <CanalCornerBackdrop bagCount={8} />
      </svg>

      {/* Disgusted Resident Holding Nose Right Beside Trash Heap */}
      <div style={{ position: "absolute", left: 685, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" scale={0.68} facing="left" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForwardBus
          x={busX}
          y={1495}
          wheelRot={wheelRot}
          bodyFill="#0284c7"
          bannerText="SUDUT JALAN KOTA"
        />

        <g opacity={interpolate(frame, [56, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <DedaunTopInfoCard
            title="IRONI DI SUDUT PINGGIR KALI"
            line1="Spanduk dilarang buang sampah terpasang sangat besar"
            line2="Namun tepat di bawahnya kantong plastik justru menggunung"
            line3="Pemandangan Harian • Realita Sudut Kota"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: ANCAMAN DENDA JUTAAN RUPIAH YANG TERABAIKAN TIAP HARI
// ----------------------------------------------------------------------------
const Scene2IgnoredFineWarning: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const dynamicBags = Math.min(10, Math.floor(interpolate(frame, [0, 240], [3, 10], { extrapolateRight: "clamp" })));

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <CanalCornerBackdrop
          bannerSubtitle="DENDA HINGGA RP 5 JUTA!"
          bagCount={dynamicBags}
        />
      </svg>

      <div style={{ position: "absolute", left: 695, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="left" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform="translate(765, 1020)">
          <rect x="-135" y="-24" width="270" height="44" rx="16" fill="#fef2f2" stroke="#dc2626" strokeWidth="3" />
          <text x="0" y="4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#991b1b">
            “Kok malah nambah terus ya?!”
          </text>
        </g>

        <DedaunTopInfoCard
          title="ANCAMAN DENDA TAK MEMBUAT TAKUT"
          line1="Tulisan kena denda terpampang mencolok di tiang besi"
          line2="Tapi tumpukan plastik di bawahnya bertambah hari demi hari"
          line3="Spanduk Ancaman • Tanpa Pengawasan Nyata"
          bgColor="rgba(254, 242, 242, 0.96)"
          strokeColor="#dc2626"
          titleColor="#991b1b"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: SISI WARGA — MENITIP KANTONG SAMPAH SAMBIL NAIK MOTOR PAGI
// ----------------------------------------------------------------------------
const Scene3MotorbikeTossHabit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const scooterX = interpolate(frame, [15, 250], [-180, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [15, 250], [0, 920], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <CanalCornerBackdrop bagCount={9} />
      </svg>

      {/* Observing Neighbor Shaking Head */}
      <div style={{ position: "absolute", left: 705, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="left" action="shocked" hideProps />
      </div>

      {/* Forward Commuter Scooter Tossing Bag While Riding Left-to-Right */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform={`translate(${scooterX}, 1465)`}>
          <ellipse cx="95" cy="142" rx="85" ry="11" fill="rgba(15, 23, 42, 0.42)" />
          <g transform={`translate(42, 114) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="26" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
          </g>
          <g transform={`translate(154, 114) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="26" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
          </g>
          <path d="M 28 84 L 74 84 L 98 104 L 138 104 L 146 50 L 168 54 L 172 110 L 32 112 Z" fill="#dc2626" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="162" y="58" width="14" height="14" rx="4" fill="#fef08a" />
        </g>

        <DedaunTopInfoCard
          title="KEBIASAAN IKUT-IKUTAN WARGA"
          line1="Berpikir tak apa nitip satu kantong di atas tumpukan lama"
          line2="Menaruh sampah sambil melaju motor pagi tanpa rasa sungkan"
          line3="Sisi Disiplin • Efek Kaca Pecah Lingkungan"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: SISI PENGELOLA — LEBIH MUDAH PASANG SPANDUK DARIPADA SEDIAKAN TPS
// ----------------------------------------------------------------------------
const Scene4MoreBannersFewerBins: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <CanalCornerBackdrop showBanner={false} bagCount={0} />
      </svg>

      {/* Confused Resident Holding Trash Bag Looking for Public Bin on Empty Curb */}
      <div style={{ position: "absolute", left: 105, top: 1075 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.68} facing="right" action="shocked" hideProps />
      </div>

      {/* Regional Official Behind Counter Stamping New Banners Instead of Bins (tableY=1435, top=1045) */}
      <div style={{ position: "absolute", left: 660, top: 1045 }}>
        <DedaunCharacter role="pejabat" scale={0.72} facing="left" action="proud" />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={505}
          width={520}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#b45309"
        >
          {/* Stack of Rolled Yellow Warning Banners */}
          <rect x="65" y="-44" width="175" height="44" rx="6" fill="#fef08a" stroke="#dc2626" strokeWidth="3.5" />
          <text x="152" y="-16" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#991b1b">
            STOK SPANDUK BARU
          </text>
          <text x="260" y="112" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#fef08a">
            LEBIH PRAKTIS PASANG SPANDUK
          </text>
          <text x="260" y="142" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#fca5a5">
            DARIPADA SEDIAKAN BAK SAMPAH
          </text>
        </DedaunForegroundDesk>

        <g transform="translate(260, 1020)">
          <rect x="-135" y="-24" width="270" height="44" rx="16" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
          <text x="0" y="4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#0369a1">
            “TPS resminya sebelah mana?”
          </text>
        </g>

        <DedaunTopInfoCard
          title="MINIMNYA FASILITAS TPS LAYAK"
          line1="Warga sering bingung mencari kontainer pembuangan sementara"
          line2="Memasang spanduk lebih praktis daripada menyediakan bak terangkut"
          line3="Sisi Pengelola • Saling Tunggu Antara Warga & Wilayah"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: DAMPAK GOT TERSUMBAT HUJAN & BEBAN GANDA PETUGAS KEBERSIHAN
// ----------------------------------------------------------------------------
const Scene5CloggedDrainAndSanitationLoad: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const cartPush = interpolate(frame, [0, SCENE_5_DUR], [85, 345], {
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [0, SCENE_5_DUR], [0, 480], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <CanalCornerBackdrop rainy bagCount={6} />
        {/* Overflowing Clogged Drain Grate along Road Edge */}
        <rect x="645" y="1445" width="165" height="28" fill="#78350f" stroke="#0f172a" strokeWidth="3" />
        <text x="727" y="1430" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#fef08a">
          GOT TERSUMBAT! ⚠
        </text>
      </svg>

      {/* Hard-Working Sanitation Officer Pushing Green Waste Cart Forward */}
      <div style={{ position: "absolute", left: cartPush, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="right" action="carry_walk" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform={`translate(${cartPush + 165}, 1375)`}>
          <path d="M 0 55 L 25 55 L 25 128 L 165 128 L 178 44 L 25 44" fill="none" stroke="#0f172a" strokeWidth="6" />
          <polygon points="25,44 178,44 165,128 25,128" fill="#16a34a" stroke="#0f172a" strokeWidth="4" />
          <text x="100" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#ffffff">
            KEBERSIHAN
          </text>
          <g transform={`translate(52, 134) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="24" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
          </g>
          <g transform={`translate(145, 134) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="24" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
          </g>
        </g>

        <DedaunTopInfoCard
          title="GOT TERSUMBAT & KERJA GANDA PETUGAS"
          line1="Lingkungan menanggung bau menyengat serta got mampet saat hujan"
          line2="Petugas kebersihan harus bekerja dua kali lipat di sudut yang sama"
          line3="Dampak Bersama • Akibat Saling Menunggu"
          bgColor="rgba(241, 245, 249, 0.96)"
          strokeColor="#0284c7"
          titleColor="#0c4a6e"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: SOLUSI NYATA — KONTAINER TERPILAH LAYAK & DISIPLIN BERSAMA
// ----------------------------------------------------------------------------
const Scene6SortedBinsAndDiscipline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const busX = interpolate(frame, [20, 290], [-360, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [20, 290], [0, 920], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <CanalCornerBackdrop cleanMorning showBanner={false} bagCount={0} />

        {/* Clean 3-Color Municipal Waste Bins (Organik, Anorganik, B3) */}
        {[
          { x: 355, col: "#16a34a", label: "ORGANIK" },
          { x: 465, col: "#eab308", label: "ANORGANIK" },
          { x: 575, col: "#dc2626", label: "RESIDU" },
        ].map((bin) => (
          <g key={bin.label} transform={`translate(${bin.x}, 1265)`}>
            <rect x="0" y="18" width="88" height="104" rx="8" fill={bin.col} stroke="#0f172a" strokeWidth="4" />
            <rect x="-4" y="0" width="96" height="22" rx="6" fill="#334155" stroke="#0f172a" strokeWidth="3.5" />
            <text x="44" y="75" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="900" fill="#ffffff">
              {bin.label}
            </text>
          </g>
        ))}
      </svg>

      {/* Disciplined Citizen Dropping Waste Properly & Smiling Sanitation Worker */}
      <div style={{ position: "absolute", left: 145, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 735, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      {/* Morning City Cleanliness Shuttle + Z-Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForwardBus
          x={busX}
          y={1495}
          wheelRot={wheelRot}
          bodyFill="#15803d"
          bannerText="FASILITAS LAYAK + DISIPLIN"
        />

        <DedaunTopInfoCard
          title="BERSIH BERATURAN BUKAN SEKADAR SPANDUK"
          line1="Kota bersih saat fasilitas TPS layak disediakan secara rutin"
          line2="Dan warga memiliki disiplin membuang sampah pada tempatnya"
          line3="Sentilan Realita Sosial & Kesadaran Publik • Negeri Dongeng"
          bgColor="rgba(240, 253, 244, 0.96)"
          strokeColor="#16a34a"
          titleColor="#14532d"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN COMPOSITION
// ----------------------------------------------------------------------------
export const SpandukSampahExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <VehicleSfxCue from={35} kind="car_pass" durationInFrames={95} volume={0.38} />
      <SceneSfxCue from={355} sfx="stamp" durationInFrames={55} volume={0.48} />
      <VehicleSfxCue from={685} kind="motorcycle" durationInFrames={95} volume={0.42} />
      <VehicleSfxCue from={765} kind="horn" durationInFrames={55} volume={0.3} />
      <SceneSfxCue from={1000} sfx="stamp" durationInFrames={55} volume={0.46} />
      <SceneSfxCue from={1345} sfx="rain" durationInFrames={140} volume={0.2} />
      <SceneSfxCue from={1435} sfx="construction" durationInFrames={100} volume={0.3} />
      <VehicleSfxCue from={1665} kind="car_pass" durationInFrames={95} volume={0.38} />
    </>
  );

  return (
    <DedaunSceneShell
      narrationFile="audio/spanduk_sampah_narasi.mp3"
      subtitleWords={subtitleData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="KESADARAN PUBLIK & SOSIAL"
      badgeTitle="SPANDUK DILARANG BUANG"
      bgmVolume={0.14}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1IronicBannerCorner />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2IgnoredFineWarning />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3MotorbikeTossHabit />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4MoreBannersFewerBins />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5CloggedDrainAndSanitationLoad />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6SortedBinsAndDiscipline />
      </Sequence>
    </DedaunSceneShell>
  );
};
