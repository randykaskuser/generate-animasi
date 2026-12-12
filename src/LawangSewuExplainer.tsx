import React from "react";
import {
  AbsoluteFill,
  Audio,
  Series,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  CameraShots,
  CoverBadge,
  KineticSubtitle,
  KineticWord,
  OutroCTA,
  ParchmentBg,
  SpeedLines,
  Stickman,
  Watermark,
} from "./components/timeforge";
import kineticSubtitlesData from "../content/lawang-sewu/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
// 84.20s audio + outro cushion = 2610 frames (87.0s)
export const DURATION_IN_FRAMES = 2610;

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// 1. KOMPONEN VEKTOR: FASAD MEGAH & KANTOR PUSAT NIS 1904 (SHOT 1)
// ============================================================================
interface LawangSewuFacade2DProps {
  scale?: number;
}

const LawangSewuFacade2D: React.FC<LawangSewuFacade2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const cloudOffset = (frame * 0.4) % 200;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(120,53,15,0.35))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          {/* Langit Pesisir Semarang Hangat */}
          <linearGradient id="semarangSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="85%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          {/* Dinding Bata Merah & Plesteran Putih Belanda */}
          <linearGradient id="colonialWall" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="50%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>

          {/* Atap Terakota / Tembaga Hijau Kubah */}
          <linearGradient id="domeCopper" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0d9488" />
            <stop offset="60%" stopColor="#0f766e" />
            <stop offset="100%" stopColor="#115e59" />
          </linearGradient>

          {/* Genteng Merah Bata Belanda */}
          <linearGradient id="clayRoof" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#9a3412" />
          </linearGradient>
        </defs>

        {/* Frame Kartu Blueprint Belanda */}
        <rect x="10" y="10" width="840" height="620" rx="20" fill="url(#semarangSky)" stroke="#f59e0b" strokeWidth="3" />

        {/* Awan-Awan Tropis Berarak */}
        <ellipse cx={220 + cloudOffset} cy="90" rx="90" ry="32" fill="#ffffff" opacity="0.65" />
        <ellipse cx={600 - cloudOffset * 0.8} cy="80" rx="110" ry="38" fill="#ffffff" opacity="0.55" />

        {/* Lapangan Hijau Tugu Muda di Depan Gedung */}
        <path d="M 10 470 Q 430 450 850 470 L 850 630 L 10 630 Z" fill="#15803d" />

        {/* Rel Kereta Api Klasik di Halaman Depan */}
        <g transform="translate(0, 485)">
          <line x1="30" y1="20" x2="830" y2="20" stroke="#475569" strokeWidth="4" />
          <line x1="30" y1="36" x2="830" y2="36" stroke="#475569" strokeWidth="4" />
          {Array.from({ length: 24 }).map((_, i) => (
            <line key={`tie-${i}`} x1={40 + i * 33} y1="12" x2={40 + i * 33} y2="44" stroke="#78350f" strokeWidth="5" />
          ))}
        </g>

        {/* ================================================================ */}
        {/* GEDUNG UTAMA LAWANG SEWU (TAMPAK DEPAN SIMETRIS)                 */}
        {/* ================================================================ */}

        {/* Badan Gedung Utama Tengah */}
        <rect x="180" y="240" width="500" height="230" fill="url(#colonialWall)" stroke="#475569" strokeWidth="3" />

        {/* Atap Pelana Utama Terakota */}
        <polygon points="170,240 430,150 690,240" fill="url(#clayRoof)" stroke="#7c2d12" strokeWidth="3" />

        {/* Cerobong Ventilasi / Dormer Window di Atap */}
        <polygon points="400,165 430,135 460,165" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
        <rect x="415" y="150" width="30" height="15" fill="#0f172a" />

        {/* Deretan Jendela Lengkung Lantai 2 */}
        {Array.from({ length: 7 }).map((_, i) => (
          <g key={`arch-top-${i}`} transform={`translate(${220 + i * 62}, 265)`}>
            <path d="M 0 45 L 0 20 Q 20 -5 40 20 L 40 45 Z" fill="#0284c7" stroke="#1e293b" strokeWidth="2" />
            <line x1="20" y1="0" x2="20" y2="45" stroke="#f8fafc" strokeWidth="1.5" />
          </g>
        ))}

        {/* Deretan Busur Lengkung Selasar Kolonial Lantai 1 */}
        {Array.from({ length: 7 }).map((_, i) => (
          <g key={`arch-bot-${i}`} transform={`translate(${220 + i * 62}, 360)`}>
            <path d="M 0 90 L 0 35 Q 20 0 40 35 L 40 90 Z" fill="#0f172a" stroke="#334155" strokeWidth="2.5" />
            <circle cx="20" cy="55" r="5" fill="#facc15" />
          </g>
        ))}

        {/* ================================================================ */}
        {/* DUA MENARA KUBAH KEMBAR (KIRI & KANAN)                           */}
        {/* ================================================================ */}

        {/* Menara Kubah Kiri */}
        <g transform="translate(130, 160)">
          {/* Dinding Menara Segi Delapan */}
          <rect x="0" y="80" width="100" height="230" fill="url(#colonialWall)" stroke="#475569" strokeWidth="3" />
          {/* Kubah Tembaga Hijau */}
          <path d="M 0 80 Q 50 -20 100 80 Z" fill="url(#domeCopper)" stroke="#0f766e" strokeWidth="3" />
          {/* Ujung Tiang Penangkal Petir */}
          <line x1="50" y1="0" x2="50" y2="-40" stroke="#facc15" strokeWidth="3" />
          <circle cx="50" cy="-40" r="4" fill="#facc15" />
          {/* Jendela Lengkung Menara */}
          <path d="M 30 140 Q 50 115 70 140 L 70 180 L 30 180 Z" fill="#0f172a" stroke="#334155" strokeWidth="2" />
        </g>

        {/* Menara Kubah Kanan */}
        <g transform="translate(630, 160)">
          <rect x="0" y="80" width="100" height="230" fill="url(#colonialWall)" stroke="#475569" strokeWidth="3" />
          <path d="M 0 80 Q 50 -20 100 80 Z" fill="url(#domeCopper)" stroke="#0f766e" strokeWidth="3" />
          <line x1="50" y1="0" x2="50" y2="-40" stroke="#facc15" strokeWidth="3" />
          <circle cx="50" cy="-40" r="4" fill="#facc15" />
          <path d="M 30 140 Q 50 115 70 140 L 70 180 L 30 180 Z" fill="#0f172a" stroke="#334155" strokeWidth="2" />
        </g>

        {/* Plakat Tulisan NIS & 1904 di Fasad Utama */}
        <rect x="360" y="215" width="140" height="34" rx="6" fill="#78350f" stroke="#facc15" strokeWidth="2" />
        <text x="430" y="238" fill="#fef08a" fontSize="16" fontWeight="900" textAnchor="middle" letterSpacing="2">
          N.I.S. 1904
        </text>

        {/* ================================================================ */}
        {/* BANNER DATA TEKNIS SEJARAH DI BAGIAN BAWAH                       */}
        {/* ================================================================ */}
        <g transform="translate(100, 520)">
          <rect x="0" y="0" width="660" height="85" rx="14" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="330" y="32" fill="#facc15" fontSize="18" fontWeight="900" textAnchor="middle" letterSpacing="1">
            KANTOR PUSAT KERETA API HINDIA BELANDA (NIS)
          </text>
          <text x="330" y="58" fill="#e2e8f0" fontSize="14" fontWeight="600" textAnchor="middle">
            Karya Mahakarya Arsitek Prof. Klinkhamer & B.J. Ouëndag (1904 - 1907)
          </text>
          <text x="330" y="76" fill="#94a3b8" fontSize="12" fontWeight="500" textAnchor="middle">
            Gedung Tropis Kolonial Paling Ikonik di Kawasan Tugu Muda Semarang
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 2. KOMPONEN VEKTOR: LORONG SELASAR & PINTU SERIBU (SHOT 2)
// ============================================================================
interface CorridorPintuSeribu2DProps {
  scale?: number;
}

const CorridorPintuSeribu2D: React.FC<CorridorPintuSeribu2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const breezePulse = Math.sin(frame * 0.1) * 6;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(30,41,59,0.35))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          {/* Ubin Tegel Klasik Motif Catur / Pola Belanda */}
          <linearGradient id="floorTile" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="50%" stopColor="#92400e" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>

          {/* Dinding Lorong Bercahaya Teduh */}
          <linearGradient id="corridorWall" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fef3c7" />
            <stop offset="50%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>
        </defs>

        <rect x="10" y="10" width="840" height="620" rx="20" fill="#0f172a" stroke="#ca8a04" strokeWidth="3" />

        {/* Perspektif Lorong Selasar Lengkung Belanda */}
        {/* Dinding Kiri & Kanan Perspektif Mengarah ke Titik Hilang Tengah */}
        <polygon points="30,30 380,240 380,440 30,500" fill="url(#corridorWall)" stroke="#475569" strokeWidth="2" />
        <polygon points="830,30 480,240 480,440 830,500" fill="url(#corridorWall)" stroke="#475569" strokeWidth="2" />

        {/* Lantai Tegel Terakota Perspektif */}
        <polygon points="30,500 380,440 480,440 830,500 830,610 30,610" fill="url(#floorTile)" stroke="#78350f" strokeWidth="2" />

        {/* Garis Ubin Lantai Perspektif */}
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={`tile-grid-${i}`}
            x1={40 + i * 95}
            y1="550"
            x2={430}
            y2="440"
            stroke="#b45309"
            strokeWidth="1.5"
            opacity="0.6"
          />
        ))}

        {/* Busur Lengkung Pelindung Matahari (Gedrukte Bogen) Berulang */}
        {/* Busur Luar 1 (Paling Dekat) */}
        <path d="M 50 500 L 50 200 Q 430 40 810 200 L 810 500" fill="none" stroke="#64748b" strokeWidth="16" />
        <path d="M 70 500 L 70 210 Q 430 65 790 210 L 790 500" fill="none" stroke="#f59e0b" strokeWidth="4" />

        {/* Busur 2 (Tengah) */}
        <path d="M 180 470 L 180 230 Q 430 110 680 230 L 680 470" fill="none" stroke="#94a3b8" strokeWidth="12" />

        {/* Busur 3 (Jauh / Titik Hilang) */}
        <path d="M 320 450 L 320 260 Q 430 180 540 260 L 540 450" fill="none" stroke="#cbd5e1" strokeWidth="8" />

        {/* PINTU JATI GANDA BERDERET DI DINDING KANAN & KIRI */}
        {/* Pintu Kiri 1 */}
        <g transform="translate(90, 240)">
          <rect x="0" y="0" width="80" height="240" rx="4" fill="#78350f" stroke="#ca8a04" strokeWidth="3" />
          <rect x="10" y="15" width="28" height="95" fill="#451a03" />
          <rect x="42" y="15" width="28" height="95" fill="#451a03" />
          <rect x="10" y="125" width="28" height="95" fill="#451a03" />
          <rect x="42" y="125" width="28" height="95" fill="#451a03" />
          {/* Kisi-Kisi Krepyak Udara */}
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`louvre-l-${i}`} x1="12" y1={30 + i * 14} x2="36" y2={30 + i * 14} stroke="#ca8a04" strokeWidth="2" />
          ))}
          {/* Handle Kuningan */}
          <circle cx="36" cy="120" r="4" fill="#facc15" />
          <circle cx="44" cy="120" r="4" fill="#facc15" />
        </g>

        {/* Pintu Kanan 1 */}
        <g transform="translate(690, 240)">
          <rect x="0" y="0" width="80" height="240" rx="4" fill="#78350f" stroke="#ca8a04" strokeWidth="3" />
          <rect x="10" y="15" width="28" height="95" fill="#451a03" />
          <rect x="42" y="15" width="28" height="95" fill="#451a03" />
          <rect x="10" y="125" width="28" height="95" fill="#451a03" />
          <rect x="42" y="125" width="28" height="95" fill="#451a03" />
          <circle cx="36" cy="120" r="4" fill="#facc15" />
          <circle cx="44" cy="120" r="4" fill="#facc15" />
        </g>

        {/* Angin Sejuk Mengalir di Sepanjang Selasar */}
        <path
          d={`M 150 ${350 + breezePulse} Q 300 ${320 - breezePulse} 430 ${340 + breezePulse} Q 560 ${360 - breezePulse} 710 ${330 + breezePulse}`}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="3.5"
          strokeDasharray="16 12"
          opacity="0.8"
        />

        {/* Plakat Pintu Seribu */}
        <g transform="translate(230, 40)">
          <rect x="0" y="0" width="400" height="42" rx="10" fill="#78350f" stroke="#facc15" strokeWidth="2.5" />
          <text x="200" y="27" fill="#fef08a" fontSize="16" fontWeight="900" textAnchor="middle" letterSpacing="1">
            429 PINTU & 1.200+ DAUN JENDELA KREPYAK
          </text>
        </g>

        {/* Banner Penjelasan Sun Shading */}
        <g transform="translate(100, 520)">
          <rect x="0" y="0" width="660" height="85" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="330" y="32" fill="#7dd3fc" fontSize="18" fontWeight="900" textAnchor="middle" letterSpacing="1">
            DESAIN SELASAR GANDA (DOUBLE CORRIDOR)
          </text>
          <text x="330" y="58" fill="#e2e8f0" fontSize="14" fontWeight="600" textAnchor="middle">
            Menghalau Panas Terik Tropis Semarang Tanpa Menghambat Hembusan Angin
          </text>
          <text x="330" y="76" fill="#94a3b8" fontSize="12" fontWeight="500" textAnchor="middle">
            Plafon Setinggi 4.5 Meter Memastikan Udara Panas Selalu Mengapung ke Atas
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. KOMPONEN VEKTOR: BLUEPRINT TEKNIS AC ALAMI TERMOSIFON (SHOT 3)
// ============================================================================
interface PassiveCoolingThermosiphon2DProps {
  scale?: number;
}

const PassiveCoolingThermosiphon2D: React.FC<PassiveCoolingThermosiphon2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const waterFlow = (frame * 2) % 40;
  const hotAirRise = (frame * 4) % 60;
  const coolAirFlow = (frame * 3) % 50;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(2,132,199,0.35))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          {/* Kolam Air Bawah Tanah Sejuk */}
          <linearGradient id="coolBasement" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="60%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>

          {/* Udara Panas Terbuang */}
          <linearGradient id="hotAirExhaust" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>

        <rect x="10" y="10" width="840" height="620" rx="20" fill="#082f49" stroke="#38bdf8" strokeWidth="3" />

        {/* POTONGAN VERTIKAL GEDUNG 3 TINGKAT: BASEMENT, LT 1, ATAP */}

        {/* Dinding Luar dan Rongga Dinding Ganda (Double Cavity Wall) */}
        <rect x="80" y="110" width="700" height="360" rx="12" fill="#0f172a" stroke="#64748b" strokeWidth="3" />

        {/* ================================================================ */}
        {/* TINGKAT 1: BASEMENT KOLAM PENAMPUNG AIR SEJUK (KEDALAMAN 1M)     */}
        {/* ================================================================ */}
        <g transform="translate(90, 390)">
          {/* Air Sejuk di Ruang Bawah Tanah */}
          <rect x="0" y="0" width="680" height="70" rx="6" fill="url(#coolBasement)" stroke="#38bdf8" strokeWidth="2" />

          {/* Riak-Riak Air Bawah Tanah */}
          <path
            d={`M 10 25 Q 180 ${20 + Math.sin(frame * 0.1) * 3} 350 25 Q 520 ${30 - Math.sin(frame * 0.1) * 3} 670 25`}
            fill="none"
            stroke="#bae6fd"
            strokeWidth="2.5"
            strokeDasharray="20 12"
            strokeDashoffset={waterFlow}
          />

          {/* Tiang Fondasi Kokoh Terendam Air */}
          {Array.from({ length: 6 }).map((_, i) => (
            <rect key={`pillar-${i}`} x={60 + i * 110} y="0" width="28" height="70" fill="#334155" stroke="#64748b" strokeWidth="2" />
          ))}

          <rect x="20" y="40" width="240" height="24" rx="4" fill="#0c4a6e" />
          <text x="140" y="57" fill="#7dd3fc" fontSize="12" fontWeight="900" textAnchor="middle">
            ❄️ GENANGAN AIR BASEMENT (1 METER)
          </text>
        </g>

        {/* Lantai Kisi-Kisi Penghantar Udara Sejuk */}
        <line x1="90" y1="390" x2="770" y2="390" stroke="#facc15" strokeWidth="5" strokeDasharray="16 10" />

        {/* ================================================================ */}
        {/* TINGKAT 2: RUANG KERJA LANTAI DASAR & PANAH UDARA DINGIN          */}
        {/* ================================================================ */}
        <g transform="translate(100, 240)">
          {/* Ruang Kerja Sejuk */}
          <rect x="0" y="0" width="660" height="140" fill="#1e293b" opacity="0.6" />

          {/* Meja Kerja Klasik & Lampu Hijau */}
          <rect x="60" y="80" width="110" height="55" rx="4" fill="#78350f" />
          <rect x="90" y="65" width="25" height="15" rx="3" fill="#15803d" />

          <rect x="490" y="80" width="110" height="55" rx="4" fill="#78350f" />
          <rect x="520" y="65" width="25" height="15" rx="3" fill="#15803d" />

          {/* Panah Aliran Udara Sejuk Biru Naik dari Lantai Kisi-Kisi */}
          {Array.from({ length: 5 }).map((_, i) => (
            <g key={`cool-arrow-${i}`} transform={`translate(${140 + i * 100}, ${120 - coolAirFlow})`}>
              <line x1="0" y1="0" x2="0" y2="-45" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="8 6" />
              <polygon points="0,-50 -6,-38 6,-38" fill="#38bdf8" />
            </g>
          ))}

          <rect x="230" y="30" width="200" height="30" rx="6" fill="#0369a1" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="330" y="51" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle">
            RUANG KERJA ADEM (24°C)
          </text>
        </g>

        {/* ================================================================ */}
        {/* TINGKAT 3: ATAP KUBAH & VENTILASI PEMBUANGAN UDARA PANAS         */}
        {/* ================================================================ */}
        <g transform="translate(100, 40)">
          {/* Cerobong Menara Atap */}
          <polygon points="250,70 330,20 410,70" fill="#ea580c" stroke="#f59e0b" strokeWidth="3" />
          {/* Kisi Ventilasi Pembuangan */}
          <rect x="300" y="45" width="60" height="25" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />

          {/* Panah Merah Udara Panas Terbuang Keluar Atap (Efek Termosifon) */}
          <g transform={`translate(330, ${90 - hotAirRise})`}>
            <line x1="0" y1="0" x2="0" y2="-55" stroke="#f87171" strokeWidth="4" strokeDasharray="10 6" />
            <polygon points="0,-60 -7,-46 7,-46" fill="#ef4444" />
          </g>

          <rect x="425" y="42" width="220" height="28" rx="6" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1.5" />
          <text x="535" y="61" fill="#fecaca" fontSize="12" fontWeight="900" textAnchor="middle">
            🔥 UDARA PANAS KELUAR KE ATAP
          </text>
        </g>

        {/* Plakat Header Prinsip Termosifon */}
        <g transform="translate(180, 20)">
          <rect x="0" y="0" width="500" height="38" rx="8" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2" />
          <text x="250" y="25" fill="#facc15" fontSize="15" fontWeight="900" textAnchor="middle" letterSpacing="1">
            PRINSIP EFEK TERMOSIFON & BASEMENT AIR
          </text>
        </g>

        {/* Banner Penjelasan Ilmiah di Bawah */}
        <g transform="translate(100, 500)">
          <rect x="0" y="0" width="660" height="95" rx="14" fill="#0f172a" stroke="#22c55e" strokeWidth="2.5" />
          <text x="330" y="34" fill="#4ade80" fontSize="18" fontWeight="900" textAnchor="middle" letterSpacing="1">
            PENDINGIN RUANGAN ALAMI 100% BEBAS LISTRIK
          </text>
          <text x="330" y="60" fill="#e2e8f0" fontSize="14" fontWeight="600" textAnchor="middle">
            Perbedaan Suhu Menarik Hembusan Udara Dingin dari Air Bawah Tanah
          </text>
          <text x="330" y="80" fill="#94a3b8" fontSize="12" fontWeight="500" textAnchor="middle">
            Gedung Tetap Terasa Sejuk Tanpa Memerlukan Mesin Kompresor AC Modern
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 4. KOMPONEN VEKTOR: KACA PATRI MAESTRO SCHOUTEN 1907 (SHOT 4)
// ============================================================================
interface StainedGlassJohannesSchouten2DProps {
  scale?: number;
}

const StainedGlassJohannesSchouten2D: React.FC<StainedGlassJohannesSchouten2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const glassShimmer = (Math.sin(frame * 0.15) + 1) * 0.5;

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
          {/* Gradien Kaca Patri Warna-Warni Kemilau */}
          <radialGradient id="stainedGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.4" />
            <stop offset="70%" stopColor="#38bdf8" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="goldBrass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#facc15" />
            <stop offset="50%" stopColor="#ca8a04" />
            <stop offset="100%" stopColor="#713f12" />
          </linearGradient>
        </defs>

        <rect x="10" y="10" width="840" height="620" rx="20" fill="#0f172a" stroke="#eab308" strokeWidth="3" />

        {/* Cahaya Pendar Menerobos Kaca Patri */}
        <circle cx="430" cy="270" r="260" fill="url(#stainedGlow)" opacity={0.6 + glassShimmer * 0.4} />

        {/* ================================================================ */}
        {/* BINGKAI KACA PATRI TRIPTYCH LENGKUNG DI ATAS TANGGA UTAMA        */}
        {/* ================================================================ */}

        {/* Bingkai Luar Lengkung Katedral */}
        <path
          d="M 160 480 L 160 220 Q 430 40 700 220 L 700 480 Z"
          fill="#1e293b"
          stroke="url(#goldBrass)"
          strokeWidth="8"
        />

        {/* PANEL KIRI: SIMBOL KOTA SEMARANG & KEMAKMURAN FLORA */}
        <g transform="translate(180, 200)">
          <rect x="0" y="0" width="150" height="260" fill="#0284c7" stroke="#ca8a04" strokeWidth="3" />
          <polygon points="0,0 75,-40 150,0" fill="#0369a1" stroke="#ca8a04" strokeWidth="2" />
          {/* Pola Kaca Patri Hijau-Emas */}
          <rect x="15" y="20" width="120" height="40" fill="#15803d" />
          <rect x="15" y="70" width="120" height="70" fill="#d97706" />
          <rect x="15" y="150" width="120" height="90" fill="#0369a1" />
          {/* Garis Timah Pembagi Kaca */}
          <line x1="75" y1="20" x2="75" y2="240" stroke="#1e293b" strokeWidth="4" />
          <text x="75" y="250" fill="#fef08a" fontSize="12" fontWeight="900" textAnchor="middle">
            SEMARANG
          </text>
        </g>

        {/* PANEL TENGAH: DEWI KEBERUNTUNGAN & RODA BERSAYAP KERETA API */}
        <g transform="translate(345, 120)">
          <rect x="0" y="60" width="170" height="320" fill="#b91c1c" stroke="#ca8a04" strokeWidth="4" />
          <path d="M 0 60 Q 85 -30 170 60 Z" fill="#991b1b" stroke="#ca8a04" strokeWidth="3" />

          {/* Roda Bersayap Simbol NIS / Kereta Api */}
          <circle cx="85" cy="80" r="24" fill="#facc15" stroke="#713f12" strokeWidth="3" />
          <path d="M 40 80 Q 20 60 5 80 Q 20 95 40 85 Z" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
          <path d="M 130 80 Q 150 60 165 80 Q 150 95 130 85 Z" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />

          {/* Mahkota Kemakmuran Nusantara */}
          <polygon points="50,140 85,120 120,140 110,165 60,165" fill="#facc15" />
          <rect x="25" y="180" width="120" height="180" fill="#1e3a8a" />
          <line x1="85" y1="180" x2="85" y2="360" stroke="#1e293b" strokeWidth="4" />

          <text x="85" y="372" fill="#fef08a" fontSize="13" fontWeight="900" textAnchor="middle">
            FORTUNA & NIS
          </text>
        </g>

        {/* PANEL KANAN: SIMBOL BATAVIA & HASIL BUMI NUSANTARA */}
        <g transform="translate(530, 200)">
          <rect x="0" y="0" width="150" height="260" fill="#047857" stroke="#ca8a04" strokeWidth="3" />
          <polygon points="0,0 75,-40 150,0" fill="#065f46" stroke="#ca8a04" strokeWidth="2" />
          <rect x="15" y="20" width="120" height="50" fill="#ca8a04" />
          <rect x="15" y="80" width="120" height="70" fill="#1e3a8a" />
          <rect x="15" y="160" width="120" height="80" fill="#047857" />
          <line x1="75" y1="20" x2="75" y2="240" stroke="#1e293b" strokeWidth="4" />
          <text x="75" y="250" fill="#fef08a" fontSize="12" fontWeight="900" textAnchor="middle">
            BATAVIA
          </text>
        </g>

        {/* Plakat Seniman Pembuat Kaca Patri */}
        <g transform="translate(170, 30)">
          <rect x="0" y="0" width="520" height="42" rx="10" fill="#78350f" stroke="#facc15" strokeWidth="2.5" />
          <text x="260" y="27" fill="#fef08a" fontSize="16" fontWeight="900" textAnchor="middle" letterSpacing="1">
            KARYA MAESTRO JOHANNES L. SCHOUTEN (DELFT, 1907)
          </text>
        </g>

        {/* Banner Penjelasan Nilai Budaya di Bawah */}
        <g transform="translate(100, 510)">
          <rect x="0" y="0" width="660" height="85" rx="14" fill="#0f172a" stroke="#facc15" strokeWidth="2.5" />
          <text x="330" y="32" fill="#fde047" fontSize="18" fontWeight="900" textAnchor="middle" letterSpacing="1">
            MAHAKARYA KACA PATRI TERINDAH DI INDONESIA
          </text>
          <text x="330" y="58" fill="#e2e8f0" fontSize="14" fontWeight="600" textAnchor="middle">
            Melambangkan Kejayaan Jalur Kereta Api Pertama dan Kemakmuran Nusantara
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 5. KOMPONEN VEKTOR: RESTORASI AKBAR CAGAR BUDAYA PT KAI (SHOT 5)
// ============================================================================
interface RestorasiAkbarPTKAI2DProps {
  scale?: number;
}

const RestorasiAkbarPTKAI2D: React.FC<RestorasiAkbarPTKAI2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const spotlightAngle = Math.sin(frame * 0.1) * 8;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(22,101,52,0.35))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="restorationSplit" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="48%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#14532d" />
            <stop offset="100%" stopColor="#166534" />
          </linearGradient>

          <radialGradient id="cleanGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
            <stop offset="70%" stopColor="#22c55e" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="10" y="10" width="840" height="620" rx="20" fill="url(#restorationSplit)" stroke="#22c55e" strokeWidth="3" />

        {/* Garis Pembagi Sebelum vs Sesudah Restorasi */}
        <line x1="430" y1="20" x2="430" y2="480" stroke="#facc15" strokeWidth="4" strokeDasharray="12 8" />

        {/* ================================================================ */}
        {/* SISI KIRI: SEBELUM RESTORASI (ERA 1990-AN TERBENGKALAI & ANGKERT) */}
        {/* ================================================================ */}
        <g transform="translate(40, 100)">
          <rect x="0" y="0" width="370" height="370" rx="14" fill="#0f172a" stroke="#475569" strokeWidth="2.5" />

          {/* Dinding Kusam Berlumut & Rusak */}
          <path d="M 30 180 Q 70 240 40 310" stroke="#15803d" strokeWidth="8" fill="none" opacity="0.6" />
          <path d="M 90 80 Q 140 140 110 200" stroke="#334155" strokeWidth="6" fill="none" />

          {/* Pintu Rusak Miring */}
          <rect x="180" y="120" width="80" height="190" rx="4" fill="#451a03" stroke="#78350f" strokeWidth="3" transform="rotate(-4, 220, 200)" />

          {/* Label Citra Buruk Lama */}
          <rect x="40" y="30" width="290" height="38" rx="8" fill="#7f1d1d" stroke="#ef4444" strokeWidth="2" />
          <text x="185" y="55" fill="#fecaca" fontSize="15" fontWeight="900" textAnchor="middle">
            ❌ DAHULU: ANGKER & TERBENGKALAI
          </text>
          <text x="185" y="90" fill="#94a3b8" fontSize="13" fontWeight="600" textAnchor="middle">
            Kaca Patri Rusak & Basement Berlumpur
          </text>
        </g>

        {/* ================================================================ */}
        {/* SISI KANAN: SESUDAH RESTORASI BESAR PT KAI (MUSEUM KELAS DUNIA)  */}
        {/* ================================================================ */}
        <g transform="translate(450, 100)">
          <rect x="0" y="0" width="370" height="370" rx="14" fill="#052e16" stroke="#22c55e" strokeWidth="2.5" />

          {/* Pendaran Bersih & Mewah */}
          <circle cx="185" cy="200" r="140" fill="url(#cleanGlow)" />

          {/* Sorot Lampu Arsitektural Mewah */}
          <polygon
            points={`185,340 ${80 + spotlightAngle},120 ${290 + spotlightAngle},120`}
            fill="#fef08a"
            opacity="0.3"
          />

          {/* Pintu Jati Mengkilap & Tegel Klasik Baru */}
          <rect x="145" y="110" width="80" height="200" rx="4" fill="#78350f" stroke="#facc15" strokeWidth="3" />
          <rect x="155" y="125" width="28" height="80" fill="#0284c7" />
          <rect x="187" y="125" width="28" height="80" fill="#0284c7" />

          {/* Logo PT KAI Modern */}
          <rect x="50" y="30" width="270" height="38" rx="8" fill="#14532d" stroke="#4ade80" strokeWidth="2" />
          <text x="185" y="55" fill="#86efac" fontSize="15" fontWeight="900" textAnchor="middle">
            ✨ KINI: CAGAR BUDAYA KELAS DUNIA
          </text>
          <text x="185" y="90" fill="#bbf7d0" fontSize="13" fontWeight="600" textAnchor="middle">
            Museum Edukasi Kereta Api & Arsitektur Tropis
          </text>
        </g>

        {/* Header Transformasi Bersejarah */}
        <g transform="translate(180, 25)">
          <rect x="0" y="0" width="500" height="42" rx="10" fill="#0f172a" stroke="#22c55e" strokeWidth="2" />
          <text x="250" y="27" fill="#4ade80" fontSize="16" fontWeight="900" textAnchor="middle" letterSpacing="1">
            RESTORASI AKBAR PT KAI (2009 - 2011)
          </text>
        </g>

        {/* Banner Penyelamatan Cagar Budaya di Bawah */}
        <g transform="translate(100, 500)">
          <rect x="0" y="0" width="660" height="95" rx="14" fill="#022c22" stroke="#22c55e" strokeWidth="2.5" />
          <text x="330" y="34" fill="#86efac" fontSize="18" fontWeight="900" textAnchor="middle" letterSpacing="1">
            MENGEMBALIKAN KACA PATRI & STRUKTUR ASLI
          </text>
          <text x="330" y="60" fill="#f0fdf4" fontSize="14" fontWeight="600" textAnchor="middle">
            Restorasi Presisi Tanpa Merusak Bata Merah & Ornamen Kolonial 1904
          </text>
          <text x="330" y="80" fill="#86efac" fontSize="12" fontWeight="500" textAnchor="middle">
            Kini Dikunjungi Jutaan Wisatawan Sebagai Bukti Kehebatan Teknik Indonesia
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// KOMPOSISI UTAMA: LAWANG SEWU EXPLAINER (GAYA TIMEFORGE)
// ============================================================================
export const LawangSewuExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0c1524" }} durationInFrames={2571}>
      {/* 1. Track Audio Narasi Utama Edge-TTS */}
      <Audio src={staticFile("audio/lawang_sewu_narasi.mp3")} />

      {/* 2. Rangkaian Adegan Seri Timeforge (6 Shot Terstruktur Total 2610 Frame) */}
      <Series>
        {/* ================================================================= */}
        {/* SHOT 1: FASAD MEGAH & KANTOR PUSAT NIS 1904 (0 - 440f / 14.67s)   */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={440}>
          <CameraShots durationInFrames={440} offset={0} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.4} />

                  {/* Header Title Shot 1 */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#78350f",
                      border: "3px solid #facc15",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(120,53,15,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#facc15", fontFamily: "Impact" }}>
                      GEDUNG MEGAH SEJUK ALAMI 100+ TAHUN!
                    </div>
                    <div style={{ fontSize: "16px", color: "#fef3c7", fontWeight: 700, marginTop: "4px" }}>
                      Kantor Pusat Kereta Api Hindia Belanda (NIS) Semarang Sejak 1904
                    </div>
                  </div>

                  {/* Visual Fasad Utama Lawang Sewu */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <LawangSewuFacade2D scale={0.96} />
                  </div>

                  {/* Stickman Arsitek Menjelaskan */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "1%",
                      left: "8%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="point_forward"
                      face="confident"
                      accessory="hard_hat"
                      scale={0.44}
                      flipX={false}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 2: ARSITEKTUR PINTU SERIBU & SELASAR GANDA (440 - 870f)      */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={430}>
          <CameraShots durationInFrames={430} offset={1} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.4} />

                  {/* Header Title Shot 2 */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#0f172a",
                      border: "3px solid #ca8a04",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(15,23,42,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#fde047", fontFamily: "Impact" }}>
                      MENGAPA DIJULUKI "PINTU SERIBU"?
                    </div>
                    <div style={{ fontSize: "16px", color: "#fef3c7", fontWeight: 700, marginTop: "4px" }}>
                      429 Pintu & Deretan Lengkung Koridor Tropis Penepis Terik Panas
                    </div>
                  </div>

                  {/* Visual Lorong Pintu Seribu */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <CorridorPintuSeribu2D scale={0.96} />
                  </div>

                  {/* Stickman Kagum di Lorong */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "1%",
                      right: "8%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="proud"
                      face="confident"
                      accessory="hard_hat"
                      scale={0.44}
                      flipX={true}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 3: BLUEPRINT AC ALAMI TERMOSIFON & BASEMENT (870 - 1490f)     */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={620}>
          <CameraShots durationInFrames={620} offset={2} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="dark_storm" />
                  <SpeedLines intensity={0.45} />

                  {/* Header Title Shot 3 */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#0369a1",
                      border: "3px solid #38bdf8",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(3,105,161,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#38bdf8", fontFamily: "Impact" }}>
                      KOLAM AIR BASEMENT: AC ALAMI TANPA LISTRIK!
                    </div>
                    <div style={{ fontSize: "16px", color: "#e0f2fe", fontWeight: 700, marginTop: "4px" }}>
                      Efek Termosifon Menghembuskan Udara Dingin Melalui Dinding Ganda
                    </div>
                  </div>

                  {/* Visual Blueprint Pendingin Termosifon */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <PassiveCoolingThermosiphon2D scale={0.96} />
                  </div>

                  {/* Stickman Penasaran Menunjuk Kolam Air */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "1%",
                      left: "8%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="point_forward"
                      face="shocked"
                      accessory="hard_hat"
                      scale={0.44}
                      flipX={false}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 4: KACA PATRI MAESTRO SCHOUTEN (1490 - 1820f / 11.0s)        */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={330}>
          <CameraShots durationInFrames={330} offset={3} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="sunburst" />
                  <SpeedLines intensity={0.45} />

                  {/* Header Title Shot 4 */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#78350f",
                      border: "3px solid #facc15",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(120,53,15,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#fef08a", fontFamily: "Impact" }}>
                      KACA PATRI MEGAH JOHANNES SCHOUTEN 1907
                    </div>
                    <div style={{ fontSize: "16px", color: "#fef3c7", fontWeight: 700, marginTop: "4px" }}>
                      Mahakarya Stained Glass dari Delft di Atas Tangga Utama
                    </div>
                  </div>

                  {/* Visual Kaca Patri Megah */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <StainedGlassJohannesSchouten2D scale={0.96} />
                  </div>

                  {/* Stickman Kagum pada Kaca Patri */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "1%",
                      right: "8%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="proud"
                      face="confident"
                      accessory="hard_hat"
                      scale={0.44}
                      flipX={true}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 5: RESTORASI AKBAR CAGAR BUDAYA PT KAI (1820 - 2310f)         */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={490}>
          <CameraShots durationInFrames={490} offset={4} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.4} />

                  {/* Header Title Shot 5 */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#065f46",
                      border: "3px solid #34d399",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(6,95,70,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#6ee7b7", fontFamily: "Impact" }}>
                      RESTORASI AKBAR PT KAI: DARI MISTIS JADI DUNIA
                    </div>
                    <div style={{ fontSize: "16px", color: "#ecfdf5", fontWeight: 700, marginTop: "4px" }}>
                      Menyelamatkan Cagar Budaya & Mengembalikan Keaslian Sejarah
                    </div>
                  </div>

                  {/* Visual Restorasi PT KAI */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <RestorasiAkbarPTKAI2D scale={0.96} />
                  </div>

                  {/* Stickman Bangga Teknisi Konservasi */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "1%",
                      left: "8%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="proud"
                      face="confident"
                      accessory="hard_hat"
                      scale={0.44}
                      flipX={false}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 6: OUTRO CTA THE ARCHITALES (2310 - 2610f / 10.0s)           */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={300}>
          <CameraShots durationInFrames={300} offset={5} mode="off">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.35} />

                  {/* Siluet Gedung Lawang Sewu di Dasar Layar */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "2%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                      opacity: 0.8,
                    }}
                  >
                    <LawangSewuFacade2D scale={0.72} />
                  </div>

                  {/* Outro CTA Template Sesuai Desain Standar The Architales */}
                  <OutroCTA
                    categoryLabel="MAHAKARYA ARSITEKTUR 🇮🇩"
                    headingWhite="MAHAKARYA ARSITEKTUR SEJARAH"
                    headingGold="MANA LAGI?"
                    commentUser="@kamu"
                    commentText="GEDUNG SATE / BENTENG MARLBOROUGH MIN!"
                    bottomBannerText="TULIS DI KOLOM KOMENTAR 👇"
                    centerY={340}
                    showButtons={true}
                    showRadar={false}
                  />
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>
      </Series>

      {/* 3. CoverBadge Detik 0 (Safe Zone Instagram/Shorts, otomatis docking ke atas) */}
      <CoverBadge
        label="MAHAKARYA ARSITEKTUR 🇮🇩"
        title="AC ALAMI TANPA LISTRIK 100 TAHUN!"
        titleUntil={45}
        dockAt={60}
        hideAt={2310}
      />

      {/* 4. Global Kinetic Subtitle di Dada / Tengah Layar */}
      <KineticSubtitle words={SUBTITLE_WORDS} />

      {/* 5. Persistent Watermark Kapsul Pojok Kanan Atas (The Architales) */}
      <Watermark preset="architales" />
    </AbsoluteFill>
  );
};
