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
import subtitleData from "../content/melepaskan-luar-kendali/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 315; // 0..315
const SCENE_2_START = 315;
const SCENE_2_DUR = 339; // 315..654
const SCENE_3_START = 654;
const SCENE_3_DUR = 337; // 654..991
const SCENE_4_START = 991;
const SCENE_4_DUR = 304; // 991..1295
const SCENE_5_START = 1295;
const SCENE_5_DUR = 388; // 1295..1683
const SCENE_6_START = 1683;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1683..2033

// ----------------------------------------------------------------------------
// SCENE 1: HALTE KOTA TIBA-TIBA HUJAN DERAS — CEMAS MENGATUR CUACA
// ----------------------------------------------------------------------------
const Scene1SuddenRainAnxiety: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed pop-in so frames 0..57 behind CoverBadge remain clean slate sky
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
        <rect x="0" y="0" width="1080" height="1420" fill="#64748b" />
        <rect x="0" y="920" width="1080" height="500" fill="#94a3b8" />

        {/* Bus Shelter Canopy sheltering Anxious Protagonist */}
        <rect x="215" y="1065" width="445" height="320" fill="#cbd5e1" stroke="#334155" strokeWidth="4.5" />
        <polygon points="185,1065 437,1005 690,1065" fill="#0f766e" stroke="#134e4a" strokeWidth="4" />

        {/* Falling Diagonal Rain Streaks */}
        <g opacity="0.55">
          {Array.from({ length: 20 }).map((_, idx) => {
            const rx = ((idx * 65 + frame * 5) % 1140) - 30;
            const ry = ((idx * 110 + frame * 18) % 1500) + 180;
            return (
              <line
                key={`rk-${idx}`}
                x1={rx}
                y1={ry}
                x2={rx - 14}
                y2={ry + 42}
                stroke="#e0f2fe"
                strokeWidth="3"
                strokeLinecap="round"
              />
            );
          })}
        </g>

        {/* Wet Sidewalk Curb & City Street */}
        <rect x="0" y="1385" width="1080" height="65" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />
        <rect x="0" y="1445" width="1080" height="24" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
        {Array.from({ length: 9 }).map((_, idx) => (
          <rect key={idx} x={idx * 120} y="1445" width="60" height="24" fill="#0f172a" />
        ))}
        <rect x="0" y="1469" width="1080" height="451" fill="#334155" />
      </svg>

      {/* Frustrated Protagonist Under Shelter Watching Rain */}
      <div style={{ position: "absolute", left: 325, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="right" action="shocked" hideProps />
      </div>

      {/* Forward Bus & Delayed Z-Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForwardBus
          x={busX}
          y={1495}
          wheelRot={wheelRot}
          bodyFill="#0284c7"
          bannerText="CUACA TAK TERDUGA"
        />

        <g opacity={interpolate(frame, [56, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <DedaunTopInfoCard
            title="MEMAKSA MENGATUR SEGALANYA"
            line1="Lelah bukan hanya karena pekerjaan, tapi pikiran yang cemas"
            line2="Dari jadwal pagi hingga hujan deras yang datang tiba-tiba"
            line3="Pilar Refleksi • Mengeluh Pada Cuaca & Keadaan"
            bgColor="rgba(241, 245, 249, 0.96)"
            strokeColor="#475569"
            titleColor="#1e293b"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: TERAS KAFE KOTA — KECEWA SIKAP ORANG LAIN & BAYANG MASA DEPAN
// ----------------------------------------------------------------------------
const Scene2DisappointedByOthers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const walkAway = interpolate(frame, [20, 260], [585, 815], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <rect x="0" y="0" width="1080" height="1420" fill="#fed7aa" />
        {/* Outdoor Corner Cafe Facade */}
        <rect x="45" y="1035" width="465" height="355" fill="#fffbeb" stroke="#78350f" strokeWidth="4" />
        <polygon points="25,1035 277,945 530,1035" fill="#b45309" stroke="#78350f" strokeWidth="4" />
        <rect x="115" y="1085" width="235" height="44" rx="8" fill="#78350f" />
        <text x="232" y="1114" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef9c3">
          KAFE SUDUT KOTA
        </text>

        {/* Future Uncertainty Cloud Wisps */}
        <g opacity="0.82" transform="translate(760, 825)">
          <ellipse cx="0" cy="0" rx="145" ry="48" fill="rgba(241, 245, 249, 0.85)" stroke="#64748b" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#334155">
            BAYANG MASA DEPAN?
          </text>
        </g>

        <rect x="0" y="1385" width="1080" height="75" fill="#e2e8f0" stroke="#64748b" strokeWidth="3" />
        <rect x="0" y="1460" width="1080" height="460" fill="#475569" />
      </svg>

      {/* Hurt Protagonist Left vs Cold Acquaintance Walking Away Right */}
      <div style={{ position: "absolute", left: 165, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="right" action="shocked" hideProps />
      </div>
      <div style={{ position: "absolute", left: walkAway, top: 1075 }}>
        <DedaunCharacter role="sarjana" scale={0.68} facing="right" action="walk" hideProps />
      </div>

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform={`translate(${walkAway + 90}, 1020)`}>
          <rect x="-110" y="-24" width="220" height="44" rx="16" fill="#fef2f2" stroke="#dc2626" strokeWidth="3" />
          <text x="0" y="4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#991b1b">
            “Terserah kamu saja!”
          </text>
        </g>

        <DedaunTopInfoCard
          title="DIKECEWAKAN SIKAP ORANG LAIN"
          line1="Berusaha menyenangkan semua orang tapi tetap saja terluka"
          line2="Ditambah bayang-bayang cemas masa depan yang belum terjadi"
          line3="Sudut Kota • Meletakkan Bahagia Pada Sikap Orang"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: KAMAR TENGAH MALAM — SEMAKIN KERAS DIGENGGAM SEMAKIN SESAK
// ----------------------------------------------------------------------------
const Scene3HeavyNightOverthinking: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const cloudBob = Math.sin(frame * 0.14) * 8;

  return (
    <AbsoluteFill>
      {/* Night Bedroom Workspace Interior */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <rect x="0" y="0" width="1080" height="1920" fill="#0f172a" />
        <rect x="0" y="1480" width="1080" height="440" fill="#334155" />
        {/* Midnight Window */}
        <rect x="690" y="545" width="295" height="335" rx="8" fill="#090d16" stroke="#475569" strokeWidth="8" />
        <circle cx="885" cy="635" r="28" fill="#fef08a" />
        <circle cx="898" cy="625" r="24" fill="#090d16" />

        {/* Heavy Swirling Anxiety Clouds Above Character's Head */}
        <g transform={`translate(540, ${920 + cloudBob})`}>
          <ellipse cx="-190" cy="0" rx="125" ry="44" fill="#334155" stroke="#ef4444" strokeWidth="3" />
          <text x="-190" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fca5a5">
            CUACA BESOK?
          </text>
          <ellipse cx="0" cy="-65" rx="140" ry="48" fill="#1e293b" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="-59" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
            PENILAIAN ORANG?
          </text>
          <ellipse cx="195" cy="0" rx="130" ry="44" fill="#334155" stroke="#38bdf8" strokeWidth="3" />
          <text x="195" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#bae6fd">
            NASIB NANTI?
          </text>
        </g>
      </svg>

      {/* Overwhelmed Person at Desk (tableY=1435, top=1045) */}
      <div style={{ position: "absolute", left: 410, top: 1045 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={220}
          width={640}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#b45309"
        >
          <text x="320" y="128" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fef08a">
            BEBAN PIKIRAN YANG TERUS DIGENGGAM
          </text>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="DADA SESAK MENGGENGGAM CEMAS"
          line1="Semakin keras dipaksa dikendalikan, semakin sesak pula jiwa"
          line2="Energi habis melawan ketakutan yang belum tentu terjadi"
          line3="Pukul 01.15 WIB • Kelelahan Mental di Kamar"
          bgColor="rgba(15, 23, 42, 0.94)"
          strokeColor="#ef4444"
          titleColor="#fef08a"
          line1Color="#f8fafc"
          line2Color="#cbd5e1"
          line3Color="#fca5a5"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: BERANDA TAMAN TENANG — MEMILAH KENDALI VS LEPAS KENDALI
// ----------------------------------------------------------------------------
const Scene4SeparatingControlCircles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const driftAway = interpolate(frame, [20, 260], [0, -75], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="lkMorn4" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1420" fill="url(#lkMorn4)" />
        <rect x="0" y="1385" width="1080" height="535" fill="#15803d" opacity="0.25" />

        {/* Two Calm Circular Garden Medallions Separating Focus Cleanly */}
        <g transform="translate(275, 795)">
          <circle cx="0" cy="0" r="145" fill="rgba(240, 253, 244, 0.94)" stroke="#16a34a" strokeWidth="5" />
          <text x="0" y="-32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#15803d">
            ✓ DALAM KENDALI KITA
          </text>
          <text x="0" y="8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#1e293b">
            Ikhtiar • Sikap • Doa
          </text>
          <text x="0" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#16a34a">
            Fokus Dirawat Hari Ini
          </text>
        </g>

        {/* Outer Circle Floating Gently Away Upward (Letting Go!) */}
        <g transform={`translate(805, ${795 + driftAway})`} opacity={interpolate(frame, [20, 260], [0.95, 0.45])}>
          <circle cx="0" cy="0" r="135" fill="rgba(241, 245, 249, 0.88)" stroke="#0284c7" strokeWidth="4" strokeDasharray="10 6" />
          <text x="0" y="-26" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#0369a1">
            ☁ LUAR KENDALI →
          </text>
          <text x="0" y="12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#475569">
            Cuaca &amp; Sikap Orang
          </text>
          <text x="0" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="800" fill="#0284c7">
            Dilepaskan dengan Ikhlas
          </text>
        </g>
      </svg>

      {/* Calm Protagonist Breathing Deeply at Garden Table (tableY=1435, top=1045) */}
      <div style={{ position: "absolute", left: 410, top: 1045 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={220}
          width={640}
          tableY={1435}
          bodyFill="#92400e"
          panelFill="#78350f"
          trimFill="#d97706"
        >
          <rect x="195" y="-34" width="250" height="34" rx="6" fill="#fffbeb" stroke="#78350f" strokeWidth="3" />
          <text x="320" y="-12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#15803d">
            JURNAL KETENANGAN BATIN ✓
          </text>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="SENI MEMILAH ISI PIKIRAN"
          line1="Menarik napas panjang untuk memisahkan dua ruang hidup"
          line2="Fokus pada usaha hari ini, lepaskan yang bukan kuasamu"
          line3="Teras Pagi • Kedewasaan & Kejelasan Batin"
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
// SCENE 5: KEBUN PAGI — FOKUS MENANAM IKHTIAR, SERAHKAN HASIL PADA SEMESTA
// ----------------------------------------------------------------------------
const Scene5TendingOwnGarden: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const cloudDrift = (frame * 0.8) % 240;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <rect x="0" y="0" width="1080" height="1420" fill="#bae6fd" />
        <g transform={`translate(${cloudDrift - 60}, 0)`} opacity="0.82">
          <ellipse cx="260" cy="685" rx="145" ry="44" fill="#ffffff" />
          <ellipse cx="760" cy="745" rx="165" ry="48" fill="#ffffff" />
        </g>

        {/* Sunlit Backyard Garden & Growing Green Plants */}
        <rect x="0" y="1385" width="1080" height="535" fill="#15803d" opacity="0.28" />
        <rect x="0" y="1385" width="1080" height="58" fill="#e2e8f0" stroke="#64748b" strokeWidth="3" />

        {[190, 560, 860].map((px, idx) => (
          <g key={`pl-${idx}`} transform={`translate(${px}, 1295)`}>
            <rect x="-28" y="0" width="56" height="90" rx="6" fill="#c2410c" stroke="#7c2d12" strokeWidth="3.5" />
            <circle cx="0" cy="-32" r="52" fill="#16a34a" stroke="#14532d" strokeWidth="3.5" />
            <circle cx="-24" cy="-58" r="14" fill="#facc15" />
            <circle cx="24" cy="-56" r="14" fill="#facc15" />
          </g>
        ))}

        {/* Watering Can Spray */}
        <g transform="translate(475, 1215)">
          <rect x="-34" y="0" width="68" height="48" rx="8" fill="#0284c7" stroke="#0f172a" strokeWidth="3" />
          <line x1="34" y1="24" x2="64" y2="-10" stroke="#0284c7" strokeWidth="8" />
          <line x1="66" y1="0" x2="78" y2="45" stroke="#7dd3fc" strokeWidth="3" strokeDasharray="6 6" />
        </g>
      </svg>

      {/* Happy Protagonist Watering His Own Garden Effort */}
      <div style={{ position: "absolute", left: 265, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.70} facing="right" action="laugh" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunTopInfoCard
          title="MERAWAT YANG BISA DIUSAHAKAN"
          line1="Usaha terbaik, doa & sikap hati ada penuh di tangan kita"
          line2="Cuaca esok & hasil akhir diserahkan tenang pada waktu"
          line3="Halaman Hijau • Menyemai Ketulusan Hari Ini"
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
// SCENE 6: JALAN TEDUH PENUH KETENANGAN — JIWA LAPANG & LANGKAH RINGAN
// ----------------------------------------------------------------------------
const Scene6LightStepSerenity: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const scooterX = interpolate(frame, [20, 290], [-160, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [20, 290], [0, 920], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const walkStep = interpolate(frame, [0, SCENE_6_DUR], [165, 315], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="lkSun6" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1420" fill="url(#lkSun6)" />
        <circle cx="885" cy="520" r="82" fill="rgba(254, 240, 138, 0.42)" />
        <circle cx="885" cy="520" r="48" fill="#fef08a" />

        {/* Cozy Sunny Neighborhood Homes */}
        <rect x="45" y="1065" width="295" height="325" fill="#fffbeb" stroke="#78350f" strokeWidth="4" />
        <polygon points="20,1065 192,965 365,1065" fill="#15803d" stroke="#14532d" strokeWidth="4" />
        <rect x="740" y="1065" width="295" height="325" fill="#fed7aa" stroke="#78350f" strokeWidth="4" />
        <polygon points="715,1065 887,965 1060,1065" fill="#c2410c" stroke="#7c2d12" strokeWidth="4" />

        {/* Sunlit Sidewalk & Road */}
        <rect x="0" y="1385" width="1080" height="65" fill="#e2e8f0" stroke="#64748b" strokeWidth="3" />
        <rect x="0" y="1445" width="1080" height="24" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
        {Array.from({ length: 9 }).map((_, idx) => (
          <rect key={idx} x={idx * 120} y="1445" width="60" height="24" fill="#0f172a" />
        ))}
        <rect x="0" y="1469" width="1080" height="451" fill="#334155" />
        <line x1="0" y1="1595" x2="1080" y2="1595" stroke="#fef08a" strokeWidth="5" strokeDasharray="34 26" opacity="0.7" />
      </svg>

      {/* Peaceful Walking Protagonist & Cheerful Neighbor */}
      <div style={{ position: "absolute", left: walkStep, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.70} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 735, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      {/* Forward Morning Commuter Scooter & Z-Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform={`translate(${scooterX}, 1465)`}>
          <ellipse cx="95" cy="142" rx="85" ry="11" fill="rgba(15, 23, 42, 0.42)" />
          <g transform={`translate(42, 114) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="26" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
          </g>
          <g transform={`translate(154, 114) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="26" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
          </g>
          <path d="M 28 84 L 74 84 L 98 104 L 138 104 L 146 50 L 168 54 L 172 110 L 32 112 Z" fill="#16a34a" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="162" y="58" width="14" height="14" rx="4" fill="#fef08a" />
        </g>

        <DedaunTopInfoCard
          title="JIWA LAPANG & LANGKAH RINGAN"
          line1="Ketika genggaman cemas dilepas, batin terasa jauh lebih tenang"
          line2="Fokus merawat apa yang bisa dilakukan dengan hati damai hari ini"
          line3="Refleksi & Ketenangan Batin • Negeri Dongeng"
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
export const MelepaskanLuarKendaliExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <SceneSfxCue from={20} sfx="rain" durationInFrames={160} volume={0.2} />
      <VehicleSfxCue from={55} kind="car_pass" durationInFrames={95} volume={0.38} />
      <SceneSfxCue from={1035} sfx="stamp" durationInFrames={60} volume={0.48} />
      <VehicleSfxCue from={1720} kind="motorcycle" durationInFrames={95} volume={0.38} />
    </>
  );

  return (
    <DedaunSceneShell
      narrationFile="audio/luar_kendali_narasi.mp3"
      subtitleWords={subtitleData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="REFLEKSI & KETENANGAN BATIN"
      badgeTitle="SENI MELEPASKAN"
      bgmVolume={0.14}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1SuddenRainAnxiety />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2DisappointedByOthers />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3HeavyNightOverthinking />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4SeparatingControlCircles />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5TendingOwnGarden />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6LightStepSerenity />
      </Sequence>
    </DedaunSceneShell>
  );
};
