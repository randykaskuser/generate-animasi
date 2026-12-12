import React from "react";
import {
  AbsoluteFill,
  Audio,
  Series,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  DedaunCharacter,
  DedaunSubtitle,
  Watermark,
  WordCue,
} from "./components/dedaun";
import subtitlesData from "../content/waktu-dewasa/subtitles.json";

export const DURATION_IN_FRAMES = 2970; // 99.0s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// 1. KOMPONEN EFEK: PARTIKEL DAUN & DEBU CAHAYA WAKTU MELAYANG
// ============================================================================
const DedaunTimeAtmosphere: React.FC<{ leafCount?: number; mood?: "nostalgia" | "city" | "dusk" | "night" }> = ({
  leafCount = 8,
  mood = "nostalgia",
}) => {
  const frame = useCurrentFrame();

  const particleColor =
    mood === "nostalgia"
      ? "rgba(251, 191, 36, "
      : mood === "city"
      ? "rgba(148, 163, 184, "
      : mood === "dusk"
      ? "rgba(249, 115, 22, "
      : "rgba(253, 224, 71, ";

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      {/* Debu Cahaya Pendar Waktu */}
      {Array.from({ length: 12 }).map((_, i) => {
        const posX = (i * 90 + Math.sin(frame * 0.03 + i) * 60) % 1080;
        const posY = (250 + i * 115 + Math.cos(frame * 0.04 + i) * 50) % 1500;
        const pulse = (Math.sin(frame * 0.12 + i * 2) + 1) * 0.4 + 0.1;

        return (
          <div
            key={`dust-${i}`}
            style={{
              position: "absolute",
              top: posY,
              left: posX,
              width: 6,
              height: 6,
              borderRadius: "50%",
              backgroundColor: `${particleColor}${pulse})`,
              boxShadow: `0 0 12px ${particleColor}0.8)`,
            }}
          />
        );
      })}

      {/* Daun-daun Waktu Melayang Lembut */}
      {Array.from({ length: leafCount }).map((_, i) => {
        const fallSpeed = 1.2 + (i % 3) * 0.4;
        const leafY = (frame * fallSpeed + i * 220) % 2000;
        const leafX = 120 + i * 110 + Math.sin(frame * 0.04 + i) * 45;
        const leafRotate = (frame * 1.5 + i * 45) % 360;

        const leafFill = i % 2 === 0 ? "#f59e0b" : "#d97706";

        return (
          <svg
            key={`leaf-${i}`}
            viewBox="0 0 24 24"
            width={24 + (i % 3) * 6}
            height={24 + (i % 3) * 6}
            style={{
              position: "absolute",
              top: leafY,
              left: leafX,
              transform: `rotate(${leafRotate}deg)`,
              opacity: 0.55,
            }}
          >
            <path
              d="M12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2ZM12 20C7.6 20 4 16.4 4 12C4 7.6 7.6 4 12 4C16.4 4 20 7.6 20 12C20 16.4 16.4 20 12 20Z"
              fill="none"
            />
            <path
              d="M17 8C8 10 5 16 5 16C5 16 11 15 15 11C17 9 17 8 17 8Z"
              fill={leafFill}
            />
          </svg>
        );
      })}
    </div>
  );
};

// ============================================================================
// 2. KOMPONEN VEKTOR SCENE 1: MASA KECIL YANG PANJANG & ABADI
// ============================================================================
interface MasaKecilAbadi2DProps {
  scale?: number;
}

const MasaKecilAbadi2D: React.FC<MasaKecilAbadi2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const kiteFloat = Math.sin(frame * 0.08) * 12;
  const pendulumAngle = Math.sin(frame * 0.05) * 18;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(180,83,9,0.35))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          {/* Langit Sore Nostalgia */}
          <linearGradient id="childhoodSunset" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ea580c" />
            <stop offset="40%" stopColor="#f59e0b" />
            <stop offset="80%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#fffbeb" />
          </linearGradient>

          {/* Gradien Kayu Jam Dinding Tua */}
          <linearGradient id="woodClock" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="50%" stopColor="#92400e" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>
        </defs>

        {/* Frame Kartu Dedaun */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#childhoodSunset)" stroke="#f59e0b" strokeWidth="4" />

        {/* Siluet Lapangan Rumput & Bukit Sore */}
        <path d="M 10 440 Q 240 380 480 430 Q 700 460 850 420 L 850 630 L 10 630 Z" fill="#65a30d" />
        <path d="M 10 490 Q 350 440 600 500 Q 750 520 850 480 L 850 630 L 10 630 Z" fill="#4d7c0f" />

        {/* Matahari Sore Bulat Lembut */}
        <circle cx="200" cy="220" r="65" fill="#fef08a" opacity="0.85" />
        <circle cx="200" cy="220" r="85" fill="#fef08a" opacity="0.3" />

        {/* ================================================================ */}
        {/* LAYANG-LAYANG MELIUK TINGGI DI LANGIT                             */}
        {/* ================================================================ */}
        <g transform={`translate(${560}, ${160 + kiteFloat}) rotate(15)`}>
          {/* Badan Layang-Layang Belah Ketupat */}
          <polygon points="0,-45 35,0 0,60 -35,0" fill="#dc2626" stroke="#facc15" strokeWidth="2.5" />
          <polygon points="0,-45 0,60 35,0" fill="#ea580c" />
          {/* Rangka Bambu Silang */}
          <line x1="0" y1="-45" x2="0" y2="60" stroke="#fef08a" strokeWidth="2" />
          <line x1="-35" y1="0" x2="35" y2="0" stroke="#fef08a" strokeWidth="2" />
          {/* Ekor Pita Layang-Layang */}
          <path
            d={`M 0 60 Q ${15 + Math.sin(frame * 0.1) * 10} 90 ${Math.cos(frame * 0.1) * 15} 125 Q ${-10 + Math.sin(frame * 0.1) * 10} 160 0 190`}
            fill="none"
            stroke="#facc15"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Benang Layang-Layang ke Arah Tanah */}
          <line x1="0" y1="10" x2="-220" y2="350" stroke="#f8fafc" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.7" />
        </g>

        {/* ================================================================ */}
        {/* JAM DINDING PENDULUM KAYU LAMBAT MASA KECIL                       */}
        {/* ================================================================ */}
        <g transform="translate(190, 110)">
          {/* Kotak Jam Kayu */}
          <rect x="-65" y="0" width="130" height="190" rx="16" fill="url(#woodClock)" stroke="#d97706" strokeWidth="3" />
          {/* Dial Jam Putih */}
          <circle cx="0" cy="65" r="45" fill="#fffbeb" stroke="#78350f" strokeWidth="3" />
          {/* Angka & Jarum Jam Lambat */}
          <line x1="0" y1="65" x2="0" y2="35" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
          <line x1="0" y1="65" x2="22" y2="65" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
          <circle cx="0" cy="65" r="5" fill="#dc2626" />

          {/* Pendulum Jam Berayun Santai */}
          <g transform={`rotate(${pendulumAngle}, 0, 110)`}>
            <line x1="0" y1="110" x2="0" y2="165" stroke="#facc15" strokeWidth="3" />
            <circle cx="0" cy="165" r="14" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />
          </g>

          <rect x="-55" y="-12" width="110" height="24" rx="6" fill="#78350f" />
          <text x="0" y="5" fill="#fef08a" fontSize="12" fontWeight="900" textAnchor="middle">
            WAKTU LAMBAT
          </text>
        </g>

        {/* Banner Kartu Kenangan Manis */}
        <g transform="translate(110, 510)">
          <rect x="0" y="0" width="640" height="90" rx="16" fill="#451a03" stroke="#f59e0b" strokeWidth="3" />
          <text x="320" y="34" fill="#fef08a" fontSize="18" fontWeight="900" textAnchor="middle" letterSpacing="1">
            WAKTU KECIL: SATU TAHUN TERASA SEPERTI ABADI
          </text>
          <text x="320" y="62" fill="#fed7aa" fontSize="14" fontWeight="600" textAnchor="middle">
            Menunggu Liburan Kenaikan Kelas & Bermain Layangan Hingga Magrib
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. KOMPONEN VEKTOR SCENE 2: SIKLUS RUTINITAS HARIAN ORANG DEWASA
// ============================================================================
interface RutinitasOrangDewasa2DProps {
  scale?: number;
}

const RutinitasOrangDewasa2D: React.FC<RutinitasOrangDewasa2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const carDrive = ((frame * 1.5) % 60) - 30;
  const clockShake = Math.sin(frame * 0.4) * 3;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(30,41,59,0.4))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="cityNight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          <linearGradient id="roadGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="50%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>

        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#cityNight)" stroke="#64748b" strokeWidth="4" />

        {/* ================================================================ */}
        {/* 4 KOTAK SIKLUS RUTINITAS: ALARM, MACET, KANTOR, KELELAHAN        */}
        {/* ================================================================ */}

        {/* 1. ALARM PAGI 06:00 & KOPI */}
        <g transform="translate(60, 50)">
          <rect x="0" y="0" width="340" height="190" rx="16" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.5" />
          {/* Jam Weker Bergetar */}
          <g transform={`translate(80, 85) rotate(${clockShake})`}>
            <circle cx="0" cy="0" r="38" fill="#ef4444" stroke="#ffffff" strokeWidth="3" />
            <circle cx="0" cy="0" r="30" fill="#ffffff" />
            {/* Lonceng Weker Atas */}
            <circle cx="-26" cy="-30" r="10" fill="#facc15" stroke="#78350f" strokeWidth="2" />
            <circle cx="26" cy="-30" r="10" fill="#facc15" stroke="#78350f" strokeWidth="2" />
            {/* Jarum Jam 06:00 */}
            <line x1="0" y1="0" x2="0" y2="18" stroke="#1e293b" strokeWidth="3" />
            <line x1="0" y1="0" x2="0" y2="-20" stroke="#1e293b" strokeWidth="4" />
          </g>

          {/* Cangkir Kopi To-Go */}
          <g transform="translate(240, 60)">
            <polygon points="-22,0 22,0 16,65 -16,65" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
            <rect x="-26" y="-8" width="52" height="12" rx="4" fill="#0284c7" />
            <rect x="-18" y="20" width="36" height="24" rx="2" fill="#78350f" />
            {/* Asap Kopi */}
            <path d="M -6 -12 Q -12 -25 -4 -35" fill="none" stroke="#e2e8f0" strokeWidth="2" opacity="0.6" />
            <path d="M 6 -12 Q 12 -25 4 -35" fill="none" stroke="#e2e8f0" strokeWidth="2" opacity="0.6" />
          </g>

          <text x="170" y="155" fill="#fef08a" fontSize="16" fontWeight="900" textAnchor="middle">
            06:00 WIB: BUNYI ALARM YANG SAMA
          </text>
          <text x="170" y="175" fill="#cbd5e1" fontSize="12" fontWeight="600" textAnchor="middle">
            Terburu-buru Menyeruput Kopi Pagi
          </text>
        </g>

        {/* 2. KEMACETAN JALAN RAYA & LAMPU REM */}
        <g transform="translate(460, 50)">
          <rect x="0" y="0" width="340" height="190" rx="16" fill="#1e293b" stroke="#ef4444" strokeWidth="2.5" />
          {/* Jalan Beraspal */}
          <rect x="20" y="45" width="300" height="70" rx="8" fill="url(#roadGradient)" stroke="#475569" strokeWidth="2" />
          <line x1="30" y1="80" x2="310" y2="80" stroke="#facc15" strokeWidth="3" strokeDasharray="16 12" />

          {/* Deretan Mobil Macet Merayap Pelan */}
          <g transform={`translate(${60 + carDrive}, 65)`}>
            <rect x="0" y="0" width="45" height="22" rx="5" fill="#ef4444" />
            <circle cx="8" cy="11" r="4" fill="#fef08a" />
            <circle cx="37" cy="11" r="4" fill="#dc2626" />
          </g>
          <g transform={`translate(${130 + carDrive}, 65)`}>
            <rect x="0" y="0" width="45" height="22" rx="5" fill="#3b82f6" />
            <circle cx="8" cy="11" r="4" fill="#fef08a" />
            <circle cx="37" cy="11" r="4" fill="#dc2626" />
          </g>
          <g transform={`translate(${200 + carDrive}, 65)`}>
            <rect x="0" y="0" width="45" height="22" rx="5" fill="#eab308" />
            <circle cx="8" cy="11" r="4" fill="#fef08a" />
            <circle cx="37" cy="11" r="4" fill="#dc2626" />
          </g>

          <text x="170" y="155" fill="#fca5a5" fontSize="16" fontWeight="900" textAnchor="middle">
            TERJEBAK KEMACETAN PANJANG
          </text>
          <text x="170" y="175" fill="#cbd5e1" fontSize="12" fontWeight="600" textAnchor="middle">
            Deretan Lampu Rem Merah di Jam Sibuk
          </text>
        </g>

        {/* 3. MENATAP LAYAR MONITOR KANTOR 8-10 JAM */}
        <g transform="translate(60, 270)">
          <rect x="0" y="0" width="340" height="190" rx="16" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
          {/* Monitor Laptop Kantor */}
          <rect x="80" y="35" width="180" height="95" rx="8" fill="#0284c7" stroke="#e0f2fe" strokeWidth="3" />
          <rect x="95" y="48" width="150" height="70" fill="#0f172a" />
          {/* Grafik Batang Pekerjaan */}
          <rect x="110" y="85" width="16" height="25" fill="#38bdf8" />
          <rect x="135" y="70" width="16" height="40" fill="#4ade80" />
          <rect x="160" y="60" width="16" height="50" fill="#facc15" />
          <rect x="185" y="75" width="16" height="35" fill="#f87171" />
          {/* Kaki Penyangga Monitor */}
          <line x1="170" y1="130" x2="170" y2="145" stroke="#94a3b8" strokeWidth="6" />
          <line x1="130" y1="145" x2="210" y2="145" stroke="#94a3b8" strokeWidth="4" />

          <text x="170" y="165" fill="#7dd3fc" fontSize="15" fontWeight="900" textAnchor="middle">
            MENATAP LAYAR MONITOR
          </text>
          <text x="170" y="182" fill="#cbd5e1" fontSize="12" fontWeight="600" textAnchor="middle">
            Menyelesaikan Tumpukan Spreadsheet & Email
          </text>
        </g>

        {/* 4. PULANG KELELAHAN HANYA UNTUK TIDUR */}
        <g transform="translate(460, 270)">
          <rect x="0" y="0" width="340" height="190" rx="16" fill="#1e293b" stroke="#a855f7" strokeWidth="2.5" />
          {/* Kasur & Bantal Tidur */}
          <rect x="50" y="60" width="240" height="75" rx="12" fill="#334155" stroke="#a855f7" strokeWidth="2" />
          <rect x="70" y="75" width="50" height="30" rx="8" fill="#f8fafc" />
          {/* Selimut */}
          <path d="M 110 85 L 280 85 L 280 130 L 110 130 Z" fill="#6366f1" rx="6" />
          {/* Zzz Tidur */}
          <text x="210" y="55" fill="#c084fc" fontSize="20" fontWeight="900">
            Zzz...
          </text>

          <text x="170" y="165" fill="#d8b4fe" fontSize="15" fontWeight="900" textAnchor="middle">
            PULANG KELELAHAN LALU TIDUR
          </text>
          <text x="170" y="182" fill="#cbd5e1" fontSize="12" fontWeight="600" textAnchor="middle">
            Mengulang Siklus yang Sama Esok Hari
          </text>
        </g>

        {/* Banner Siklus Rutinitas */}
        <g transform="translate(100, 500)">
          <rect x="0" y="0" width="660" height="95" rx="16" fill="#020617" stroke="#f59e0b" strokeWidth="3" />
          <text x="330" y="36" fill="#fef08a" fontSize="18" fontWeight="900" textAnchor="middle" letterSpacing="1">
            SIKLUS IDENTIK YANG BERPUTAR TANPA HENTI
          </text>
          <text x="330" y="64" fill="#e2e8f0" fontSize="14" fontWeight="600" textAnchor="middle">
            Bangun Pagi ➔ Macet ➔ Bekerja ➔ Pulang Kelelahan ➔ Tidur
          </text>
          <text x="330" y="84" fill="#94a3b8" fontSize="12" fontWeight="500" textAnchor="middle">
            Pola yang Berulang Membuat Otak Berhenti Merekam Hari Sebagai Hal Baru
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 4. KOMPONEN VEKTOR SCENE 3: ILUSI WAKTU & KALENDER BERLARI KENCANG
// ============================================================================
interface IlusiWaktuOtak2DProps {
  scale?: number;
}

const IlusiWaktuOtak2D: React.FC<IlusiWaktuOtak2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const sandFall = (frame * 4) % 120;
  const calendarSway = Math.sin(frame * 0.15) * 8;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(234,179,8,0.35))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <radialGradient id="hourglassGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#78350f" />
          </radialGradient>
        </defs>

        <rect x="10" y="10" width="840" height="620" rx="24" fill="#1c1917" stroke="#eab308" strokeWidth="4" />

        {/* ================================================================ */}
        {/* JAM PASIR RAKSASA BERCELUP CAHAYA EMAS DI KIRI                  */}
        {/* ================================================================ */}
        <g transform="translate(190, 240)">
          {/* Bingkai Kayu Jam Pasir */}
          <rect x="-85" y="-170" width="170" height="24" rx="6" fill="#78350f" stroke="#ca8a04" strokeWidth="3" />
          <rect x="-85" y="150" width="170" height="24" rx="6" fill="#78350f" stroke="#ca8a04" strokeWidth="3" />
          <line x1="-70" y1="-150" x2="-70" y2="150" stroke="#ca8a04" strokeWidth="5" />
          <line x1="70" y1="-150" x2="70" y2="150" stroke="#ca8a04" strokeWidth="5" />

          {/* Kaca Jam Pasir Berbentuk Segitiga Kembar */}
          <path
            d="M -60 -150 L 60 -150 Q 0 -20 0 0 Q 0 20 60 150 L -60 150 Q 0 20 0 0 Q 0 -20 -60 -150 Z"
            fill="rgba(254, 240, 138, 0.15)"
            stroke="#facc15"
            strokeWidth="3"
          />

          {/* Pasir di Ruang Atas (Menyusut) */}
          <path d="M -45 -140 Q 0 -100 45 -140 L 25 -50 Q 0 -20 -25 -50 Z" fill="#f59e0b" />

          {/* Aliran Pasir Jatuh Cepat */}
          <line x1="0" y1="0" x2="0" y2="140" stroke="#fef08a" strokeWidth="3" strokeDasharray="8 6" strokeDashoffset={-sandFall} />

          {/* Pasir di Ruang Bawah (Membubung Cepat) */}
          <path d="M -50 140 Q 0 70 50 140 Z" fill="#f59e0b" />

          <text x="0" y="200" fill="#fef08a" fontSize="16" fontWeight="900" textAnchor="middle">
            PASIR WAKTU BERGULIR
          </text>
        </g>

        {/* ================================================================ */}
        {/* LEMBARAN KALENDER ROBEK TERBANG DITIUP ANGIN                     */}
        {/* ================================================================ */}
        {/* Kalender 1: SENIN ➔ JUMAT */}
        <g transform={`translate(480, 120) rotate(${calendarSway})`}>
          <rect x="0" y="0" width="310" height="150" rx="14" fill="#ffffff" stroke="#ef4444" strokeWidth="3" />
          <rect x="0" y="0" width="310" height="42" rx="14" fill="#dc2626" />
          <text x="155" y="28" fill="#ffffff" fontSize="18" fontWeight="900" textAnchor="middle">
            SENIN ➔ JUMAT
          </text>
          <text x="155" y="80" fill="#1e293b" fontSize="22" fontWeight="900" textAnchor="middle">
            5 HARI TERLEWAT
          </text>
          <text x="155" y="115" fill="#64748b" fontSize="14" fontWeight="700" textAnchor="middle">
            "Rasanya Baru Kemarin Masuk Kantor..."
          </text>
        </g>

        {/* Kalender 2: JANUARI ➔ DESEMBER */}
        <g transform={`translate(480, 300) rotate(${-calendarSway})`}>
          <rect x="0" y="0" width="310" height="150" rx="14" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
          <rect x="0" y="0" width="310" height="42" rx="14" fill="#0284c7" />
          <text x="155" y="28" fill="#ffffff" fontSize="18" fontWeight="900" textAnchor="middle">
            JANUARI ➔ DESEMBER
          </text>
          <text x="155" y="80" fill="#1e293b" fontSize="22" fontWeight="900" textAnchor="middle">
            1 TAHUN BERGANTI!
          </text>
          <text x="155" y="115" fill="#64748b" fontSize="14" fontWeight="700" textAnchor="middle">
            "Tanpa Terasa Tahun Baru Lagi..."
          </text>
        </g>

        {/* Banner Penjelasan Sains Otak */}
        <g transform="translate(100, 500)">
          <rect x="0" y="0" width="660" height="95" rx="16" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="330" y="36" fill="#facc15" fontSize="18" fontWeight="900" textAnchor="middle" letterSpacing="1">
            PENJELASAN PSIKOLOGIS: RUTINITAS MENGHAPUS JEJAK WAKTU
          </text>
          <text x="330" y="64" fill="#e2e8f0" fontSize="14" fontWeight="600" textAnchor="middle">
            Otak Mengukur Waktu dari Momen & Pengalaman Baru
          </text>
          <text x="330" y="84" fill="#94a3b8" fontSize="12" fontWeight="500" textAnchor="middle">
            Ketika Hari Terlalu Serupa, Otak Memadatkan Ingatan Sehingga Terasa Singkat
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 5. KOMPONEN VEKTOR SCENE 4: ORANG TUA MENUA & MOMEN YANG TERLEWATKAN
// ============================================================================
interface KeluargaDanSahabatMenua2DProps {
  scale?: number;
}

const KeluargaDanSahabatMenua2D: React.FC<KeluargaDanSahabatMenua2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const phoneGlow = (Math.sin(frame * 0.15) + 1) * 0.5;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(180,83,9,0.35))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="melancholySunset" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="50%" stopColor="#78350f" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
        </defs>

        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#melancholySunset)" stroke="#f59e0b" strokeWidth="4" />

        {/* ================================================================ */}
        {/* BINGKAI FOTO HANGAT KELUARGA DENGAN ORANG TUA RAMBUT PUTIH       */}
        {/* ================================================================ */}
        <g transform="translate(100, 70)">
          {/* Bingkai Emas Klasik */}
          <rect x="0" y="0" width="310" height="380" rx="16" fill="#1c1917" stroke="#facc15" strokeWidth="5" />
          <rect x="15" y="15" width="280" height="310" fill="#292524" />

          {/* Siluet Orang Tua Berambut Putih Duduk di Kursi Teras */}
          <circle cx="155" cy="110" r="42" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
          {/* Rambut Putih Lembut */}
          <path d="M 115 105 Q 155 60 195 105 Q 185 85 155 85 Q 125 85 115 105 Z" fill="#ffffff" />
          {/* Tubuh & Baju Batik Hangat */}
          <path d="M 110 150 Q 155 140 200 150 L 215 260 L 95 260 Z" fill="#a16207" stroke="#eab308" strokeWidth="2" />

          {/* Secangkir Teh Hangat di Meja Samping */}
          <rect x="200" y="220" width="45" height="35" rx="4" fill="#78350f" />
          <rect x="210" y="205" width="22" height="15" rx="3" fill="#ffffff" />
          <path d="M 221 200 Q 225 190 221 180" fill="none" stroke="#fed7aa" strokeWidth="2" />

          <text x="155" y="355" fill="#fde047" fontSize="16" fontWeight="900" textAnchor="middle">
            ORANG TUA YANG KIAN MENUA
          </text>
        </g>

        {/* ================================================================ */}
        {/* SMARTPHONE DENGAN PESAN KELUARGA & JANJI SAHABAT TERTUNDA        */}
        {/* ================================================================ */}
        <g transform="translate(460, 60)">
          {/* Badan Smartphone Hitam */}
          <rect x="0" y="0" width="310" height="400" rx="24" fill="#0f172a" stroke="#64748b" strokeWidth={3 + phoneGlow * 2} />
          {/* Layar Smartphone */}
          <rect x="12" y="25" width="286" height="350" rx="14" fill="#1e293b" />

          {/* Notifikasi Chat WhatsApp dari Ibu */}
          <g transform="translate(25, 45)">
            <rect x="0" y="0" width="260" height="90" rx="10" fill="#065f46" stroke="#34d399" strokeWidth={1.5 + phoneGlow * 1.5} />
            <text x="15" y="25" fill="#a7f3d0" fontSize="13" fontWeight="900">
              💬 Ibu di Kampung
            </text>
            <text x="15" y="48" fill="#ffffff" fontSize="12" fontWeight="700">
              "Kapan ada waktu pulang nak?
            </text>
            <text x="15" y="68" fill="#ffffff" fontSize="12" fontWeight="700">
              Ibu masak makanan kesukaanmu..."
            </text>
          </g>

          {/* Pesan Balasan Sibuk / Tertunda */}
          <g transform="translate(45, 150)">
            <rect x="0" y="0" width="240" height="60" rx="10" fill="#334155" />
            <text x="15" y="25" fill="#f8fafc" fontSize="11" fontWeight="600">
              "Nanti ya Bu, minggu ini lembur
            </text>
            <text x="15" y="45" fill="#f8fafc" fontSize="11" fontWeight="600">
              banyak deadline kantor..."
            </text>
          </g>

          {/* Notifikasi Janji Sahabat Tertunda */}
          <g transform="translate(25, 230)">
            <rect x="0" y="0" width="260" height="80" rx="10" fill="#78350f" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="15" y="25" fill="#fef08a" fontSize="13" fontWeight="900">
              ☕ Grup Sahabat Lama
            </text>
            <text x="15" y="48" fill="#ffffff" fontSize="12" fontWeight="600">
              "Kapan kita bisa ngopi bareng lagi?"
            </text>
            <text x="15" y="68" fill="#fed7aa" fontSize="11" fontWeight="600">
              (Sudah 2 tahun tertunda karena sibuk)
            </text>
          </g>
        </g>

        {/* Banner Refleksi Hati */}
        <g transform="translate(100, 500)">
          <rect x="0" y="0" width="660" height="95" rx="16" fill="#1c1917" stroke="#f59e0b" strokeWidth="3" />
          <text x="330" y="36" fill="#fef08a" fontSize="18" fontWeight="900" textAnchor="middle" letterSpacing="1">
            MOMEN BERHARGA YANG SERING TERLEWATKAN
          </text>
          <text x="330" y="64" fill="#fed7aa" fontSize="14" fontWeight="600" textAnchor="middle">
            Rambut Orang Tua Memutih & Canda Tawa yang Tertunda Alasan Sibuk
          </text>
          <text x="330" y="84" fill="#cbd5e1" fontSize="12" fontWeight="500" textAnchor="middle">
            Kita Mengejar Masa Depan, Tapi Lupa Mereka Juga Memiliki Batas Waktu
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 6. KOMPONEN VEKTOR SCENE 5: EPILOG MELAMBATKAN LANGKAH & HADIR HARI INI
// ============================================================================
interface MelambatkanLangkah2DProps {
  scale?: number;
}

const MelambatkanLangkah2D: React.FC<MelambatkanLangkah2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const teaSteam = Math.sin(frame * 0.1) * 6;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(245,158,11,0.4))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="warmEpilogue" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="50%" stopColor="#172554" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <radialGradient id="windowGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#172554" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#warmEpilogue)" stroke="#facc15" strokeWidth="4" />

        {/* Pendaran Cahaya Hangat Jendela Rumah */}
        <circle cx="430" cy="230" r="220" fill="url(#windowGlow)" />

        {/* Jendela Rumah Kayu Berlampu Hangat */}
        <g transform="translate(320, 100)">
          <rect x="0" y="0" width="220" height="200" rx="14" fill="#fef3c7" stroke="#78350f" strokeWidth="8" />
          <line x1="110" y1="0" x2="110" y2="200" stroke="#78350f" strokeWidth="6" />
          <line x1="0" y1="100" x2="220" y2="100" stroke="#78350f" strokeWidth="6" />
          {/* Siluet Bintang Malam di Luar Jendela */}
          <circle cx="45" cy="45" r="3" fill="#f59e0b" />
          <circle cx="170" cy="35" r="3" fill="#f59e0b" />
        </g>

        {/* Meja Kayu & Secangkir Teh Hangat Melati */}
        <g transform="translate(330, 310)">
          {/* Meja Bundar Kayu Hangat */}
          <ellipse cx="100" cy="90" rx="180" ry="40" fill="#78350f" stroke="#d97706" strokeWidth="3" />

          {/* Cangkir Keramik Teh Hangat */}
          <rect x="80" y="45" width="40" height="35" rx="6" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
          <path d="M 120 53 Q 135 60 120 70" fill="none" stroke="#94a3b8" strokeWidth="3" />
          {/* Air Teh Cokelat Keemasan */}
          <ellipse cx="100" cy="48" rx="18" ry="6" fill="#b45309" />

          {/* Asap Teh Hangat Bergulir */}
          <path
            d={`M 95 40 Q ${90 + teaSteam} 25 ${102 - teaSteam} 10 Q ${105 + teaSteam} -5 98 -20`}
            fill="none"
            stroke="#fef3c7"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.75"
          />
          <path
            d={`M 105 40 Q ${112 - teaSteam} 25 ${98 + teaSteam} 10 Q ${102 - teaSteam} -5 106 -20`}
            fill="none"
            stroke="#fef3c7"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.55"
          />

          {/* Piring Camilan Sederhana */}
          <ellipse cx="160" cy="85" rx="30" ry="12" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.5" />
          <circle cx="155" cy="83" r="6" fill="#ca8a04" />
          <circle cx="168" cy="83" r="6" fill="#ca8a04" />
        </g>

        {/* Lencana Emas: Hadir Hari Ini */}
        <g transform="translate(350, 40)">
          <rect x="0" y="0" width="160" height="32" rx="16" fill="#ca8a04" stroke="#fef08a" strokeWidth="2" />
          <text x="80" y="21" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle">
            ✨ HADIR HARI INI
          </text>
        </g>

        {/* Banner Pesan Moral Filosofis */}
        <g transform="translate(100, 480)">
          <rect x="0" y="0" width="660" height="115" rx="16" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="330" y="35" fill="#fef08a" fontSize="20" fontWeight="900" textAnchor="middle" letterSpacing="1">
            WAKTU SEJATINYA TIDAK PERNAH BERTAMBAH CEPAT
          </text>
          <text x="330" y="65" fill="#e2e8f0" fontSize="15" fontWeight="700" textAnchor="middle">
            Yang Berubah Adalah Cara Kita Menjalaninya
          </text>
          <text x="330" y="92" fill="#fef3c7" fontSize="14" fontWeight="600" textAnchor="middle">
            Melambatkan Langkah, Menikmati Secangkir Teh, & Hadir Utuh untuk yang Dicintai
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// KOMPOSISI UTAMA: WAKTU DEWASA EXPLAINER (GAYA DEDAUN)
// ============================================================================
export const WaktuDewasaExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }} durationInFrames={2941}>
      {/* 1. Track Audio Narasi Utama Edge-TTS */}
      <Audio src={staticFile("audio/waktu_dewasa_narasi.mp3")} />

      {/* 2. Rangkaian Adegan Seri Dedaun (5 Scene Terstruktur Total 2970 Frame) */}
      <Series>
        {/* ================================================================== */}
        {/* SCENE 1 (0 - 580 frames / 0 - 19.33s)                              */}
        {/* Waktu Masa Kecil yang Terasa Panjang & Abadi                       */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={580}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #ea580c 0%, #d97706 40%, #78350f 100%)",
            }}
          >
            <DedaunTimeAtmosphere mood="nostalgia" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#78350f",
                borderRadius: "9999px",
                color: "#fef08a",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(120, 53, 15, 0.4)",
                zIndex: 20,
              }}
            >
              🪁 NOSTALGIA MASA KECIL
            </div>

            {/* Header Deskripsi */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#451a03",
                border: "3px solid #f59e0b",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontSize: "30px",
                  fontWeight: 900,
                  color: "#fde047",
                  fontFamily: "Poppins, sans-serif",
                  letterSpacing: "0.5px",
                }}
              >
                KENAPA WAKTU DULU TERASA LAMBAT?
              </div>
              <div
                style={{
                  fontSize: "15px",
                  color: "#fef3c7",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                Sore yang Panjang untuk Layang-Layang & Liburan yang Terasa Selamanya
              </div>
            </div>

            {/* Ilustrasi Masa Kecil Abadi */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <MasaKecilAbadi2D scale={0.96} />
            </div>

            {/* Lantai Lapangan Rumput */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#365314",
                borderTop: "6px solid #84cc16",
                zIndex: 5,
              }}
            />

            {/* Karakter Anak Bermain */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="rakyat_jelata" facing="right" scale={0.86} action="laugh" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="rakyat_jelata" facing="left" scale={0.82} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 2 (580 - 1400 frames / 19.33 - 46.67s)                       */}
        {/* Siklus Rutinitas Orang Dewasa: Alarm, Macet, Kantor, Tidur          */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={820}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #0f172a 0%, #1e293b 50%, #334155 100%)",
            }}
          >
            <DedaunTimeAtmosphere mood="city" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#0284c7",
                borderRadius: "9999px",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(2, 132, 199, 0.4)",
                zIndex: 20,
              }}
            >
              💼 LINGKARAN RUTINITAS
            </div>

            {/* Header Deskripsi */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#0f172a",
                border: "3px solid #38bdf8",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontSize: "30px",
                  fontWeight: 900,
                  color: "#38bdf8",
                  fontFamily: "Poppins, sans-serif",
                  letterSpacing: "0.5px",
                }}
              >
                SIKLUS 24 JAM YANG SELALU SAMA
              </div>
              <div
                style={{
                  fontSize: "15px",
                  color: "#e0f2fe",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                Alarm Pagi, Macet Jalanan, Layar Monitor, & Tubuh yang Kelelahan
              </div>
            </div>

            {/* Ilustrasi Rutinitas Dewasa */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <RutinitasOrangDewasa2D scale={0.96} />
            </div>

            {/* Lantai Aspal Kota */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#020617",
                borderTop: "6px solid #475569",
                zIndex: 5,
              }}
            />

            {/* Karakter Pekerja Kantoran Kelelahan */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="perantau" facing="right" scale={0.94} action="idle" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="sarjana" facing="left" scale={0.92} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 3 (1400 - 1920 frames / 46.67 - 64.0s)                       */}
        {/* Ilusi Waktu Otak: Mengapa Kalender Berputar Sangat Cepat             */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={520}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #1c1917 0%, #292524 50%, #44403c 100%)",
            }}
          >
            <DedaunTimeAtmosphere mood="nostalgia" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#b45309",
                borderRadius: "9999px",
                color: "#fef08a",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(180, 83, 9, 0.4)",
                zIndex: 20,
              }}
            >
              ⏳ ILUSI PERSEPSI OTAK
            </div>

            {/* Header Deskripsi */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#1c1917",
                border: "3px solid #facc15",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontSize: "30px",
                  fontWeight: 900,
                  color: "#fde047",
                  fontFamily: "Poppins, sans-serif",
                  letterSpacing: "0.5px",
                }}
              >
                SENIN TIBA-TIBA MENJADI JUMAT!
              </div>
              <div
                style={{
                  fontSize: "15px",
                  color: "#fef3c7",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                Tanpa Pengalaman Baru, Otak Memadatkan Waktu Jadi Terasa Singkat
              </div>
            </div>

            {/* Ilustrasi Ilusi Waktu Otak */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <IlusiWaktuOtak2D scale={0.96} />
            </div>

            {/* Lantai Cokelat Gelap */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#292524",
                borderTop: "6px solid #ca8a04",
                zIndex: 5,
              }}
            />

            {/* Karakter Terkejut Waktu Berlalu Cepat */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pekerja_harian" facing="right" scale={0.92} action="shocked" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="perantau" facing="left" scale={0.92} action="shocked" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 4 (1920 - 2420 frames / 64.0 - 80.67s)                       */}
        {/* Momen Berharga yang Terlewatkan: Orang Tua Menua & Sahabat         */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={500}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #451a03 0%, #78350f 50%, #b45309 100%)",
            }}
          >
            <DedaunTimeAtmosphere mood="dusk" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#9a3412",
                borderRadius: "9999px",
                color: "#fed7aa",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(154, 52, 18, 0.4)",
                zIndex: 20,
              }}
            >
              🍂 MEREKA JUGA IKUT MENUA
            </div>

            {/* Header Deskripsi */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#291508",
                border: "3px solid #fb923c",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontSize: "30px",
                  fontWeight: 900,
                  color: "#fdba74",
                  fontFamily: "Poppins, sans-serif",
                  letterSpacing: "0.5px",
                }}
              >
                MOMEN YANG HILANG DI TENGAH KESIBUKAN
              </div>
              <div
                style={{
                  fontSize: "15px",
                  color: "#ffedd5",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                Rambut Orang Tua Memutih & Janji Bertemu yang Selalu Tertunda
              </div>
            </div>

            {/* Ilustrasi Keluarga Menua */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <KeluargaDanSahabatMenua2D scale={0.96} />
            </div>

            {/* Lantai Senja Hangat */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#1c1917",
                borderTop: "6px solid #ea580c",
                zIndex: 5,
              }}
            />

            {/* Karakter Nenek / Orang Tua & Anak Rindu */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="nenek" facing="right" scale={0.94} action="idle" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="istri_pekerja" facing="left" scale={0.92} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 5 (2420 - 2970 frames / 80.67 - 99.0s)                       */}
        {/* Epilog: Melambatkan Langkah, Secangkir Teh, & Hadir Hari Ini        */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={550}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #1e3a8a 0%, #172554 50%, #0f172a 100%)",
            }}
          >
            <DedaunTimeAtmosphere mood="night" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#1e40af",
                borderRadius: "9999px",
                color: "#fde047",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(30, 64, 175, 0.4)",
                zIndex: 20,
              }}
            >
              ☕ RENUNGAN HANGAT
            </div>

            {/* Header Deskripsi */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#0f172a",
                border: "3px solid #facc15",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontSize: "30px",
                  fontWeight: 900,
                  color: "#fde047",
                  fontFamily: "Poppins, sans-serif",
                  letterSpacing: "0.5px",
                }}
              >
                MELAMBATKAN LANGKAH & HADIR UTUH
              </div>
              <div
                style={{
                  fontSize: "15px",
                  color: "#fef3c7",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                Nikmati Hari Ini Bersama Mereka yang Paling Berharga dalam Hidupmu
              </div>
            </div>

            {/* Ilustrasi Melambatkan Langkah */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <MelambatkanLangkah2D scale={0.96} />
            </div>

            {/* Lantai Malam Hangat */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#020617",
                borderTop: "6px solid #f59e0b",
                zIndex: 5,
              }}
            />

            {/* Karakter Tersenyum Bersama Penuh Syukur */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="perantau" facing="right" scale={0.94} action="proud" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="nenek" facing="left" scale={0.92} action="laugh" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>
      </Series>

      {/* 3. Subtitle Hangat Dedaun di Sepertiga Bawah (Zona Lantai Bersih) */}
      <DedaunSubtitle words={SUBTITLE_WORDS} top="89%" fontSize={46} />

      {/* 4. Watermark Kapsul Pojok Kanan Atas Preset Negeri Dongeng */}
      <Watermark preset="negeri_dongeng" />
    </AbsoluteFill>
  );
};
