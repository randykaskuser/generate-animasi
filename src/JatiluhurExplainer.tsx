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
import kineticSubtitlesData from "../content/waduk-jatiluhur/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
// 70.0s audio + cushion = 2200 frames (~73.3s)
export const DURATION_IN_FRAMES = 2200;

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// 1. KOMPONEN VEKTOR: CORONG PUSARAN AIR MORNING GLORY (SHOT 1 & 5)
// ============================================================================
interface MorningGloryVortex2DProps {
  scale?: number;
  showVortex?: boolean;
}

const MorningGloryVortex2D: React.FC<MorningGloryVortex2DProps> = ({
  scale = 1.0,
  showVortex = true,
}) => {
  const frame = useCurrentFrame();
  const swirlRotation = (frame * 3.5) % 360;
  const waterPulse = 1 + Math.sin(frame * 0.15) * 0.04;

  return (
    <div
      style={{
        position: "relative",
        width: 840 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(2,132,199,0.35))",
      }}
    >
      <svg viewBox="0 0 840 640" width="100%" height="100%">
        <defs>
          {/* Gradien Air Danau Jatiluhur */}
          <radialGradient id="lakeWater" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="60%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#075985" />
          </radialGradient>

          {/* Gradien Pusaran Corong Masuk ke Kedalaman */}
          <radialGradient id="vortexDeep" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" />
            <stop offset="35%" stopColor="#0f172a" />
            <stop offset="70%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#bae6fd" />
          </radialGradient>

          {/* Gradien Beton Dinding Menara */}
          <linearGradient id="concreteWall" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="50%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>

        {/* ================================================================ */}
        {/* PERMUKAAN DANAU JATILUHUR TENANG DI SEKELILING                   */}
        {/* ================================================================ */}
        <ellipse cx="420" cy="320" rx="400" ry="240" fill="url(#lakeWater)" stroke="#38bdf8" strokeWidth="4" />

        {/* Riak-Riak Gelombang Konsentris Menuju Corong */}
        <ellipse cx="420" cy="320" rx="340" ry="190" fill="none" stroke="#e0f2fe" strokeWidth="2" strokeDasharray="16 12" opacity="0.6" />
        <ellipse cx="420" cy="320" rx="270" ry="145" fill="none" stroke="#bae6fd" strokeWidth="2.5" strokeDasharray="20 10" opacity="0.75" />

        {/* Jembatan Inspeksi Catwalk dari Tepi ke Puncak Corong */}
        <line x1="20" y1="320" x2="220" y2="320" stroke="#f8fafc" strokeWidth="8" />
        <line x1="20" y1="312" x2="220" y2="312" stroke="#facc15" strokeWidth="2" />
        <line x1="20" y1="328" x2="220" y2="328" stroke="#facc15" strokeWidth="2" />
        {/* Tiang Penyangga Jembatan */}
        <line x1="80" y1="328" x2="80" y2="440" stroke="#475569" strokeWidth="6" />
        <line x1="160" y1="328" x2="160" y2="420" stroke="#475569" strokeWidth="6" />

        {/* ================================================================ */}
        {/* BIBIR CORONG RAKSASA MORNING GLORY (DIAMETER 90 METER)            */}
        {/* ================================================================ */}
        {/* Dinding Beton Melingkar Luar */}
        <ellipse cx="420" cy="320" rx="200" ry="115" fill="url(#concreteWall)" stroke="#1e293b" strokeWidth="6" />
        {/* Sekat-Sekat Pemecah Pusaran (Anti-Vortex Baffle Piers) */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = 420 + Math.cos(rad) * 165;
          const y1 = 320 + Math.sin(rad) * 95;
          const x2 = 420 + Math.cos(rad) * 195;
          const y2 = 320 + Math.sin(rad) * 112;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0f172a" strokeWidth="4" />;
        })}

        {/* Bibir Limpasan Air Halus Emas/Perak */}
        <ellipse cx="420" cy="320" rx="165" ry="95" fill="url(#vortexDeep)" stroke="#facc15" strokeWidth="3" />

        {/* ================================================================ */}
        {/* AIR MELUNCUR TERJUN KE DALAM PUSARAN VORTEX                       */}
        {/* ================================================================ */}
        {showVortex && (
          <g transform={`translate(420, 320) scale(${waterPulse})`}>
            {/* Spiral Garis Luncuran Air Berputar */}
            <g transform={`rotate(${swirlRotation})`}>
              <path
                d="M -130 0 C -100 60 -50 40 0 0 C 50 -40 100 -60 130 0"
                stroke="#ffffff"
                strokeWidth="4"
                fill="none"
                opacity="0.8"
              />
              <path
                d="M 0 -75 C 45 -50 35 -20 0 0 C -35 20 -45 50 0 75"
                stroke="#67e8f9"
                strokeWidth="4"
                fill="none"
                opacity="0.85"
              />
              <path
                d="M -90 -45 C -45 -50 -20 -20 0 0 C 20 20 45 50 90 45"
                stroke="#38bdf8"
                strokeWidth="3.5"
                fill="none"
                opacity="0.9"
              />
              <path
                d="M 90 -45 C 45 -50 20 -20 0 0 C -20 20 -45 50 -90 45"
                stroke="#ffffff"
                strokeWidth="3.5"
                fill="none"
                opacity="0.9"
              />
            </g>

            {/* Busa Putih di Bibir Tumpahan Air */}
            <ellipse cx="0" cy="0" rx="120" ry="65" fill="none" stroke="#ffffff" strokeWidth="6" strokeDasharray="14 10" opacity="0.95" />

            {/* Lubang Hitam Sedotan Tak Berdasar di Pusat Corong */}
            <ellipse cx="0" cy="0" rx="50" ry="28" fill="#020617" stroke="#0f172a" strokeWidth="4" />
            <ellipse cx="0" cy="0" rx="25" ry="14" fill="#000000" />
          </g>
        )}

        {/* Plakat Keterangan Teknis Morning Glory Spillway */}
        <g transform="translate(420, 565)">
          <rect x="-240" y="-30" width="480" height="60" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="-3" fill="#38bdf8" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="Impact" letterSpacing="1">
            MORNING GLORY SPILLWAY JATILUHUR
          </text>
          <text x="0" y="18" fill="#ffffff" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
            Diameter Corong 90 Meter • Sedot 3.000 m³/Detik Tanpa Pompa!
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 2. KOMPONEN VEKTOR: BENDUNGAN CITARUM & GAGASAN BUNG KARNO (SHOT 2)
// ============================================================================
interface BungKarnoDamMap2DProps {
  scale?: number;
}

const BungKarnoDamMap2D: React.FC<BungKarnoDamMap2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const riverFlow = (frame * 2.5) % 40;

  return (
    <div
      style={{
        position: "relative",
        width: 840 * scale,
        height: 600 * scale,
        filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.35))",
      }}
    >
      <svg viewBox="0 0 840 600" width="100%" height="100%">
        <defs>
          <linearGradient id="damBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="50%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>

          <pattern id="damStones" width="30" height="20" patternUnits="userSpaceOnUse">
            <rect width="30" height="20" fill="#475569" />
            <path d="M 0 10 L 30 10 M 15 0 L 15 20" stroke="#1e293b" strokeWidth="2" opacity="0.4" />
          </pattern>
        </defs>

        {/* Latar Belakang Perbukitan Purwakarta */}
        <rect x="20" y="20" width="800" height="420" rx="16" fill="#0f172a" stroke="#334155" strokeWidth="3" />

        {/* Danau Waduk Hulu (3 Miliar Meter Kubik Air) */}
        <path d="M 20 40 Q 250 140 460 60 Q 650 150 820 40 L 820 250 L 20 250 Z" fill="#0284c7" opacity="0.85" />
        <text x="420" y="140" fill="#fef08a" fontSize="24" fontWeight="900" textAnchor="middle" fontFamily="Impact" letterSpacing="1.5">
          WADUK TAMPUNG: 3 MILIAR M³ AIR
        </text>
        <text x="420" y="165" fill="#e0f2fe" fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
          Membendung Aliran Liar Sungai Citarum Jawa Barat
        </text>

        {/* Tubuh Bendungan Urukan Batu Raksasa Setinggi 105 Meter */}
        <polygon points="120,250 720,250 800,420 40,420" fill="url(#damStones)" stroke="#0f172a" strokeWidth="4" />
        <polygon points="120,250 720,250 740,270 100,270" fill="#94a3b8" />
        <text x="420" y="325" fill="#ffffff" fontSize="22" fontWeight="900" textAnchor="middle" fontFamily="Impact">
          BENDUNGAN URUKAN BATU SETINGGI 105 METER
        </text>
        <text x="420" y="350" fill="#fde047" fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
          Panjang Puncak 1.200 Meter • Bendungan Serbaguna Pertama di Indonesia
        </text>

        {/* Sungai Citarum di Hilir Mengalir Tenang */}
        <path
          d={`M 400 420 Q 380 480 430 540 Q 470 580 440 600`}
          stroke="#38bdf8"
          strokeWidth="32"
          fill="none"
          strokeDasharray="40 10"
          strokeDashoffset={-riverFlow}
        />

        {/* Lencana Sejarah: Gagasan Bung Karno & Coyne et Bellier Prancis */}
        <g transform="translate(180, 480)">
          <rect x="0" y="0" width="480" height="75" rx="12" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="3" />
          <text x="240" y="30" fill="#facc15" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            GAGASAN BUNG KARNO (1957) & COYNE ET BELLIER PRANCIS
          </text>
          <text x="240" y="55" fill="#ffffff" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
            Diresmikan 1967 sebagai Tonggak Kebangkitan Infrastruktur Nasional
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. KOMPONEN VEKTOR: DIAGRAM PENAMPANG MENARA 110 METER (SHOT 3)
// ============================================================================
interface MorningGloryCrossSection2DProps {
  scale?: number;
}

const MorningGloryCrossSection2D: React.FC<MorningGloryCrossSection2DProps> = ({
  scale = 1.0,
}) => {
  const frame = useCurrentFrame();
  const waterFalling = (frame * 6) % 60;

  return (
    <div
      style={{
        position: "relative",
        width: 840 * scale,
        height: 620 * scale,
        filter: "drop-shadow(0 20px 35px rgba(2,132,199,0.35))",
      }}
    >
      <svg viewBox="0 0 840 620" width="100%" height="100%">
        {/* Frame Diagram Arsitektur Blueprint */}
        <rect x="20" y="20" width="800" height="580" rx="18" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />

        {/* Permukaan Air Waduk di Kiri & Kanan */}
        <rect x="40" y="100" width="220" height="340" fill="#0369a1" opacity="0.65" />
        <rect x="580" y="100" width="220" height="340" fill="#0369a1" opacity="0.65" />
        {/* Garis Elevasi Permukaan Waduk */}
        <line x1="40" y1="100" x2="260" y2="100" stroke="#facc15" strokeWidth="3" strokeDasharray="8 6" />
        <line x1="580" y1="100" x2="800" y2="100" stroke="#facc15" strokeWidth="3" strokeDasharray="8 6" />
        <text x="140" y="90" fill="#facc15" fontSize="12" fontWeight="800" fontFamily="Poppins">
          ELEVASI MUKA AIR (+107 M)
        </text>

        {/* ================================================================ */}
        {/* PENAMPANG MENARA BETON MORNING GLORY (110 METER)                  */}
        {/* ================================================================ */}
        {/* Dinding Beton Kiri */}
        <path
          d="M 230 100 Q 280 150 330 220 L 330 500 L 290 500 L 290 220 Q 240 150 200 100 Z"
          fill="#64748b"
          stroke="#cbd5e1"
          strokeWidth="3"
        />
        {/* Dinding Beton Kanan */}
        <path
          d="M 610 100 Q 560 150 510 220 L 510 500 L 550 500 L 550 220 Q 600 150 640 100 Z"
          fill="#64748b"
          stroke="#cbd5e1"
          strokeWidth="3"
        />

        {/* ================================================================ */}
        {/* ALIRAN AIR MENERJUN DERAS SECARA GRAVITASI (3.000 M³/S)          */}
        {/* ================================================================ */}
        {/* Air Tumpah dari Bibir Kiri & Kanan */}
        <path d="M 230 100 Q 280 140 330 200 L 510 200 Q 560 140 610 100 Z" fill="#38bdf8" opacity="0.8" />
        {/* Terjun Vertikal ke Poros Silinder Menara */}
        <rect x="330" y="200" width="180" height="300" fill="#0284c7" />

        {/* Garis-Garis Arus Air Terjun Deras */}
        {[360, 390, 420, 450, 480].map((xPos, idx) => (
          <line
            key={idx}
            x1={xPos}
            y1={200}
            x2={xPos}
            y2={500}
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeDasharray="25 15"
            strokeDashoffset={-waterFalling * (1 + idx * 0.2)}
          />
        ))}

        {/* Belokan Siku 90 Derajat di Dasar Menara */}
        <path d="M 330 500 Q 330 550 400 550 L 760 550 L 760 480 L 510 480 L 510 500 Z" fill="#0369a1" stroke="#38bdf8" strokeWidth="2" />

        {/* Anotasi Dimensi: Tinggi 110 Meter */}
        <line x1="270" y1="100" x2="270" y2="500" stroke="#facc15" strokeWidth="3" />
        <polygon points="270,100 264,115 276,115" fill="#facc15" />
        <polygon points="270,500 264,485 276,485" fill="#facc15" />
        <rect x="175" y="270" width="130" height="40" rx="8" fill="#0f172a" stroke="#facc15" strokeWidth="2" />
        <text x="240" y="295" fill="#facc15" fontSize="14" fontWeight="900" textAnchor="middle" fontFamily="Impact">
          TINGGI 110 METER
        </text>

        {/* Anotasi Lebar Corong 90 Meter */}
        <line x1="230" y1="60" x2="610" y2="60" stroke="#38bdf8" strokeWidth="3" />
        <polygon points="230,60 245,54 245,66" fill="#38bdf8" />
        <polygon points="610,60 595,54 595,66" fill="#38bdf8" />
        <rect x="340" y="40" width="160" height="36" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
        <text x="420" y="64" fill="#38bdf8" fontSize="14" fontWeight="900" textAnchor="middle" fontFamily="Impact">
          DIAMETER CORONG 90 M
        </text>

        {/* Label Prinsip Gravitasi Murni */}
        <g transform="translate(420, 565)">
          <rect x="-220" y="-22" width="440" height="44" rx="10" fill="#047857" stroke="#34d399" strokeWidth="2" />
          <text x="0" y="6" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            100% GRAVITASI MURNI • TANPA POMPA LISTRIK!
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 4. KOMPONEN VEKTOR: 6 TURBIN PLTA (187 MW) & IRIGASI 240.000 HA (SHOT 4)
// ============================================================================
interface HydroTurbineIrrigation2DProps {
  scale?: number;
}

const HydroTurbineIrrigation2D: React.FC<HydroTurbineIrrigation2DProps> = ({
  scale = 1.0,
}) => {
  const frame = useCurrentFrame();
  const turbineSpin = (frame * 12) % 360;
  const sparkFlash = frame % 15 < 8 ? 1 : 0.4;

  return (
    <div
      style={{
        position: "relative",
        width: 840 * scale,
        height: 600 * scale,
        filter: "drop-shadow(0 20px 35px rgba(245,158,11,0.35))",
      }}
    >
      <svg viewBox="0 0 840 600" width="100%" height="100%">
        {/* Latar Belakang Pembangkit Listrik Bawah Air */}
        <rect x="20" y="20" width="800" height="560" rx="18" fill="#0f172a" stroke="#eab308" strokeWidth="3" />

        {/* ================================================================ */}
        {/* SISI KIRI: RUANG TURBIN PLTA BAWAH TANAH (6 UNIT TURBIN)          */}
        {/* ================================================================ */}
        <g transform="translate(60, 50)">
          <rect x="0" y="0" width="340" height="380" rx="12" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <text x="170" y="32" fill="#38bdf8" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            RUANG BAWAH TANAH: 6 TURBIN PLTA
          </text>

          {/* Roda Turbin Raksasa Berputar Kencang */}
          <g transform={`translate(170, 160)`}>
            {/* Rumah Keong Turbin (Spiral Case) */}
            <circle cx="0" cy="0" r="85" fill="#334155" stroke="#64748b" strokeWidth="6" />
            <circle cx="0" cy="0" r="50" fill="#0284c7" />

            {/* Baling-Baling Turbin Berputar */}
            <g transform={`rotate(${turbineSpin})`}>
              {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                <rect
                  key={i}
                  x="-8"
                  y="-75"
                  width="16"
                  height="45"
                  rx="4"
                  fill="#facc15"
                  stroke="#ca8a04"
                  strokeWidth="2"
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle cx="0" cy="0" r="20" fill="#f8fafc" stroke="#0f172a" strokeWidth="3" />
            </g>

            {/* Kilatan Petir Listrik Megawatt */}
            <g opacity={sparkFlash}>
              <polygon points="-60,-60 -30,-40 -40,-20 0,-10 -20,20 10,40 -10,60" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
              <polygon points="60,60 30,40 40,20 0,10 20,-20 -10,-40 10,-60" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
            </g>
          </g>

          {/* Badge Kapasitas Listrik PLTA */}
          <rect x="25" y="275" width="290" height="85" rx="10" fill="#78350f" stroke="#facc15" strokeWidth="3" />
          <text x="170" y="308" fill="#facc15" fontSize="22" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            187 MEGAWATT
          </text>
          <text x="170" y="332" fill="#ffffff" fontSize="12" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
            Memasok Jaringan Listrik Jawa-Bali
          </text>
          <text x="170" y="348" fill="#fde68a" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="Poppins">
            Energi Hijau Terbarukan Sejak 1967
          </text>
        </g>

        {/* ================================================================ */}
        {/* SISI KANAN: SALURAN IRIGASI 240.000 HEKTAR & AIR BERSIH JAKARTA   */}
        {/* ================================================================ */}
        <g transform="translate(440, 50)">
          <rect x="0" y="0" width="340" height="380" rx="12" fill="#1e293b" stroke="#22c55e" strokeWidth="2" />
          <text x="170" y="32" fill="#4ade80" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            SALURAN TARUM BARAT & TIMUR
          </text>

          {/* Petak-Petak Sawah Hijau Subur Pantura */}
          <g transform="translate(25, 55)">
            <rect x="0" y="0" width="290" height="150" rx="8" fill="#14532d" stroke="#16a34a" strokeWidth="2" />
            <polygon points="0,50 140,20 290,60 290,150 0,150" fill="#15803d" />
            <polygon points="0,90 150,70 290,110 290,150 0,150" fill="#22c55e" />
            <text x="145" y="130" fill="#ffffff" fontSize="15" fontWeight="900" textAnchor="middle" fontFamily="Impact">
              240.000 HEKTAR SAWAH
            </text>
            <text x="145" y="145" fill="#fef08a" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
              Lumbung Padi Nasional Karawang & Subang
            </text>
          </g>

          {/* Ikon Pasokan Air Baku DKI Jakarta */}
          <g transform="translate(25, 225)">
            <rect x="0" y="0" width="290" height="135" rx="10" fill="#082f49" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="50" cy="50" r="26" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
            <path d="M 50 30 C 40 45 35 55 35 62 A 15 15 0 0 0 65 62 C 65 55 60 45 50 30 Z" fill="#ffffff" />
            <text x="175" y="45" fill="#38bdf8" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="Impact">
              80% AIR BERSIH
            </text>
            <text x="175" y="70" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
              Untuk Warga DKI Jakarta
            </text>
            <text x="175" y="100" fill="#e0f2fe" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="Poppins">
              Mengalir Lewat Saluran Tarum Barat
            </text>
          </g>
        </g>

        {/* Papan Ringkasan Manfaat Waduk Jatiluhur */}
        <g transform="translate(420, 500)">
          <rect x="-350" y="0" width="700" height="60" rx="12" fill="#0284c7" stroke="#bae6fd" strokeWidth="2" />
          <text x="0" y="26" fill="#ffffff" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            SATU WADUK, BERJUTA MANFAAT KEDAULATAN BANGSA
          </text>
          <text x="0" y="48" fill="#fef08a" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
            Energi Bersih • Ketahanan Pangan • Air Bersih Jutaan Jiwa
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 5. KOMPONEN VEKTOR: PERISAI PENGENDALI BANJIR & KETAHANAN 57 TAHUN (SHOT 5)
// ============================================================================
interface FloodControlShield2DProps {
  scale?: number;
}

const FloodControlShield2D: React.FC<FloodControlShield2DProps> = ({
  scale = 1.0,
}) => {
  const frame = useCurrentFrame();
  const shieldGlow = 1 + Math.sin(frame * 0.2) * 0.08;

  return (
    <div
      style={{
        position: "relative",
        width: 840 * scale,
        height: 600 * scale,
        filter: "drop-shadow(0 20px 35px rgba(22,163,74,0.35))",
      }}
    >
      <svg viewBox="0 0 840 600" width="100%" height="100%">
        {/* Latar Belakang Senja Emas Kejayaan Teknik */}
        <rect x="20" y="20" width="800" height="560" rx="18" fill="#0f172a" stroke="#22c55e" strokeWidth="3" />

        {/* Perisai Emas Pengendali Banjir di Tengah */}
        <g transform={`translate(420, 210) scale(${shieldGlow})`}>
          {/* Efek Pendaran Cahaya */}
          <circle cx="0" cy="0" r="130" fill="#22c55e" opacity="0.25" />
          {/* Lambang Perisai Kokoh */}
          <path
            d="M 0 -90 L 85 -45 L 85 45 C 85 100 0 135 0 135 C 0 135 -85 100 -85 45 L -85 -45 Z"
            fill="#15803d"
            stroke="#4ade80"
            strokeWidth="6"
          />
          {/* Ikon Menara Morning Glory Putih Bersinar di Tengah Perisai */}
          <ellipse cx="0" cy="-35" rx="45" ry="20" fill="#ffffff" />
          <path d="M -45 -35 Q -25 25 -15 65 L 15 65 Q 25 25 45 -35 Z" fill="#ffffff" />
          <rect x="-15" y="65" width="30" height="20" rx="3" fill="#ffffff" />
        </g>

        {/* Banner Peringatan: Meredam Banjir Bandang Citarum */}
        <g transform="translate(420, 390)">
          <rect x="-340" y="-35" width="680" height="70" rx="14" fill="#14532d" stroke="#86efac" strokeWidth="3" />
          <text x="0" y="-5" fill="#fef08a" fontSize="22" fontWeight="900" textAnchor="middle" fontFamily="Impact" letterSpacing="1">
            BENTENG PENYELAMAT BANJIR BANDANG
          </text>
          <text x="0" y="20" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
            Menahan Luapan Jutaan Ton Air Hujan Sungai Citarum Setiap Tahun
          </text>
        </g>

        {/* Plakat Kebanggaan 57+ Tahun Berdiri */}
        <g transform="translate(420, 490)">
          <rect x="-260" y="-25" width="520" height="55" rx="12" fill="#78350f" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="2" fill="#facc15" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            57+ TAHUN BERDIRI KOKOH DAN PERKASA (1967 - SEKARANG)
          </text>
          <text x="0" y="22" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
            Bukti Nyata Kualitas Rekayasa Teknik Sipil Kelas Dunia di Indonesia
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// MAIN COMPOSITION: JATILUHUR EXPLAINER (GAYA TIMEFORGE / THE ARCHITALES)
// ============================================================================
export const JatiluhurExplainer: React.FC = () => {
  return (
    <AbsoluteFill
      style={{ backgroundColor: "#020617", overflow: "hidden" }}
      durationInFrames={2139}
    >
      {/* 1. Voiceover Narasi Audio (Edge-TTS ArdiNeural +2% Tempo Energik & Epik) */}
      <Audio src={staticFile("audio/jatiluhur_narasi.mp3")} volume={1.0} />

      {/* 2. Urutan 6 Adegan Berbasis CameraShots (Total 2200 Frames = 73.3s @ 30 FPS) */}
      <Series>
        {/* ================================================================= */}
        {/* SHOT 1: HOOK PUSARAN AIR MORNING GLORY (0 - 300f / 10.0s)         */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={300}>
          <CameraShots durationInFrames={300} offset={0} mode="dramatic">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="spotlight" />
                  <SpeedLines intensity={0.55} />

                  {/* Header Hook Kapsul */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#082f49",
                      border: "3px solid #38bdf8",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(2,132,199,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#38bdf8", fontFamily: "Impact" }}>
                      LUBANG SEDOTAN AIR 30 LANTAI!
                    </div>
                    <div style={{ fontSize: "16px", color: "#f0f9ff", fontWeight: 700, marginTop: "4px" }}>
                      Menelan Jutaan Ton Air di Tengah Tenangnya Danau Jatiluhur
                    </div>
                  </div>

                  {/* Visual Corong Morning Glory & Pusaran */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <MorningGloryVortex2D scale={0.94} showVortex={true} />
                  </div>

                  {/* Stickman Terbelalak Kaget */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "3%",
                      right: "8%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="shocked"
                      face="shocked"
                      accessory="hard_hat"
                      scale={0.50}
                      flipX={true}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 2: BENDUNGAN SERBAGUNA BUNG KARNO (300 - 760f / 15.3s)       */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={460}>
          <CameraShots durationInFrames={460} offset={1} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="sunburst" />
                  <SpeedLines intensity={0.4} />

                  {/* Header Gagasan Bung Karno */}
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
                      BENDUNGAN SERBAGUNA PERTAMA DI INDONESIA
                    </div>
                    <div style={{ fontSize: "16px", color: "#e0f2fe", fontWeight: 700, marginTop: "4px" }}>
                      Digagas Presiden Soekarno 1957 Menaklukkan Keganasan Sungai Citarum
                    </div>
                  </div>

                  {/* Visual Peta & Bendungan Urukan Batu 105 Meter */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <BungKarnoDamMap2D scale={0.94} />
                  </div>

                  {/* Stickman Insinyur Menjelaskan */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "3%",
                      left: "8%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="point_forward"
                      face="confident"
                      accessory="hard_hat"
                      scale={0.50}
                      flipX={false}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 3: DIAGRAM PENAMPANG CORONG 110 METER (760 - 1200f / 14.7s)   */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={440}>
          <CameraShots durationInFrames={440} offset={2} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="spotlight" />
                  <SpeedLines intensity={0.45} />

                  {/* Header Struktur Corong 110 Meter */}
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
                    <div style={{ fontSize: "30px", fontWeight: 900, color: "#6ee7b7", fontFamily: "Impact" }}>
                      MENARA CORONG 110 METER: SEDOT 3.000 M³/DETIK!
                    </div>
                    <div style={{ fontSize: "16px", color: "#ecfdf5", fontWeight: 700, marginTop: "4px" }}>
                      Bekerja Murni Mengandalkan Gravitasi Bumi Tanpa Pompa Listrik
                    </div>
                  </div>

                  {/* Visual Diagram Penampang Vertikal */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <MorningGloryCrossSection2D scale={0.94} />
                  </div>

                  {/* Stickman Insinyur Kagum Menunjuk Atas */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "3%",
                      left: "8%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="point_forward"
                      face="confident"
                      accessory="hard_hat"
                      scale={0.50}
                      flipX={false}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 4: 6 TURBIN PLTA (187 MW) & IRIGASI SAWAH (1200 - 1580f)      */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={380}>
          <CameraShots durationInFrames={380} offset={3} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.4} />

                  {/* Header Listrik & Sawah */}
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
                    <div style={{ fontSize: "30px", fontWeight: 900, color: "#facc15", fontFamily: "Impact" }}>
                      6 TURBIN PLTA (187 MW) & IRIGASI 240.000 HA
                    </div>
                    <div style={{ fontSize: "16px", color: "#fef3c7", fontWeight: 700, marginTop: "4px" }}>
                      Memutar Turbin Listrik & Menyuplai 80% Air Baku Warga DKI Jakarta
                    </div>
                  </div>

                  {/* Visual Turbin & Irigasi Sawah */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <HydroTurbineIrrigation2D scale={0.94} />
                  </div>

                  {/* Stickman Bangga Berkacak Pinggang */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "3%",
                      left: "8%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="proud"
                      face="confident"
                      accessory="hard_hat"
                      scale={0.50}
                      flipX={false}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 5: BENTENG PENYELAMAT BANJIR 57 TAHUN (1580 - 1910f)         */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={330}>
          <CameraShots durationInFrames={330} offset={4} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="sunburst" />
                  <SpeedLines intensity={0.45} />

                  {/* Header Penyelamat Banjir */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#14532d",
                      border: "3px solid #4ade80",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(20,83,45,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#86efac", fontFamily: "Impact" }}>
                      57+ TAHUN PENYELAMAT BANJIR IBUKOTA
                    </div>
                    <div style={{ fontSize: "16px", color: "#ecfdf5", fontWeight: 700, marginTop: "4px" }}>
                      Meredam Jutaan Ton Luapan Banjir Citarum Sejak Tahun 1967
                    </div>
                  </div>

                  {/* Visual Perisai Pengendali Banjir */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <FloodControlShield2D scale={0.94} />
                  </div>

                  {/* Stickman Bangga Berkacak Pinggang */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "3%",
                      right: "8%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="proud"
                      face="confident"
                      accessory="headband"
                      scale={0.50}
                      flipX={true}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 6: OUTRO CTA THE ARCHITALES (1910 - 2200f / 9.7s)            */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={290}>
          <CameraShots durationInFrames={290} offset={5} mode="off">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.35} />

                  {/* Siluet Menara Morning Glory di Dasar Layar */}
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
                    <MorningGloryVortex2D scale={0.72} showVortex={false} />
                  </div>

                  {/* Outro CTA Template Sesuai Desain Standar The Architales */}
                  <OutroCTA
                    categoryLabel="KEAJAIBAN TEKNIK 🇮🇩"
                    headingWhite="MAHAKARYA TEKNIK SIPIL"
                    headingGold="MANA LAGI?"
                    commentUser="@kamu"
                    commentText="BENDUNGAN KARANGKATES MIN!"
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
        title="LUBANG SEDOTAN AIR 30 LANTAI!"
        titleUntil={45}
        dockAt={60}
        hideAt={1910}
      />

      {/* 4. Global Kinetic Subtitle di Dada / Tengah Layar */}
      <KineticSubtitle words={SUBTITLE_WORDS} />

      {/* 5. Persistent Watermark Kapsul Pojok Kanan Atas (The Architales) */}
      <Watermark preset="architales" />
    </AbsoluteFill>
  );
};

