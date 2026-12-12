import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Series,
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
  WordCue,
} from "./components/dedaun";
import subtitlesData from "../content/menghakimi-diri-sendiri/subtitles.json";

export const DURATION_IN_FRAMES = 2054; // 67.25s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// SCENE 1 (0 - 356f | 356f): CEPAT MEMAAFKAN KESALAHAN TEMAN DI KAFE HANGAT
// ============================================================================
const Scene1CepatMemaafkanKesalahanTeman: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const bubbleReveal = interpolate(frame, [130, 162], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const warmGlow = 0.8 + Math.sin(frame * 0.1) * 0.2;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Cozy Wooden Morning Cafe Interior */}
        <rect x="0" y="0" width="1080" height="1310" fill="#fef3c7" />
        <rect x="0" y="1310" width="1080" height="210" fill="#fcd34d" stroke="#78350f" strokeWidth="5" />
        <rect x="0" y="1520" width="1080" height="400" fill="#92400e" stroke="#451a03" strokeWidth="6" />

        {/* Sunlit Cafe Window & Warm Hanging Pendant Lamps */}
        <g transform="translate(80, 740)">
          <rect x="0" y="0" width="320" height="360" fill="#bae6fd" stroke="#78350f" strokeWidth="8" />
          <line x1="160" y1="0" x2="160" y2="360" stroke="#78350f" strokeWidth="6" />
          <line x1="0" y1="180" x2="320" y2="180" stroke="#78350f" strokeWidth="6" />
          <circle cx="95" cy="95" r="46" fill="#fef08a" opacity="0.65" />
        </g>
        {[490, 810].map((lx, idx) => (
          <g key={`lamp-${idx}`} transform={`translate(${lx}, 420)`}>
            <line x1="0" y1="0" x2="0" y2="230" stroke="#451a03" strokeWidth="5" />
            <polygon points="-42,265 42,265 24,225 -24,225" fill="#d97706" stroke="#1e293b" strokeWidth="4" />
            <circle cx="0" cy="272" r="52" fill="#fef08a" opacity={0.28 * warmGlow} />
          </g>
        ))}

        {/* Reassuring Spoken Speech Bubble Revealed After CoverBadge */}
        <g opacity={bubbleReveal} transform="translate(540, 860)">
          <rect x="-320" y="-54" width="640" height="108" rx="30" fill="#ffffff" stroke="#15803d" strokeWidth="5" />
          <polygon points="85,54 115,98 145,54" fill="#ffffff" stroke="#15803d" strokeWidth="4" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#15803d">
            💬 SAPAAN LEMBUT KE TEMAN:
          </text>
          <text x="0" y="26" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="800" fill="#1e293b">
            {"\"Tidak apa-apa, semua orang pernah keliru saat belajar!\""}
          </text>
        </g>

        <DedaunTopInfoCard
          title="☕ SAAT TEMAN BERBUAT SALAH • CEPAT MEMAAFKAN"
          line1="Ketika orang lain keliru dan merasa bersalah, hati kita langsung lapang"
          line2="menenangkan dirinya dengan kalimat hangat penuh pemakluman."
          strokeColor="#16a34a"
          titleColor="#15803d"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      {/* Apologetic Friend (Left) & Kind Comforting Protagonist (Right) Behind Cafe Table */}
      <div style={{ position: "absolute", left: 235, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" action="shocked" facing="right" scale={0.72} />
      </div>
      <div style={{ position: "absolute", left: 615, top: 1075 }}>
        <DedaunCharacter role="perantau" action="laugh" facing="left" scale={0.72} hideProps />
      </div>

      {/* FOREGROUND CAFE WOOD TABLE WITH SPILLED CUP & TISSUE */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <DedaunForegroundDesk x={155} width={770} tableY={1435} bodyFill="#92400e" panelFill="#78350f" trimFill="#b45309">
          <ellipse cx="265" cy="-4" rx="52" ry="8" fill="#78350f" />
          <rect x="200" y="-26" width="38" height="26" rx="5" fill="#ffffff" stroke="#1e293b" strokeWidth="3" transform="rotate(65, 219, -13)" />
          <rect x="520" y="-32" width="36" height="32" rx="5" fill="#fef08a" stroke="#1e293b" strokeWidth="3" />
          <text x="385" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fef08a">
            💚 MUDAH MEMAAFKAN KESALAHAN TEMAN
          </text>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (356 - 713f | 357f): SABAR MENYEMANGATI ORANG YANG SEDANG GAGAL
// ============================================================================
const Scene2SabarMenyemangatiOrangGagal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const cheerReveal = interpolate(frame, [130, 170], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#fde68a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sunsetParkWarmth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="55%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#sunsetParkWarmth)" />
        <circle cx="845" cy="595" r="88" fill="#fef08a" opacity="0.68" />

        {/* Quiet Dusk Park Trees & Warm Garden Lamp Post */}
        <g transform="translate(80, 1020)">
          <circle cx="95" cy="95" r="95" fill="#15803d" stroke="#14532d" strokeWidth="5" />
          <rect x="82" y="175" width="26" height="285" fill="#78350f" stroke="#451a03" strokeWidth="4" />
        </g>
        <g transform="translate(925, 910)">
          <rect x="-8" y="0" width="16" height="570" fill="#1e293b" />
          <circle cx="0" cy="-6" r="48" fill="#fef08a" opacity="0.34" />
          <circle cx="0" cy="-6" r="22" fill="#fde047" stroke="#b45309" strokeWidth="4" />
        </g>

        {/* Patient Reassuring Speech Bubble */}
        <g opacity={cheerReveal} transform="translate(540, 815)">
          <rect x="-335" y="-54" width="670" height="108" rx="30" fill="#ffffff" stroke="#d97706" strokeWidth="5" />
          <polygon points="85,54 115,98 145,54" fill="#ffffff" stroke="#d97706" strokeWidth="4" />
          <text x="0" y="-10" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#b45309">
            🌱 DUDUK SABAR MENYEMANGATI:
          </text>
          <text x="0" y="26" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18.5" fontWeight="800" fill="#1e293b">
            {"\"Proses tiap manusia berbeda, gagal hari ini bukan akhir!\""}
          </text>
        </g>

        <rect x="0" y="1480" width="1080" height="80" fill="#d6d3d1" stroke="#44403c" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        <DedaunTopInfoCard
          title="🤝 SABAR MENYEMANGATI ORANG TERDEKAT YANG GAGAL"
          line1="Saat sahabat jatuh terpuruk, kita rela meluangkan waktu duduk berlama-lama"
          line2="mengingatkan bahwa kegagalan hari ini bukanlah garis akhir perjalanan."
          strokeColor="#d97706"
          titleColor="#92400e"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      {/* Discouraged Friend (Left) & Patient Encouraging Protagonist (Right) Behind Park Tea Table */}
      <div style={{ position: "absolute", left: 255, top: 1075 }}>
        <DedaunCharacter role="sarjana" action="shocked" facing="right" scale={0.72} />
      </div>
      <div style={{ position: "absolute", left: 605, top: 1075 }}>
        <DedaunCharacter role="perantau" action="proud" facing="left" scale={0.72} hideProps />
      </div>

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <DedaunForegroundDesk x={185} width={710} tableY={1435} bodyFill="#78350f" panelFill="#451a03" trimFill="#d97706">
          <rect x="195" y="-18" width="120" height="18" rx="4" fill="#fee2e2" stroke="#dc2626" strokeWidth="3" />
          <rect x="465" y="-30" width="38" height="30" rx="5" fill="#bbf7d0" stroke="#15803d" strokeWidth="3" />
          <text x="355" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fef08a">
            ☕ MEMBERI SEMANGAT TULUS TANPA MENGHAKIMI
          </text>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (713 - 1028f | 315f): MURAH HATI MEMUJI PENCAPAIAN ORANG LAIN
// ============================================================================
const Scene3MurahHatiMemujiPencapaian: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const praisePop = spring({ frame: Math.max(0, frame - 110), fps, config: { damping: 12 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#dcfce7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x="0" y="0" width="1080" height="1480" fill="#ecfccb" />

        {/* Cheerful Office Celebration Bunting Banner Hung Between Columns */}
        <line x1="75" y1="680" x2="75" y2="1480" stroke="#78350f" strokeWidth="14" />
        <line x1="1005" y1="680" x2="1005" y2="1480" stroke="#78350f" strokeWidth="14" />
        <path d="M 75 720 Q 540 805 1005 720" fill="none" stroke="#16a34a" strokeWidth="8" />
        {[195, 345, 495, 645, 795, 925].map((fx, i) => (
          <polygon
            key={`flag-${i}`}
            points={`${fx - 26},745 ${fx + 26},745 ${fx},805`}
            fill={i % 2 === 0 ? "#facc15" : "#ef4444"}
            stroke="#0f172a"
            strokeWidth="3"
          />
        ))}

        {/* Warm Praise Speech Bubble From Protagonist */}
        <g transform={`translate(455, 915) scale(${praisePop})`}>
          <rect x="-295" y="-50" width="590" height="100" rx="28" fill="#ffffff" stroke="#16a34a" strokeWidth="5" />
          <polygon points="-135,50 -105,92 -75,50" fill="#ffffff" stroke="#16a34a" strokeWidth="4" />
          <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#15803d">
            👏 RINGAN MEMUJI REKAN:
          </text>
          <text x="0" y="24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#1e293b">
            {"\"Selamat ya! Kerja kerasmu memang pantas dirayakan!\""}
          </text>
        </g>

        <rect x="0" y="1480" width="1080" height="80" fill="#cbd5e1" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#475569" stroke="#0f172a" strokeWidth="6" />

        <DedaunTopInfoCard
          title="🎉 MURAH HATI MEMUJI PENCAPAIAN ORANG SEKITAR"
          line1="Ketika rekan sekitar meraih pencapaian baru, kita ikut tersenyum hangat"
          line2="serta menghargai setiap usaha keras mereka dengan hati yang lapang."
          strokeColor="#16a34a"
          titleColor="#15803d"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      {/* Proud Achiever Colleague Standing On Right Holding Trophy Vibe (feet at 1545) */}
      <div style={{ position: "absolute", left: 695, top: 1105 }}>
        <DedaunCharacter role="istri_pekerja" action="laugh" facing="left" scale={0.66} />
      </div>

      {/* Applauding Protagonist Behind Celebration Desk (top = 1075 behind tableY = 1435) */}
      <div style={{ position: "absolute", left: 225, top: 1075 }}>
        <DedaunCharacter role="perantau" action="laugh" facing="right" scale={0.72} hideProps />
      </div>

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <DedaunForegroundDesk x={115} width={485} tableY={1435} bodyFill="#92400e" panelFill="#78350f" trimFill="#d97706">
          {/* Golden Trophy Resting On Table */}
          <path d="M 355 -62 L 405 -62 L 395 -28 L 365 -28 Z" fill="#facc15" stroke="#78350f" strokeWidth="3.5" />
          <rect x="372" y="-28" width="16" height="28" fill="#d97706" stroke="#78350f" strokeWidth="3" />
          <text x="242" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fef08a">
            🏆 MENGAPRESIASI DENGAN TULUS
          </text>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1028 - 1392f | 364f): MENGHAKIMI DIRI HABIS-HABISAN DI DEPAN CERMIN
// Malam hari di kamar, kesalahan kecil berujung suara keras menghukum diri!
// ============================================================================
const Scene4MenghakimiDiriDiDepanCerminMalam: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const criticReveal = interpolate(frame, [140, 180], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rainCycle = (frame * 20) % 260;

  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Dark Quiet Midnight Bedroom Interior */}
        <rect x="0" y="0" width="1080" height="1520" fill="#0f172a" />
        <rect x="0" y="1520" width="1080" height="400" fill="#1e293b" stroke="#020617" strokeWidth="6" />

        {/* Right Bedroom Glass Window With Rain & Crescent Moon Outside */}
        <g transform="translate(740, 565)">
          <rect x="0" y="0" width="265" height="360" fill="#020617" stroke="#334155" strokeWidth="10" />
          {[45, 135, 210].map((rx, idx) => (
            <line
              key={`wrain-${idx}`}
              x1={rx}
              y1={40 + ((rainCycle + idx * 75) % 240)}
              x2={rx - 10}
              y2={75 + ((rainCycle + idx * 75) % 240)}
              stroke="#38bdf8"
              strokeWidth="3.5"
              opacity="0.7"
            />
          ))}
          <text x="132" y="395" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#94a3b8">
            🕛 LARUT MALAM
          </text>
        </g>

        {/* Left Framed Wooden Wall Mirror ("CERMIN DIRI") */}
        <g transform="translate(105, 680)">
          <rect x="0" y="0" width="265" height="480" rx="18" fill="#1e3a5f" stroke="#78350f" strokeWidth="12" />
          <line x1="45" y1="65" x2="125" y2="145" stroke="#bae6fd" strokeWidth="5" opacity="0.35" />
          <line x1="65" y1="125" x2="145" y2="205" stroke="#bae6fd" strokeWidth="4" opacity="0.28" />
          <text x="132" y="-22" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fca5a5">
            🪞 CERMIN DIRI SENDIRI
          </text>
        </g>

        {/* Sharp Harsh Self-Criticism Cloud Hovering Above Protagonist Head */}
        <g opacity={criticReveal} transform="translate(565, 765)">
          <text x="0" y="-45" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#ef4444" stroke="#020617" strokeWidth="6" paintOrder="stroke">
            ⚡ SUARA DI KEPALA TANPA BELAS KASIHAN:
          </text>
          <text x="0" y="8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="28" fontWeight="900" fill="#fecaca" stroke="#020617" strokeWidth="6" paintOrder="stroke">
            {"\"SALAH KECIL SAJA BISA KELIRU! TIDAK BECUS!\""}
          </text>
        </g>

        <DedaunTopInfoCard
          title="🪞 KELEMBUTAN HILANG DI DEPAN CERMIN DIRI SENDIRI"
          line1="Begitu diri sendiri berbuat kesalahan kecil di malam sunyi,"
          line2="suara hati langsung menghukum habis-habisan tanpa sedikit pun belas kasihan."
          bgColor="rgba(15, 23, 42, 0.96)"
          strokeColor="#ef4444"
          titleColor="#fca5a5"
          line1Color="#ffffff"
          line2Color="#fde047"
          popScale={cardPop}
        />
      </svg>

      {/* Self-Criticizing Protagonist Looking Distressed Into Wall Mirror Behind Desk (top = 1075 behind tableY = 1435) */}
      <div style={{ position: "absolute", left: 525, top: 1075 }}>
        <DedaunCharacter role="perantau" action="shocked" facing="left" scale={0.72} hideProps />
      </div>

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <DedaunForegroundDesk x={385} width={520} tableY={1435} bodyFill="#334155" panelFill="#1e293b" trimFill="#475569">
          <rect x="115" y="-14" width="135" height="14" rx="3" fill="#fee2e2" stroke="#ef4444" strokeWidth="3" />
          <text x="260" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fca5a5">
            😔 MENGHUKUM DIRI SEPANJANG MALAM
          </text>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1392 - 1686f | 294f): MERASA TERTINGGAL & MENCELA KETERLAMBATAN HIDUP
// ============================================================================
const Scene5MerasaTertinggalKeterlambatanHidup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const peerFastX = interpolate(frame, [0, 294], [485, 860]);
  const busX = interpolate(frame, [0, 294], [-340, 1140]);
  const wheelRot = frame * 14;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="overcastDuskRoad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="65%" stopColor="#334155" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#overcastDuskRoad)" />

        {/* Dim Streetlight Over Lone Pedestrian */}
        <g transform="translate(215, 760)">
          <rect x="-8" y="0" width="16" height="720" fill="#0f172a" />
          <circle cx="0" cy="-6" r="22" fill="#fde047" />
          <polygon points="0,-6 -130,720 130,720" fill="#fef08a" opacity="0.14" />
        </g>

        {/* Natural Sky Comparison Labels (Zero Giant Boxes!) */}
        <text x="540" y="645" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#fca5a5" stroke="#0f172a" strokeWidth="6" paintOrder="stroke">
          ⏳ MERASA LAMBAT DIBANDING TEMAN SEBAYA
        </text>
        <text x="540" y="695" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="800" fill="#e2e8f0" stroke="#0f172a" strokeWidth="5" paintOrder="stroke">
          Seakan Usaha Bertahun-Tahun Tidak Berarti Apa-Apa...
        </text>

        <rect x="0" y="1480" width="1080" height="80" fill="#94a3b8" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1740" x2="1080" y2="1740" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" />

        <DedaunTopInfoCard
          title="⏳ SAAT LANGKAH TERASA LEBIH LAMBAT DARI SEBAYA"
          line1="Ketika mengalami keterlambatan pencapaian hidup dibanding rekan sebaya,"
          line2="kita kerap mencela diri lemah dan melupakan usaha bertahun-tahun yang ditempuh."
          bgColor="rgba(15, 23, 42, 0.96)"
          strokeColor="#f97316"
          titleColor="#fdba74"
          line1Color="#ffffff"
          line2Color="#fca5a5"
          popScale={cardPop}
        />
      </svg>

      {/* Lonely Protagonist Watching Peers Rush Ahead On Sidewalk (feet at 1545) */}
      <div style={{ position: "absolute", left: 135, top: 1105 }}>
        <DedaunCharacter role="perantau" action="shocked" facing="right" scale={0.65} hideProps />
      </div>

      {/* Briskly Advancing Peers Ahead */}
      <div style={{ position: "absolute", left: peerFastX, top: 1105 }}>
        <DedaunCharacter role="sarjana" action="proud" facing="right" scale={0.64} />
      </div>

      {/* Fast City Bus Gliding Forward Past Road */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <DedaunForwardBus x={busX} y={1485} wheelRot={wheelRot} bodyFill="#0284c7" bannerText="ARUS KOTA CEPAT" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1686 - 2054f | 368f): PENUTUP — PERLAKUKAN DIRI SEPERTI SAHABAT BAIK
// ============================================================================
const Scene6PenutupPerlakukanDiriSepertiSahabat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const sunGlow = 1 + Math.sin(frame * 0.1) * 0.04;
  const busX = interpolate(frame, [0, 368], [-360, 1140]);
  const wheelRot = frame * 11;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="peacefulDawnSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fef9c3" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#peacefulDawnSky)" />

        {/* Radiant Hopeful Dawn Sun Over Peace Park Walkway */}
        <g transform={`translate(540, 625) scale(${sunGlow})`}>
          <circle cx="0" cy="0" r="155" fill="#fde047" opacity="0.34" />
          <circle cx="0" cy="0" r="102" fill="#facc15" opacity="0.72" />
        </g>

        {/* Shade Trees Along Clean Park Promenade */}
        {[125, 955].map((tx, i) => (
          <g key={`tree6-${i}`} transform={`translate(${tx}, 1060)`}>
            <circle cx="0" cy="95" r="88" fill="#16a34a" stroke="#14532d" strokeWidth="5" />
            <rect x="-12" y="175" width="24" height="245" fill="#78350f" stroke="#451a03" strokeWidth="4" />
          </g>
        ))}

        {/* Warm Closing Sky Affirmation Text */}
        <text x="540" y="925" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#14532d" stroke="#ffffff" strokeWidth="6" paintOrder="stroke">
          💚 BERHAK MENERIMA MAAF, KESABARAN &amp; TEPUKAN LEMBUT! ✨
        </text>

        <rect x="0" y="1480" width="1080" height="80" fill="#cbd5e1" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1740" x2="1080" y2="1740" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" />

        <DedaunTopInfoCard
          title="💚 PERLAKUKAN DIRIMU SEBAGAIMANA SAHABAT BAIKMU"
          line1="Sebagaimana kamu mudah memaafkan, menyemangati, dan memuji orang lain,"
          line2="kamu pun layak menerima kesabaran yang sama saat melangkah pelan."
          line3="Jadilah teman paling lembut bagi dirimu sendiri hari ini! 🌿"
          strokeColor="#16a34a"
          titleColor="#15803d"
          line2Color="#15803d"
          line3Color="#b45309"
          popScale={cardPop}
        />
      </svg>

      {/* Peaceful Protagonist & Warm Supportive Companion Together On Morning Sidewalk */}
      <div style={{ position: "absolute", left: 325, top: 1105 }}>
        <DedaunCharacter role="perantau" action="proud" facing="right" scale={0.66} hideProps />
      </div>
      <div style={{ position: "absolute", left: 605, top: 1105 }}>
        <DedaunCharacter role="tuan_rumah" action="laugh" facing="left" scale={0.66} />
      </div>

      {/* Gentle Morning Bus Passing Smoothly Along Clean Road */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <DedaunForwardBus x={busX} y={1485} wheelRot={wheelRot} bodyFill="#16a34a" bannerText="LANGKAH PELAN TAK APA ✓" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: MENGHAKIMI DIRI SENDIRI (LOCKED DEDAUN SHELL WITH BGM + SFX)
// ============================================================================
export const MenghakimiDiriSendiriExplainer: React.FC = () => {
  return (
    <DedaunSceneShell
      narrationFile="audio/menghakimi_diri_narasi.mp3"
      subtitleWords={SUBTITLE_WORDS}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="REFLEKSI DIRI"
      badgeTitle="KERAS PADA DIRI?"
      sfxLayer={
        <>
          <SceneSfxCue from={820} durationInFrames={30} sfx="stamp" volume={0.34} />
          <SceneSfxCue from={1060} durationInFrames={180} sfx="rain" volume={0.22} />
          <SceneSfxCue from={1420} durationInFrames={180} sfx="rain" volume={0.18} />
          <VehicleSfxCue from={1465} durationInFrames={84} kind="car_pass" volume={0.34} />
          <VehicleSfxCue from={1790} durationInFrames={84} kind="car_pass" volume={0.30} />
        </>
      }
    >
      <Series>
        <Series.Sequence durationInFrames={356}>
          <Scene1CepatMemaafkanKesalahanTeman />
        </Series.Sequence>
        <Series.Sequence durationInFrames={357}>
          <Scene2SabarMenyemangatiOrangGagal />
        </Series.Sequence>
        <Series.Sequence durationInFrames={315}>
          <Scene3MurahHatiMemujiPencapaian />
        </Series.Sequence>
        <Series.Sequence durationInFrames={364}>
          <Scene4MenghakimiDiriDiDepanCerminMalam />
        </Series.Sequence>
        <Series.Sequence durationInFrames={294}>
          <Scene5MerasaTertinggalKeterlambatanHidup />
        </Series.Sequence>
        <Series.Sequence durationInFrames={368}>
          <Scene6PenutupPerlakukanDiriSepertiSahabat />
        </Series.Sequence>
      </Series>
    </DedaunSceneShell>
  );
};
