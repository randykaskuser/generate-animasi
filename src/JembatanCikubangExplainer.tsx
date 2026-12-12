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
import kineticSubtitlesData from "../content/cikubang/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
// 87.33s audio + outro cushion = 2700 frames (90.0s)
export const DURATION_IN_FRAMES = 2700;

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// 1. KOMPONEN VEKTOR: PANORAMA BENTANG JEMBATAN CIKUBANG 300M (SHOT 1)
// ============================================================================
interface JembatanCikubangPanorama2DProps {
  scale?: number;
  durationInFrames?: number;
}

const JembatanCikubangPanorama2D: React.FC<JembatanCikubangPanorama2DProps> = ({
  scale = 1.0,
  durationInFrames = 500,
}) => {
  const frame = useCurrentFrame();
  // Kereta meluncur maju dan konsisten dari kanan luar layar (860) menuju ke tebing kiri (-460)
  // Kepala lokomotif menghadap ke kiri (arah Padalarang/Jakarta) sehingga melaju MAJU tanpa mundur
  // Tanpa loop modulo % sama sekali
  const trainX = interpolate(frame, [0, durationInFrames], [860, -460], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cloudOffset = interpolate(frame, [0, durationInFrames], [0, 80], {
    extrapolateRight: "clamp",
  });
  const steamWave = Math.sin(frame * 0.25) * 4;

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
          <linearGradient id="valleySkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="90%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#e0f2fe" />
          </linearGradient>

          <linearGradient id="valleyHillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#15803d" />
            <stop offset="100%" stopColor="#14532d" />
          </linearGradient>

          <linearGradient id="deepGorgeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#166534" />
            <stop offset="100%" stopColor="#064e3b" />
          </linearGradient>

          <linearGradient id="steelTrussGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="50%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        {/* Frame Dasar Kartu Timeforge */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#valleySkyGrad)" stroke="#f59e0b" strokeWidth="4" />

        {/* Awan Pegunungan Priangan Melayang */}
        <g transform={`translate(${cloudOffset}, 0)`}>
          <ellipse cx="140" cy="80" rx="70" ry="24" fill="#ffffff" opacity="0.85" />
          <ellipse cx="190" cy="75" rx="50" ry="20" fill="#ffffff" opacity="0.85" />
          <ellipse cx="540" cy="100" rx="90" ry="28" fill="#ffffff" opacity="0.8" />
          <ellipse cx="610" cy="95" rx="60" ry="22" fill="#ffffff" opacity="0.8" />
        </g>

        {/* Bukit Lembah Curam Padalarang di Kiri dan Kanan */}
        {/* Tebing Kiri Curam */}
        <path d="M 10 200 Q 140 220 220 380 Q 280 500 320 630 L 10 630 Z" fill="url(#valleyHillGrad)" />
        {/* Tebing Kanan Curam */}
        <path d="M 850 200 Q 720 220 640 380 Q 580 500 540 630 L 850 630 Z" fill="url(#valleyHillGrad)" />
        {/* Dasar Jurang & Sungai Cikubang di Bawah */}
        <path d="M 280 630 Q 430 520 580 630 Z" fill="url(#deepGorgeGrad)" />
        <path d="M 390 630 Q 430 570 470 630" stroke="#38bdf8" strokeWidth="16" fill="none" opacity="0.85" />

        {/* ================================================================ */}
        {/* JEMBATAN REL BAJA 300 METER & 11 PILAR BAJA KISI                 */}
        {/* ================================================================ */}
        {/* Gelagar Utama Rangka Baja Membentang Horisontal */}
        <rect x="40" y="220" width="780" height="24" rx="3" fill="url(#steelTrussGrad)" stroke="#64748b" strokeWidth="2" />
        {/* Rangka Pengaman Atas Rel */}
        <line x1="40" y1="210" x2="820" y2="210" stroke="#475569" strokeWidth="3" />
        {Array.from({ length: 38 }).map((_, i) => (
          <line key={`rail-picket-${i}`} x1={45 + i * 20} y1="210" x2={45 + i * 20} y2="220" stroke="#64748b" strokeWidth="1.5" />
        ))}

        {/* 11 PILAR BAJA KISI BERKAKI PIRAMIDA (KETINGGIAN HINGGA 80 METER) */}
        {Array.from({ length: 11 }).map((_, i) => {
          const pilarX = 110 + i * 62;
          // Ketinggian pilar bervariasi sesuai kontur jurang (tengah paling dalam)
          const pilarBottom = i <= 2 ? 360 + i * 40 : i >= 8 ? 360 + (10 - i) * 40 : 540 + Math.sin(i * 0.6) * 30;

          return (
            <g key={`pilar-${i}`}>
              {/* Kaki Baja Kisi Mengerucut ke Atas (Piramidal) */}
              <polygon
                points={`${pilarX - 8},244 ${pilarX + 8},244 ${pilarX + 16},${pilarBottom} ${pilarX - 16},${pilarBottom}`}
                fill="#1e293b"
                stroke="#475569"
                strokeWidth="2"
              />
              {/* Batang Silang Kisi-Kisi Pengaku Baja (X-Bracing) */}
              <line x1={pilarX - 10} y1="260" x2={pilarX + 10} y2="300" stroke="#f59e0b" strokeWidth="1.5" />
              <line x1={pilarX + 10} y1="260" x2={pilarX - 10} y2="300" stroke="#f59e0b" strokeWidth="1.5" />
              <line x1={pilarX - 12} y1="320" x2={pilarX + 12} y2="380" stroke="#f59e0b" strokeWidth="1.5" />
              <line x1={pilarX + 12} y1="320" x2={pilarX - 12} y2="380" stroke="#f59e0b" strokeWidth="1.5" />
              {pilarBottom > 420 && (
                <>
                  <line x1={pilarX - 14} y1="400" x2={pilarX + 14} y2="480" stroke="#f59e0b" strokeWidth="1.5" />
                  <line x1={pilarX + 14} y1="400" x2={pilarX - 14} y2="480" stroke="#f59e0b" strokeWidth="1.5" />
                </>
              )}
              {/* Fondasi Beton Batu Kali di Dasar Tebing */}
              <rect x={pilarX - 22} y={pilarBottom} width="44" height="18" rx="3" fill="#64748b" stroke="#334155" strokeWidth="2" />
            </g>
          );
        })}

        {/* Rel Kereta & Bantalan */}
        <line x1="30" y1="216" x2="830" y2="216" stroke="#94a3b8" strokeWidth="4" />

        {/* Kereta Api Melintas Mulus Maju dari Kanan ke Kiri Sepanjang Jembatan */}
        <g transform={`translate(${trainX}, 168)`}>
          {/* Asap Uap Kereta Dinamis - Meniup Mundur ke Kanan di Belakang Cerobong (x=66) */}
          <ellipse cx="78" cy={6 + steamWave * 0.4} rx="12" ry="9" fill="#ffffff" opacity="0.8" />
          <ellipse cx="98" cy={-4 + steamWave * 0.6} rx="16" ry="11" fill="#ffffff" opacity="0.6" />
          <ellipse cx="125" cy={-14 + steamWave} rx="20" ry="13" fill="#ffffff" opacity="0.4" />
          <ellipse cx="158" cy={-22 + steamWave * 1.2} rx="24" ry="15" fill="#ffffff" opacity="0.25" />

          {/* Lokomotif Hitam Klasik Staatsspoorwegen */}
          <rect x="50" y="14" width="75" height="34" rx="4" fill="#0f172a" stroke="#ca8a04" strokeWidth="2" />
          <rect x="100" y="4" width="22" height="44" rx="3" fill="#1e293b" />
          <rect x="60" y="4" width="12" height="14" fill="#ca8a04" />
          <circle cx="56" cy="30" r="6" fill="#facc15" />

          {/* Tender Batubara */}
          <rect x="126" y="18" width="42" height="28" rx="3" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />

          {/* Gerbong Penumpang 1 */}
          <rect x="172" y="18" width="85" height="30" rx="4" fill="#ea580c" stroke="#facc15" strokeWidth="1.5" />
          <rect x="182" y="24" width="15" height="12" rx="2" fill="#bae6fd" />
          <rect x="205" y="24" width="15" height="12" rx="2" fill="#bae6fd" />
          <rect x="228" y="24" width="15" height="12" rx="2" fill="#bae6fd" />

          {/* Gerbong Penumpang 2 */}
          <rect x="261" y="18" width="85" height="30" rx="4" fill="#ea580c" stroke="#facc15" strokeWidth="1.5" />
          <rect x="271" y="24" width="15" height="12" rx="2" fill="#bae6fd" />
          <rect x="294" y="24" width="15" height="12" rx="2" fill="#bae6fd" />
          <rect x="317" y="24" width="15" height="12" rx="2" fill="#bae6fd" />

          {/* Gerbong Penumpang 3 */}
          <rect x="350" y="18" width="85" height="30" rx="4" fill="#ea580c" stroke="#facc15" strokeWidth="1.5" />
          <rect x="360" y="24" width="15" height="12" rx="2" fill="#bae6fd" />
          <rect x="383" y="24" width="15" height="12" rx="2" fill="#bae6fd" />
          <rect x="406" y="24" width="15" height="12" rx="2" fill="#bae6fd" />
        </g>

        {/* Plakat Spesifikasi Teknik Sipil */}
        <g transform="translate(140, 520)">
          <rect x="0" y="0" width="580" height="90" rx="16" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <text x="290" y="32" fill="#fde047" fontSize="19" fontWeight="900" textAnchor="middle" fontFamily="Impact, sans-serif">
            JEMBATAN REL AKTIF TERPANJANG DI INDONESIA (300 METER)
          </text>
          <text x="290" y="58" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle">
            Ketinggian 80 Meter di Atas Lembah Sungai Cikubang, Padalarang
          </text>
          <text x="290" y="78" fill="#94a3b8" fontSize="11" fontWeight="700" textAnchor="middle">
            Staatsspoorwegen (1903 - 1906) • 11 Pilar Baja Kisi • Kokoh Lebih Dari 118 Tahun
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 2. KOMPONEN VEKTOR: KONSTRUKSI EKSTREM 1903 TANPA CRANE MODERN (SHOT 2)
// ============================================================================
interface KonstruksiEkstrem19032DProps {
  scale?: number;
  durationInFrames?: number;
}

const KonstruksiEkstrem19032D: React.FC<KonstruksiEkstrem19032DProps> = ({
  scale = 1.0,
  durationInFrames = 690,
}) => {
  const frame = useCurrentFrame();
  // Derek manual kayu di tebing mengulur kawat seling dari atas ke bawah secara perlahan
  // Menurunkan gelagar baja Eropa (dari ketinggian 30 ke posisi pilar 205) untuk dirakit presisi
  const hoistY = interpolate(frame, [0, durationInFrames * 0.72], [30, 205], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const isSecured = frame > durationInFrames * 0.68;
  const sparkBlink = isSecured ? (Math.sin(frame * 0.5) > 0 ? 1 : 0.25) : 0.2;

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
          <linearGradient id="gorgeCliffGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="60%" stopColor="#78350f" />
            <stop offset="100%" stopColor="#1c1917" />
          </linearGradient>

          <linearGradient id="fireRivetGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#facc15" />
          </linearGradient>
        </defs>

        {/* Frame Dasar Kartu Timeforge */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="#0c1322" stroke="#ea580c" strokeWidth="4" />

        {/* Lereng Tebing Cadas Curam Terjal di Sisi Kiri */}
        <path d="M 10 80 Q 220 180 340 400 L 400 630 L 10 630 Z" fill="url(#gorgeCliffGrad)" stroke="#92400e" strokeWidth="3" />

        {/* Perancah Kayu & Bambu Berundak-Undak Menempel di Tebing */}
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={`scaffold-${i}`}>
            <line x1={50 + i * 35} y1={120 + i * 55} x2={220 + i * 20} y2={120 + i * 55} stroke="#d97706" strokeWidth="3" />
            <line x1={80 + i * 35} y1={90 + i * 55} x2={80 + i * 35} y2={180 + i * 55} stroke="#b45309" strokeWidth="3.5" />
            <line x1={150 + i * 30} y1={90 + i * 55} x2={150 + i * 30} y2={180 + i * 55} stroke="#b45309" strokeWidth="3.5" />
            {/* Silang Bambu */}
            <line x1={80 + i * 35} y1={90 + i * 55} x2={150 + i * 30} y2={180 + i * 55} stroke="#78350f" strokeWidth="2" strokeDasharray="6 4" />
          </g>
        ))}

        {/* DEREK MANUAL KAYU MENEMPEL KOKOH PADA TEBING (TIDAK MELAYANG) */}
        {/* Dudukan Braket Besi Pengikat Tiang ke Batu Tebing */}
        <rect x="230" y="342" width="44" height="26" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="2.5" />
        <rect x="234" y="222" width="36" height="22" rx="3" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
        <circle cx="238" cy="355" r="3.5" fill="#facc15" />
        <circle cx="238" cy="233" r="3" fill="#facc15" />

        {/* Tiang Derek Utama (Menempel di Bibir Tebing pada x=252) */}
        <line x1="252" y1="365" x2="252" y2="105" stroke="#78350f" strokeWidth="15" strokeLinecap="round" />
        <line x1="254" y1="365" x2="254" y2="105" stroke="#b45309" strokeWidth="4" />

        {/* Kawat Seling Penahan Beban Derek (Backstay Guy-Wires) Menancap ke Tebing Atas */}
        <line x1="252" y1="110" x2="45" y2="92" stroke="#cbd5e1" strokeWidth="3.5" strokeDasharray="7 4" />
        <line x1="252" y1="225" x2="70" y2="160" stroke="#94a3b8" strokeWidth="3" strokeDasharray="6 4" />
        <circle cx="45" cy="92" r="5" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />
        <circle cx="70" cy="160" r="4.5" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />

        {/* Lengan Derek Kayu Miring (Boom) Menjulang Melintasi Jurang */}
        <line x1="252" y1="345" x2="560" y2="130" stroke="#92400e" strokeWidth="12" strokeLinecap="round" />
        <line x1="252" y1="343" x2="560" y2="128" stroke="#d97706" strokeWidth="3.5" />

        {/* Kawat Seling Penahan Ujung Lengan (Topping Lift) */}
        <line x1="252" y1="110" x2="560" y2="130" stroke="#e2e8f0" strokeWidth="3.5" />

        {/* PILAR BAJA KISI 80 METER YANG SEDANG DIRAKIT DI DASAR JURANG (x=560) */}
        <g>
          {/* Kolom Kaki Pilar Baja Piramidal */}
          <polygon points="515,367 605,367 635,508 485,508" fill="#1e293b" stroke="#475569" strokeWidth="2.5" />
          {/* Silang Kisi-Kisi Pengaku Baja (Lattice Bracing) */}
          <line x1="522" y1="375" x2="598" y2="435" stroke="#f59e0b" strokeWidth="2" />
          <line x1="598" y1="375" x2="522" y2="435" stroke="#f59e0b" strokeWidth="2" />
          <line x1="510" y1="440" x2="610" y2="505" stroke="#f59e0b" strokeWidth="2" />
          <line x1="610" y1="440" x2="510" y2="505" stroke="#f59e0b" strokeWidth="2" />
          {/* Fondasi Beton di Dasar Jurang */}
          <rect x="470" y="508" width="180" height="22" rx="4" fill="#64748b" stroke="#334155" strokeWidth="2" />
          <text x="560" y="475" fill="#94a3b8" fontSize="10" fontWeight="800" textAnchor="middle">
            PILAR BAJA KISI 80 METER
          </text>
        </g>

        {/* KATROL DEREK & GELAGAR BAJA MENGULUR KE BAWAH DARI ATAS */}
        {/* Roda Katrol Derek di Ujung Boom */}
        <circle cx="560" cy="130" r="14" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
        <circle cx="560" cy="130" r="4" fill="#e2e8f0" />

        {/* Kawat Seling Mengulur dari Atas (Katrol) Menurunkan Beban ke Bawah */}
        <line x1="560" y1="144" x2="560" y2={130 + hoistY} stroke="#cbd5e1" strokeWidth="3" />

        {/* Balok Gelagar Rangka Baja Diturunkan Mengulur ke Bawah */}
        <g transform={`translate(${560 - 80}, ${130 + hoistY})`}>
          <rect x="0" y="0" width="160" height="32" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
          <line x1="20" y1="0" x2="50" y2="32" stroke="#38bdf8" strokeWidth="2" />
          <line x1="50" y1="0" x2="80" y2="32" stroke="#38bdf8" strokeWidth="2" />
          <line x1="80" y1="0" x2="110" y2="32" stroke="#38bdf8" strokeWidth="2" />
          <line x1="110" y1="0" x2="140" y2="32" stroke="#38bdf8" strokeWidth="2" />
          <text x="80" y="21" fill="#fde047" fontSize="10" fontWeight="900" textAnchor="middle">
            GELAGAR BAJA EROPA
          </text>
        </g>

        {/* EFEK PENYAMBUNGAN KETIKA GELAGAR TIBA DI ATAS PILAR */}
        {isSecured && (
          <g>
            {/* Bunga Api Paku Keling Membara di Sambungan Kiri & Kanan */}
            <circle cx="516" cy="367" r="4.5" fill="#facc15" opacity={sparkBlink} />
            <circle cx="510" cy="360" r="3" fill="#f97316" opacity={sparkBlink} />
            <circle cx="524" cy="372" r="2.5" fill="#ef4444" opacity={sparkBlink} />

            <circle cx="604" cy="367" r="4.5" fill="#facc15" opacity={sparkBlink} />
            <circle cx="610" cy="360" r="3" fill="#f97316" opacity={sparkBlink} />
            <circle cx="598" cy="372" r="2.5" fill="#ef4444" opacity={sparkBlink} />

            {/* Label Status Sambungan */}
            <rect x="500" y="312" width="120" height="20" rx="4" fill="#0f172a" stroke="#facc15" strokeWidth="1.5" />
            <text x="560" y="326" fill="#fde047" fontSize="9" fontWeight="900" textAnchor="middle">
              ⚡ TERSAMBUNG PRESISI
            </text>
          </g>
        )}

        {/* TUNGKU PEMBAKAR PAKU KELING MEMBARA (HOT RIVET FORGE) */}
        <g transform="translate(160, 370)">
          {/* Wadah Tungku Batu di Tebing */}
          <rect x="0" y="30" width="75" height="50" rx="8" fill="#1c1917" stroke="#ea580c" strokeWidth="2" />
          {/* Api Membara Merah-Kuning */}
          <polygon points="15,30 35,5 55,30" fill="url(#fireRivetGrad)" opacity={sparkBlink} />
          <polygon points="25,30 45,0 65,30" fill="#fef08a" opacity={sparkBlink * 0.9} />
          {/* Percikan Api Las/Paku Keling */}
          <circle cx="20" cy="8" r="2.5" fill="#facc15" opacity={sparkBlink} />
          <circle cx="60" cy="12" r="2" fill="#f97316" opacity={sparkBlink} />

          <text x="37" y="62" fill="#fef08a" fontSize="9" fontWeight="900" textAnchor="middle">
            PAKU KELING
          </text>
        </g>

        {/* Lencana Peringatan Teknik: Tanpa Crane Modern */}
        <g transform="translate(100, 500)">
          <rect x="0" y="0" width="660" height="105" rx="16" fill="#0f172a" stroke="#ea580c" strokeWidth="3" />
          <text x="330" y="36" fill="#ea580c" fontSize="20" fontWeight="900" textAnchor="middle" fontFamily="Impact, sans-serif">
            PERAKITAN 11 PILAR BAJA 80 METER TANPA CRANE MODERN!
          </text>
          <text x="330" y="65" fill="#fde047" fontSize="14" fontWeight="800" textAnchor="middle">
            Derek Manual Kayu, Katrol Kawat Seling, & Ribuan Paku Keling Membara
          </text>
          <text x="330" y="88" fill="#cbd5e1" fontSize="12" fontWeight="600" textAnchor="middle">
            Dikerjakan Ribuan Pekerja di Ketinggian Ekstrem Menaklukkan Jurang Terjal Padalarang
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. KOMPONEN VEKTOR: BLUEPRINT KISI BAJA LENTUR & REDAMAN SEISMIK (SHOT 3)
// ============================================================================
interface BlueprintKisiBaja2DProps {
  scale?: number;
}

const BlueprintKisiBaja2D: React.FC<BlueprintKisiBaja2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const windSway = Math.sin(frame * 0.15) * 6;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(2,132,199,0.4))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="blueprintBgGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#082f49" />
            <stop offset="50%" stopColor="#0c4a6e" />
            <stop offset="100%" stopColor="#075985" />
          </linearGradient>

          <pattern id="blueprintGrid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#38bdf8" strokeWidth="0.6" opacity="0.25" />
          </pattern>
        </defs>

        {/* Frame Dasar Kartu Blueprint */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#blueprintBgGrad)" stroke="#38bdf8" strokeWidth="4" />
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#blueprintGrid)" />

        {/* Grid Garis Pengukur Arsitektural */}
        <line x1="70" y1="50" x2="70" y2="480" stroke="#38bdf8" strokeWidth="2" strokeDasharray="6 6" />
        <line x1="60" y1="50" x2="80" y2="50" stroke="#38bdf8" strokeWidth="2" />
        <line x1="60" y1="480" x2="80" y2="480" stroke="#38bdf8" strokeWidth="2" />
        <text x="45" y="270" fill="#7dd3fc" fontSize="14" fontWeight="900" transform="rotate(-90, 45, 270)" textAnchor="middle">
          TINGGI PILAR: 80 METER
        </text>

        {/* ================================================================ */}
        {/* DETAIL PENAMPANG PILAR KISI BAJA BERKAKI GANDA (TRELLIS PILLAR)   */}
        {/* ================================================================ */}
        <g transform={`translate(${430 + windSway}, 60)`}>
          {/* Gelagar Atas Rel */}
          <rect x="-180" y="20" width="360" height="26" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="38" fill="#fde047" fontSize="13" fontWeight="900" textAnchor="middle">
            GELAGAR BENTANG RANGKA BAJA (STEEL TRUSS)
          </text>

          {/* Rangka Pilar Kisi Piramida Ganda */}
          {/* Batang Kaki Utama Kiri & Kanan */}
          <line x1="-50" y1="46" x2="-140" y2="420" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" />
          <line x1="50" y1="46" x2="140" y2="420" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" />

          {/* Rangka Silang Kisi Pengaku (Cross Lattice Bracing) */}
          {Array.from({ length: 6 }).map((_, i) => {
            const yTop = 50 + i * 60;
            const yBot = yTop + 60;
            const xTopL = -50 - i * 15;
            const xTopR = 50 + i * 15;
            const xBotL = -50 - (i + 1) * 15;
            const xBotR = 50 + (i + 1) * 15;

            return (
              <g key={`lattice-${i}`}>
                {/* Batang Horisontal */}
                <line x1={xTopL} y1={yTop} x2={xTopR} y2={yTop} stroke="#38bdf8" strokeWidth="3" />
                {/* Diagonal Bersilang */}
                <line x1={xTopL} y1={yTop} x2={xBotR} y2={yBot} stroke="#facc15" strokeWidth="3.5" />
                <line x1={xTopR} y1={yTop} x2={xBotL} y2={yBot} stroke="#facc15" strokeWidth="3.5" />
                {/* Pelat Buhul Simpul (Node) */}
                <circle cx={xTopL} cy={yTop} r="5" fill="#f97316" />
                <circle cx={xTopR} cy={yTop} r="5" fill="#f97316" />
              </g>
            );
          })}

          {/* Fondasi Dasar Beton Batu Kali */}
          <rect x="-170" y="420" width="340" height="28" rx="6" fill="#1e293b" stroke="#7dd3fc" strokeWidth="3" />
          <text x="0" y="440" fill="#e0f2fe" fontSize="12" fontWeight="900" textAnchor="middle">
            FONDASI MASSAL BATU KALI DI TEBING CADAS
          </text>
        </g>

        {/* Panah Gaya Angin Lembah Ganas Terurai (Wind Load Distribution) */}
        <g transform="translate(140, 160)">
          {Array.from({ length: 4 }).map((_, i) => (
            <g key={`wind-${i}`} transform={`translate(${i * 10}, ${i * 45})`}>
              <line x1="0" y1="0" x2="80" y2="0" stroke="#38bdf8" strokeWidth="3" strokeDasharray="8 6" />
              <polygon points="90,0 75,-6 75,6" fill="#38bdf8" />
            </g>
          ))}
          <rect x="-20" y="160" width="160" height="30" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="60" y="180" fill="#7dd3fc" fontSize="11" fontWeight="900" textAnchor="middle">
            BEBAN ANGIN LEMBAH
          </text>
        </g>

        {/* Banner Penjelasan Ilmiah Redaman Fleksibel */}
        <g transform="translate(100, 500)">
          <rect x="0" y="0" width="660" height="105" rx="16" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <text x="330" y="36" fill="#38bdf8" fontSize="20" fontWeight="900" textAnchor="middle" fontFamily="Impact, sans-serif">
            STRUKTUR KISI BAJA GANDA YANG LENTUR TERHADAP ANGIN & GEMPA
          </text>
          <text x="330" y="65" fill="#fde047" fontSize="14" fontWeight="800" textAnchor="middle">
            Rangka Kisi Meredam Resonansi Ayunan Kencang Lembah Cikubang
          </text>
          <text x="330" y="88" fill="#e0f2fe" fontSize="12" fontWeight="600" textAnchor="middle">
            Gaya Lateral Angin & Getaran Seismik Diserap oleh Sambungan Paku Keling Berelastisitas Tinggi
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 4. KOMPONEN VEKTOR: EVOLUSI BEBAN UAP 14T VS MONSTER DIESEL CC 206 90T (SHOT 4)
// ============================================================================
interface EvolusiBebanLokomotif2DProps {
  scale?: number;
}

const EvolusiBebanLokomotif2D: React.FC<EvolusiBebanLokomotif2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const shakeWeight = Math.sin(frame * 0.3) * 2;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(220,38,38,0.35))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="versusGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="50%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#18181b" />
          </linearGradient>
        </defs>

        {/* Frame Dasar Kartu Komparasi */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#versusGrad)" stroke="#f59e0b" strokeWidth="4" />

        {/* Garis Pembagi Tengah Versus */}
        <line x1="430" y1="20" x2="430" y2="480" stroke="#facc15" strokeWidth="4" strokeDasharray="10 8" />

        {/* ================================================================ */}
        {/* SISI KIRI: LOKOMOTIF UAP ERA 1906 (BEBAN GANDAR RINGAN)           */}
        {/* ================================================================ */}
        <g transform="translate(40, 70)">
          <rect x="0" y="0" width="370" height="390" rx="16" fill="#1e293b" stroke="#64748b" strokeWidth="2.5" />

          {/* Header Sisi Kiri */}
          <rect x="25" y="20" width="320" height="42" rx="8" fill="#334155" />
          <text x="185" y="47" fill="#fde047" fontSize="16" fontWeight="900" textAnchor="middle">
            🚂 ERA 1906: LOKOMOTIF UAP
          </text>

          {/* Ilustrasi Lokomotif Uap Klasik */}
          <g transform="translate(50, 100)">
            <rect x="20" y="40" width="140" height="60" rx="6" fill="#0f172a" stroke="#ca8a04" strokeWidth="2" />
            <rect x="120" y="20" width="45" height="80" rx="4" fill="#1e293b" />
            <rect x="40" y="15" width="22" height="25" fill="#78350f" />
            {/* Roda Uap */}
            <circle cx="50" cy="115" r="22" fill="#334155" stroke="#f59e0b" strokeWidth="3" />
            <circle cx="100" cy="115" r="22" fill="#334155" stroke="#f59e0b" strokeWidth="3" />
            <circle cx="145" cy="115" r="22" fill="#334155" stroke="#f59e0b" strokeWidth="3" />
            <line x1="50" y1="115" x2="145" y2="115" stroke="#ef4444" strokeWidth="4" />
          </g>

          {/* Data Beban Uap */}
          <g transform="translate(25, 270)">
            <rect x="0" y="0" width="320" height="90" rx="10" fill="#0f172a" stroke="#ca8a04" strokeWidth="2" />
            <text x="20" y="28" fill="#94a3b8" fontSize="12" fontWeight="700">
              BEBAN TOTAL LOKOMOTIF:
            </text>
            <text x="20" y="66" fill="#fde047" fontSize="22" fontWeight="900" fontFamily="sans-serif">
              ~14 - 30 TON
            </text>
            <rect x="175" y="42" width="130" height="32" rx="6" fill="#78350f" />
            <text x="240" y="63" fill="#fef08a" fontSize="11" fontWeight="900" textAnchor="middle">
              GANDAR: 11-13 TON
            </text>
          </g>
        </g>

        {/* ================================================================ */}
        {/* SISI KANAN: LOKOMOTIF MODERN PT KAI CC 206 (MONSTER 90 TON)      */}
        {/* ================================================================ */}
        <g transform={`translate(450, ${70 + shakeWeight})`}>
          <rect x="0" y="0" width="370" height="390" rx="16" fill="#18181b" stroke="#ea580c" strokeWidth="2.5" />

          {/* Header Sisi Kanan */}
          <rect x="25" y="20" width="320" height="42" rx="8" fill="#ea580c" />
          <text x="185" y="47" fill="#ffffff" fontSize="16" fontWeight="900" textAnchor="middle">
            🚅 ERA MODERN: PT KAI CC 206
          </text>

          {/* Ilustrasi Lokomotif Diesel Raksasa GE CM20EMP (CC 206) */}
          <g transform="translate(30, 95)">
            {/* Bodi Lokomotif Kotak Aerodinamis Modern */}
            <rect x="10" y="25" width="290" height="75" rx="8" fill="#f8fafc" stroke="#1e293b" strokeWidth="3" />
            {/* Garis Striping Oranye-Biru PT KAI */}
            <rect x="10" y="55" width="290" height="14" fill="#ea580c" />
            <rect x="10" y="69" width="290" height="10" fill="#0284c7" />
            {/* Kaca Kabin Ganda (Dua Kabin Depan & Belakang) */}
            <rect x="20" y="32" width="45" height="20" rx="3" fill="#0284c7" />
            <rect x="245" y="32" width="45" height="20" rx="3" fill="#0284c7" />
            {/* Lampu Sorot LED Ganda */}
            <circle cx="16" cy="48" r="5" fill="#facc15" />
            <circle cx="294" cy="48" r="5" fill="#facc15" />
            {/* Bogie Roda Raksasa (Co-Co 6 As Roda) */}
            {Array.from({ length: 6 }).map((_, i) => (
              <circle key={`wheel-cc-${i}`} cx={40 + i * 44} cy="115" r="16" fill="#334155" stroke="#f97316" strokeWidth="3" />
            ))}
          </g>

          {/* Data Beban Raksasa */}
          <g transform="translate(25, 270)">
            <rect x="0" y="0" width="320" height="90" rx="10" fill="#0f172a" stroke="#ef4444" strokeWidth="2" />
            <text x="20" y="28" fill="#fca5a5" fontSize="12" fontWeight="700">
              BEBAN TOTAL LOKOMOTIF:
            </text>
            <text x="20" y="66" fill="#ef4444" fontSize="22" fontWeight="900" fontFamily="sans-serif">
              90 TON
            </text>
            <rect x="155" y="42" width="150" height="32" rx="6" fill="#991b1b" />
            <text x="230" y="63" fill="#fee2e2" fontSize="11" fontWeight="900" textAnchor="middle">
              GANDAR: 15-18 TON (BERAT)
            </text>
          </g>
        </g>

        {/* Banner Tantangan Rekayasa Sipil */}
        <g transform="translate(100, 500)">
          <rect x="0" y="0" width="660" height="95" rx="16" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <text x="330" y="36" fill="#fde047" fontSize="20" fontWeight="900" textAnchor="middle" fontFamily="Impact, sans-serif">
            LONJAKAN BEBAN LEBIH DARI 3 KALI LIPAT!
          </text>
          <text x="330" y="64" fill="#ffffff" fontSize="14" fontWeight="800" textAnchor="middle">
            Jembatan Tua 1906 Harus Mampu Menahan Beban Dinamis Kereta Penumpang & Logistik Modern
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 5. KOMPONEN VEKTOR: REKAYASA PENGUATAN STRUKTUR BAJA PT KAI (SHOT 5)
// ============================================================================
interface RekayasaPenguatanPTKAI2DProps {
  scale?: number;
}

const RekayasaPenguatanPTKAI2D: React.FC<RekayasaPenguatanPTKAI2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const highlightGlow = Math.sin(frame * 0.1) * 0.2 + 0.8;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(22,101,52,0.4))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="retrofitBgGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#064e3b" />
            <stop offset="60%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#022c22" />
          </linearGradient>
        </defs>

        {/* Frame Dasar Kartu Retrofit */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#retrofitBgGrad)" stroke="#22c55e" strokeWidth="4" />

        {/* ================================================================ */}
        {/* DETAIL PERKUATAN RANGKA: BATANG PENGAKU DIAGONAL & PELAT BUHUL    */}
        {/* ================================================================ */}
        <g transform="translate(100, 60)">
          {/* Gelagar Utama Rangka Atas */}
          <rect x="40" y="20" width="580" height="35" rx="6" fill="#1e293b" stroke="#64748b" strokeWidth="3" />
          {/* Gelagar Utama Rangka Bawah */}
          <rect x="40" y="260" width="580" height="35" rx="6" fill="#1e293b" stroke="#64748b" strokeWidth="3" />

          {/* Tiang Vertikal Asli */}
          <line x1="120" y1="55" x2="120" y2="260" stroke="#475569" strokeWidth="16" />
          <line x1="330" y1="55" x2="330" y2="260" stroke="#475569" strokeWidth="16" />
          <line x1="540" y1="55" x2="540" y2="260" stroke="#475569" strokeWidth="16" />

          {/* BATANG PENGAKU BAJA DIAGONAL TAMBAHAN PT KAI (WARNA EMAS MENYALA) */}
          <line
            x1="120"
            y1="55"
            x2="330"
            y2="260"
            stroke="#facc15"
            strokeWidth="14"
            strokeLinecap="round"
            filter={`drop-shadow(0 0 10px rgba(250,204,21,${highlightGlow}))`}
          />
          <line
            x1="330"
            y1="55"
            x2="120"
            y2="260"
            stroke="#facc15"
            strokeWidth="14"
            strokeLinecap="round"
            filter={`drop-shadow(0 0 10px rgba(250,204,21,${highlightGlow}))`}
          />

          <line
            x1="330"
            y1="55"
            x2="540"
            y2="260"
            stroke="#facc15"
            strokeWidth="14"
            strokeLinecap="round"
            filter={`drop-shadow(0 0 10px rgba(250,204,21,${highlightGlow}))`}
          />
          <line
            x1="540"
            y1="55"
            x2="330"
            y2="260"
            stroke="#facc15"
            strokeWidth="14"
            strokeLinecap="round"
            filter={`drop-shadow(0 0 10px rgba(250,204,21,${highlightGlow}))`}
          />

          {/* PELAT BUHUL BARU TEBAL (HEAVY-DUTY GUSSET PLATES) */}
          <polygon points="100,45 150,45 170,95 80,95" fill="#ea580c" stroke="#fde047" strokeWidth="2.5" />
          <polygon points="310,45 360,45 380,95 290,95" fill="#ea580c" stroke="#fde047" strokeWidth="2.5" />
          <polygon points="520,45 570,45 590,95 500,95" fill="#ea580c" stroke="#fde047" strokeWidth="2.5" />

          <polygon points="100,270 150,270 170,220 80,220" fill="#ea580c" stroke="#fde047" strokeWidth="2.5" />
          <polygon points="310,270 360,270 380,220 290,220" fill="#ea580c" stroke="#fde047" strokeWidth="2.5" />
          <polygon points="520,270 570,270 590,220 500,220" fill="#ea580c" stroke="#fde047" strokeWidth="2.5" />

          {/* Baut-Baut Mutu Tinggi (High-Strength Friction Grip Bolts) */}
          {Array.from({ length: 6 }).map((_, i) => (
            <circle key={`bolt-top-${i}`} cx={110 + i * 9} cy="70" r="3" fill="#ffffff" />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <circle key={`bolt-bot-${i}`} cx={320 + i * 9} cy="245" r="3" fill="#ffffff" />
          ))}

          {/* Label Komponen Perkuatan */}
          <rect x="170" y="140" width="320" height="40" rx="8" fill="#0f172a" stroke="#facc15" strokeWidth="2" />
          <text x="330" y="165" fill="#fde047" fontSize="13" fontWeight="900" textAnchor="middle">
            ⚡ DIAGONAL BRACING & PELAT BUHUL PRESISI
          </text>
        </g>

        {/* Kotak Fakta Ketangguhan 118+ Tahun */}
        <g transform="translate(100, 390)">
          <rect x="0" y="0" width="660" height="85" rx="14" fill="#0f172a" stroke="#22c55e" strokeWidth="2.5" />
          <text x="330" y="32" fill="#4ade80" fontSize="17" fontWeight="900" textAnchor="middle">
            HASIL REKAYASA TEKNIK SIPIL PT KERETA API INDONESIA
          </text>
          <text x="330" y="56" fill="#ffffff" fontSize="13" fontWeight="700" textAnchor="middle">
            Menjamin Keamanan Maksimal Perjalanan Kereta Penumpang & Logistik
          </text>
          <text x="330" y="74" fill="#cbd5e1" fontSize="11" fontWeight="600" textAnchor="middle">
            Jembatan Berusia 118+ Tahun Kini Mampu Menahan Beban Kereta Modern Lintas Jakarta-Bandung
          </text>
        </g>

        {/* Banner Penutup Shot 5 */}
        <g transform="translate(100, 495)">
          <rect x="0" y="0" width="660" height="105" rx="16" fill="#14532d" stroke="#facc15" strokeWidth="3" />
          <text x="330" y="36" fill="#fef08a" fontSize="21" fontWeight="900" textAnchor="middle" fontFamily="Impact, sans-serif">
            118+ TAHUN BERDIRI KOKOH TANPA PERNAH RUNTUH!
          </text>
          <text x="330" y="65" fill="#ffffff" fontSize="14" fontWeight="800" textAnchor="middle">
            Bukti Nyata Ketangguhan Konstruksi Sejarah & Pemeliharaan Presisi Indonesia
          </text>
          <text x="330" y="88" fill="#bbf7d0" fontSize="12" fontWeight="700" textAnchor="middle">
            Melayani Ratusan Kereta & Jutaan Penumpang Setiap Tahun dengan Selamat
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 6. KOMPOSISI UTAMA: JembatanCikubangExplainer
// ============================================================================
export const JembatanCikubangExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }} durationInFrames={2664}>
      {/* 1. Track Audio Narasi Utama Edge-TTS */}
      <Audio src={staticFile("audio/cikubang_narasi.mp3")} />

      {/* 2. Rangkaian Seri Adegan (6 Shot Berurutan Total 2700 Frame / 90.0s) */}
      <Series>
        {/* ================================================================== */}
        {/* SHOT 1: PANORAMA BENTANG JEMBATAN 300M & REKOR TERPANJANG (0-500f) */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={500}>
          <CameraShots durationInFrames={500} offset={0} mode="subtle">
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
                      JEMBATAN REL AKTIF TERPANJANG DI INDONESIA!
                    </div>
                    <div style={{ fontSize: "16px", color: "#fef3c7", fontWeight: 700, marginTop: "4px" }}>
                      Bentang 300 Meter di Atas Lembah Curam Padalarang Sejak 1906
                    </div>
                  </div>

                  {/* Visual Panorama Jembatan Cikubang */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <JembatanCikubangPanorama2D scale={0.96} durationInFrames={500} />
                  </div>

                  {/* Karakter Insinyur Stickman Timeforge */}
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
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 2: PERAKITAN EKSTREM 1903 TANPA CRANE MODERN (500 - 1190f)    */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={690}>
          <CameraShots durationInFrames={690} offset={1} mode="subtle">
            {(() => {
              return (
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
                      backgroundColor: "#451a03",
                      border: "3px solid #ea580c",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(69,26,3,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#f97316", fontFamily: "Impact" }}>
                      MEMBANGUN 11 PILAR BAJA TANPA ALAT BERAT!
                    </div>
                    <div style={{ fontSize: "16px", color: "#ffedd5", fontWeight: 700, marginTop: "4px" }}>
                      Derek Kerek Kayu Manual, Katrol Kawat Seling, & Paku Keling Membara
                    </div>
                  </div>

                  {/* Visual Konstruksi Ekstrem 1903 */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <KonstruksiEkstrem19032D scale={0.96} durationInFrames={690} />
                  </div>

                  {/* Stickman Kaget / Terkagum Melihat Ketinggian Jurang */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "1%",
                      right: "8%",
                      zIndex: 30,
                    }}
                  >
                    <Stickman accessory="hard_hat" pose="shocked" scale={0.44} flipX={true} />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 3: BLUEPRINT KISI BAJA LENTUR & REDAMAN SEISMIK (1190 - 1520f)*/}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={330}>
          <CameraShots durationInFrames={330} offset={2} mode="subtle">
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
                      BLUEPRINT KISI BAJA: REDAMAN ANGIN & GEMPA
                    </div>
                    <div style={{ fontSize: "16px", color: "#e0f2fe", fontWeight: 700, marginTop: "4px" }}>
                      Struktur Trellis Piramidal yang Lentur Menyerap Gaya Lateral Lembah
                    </div>
                  </div>

                  {/* Visual Blueprint Rangka Kisi Baja */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <BlueprintKisiBaja2D scale={0.96} />
                  </div>

                  {/* Stickman Menjelaskan Blueprint */}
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
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 4: EVOLUSI BEBAN UAP 14T VS MONSTER DIESEL CC 206 (1520-1860f) */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={340}>
          <CameraShots durationInFrames={340} offset={3} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.5} />

                  {/* Header Title Shot 4 */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#7f1d1d",
                      border: "3px solid #ef4444",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(127,29,29,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#fca5a5", fontFamily: "Impact" }}>
                      UAP 14 TON VS MONSTER DIESEL 90 TON!
                    </div>
                    <div style={{ fontSize: "16px", color: "#fee2e2", fontWeight: 700, marginTop: "4px" }}>
                      Lonjakan Beban Gandar Ekstrem di Era Modern Kereta Cepat PT KAI
                    </div>
                  </div>

                  {/* Visual Komparasi Beban Lokomotif */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <EvolusiBebanLokomotif2D scale={0.96} />
                  </div>

                  {/* Stickman Kagum & Bersiap */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "1%",
                      right: "8%",
                      zIndex: 30,
                    }}
                  >
                    <Stickman accessory="hard_hat" pose="lunge_action" scale={0.44} flipX={true} />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 5: REKAYASA PENGUATAN STRUKTUR BAJA OLEH PT KAI (1860-2400f)   */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={540}>
          <CameraShots durationInFrames={540} offset={4} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="sunburst" />
                  <SpeedLines intensity={0.45} />

                  {/* Header Title Shot 5 */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#14532d",
                      border: "3px solid #22c55e",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(20,83,45,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#4ade80", fontFamily: "Impact" }}>
                      REKAYASA PENGUATAN STRUKTUR PT KAI
                    </div>
                    <div style={{ fontSize: "16px", color: "#bbf7d0", fontWeight: 700, marginTop: "4px" }}>
                      Penambahan Diagonal Bracing & Pelat Buhul Presisi Melindungi Jutaan Penumpang
                    </div>
                  </div>

                  {/* Visual Penguatan Struktur PT KAI */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <RekayasaPenguatanPTKAI2D scale={0.96} />
                  </div>

                  {/* Stickman Bangga */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "1%",
                      left: "8%",
                      zIndex: 30,
                    }}
                  >
                    <Stickman accessory="hard_hat" pose="proud" scale={0.44} flipX={false} />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 6: OUTRO CTA THE ARCHITALES (2400 - 2700f / 10.0s)            */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={300}>
          <AbsoluteFill>
            <ParchmentBg mood="parchment" />
            <SpeedLines intensity={0.35} />

            <OutroCTA
              categoryLabel="MAHAKARYA TEKNIK SIPIL 🇮🇩"
              headingWhite="MAHAKARYA TEKNIK SIPIL"
              headingGold="MANA LAGI?"
              commentUser="@kamu"
              commentText="JEMBATAN CIRAHONG / JATILUHUR MIN!"
              bottomBannerText="TULIS DI KOLOM KOMENTAR 👇"
              centerY={340}
              showButtons={true}
              showRadar={false}
            />

            {/* Visual Thumbnail Miniatur Jembatan Cikubang */}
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
              <JembatanCikubangPanorama2D scale={0.62} durationInFrames={300} />
            </div>
          </AbsoluteFill>
        </Series.Sequence>
      </Series>

      {/* 3. Kinetic Subtitle di Area Dada/Perut (Safe Zone Bebas Stickman) */}
      <KineticSubtitle words={SUBTITLE_WORDS} top="58%" fontSize={52} />

      {/* 4. CoverBadge Pembuka Video TimeForge */}
      <CoverBadge
        dockAt={60}
        hideAt={2400}
        label="MAHAKARYA TEKNIK SIPIL 🇮🇩"
        title="JEMBATAN REL AKTIF TERPANJANG DI INDONESIA!"
      />

      {/* 5. Watermark Kapsul Pojok Kanan Atas Preset Architales */}
      <Watermark preset="architales" />
    </AbsoluteFill>
  );
};
