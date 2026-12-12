import React from "react";

export type LivingBackdropPreset =
  | "outdoor_day"
  | "outdoor_sunset"
  | "indoor_room"
  | "indoor_office"
  | "indoor_night"
  | "maritime_coast";

export interface LivingBackdropProps {
  preset: LivingBackdropPreset;
}

/**
 * Reusable full-canvas living environment backdrop for TimeForge & Dedaun.
 * Replaces plain single-color gradients with layered nature, roads, or detailed interiors.
 */
export const LivingBackdrop: React.FC<LivingBackdropProps> = ({ preset }) => {
  if (preset === "indoor_office") {
    return (
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {/* Dinding Kantor Abu-Biru Bersih */}
        <rect x={0} y={0} width={1080} height={1340} fill="#e2e8f0" />
        {/* Papan Kaca / Whiteboard Kantor */}
        <rect x={70} y={400} width={480} height={310} rx={10} fill="#f8fafc" stroke="#64748b" strokeWidth={8} />
        <line x1={120} y1={480} x2={380} y2={480} stroke="#38bdf8" strokeWidth={8} strokeLinecap="round" />
        <line x1={120} y1={540} x2={460} y2={540} stroke="#94a3b8" strokeWidth={6} strokeLinecap="round" />
        <line x1={120} y1={600} x2={300} y2={600} stroke="#f59e0b" strokeWidth={6} strokeLinecap="round" />
        {/* Jendela Kantor Lebar dengan Pemandangan Gedung */}
        <rect x={640} y={340} width={380} height={540} rx={8} fill="#bae6fd" stroke="#475569" strokeWidth={10} />
        <rect x={700} y={620} width={90} height={255} fill="#64748b" />
        <rect x={820} y={540} width={110} height={335} fill="#475569" />
        {/* Meja Kerja Kantor & Monitor */}
        <rect x={0} y={1000} width={1080} height={340} fill="#cbd5e1" stroke="#475569" strokeWidth={4} />
        <rect x={0} y={985} width={1080} height={24} fill="#94a3b8" stroke="#334155" strokeWidth={3} />
        {/* Monitor Komputer */}
        <rect x={160} y={810} width={220} height={145} rx={8} fill="#1e293b" stroke="#0f172a" strokeWidth={5} />
        <rect x={175} y={825} width={190} height={115} fill="#38bdf8" opacity={0.85} />
        <rect x={255} y={955} width={30} height={30} fill="#475569" />
        {/* Lantai Kantor */}
        <rect x={0} y={1340} width={1080} height={580} fill="#475569" />
        <line x1={0} y1={1340} x2={1080} y2={1340} stroke="#1e293b" strokeWidth={6} />
      </svg>
    );
  }

  if (preset === "indoor_night") {
    return (
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {/* Dinding Kamar Malam Hangat-Gelap */}
        <rect x={0} y={0} width={1080} height={1340} fill="#1e293b" />
        {/* Jendela Malam (Bulan & Bintang) */}
        <rect x={720} y={320} width={300} height={620} rx={10} fill="#0f172a" stroke="#475569" strokeWidth={10} />
        <circle cx={910} cy={430} r={34} fill="#fef08a" />
        <circle cx={790} cy={400} r={4} fill="#ffffff" />
        <circle cx={840} cy={510} r={3} fill="#ffffff" />
        <circle cx={950} cy={560} r={4} fill="#ffffff" />
        {/* Cahaya Lampu Tidur Hangat */}
        <circle cx={260} cy={840} r={190} fill="#f59e0b" opacity={0.18} />
        {/* Meja Nakas / Counter Malam */}
        <rect x={0} y={1020} width={680} height={320} fill="#451a03" stroke="#1c1917" strokeWidth={5} />
        <path d="M 190 980 L 220 850 L 300 850 L 330 980 Z" fill="#f59e0b" stroke="#78350f" strokeWidth={4} />
        <rect x={252} y={980} width={16} height={40} fill="#78350f" />
        {/* Lantai Kayu Gelap */}
        <rect x={0} y={1340} width={1080} height={580} fill="#292524" />
        <line x1={0} y1={1340} x2={1080} y2={1340} stroke="#0c0a09" strokeWidth={6} />
      </svg>
    );
  }

  if (preset === "indoor_room") {
    return (
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        </defs>
        {/* Dinding Ruangan Hangat */}
        <rect x={0} y={0} width={1080} height={1340} fill="url(#wallGrad)" />
        {/* Backsplash Keramik Halus */}
        <rect x={0} y={760} width={780} height={260} fill="#bae6fd" opacity={0.45} />
        <line x1={0} y1={760} x2={780} y2={760} stroke="#94a3b8" strokeWidth={3} opacity={0.5} />

        {/* Rak Dinding Kiri dengan Toples Warna-Warni */}
        <rect x={40} y={530} width={440} height={22} rx={8} fill="#78350f" stroke="#451a03" strokeWidth={3} />
        <rect x={85} y={445} width={68} height={85} rx={12} fill="#2dd4bf" stroke="#134e4a" strokeWidth={4} />
        <rect x={185} y={425} width={76} height={105} rx={12} fill="#f97316" stroke="#7c2d12" strokeWidth={4} />
        <rect x={295} y={455} width={68} height={75} rx={12} fill="#fb923c" stroke="#7c2d12" strokeWidth={4} />

        {/* Jendela Besar dengan Tirai Teal */}
        <rect x={820} y={320} width={260} height={860} fill="#bae6fd" stroke="#78350f" strokeWidth={12} />
        <circle cx={960} cy={430} r={36} fill="#fde047" />
        <path d="M 826 980 Q 920 880 1074 960 L 1074 1174 L 826 1174 Z" fill="#22c55e" opacity={0.85} />
        {/* Tirai Kiri Jendela */}
        <rect x={810} y={310} width={115} height={890} rx={6} fill="#2a9d8f" stroke="#1e293b" strokeWidth={4} />
        <rect x={785} y={295} width={295} height={22} rx={8} fill="#78350f" />

        {/* Meja Counter Kayu di Belakang Karakter */}
        <rect x={0} y={1000} width={810} height={340} fill="#9a6b42" stroke="#451a03" strokeWidth={5} />
        <rect x={0} y={985} width={825} height={28} rx={6} fill="#b47b4a" stroke="#451a03" strokeWidth={4} />
        {[80, 160, 240, 320, 400, 480, 560, 640, 720].map((lx) => (
          <line key={lx} x1={lx} y1={1015} x2={lx} y2={1340} stroke="#451a03" strokeWidth={3} opacity={0.35} />
        ))}
        {/* Lampu Meja & Teko */}
        <path d="M 600 985 L 640 840 L 760 840 L 800 985 Z" fill="#f97316" stroke="#7c2d12" strokeWidth={4} opacity={0.9} />
        <rect x={180} y={955} width={210} height={30} rx={8} fill="#475569" />
        <path d="M 220 955 Q 220 845 285 845 Q 350 845 350 955 Z" fill="#cbd5e1" stroke="#334155" strokeWidth={4} />

        {/* Lantai Kayu */}
        <rect x={0} y={1340} width={1080} height={580} fill="#8b5e34" />
        <line x1={0} y1={1340} x2={1080} y2={1340} stroke="#451a03" strokeWidth={6} />
        <line x1={0} y1={1460} x2={1080} y2={1460} stroke="#451a03" strokeWidth={3} opacity={0.45} />
        <line x1={0} y1={1590} x2={1080} y2={1590} stroke="#451a03" strokeWidth={3} opacity={0.45} />
        <line x1={0} y1={1740} x2={1080} y2={1740} stroke="#451a03" strokeWidth={3} opacity={0.45} />
      </svg>
    );
  }

  if (preset === "maritime_coast") {
    return (
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <linearGradient id="seaSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0c4a6e" />
            <stop offset="65%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1080} height={1340} fill="url(#seaSky)" />
        {/* Awan Lembut */}
        <ellipse cx={220} cy={380} rx={120} ry={40} fill="#e0f2fe" opacity={0.35} />
        <ellipse cx={820} cy={460} rx={150} ry={45} fill="#e0f2fe" opacity={0.3} />
        {/* Lautan Berlapis */}
        <rect x={0} y={1340} width={1080} height={360} fill="#0369a1" />
        <path d="M 0 1440 Q 270 1410 540 1440 Q 810 1470 1080 1440" fill="none" stroke="#7dd3fc" strokeWidth={4} opacity={0.45} />
        <path d="M 0 1560 Q 270 1530 540 1560 Q 810 1590 1080 1560" fill="none" stroke="#7dd3fc" strokeWidth={4} opacity={0.35} />
        {/* Dermaga / Jalan Pesisir */}
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
        <line x1={0} y1={1790} x2={1080} y2={1790} stroke="#facc15" strokeWidth={4} strokeDasharray="32 24" />
      </svg>
    );
  }

  const isSunset = preset === "outdoor_sunset";

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <defs>
        <linearGradient id="outSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isSunset ? "#1e1b4b" : "#0b162c"} />
          <stop offset="55%" stopColor={isSunset ? "#4c1d95" : "#1e3a8a"} />
          <stop offset="100%" stopColor={isSunset ? "#c2410c" : "#0284c7"} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={1700} fill="url(#outSky)" />

      {/* Awan & Matahari/Bulan */}
      <circle cx={840} cy={460} r={65} fill={isSunset ? "#fb923c" : "#fde047"} opacity={0.85} />
      <ellipse cx={240} cy={420} rx={130} ry={42} fill="#f8fafc" opacity={0.18} />
      <ellipse cx={680} cy={350} rx={150} ry={46} fill="#f8fafc" opacity={0.14} />

      {/* Pegunungan Berlapis */}
      <path
        d="M 0 1240 Q 220 1040 460 1190 Q 720 1010 1080 1180 L 1080 1700 L 0 1700 Z"
        fill={isSunset ? "#312e81" : "#10213d"}
        opacity={0.75}
      />
      <path
        d="M 0 1360 Q 300 1240 600 1340 Q 860 1230 1080 1330 L 1080 1700 L 0 1700 Z"
        fill={isSunset ? "#1e1b4b" : "#142947"}
      />

      {/* Pepohonan Rindang Kiri & Kanan */}
      <circle cx={75} cy={1560} r={115} fill="#14532d" />
      <circle cx={155} cy={1595} r={85} fill="#166534" />
      <circle cx={1005} cy={1560} r={115} fill="#14532d" />
      <circle cx={925} cy={1595} r={85} fill="#166534" />

      {/* Jalan Raya Beraspal & Kanstin */}
      <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      <rect x={0} y={1700} width={1080} height={14} fill="#94a3b8" />
      <line x1={0} y1={1795} x2={1080} y2={1795} stroke="#facc15" strokeWidth={4} strokeDasharray="32 24" />
    </svg>
  );
};
