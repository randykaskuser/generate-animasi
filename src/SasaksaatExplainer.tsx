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
import kineticSubtitlesData from "../content/terowongan-sasaksaat/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
// 68.1s audio + cushion = 2150 frames (~71.7s)
export const DURATION_IN_FRAMES = 2150;

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// 1. KOMPONEN VEKTOR: PORTAL TEROWONGAN SASAKSAAT 1903 & KERETA MELUNCUR
// ============================================================================
interface SasaksaatPortal2DProps {
  scale?: number;
  trainType?: "steam" | "diesel_modern";
  showBeam?: boolean;
}

const SasaksaatPortal2D: React.FC<SasaksaatPortal2DProps> = ({
  scale = 1.0,
  trainType = "diesel_modern",
  showBeam = true,
}) => {
  const frame = useCurrentFrame();
  const headlightPulse = 1 + Math.sin(frame * 0.25) * 0.06;
  const trainBounce = Math.sin(frame * 0.4) * 3;

  return (
    <div
      style={{
        position: "relative",
        width: 820 * scale,
        height: 720 * scale,
        filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.5))",
      }}
    >
      <svg viewBox="0 0 820 720" width="100%" height="100%">
        <defs>
          {/* Gradien Sorot Lampu Depan Menembus Terowongan */}
          <radialGradient id="headlightBeam" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#facc15" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#eab308" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#ca8a04" stopOpacity="0" />
          </radialGradient>

          {/* Gradien Kedalaman Terowongan Gulita */}
          <linearGradient id="tunnelDarkness" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#020617" />
            <stop offset="70%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>

          {/* Pola Batu Cadas Tebing */}
          <pattern id="rockTexture" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill="#334155" />
            <path d="M 0 20 L 40 20 M 20 0 L 20 40" stroke="#1e293b" strokeWidth="2" opacity="0.4" />
          </pattern>
        </defs>

        {/* ================================================================ */}
        {/* TEBING CADAS GUNUNG CIDEPONG DI SEKELILING PORTAL                */}
        {/* ================================================================ */}
        <path
          d="M 10 720 L 40 220 Q 120 70 410 40 Q 700 70 780 220 L 810 720 Z"
          fill="url(#rockTexture)"
          stroke="#0f172a"
          strokeWidth="6"
        />

        {/* Detail Retakan & Kontur Cadas */}
        <path d="M 120 180 L 170 230 L 150 280" stroke="#0f172a" strokeWidth="4" fill="none" opacity="0.6" />
        <path d="M 680 160 L 640 220 L 670 290" stroke="#0f172a" strokeWidth="4" fill="none" opacity="0.6" />
        <path d="M 280 80 L 320 120 L 360 90" stroke="#0f172a" strokeWidth="3" fill="none" opacity="0.5" />

        {/* ================================================================ */}
        {/* MAHKOTA PORTAL BATU KOLONIAL KLASIK STAATSSPOORWEGEN             */}
        {/* ================================================================ */}
        {/* Dinding Lengkung Luar Portal */}
        <path
          d="M 130 720 L 130 380 Q 130 140 410 140 Q 690 140 690 380 L 690 720 Z"
          fill="#475569"
          stroke="#0f172a"
          strokeWidth="7"
        />

        {/* Susunan Blok Batu Andesit Pelengkung (Voussoirs) */}
        {[0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180].map((deg, idx) => {
          const rad = (deg * Math.PI) / 180;
          const cx = 410 - Math.cos(rad) * 280;
          const cy = 380 - Math.sin(rad) * 240;
          return (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="12"
              fill="#cbd5e1"
              stroke="#0f172a"
              strokeWidth="3"
            />
          );
        })}

        {/* Prasasti Batu Sejarah: "STAATSSPOORWEGEN 1902 - 1903 (BH 503)" */}
        <rect
          x="230"
          y="70"
          width="360"
          height="54"
          rx="8"
          fill="#0f172a"
          stroke="#facc15"
          strokeWidth="3"
        />
        <text
          x="410"
          y="95"
          fill="#fef08a"
          fontSize="17"
          fontWeight="900"
          textAnchor="middle"
          fontFamily="Impact, sans-serif"
          letterSpacing="1.5"
        >
          STAATSSPOORWEGEN • 1902 - 1903
        </text>
        <text
          x="410"
          y="114"
          fill="#cbd5e1"
          fontSize="13"
          fontWeight="800"
          textAnchor="middle"
          fontFamily="Poppins, sans-serif"
        >
          TEROWONGAN SASAKSAAT • BH 503 (949 M)
        </text>

        {/* ================================================================ */}
        {/* MULUT TEROWONGAN GELAP GULITA (HORSESHOE ARCH)                   */}
        {/* ================================================================ */}
        <path
          d="M 180 720 L 180 390 Q 180 180 410 180 Q 640 180 640 390 L 640 720 Z"
          fill="url(#tunnelDarkness)"
          stroke="#0f172a"
          strokeWidth="8"
        />

        {/* ================================================================ */}
        {/* BANTALAN REL & SEPASANG REL BAJA BERKILAU MENUJU KELUAR          */}
        {/* ================================================================ */}
        {/* Bantalan Rel Kayu Berurutan Perspektif */}
        {[540, 580, 620, 660, 700].map((ry, idx) => {
          const w = 320 + idx * 55;
          return (
            <rect
              key={idx}
              x={410 - w / 2}
              y={ry}
              width={w}
              height="14"
              rx="3"
              fill="#78350f"
              stroke="#451a03"
              strokeWidth="2.5"
            />
          );
        })}

        {/* Batang Rel Baja Kiri & Kanan */}
        <polygon points="310,500 240,720 260,720 322,500" fill="#94a3b8" stroke="#0f172a" strokeWidth="2" />
        <polygon points="510,500 580,720 560,720 498,500" fill="#94a3b8" stroke="#0f172a" strokeWidth="2" />

        {/* Kilau Permukaan Rel Baja */}
        <line x1="312" y1="500" x2="242" y2="720" stroke="#f8fafc" strokeWidth="3" />
        <line x1="508" y1="500" x2="578" y2="720" stroke="#f8fafc" strokeWidth="3" />

        {/* ================================================================ */}
        {/* KORONA SOROT CAHAYA LAMPU DARI DALAM TEROWONGAN                  */}
        {/* ================================================================ */}
        {showBeam && (
          <ellipse
            cx="410"
            cy="410"
            rx={230 * headlightPulse}
            ry={190 * headlightPulse}
            fill="url(#headlightBeam)"
          />
        )}

        {/* ================================================================ */}
        {/* KEPALA LOKOMOTIF KERETA API                                      */}
        {/* ================================================================ */}
        {trainType === "diesel_modern" ? (
          /* Lokomotif Modern CC206 PT KAI Melaju Keluar */
          <g transform={`translate(0, ${trainBounce})`}>
            {/* Badan Lokomotif CC206 Putih & Biru */}
            <path
              d="M 310 490 L 325 360 L 495 360 L 510 490 Z"
              fill="#f8fafc"
              stroke="#0f172a"
              strokeWidth="5"
            />
            {/* Kaca Depan Kabin Masinis */}
            <polygon points="335,375 400,375 398,410 340,410" fill="#0284c7" stroke="#0f172a" strokeWidth="3" />
            <polygon points="420,375 485,375 480,410 422,410" fill="#0284c7" stroke="#0f172a" strokeWidth="3" />

            {/* Striping Livery Oranye & Biru Dongker KAI */}
            <rect x="320" y="420" width="180" height="14" fill="#ea580c" />
            <rect x="318" y="434" width="184" height="12" fill="#0284c7" />

            {/* Logo KAI & Cowcatcher Pembajak Batu di Bawah */}
            <rect x="390" y="450" width="40" height="20" rx="3" fill="#0f172a" />
            <text x="410" y="465" fill="#facc15" fontSize="12" fontWeight="900" textAnchor="middle" fontFamily="Impact">
              KAI
            </text>

            <polygon points="280,510 540,510 520,490 300,490" fill="#dc2626" stroke="#0f172a" strokeWidth="3" />

            {/* Dua Lampu Sorot LED Bulat Putih Menyala Terang */}
            <circle cx="355" cy="460" r="14" fill="#fef08a" stroke="#ca8a04" strokeWidth="3" />
            <circle cx="355" cy="460" r="8" fill="#ffffff" />
            <circle cx="465" cy="460" r="14" fill="#fef08a" stroke="#ca8a04" strokeWidth="3" />
            <circle cx="465" cy="460" r="8" fill="#ffffff" />
          </g>
        ) : (
          /* Lokomotif Uap Kolonial Hitam Staatsspoorwegen */
          <g transform={`translate(0, ${trainBounce})`}>
            {/* Ketel Uap Silinder Hitam */}
            <rect x="330" y="380" width="160" height="110" rx="12" fill="#1e293b" stroke="#0f172a" strokeWidth="5" />
            {/* Cerobong Uap */}
            <polygon points="395,380 425,380 430,320 390,320" fill="#0f172a" stroke="#334155" strokeWidth="3" />
            {/* Kepulan Asap Uap */}
            <circle cx="410" cy="290" r="28" fill="#e2e8f0" opacity="0.75" />
            <circle cx="430" cy="260" r="36" fill="#e2e8f0" opacity="0.6" />
            <circle cx="395" cy="240" r="44" fill="#cbd5e1" opacity="0.4" />
            {/* Lampu Lentera Minyak Emas */}
            <circle cx="410" cy="430" r="18" fill="#f59e0b" stroke="#78350f" strokeWidth="3" />
            <circle cx="410" cy="430" r="10" fill="#fef08a" />
          </g>
        )}
      </svg>
    </div>
  );
};

// ============================================================================
// 2. KOMPONEN VEKTOR: PENAMPANG GUNUNG CIDEPONG & PENGEBORAN MANUAL 2 ARAH
// ============================================================================
interface MountainCrossSection2DProps {
  scale?: number;
  highlightCenter?: boolean;
}

const MountainCrossSection2D: React.FC<MountainCrossSection2DProps> = ({
  scale = 1.0,
  highlightCenter = true,
}) => {
  const frame = useCurrentFrame();
  const sparkPulse = 1 + Math.sin(frame * 0.3) * 0.15;

  return (
    <div
      style={{
        position: "relative",
        width: 820 * scale,
        height: 600 * scale,
        filter: "drop-shadow(0 15px 30px rgba(0,0,0,0.45))",
      }}
    >
      <svg viewBox="0 0 820 600" width="100%" height="100%">
        {/* ================================================================ */}
        {/* KONTUR PENAMPANG GEOLOGI GUNUNG CIDEPONG                         */}
        {/* ================================================================ */}
        {/* Lapisan Tanah & Hutan Puncak */}
        <path
          d="M 20 540 L 70 260 Q 220 120 410 70 Q 600 120 750 260 L 800 540 Z"
          fill="#334155"
          stroke="#0f172a"
          strokeWidth="6"
        />

        {/* Lapisan Batuan Cadas Keras Padat */}
        <path
          d="M 60 540 L 100 290 Q 240 160 410 120 Q 580 160 720 290 L 760 540 Z"
          fill="#1e293b"
          opacity="0.85"
        />

        {/* Garis Patahan Geologis */}
        <path d="M 260 180 L 300 260 L 280 340" stroke="#475569" strokeWidth="3" fill="none" strokeDasharray="6 4" />
        <path d="M 560 170 L 520 250 L 540 330" stroke="#475569" strokeWidth="3" fill="none" strokeDasharray="6 4" />

        {/* ================================================================ */}
        {/* TEROWONGAN MENEMBUS DUA ARAH (SISI UTARA & SISI SELATAN)          */}
        {/* ================================================================ */}
        {/* Lubang Terowongan Kiri (Sisi Utara / Stasiun Sasaksaat) */}
        <rect x="20" y="360" width="380" height="90" fill="#020617" stroke="#f59e0b" strokeWidth="4" />
        {/* Lubang Terowongan Kanan (Sisi Selatan / Stasiun Maswati) */}
        <rect x="420" y="360" width="380" height="90" fill="#020617" stroke="#f59e0b" strokeWidth="4" />

        {/* Bantalan Rel & Jalur Kereta di Dalam Lubang */}
        <rect x="20" y="435" width="780" height="15" fill="#78350f" />
        <line x1="20" y1="438" x2="800" y2="438" stroke="#cbd5e1" strokeWidth="4" />

        {/* Panah Pengeboran Masuk dari Kiri (Utara) */}
        <g transform="translate(130, 405)">
          <line x1="0" y1="0" x2="160" y2="0" stroke="#38bdf8" strokeWidth="7" strokeDasharray="10 6" />
          <polygon points="160,-12 185,0 160,12" fill="#38bdf8" />
          <text x="80" y="-14" fill="#38bdf8" fontSize="14" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            TIM SISI UTARA ⛏️
          </text>
        </g>

        {/* Panah Pengeboran Masuk dari Kanan (Selatan) */}
        <g transform="translate(690, 405)">
          <line x1="0" y1="0" x2="-160" y2="0" stroke="#38bdf8" strokeWidth="7" strokeDasharray="10 6" />
          <polygon points="-160,-12 -185,0 -160,12" fill="#38bdf8" />
          <text x="-80" y="-14" fill="#38bdf8" fontSize="14" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            ⛏️ TIM SISI SELATAN
          </text>
        </g>

        {/* ================================================================ */}
        {/* TITIK TEMU PRESISI DI TENGAH GUNUNG (29 JUNI 1903)               */}
        {/* ================================================================ */}
        {highlightCenter && (
          <g transform={`translate(410, 405) scale(${sparkPulse})`}>
            {/* Garis As Tengah Presisi Vertikal */}
            <line x1="0" y1="-320" x2="0" y2="120" stroke="#facc15" strokeWidth="3" strokeDasharray="8 6" />

            {/* Percikan Kilau Emas Titik Temu */}
            <circle cx="0" cy="0" r="32" fill="#fef08a" opacity="0.35" />
            <circle cx="0" cy="0" r="16" fill="#facc15" />
            <polygon points="0,-25 6,-6 25,0 6,6 0,25 -6,6 -25,0 -6,-6" fill="#ffffff" />

            {/* Banner Plakat Titik Temu */}
            <g transform="translate(0, -95)">
              <rect x="-170" y="0" width="340" height="48" rx="10" fill="#991b1b" stroke="#facc15" strokeWidth="3" />
              <text x="0" y="24" fill="#fef08a" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Impact" letterSpacing="1">
                BERTEMU TEPAT DI TITIK TENGAH!
              </text>
              <text x="0" y="40" fill="#ffffff" fontSize="11" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
                29 JUNI 1903 • DEVIASI NYARIS NOL
              </text>
            </g>
          </g>
        )}

        {/* ================================================================ */}
        {/* BANNER JARAK TOTAL 949 METER                                     */}
        {/* ================================================================ */}
        <g transform="translate(410, 520)">
          <rect x="-190" y="0" width="380" height="52" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="28" fill="#38bdf8" fontSize="22" fontWeight="900" textAnchor="middle" fontFamily="Impact" letterSpacing="1.5">
            PANJANG TOTAL: 949 METER
          </text>
          <text x="0" y="44" fill="#94a3b8" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
            Terowongan Kereta Aktif Terpanjang di Indonesia
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. KOMPONEN VEKTOR: BAHAYA LONGSOR & LARANGAN MEMAKAI DINAMIT (SHOT 2)
// ============================================================================
const NoDynamiteWarning2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const alertShake = Math.sin(frame * 0.6) * 4;
  const flameFlicker = 1 + Math.sin(frame * 0.4) * 0.2;

  return (
    <div
      style={{
        position: "relative",
        width: 780 * scale,
        height: 560 * scale,
        filter: "drop-shadow(0 15px 35px rgba(220,38,38,0.4))",
      }}
    >
      <svg viewBox="0 0 780 560" width="100%" height="100%">
        {/* ================================================================ */}
        {/* KONTUR TEBING CADAS RETAK BERGETAR                               */}
        {/* ================================================================ */}
        <g transform={`translate(${alertShake}, 0)`}>
          <path
            d="M 40 520 L 80 180 Q 220 80 390 60 Q 560 80 700 180 L 740 520 Z"
            fill="#3f3f46"
            stroke="#18181b"
            strokeWidth="6"
          />

          {/* Retakan Mematikan Merah Menyala */}
          <path d="M 220 180 L 270 260 L 250 340 L 300 420" stroke="#ef4444" strokeWidth="5" fill="none" />
          <path d="M 520 160 L 480 250 L 530 350 L 490 440" stroke="#ef4444" strokeWidth="5" fill="none" />
          <path d="M 390 120 L 400 220 L 380 300" stroke="#f97316" strokeWidth="4" fill="none" />

          {/* Reruntuhan Batu Cadas Amblas */}
          <polygon points="190,440 230,420 250,460 210,470" fill="#71717a" stroke="#000" strokeWidth="3" />
          <polygon points="560,430 600,410 610,450 570,460" fill="#71717a" stroke="#000" strokeWidth="3" />
          <polygon points="360,460 400,430 420,470 380,480" fill="#52525b" stroke="#000" strokeWidth="3" />
        </g>

        {/* ================================================================ */}
        {/* SIMBOL DINAMIT DICORET SILANG LARANGAN BESAR                     */}
        {/* ================================================================ */}
        <g transform="translate(390, 270)">
          {/* Lingkaran Larangan Merah Tebal */}
          <circle cx="0" cy="0" r="140" fill="#ffffff" stroke="#dc2626" strokeWidth="16" />
          <line x1="-98" y1="-98" x2="98" y2="98" stroke="#dc2626" strokeWidth="16" />

          {/* 3 Batang Dinamit TNT Merah */}
          <rect x="-42" y="-45" width="24" height="90" rx="4" fill="#dc2626" stroke="#991b1b" strokeWidth="2.5" />
          <rect x="-12" y="-55" width="24" height="100" rx="4" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="2.5" />
          <rect x="18" y="-45" width="24" height="90" rx="4" fill="#dc2626" stroke="#991b1b" strokeWidth="2.5" />

          {/* Tali Sumbu & Percikan Api Terlarang */}
          <path d="M 0 -55 Q -10 -80 0 -95" stroke="#facc15" strokeWidth="3" fill="none" />
          <circle cx="0" cy="-95" r={8 * flameFlicker} fill="#f97316" />
          <circle cx="0" cy="-95" r={4 * flameFlicker} fill="#fef08a" />

          {/* Tulisan TNT */}
          <text x="0" y="8" fill="#ffffff" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            TNT
          </text>
        </g>

        {/* ================================================================ */}
        {/* BANNER PERINGATAN: PANTANGAN FATAL DILARANG DINAMIT!              */}
        {/* ================================================================ */}
        <g transform="translate(390, 480)">
          <rect x="-240" y="0" width="480" height="64" rx="14" fill="#991b1b" stroke="#facc15" strokeWidth="4" />
          <text x="0" y="32" fill="#fef08a" fontSize="24" fontWeight="900" textAnchor="middle" fontFamily="Impact" letterSpacing="1.5">
            PANTANGAN: DILARANG PAKAI DINAMIT!
          </text>
          <text x="0" y="52" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
            Getaran Bom Bisa Memicu Longsor Total Perbukitan Cadas
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 4. KOMPONEN VEKTOR: DIAGRAM REKAYASA KUBAH 85 CM & DRAINASE GRAVITASI (SHOT 4)
// ============================================================================
const TunnelArchDrainageDiagram2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const waterFlow = (frame * 3) % 40;

  return (
    <div
      style={{
        position: "relative",
        width: 800 * scale,
        height: 620 * scale,
        filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.45))",
      }}
    >
      <svg viewBox="0 0 800 620" width="100%" height="100%">
        {/* ================================================================ */}
        {/* BEBAN TEKANAN RATUSAN RIBU TON TANAH DARI ATAS                   */}
        {/* ================================================================ */}
        <g transform="translate(400, 45)">
          <rect x="-230" y="0" width="460" height="42" rx="8" fill="#451a03" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="0" y="26" fill="#fef08a" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Impact" letterSpacing="1">
            ⬇️ TEKANAN RATUSAN RIBU TON TANAH & CADAS ⬇️
          </text>
        </g>

        {/* Panah Tekanan Vertikal */}
        {[240, 320, 400, 480, 560].map((px, idx) => (
          <g key={idx} transform={`translate(${px}, 95)`}>
            <line x1="0" y1="0" x2="0" y2="40" stroke="#ea580c" strokeWidth="5" strokeDasharray="6 4" />
            <polygon points="-8,40 0,55 8,40" fill="#ea580c" />
          </g>
        ))}

        {/* ================================================================ */}
        {/* LAPISAN KUBAH LENGKUNG BETON & SEMEN PORTLAND 85 CM              */}
        {/* ================================================================ */}
        {/* Lapisan Kubah Luar Semen */}
        <path
          d="M 160 560 L 160 360 Q 160 160 400 160 Q 640 160 640 360 L 640 560 Z"
          fill="#475569"
          stroke="#0f172a"
          strokeWidth="6"
        />

        {/* Lapisan Dinding Dalam (Tebal 85 cm) */}
        <path
          d="M 220 560 L 220 370 Q 220 230 400 230 Q 580 230 580 370 L 580 560 Z"
          fill="#0f172a"
          stroke="#38bdf8"
          strokeWidth="4"
        />

        {/* Plakat Keterangan Tebal 85 cm */}
        <rect x="250" y="195" width="300" height="34" rx="6" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="2" />
        <text x="400" y="218" fill="#93c5fd" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
          KUBAH LENGKUNG SEMEN TEBAL 85 CM
        </text>

        {/* ================================================================ */}
        {/* SENG PENAMPUNG REMBESAN AIR TANAH                                */}
        {/* ================================================================ */}
        <path
          d="M 260 260 Q 400 240 540 260"
          stroke="#94a3b8"
          strokeWidth="8"
          fill="none"
          strokeDasharray="14 6"
        />
        {/* Tetesan Air Rembesan */}
        <circle cx="340" cy="275" r="5" fill="#38bdf8" />
        <circle cx="460" cy="275" r="5" fill="#38bdf8" />
        <circle cx="400" cy="285" r="6" fill="#38bdf8" />

        {/* ================================================================ */}
        {/* DRAINASE GRAVITASI & JALUR REL CEMBUNG DI TENGAH                 */}
        {/* ================================================================ */}
        {/* Lantai Terowongan Melengkung Cembung (Tengah Lebih Tinggi) */}
        <path
          d="M 220 540 Q 400 520 580 540 L 580 570 L 220 570 Z"
          fill="#334155"
          stroke="#0f172a"
          strokeWidth="3"
        />

        {/* Parit Drainase Kiri & Kanan */}
        <rect x="220" y="525" width="45" height="35" rx="3" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />
        <rect x="535" y="525" width="45" height="35" rx="3" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />

        {/* Aliran Air Mengalir Gravitasi */}
        <line x1="242" y1={525 + waterFlow} x2="242" y2={545 + waterFlow} stroke="#bae6fd" strokeWidth="4" />
        <line x1="558" y1={525 + waterFlow} x2="558" y2={545 + waterFlow} stroke="#bae6fd" strokeWidth="4" />

        {/* Bantalan Rel & Rel Kereta di Puncak Cembung */}
        <rect x="320" y="520" width="160" height="14" rx="2" fill="#78350f" stroke="#451a03" strokeWidth="2" />
        <circle cx="355" cy="520" r="5" fill="#e2e8f0" />
        <circle cx="445" cy="520" r="5" fill="#e2e8f0" />

        {/* Panah Aliran Air ke Parit Samping */}
        <path d="M 340 515 L 275 530" stroke="#38bdf8" strokeWidth="3" markerEnd="url(#arrow)" />
        <path d="M 460 515 L 525 530" stroke="#38bdf8" strokeWidth="3" markerEnd="url(#arrow)" />

        {/* ================================================================ */}
        {/* BANNER PENJELAS DRAINASE GRAVITASI ALAMI                         */}
        {/* ================================================================ */}
        <g transform="translate(400, 585)">
          <rect x="-240" y="0" width="480" height="36" rx="6" fill="#0f172a" stroke="#22c55e" strokeWidth="2" />
          <text x="0" y="23" fill="#4ade80" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            💦 DRAINASE GRAVITASI: REL CEMBUNG, AIR MENGALIR KE PARIT
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// MAIN COMPOSITION: SASAKSAAT EXPLAINER (GAYA TIMEFORGE)
// ============================================================================
export const SasaksaatExplainer: React.FC = () => {
  return (
    <AbsoluteFill
      style={{ backgroundColor: "#0f172a", overflow: "hidden" }}
      durationInFrames={2096}
    >
      {/* 1. Voiceover Audio Narasi */}
      <Audio src={staticFile("audio/sasaksaat_narasi.mp3")} />

      {/* 2. Rangkaian Adegan Visual (6 Shots) */}
      <Series>
        {/* ================================================================= */}
        {/* SHOT 1: HOOK TEROWONGAN KERETA AKTIF TERPANJANG (0 - 350f / 11.7s)*/}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={350}>
          <CameraShots durationInFrames={350} offset={0} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.5} />

                  {/* Header Banner Hook */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#0f172a",
                      border: "3px solid #facc15",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#facc15", fontFamily: "Impact", letterSpacing: "1px" }}>
                      TEROWONGAN KERETA AKTIF TERPANJANG!
                    </div>
                    <div style={{ fontSize: "17px", color: "#f8fafc", fontWeight: 700, marginTop: "4px" }}>
                      Membentang 949 Meter Menembus Perut Gunung Cidepong
                    </div>
                  </div>

                  {/* Portal Sasaksaat & Kereta Melesat */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <SasaksaatPortal2D scale={0.88} trainType="diesel_modern" showBeam={true} />
                  </div>

                  {/* Stickman Terbelalak Kaget */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "3%",
                      right: "5%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="shocked"
                      face="shocked"
                      scale={0.46}
                      flipX={true}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 2: PANTANGAN MEMATIKAN DILARANG DINAMIT (350 - 720f / 12.3s) */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={370}>
          <CameraShots durationInFrames={370} offset={1} mode="dramatic">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="dark_storm" />
                  <SpeedLines intensity={0.65} />

                  {/* Header Peringatan Bahaya */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#450a0a",
                      border: "3px solid #ef4444",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(220,38,38,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#fca5a5", fontFamily: "Impact" }}>
                      PANTANGAN MEMATIKAN: TANPA DINAMIT!
                    </div>
                    <div style={{ fontSize: "17px", color: "#fecaca", fontWeight: 700, marginTop: "4px" }}>
                      Batu Cadas Rapuh: Satu Ledakan Bisa Meruntuhkan Seluruh Tebing
                    </div>
                  </div>

                  {/* Visual Larangan Dinamit & Tebing Retak */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <NoDynamiteWarning2D scale={0.95} />
                  </div>

                  {/* Stickman Insinyur Panik Menggigil */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "3%",
                      left: "10%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="shocked"
                      face="shivering_cry"
                      accessory="hard_hat"
                      scale={0.5}
                      flipX={false}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 3: PENGEBORAN MANUAL 2 ARAH & PRESISI TITIK TEMU (720-1285f) */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={565}>
          <CameraShots durationInFrames={565} offset={2} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="sunburst" />
                  <SpeedLines intensity={0.4} />

                  {/* Header Rekayasa Manual */}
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
                      boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "30px", fontWeight: 900, color: "#38bdf8", fontFamily: "Impact" }}>
                      PAHAT MANUAL 24 JAM DARI DUA SISI GUNUNG!
                    </div>
                    <div style={{ fontSize: "16px", color: "#f8fafc", fontWeight: 700, marginTop: "4px" }}>
                      Perhitungan Matematika Murni Tanpa GPS Bertemu Presisi di Titik Tengah
                    </div>
                  </div>

                  {/* Penampang Gunung & Pengeboran 2 Arah */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <MountainCrossSection2D scale={0.95} highlightCenter={true} />
                  </div>

                  {/* Stickman Pekerja Memahat di Kiri */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "3%",
                      left: "8%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="lunge_action"
                      face="determined"
                      accessory="hard_hat"
                      scale={0.48}
                      flipX={false}
                    />
                  </div>

                  {/* Stickman Insinyur Mengawasi di Kanan */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "3%",
                      right: "8%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="point_forward"
                      face="confident"
                      accessory="hard_hat"
                      scale={0.48}
                      flipX={true}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 4: KUBAH SEMEN 85 CM & DRAINASE GRAVITASI (1285 - 1590f / 10s)*/}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={305}>
          <CameraShots durationInFrames={305} offset={3} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="spotlight" />

                  {/* Header Struktur Rekayasa */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#1e3a8a",
                      border: "3px solid #60a5fa",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(30,58,138,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "30px", fontWeight: 900, color: "#93c5fd", fontFamily: "Impact" }}>
                      KUBAH BETON 85 CM & DRAINASE GRAVITASI
                    </div>
                    <div style={{ fontSize: "16px", color: "#e0f2fe", fontWeight: 700, marginTop: "4px" }}>
                      Teknologi Belgia Menahan Beban Raksasa & Mengalirkan Rembesan Air
                    </div>
                  </div>

                  {/* Diagram Penampang Kubah 85 cm */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <TunnelArchDrainageDiagram2D scale={0.95} />
                  </div>

                  {/* Stickman Insinyur Menjelaskan */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "3%",
                      left: "10%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="point_forward"
                      face="confident"
                      accessory="hard_hat"
                      scale={0.5}
                      flipX={false}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 5: 120 TAHUN KOKOH DILINTASI KERETA MODERN (1590 - 1855f / 9s)*/}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={265}>
          <CameraShots durationInFrames={265} offset={4} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.45} />

                  {/* Header Kejayaan 120 Tahun */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#064e3b",
                      border: "3px solid #34d399",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(6,78,59,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#6ee7b7", fontFamily: "Impact" }}>
                      120+ TAHUN TETAP KOKOH DAN PERKASA!
                    </div>
                    <div style={{ fontSize: "17px", color: "#ecfdf5", fontWeight: 700, marginTop: "4px" }}>
                      Masih Aktif Dilintasi Puluhan Kereta Eksekutif Setiap Hari
                    </div>
                  </div>

                  {/* Portal Sasaksaat Gagah */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <SasaksaatPortal2D scale={0.88} trainType="diesel_modern" showBeam={true} />
                  </div>

                  {/* Stickman Bangga Berkacak Pinggang */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "3%",
                      left: "10%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="proud"
                      face="confident"
                      accessory="headband"
                      scale={0.5}
                      flipX={false}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 6: OUTRO CTA THE ARCHITALES (1855 - 2150f / 9.8s)            */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={295}>
          <CameraShots durationInFrames={295} offset={5} mode="off">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.35} />

                  {/* Siluet Terowongan di Dasar Layar */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "2%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                      opacity: 0.85,
                    }}
                  >
                    <SasaksaatPortal2D scale={0.78} trainType="steam" showBeam={false} />
                  </div>

                  {/* Outro CTA Template Sesuai Desain Standar The Architales */}
                  <OutroCTA
                    categoryLabel="KEAJAIBAN TEKNIK 🇮🇩"
                    headingWhite="KARYA TEKNIK KUNO"
                    headingGold="MANA LAGI?"
                    commentUser="@kamu"
                    commentText="JALUR BERGERIGI AMBARAWA MIN!"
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
        label="KEAJAIBAN TEKNIK 🇮🇩"
        title="TEMBUS GUNUNG CADAS!"
        titleUntil={45}
        dockAt={60}
        hideAt={1855}
      />

      {/* 4. Global Kinetic Subtitle di Dada / Tengah Layar */}
      <KineticSubtitle words={SUBTITLE_WORDS} />

      {/* 5. Persistent Watermark Kapsul Pojok Kanan Atas (The Architales) */}
      <Watermark preset="architales" />
    </AbsoluteFill>
  );
};
