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
import subtitleData from "../content/lupa-kemenangan-kecil/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 360; // 0..360
const SCENE_2_START = 360;
const SCENE_2_DUR = 362; // 360..722
const SCENE_3_START = 722;
const SCENE_3_DUR = 343; // 722..1065
const SCENE_4_START = 1065;
const SCENE_4_DUR = 294; // 1065..1359
const SCENE_5_START = 1359;
const SCENE_5_DUR = 327; // 1359..1686
const SCENE_6_START = 1686;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1686..2041

// ----------------------------------------------------------------------------
// SCENE 1: TERAS BUKIT SORE MENGHADAP TARGET RAKSASA (RUMAH & JABATAN)
// ----------------------------------------------------------------------------
const Scene1GiantTargetsHorizon: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed pop-in so frames 0..57 behind CoverBadge remain clean sky
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const sparkle = 0.72 + Math.sin(frame * 0.14) * 0.25;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="kkSky1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fdba74" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1420" fill="url(#kkSky1)" />

        {/* Distant Towering Office Skyscraper (Jabatan Tinggi) & Dream Home on Hill */}
        <g opacity="0.88">
          <rect x="745" y="795" width="175" height="535" fill="#334155" stroke="#0f172a" strokeWidth="4" />
          {[835, 915, 995, 1075].map((wy, rIdx) => (
            <g key={rIdx}>
              <rect x="770" y={wy} width="52" height="52" fill="#7dd3fc" stroke="#0f172a" strokeWidth="2.5" />
              <rect x="842" y={wy} width="52" height="52" fill="#bae6fd" stroke="#0f172a" strokeWidth="2.5" />
            </g>
          ))}
          <text x="832" y="772" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#1e293b">
            ★ JABATAN TINGGI
          </text>

          {/* Dream House on Distant Ridge */}
          <rect x="520" y="1095" width="165" height="145" fill="#fffbeb" stroke="#78350f" strokeWidth="3.5" />
          <polygon points="498,1095 602,1020 708,1095" fill="#c2410c" stroke="#7c2d12" strokeWidth="3.5" />
          <text x="602" y="1000" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#9a3412">
            ★ RUMAH IMPIAN
          </text>
        </g>

        {/* Distant Rolling Green Hills */}
        <path d="M 0 1245 Q 260 1165 560 1235 T 1080 1210 L 1080 1420 L 0 1420 Z" fill="#15803d" opacity="0.72" />

        {/* Foreground Stone Overlook Terrace & Balustrade */}
        <rect x="0" y="1385" width="1080" height="535" fill="#cbd5e1" stroke="#64748b" strokeWidth="3.5" />
        <line x1="0" y1="1325" x2="1080" y2="1325" stroke="#475569" strokeWidth="8" />
        {Array.from({ length: 10 }).map((_, idx) => (
          <line key={idx} x1={55 + idx * 110} y1="1325" x2={55 + idx * 110} y2="1385" stroke="#475569" strokeWidth="6" />
        ))}

        {/* Floating Thought Shimmer about 100 Jt+ Savings */}
        <g opacity={sparkle} transform="translate(690, 910)">
          <rect x="-95" y="-26" width="190" height="44" rx="14" fill="rgba(255, 255, 255, 0.9)" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="2" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#92400e">
            💰 TABUNGAN 100 JT+
          </text>
        </g>
      </svg>

      {/* Protagonist Gazing Far Out Wishing for Giant Targets */}
      <div style={{ position: "absolute", left: 165, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.69} facing="right" action="idle" hideProps />
      </div>

      {/* Z-TOP Info Card (pops after frame 58) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g opacity={interpolate(frame, [56, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <DedaunTopInfoCard
            title="SYARAT BAHAGIA YANG TERLALU BESAR"
            line1="Baru mau merasa bangga jika sudah punya rumah & jabatan"
            line2="Atau menunggu tabungan mencapai ratusan juta rupiah"
            line3="Pilar Refleksi • Mengukur Diri Dari Target Raksasa"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: HALTE BUS SORE — TERUS BERLARI HINGGA HATI MERASA KOSONG
// ----------------------------------------------------------------------------
const Scene2ExhaustedRushBusStop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const busX = interpolate(frame, [25, 280], [-360, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [25, 280], [0, 900], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <rect x="0" y="0" width="1080" height="1420" fill="#cbd5e1" />
        <rect x="0" y="920" width="1080" height="500" fill="#94a3b8" />

        {/* City Bus Stop Shelter (Halte Trans Kota) */}
        <rect x="195" y="1065" width="465" height="320" fill="#e2e8f0" stroke="#334155" strokeWidth="4.5" />
        <polygon points="165,1065 427,1005 690,1065" fill="#0284c7" stroke="#0c4a6e" strokeWidth="4" />
        <rect x="275" y="1015" width="305" height="36" rx="6" fill="#0f172a" stroke="#facc15" strokeWidth="2.5" />
        <text x="427" y="1039" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
          HALTE KOTA • 17:45 WIB
        </text>
        {/* Wooden Shelter Bench */}
        <rect x="260" y="1295" width="330" height="28" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="3" />

        {/* Sidewalk Kanstin Curb & City Asphalt Street */}
        <rect x="0" y="1385" width="1080" height="65" fill="#e2e8f0" stroke="#64748b" strokeWidth="3" />
        <rect x="0" y="1445" width="1080" height="24" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
        {Array.from({ length: 9 }).map((_, idx) => (
          <rect key={idx} x={idx * 120} y="1445" width="60" height="24" fill="#0f172a" />
        ))}
        <rect x="0" y="1469" width="1080" height="451" fill="#334155" />
        <line x1="0" y1="1595" x2="1080" y2="1595" stroke="#fef08a" strokeWidth="5" strokeDasharray="34 26" opacity="0.65" />
      </svg>

      {/* Tired Commuter Feeling Empty Despite Working Hard All Day */}
      <div style={{ position: "absolute", left: 325, top: 1075 }}>
        <DedaunCharacter role="sarjana" scale={0.68} facing="right" action="shocked" />
      </div>

      {/* Forward Bus Speeding Past + Z-Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForwardBus
          x={busX}
          y={1485}
          wheelRot={wheelRot}
          bodyFill="#0284c7"
          bannerText="RUTINITAS TANPA JEDA"
        />

        <g transform="translate(615, 1110)">
          <rect x="-125" y="-28" width="250" height="50" rx="16" fill="#fffbeb" stroke="#64748b" strokeWidth="3" />
          <text x="0" y="3" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#334155">
            “Kok rasanya masih kurang terus?”
          </text>
        </g>

        <DedaunTopInfoCard
          title="LELAH KARENA TERUS MENUNDA"
          line1="Sepanjang jalan mendaki hati sering terasa kosong & kurang"
          line2="Terus memaksa diri berlari tanpa jeda menghargai hari ini"
          line3="Halte Sore • Lupa Memberi Apresiasi Diri"
          bgColor="rgba(241, 245, 249, 0.96)"
          strokeColor="#64748b"
          titleColor="#1e293b"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: JUMAT MALAM DI KOST — BERTAHAN MELEWATI MINGGU YANG BERAT
// ----------------------------------------------------------------------------
const Scene3SurvivedHeavyWeek: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const steamY = (frame * 1.1) % 36;

  return (
    <AbsoluteFill>
      {/* Warm Cozy Night Apartment Workspace */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <rect x="0" y="0" width="1080" height="1920" fill="#fef3c7" />
        <rect x="0" y="1480" width="1080" height="440" fill="#92400e" />
        {/* Window Showing Calm Starry Friday Night Outside */}
        <rect x="650" y="545" width="330" height="360" rx="10" fill="#0f172a" stroke="#78350f" strokeWidth="10" />
        <line x1="815" y1="545" x2="815" y2="905" stroke="#78350f" strokeWidth="8" />
        <line x1="650" y1="725" x2="980" y2="725" stroke="#78350f" strokeWidth="8" />
        <circle cx="895" cy="635" r="30" fill="#fef08a" />
        <circle cx="908" cy="626" r="26" fill="#0f172a" />

        {/* Wall Calendar Checked Off: "JUMAT ✓" */}
        <rect x="115" y="575" width="235" height="235" rx="12" fill="#ffffff" stroke="#334155" strokeWidth="5" />
        <rect x="115" y="575" width="235" height="58" rx="8" fill="#15803d" />
        <text x="232" y="612" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#ffffff">
          MINGGU KERJA
        </text>
        <text x="232" y="705" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="26" fontWeight="900" fill="#15803d">
          JUMAT ✓
        </text>
        <text x="232" y="762" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#475569">
          Berhasil Bertahan!
        </text>
      </svg>

      {/* Protagonist Sitting Behind Desk Exhaling Gently After Heavy Week (tableY=1435, top=1045) */}
      <div style={{ position: "absolute", left: 410, top: 1045 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      {/* Foreground Desk with Finished Work Folders & Warm Tea Cup */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={220}
          width={640}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#b45309"
        >
          {/* Stack of Finished Weekly Tasks */}
          <rect x="68" y="-44" width="160" height="22" rx="4" fill="#38bdf8" stroke="#0f172a" strokeWidth="3" />
          <rect x="64" y="-22" width="165" height="22" rx="4" fill="#4ade80" stroke="#0f172a" strokeWidth="3" />
          <rect x="275" y="-56" width="190" height="56" rx="8" fill="#dcfce7" stroke="#15803d" strokeWidth="3" />
          <text x="370" y="-22" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#14532d">
            ✓ MINGGU BERAT LEWAT
          </text>

          {/* Warm Mug of Evening Tea */}
          <rect x="515" y="-40" width="38" height="40" rx="5" fill="#f8fafc" stroke="#1e293b" strokeWidth="3" />
          <path
            d={`M 534 ${-50 - steamY * 0.4} Q 526 ${-64 - steamY * 0.4} 536 ${-76 - steamY * 0.4}`}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity={1 - steamY / 36}
          />
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="KEMENANGAN KECIL: BERTAHAN"
          line1="Bangun pagi dan sanggup melewati minggu yang penuh tekanan"
          line2="Tetap berdiri tegak tanpa menyerah pada keadaan sulit"
          line3="Pencapaian Nyata • Sering Kita Lewati Begitu Saja"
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
// SCENE 4: MELUNASI TAGIHAN TEPAT WAKTU & MEMILIH TETAP JUJUR
// ----------------------------------------------------------------------------
const Scene4PaidBillsAndHonesty: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <rect x="0" y="0" width="1080" height="1420" fill="#bae6fd" />

        {/* Left House Veranda: Paying Bills On Time */}
        <rect x="35" y="1020" width="465" height="365" fill="#fffbeb" stroke="#78350f" strokeWidth="4" />
        <polygon points="15,1020 267,920 520,1020" fill="#c2410c" stroke="#7c2d12" strokeWidth="4" />
        <rect x="115" y="1065" width="305" height="58" rx="10" fill="#dcfce7" stroke="#15803d" strokeWidth="3.5" />
        <text x="267" y="1101" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#14532d">
          ✓ TAGIHAN LUNAS TEPAT WAKTU
        </text>

        {/* Right Neighborhood Kiosk: Returning Extra Change / Staying Honest */}
        <rect x="575" y="1020" width="465" height="365" fill="#fef3c7" stroke="#78350f" strokeWidth="4" />
        <polygon points="555,1020 807,920 1060,1020" fill="#0284c7" stroke="#0c4a6e" strokeWidth="4" />
        <rect x="645" y="1065" width="325" height="58" rx="10" fill="#fef9c3" stroke="#d97706" strokeWidth="3.5" />
        <text x="807" y="1101" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#92400e">
          ✓ TETAP MEMILIH JUJUR
        </text>

        {/* Sidewalk Terrace Floor */}
        <rect x="0" y="1385" width="1080" height="535" fill="#e2e8f0" stroke="#64748b" strokeWidth="3.5" />
        <rect x="0" y="1445" width="1080" height="24" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
        {Array.from({ length: 9 }).map((_, idx) => (
          <rect key={idx} x={idx * 120} y="1445" width="60" height="24" fill="#0f172a" />
        ))}
        <rect x="0" y="1469" width="1080" height="451" fill="#475569" />
      </svg>

      {/* Left Figure: Resident relieved paying bills with honest sweat */}
      <div style={{ position: "absolute", left: 135, top: 1075 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.68} facing="right" action="proud" hideProps />
      </div>

      {/* Right Side Figures: Returning dropped item / extra change with integrity */}
      <div style={{ position: "absolute", left: 605, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.67} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 795, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" scale={0.67} facing="left" action="laugh" hideProps />
      </div>

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunTopInfoCard
          title="TAGIHAN LUNAS & SIKAP JUJUR"
          line1="Sanggup melunasi tagihan bulanan dari keringat sendiri"
          line2="Serta tetap memilih jujur meski di tengah situasi menggoda"
          line3="Integritas & Tanggung Jawab • Kemenangan Paling Berharga"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: TERAS PAGI SEUSAI GERIMIS — PONDASI LANGKAH KECIL
// ----------------------------------------------------------------------------
const Scene5SteppingStonesMorning: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="kkMorn5" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1420" fill="url(#kkMorn5)" />

        {/* Lush Morning Home Garden & Stepping-Stone Terrace Floor */}
        <rect x="0" y="1385" width="1080" height="535" fill="#15803d" opacity="0.25" />
        <rect x="0" y="1385" width="1080" height="55" fill="#e2e8f0" stroke="#64748b" strokeWidth="3" />

        {/* Three Engraved Garden Stepping Stones Along Path */}
        {[
          { x: 185, y: 1515, label: "1. BERTAHAN ✓" },
          { x: 540, y: 1515, label: "2. LUNAS ✓" },
          { x: 895, y: 1515, label: "3. JUJUR ✓" },
        ].map((st, idx) => (
          <g key={`stone-${idx}`} transform={`translate(${st.x}, ${st.y})`}>
            <ellipse cx="0" cy="0" rx="135" ry="42" fill="#f8fafc" stroke="#16a34a" strokeWidth="4" />
            <text x="0" y="7" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#14532d">
              {st.label}
            </text>
          </g>
        ))}

        {/* Garden Flowers & Potted Palms */}
        {[90, 990].map((px, idx) => (
          <g key={idx} transform={`translate(${px}, 1280)`}>
            <rect x="-26" y="0" width="52" height="105" rx="6" fill="#c2410c" stroke="#7c2d12" strokeWidth="3.5" />
            <circle cx="0" cy="-35" r="56" fill="#16a34a" stroke="#14532d" strokeWidth="3.5" />
          </g>
        ))}
      </svg>

      {/* Calm Protagonist Patting Self Proudly on Morning Veranda */}
      <div style={{ position: "absolute", left: 410, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.70} facing="right" action="laugh" hideProps />
      </div>

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunTopInfoCard
          title="FONDASI KEKUATAN JIWA KITA"
          line1="Kemajuan kecil yang terasa biasa itulah pijakan paling kokoh"
          line2="Berterima kasih pada diri sendiri bukan tanda cepat berpuas diri"
          line3="Halaman Pagi • Menghargai Setiap Langkah"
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
// SCENE 6: MELANGKAH MANTAP MENUJU HARI ESOK DENGAN SEMANGAT HANGAT
// ----------------------------------------------------------------------------
const Scene6BrightMorningFuel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const walkX = interpolate(frame, [0, SCENE_6_DUR], [220, 390], {
    extrapolateRight: "clamp",
  });
  const busX = interpolate(frame, [20, 270], [-360, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [20, 270], [0, 920], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heartRise = interpolate(frame % 120, [0, 120], [0, -75]);
  const heartOpacity = interpolate(frame % 120, [0, 30, 95, 120], [0, 1, 1, 0]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="kkSun6" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1420" fill="url(#kkSun6)" />
        <circle cx="885" cy="520" r="82" fill="rgba(254, 240, 138, 0.42)" />
        <circle cx="885" cy="520" r="48" fill="#fef08a" />

        {/* Cozy Sunny Neighborhood Houses */}
        <rect x="45" y="1065" width="295" height="325" fill="#fffbeb" stroke="#78350f" strokeWidth="4" />
        <polygon points="20,1065 192,965 365,1065" fill="#c2410c" stroke="#7c2d12" strokeWidth="4" />
        <rect x="740" y="1065" width="295" height="325" fill="#fed7aa" stroke="#78350f" strokeWidth="4" />
        <polygon points="715,1065 887,965 1060,1065" fill="#9a3412" stroke="#7c2d12" strokeWidth="4" />

        {/* Paved Sunlit Sidewalk & Road */}
        <rect x="0" y="1385" width="1080" height="65" fill="#e2e8f0" stroke="#64748b" strokeWidth="3" />
        <rect x="0" y="1445" width="1080" height="24" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
        {Array.from({ length: 9 }).map((_, idx) => (
          <rect key={idx} x={idx * 120} y="1445" width="60" height="24" fill="#0f172a" />
        ))}
        <rect x="0" y="1469" width="1080" height="451" fill="#334155" />
        <line x1="0" y1="1595" x2="1080" y2="1595" stroke="#fef08a" strokeWidth="5" strokeDasharray="34 26" opacity="0.7" />
      </svg>

      {/* Protagonist Walking Confidently Forward into New Day */}
      <div style={{ position: "absolute", left: walkX, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.70} facing="right" action="proud" hideProps />
      </div>

      {/* Cheerful Neighbor Waving Warmly */}
      <div style={{ position: "absolute", left: 755, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      {/* Forward Bus, Rising Spark of Self-Gratitude & Z-Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForwardBus
          x={busX}
          y={1495}
          wheelRot={wheelRot}
          bodyFill="#0284c7"
          bannerText="RAYAKAN LANGKAH HARI INI"
        />

        <g transform={`translate(${walkX + 130}, ${1035 + heartRise})`} opacity={heartOpacity}>
          <path
            d="M 0 12 C -14 -4 -30 8 -18 24 L 0 42 L 18 24 C 30 8 14 -4 0 12 Z"
            fill="#f43f5e"
            stroke="#fffbeb"
            strokeWidth="2.5"
          />
        </g>

        <DedaunTopInfoCard
          title="BAHAN BAKAR JIWA YANG HANGAT"
          line1="Apresiasi kecil menjaga semangat tetap menyala di dalam hati"
          line2="Rayakan langkahmu hari ini sebelum esok menuntut perjuangan baru"
          line3="Refleksi Kehidupan & Apresiasi Diri • Negeri Dongeng"
          bgColor="rgba(255, 247, 237, 0.96)"
          strokeColor="#ea580c"
          titleColor="#9a3412"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN COMPOSITION
// ----------------------------------------------------------------------------
export const LupaKemenanganKecilExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <VehicleSfxCue from={395} kind="car_pass" durationInFrames={95} volume={0.38} />
      <SceneSfxCue from={755} sfx="stamp" durationInFrames={55} volume={0.48} />
      <SceneSfxCue from={1380} sfx="rain" durationInFrames={105} volume={0.16} />
      <VehicleSfxCue from={1720} kind="car_pass" durationInFrames={95} volume={0.4} />
    </>
  );

  return (
    <DedaunSceneShell
      narrationFile="audio/kemenangan_kecil_narasi.mp3"
      subtitleWords={subtitleData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="REFLEKSI & APRESIASI DIRI"
      badgeTitle="KEMENANGAN KECIL"
      bgmVolume={0.14}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1GiantTargetsHorizon />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2ExhaustedRushBusStop />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3SurvivedHeavyWeek />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4PaidBillsAndHonesty />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5SteppingStonesMorning />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6BrightMorningFuel />
      </Sequence>
    </DedaunSceneShell>
  );
};
