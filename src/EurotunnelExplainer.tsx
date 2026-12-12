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
import kineticSubtitlesData from "../content/eurotunnel/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
// 83.16s audio + outro cushion = 2580 frames (86.0s)
export const DURATION_IN_FRAMES = 2580;

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// 1. KOMPONEN VEKTOR: PETA SELAT CHANNEL & POTONGAN KEDALAMAN 75M (SHOT 1)
// ============================================================================
interface ChannelStraitMap2DProps {
  scale?: number;
}

const ChannelStraitMap2D: React.FC<ChannelStraitMap2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const boatBob = Math.sin(frame * 0.1) * 6;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(15,23,42,0.4))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          {/* Gradien Air Laut Selat Dover */}
          <linearGradient id="channelWater" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="40%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>

          {/* Gradien Lapisan Tanah & Kapur (Chalk Marl) */}
          <linearGradient id="chalkRock" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#78716c" />
            <stop offset="40%" stopColor="#57534e" />
            <stop offset="100%" stopColor="#292524" />
          </linearGradient>

          {/* Gradien Jalur Terowongan Bawah Laut */}
          <linearGradient id="tunnelPath" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="50%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        {/* ================================================================ */}
        {/* BACKGROUND KARTU BLUEPRINT TEKNIS                              */}
        {/* ================================================================ */}
        <rect x="10" y="10" width="840" height="620" rx="20" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />

        {/* Pola Grid Geodetik */}
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={`grid-x-${i}`}
            x1={90 + i * 85}
            y1="30"
            x2={90 + i * 85}
            y2="610"
            stroke="#1e293b"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <line
            key={`grid-y-${i}`}
            x1="30"
            y1={90 + i * 80}
            x2="830"
            y2={90 + i * 80}
            stroke="#1e293b"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        ))}

        {/* ================================================================ */}
        {/* DARATAN INGGRIS (KIRI) & DARATAN PRANCIS (KANAN)                 */}
        {/* ================================================================ */}
        {/* Dasar Batuan Bawah Laut Menyeluruh */}
        <rect x="20" y="360" width="820" height="250" fill="url(#chalkRock)" />

        {/* Tebing Putih Dover (Inggris) */}
        <path
          d="M 20 220 L 160 220 Q 200 240 220 300 L 220 370 L 20 370 Z"
          fill="#f8fafc"
          stroke="#94a3b8"
          strokeWidth="3"
        />
        {/* Tebing Calais / Coquelles (Prancis) */}
        <path
          d="M 640 300 Q 660 240 700 220 L 840 220 L 840 370 L 640 370 Z"
          fill="#cbd5e1"
          stroke="#94a3b8"
          strokeWidth="3"
        />

        {/* ================================================================ */}
        {/* AIR LAUT SELAT CHANNEL (KEDALAMAN 50-60 METER)                   */}
        {/* ================================================================ */}
        <path
          d="M 160 220 Q 430 250 700 220 L 640 360 Q 430 380 220 360 Z"
          fill="url(#channelWater)"
          stroke="#38bdf8"
          strokeWidth="2"
        />

        {/* Gelombang Air Animatif */}
        <path
          d={`M 170 ${225 + Math.sin(frame * 0.1) * 3} Q 430 ${235 + Math.cos(frame * 0.1) * 3} 690 ${225 - Math.sin(frame * 0.1) * 3}`}
          fill="none"
          stroke="#7dd3fc"
          strokeWidth="2.5"
          strokeDasharray="14 10"
        />

        {/* Kapal Feri di Permukaan Selat */}
        <g transform={`translate(${410 + Math.sin(frame * 0.05) * 40}, ${205 + boatBob})`}>
          <polygon points="0,15 50,15 42,28 8,28" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2" />
          <rect x="15" y="5" width="20" height="10" fill="#dc2626" />
          <line x1="25" y1="5" x2="25" y2="0" stroke="#f8fafc" strokeWidth="2" />
        </g>

        {/* ================================================================ */}
        {/* DASAR LAUT & LAPISAN BATU KAPUR KEDAP AIR (CHALK MARL)           */}
        {/* ================================================================ */}
        <path
          d="M 220 360 Q 430 380 640 360 L 640 610 L 220 610 Z"
          fill="url(#chalkRock)"
          stroke="#44403c"
          strokeWidth="2"
        />
        <text x="430" y="405" fill="#a8a29e" fontSize="15" fontWeight="700" textAnchor="middle" letterSpacing="2">
          LAPISAN KAPUR KEDAP AIR (CHALK MARL)
        </text>

        {/* ================================================================ */}
        {/* LORONG TEROWONGAN EUROTUNNEL (KEDALAMAN 75M DI BAWAH DASAR LAUT) */}
        {/* ================================================================ */}
        {/* Garis Kedalaman Indikator */}
        <line x1="430" y1="365" x2="430" y2="475" stroke="#ef4444" strokeWidth="2" strokeDasharray="6 4" />
        <polygon points="430,475 425,465 435,465" fill="#ef4444" />
        <rect x="340" y="415" width="180" height="26" rx="6" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1.5" />
        <text x="430" y="433" fill="#fef2f2" fontSize="13" fontWeight="900" textAnchor="middle">
          ▼ KEDALAMAN 75 METER
        </text>

        {/* Garis Terowongan Busur */}
        <path
          d="M 120 320 Q 220 460 430 480 Q 640 460 740 320"
          fill="none"
          stroke="url(#tunnelPath)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Garis Pusat Terowongan */}
        <path
          d="M 120 320 Q 220 460 430 480 Q 640 460 740 320"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3"
          strokeDasharray="10 8"
        />

        {/* Titik Masuk Inggris & Prancis */}
        <circle cx="120" cy="320" r="10" fill="#3b82f6" stroke="#ffffff" strokeWidth="3" />
        <circle cx="740" cy="320" r="10" fill="#ef4444" stroke="#ffffff" strokeWidth="3" />

        {/* Label Negara & Portal */}
        <rect x="40" y="160" width="170" height="48" rx="10" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="2" />
        <text x="125" y="185" fill="#ffffff" fontSize="16" fontWeight="900" textAnchor="middle">
          🇬🇧 FOLKESTONE
        </text>
        <text x="125" y="202" fill="#bfdbfe" fontSize="12" fontWeight="700" textAnchor="middle">
          INGGRIS (PORTAL BARAT)
        </text>

        <rect x="650" y="160" width="170" height="48" rx="10" fill="#831843" stroke="#f472b6" strokeWidth="2" />
        <text x="735" y="185" fill="#ffffff" fontSize="16" fontWeight="900" textAnchor="middle">
          🇫🇷 COQUELLES / CALAIS
        </text>
        <text x="735" y="202" fill="#fbcfe8" fontSize="12" fontWeight="700" textAnchor="middle">
          PRANCIS (PORTAL TIMUR)
        </text>

        {/* ================================================================ */}
        {/* BADGE DATA TEKNIS PANJANG & AMBISI SEJAK 1802                    */}
        {/* ================================================================ */}
        <g transform="translate(140, 520)">
          <rect x="0" y="0" width="580" height="85" rx="14" fill="#1e293b" stroke="#facc15" strokeWidth="2.5" />
          <text x="290" y="32" fill="#facc15" fontSize="19" fontWeight="900" textAnchor="middle" letterSpacing="1">
            PANJANG TOTAL: 50.45 KILOMETER (37.9 KM DI BAWAH LAUT)
          </text>
          <text x="290" y="60" fill="#e2e8f0" fontSize="14" fontWeight="600" textAnchor="middle">
            Digagas 1802 Era Napoleon • Terealisasi 1994 Sebagai Keajaiban Dunia Modern
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 2. KOMPONEN VEKTOR: BLUEPRINT 3 TEROWONGAN SEJAJAR (SHOT 2)
// ============================================================================
interface TripleTunnelBlueprint2DProps {
  scale?: number;
}

const TripleTunnelBlueprint2D: React.FC<TripleTunnelBlueprint2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const trainLightPulse = (Math.sin(frame * 0.2) + 1) * 0.5;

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
          {/* Gradien Dinding Beton Segmental Precast */}
          <radialGradient id="tunnelConcrete" cx="50%" cy="50%" r="50%">
            <stop offset="65%" stopColor="#0f172a" />
            <stop offset="90%" stopColor="#334155" />
            <stop offset="100%" stopColor="#64748b" />
          </radialGradient>

          {/* Gradien Lampu Servis */}
          <radialGradient id="serviceGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="60%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#0f172a" />
          </radialGradient>
        </defs>

        {/* Frame Blueprint */}
        <rect x="10" y="10" width="840" height="620" rx="20" fill="#082f49" stroke="#38bdf8" strokeWidth="3" />

        {/* Header Blueprint Text */}
        <rect x="230" y="25" width="400" height="38" rx="8" fill="#0369a1" stroke="#7dd3fc" strokeWidth="2" />
        <text x="430" y="50" fill="#ffffff" fontSize="16" fontWeight="900" textAnchor="middle" letterSpacing="1">
          POTONGAN MELINTANG: SISTEM 3 TEROWONGAN
        </text>

        {/* ================================================================ */}
        {/* LORONG 1: RUNNING TUNNEL UTARA (ARAH INGGRIS, DIAMETER 7.6M)     */}
        {/* ================================================================ */}
        <g transform="translate(170, 280)">
          {/* Cincin Beton Precast Luar */}
          <circle cx="0" cy="0" r="145" fill="url(#tunnelConcrete)" stroke="#38bdf8" strokeWidth="6" />
          <circle cx="0" cy="0" r="135" fill="none" stroke="#64748b" strokeWidth="2" strokeDasharray="16 10" />

          {/* Rel Kereta Api di Bagian Bawah */}
          <rect x="-100" y="80" width="200" height="15" fill="#475569" rx="3" />
          <line x1="-70" y1="80" x2="-70" y2="65" stroke="#f8fafc" strokeWidth="5" />
          <line x1="70" y1="80" x2="70" y2="65" stroke="#f8fafc" strokeWidth="5" />

          {/* Kawat Listrik Pantograf (Catenary 25kV AC) */}
          <line x1="-30" y1="-100" x2="30" y2="-100" stroke="#facc15" strokeWidth="4" />
          <line x1="0" y1="-100" x2="0" y2="-130" stroke="#facc15" strokeWidth="2" />

          {/* Kereta Eurostar Tampak Depan */}
          <path
            d="M -55 70 L -45 -30 Q 0 -70 45 -30 L 55 70 Z"
            fill="#0284c7"
            stroke="#e0f2fe"
            strokeWidth="3"
          />
          {/* Kaca Depan Kereta */}
          <path d="M -35 -10 Q 0 -40 35 -10 L 30 15 L -30 15 Z" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2" />
          {/* Lampu Depan Kembar */}
          <circle cx="-32" cy="45" r="9" fill="#fef08a" opacity={0.8 + trainLightPulse * 0.2} />
          <circle cx="32" cy="45" r="9" fill="#fef08a" opacity={0.8 + trainLightPulse * 0.2} />

          {/* Label Running Tunnel */}
          <rect x="-110" y="160" width="220" height="42" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="0" y="185" fill="#7dd3fc" fontSize="15" fontWeight="900" textAnchor="middle">
            REL KERETA UTARA (7.6M)
          </text>
        </g>

        {/* ================================================================ */}
        {/* LORONG 2 (TENGAH): SERVICE TUNNEL DARURAT (DIAMETER 4.8M)        */}
        {/* ================================================================ */}
        <g transform="translate(430, 280)">
          {/* Cincin Beton Service Tunnel Lebih Kecil */}
          <circle cx="0" cy="0" r="95" fill="url(#tunnelConcrete)" stroke="#facc15" strokeWidth="6" />
          <circle cx="0" cy="0" r="88" fill="none" stroke="#ca8a04" strokeWidth="2" strokeDasharray="12 8" />

          {/* Lantai Rata Service Tunnel */}
          <rect x="-65" y="45" width="130" height="12" fill="#334155" rx="3" />

          {/* Mobil Servis EV Inspeksi Roda Karet */}
          <rect x="-35" y="15" width="70" height="30" rx="6" fill="#eab308" stroke="#713f12" strokeWidth="2" />
          <circle cx="-20" cy="45" r="8" fill="#1e293b" />
          <circle cx="20" cy="45" r="8" fill="#1e293b" />
          {/* Lampu Darurat Putar */}
          <circle cx="0" cy="10" r="5" fill="#ef4444" />

          {/* Label Service Tunnel */}
          <rect x="-95" y="160" width="190" height="42" rx="8" fill="#713f12" stroke="#facc15" strokeWidth="2" />
          <text x="0" y="185" fill="#fef08a" fontSize="14" fontWeight="900" textAnchor="middle">
            LORONG SERVIS (4.8M)
          </text>
        </g>

        {/* ================================================================ */}
        {/* LORONG 3: RUNNING TUNNEL SELATAN (ARAH PRANCIS, DIAMETER 7.6M)   */}
        {/* ================================================================ */}
        <g transform="translate(690, 280)">
          <circle cx="0" cy="0" r="145" fill="url(#tunnelConcrete)" stroke="#38bdf8" strokeWidth="6" />
          <circle cx="0" cy="0" r="135" fill="none" stroke="#64748b" strokeWidth="2" strokeDasharray="16 10" />

          {/* Rel Kereta Api Selatan */}
          <rect x="-100" y="80" width="200" height="15" fill="#475569" rx="3" />
          <line x1="-70" y1="80" x2="-70" y2="65" stroke="#f8fafc" strokeWidth="5" />
          <line x1="70" y1="80" x2="70" y2="65" stroke="#f8fafc" strokeWidth="5" />

          {/* Kawat Pantograf Listrik */}
          <line x1="-30" y1="-100" x2="30" y2="-100" stroke="#facc15" strokeWidth="4" />
          <line x1="0" y1="-100" x2="0" y2="-130" stroke="#facc15" strokeWidth="2" />

          {/* Shuttle Wagon Pengangkut Mobil/Truk */}
          <rect x="-60" y="-30" width="120" height="95" rx="8" fill="#334155" stroke="#94a3b8" strokeWidth="3" />
          <rect x="-45" y="-15" width="90" height="50" fill="#0f172a" />
          {/* Mobil di dalam Shuttle */}
          <rect x="-30" y="5" width="60" height="25" rx="4" fill="#ef4444" />

          {/* Label Running Tunnel Selatan */}
          <rect x="-110" y="160" width="220" height="42" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="0" y="185" fill="#7dd3fc" fontSize="15" fontWeight="900" textAnchor="middle">
            REL KERETA SELATAN (7.6M)
          </text>
        </g>

        {/* ================================================================ */}
        {/* CROSS-PASSAGES (LORONG PENGHUBUNG SILANG SETIAP 375 METER)       */}
        {/* ================================================================ */}
        {/* Penghubung Kiri ke Tengah */}
        <rect x="290" y="260" width="65" height="40" fill="#1e293b" stroke="#38bdf8" strokeWidth="3" />
        <line x1="322" y1="260" x2="322" y2="300" stroke="#22c55e" strokeWidth="4" />
        {/* Penghubung Tengah ke Kanan */}
        <rect x="505" y="260" width="65" height="40" fill="#1e293b" stroke="#38bdf8" strokeWidth="3" />
        <line x1="537" y1="260" x2="537" y2="300" stroke="#22c55e" strokeWidth="4" />

        {/* Piston Relief Duct (Sirkulasi Tekanan Udara di Atas) */}
        <path
          d="M 230 160 Q 430 90 630 160"
          fill="none"
          stroke="#94a3b8"
          strokeWidth="6"
          strokeDasharray="8 6"
        />

        {/* ================================================================ */}
        {/* BANNER KEAMANAN DI BAGIAN BAWAH                                  */}
        {/* ================================================================ */}
        <g transform="translate(100, 520)">
          <rect x="0" y="0" width="660" height="80" rx="14" fill="#0f172a" stroke="#22c55e" strokeWidth="2.5" />
          <text x="330" y="32" fill="#4ade80" fontSize="18" fontWeight="900" textAnchor="middle" letterSpacing="1">
            CROSS-PASSAGES EVAKUASI TIAP 375 METER
          </text>
          <text x="330" y="58" fill="#e2e8f0" fontSize="14" fontWeight="600" textAnchor="middle">
            Tekanan Udara Positif di Lorong Servis Menjaga Asap Tidak Masuk Saat Darurat
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. KOMPONEN VEKTOR: DUEL & PERTEMUAN PRESISI DUA TBM RAKSASA (SHOT 3)
// ============================================================================
interface TBMEncounterDual2DProps {
  scale?: number;
}

const TBMEncounterDual2D: React.FC<TBMEncounterDual2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const cutterSpin = (frame * 5) % 360;
  const laserPulse = (Math.sin(frame * 0.25) + 1) * 0.5;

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
          {/* Kepala Bor Baja TBM */}
          <radialGradient id="tbmCutter" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="60%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </radialGradient>

          {/* Sinar Laser Geodetik */}
          <linearGradient id="laserBeam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22c55e" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#4ade80" stopOpacity="1" />
            <stop offset="100%" stopColor="#22c55e" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Background Ruang Bawah Tanah */}
        <rect x="10" y="10" width="840" height="620" rx="20" fill="#1c1917" stroke="#ca8a04" strokeWidth="3" />

        {/* Dinding Batuan Kapur Atas dan Bawah */}
        <rect x="20" y="20" width="820" height="90" fill="#44403c" />
        <rect x="20" y="470" width="820" height="150" fill="#44403c" />

        {/* Pola Keretakan Batuan Kapur */}
        <path d="M 120 70 L 150 90 L 190 75 L 240 100" stroke="#78716c" strokeWidth="2" fill="none" />
        <path d="M 620 80 L 660 60 L 710 85 L 760 65" stroke="#78716c" strokeWidth="2" fill="none" />

        {/* ================================================================ */}
        {/* TBM INGGRIS (DARI KIRI KE ARAH TENGAH)                           */}
        {/* ================================================================ */}
        <g transform="translate(190, 290)">
          {/* Badan Silinder TBM Inggris */}
          <rect x="-160" y="-120" width="160" height="240" rx="10" fill="#334155" stroke="#64748b" strokeWidth="4" />
          {/* Bendera Inggris Kecil */}
          <rect x="-140" y="-100" width="45" height="30" fill="#1e3a8a" />
          <line x1="-140" y1="-85" x2="-95" y2="-85" stroke="#dc2626" strokeWidth="6" />
          <line x1="-117" y1="-100" x2="-117" y2="-70" stroke="#dc2626" strokeWidth="6" />

          {/* Hidrolik Pendorong Silinder */}
          <rect x="-160" y="-80" width="50" height="20" fill="#94a3b8" />
          <rect x="-160" y="60" width="50" height="20" fill="#94a3b8" />

          {/* Kepala Pemotong Berputar TBM Inggris */}
          <g transform={`rotate(${cutterSpin})`}>
            <circle cx="0" cy="0" r="115" fill="url(#tbmCutter)" stroke="#facc15" strokeWidth="5" />
            {/* Gigi Pemotong Tungsten Carbide */}
            {Array.from({ length: 8 }).map((_, i) => (
              <line
                key={`cutter-uk-${i}`}
                x1="0"
                y1="0"
                x2={110 * Math.cos((i * Math.PI) / 4)}
                y2={110 * Math.sin((i * Math.PI) / 4)}
                stroke="#1e293b"
                strokeWidth="6"
              />
            ))}
            <circle cx="0" cy="0" r="30" fill="#1e293b" stroke="#facc15" strokeWidth="3" />
          </g>

          {/* Badge Label TBM Inggris */}
          <rect x="-175" y="130" width="190" height="32" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="-80" y="152" fill="#38bdf8" fontSize="14" fontWeight="900" textAnchor="middle">
            TBM INGGRIS (1.100 TON)
          </text>
        </g>

        {/* ================================================================ */}
        {/* TBM PRANCIS (DARI KANAN KE ARAH TENGAH)                          */}
        {/* ================================================================ */}
        <g transform="translate(670, 290)">
          {/* Badan Silinder TBM Prancis */}
          <rect x="0" y="-120" width="160" height="240" rx="10" fill="#334155" stroke="#64748b" strokeWidth="4" />
          {/* Bendera Prancis Kecil */}
          <rect x="95" y="-100" width="15" height="30" fill="#2563eb" />
          <rect x="110" y="-100" width="15" height="30" fill="#ffffff" />
          <rect x="125" y="-100" width="15" height="30" fill="#dc2626" />

          {/* Hidrolik Pendorong */}
          <rect x="110" y="-80" width="50" height="20" fill="#94a3b8" />
          <rect x="110" y="60" width="50" height="20" fill="#94a3b8" />

          {/* Kepala Pemotong Berputar TBM Prancis */}
          <g transform={`rotate(${-cutterSpin})`}>
            <circle cx="0" cy="0" r="115" fill="url(#tbmCutter)" stroke="#facc15" strokeWidth="5" />
            {Array.from({ length: 8 }).map((_, i) => (
              <line
                key={`cutter-fr-${i}`}
                x1="0"
                y1="0"
                x2={110 * Math.cos((i * Math.PI) / 4)}
                y2={110 * Math.sin((i * Math.PI) / 4)}
                stroke="#1e293b"
                strokeWidth="6"
              />
            ))}
            <circle cx="0" cy="0" r="30" fill="#1e293b" stroke="#facc15" strokeWidth="3" />
          </g>

          {/* Badge Label TBM Prancis */}
          <rect x="-15" y="130" width="190" height="32" rx="8" fill="#0f172a" stroke="#f87171" strokeWidth="2" />
          <text x="80" y="152" fill="#fca5a5" fontSize="14" fontWeight="900" textAnchor="middle">
            TBM PRANCIS (1.100 TON)
          </text>
        </g>

        {/* ================================================================ */}
        {/* TITIK TEMBUS HISTORIS & PANDUAN LASER GEODETIK                   */}
        {/* ================================================================ */}
        {/* Sinar Laser Hijau Bertemu di Tengah */}
        <line x1="190" y1="290" x2="670" y2="290" stroke="url(#laserBeam)" strokeWidth="6" />
        <line x1="190" y1="290" x2="670" y2="290" stroke="#ffffff" strokeWidth="2" strokeDasharray="10 6" />

        {/* Titik Temu Tengah (Breakthrough Zone) */}
        <g transform="translate(430, 290)">
          <circle cx="0" cy="0" r={35 + laserPulse * 10} fill="#22c55e" opacity="0.3" />
          <circle cx="0" cy="0" r="15" fill="#facc15" stroke="#ffffff" strokeWidth="3" />

          {/* Partikel Batuan Tembus */}
          {Array.from({ length: 6 }).map((_, i) => {
            const rockX = Math.sin(frame * 0.3 + i) * 35;
            const rockY = Math.cos(frame * 0.3 + i) * 35;
            return <circle key={`rock-${i}`} cx={rockX} cy={rockY} r="4" fill="#a8a29e" />;
          })}
        </g>

        {/* Callout Kartu Akurasi Tengah */}
        <g transform="translate(260, 130)">
          <rect x="0" y="0" width="340" height="90" rx="12" fill="#78350f" stroke="#facc15" strokeWidth="3" />
          <text x="170" y="32" fill="#facc15" fontSize="17" fontWeight="900" textAnchor="middle">
            1 DESEMBER 1990: BREAKTHROUGH!
          </text>
          <text x="170" y="58" fill="#ffffff" fontSize="22" fontWeight="900" textAnchor="middle">
            SELISIH HANYA 35.8 CM!
          </text>
          <text x="170" y="78" fill="#fef08a" fontSize="13" fontWeight="700" textAnchor="middle">
            Dipandu Navigasi Laser Satelit GPS Lintas Lautan
          </text>
        </g>

        {/* Banner Jabat Tangan Bersejarah */}
        <g transform="translate(100, 500)">
          <rect x="0" y="0" width="660" height="95" rx="14" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="330" y="36" fill="#fef08a" fontSize="19" fontWeight="900" textAnchor="middle" letterSpacing="1">
            JABAT TANGAN BERSEJARAH DI TENGAH SELAT
          </text>
          <text x="330" y="64" fill="#e2e8f0" fontSize="14" fontWeight="600" textAnchor="middle">
            Graham Fagg (Inggris) & Philippe Cozette (Prancis) Menembus Dinding Terakhir
          </text>
          <text x="330" y="84" fill="#94a3b8" fontSize="12" fontWeight="500" textAnchor="middle">
            Dua Negara Resmi Bersatu Tanpa Harus Menyeberangi Air Laut
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 4. KOMPONEN VEKTOR: JEBAKAN PANAS EKSTREM 50°C KERETA CEPAT (SHOT 4)
// ============================================================================
interface EurostarHeatTrap2DProps {
  scale?: number;
}

const EurostarHeatTrap2D: React.FC<EurostarHeatTrap2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const heatFlicker = Math.sin(frame * 0.4) * 8;
  const trainSpeedX = ((frame * 25) % 900) - 100;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(220,38,38,0.4))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          {/* Gradien Panas Ekstrem Merah-Oranye */}
          <linearGradient id="heatGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#450a0a" />
            <stop offset="50%" stopColor="#7f1d1d" />
            <stop offset="100%" stopColor="#b91c1c" />
          </linearGradient>

          {/* Gradien Termometer Suhu */}
          <linearGradient id="tempGradient" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="50%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>

        {/* Dinding Terowongan Panas Membara */}
        <rect x="10" y="10" width="840" height="620" rx="20" fill="url(#heatGlow)" stroke="#ef4444" strokeWidth="3" />

        {/* Garis Gelombang Panas Melayang di Udara */}
        {Array.from({ length: 6 }).map((_, i) => (
          <path
            key={`heat-wave-${i}`}
            d={`M 50 ${160 + i * 50 + heatFlicker} Q 250 ${140 + i * 50 - heatFlicker} 450 ${160 + i * 50 + heatFlicker} Q 650 ${180 + i * 50 - heatFlicker} 800 ${160 + i * 50 + heatFlicker}`}
            fill="none"
            stroke="#f87171"
            strokeWidth="3"
            opacity="0.6"
          />
        ))}

        {/* Rel Kereta Membara Akibat Gesekan */}
        <g transform="translate(0, 420)">
          <rect x="30" y="0" width="800" height="20" fill="#1e293b" rx="4" />
          {/* Rel Baja Bersinar Merah Panas */}
          <line x1="30" y1="5" x2="830" y2="5" stroke="#f87171" strokeWidth="6" />
          <line x1="30" y1="15" x2="830" y2="15" stroke="#f87171" strokeWidth="6" />

          {/* Percikan Bunga Api Gesekan */}
          {Array.from({ length: 8 }).map((_, i) => (
            <circle
              key={`spark-${i}`}
              cx={80 + i * 95 + ((frame * 12) % 60)}
              cy={Math.sin(frame * 0.5 + i) * 10}
              r="3.5"
              fill="#fef08a"
            />
          ))}
        </g>

        {/* Kereta Cepat Eurostar Melesat di Dalam Terowongan */}
        <g transform={`translate(${trainSpeedX}, 340)`}>
          {/* Badan Kereta Cepat Aerodinamis */}
          <path
            d="M -180 30 L 120 30 Q 180 30 210 55 L 210 75 L -180 75 Z"
            fill="#0284c7"
            stroke="#e0f2fe"
            strokeWidth="3"
          />
          {/* Moncong Hidung Kereta Tajam */}
          <path d="M 120 30 Q 190 35 220 70 L 150 70 Z" fill="#eab308" />
          {/* Kaca Jendela Kereta */}
          {Array.from({ length: 6 }).map((_, i) => (
            <rect key={`win-${i}`} x={-160 + i * 45} y="42" width="28" height="16" rx="3" fill="#0f172a" />
          ))}
          {/* Efek Garis Angin Kecepatan Panas di Belakang */}
          <line x1="-180" y1="35" x2="-280" y2="35" stroke="#fca5a5" strokeWidth="3" strokeDasharray="15 10" />
          <line x1="-180" y1="55" x2="-260" y2="55" stroke="#fca5a5" strokeWidth="4" strokeDasharray="20 12" />
        </g>

        {/* TERMOMETER INDIKATOR SUHU EKSTREM 50°C */}
        <g transform="translate(680, 110)">
          {/* Tabung Termometer */}
          <rect x="35" y="20" width="30" height="240" rx="15" fill="#0f172a" stroke="#f87171" strokeWidth="3" />
          <rect x="42" y="50" width="16" height="200" rx="8" fill="url(#tempGradient)" />
          {/* Bola Bawah Termometer */}
          <circle cx="50" cy="270" r="30" fill="#ef4444" stroke="#f87171" strokeWidth="3" />

          {/* Garis Ukur Suhu */}
          <line x1="70" y1="70" x2="85" y2="70" stroke="#fca5a5" strokeWidth="3" />
          <text x="92" y="76" fill="#fca5a5" fontSize="16" fontWeight="900">
            50°C
          </text>
          <line x1="70" y1="140" x2="85" y2="140" stroke="#fef08a" strokeWidth="3" />
          <text x="92" y="146" fill="#fef08a" fontSize="14" fontWeight="700">
            35°C
          </text>
          <line x1="70" y1="210" x2="85" y2="210" stroke="#86efac" strokeWidth="3" />
          <text x="92" y="216" fill="#86efac" fontSize="14" fontWeight="700">
            20°C
          </text>
        </g>

        {/* Header Peringatan Bahaya Oven Terowongan */}
        <g transform="translate(80, 60)">
          <rect x="0" y="0" width="560" height="90" rx="14" fill="#450a0a" stroke="#f87171" strokeWidth="3" />
          <text x="280" y="38" fill="#fca5a5" fontSize="22" fontWeight="900" textAnchor="middle">
            ⚠️ ANCAMAN: JEBAKAN PANAS MASIF!
          </text>
          <text x="280" y="68" fill="#ffffff" fontSize="15" fontWeight="700" textAnchor="middle">
            Gesekan Rel & Udara Tertutup Membuat Terowongan Menjadi Oven Raksasa
          </text>
        </g>

        {/* Banner Penjelasan Risiko Teknis */}
        <g transform="translate(100, 500)">
          <rect x="0" y="0" width="660" height="85" rx="14" fill="#1c1917" stroke="#ef4444" strokeWidth="2.5" />
          <text x="330" y="34" fill="#fca5a5" fontSize="18" fontWeight="900" textAnchor="middle">
            RISIKO KERUSAKAN FATAL TANPA PENDINGIN
          </text>
          <text x="330" y="60" fill="#fecaca" fontSize="14" fontWeight="600" textAnchor="middle">
            Rel Baja Bisa Memuai Melengkung & Kabel Traksi Listrik Meleleh
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 5. KOMPONEN VEKTOR: JARINGAN PIPA AIR PENDINGIN RAKSASA 480 KM (SHOT 5)
// ============================================================================
interface CoolingSystemNetwork2DProps {
  scale?: number;
}

const CoolingSystemNetwork2D: React.FC<CoolingSystemNetwork2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const waterFlowOffset = (frame * 6) % 60;
  const chillerPulse = (Math.sin(frame * 0.2) + 1) * 0.5;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(14,165,233,0.4))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          {/* Gradien Pipa Air Es Dingin */}
          <linearGradient id="chilledPipe" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>

          {/* Gradien Partikel Es */}
          <radialGradient id="iceFrost" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#38bdf8" />
          </radialGradient>
        </defs>

        {/* Frame Blueprint Sejuk */}
        <rect x="10" y="10" width="840" height="620" rx="20" fill="#082f49" stroke="#38bdf8" strokeWidth="3" />

        {/* Dinding Terowongan dengan Jalur Pipa Baja Ganda */}
        <rect x="30" y="90" width="800" height="370" rx="16" fill="#0f172a" stroke="#1e293b" strokeWidth="3" />

        {/* PIPA PENDINGIN ATAS (SUPPLY CHILLED WATER 3°C) */}
        <g transform="translate(50, 160)">
          {/* Pipa Luar Baja */}
          <rect x="0" y="0" width="760" height="42" rx="10" fill="url(#chilledPipe)" stroke="#7dd3fc" strokeWidth="3" />
          {/* Garis Aliran Air Es Di Dalam Pipa */}
          <line
            x1="10"
            y1="21"
            x2="750"
            y2="21"
            stroke="#ffffff"
            strokeWidth="6"
            strokeDasharray="24 16"
            strokeDashoffset={-waterFlowOffset}
          />
          {/* Klem Penyangga Baja ke Dinding Beton */}
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={`clamp-top-${i}`} x={60 + i * 90} y="-12" width="16" height="66" rx="4" fill="#94a3b8" />
          ))}
          {/* Label Suhu Pipa Pasokan */}
          <rect x="520" y="6" width="210" height="30" rx="6" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />
          <text x="625" y="27" fill="#ffffff" fontSize="14" fontWeight="900" textAnchor="middle">
            ❄️ AIR ES MASUK: 3°C
          </text>
        </g>

        {/* PIPA PENDINGIN BAWAH (RETURN WATER SESUDAH SERAP PANAS) */}
        <g transform="translate(50, 270)">
          <rect x="0" y="0" width="760" height="42" rx="10" fill="#0369a1" stroke="#38bdf8" strokeWidth="3" />
          <line
            x1="10"
            y1="21"
            x2="750"
            y2="21"
            stroke="#93c5fd"
            strokeWidth="6"
            strokeDasharray="24 16"
            strokeDashoffset={waterFlowOffset}
          />
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={`clamp-bot-${i}`} x={60 + i * 90} y="-12" width="16" height="66" rx="4" fill="#94a3b8" />
          ))}
          {/* Label Pipa Balik */}
          <rect x="520" y="6" width="210" height="30" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="625" y="27" fill="#7dd3fc" fontSize="14" fontWeight="900" textAnchor="middle">
            🔄 AIR BALIK: 12°C
          </text>
        </g>

        {/* MESIN CHILLER PLANT & POMPA SENTRIFUGAL RAKSASA */}
        <g transform="translate(90, 350)">
          {/* Badan Mesin Chiller Turbomiser Modern */}
          <rect x="0" y="0" width="240" height="90" rx="12" fill="#0369a1" stroke="#7dd3fc" strokeWidth="3" />
          {/* Kipas Pendingin / Impeller Berputar */}
          <circle cx="55" cy="45" r="28" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="3" />
          <line
            x1="55"
            y1="20"
            x2="55"
            y2="70"
            stroke="#ffffff"
            strokeWidth="4"
            transform={`rotate(${(frame * 8) % 360}, 55, 45)`}
          />
          <line
            x1="30"
            y1="45"
            x2="80"
            y2="45"
            stroke="#ffffff"
            strokeWidth="4"
            transform={`rotate(${(frame * 8) % 360}, 55, 45)`}
          />
          {/* Indikator Status Hijau Aktif */}
          <circle cx="115" cy="32" r="6" fill="#22c55e" opacity={0.7 + chillerPulse * 0.3} />
          <text x="130" y="36" fill="#4ade80" fontSize="12" fontWeight="900">
            CHILLER ACTIVE
          </text>
          <text x="160" y="65" fill="#f0f9ff" fontSize="13" fontWeight="900" textAnchor="middle">
            MODERN HFO CHILLER
          </text>
        </g>

        {/* KARTU STATISTIK PENURUNAN SUHU */}
        <g transform="translate(360, 350)">
          <rect x="0" y="0" width="430" height="90" rx="12" fill="#0f172a" stroke="#22c55e" strokeWidth="2.5" />
          <text x="215" y="32" fill="#4ade80" fontSize="17" fontWeight="900" textAnchor="middle">
            HASIL: SUHU TEROWONGAN STABIL 25°C
          </text>
          <text x="215" y="58" fill="#e2e8f0" fontSize="14" fontWeight="600" textAnchor="middle">
            Sirkulasi 480 KM Pipa Menyerap Ribuan Megawatt Panas
          </text>
          <text x="215" y="78" fill="#bae6fd" fontSize="13" fontWeight="700" textAnchor="middle">
            Renovasi Ramah Lingkungan Memangkas 33% Energi
          </text>
        </g>

        {/* Header Teknologi Chilled Water */}
        <g transform="translate(110, 30)">
          <rect x="0" y="0" width="640" height="48" rx="10" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2" />
          <text x="320" y="32" fill="#e0f2fe" fontSize="17" fontWeight="900" textAnchor="middle" letterSpacing="1">
            JARINGAN PIPA PENDINGIN 480 KILOMETER
          </text>
        </g>

        {/* Banner Renovasi Modern di Bagian Bawah */}
        <g transform="translate(100, 500)">
          <rect x="0" y="0" width="660" height="85" rx="14" fill="#022c22" stroke="#22c55e" strokeWidth="2.5" />
          <text x="330" y="34" fill="#86efac" fontSize="19" fontWeight="900" textAnchor="middle" letterSpacing="1">
            RENOVASI TOTAL DENGAN TEKNOLOGI HIJAU
          </text>
          <text x="330" y="60" fill="#f0fdf4" fontSize="14" fontWeight="600" textAnchor="middle">
            Refrigeran Rendah GWP Menjaga Eurotunnel Tetap Sejuk Puluhan Tahun ke Depan
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// KOMPOSISI UTAMA: EUROTUNNEL EXPLAINER (GAYA TIMEFORGE)
// ============================================================================
export const EurotunnelExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0c1524" }}>
      {/* 1. Track Audio Narasi Utama Edge-TTS */}
      <Audio src={staticFile("audio/eurotunnel_narasi.mp3")} />

      {/* 2. Rangkaian Adegan Seri (6 Shot Terstruktur Total 2580 Frame) */}
      <Series>
        {/* ================================================================= */}
        {/* SHOT 1: HOOK & AMBISI GILA 2 ABAD (0 - 450f / 15.0s)              */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={450}>
          <CameraShots durationInFrames={450} offset={0} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="dark_storm" />
                  <SpeedLines intensity={0.45} />

                  {/* Header Title Shot 1 */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#0c4a6e",
                      border: "3px solid #38bdf8",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(12,74,110,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#38bdf8", fontFamily: "Impact" }}>
                      MENGGALI 75 METER DI BAWAH DASAR LAUT!
                    </div>
                    <div style={{ fontSize: "16px", color: "#e0f2fe", fontWeight: 700, marginTop: "4px" }}>
                      Ambisi Mustahil Sejak Era Napoleon 1802 Menghubungkan Inggris & Prancis
                    </div>
                  </div>

                  {/* Visual Peta & Kedalaman Selat */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <ChannelStraitMap2D scale={0.96} />
                  </div>

                  {/* Stickman Arsitek Memeriksa Peta Laut */}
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
        {/* SHOT 2: BLUEPRINT 3 TEROWONGAN SEJAJAR (450 - 930f / 16.0s)       */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={480}>
          <CameraShots durationInFrames={480} offset={1} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="dark_storm" />
                  <SpeedLines intensity={0.4} />

                  {/* Header Title Shot 2 */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#0369a1",
                      border: "3px solid #7dd3fc",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(3,105,161,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#facc15", fontFamily: "Impact" }}>
                      ARSITEKTUR 3 LORONG RAKSASA SEJAJAR
                    </div>
                    <div style={{ fontSize: "16px", color: "#f0f9ff", fontWeight: 700, marginTop: "4px" }}>
                      2 Terowongan Rel Cepat + 1 Terowongan Servis Darurat Bertekanan Positif
                    </div>
                  </div>

                  {/* Visual Blueprint 3 Lorong */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <TripleTunnelBlueprint2D scale={0.96} />
                  </div>

                  {/* Stickman Menjelaskan Blueprint */}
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
        {/* SHOT 3: DUEL & PERTEMUAN TBM RAKSASA PRESISI (930 - 1560f / 21.0s) */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={630}>
          <CameraShots durationInFrames={630} offset={2} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.5} />

                  {/* Header Title Shot 3 */}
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
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#fde047", fontFamily: "Impact" }}>
                      DUEL 2 MONSTER BOR TBM: AKURASI 35 CM!
                    </div>
                    <div style={{ fontSize: "16px", color: "#fef3c7", fontWeight: 700, marginTop: "4px" }}>
                      Menggali dari 2 Arah Berlawanan & Bertemu Tepat 1 Desember 1990
                    </div>
                  </div>

                  {/* Visual Duel TBM */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <TBMEncounterDual2D scale={0.96} />
                  </div>

                  {/* Stickman Kagum Akurasi Geodetik */}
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
        {/* SHOT 4: ANCAMAN PANAS EKSTREM 50°C (1560 - 1850f / 9.67s)         */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={290}>
          <CameraShots durationInFrames={290} offset={3} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="sunburst" />
                  <SpeedLines intensity={0.55} />

                  {/* Header Title Shot 4 */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#7f1d1d",
                      border: "3px solid #f87171",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(127,29,29,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#fca5a5", fontFamily: "Impact" }}>
                      JEBAKAN PANAS 50°C: TEROWONGAN JADI OVEN!
                    </div>
                    <div style={{ fontSize: "16px", color: "#fef2f2", fontWeight: 700, marginTop: "4px" }}>
                      Gesekan Rel & Kereta Eurostar Memanaskan Lorong Tanpa Udara Terbuka
                    </div>
                  </div>

                  {/* Visual Kereta Cepat & Panas Ekstrem */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <EurostarHeatTrap2D scale={0.96} />
                  </div>

                  {/* Stickman Panik & Berpikir Keras */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "1%",
                      right: "8%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="shocked"
                      face="shocked"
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
        {/* SHOT 5: SISTEM PIPA PENDINGIN 480 KM & RENOVASI (1850 - 2310f)     */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={460}>
          <CameraShots durationInFrames={460} offset={4} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="dark_storm" />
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
                      SISTEM PIPA PENDINGIN 480 KM & RENOVASI HIJAU
                    </div>
                    <div style={{ fontSize: "16px", color: "#ecfdf5", fontWeight: 700, marginTop: "4px" }}>
                      Memompa Air Es 3°C Nonstop Menjaga Suhu Nyaman 25°C
                    </div>
                  </div>

                  {/* Visual Sistem Pipa Pendingin */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <CoolingSystemNetwork2D scale={0.96} />
                  </div>

                  {/* Stickman Bangga Teknisi Chiller */}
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
        {/* SHOT 6: OUTRO CTA THE ARCHITALES (2310 - 2580f / 9.0s)            */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={270}>
          <CameraShots durationInFrames={270} offset={5} mode="off">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.35} />

                  {/* Siluet Jalur Terowongan di Dasar Layar */}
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
                    <ChannelStraitMap2D scale={0.72} />
                  </div>

                  {/* Outro CTA Template Sesuai Desain Standar The Architales */}
                  <OutroCTA
                    categoryLabel="KEAJAIBAN TEKNIK DUNIA 🌍"
                    headingWhite="MAHAKARYA TEKNIK SIPIL"
                    headingGold="MANA LAGI?"
                    commentUser="@kamu"
                    commentText="TEROWONGAN GOTTHARD / JEMBATAN AKASHI KAIKYO MIN!"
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
        label="KEAJAIBAN TEKNIK DUNIA 🌍"
        title="MENGGALI TEROWONGAN DI BAWAH LAUT!"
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
