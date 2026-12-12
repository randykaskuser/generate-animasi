import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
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
import kineticSubtitlesData from "../content/colosseum/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

// 94.51s audio + outro cushion = 2880 frames (96.0s @ 30 FPS)
export const DURATION_IN_FRAMES = 2880;

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// 1. KOMPONEN VEKTOR: FASAD MEGASTRUKTUR COLOSSEUM 4 TINGKAT (SHOT 1)
// ============================================================================
interface ColosseumFasad2DProps {
  scale?: number;
}

const ColosseumFasad2D: React.FC<ColosseumFasad2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const bannerWave = Math.sin(frame * 0.15) * 5;
  const crowdCheer = Math.sin(frame * 0.25) * 3;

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
          <linearGradient id="romanSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="90%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>

          <linearGradient id="travertineStone" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="30%" stopColor="#f59e0b" />
            <stop offset="70%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>

          <linearGradient id="travertineShadow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="50%" stopColor="#78350f" />
            <stop offset="100%" stopColor="#292524" />
          </linearGradient>

          <linearGradient id="spqrCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#991b1b" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </linearGradient>
        </defs>

        {/* Frame Dasar Kartu Timeforge */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#romanSkyGrad)" stroke="#f59e0b" strokeWidth="4" />

        {/* Siluet Bukit Palatine & Lanskap Roma Kuno di Latar Belakang */}
        <path d="M 10 320 Q 220 280 430 310 Q 640 280 850 320 L 850 630 L 10 630 Z" fill="#15803d" opacity="0.35" />

        {/* ================================================================ */}
        {/* FASAD MONUMENTAL 4 TINGKAT ARSITEKTUR ROMAWI                     */}
        {/* ================================================================ */}
        {/* Dinding Lengkung Luar Colosseum */}
        <path
          d="M 50 150 Q 430 110 810 150 L 820 540 Q 430 560 40 540 Z"
          fill="url(#travertineStone)"
          stroke="#78350f"
          strokeWidth="3"
        />

        {/* TINGKAT 4: DINDING ATTIC SOLID & TIANG PENOPANG VELARIUM */}
        <rect x="70" y="150" width="720" height="70" fill="#ca8a04" stroke="#78350f" strokeWidth="2" />
        {/* Lubang Konsol Braket Mast Kanopi Layar Velarium (240 Tiang) */}
        {Array.from({ length: 24 }).map((_, i) => (
          <g key={`corbel-${i}`}>
            <rect x={85 + i * 30} y="155" width="10" height="18" rx="2" fill="#451a03" />
            <circle cx={90 + i * 30} cy="180" r="3" fill="#facc15" />
          </g>
        ))}

        {/* TINGKAT 3: ARKADE LENGKUNG CORINTHIAN DENGAN PATUNG KLASIK */}
        <rect x="65" y="220" width="730" height="85" fill="#d97706" stroke="#78350f" strokeWidth="2" />
        {Array.from({ length: 14 }).map((_, i) => (
          <g key={`arch-lvl3-${i}`}>
            <path
              d={`M ${85 + i * 50} 305 L ${85 + i * 50} 245 Q ${102 + i * 50} 225 ${120 + i * 50} 245 L ${120 + i * 50} 305 Z`}
              fill="url(#travertineShadow)"
              stroke="#451a03"
              strokeWidth="2"
            />
            {/* Siluet Patung Marmer Dewa Romawi di Dalam Lengkungan */}
            <circle cx={102 + i * 50} cy="255" r="4.5" fill="#fef3c7" />
            <path d={`M ${99 + i * 50} 260 L ${105 + i * 50} 260 L ${107 + i * 50} 280 L ${97 + i * 50} 280 Z`} fill="#fef3c7" />
          </g>
        ))}

        {/* TINGKAT 2: ARKADE LENGKUNG IONIC */}
        <rect x="60" y="305" width="740" height="95" fill="#b45309" stroke="#78350f" strokeWidth="2" />
        {Array.from({ length: 13 }).map((_, i) => (
          <g key={`arch-lvl2-${i}`}>
            <path
              d={`M ${85 + i * 54} 400 L ${85 + i * 54} 335 Q ${104 + i * 54} 310 ${124 + i * 54} 335 L ${124 + i * 54} 400 Z`}
              fill="url(#travertineShadow)"
              stroke="#451a03"
              strokeWidth="2.5"
            />
            {/* Pilar Penopang Semi-Kolom */}
            <rect x={78 + i * 54} y="315" width="8" height="85" fill="#fde047" stroke="#78350f" strokeWidth="1" />
          </g>
        ))}

        {/* TINGKAT 1: ARKADE DASAR DORIC & GERBANG ENTRANCE VOMITORIA */}
        <rect x="50" y="400" width="760" height="120" fill="#92400e" stroke="#78350f" strokeWidth="2" />
        {Array.from({ length: 12 }).map((_, i) => (
          <g key={`arch-lvl1-${i}`}>
            <path
              d={`M ${80 + i * 60} 520 L ${80 + i * 60} 440 Q ${102 + i * 60} 410 ${125 + i * 60} 440 L ${125 + i * 60} 520 Z`}
              fill="#090d16"
              stroke="#ca8a04"
              strokeWidth="3"
            />
            {/* Keystones (Batu Kunci Lengkung Atas) */}
            <polygon
              points={`${97 + i * 60},415 ${107 + i * 60},415 ${109 + i * 60},427 ${95 + i * 60},427`}
              fill="#fef08a"
              stroke="#78350f"
              strokeWidth="1.5"
            />
          </g>
        ))}

        {/* BENDERA IMPERIUM ROMAWI SPQR BERKIBAR */}
        <g transform={`translate(110, 100)`}>
          <line x1="0" y1="0" x2="0" y2="70" stroke="#78350f" strokeWidth="4" />
          <path
            d={`M 0 5 Q 25 ${-2 + bannerWave} 50 5 L 50 40 Q 25 ${32 + bannerWave} 0 40 Z`}
            fill="url(#spqrCrimson)"
            stroke="#facc15"
            strokeWidth="1.5"
          />
          <text x="25" y="26" fill="#fef08a" fontSize="9" fontWeight="900" textAnchor="middle" fontFamily="serif">
            SPQR
          </text>
        </g>
        <g transform={`translate(740, 100)`}>
          <line x1="0" y1="0" x2="0" y2="70" stroke="#78350f" strokeWidth="4" />
          <path
            d={`M 0 5 Q 25 ${-2 - bannerWave} 50 5 L 50 40 Q 25 ${32 - bannerWave} 0 40 Z`}
            fill="url(#spqrCrimson)"
            stroke="#facc15"
            strokeWidth="1.5"
          />
          <text x="25" y="26" fill="#fef08a" fontSize="9" fontWeight="900" textAnchor="middle" fontFamily="serif">
            SPQR
          </text>
        </g>

        {/* Siluet Gemuruh Sorak 50.000 Penonton Romawi di Lantai Atas */}
        <g transform={`translate(0, ${crowdCheer})`}>
          {Array.from({ length: 30 }).map((_, i) => (
            <circle key={`spectator-${i}`} cx={90 + i * 24} cy="144" r="3.5" fill="#fef08a" opacity="0.75" />
          ))}
        </g>

        {/* Plakat Spesifikasi TimeForge */}
        <g transform="translate(110, 525)">
          <rect x="0" y="0" width="640" height="85" rx="16" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <text x="320" y="32" fill="#fde047" fontSize="20" fontWeight="900" textAnchor="middle" fontFamily="Impact, sans-serif">
            AMPHITHEATRUM FLAVIUM (COLOSSEUM 70–80 M)
          </text>
          <text x="320" y="58" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle">
            Kapasitas 50.000+ Penonton • 100.000 M³ Batu Travertin & Beton Romawi
          </text>
          <text x="320" y="76" fill="#94a3b8" fontSize="11" fontWeight="700" textAnchor="middle">
            Mahakarya Teknik Sipil Era Kaisar Vespasianus & Titus • Berdiri Kokoh 2000 Tahun
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 2. KOMPONEN VEKTOR: 80 GERBANG LENGKUNG VOMITORIA & ALUR EVAKUASI (SHOT 2)
// ============================================================================
interface VomitoriaGerbang2DProps {
  scale?: number;
}

const VomitoriaGerbang2D: React.FC<VomitoriaGerbang2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const flowOffset = (frame * 4) % 40;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(202,138,4,0.4))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="vaultBgGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="60%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>

          <linearGradient id="arrowFlowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
        </defs>

        {/* Frame Dasar Kartu */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#vaultBgGrad)" stroke="#f59e0b" strokeWidth="4" />

        {/* Header Visual: 80 Pintu Gerbang Lengkung */}
        <g transform="translate(60, 40)">
          <rect x="0" y="0" width="740" height="45" rx="10" fill="#0f172a" stroke="#ca8a04" strokeWidth="2.5" />
          <text x="370" y="30" fill="#fde047" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            80 GERBANG VOMITORIA: REKAYASA SISTEM ARUS PENONTON KUNO
          </text>
        </g>

        {/* ================================================================ */}
        {/* POTONGAN KUBAH LENGKUNG BETON & PENOMORAN ANGKA ROMAWI          */}
        {/* ================================================================ */}
        {/* 4 Pintu Lengkung Vomitoria Utama Tampak Muka */}
        {["LII", "LIII", "LIV", "LV"].map((numeral, i) => {
          const archX = 70 + i * 185;
          return (
            <g key={`vomitorium-${i}`} transform={`translate(${archX}, 110)`}>
              {/* Dinding Blok Batu Travertin */}
              <rect x="0" y="0" width="160" height="280" fill="#d97706" stroke="#78350f" strokeWidth="2.5" />
              {/* Lubang Lengkungan Lorong Keluar */}
              <path
                d="M 20 280 L 20 100 Q 80 40 140 100 L 140 280 Z"
                fill="#090d16"
                stroke="#451a03"
                strokeWidth="3"
              />
              {/* Plat Ukiran Angka Romawi Asli di Atas Gerbang */}
              <rect x="45" y="15" width="70" height="26" rx="4" fill="#451a03" stroke="#facc15" strokeWidth="1.5" />
              <text x="80" y="33" fill="#fde047" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="serif">
                PORTA {numeral}
              </text>

              {/* Alur Panah Dinamis Gerakan Keluar Penonton */}
              {Array.from({ length: 4 }).map((_, j) => {
                const arrowY = 120 + j * 40 + flowOffset;
                if (arrowY > 270) return null;
                return (
                  <g key={`arrow-${j}`} transform={`translate(80, ${arrowY})`}>
                    <polygon points="0,14 -12,-4 12,-4" fill="url(#arrowFlowGrad)" opacity="0.85" />
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* ================================================================ */}
        {/* BADGE KECEPATAN EVAKUASI: 15 MENIT KOSONG                        */}
        {/* ================================================================ */}
        <g transform="translate(100, 420)">
          <rect x="0" y="0" width="660" height="85" rx="16" fill="#1e1b4b" stroke="#38bdf8" strokeWidth="2.5" />
          <circle cx="50" cy="42" r="28" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          {/* Ikon Stopwatch Cepat */}
          <line x1="50" y1="42" x2="50" y2="24" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
          <line x1="50" y1="42" x2="62" y2="42" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />

          <text x="95" y="34" fill="#fde047" fontSize="17" fontWeight="900">
            ⚡ EVAKUASI 50.000 PENONTON DALAM 15 MENIT!
          </text>
          <text x="95" y="58" fill="#e0f2fe" fontSize="12" fontWeight="700">
            Desain lorong bertingkat ganda memecah kerumunan tanpa desak-desakan maut.
          </text>
          <text x="95" y="74" fill="#94a3b8" fontSize="11" fontWeight="600">
            Menjadi standar baku tata ruang stadion modern FIFA dan Olimpiade hari ini.
          </text>
        </g>

        {/* Plakat Bawah Kartu */}
        <g transform="translate(100, 525)">
          <rect x="0" y="0" width="660" height="85" rx="16" fill="#0f172a" stroke="#ca8a04" strokeWidth="3" />
          <text x="330" y="32" fill="#fde047" fontSize="19" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            GERBANG VOMITORIA: MASTERPIECE MANAJEMEN KERUMUNAN KUNO
          </text>
          <text x="330" y="58" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle">
            80 Pintu Lengkung Romawi Memandu Penonton Tepat ke Nomor Kursi Masing-Masing
          </text>
          <text x="330" y="76" fill="#94a3b8" fontSize="11" fontWeight="700" textAnchor="middle">
            Opus Caementicium (Beton Romawi Vulkanik Pozzolana) Tahan Gempa Ratusan Tahun
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. KOMPONEN VEKTOR: LABIRIN BAWAH TANAH HYPOGEUM & RUANG GLADIATOR (SHOT 3)
// ============================================================================
interface HypogeumLabirin2DProps {
  scale?: number;
}

const HypogeumLabirin2D: React.FC<HypogeumLabirin2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const torchFlicker = Math.sin(frame * 0.4) * 4;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(234,88,12,0.4))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="hypoDarkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1c1917" />
            <stop offset="40%" stopColor="#0c0a09" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>

          <linearGradient id="torchFireGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="40%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
        </defs>

        {/* Frame Dasar Kartu */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#hypoDarkGrad)" stroke="#ea580c" strokeWidth="4" />

        {/* ================================================================ */}
        {/* TINGKAT ATAS: LANTAI ARENA KAYU DILAPISI PASIR KUNING            */}
        {/* ================================================================ */}
        <g transform="translate(40, 50)">
          {/* Lapisan Pasir Arena Romawi (Harena) */}
          <rect x="0" y="0" width="780" height="24" rx="4" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
          <text x="390" y="17" fill="#78350f" fontSize="12" fontWeight="900" textAnchor="middle" letterSpacing="3">
            LANTAI ARENA UTAMA (KAYU OAK DILAPISI PASIR KUNING / HARENA)
          </text>
          {/* Balok Penopang Kayu Gelondongan di Bawah Pasir */}
          {Array.from({ length: 26 }).map((_, i) => (
            <rect key={`beam-${i}`} x={i * 30} y="24" width="16" height="14" fill="#78350f" />
          ))}
        </g>

        {/* ================================================================ */}
        {/* LABIRIN HYPOGEUM: LORONG 2 TINGKAT BATU BATA & KANDANG KANDANG   */}
        {/* ================================================================ */}
        {/* Pilar-Pilar Batu Bata Romawi (Opus Latericium) */}
        {Array.from({ length: 5 }).map((_, i) => {
          const colX = 70 + i * 165;
          return (
            <g key={`hypo-col-${i}`}>
              {/* Dinding Pilar Utama */}
              <rect x={colX} y="100" width="45" height="320" fill="#991b1b" stroke="#7f1d1d" strokeWidth="2" />
              {/* Lengkungan Penghubung Antar Lorong */}
              <path
                d={`M ${colX + 45} 150 Q ${colX + 105} 120 ${colX + 165} 150`}
                stroke="#b91c1c"
                strokeWidth="10"
                fill="none"
              />
              <path
                d={`M ${colX + 45} 270 Q ${colX + 105} 240 ${colX + 165} 270`}
                stroke="#b91c1c"
                strokeWidth="10"
                fill="none"
              />

              {/* Obor Dinding Berpendar Dinamis */}
              <g transform={`translate(${colX + 22}, 200)`}>
                <rect x="-3" y="0" width="6" height="22" fill="#451a03" />
                <circle cx="0" cy="-6" r={16 + torchFlicker} fill="#f59e0b" opacity="0.3" />
                <polygon
                  points={`0,${-14 + torchFlicker} -8,0 8,0`}
                  fill="url(#torchFireGrad)"
                />
              </g>
            </g>
          );
        })}

        {/* RUANG PERSIAPAN GLADIATOR (SISI KIRI) */}
        <g transform="translate(130, 290)">
          <rect x="0" y="0" width="140" height="110" rx="6" fill="#0f172a" stroke="#ca8a04" strokeWidth="2" />
          <text x="70" y="24" fill="#fde047" fontSize="10" fontWeight="900" textAnchor="middle">
            RUANG GLADIATOR
          </text>
          {/* Perisai Scutum Romawi & Pedang Gladius */}
          <rect x="25" y="38" width="30" height="52" rx="6" fill="#991b1b" stroke="#facc15" strokeWidth="2" />
          <line x1="85" y1="36" x2="105" y2="88" stroke="#cbd5e1" strokeWidth="4" />
          <line x1="78" y1="45" x2="92" y2="45" stroke="#facc15" strokeWidth="3" />
        </g>

        {/* KANDANG KURUNGAN SINGA & HARIMAU (CARCERES - SISI KANAN) */}
        <g transform="translate(460, 290)">
          <rect x="0" y="0" width="220" height="110" rx="6" fill="#0f172a" stroke="#ea580c" strokeWidth="2" />
          <text x="110" y="22" fill="#f97316" fontSize="10" fontWeight="900" textAnchor="middle">
            KANDANG SATWA BUAS (CARCERES)
          </text>
          {/* Jeruji Besi Kandang */}
          {Array.from({ length: 9 }).map((_, j) => (
            <line key={`cage-bar-${j}`} x1={20 + j * 22} y1="32" x2={20 + j * 22} y2="105" stroke="#64748b" strokeWidth="3" />
          ))}
          {/* Mata Merah Menyala Satwa Buas di Kegelapan */}
          <circle cx="85" cy="65" r="3.5" fill="#ef4444" />
          <circle cx="105" cy="65" r="3.5" fill="#ef4444" />
          <circle cx="140" cy="70" r="3.5" fill="#facc15" />
          <circle cx="158" cy="70" r="3.5" fill="#facc15" />
          <text x="120" y="98" fill="#fca5a5" fontSize="10" fontWeight="800" textAnchor="middle">
            🦁 SINGA AFRIKA & HARIMAU
          </text>
        </g>

        {/* Plakat Bawah Kartu */}
        <g transform="translate(100, 520)">
          <rect x="0" y="0" width="660" height="85" rx="16" fill="#0f172a" stroke="#ea580c" strokeWidth="3" />
          <text x="330" y="32" fill="#f97316" fontSize="19" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            HYPOGEUM: DUNIA BAWAH TANAH KERAJAAN GLADIATOR
          </text>
          <text x="330" y="58" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle">
            Labirin Dua Tingkat Berlorong Batu Bata Tempat Ribuan Petarung & Hewan Eksotis
          </text>
          <text x="330" y="76" fill="#94a3b8" fontSize="11" fontWeight="700" textAnchor="middle">
            Dilengkapi Saluran Drainase Canggih Menuju Sungai Tiber untuk Mencegah Banjir
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 4. KOMPONEN VEKTOR: 28 LIFT KATROL SATWA & KANOPI VELARIUM (SHOT 4)
// ============================================================================
interface LiftKatrolSatwa2DProps {
  scale?: number;
  durationInFrames?: number;
}

const LiftKatrolSatwa2D: React.FC<LiftKatrolSatwa2DProps> = ({
  scale = 1.0,
  durationInFrames = 560,
}) => {
  const frame = useCurrentFrame();

  // Lift katrol bergerak linear naik dari dasar hypogeum (280) tembus ke lantai arena (20)
  // Tanpa modulo loop berulang! Sekali jalan mulus.
  const liftProgress = interpolate(frame, [0, durationInFrames * 0.7], [270, 25], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Pintu trapdoor arena membuka saat sangkar lift tiba di atas
  const isTrapdoorOpen = frame > durationInFrames * 0.55;
  const trapdoorAngle = interpolate(frame, [durationInFrames * 0.5, durationInFrames * 0.65], [0, -85], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const velariumWave = Math.sin(frame * 0.12) * 8;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(245,158,11,0.45))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="arenaSandGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>

          <linearGradient id="cageWoodGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#92400e" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>

          <linearGradient id="sailAwning" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fed7aa" />
            <stop offset="50%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#c2410c" />
          </linearGradient>
        </defs>

        {/* Frame Dasar Kartu */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="#090d16" stroke="#f59e0b" strokeWidth="4" />

        {/* ================================================================ */}
        {/* KANOPI LAYAR VELARIUM DI BAGIAN ATAS STADION                    */}
        {/* ================================================================ */}
        <g transform="translate(60, 25)">
          <path
            d={`M 0 0 Q 370 ${30 + velariumWave} 740 0 L 710 45 Q 370 ${70 + velariumWave} 30 45 Z`}
            fill="url(#sailAwning)"
            opacity="0.85"
            stroke="#facc15"
            strokeWidth="2"
          />
          {/* Tali Rigging Pelaut Romawi (Classis Misenensis) */}
          {Array.from({ length: 9 }).map((_, i) => (
            <line
              key={`rigging-${i}`}
              x1={40 + i * 80}
              y1={25 + velariumWave * 0.5}
              x2={20 + i * 85}
              y2="0"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
          ))}
          <text x="370" y="32" fill="#ffffff" fontSize="11" fontWeight="900" textAnchor="middle" letterSpacing="2">
            VELARIUM: KANOPI KAIN LAYAR ANGKATAN LAUT PENYEJUK STADION
          </text>
        </g>

        {/* ================================================================ */}
        {/* LANTAI ARENA DENGAN PINTU JEBAKAN (TRAPDOOR)                    */}
        {/* ================================================================ */}
        <g transform="translate(50, 160)">
          {/* Lantai Pasir Arena Sisi Kiri */}
          <rect x="0" y="0" width="310" height="28" rx="4" fill="url(#arenaSandGrad)" stroke="#78350f" strokeWidth="2" />
          {/* Lantai Pasir Arena Sisi Kanan */}
          <rect x="450" y="0" width="310" height="28" rx="4" fill="url(#arenaSandGrad)" stroke="#78350f" strokeWidth="2" />

          {/* PINTU JEBAKAN KAYU ENGSEL MEMBUKA KE ATAS */}
          <g transform="translate(310, 0)">
            {/* Pintu Sayap Kiri Membuka */}
            <rect
              x="0"
              y="0"
              width="70"
              height="24"
              rx="3"
              fill="#78350f"
              stroke="#facc15"
              strokeWidth="2"
              transform={`rotate(${trapdoorAngle}, 0, 0)`}
            />
            {/* Pintu Sayap Kanan Membuka */}
            <rect
              x="70"
              y="0"
              width="70"
              height="24"
              rx="3"
              fill="#78350f"
              stroke="#facc15"
              strokeWidth="2"
              transform={`rotate(${-trapdoorAngle}, 140, 0)`}
            />
          </g>
        </g>

        {/* ================================================================ */}
        {/* REL PEMANDU VERTIKAL & KATROL DEREK HYPOGEUM                     */}
        {/* ================================================================ */}
        <g transform="translate(360, 185)">
          {/* Tiang Rel Pemandu Vertikal Kayu Ek (Vertical Guide Rails) */}
          <line x1="0" y1="0" x2="0" y2="310" stroke="#78350f" strokeWidth="12" />
          <line x1="140" y1="0" x2="140" y2="310" stroke="#78350f" strokeWidth="12" />

          {/* Katrol Roda Roda Ganda di Puncak Rel */}
          <circle cx="0" cy="8" r="14" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <circle cx="140" cy="8" r="14" fill="#0f172a" stroke="#facc15" strokeWidth="3" />

          {/* Tali Rami Pengerek Tebal Romawi Menghubungkan Sangkar */}
          <line x1="8" y1="8" x2="20" y2={liftProgress} stroke="#fef08a" strokeWidth="4" />
          <line x1="132" y1="8" x2="120" y2={liftProgress} stroke="#fef08a" strokeWidth="4" />

          {/* SANGKAR KAYU LIFT BERISI SINGA AFRIKA MELUNCUR NAIK */}
          <g transform={`translate(10, ${liftProgress})`}>
            {/* Bodi Sangkar Kayu */}
            <rect x="0" y="0" width="120" height="90" rx="8" fill="url(#cageWoodGrad)" stroke="#ea580c" strokeWidth="3" />
            {/* Jeruji Besi Sangkar */}
            {Array.from({ length: 6 }).map((_, k) => (
              <line key={`cage-lift-${k}`} x1={15 + k * 18} y1="8" x2={15 + k * 18} y2="82" stroke="#cbd5e1" strokeWidth="3" />
            ))}

            {/* Singa Afrika di Dalam Sangkar / Melompat Keluar */}
            <g transform="translate(30, 22)">
              {/* Kepala Singa & Surai Emas Lebat */}
              <circle cx="30" cy="25" r="22" fill="#b45309" stroke="#d97706" strokeWidth="3" />
              <circle cx="30" cy="25" r="14" fill="#d97706" />
              {/* Telinga */}
              <circle cx="16" cy="12" r="6" fill="#92400e" />
              <circle cx="44" cy="12" r="6" fill="#92400e" />
              {/* Mata Berkilau Galak */}
              <circle cx="24" cy="22" r="3" fill="#facc15" />
              <circle cx="36" cy="22" r="3" fill="#facc15" />
              {/* Moncong & Taring */}
              <polygon points="26,30 34,30 30,36" fill="#451a03" />
              <polygon points="26,35 28,40 30,35" fill="#ffffff" />
              <polygon points="30,35 32,40 34,35" fill="#ffffff" />
            </g>
          </g>
        </g>

        {/* MEKANISME DRUM PUTAR CAPSTAN OLEH BUDAK ROMAWI (SISI KIRI) */}
        <g transform="translate(100, 260)">
          <rect x="0" y="0" width="180" height="150" rx="12" fill="#0f172a" stroke="#ca8a04" strokeWidth="2.5" />
          <text x="90" y="26" fill="#fde047" fontSize="11" fontWeight="900" textAnchor="middle">
            DRUM PUTAR CAPSTAN
          </text>
          {/* Silinder Roda Penggulung Kayu */}
          <circle cx="90" cy="85" r="40" fill="#78350f" stroke="#ca8a04" strokeWidth="4" />
          <circle cx="90" cy="85" r="12" fill="#0f172a" stroke="#facc15" strokeWidth="2" />
          {/* Batang Kayu Pemutar */}
          <line x1="30" y1="85" x2="150" y2="85" stroke="#d97706" strokeWidth="6" />
          <line x1="90" y1="25" x2="90" y2="145" stroke="#d97706" strokeWidth="6" />
          <text x="90" y="140" fill="#94a3b8" fontSize="10" fontWeight="700" textAnchor="middle">
            Ditarik Puluhan Pekerja
          </text>
        </g>

        {/* EFEK KEMUNCULAN DRAMATIS DI ATAS ARENA */}
        {isTrapdoorOpen && (
          <g transform="translate(360, 95)">
            <rect x="0" y="0" width="140" height="40" rx="8" fill="#450a0a" stroke="#ef4444" strokeWidth="2.5" />
            <text x="70" y="24" fill="#fef08a" fontSize="12" fontWeight="900" textAnchor="middle">
              🦁 SATWA BUAS TERBIT!
            </text>
          </g>
        )}

        {/* Plakat Bawah Kartu */}
        <g transform="translate(100, 520)">
          <rect x="0" y="0" width="660" height="85" rx="16" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <text x="330" y="32" fill="#fde047" fontSize="19" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            28 LIFT KATROL & PINTU JEBAKAN: EFEK KEJUTAN SPECTACULAR
          </text>
          <text x="330" y="58" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle">
            Satwa Buas Mendadak Muncul di Tengah Lapangan Pasir Menggemparkan Penonton
          </text>
          <text x="330" y="76" fill="#94a3b8" fontSize="11" fontWeight="700" textAnchor="middle">
            Keajaiban Mekanik Paling Ambisius Sebelum Ditemukannya Mesin Uap Industri
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 5. KOMPONEN VEKTOR: PEMUGARAN ERA MODERN & BATU TRAVERTIN (SHOT 5)
// ============================================================================
interface RestorasiTravertin2DProps {
  scale?: number;
}

const RestorasiTravertin2D: React.FC<RestorasiTravertin2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const mistFlow = (frame * 3) % 60;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(56,189,248,0.35))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="restorationBg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>

          <linearGradient id="sootBlack" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1c1917" />
            <stop offset="50%" stopColor="#292524" />
            <stop offset="100%" stopColor="#0c0a09" />
          </linearGradient>

          <linearGradient id="cleanedGold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="40%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        {/* Frame Dasar Kartu */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#restorationBg)" stroke="#38bdf8" strokeWidth="4" />

        {/* ================================================================ */}
        {/* SPLIT VIEW PERBANDINGAN: SEBELUM VS SESUDAH RESTORASI            */}
        {/* ================================================================ */}
        {/* SISI KIRI: BATU HITAM BERKERAK POLUSI & JELAGA */}
        <g transform="translate(60, 60)">
          {/* Dinding Arkade Lengkung Kusam Berjelaga Hitam */}
          <rect x="0" y="0" width="360" height="340" rx="14" fill="url(#sootBlack)" stroke="#57534e" strokeWidth="3" />
          {/* Lengkungan Kusam */}
          <path d="M 60 340 L 60 140 Q 180 60 300 140 L 300 340 Z" fill="#09090b" stroke="#44403c" strokeWidth="4" />
          {/* Noda & Retakan Jelaga Ratusan Tahun */}
          <path d="M 90 180 Q 140 220 180 190 Q 240 230 280 200" stroke="#78716c" strokeWidth="4" fill="none" opacity="0.6" />
          <path d="M 120 260 Q 180 290 250 270" stroke="#78716c" strokeWidth="3" fill="none" opacity="0.5" />

          {/* Label Sisi Kiri */}
          <rect x="30" y="20" width="300" height="34" rx="6" fill="#292524" stroke="#ef4444" strokeWidth="2" />
          <text x="180" y="42" fill="#f87171" fontSize="12" fontWeight="900" textAnchor="middle">
            ❌ SEBELUM: KERAK POLUSI & JELAGA KUSAM
          </text>
        </g>

        {/* SISI KANAN: BATU TRAVERTIN BERSIH BERSINAR KEMBALI */}
        <g transform="translate(440, 60)">
          {/* Dinding Arkade Lengkung Bersih Berkilau Travertin */}
          <rect x="0" y="0" width="360" height="340" rx="14" fill="url(#cleanedGold)" stroke="#f59e0b" strokeWidth="3" />
          {/* Lengkungan Bersih */}
          <path d="M 60 340 L 60 140 Q 180 60 300 140 L 300 340 Z" fill="#0f172a" stroke="#ca8a04" strokeWidth="4" />
          {/* Tekstur Balok Travertin Putih Bersih */}
          {Array.from({ length: 5 }).map((_, r) => (
            <line key={`clean-joint-${r}`} x1="10" y1={80 + r * 50} x2="350" y2={80 + r * 50} stroke="#ca8a04" strokeWidth="1.5" />
          ))}

          {/* Label Sisi Kanan */}
          <rect x="30" y="20" width="300" height="34" rx="6" fill="#0f172a" stroke="#22c55e" strokeWidth="2" />
          <text x="180" y="42" fill="#4ade80" fontSize="12" fontWeight="900" textAnchor="middle">
            ✅ SESUDAH: KEMILAU ASLI BATU TRAVERTIN
          </text>
        </g>

        {/* ALAT SEMPROTAN KABUT AIR ATOMISASI DI TENGAH (WATER MIST NOZZLE) */}
        <g transform="translate(415, 160)">
          {/* Garis Pemisah Laser Restorasi */}
          <line x1="15" y1="-80" x2="15" y2="250" stroke="#38bdf8" strokeWidth="4" strokeDasharray="10 6" />

          {/* Semprotan Kabut Air Halus (Atomized Water Mist) */}
          {Array.from({ length: 6 }).map((_, m) => (
            <circle
              key={`mist-${m}`}
              cx={-10 - m * 8}
              cy={60 + m * 20 + mistFlow * 0.5}
              r={12 + m * 4}
              fill="#38bdf8"
              opacity={0.35}
            />
          ))}
          <rect x="5" y="80" width="20" height="40" rx="4" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
          <text x="15" y="140" fill="#7dd3fc" fontSize="10" fontWeight="900" textAnchor="middle">
            KABUT AIR
          </text>
        </g>

        {/* LENCANA LANTAI ARENA RETRACTABLE HI-TECH */}
        <g transform="translate(100, 420)">
          <rect x="0" y="0" width="660" height="85" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="330" y="32" fill="#38bdf8" fontSize="15" fontWeight="900" textAnchor="middle">
            🛡️ REKONSTRUKSI LANTAI ARENA HI-TECH RETRACTABLE
          </text>
          <text x="330" y="56" fill="#ffffff" fontSize="12" fontWeight="700" textAnchor="middle">
            Lantai buka-tutup berteknologi modern melindungi struktur kuno Hypogeum dari air hujan
          </text>
          <text x="330" y="74" fill="#94a3b8" fontSize="11" fontWeight="600" textAnchor="middle">
            Memungkinkan pameran interaktif dan konser musik tanpa merusak batu bersejarah
          </text>
        </g>

        {/* Plakat Bawah Kartu */}
        <g transform="translate(100, 525)">
          <rect x="0" y="0" width="660" height="85" rx="16" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <text x="330" y="32" fill="#fde047" fontSize="19" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            RESTORASI MODERN: MENJAGA KEAGUNGAN MELINTASI ZAMAN
          </text>
          <text x="330" y="58" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle">
            Pembersihan Kabut Air Tanpa Kimia Merestorasi Warna Asli Fasad Romawi
          </text>
          <text x="330" y="76" fill="#94a3b8" fontSize="11" fontWeight="700" textAnchor="middle">
            Disokong Ahli Arkeologi Dunia Agar Tetap Kokoh Menyapa Generasi Mendatang
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 6. KOMPOSISI UTAMA: ColosseumExplainer
// ============================================================================
export const ColosseumExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      {/* 1. Track Audio Narasi Utama Edge-TTS */}
      <Audio src={staticFile("audio/colosseum_narasi.mp3")} />

      {/* 2. Rangkaian Seri Adegan (5 Beat + Outro Total 2880 frame / 96.0s) */}
      <Series>
        {/* ================================================================== */}
        {/* SHOT 1: MEGASTRUKTUR ROMAWI 50.000 PENONTON (0 - 550f / 18.33s)   */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={550}>
          <CameraShots durationInFrames={550} offset={0} mode="subtle">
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
                  COLOSSEUM: MAHAKARYA TEKNIK PERADABAN ROMAWI!
                </div>
                <div style={{ fontSize: "16px", color: "#fef3c7", fontWeight: 700, marginTop: "4px" }}>
                  Amfiteater Raksasa 50.000 Penonton Era Kaisar Vespasianus (70–80 M)
                </div>
              </div>

              {/* Visual Fasad Colosseum */}
              <div
                style={{
                  position: "absolute",
                  top: "16%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 10,
                }}
              >
                <ColosseumFasad2D scale={0.96} />
              </div>

              {/* Karakter Insinyur Stickman Romawi */}
              <div
                style={{
                  position: "absolute",
                  bottom: "1%",
                  left: "8%",
                  zIndex: 30,
                }}
              >
                <Stickman accessory="hard_hat" pose="point_forward" scale={0.44} flipX={false} />
              </div>
            </AbsoluteFill>
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 2: 80 GERBANG VOMITORIA & EVAKUASI 15 MENIT (550 - 1100f)     */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={550}>
          <CameraShots durationInFrames={550} offset={1} mode="subtle">
            <AbsoluteFill>
              <ParchmentBg mood="parchment" />
              <SpeedLines intensity={0.5} />

              {/* Header Title Shot 2 */}
              <div
                style={{
                  position: "absolute",
                  top: 140,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "88%",
                  backgroundColor: "#1e1b4b",
                  border: "3px solid #facc15",
                  borderRadius: "16px",
                  padding: "16px 20px",
                  textAlign: "center",
                  boxShadow: "0 8px 24px rgba(30,27,75,0.5)",
                  zIndex: 20,
                }}
              >
                <div style={{ fontSize: "32px", fontWeight: 900, color: "#facc15", fontFamily: "Impact" }}>
                  80 GERBANG LENGKUNG VOMITORIA!
                </div>
                <div style={{ fontSize: "16px", color: "#fef3c7", fontWeight: 700, marginTop: "4px" }}>
                  Sistem Evakuasi Tercepat: Mengosongkan 50.000 Penonton dalam 15 Menit
                </div>
              </div>

              {/* Visual Gerbang Vomitoria */}
              <div
                style={{
                  position: "absolute",
                  top: "16%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 10,
                }}
              >
                <VomitoriaGerbang2D scale={0.96} />
              </div>

              {/* Stickman Kagum / Bangga */}
              <div
                style={{
                  position: "absolute",
                  bottom: "1%",
                  right: "8%",
                  zIndex: 30,
                }}
              >
                <Stickman accessory="none" pose="proud" scale={0.44} flipX={true} />
              </div>
            </AbsoluteFill>
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 3: LABIRIN HYPOGEUM & KANDANG SATWA (1100 - 1650f / 18.33s)   */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={550}>
          <CameraShots durationInFrames={550} offset={2} mode="subtle">
            <AbsoluteFill>
              <ParchmentBg mood="parchment" />
              <SpeedLines intensity={0.4} />

              {/* Header Title Shot 3 */}
              <div
                style={{
                  position: "absolute",
                  top: 140,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "88%",
                  backgroundColor: "#450a0a",
                  border: "3px solid #ea580c",
                  borderRadius: "16px",
                  padding: "16px 20px",
                  textAlign: "center",
                  boxShadow: "0 8px 24px rgba(69,10,10,0.5)",
                  zIndex: 20,
                }}
              >
                <div style={{ fontSize: "32px", fontWeight: 900, color: "#f97316", fontFamily: "Impact" }}>
                  LABIRIN BAWAH TANAH: HYPOGEUM!
                </div>
                <div style={{ fontSize: "16px", color: "#ffedd5", fontWeight: 700, marginTop: "4px" }}>
                  Jaringan Terowongan Dua Tingkat Tempat Singa Afrika & Ruang Gladiator
                </div>
              </div>

              {/* Visual Labirin Hypogeum */}
              <div
                style={{
                  position: "absolute",
                  top: "16%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 10,
                }}
              >
                <HypogeumLabirin2D scale={0.96} />
              </div>

              {/* Stickman Gladiator Lunge Action */}
              <div
                style={{
                  position: "absolute",
                  bottom: "1%",
                  left: "8%",
                  zIndex: 30,
                }}
              >
                <Stickman accessory="none" prop="sword" pose="lunge_action" scale={0.44} flipX={false} />
              </div>
            </AbsoluteFill>
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 4: 28 LIFT KATROL & KANOPI VELARIUM (1650 - 2250f / 20.0s)    */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={600}>
          <CameraShots durationInFrames={600} offset={3} mode="subtle">
            <AbsoluteFill>
              <ParchmentBg mood="parchment" />
              <SpeedLines intensity={0.6} />

              {/* Header Title Shot 4 */}
              <div
                style={{
                  position: "absolute",
                  top: 140,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "88%",
                  backgroundColor: "#451a03",
                  border: "3px solid #facc15",
                  borderRadius: "16px",
                  padding: "16px 20px",
                  textAlign: "center",
                  boxShadow: "0 8px 24px rgba(69,26,3,0.5)",
                  zIndex: 20,
                }}
              >
                <div style={{ fontSize: "32px", fontWeight: 900, color: "#fde047", fontFamily: "Impact" }}>
                  LIFT KATROL & PINTU JEBAKAN ARENA!
                </div>
                <div style={{ fontSize: "16px", color: "#fef3c7", fontWeight: 700, marginTop: "4px" }}>
                  Kurungan Singa Dikerek Tembus Trapdoor & Kanopi Raksasa Velarium
                </div>
              </div>

              {/* Visual Lift Katrol & Velarium */}
              <div
                style={{
                  position: "absolute",
                  top: "16%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 10,
                }}
              >
                <LiftKatrolSatwa2D scale={0.96} durationInFrames={600} />
              </div>

              {/* Stickman Kaget Melihat Singa Muncul */}
              <div
                style={{
                  position: "absolute",
                  bottom: "1%",
                  right: "8%",
                  zIndex: 30,
                }}
              >
                <Stickman accessory="none" pose="shocked" scale={0.44} flipX={true} />
              </div>
            </AbsoluteFill>
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 5: PEMUGARAN MODERN BATU TRAVERTIN (2250 - 2680f / 14.33s)    */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={430}>
          <CameraShots durationInFrames={430} offset={4} mode="subtle">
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
                  backgroundColor: "#0f172a",
                  border: "3px solid #38bdf8",
                  borderRadius: "16px",
                  padding: "16px 20px",
                  textAlign: "center",
                  boxShadow: "0 8px 24px rgba(15,23,42,0.5)",
                  zIndex: 20,
                }}
              >
                <div style={{ fontSize: "32px", fontWeight: 900, color: "#38bdf8", fontFamily: "Impact" }}>
                  RESTORASI KABUT AIR & PRESERVASI TRAVERTIN!
                </div>
                <div style={{ fontSize: "16px", color: "#e0f2fe", fontWeight: 700, marginTop: "4px" }}>
                  Menghapus Kerak Polusi Jelaga Hitam & Lantai Arena Retractable Modern
                </div>
              </div>

              {/* Visual Restorasi Travertin */}
              <div
                style={{
                  position: "absolute",
                  top: "16%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 10,
                }}
              >
                <RestorasiTravertin2D scale={0.96} />
              </div>

              {/* Stickman Insinyur Restorasi */}
              <div
                style={{
                  position: "absolute",
                  bottom: "1%",
                  left: "8%",
                  zIndex: 30,
                }}
              >
                <Stickman accessory="hard_hat" pose="proud" face="confident" scale={0.44} flipX={false} />
              </div>
            </AbsoluteFill>
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 6: OUTRO CTA TIMEFORGE (2680 - 2880f / 6.67s)                 */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={200}>
          <AbsoluteFill>
            <ParchmentBg mood="parchment" />
            <SpeedLines intensity={0.6} />

            <OutroCTA
              categoryLabel="MAHAKARYA TEKNIK KUNO 🏛️"
              headingWhite="MAHAKARYA TEKNIK DUNIA"
              headingGold="MANA LAGI?"
              commentUser="@kamu"
              commentText="PIRAMIDA GIZA / TAJ MAHAL MIN!"
              bottomBannerText="TULIS DI KOLOM KOMENTAR 👇"
              centerY={340}
              showButtons={true}
              showRadar={false}
            />

            {/* Visual Miniatur Colosseum di Bagian Bawah */}
            <div
              style={{
                position: "absolute",
                bottom: 80,
                left: "50%",
                transform: "translateX(-50%)",
                width: 540,
                zIndex: 20,
              }}
            >
              <ColosseumFasad2D scale={0.62} />
            </div>
          </AbsoluteFill>
        </Series.Sequence>
      </Series>

      {/* 3. Kinetic Subtitle di Area Dada/Perut (Safe Zone Bebas Stickman) */}
      <KineticSubtitle words={SUBTITLE_WORDS} top="58%" fontSize={52} />

      {/* 4. CoverBadge Pembuka Video TimeForge */}
      <CoverBadge
        label="MAHAKARYA TEKNIK KUNO 🏛️"
        title="KERAJAAN LIFT BAWAH TANAH COLOSSEUM!"
        accentColor="#ca8a04"
        hideAt={2680}
      />

      {/* 5. Watermark TimeForge */}
      <Watermark preset="architales" />
    </AbsoluteFill>
  );
};
