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
import subtitleData from "../content/proyek-trotoar-akhir-tahun/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 359; // 0..359
const SCENE_2_START = 359;
const SCENE_2_DUR = 365; // 359..724
const SCENE_3_START = 724;
const SCENE_3_DUR = 363; // 724..1087
const SCENE_4_START = 1087;
const SCENE_4_DUR = 340; // 1087..1427
const SCENE_5_START = 1427;
const SCENE_5_DUR = 390; // 1427..1817
const SCENE_6_START = 1817;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1817..2182

// ----------------------------------------------------------------------------
// SHARED CITY STREET, HEALTHY SIDEWALK & DRAINAGE BACKDROP
// ----------------------------------------------------------------------------
const CitySidewalkAvenueBackdrop: React.FC<{
  tornUpMode?: boolean;
  lateYearBanner?: boolean;
  frameOffset?: number;
}> = ({ tornUpMode = false, lateYearBanner = false, frameOffset = 0 }) => {
  const frame = useCurrentFrame();
  const waterShift = ((frame + frameOffset) * 2.5) % 60;

  return (
    <g>
      <defs>
        <linearGradient id="ptSkyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tornUpMode ? "#60a5fa" : "#38bdf8"} />
          <stop offset="100%" stopColor={tornUpMode ? "#fde68a" : "#fef9c3"} />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect x="0" y="0" width="1080" height="1450" fill="url(#ptSkyGrad)" />

      {/* Warm Morning Sun */}
      <circle cx="905" cy="520" r="68" fill="rgba(254, 240, 138, 0.45)" />
      <circle cx="905" cy="520" r="40" fill="#fef08a" />

      {/* Neighborhood Shopfronts & Street Trees */}
      <g>
        {/* Left Bakery Shop */}
        <rect x="25" y="905" width="320" height="450" fill="#fef3c7" stroke="#78350f" strokeWidth="4" />
        <polygon points="10,905 360,905 335,840 35,840" fill="#d97706" stroke="#78350f" strokeWidth="4" />
        <rect x="52" y="965" width="266" height="54" rx="6" fill="#43604f" stroke="#1e293b" strokeWidth="3" />
        <text x="185" y="999" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fef08a">
          TOKO ROTI HARAPAN
        </text>
        <rect x="65" y="1065" width="120" height="160" rx="6" fill="#bae6fd" stroke="#78350f" strokeWidth="4" />
        <rect x="208" y="1065" width="95" height="290" fill="#78350f" stroke="#451a03" strokeWidth="4" />

        {/* Right City Mini-Market */}
        <rect x="715" y="885" width="340" height="470" fill="#f1f5f9" stroke="#475569" strokeWidth="4" />
        <polygon points="700,885 1068,885 1045,820 722,820" fill="#0284c7" stroke="#0c4a6e" strokeWidth="4" />
        <rect x="742" y="950" width="286" height="54" rx="6" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
        <text x="885" y="984" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#facc15">
          APOTEK &amp; WARUNG SEHAT
        </text>
        <rect x="755" y="1048" width="145" height="165" rx="6" fill="#e0f2fe" stroke="#334155" strokeWidth="4" />
        <rect x="920" y="1055" width="98" height="300" fill="#334155" stroke="#1e293b" strokeWidth="4" />

        {/* Shade Trees Between Buildings */}
        <rect x="422" y="1140" width="24" height="215" fill="#78350f" />
        <circle cx="434" cy="1085" r="78" fill="#16a34a" />
        <circle cx="388" cy="1115" r="54" fill="#15803d" />
        <circle cx="482" cy="1115" r="54" fill="#22c55e" />

        <rect x="615" y="1155" width="22" height="200" fill="#78350f" />
        <circle cx="626" cy="1105" r="68" fill="#22c55e" />
        <circle cx="585" cy="1132" r="46" fill="#16a34a" />
      </g>

      {/* Street Municipal Lamp & Optional November-December Project Banner */}
      <g transform="translate(532, 740)">
        <rect x="-7" y="0" width="14" height="615" fill="#334155" />
        <rect x="-32" y="0" width="64" height="14" rx="5" fill="#1e293b" />
        {lateYearBanner && (
          <g transform="translate(-185, 62)">
            <rect x="0" y="0" width="370" height="86" rx="10" fill="#fef3c7" stroke="#dc2626" strokeWidth="4.5" />
            <text x="185" y="36" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#b91c1c">
              DESEMBER: TUTUP BUKU
            </text>
            <text x="185" y="64" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#1e293b">
              PROYEK PENATAAN TROTOAR KILAT
            </text>
          </g>
        )}
      </g>

      {/* Healthy Sidewalk Surface (Y = 1355..1470) with Tactile Yellow Guide Blocks */}
      <rect x="0" y="1355" width="1080" height="115" fill="#d6d3d1" stroke="#78716c" strokeWidth="3" />
      {/* Clean Sidewalk Tile Grid */}
      {Array.from({ length: 18 }, (_, i) => (
        <line
          key={`tile-v-${i}`}
          x1={i * 60}
          y1="1355"
          x2={i * 60 - 20}
          y2="1470"
          stroke="#a8a29e"
          strokeWidth="2.5"
        />
      ))}
      <line x1="0" y1="1392" x2="1080" y2="1392" stroke="#a8a29e" strokeWidth="2.5" />
      {/* Yellow Tactile Guide Blocks (Broken if tornUpMode) */}
      {Array.from({ length: 14 }, (_, i) => {
        if (tornUpMode && i >= 4 && i <= 10) return null;
        return (
          <rect
            key={`tactile-${i}`}
            x={i * 78 + 8}
            y="1410"
            width="64"
            height="24"
            rx="3"
            fill="#facc15"
            stroke="#ca8a04"
            strokeWidth="2"
          />
        );
      })}

      {/* Exposed Cracked Rubble Strip in tornUpMode */}
      {tornUpMode && (
        <g>
          <rect x="315" y="1382" width="535" height="86" fill="#78716c" stroke="#44403c" strokeWidth="3" />
          <polygon points="340,1455 395,1418 448,1462" fill="#e7e5e4" stroke="#57534e" strokeWidth="2" />
          <polygon points="465,1452 525,1425 568,1458" fill="#fde047" stroke="#a16207" strokeWidth="2" />
          <polygon points="620,1460 688,1415 745,1455" fill="#d6d3d1" stroke="#57534e" strokeWidth="2" />
        </g>
      )}

      {/* Black-White Striped Curb (Kanstin) Y = 1470..1492 */}
      <rect x="0" y="1470" width="1080" height="22" fill="#f8fafc" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={`curb-${i}`} x={i * 96} y="1470" width="48" height="22" fill="#1e293b" />
      ))}

      {/* Gutter Drainage Channel & Flowing Clear Water Cutaway Y = 1492..1518 */}
      <rect x="0" y="1492" width="1080" height="26" fill="#0369a1" />
      {Array.from({ length: 18 }, (_, i) => (
        <ellipse
          key={`flow-${i}`}
          cx={(i * 65 + waterShift) % 1080}
          cy="1505"
          rx="18"
          ry="4"
          fill="#bae6fd"
          opacity="0.78"
        />
      ))}
      {/* Cast-Iron Drain Grates Over Clean Channel */}
      {[120, 440, 760].map((gx, i) => (
        <g key={`grate-${i}`} transform={`translate(${gx}, 1492)`}>
          <rect x="0" y="0" width="140" height="26" fill="none" stroke="#1e293b" strokeWidth="4" />
          {[22, 46, 70, 94, 118].map((bx, j) => (
            <line key={`gb-${i}-${j}`} x1={bx} y1="0" x2={bx} y2="26" stroke="#334155" strokeWidth="5" />
          ))}
        </g>
      ))}

      {/* Smooth City Asphalt Road (Y = 1518..1920) */}
      <rect x="0" y="1518" width="1080" height="402" fill="#334155" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect
          key={`road-ln-${i}`}
          x={i * 145 + 15}
          y="1700"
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
// SCENE 1: TROTOAR KOTA MASIH MULUS, RATA & SALURAN LANCAR
// ----------------------------------------------------------------------------
const Scene1HealthySidewalk: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed card pop-in until frame 58 so CoverBadge docking space remains clean
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const busX = interpolate(frame, [10, 340], [-360, 1180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [10, 340], [0, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const walkerX = interpolate(frame, [0, 359], [160, 295], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <CitySidewalkAvenueBackdrop tornUpMode={false} lateYearBanner={false} />
      </svg>

      {/* Pedestrians Safely Strolling on Smooth Sidewalk (top=1035 aligns feet at ~1455) */}
      <div style={{ position: "absolute", left: walkerX, top: 1020 }}>
        <DedaunCharacter role="murid" scale={0.66} facing="right" action="walk" hideProps />
      </div>
      <div style={{ position: "absolute", left: 735, top: 1020 }}>
        <DedaunCharacter role="ibu_warung" scale={0.66} facing="left" action="idle" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Clean Condition Street Signpost */}
        <g transform="translate(532, 1265)">
          <rect x="-5" y="0" width="10" height="105" fill="#475569" />
          <rect x="-120" y="-56" width="240" height="58" rx="10" fill="#ecfdf5" stroke="#16a34a" strokeWidth="3.5" />
          <text x="0" y="-31" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#15803d">
            TROTOAR &amp; DRAINASE ✓
          </text>
          <text x="0" y="-11" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#334155">
            Masih Kokoh &amp; Bebas Genangan
          </text>
        </g>

        <DedaunForwardBus
          x={busX}
          y={1518}
          wheelRot={wheelRot}
          bodyFill="#0284c7"
          bannerText="JALUR KOTA LANCAR ✨"
        />

        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <DedaunTopInfoCard
            title="TROTOAR KOTA MASIH MULUS & LAYAK"
            line1="Ubin pejalan kaki masih rata, rapi, tanpa satu pun retak"
            line2="Saluran air di tepi jalan mengalir lancar dan bersih"
            line3="Sentilan Realita Sosial & Birokrasi"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: MENJELANG NOVEMBER–DESEMBER MENDADAK DIPAGARI & DIBOR ULANG
// ----------------------------------------------------------------------------
const Scene2SuddenBarricade: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Jackhammer high-frequency vibration & flashing rotary beacon
  const hammerJoltY = Math.sin(frame * 1.9) * 5;
  const hammerJoltX = Math.cos(frame * 2.3) * 2.5;
  const beaconGlow = 0.45 + 0.55 * Math.abs(Math.sin(frame * 0.25));

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <CitySidewalkAvenueBackdrop tornUpMode={true} lateYearBanner={true} />

        {/* Corrugated Zinc Construction Fence Behind Workers */}
        <g transform="translate(290, 1215)">
          <rect x="0" y="0" width="590" height="170" fill="#94a3b8" stroke="#334155" strokeWidth="4" />
          {Array.from({ length: 19 }, (_, i) => (
            <line key={`zn-${i}`} x1={i * 31} y1="0" x2={i * 31} y2="170" stroke="#64748b" strokeWidth="2.5" />
          ))}
          <rect x="135" y="42" width="320" height="62" rx="8" fill="#fef08a" stroke="#dc2626" strokeWidth="4" />
          <text x="295" y="70" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#b91c1c">
            ⚠ PENUTUPAN TROTOAR AKHIR TAHUN
          </text>
          <text x="295" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#1e293b">
            TARGET RAMPUNG: 31 DESEMBER
          </text>
        </g>
      </svg>

      {/* Bewildered Pedestrian Forced Near Edge vs Worker Operating Jackhammer vs Supervisor */}
      <div style={{ position: "absolute", left: 65, top: 1030 }}>
        <DedaunCharacter role="guru_honorer" scale={0.65} facing="right" action="shocked" hideProps />
      </div>
      <div style={{ position: "absolute", left: 410, top: 1025 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.67} facing="right" action="walk" hideProps />
      </div>
      <div style={{ position: "absolute", left: 745, top: 1020 }}>
        <DedaunCharacter role="pejabat" scale={0.67} facing="left" action="proud" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Pneumatic Jackhammer Breaking Good Ceramic Tiles + Flying Debris */}
        <g transform={`translate(${548 + hammerJoltX}, ${1265 + hammerJoltY})`}>
          <rect x="-16" y="0" width="32" height="18" rx="4" fill="#ea580c" stroke="#1e293b" strokeWidth="3" />
          <rect x="-12" y="18" width="24" height="68" rx="5" fill="#facc15" stroke="#1e293b" strokeWidth="3.5" />
          <polygon points="-5,86 5,86 0,148" fill="#64748b" stroke="#1e293b" strokeWidth="2.5" />
          {/* Flying Tile Chips */}
          <circle cx={-18 - ((frame * 3) % 24)} cy={145 - ((frame * 2) % 18)} r="4" fill="#fde047" />
          <circle cx={20 + ((frame * 4) % 28)} cy={142 - ((frame * 2.5) % 20)} r="5" fill="#d6d3d1" />
        </g>

        {/* Orange Striped Barricades & Flashing Rotary Beacon Along Curb */}
        {[245, 595, 865].map((cx, idx) => (
          <g key={`cone-${idx}`} transform={`translate(${cx}, 1425)`}>
            <polygon points="-24,48 24,48 9,-12 -9,-12" fill="#f97316" stroke="#7c2d12" strokeWidth="3" />
            <rect x="-13" y="8" width="26" height="12" fill="#ffffff" />
            <rect x="-28" y="46" width="56" height="10" rx="3" fill="#334155" />
          </g>
        ))}
        <g transform="translate(880, 1185)">
          <circle cx="0" cy="0" r="24" fill={`rgba(239, 68, 68, ${beaconGlow * 0.45})`} />
          <rect x="-10" y="-12" width="20" height="24" rx="8" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.5" />
        </g>

        {/* Speech Bubble from Bewildered Citizen */}
        <g transform="translate(260, 960)">
          <rect x="-200" y="-32" width="400" height="58" rx="14" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#713f12">
            “Lho, keramik ini kan baru dipasang dan
          </text>
          <text x="0" y="15" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#713f12">
            masih mulus?! Kenapa dibongkar lagi?”
          </text>
        </g>

        <DedaunTopInfoCard
          title="NOV–DES MENDADAK DIPAGARI PROYEK"
          line1="Tanpa ada kerusakan berarti, pagar seng & kerucut mendadak dipasang"
          line2="Deru bor beton menghancurkan trotoar rapi demi proyek akhir tahun"
          line3="Jadwal wajib tuntas sebelum tutup tahun anggaran"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: BONGKAR UBIN UTUH & PASANG ULANG DEMI SERAPAN ANGGARAN
// ----------------------------------------------------------------------------
const Scene3UnpackingGoodPaving: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const pryLift = interpolate(Math.sin(frame * 0.16), [-1, 1], [0, -14]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <CitySidewalkAvenueBackdrop tornUpMode={true} lateYearBanner={true} />

        {/* Municipal Budget Absorption Project Signboard */}
        <g transform="translate(290, 995)">
          <rect x="45" y="135" width="12" height="230" fill="#475569" />
          <rect x="445" y="135" width="12" height="230" fill="#475569" />
          <rect x="0" y="0" width="500" height="140" rx="10" fill="#fef9c3" stroke="#ca8a04" strokeWidth="4.5" />
          <text x="250" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#92400e">
            PROYEK PENGGANTIAN UBIN TAHAP IV
          </text>
          <text x="250" y="72" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#1e293b">
            Alasan: Menghabiskan Sisa Serapan Anggaran
          </text>
          <rect x="75" y="90" width="350" height="32" rx="6" fill="#dc2626" />
          <text x="250" y="111" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#ffffff">
            PENYERAPAN HARUS 100% SEBELUM 31 DES
          </text>
        </g>
      </svg>

      {/* Worker Lifting Healthy Intact Tiles + Official Monitoring Wristwatch & Folder */}
      <div style={{ position: "absolute", left: 265, top: 1020 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="right" action="carry_walk" hideProps />
      </div>
      <div style={{ position: "absolute", left: 725, top: 1020 }}>
        <DedaunCharacter role="pejabat" scale={0.68} facing="left" action="idle" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Left Stack: Intact Old Ceramic Tiles Marked Still Good */}
        <g transform={`translate(75, ${1315 + pryLift})`}>
          {[0, 1, 2, 3].map((t) => (
            <rect
              key={`old-t-${t}`}
              x="0"
              y={t * 18}
              width="155"
              height="16"
              rx="2"
              fill="#e7e5e4"
              stroke="#57534e"
              strokeWidth="2.5"
            />
          ))}
          <rect x="-10" y="-44" width="175" height="36" rx="6" fill="#ecfdf5" stroke="#16a34a" strokeWidth="2.5" />
          <text x="77" y="-21" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#15803d">
            UBIN LAMA UTUH 95% ✓
          </text>
        </g>

        {/* Right Stack: Virtually Identical Replacement Tiles Poured Next to Rubble */}
        <g transform="translate(835, 1315)">
          {[0, 1, 2, 3].map((t) => (
            <rect
              key={`new-t-${t}`}
              x="0"
              y={t * 18}
              width="165"
              height="16"
              rx="2"
              fill="#f5f5f4"
              stroke="#0284c7"
              strokeWidth="2.5"
            />
          ))}
          <rect x="-12" y="-44" width="188" height="36" rx="6" fill="#eff6ff" stroke="#0284c7" strokeWidth="2.5" />
          <text x="82" y="-21" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#0369a1">
            UBIN BARU (SERUPA!)
          </text>
        </g>

        <DedaunTopInfoCard
          title="UBIN BARU SETAHUN DIBONGKAR ULANG"
          line1="Bongkar bukan karena lapuk, melainkan mengejar tutup buku anggaran"
          line2="Keramik mulus dibuang, lalu diganti ubin yang nyaris persis sama"
          line3="Semua demi angka laporan serapan belanja 100%"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: MEJA BIROKRASI — ANGGARAN TERSISA DIANGGAP GAGAL & DIPOTONG
// ----------------------------------------------------------------------------
const Scene4BureaucracyBudgetLogic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  // Animated red stamp descending firmly at frame 95..112
  const stampDropY = interpolate(frame, [75, 100, 115], [-92, 6, -4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stampedVisible = frame >= 100;

  return (
    <AbsoluteFill>
      {/* Warm Olive Bureau Office Room with Window Showing Sidewalk Project Outside */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="ofcWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fefae0" />
            <stop offset="100%" stopColor="#f5ebe1" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1450" fill="url(#ofcWall)" />
        <rect x="0" y="1450" width="1080" height="470" fill="#78350f" />

        {/* Office Window Overlooking Sidewalk Digging */}
        <g transform="translate(85, 585)">
          <rect x="0" y="0" width="335" height="310" rx="8" fill="#bae6fd" stroke="#78350f" strokeWidth="10" />
          <rect x="20" y="210" width="295" height="90" fill="#94a3b8" />
          <polygon points="85,245 115,245 106,205 94,205" fill="#f97316" />
          <polygon points="215,245 245,245 236,205 224,205" fill="#f97316" />
          <line x1="168" y1="0" x2="168" y2="310" stroke="#78350f" strokeWidth="8" />
        </g>

        {/* Olive Bulletin Board Mounted on Office Wall (NOT floating card — wall chart prop) */}
        <g transform="translate(475, 585)">
          <rect x="0" y="0" width="515" height="305" rx="8" fill="#43604f" stroke="#78350f" strokeWidth="12" />
          <text x="257" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fef08a">
            ATURAN MAIN SERAPAN DESEMBER
          </text>
          {/* Budget Bar Comparison Inside Wall Chalkboard */}
          <rect x="42" y="84" width="290" height="38" rx="6" fill="#dc2626" />
          <text x="187" y="109" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#ffffff">
            SISA DANA → TAHUN DEPAN DIPOTONG!
          </text>
          <rect x="42" y="148" width="430" height="44" rx="6" fill="#facc15" />
          <text x="257" y="176" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#1e293b">
            HABISKAN 100% → POS ANGGARAN TETAP UTUH ✓
          </text>
          <text x="257" y="255" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="700" fill="#e2e8f0">
            *Cari proyek paling cepat dieksekusi: Bongkar Trotoar!
          </text>
        </g>
      </svg>

      {/* Officials Behind Bureau Desk (top=1045, scale=0.72 -> natural leg occlusion!) */}
      <div style={{ position: "absolute", left: 215, top: 1045 }}>
        <DedaunCharacter role="pejabat" scale={0.72} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 615, top: 1045 }}>
        <DedaunCharacter role="sarjana" scale={0.72} facing="left" action="shocked" hideProps />
      </div>

      {/* Foreground Bureau Desk & Desk Props + Top Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={135}
          width={810}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#d97706"
        >
          {/* Desk Calendar + Animated Approval Stamp + SPK Dossier (relative to x=135, y=1435) */}
          <g>
            {/* Flipping Year-End Desk Calendar */}
            <rect x="65" y="-88" width="128" height="88" rx="8" fill="#ffffff" stroke="#1e293b" strokeWidth="3.5" />
            <rect x="65" y="-88" width="128" height="28" rx="6" fill="#dc2626" />
            <text x="129" y="-68" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#ffffff">
              DESEMBER
            </text>
            <text x="129" y="-22" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="34" fontWeight="900" fill="#1e293b">
              31
            </text>

            {/* Approval Ledger Document on Center Desk */}
            <rect x="295" y="-44" width="230" height="44" rx="4" fill="#fef3c7" stroke="#92400e" strokeWidth="3" />
            {stampedVisible && (
              <g transform="translate(410, -24) rotate(-6)">
                <rect x="-78" y="-14" width="156" height="28" rx="4" fill="none" stroke="#dc2626" strokeWidth="3" />
                <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#dc2626">
                  SPK CAIR 100% ✓
                </text>
              </g>
            )}

            {/* Animated Descending Wooden Rubber Stamp */}
            <g transform={`translate(410, ${stampDropY})`}>
              <rect x="-14" y="-56" width="28" height="44" rx="10" fill="#b45309" stroke="#1e293b" strokeWidth="3" />
              <rect x="-42" y="-14" width="84" height="14" rx="4" fill="#dc2626" stroke="#1e293b" strokeWidth="3" />
            </g>

            {/* Laptop / Budget Spreadsheet Screen */}
            <rect x="595" y="-86" width="145" height="86" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="3" />
            <text x="667" y="-52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#facc15">
              SISA: 38%
            </text>
            <text x="667" y="-28" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#4ade80">
              KEJAR TAYANG!
            </text>
          </g>
        </DedaunForegroundDesk>

        {/* Official Speech Bubble Above Desk */}
        <g transform="translate(530, 965)">
          <rect x="-240" y="-32" width="480" height="58" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#713f12">
            “Habiskan semua sisa anggaran sebelum tanggal 31,
          </text>
          <text x="0" y="15" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#713f12">
            jangan sampai tahun depan pos kita dipotong!”
          </text>
        </g>

        <DedaunTopInfoCard
          title="LOGIKA MEJA BIROKRASI AKHIR TAHUN"
          line1="Dana bersisa dianggap gagal rencana hingga takut anggaran dipotong"
          line2="Proyek kejar tayang digenjot agar grafik serapan terlihat sempurna"
          line3="Kebutuhan nyata warga kalah cepat dari tenggat kalender"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: KONTRAS JALAN KAMPUNG BERLUMPUR & SEKOLAH PINGGIRAN RUSAK
// ----------------------------------------------------------------------------
const Scene5IgnoredVillageAndSchool: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const dropOffset = (frame * 14) % 180;
  const rippleScale = 0.65 + 0.45 * Math.sin(frame * 0.22);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="rainSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
        </defs>

        {/* Overcast Rain Sky */}
        <rect x="0" y="0" width="1080" height="1450" fill="url(#rainSky)" />

        {/* Distant Rain Clouds */}
        <ellipse cx="265" cy="540" rx="190" ry="58" fill="#64748b" opacity="0.7" />
        <ellipse cx="785" cy="520" rx="220" ry="62" fill="#64748b" opacity="0.7" />

        {/* Dilapidated Outskirts School Building (SDN HARAPAN) */}
        <g transform="translate(120, 865)">
          <rect x="0" y="135" width="840" height="450" fill="#e2e8f0" stroke="#475569" strokeWidth="4" />
          {/* Exposed Chipped Bricks Showing Neglect */}
          <rect x="65" y="425" width="74" height="36" fill="#b45309" opacity="0.7" />
          <rect x="645" y="395" width="88" height="40" fill="#9a3412" opacity="0.65" />

          {/* Sagging Tile Roof with Leak Gaps */}
          <polygon points="-35,140 875,140 815,28 25,28" fill="#9a3412" stroke="#451a03" strokeWidth="4" />
          {/* Missing Roof Tile Gap Leaking Rainwater */}
          <polygon points="345,48 425,48 418,86 352,86" fill="#334155" />

          {/* Crooked School Signboard */}
          <g transform="translate(225, 165) rotate(-2.5)">
            <rect x="0" y="0" width="390" height="72" rx="8" fill="#1e293b" stroke="#facc15" strokeWidth="3.5" />
            <text x="195" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#fef08a">
              SDN HARAPAN PINGGIRAN
            </text>
            <text x="195" y="56" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#fca5a5">
              ATAP BOCOR SEJAK 2021 • BELUM TERSENTUH
            </text>
          </g>

          {/* Cracked Classroom Windows & Crooked Doorway */}
          <rect x="75" y="255" width="135" height="125" fill="#94a3b8" stroke="#451a03" strokeWidth="5" />
          <rect x="635" y="255" width="135" height="125" fill="#94a3b8" stroke="#451a03" strokeWidth="5" />
          <rect x="335" y="275" width="170" height="310" fill="#78350f" stroke="#451a03" strokeWidth="4" />

          {/* Red Plastic Buckets Catching Roof Drips Inside & On Porch */}
          <g transform="translate(250, 520)">
            <polygon points="0,0 56,0 48,65 8,65" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3" />
            <line x1="28" y1="-395" x2="28" y2={dropOffset - 40} stroke="#bae6fd" strokeWidth="3" strokeDasharray="10 12" />
          </g>
          <g transform="translate(530, 520)">
            <polygon points="0,0 56,0 48,65 8,65" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3" />
            <line x1="28" y1="-395" x2="28" y2={dropOffset - 15} stroke="#bae6fd" strokeWidth="3" strokeDasharray="10 12" />
          </g>
        </g>

        {/* Muddy Potholed Village Road (Y = 1450..1920) */}
        <rect x="0" y="1450" width="1080" height="470" fill="#78350f" />
        {/* Large Muddy Water-Filled Potholes */}
        <ellipse cx="260" cy="1585" rx="165" ry="42" fill="#92400e" stroke="#451a03" strokeWidth="4" />
        <ellipse cx="260" cy="1588" rx="135" ry="28" fill="#64748b" opacity="0.72" />
        <ellipse cx="260" cy="1588" rx={48 * rippleScale} ry={10 * rippleScale} fill="none" stroke="#bae6fd" strokeWidth="2.5" opacity="0.7" />

        <ellipse cx="765" cy="1615" rx="205" ry="50" fill="#92400e" stroke="#451a03" strokeWidth="4" />
        <ellipse cx="765" cy="1618" rx="168" ry="34" fill="#64748b" opacity="0.72" />
        <ellipse cx="765" cy="1618" rx={56 * rippleScale} ry={12 * rippleScale} fill="none" stroke="#bae6fd" strokeWidth="2.5" opacity="0.7" />

        {/* Wooden Planks Laid Over Mud So Kids Can Cross */}
        <rect x="440" y="1510" width="185" height="32" rx="4" fill="#b45309" stroke="#451a03" strokeWidth="3" />

        {/* Falling Diagonal Rain Streaks Across Sky */}
        {Array.from({ length: 24 }, (_, i) => {
          const rx = (i * 52 + ((frame * 5) % 52)) % 1080;
          const ry = ((i * 97 + frame * 22) % 1350) + 120;
          return (
            <line
              key={`rain-${i}`}
              x1={rx}
              y1={ry}
              x2={rx - 12}
              y2={ry + 36}
              stroke="#e2e8f0"
              strokeWidth="2.5"
              opacity="0.55"
            />
          );
        })}
      </svg>

      {/* Teacher & Student Stepping Carefully Around Muddy Village Puddles (top=1030) */}
      <div style={{ position: "absolute", left: 165, top: 1030 }}>
        <DedaunCharacter role="guru_honorer" scale={0.66} facing="right" action="shocked" hideProps />
      </div>
      <div style={{ position: "absolute", left: 415, top: 1035 }}>
        <DedaunCharacter role="murid" scale={0.64} facing="right" action="idle" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Speech Bubble from Village Teacher */}
        <g transform="translate(565, 955)">
          <rect x="-235" y="-32" width="470" height="58" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#713f12">
            “Jalan berlumpur &amp; atap kelas bocor bertahun-tahun,
          </text>
          <text x="0" y="15" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#713f12">
            tapi katanya anggaran tahun ini sudah habis di kota...”
          </text>
        </g>

        <DedaunTopInfoCard
          title="JALAN KAMPUNG & SEKOLAH DITERLANTARKAN"
          line1="Tak jauh dari kota, jalan desa berkubang lumpur bertahun-tahun"
          line2="Atap ruang kelas bocor masih menanti perbaikan yang tak kunjung tiba"
          line3="Kontras tajam prioritas pembangunan di penghujung tahun"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: REFLEKSI — ANGGARAN MEMPERBAIKI YANG RAPUH, BUKAN BONGKAR YANG UTUH
// ----------------------------------------------------------------------------
const Scene6TaxpayerReflection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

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
        <defs>
          <linearGradient id="ptRefSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1450" fill="url(#ptRefSky)" />
        <circle cx="885" cy="515" r="78" fill="rgba(254, 240, 138, 0.5)" />
        <circle cx="885" cy="515" r="46" fill="#fef08a" />

        {/* Harmonized World: Left Preserved City Sidewalk + Right Repaired Village School */}
        <g transform="translate(45, 935)">
          <rect x="0" y="95" width="380" height="370" fill="#fef3c7" stroke="#78350f" strokeWidth="4" />
          <polygon points="-20,95 400,95 375,28 5,28" fill="#16a34a" stroke="#14532d" strokeWidth="4" />
          <rect x="35" y="128" width="310" height="50" rx="8" fill="#ecfdf5" stroke="#16a34a" strokeWidth="3" />
          <text x="190" y="159" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#15803d">
            TROTOAR UTUH TERJAGA ✓
          </text>
          <rect x="120" y="220" width="135" height="245" fill="#78350f" stroke="#451a03" strokeWidth="4" />
        </g>

        <g transform="translate(505, 895)">
          <rect x="0" y="110" width="530" height="395" fill="#fffbeb" stroke="#92400e" strokeWidth="4" />
          {/* Newly Repaired Clean Red-Tile School Roof */}
          <polygon points="-25,115 555,115 510,20 20,20" fill="#dc2626" stroke="#7f1d1d" strokeWidth="4" />
          <rect x="65" y="142" width="400" height="56" rx="8" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="265" y="176" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
            SDN HARAPAN — ATAP BARU &amp; LAYAK ✓
          </text>
          <rect x="75" y="230" width="135" height="125" rx="6" fill="#bae6fd" stroke="#78350f" strokeWidth="4" />
          <rect x="320" y="230" width="135" height="125" rx="6" fill="#bae6fd" stroke="#78350f" strokeWidth="4" />
          <rect x="230" y="265" width="70" height="240" fill="#78350f" stroke="#451a03" strokeWidth="4" />
        </g>

        {/* Smooth Paved Road Connecting City & Village Safely */}
        <rect x="0" y="1395" width="1080" height="75" fill="#d6d3d1" stroke="#78716c" strokeWidth="3" />
        <rect x="0" y="1470" width="1080" height="22" fill="#f8fafc" />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={`rcurb-${i}`} x={i * 96} y="1470" width="48" height="22" fill="#1e293b" />
        ))}
        <rect x="0" y="1492" width="1080" height="428" fill="#334155" />
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={`rln-${i}`} x={i * 145 + 15} y="1698" width="76" height="14" rx="4" fill="#f8fafc" opacity="0.72" />
        ))}
      </svg>

      {/* Joyful Citizens & Teachers Smiling Together on Clean Road */}
      <div style={{ position: "absolute", left: 105, top: 1030 }}>
        <DedaunCharacter role="guru_honorer" scale={0.65} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 325, top: 1035 }}>
        <DedaunCharacter role="murid" scale={0.63} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 575, top: 1030 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.65} facing="left" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 785, top: 1030 }}>
        <DedaunCharacter role="ibu_warung" scale={0.65} facing="left" action="laugh" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForwardBus
          x={busX}
          y={1518}
          wheelRot={wheelRot}
          bodyFill="#16a34a"
          bannerText="PAJAK UNTUK YANG MEMBUTUHKAN ✓"
        />

        <DedaunTopInfoCard
          title="PERBAIKI YANG RAPUH, JAGA YANG UTUH"
          line1="Membangun kota bukan soal menghabiskan angka kalender Desember"
          line2="Setiap rupiah pajak warga layak menyentuh jalan & sekolah yang rapuh"
          line3="Refleksi Negeri Dongeng • Bijak Mengelola Amanah Publik"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const ProyekTrotoarAkhirTahunExplainer: React.FC = () => {
  const words = subtitleData.words as WordCue[];

  return (
    <DedaunSceneShell
      narrationFile="audio/proyek_trotoar_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="NEGERI DONGENG"
      badgeTitle="PROYEK TROTOAR AKHIR TAHUN"
      bgmVolume={0.14}
      sfxLayer={
        <>
          <VehicleSfxCue from={35} durationInFrames={110} kind="car_pass" volume={0.22} />
          <SceneSfxCue from={SCENE_2_START + 45} durationInFrames={120} sfx="construction" volume={0.32} />
          <VehicleSfxCue from={SCENE_2_START + 205} durationInFrames={55} kind="horn" volume={0.22} />
          <SceneSfxCue from={SCENE_3_START + 35} durationInFrames={115} sfx="construction" volume={0.3} />
          <SceneSfxCue from={SCENE_4_START + 100} durationInFrames={65} sfx="stamp" volume={0.34} />
          <SceneSfxCue from={SCENE_5_START + 12} durationInFrames={240} sfx="rain" volume={0.28} />
          <VehicleSfxCue from={SCENE_6_START + 55} durationInFrames={115} kind="car_pass" volume={0.22} />
          <SceneSfxCue from={SCENE_6_START + 230} durationInFrames={50} sfx="stamp" volume={0.18} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1HealthySidewalk />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2SuddenBarricade />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3UnpackingGoodPaving />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4BureaucracyBudgetLogic />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5IgnoredVillageAndSchool />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6TaxpayerReflection />
      </Sequence>
    </DedaunSceneShell>
  );
};
