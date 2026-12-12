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
import kineticSubtitlesData from "../content/engineering-rescues/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
// 68.95s audio + outro cushion = 2180 frames (~72.6s @ 30 FPS)
export const DURATION_IN_FRAMES = 2180;

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// 1. KOMPONEN VEKTOR: GEDUNG PENCAKAR LANGIT & TITIK TEGANGAN (STRESS POINTS)
// ============================================================================
interface SkyscraperStress2DProps {
  scale?: number;
  showStressPoints?: boolean;
  windAngle?: number;
  highlightBolts?: boolean;
  sway?: boolean;
}

const SkyscraperStress2D: React.FC<SkyscraperStress2DProps> = ({
  scale = 1.0,
  showStressPoints = true,
  windAngle = 45,
  highlightBolts = false,
  sway = true,
}) => {
  const frame = useCurrentFrame();

  // Goyangan gedung tertiup angin badai (harmonic sway)
  const swayAngle = sway ? Math.sin(frame * 0.12) * 1.8 : 0;
  const stressPulse = 1 + Math.sin(frame * 0.25) * 0.2;
  const windWave = (frame * 12) % 180;

  return (
    <div
      style={{
        position: "relative",
        width: 820 * scale,
        height: 1100 * scale,
        filter: "drop-shadow(0 25px 40px rgba(0,0,0,0.5))",
      }}
    >
      <svg
        viewBox="0 0 820 1100"
        width="100%"
        height="100%"
        style={{ overflow: "visible" }}
      >
        <defs>
          <radialGradient id="stressGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#dc2626" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#b91c1c" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="windGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="glassFacade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="50%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        {/* 1. GELOMBANG ANGIN DIAGONAL BADAI (QUARTERING WIND 45°) */}
        {windAngle > 0 && (
          <g opacity={0.85}>
            {[-120, 0, 120, 240, 360].map((wy, i) => (
              <path
                key={i}
                d={`M -60 ${wy + windWave} Q 200 ${wy + windWave + 80} 450 ${wy + windWave + 180}`}
                stroke="url(#windGrad)"
                strokeWidth={7}
                fill="none"
                strokeLinecap="round"
                strokeDasharray="140, 40"
              />
            ))}
            {/* Vektor Panah Angin Diagonal 45° */}
            <g transform="translate(60, 180) rotate(35)">
              <rect x="0" y="0" width="220" height="34" rx="6" fill="#0284c7" stroke="#ffffff" strokeWidth="2.5" />
              <text x="110" y="23" fill="#ffffff" fontSize="15" fontWeight="900" textAnchor="middle" fontFamily="Impact">
                💨 ANGIN DIAGONAL 45°
              </text>
              <line x1="220" y1="17" x2="260" y2="17" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
              <polygon points="260,17 245,7 245,27" fill="#38bdf8" />
            </g>
          </g>
        )}

        {/* 2. BADAN UTAMA GEDUNG PENCAKAR LANGIT (BERAYUN) */}
        <g
          transform={`rotate(${swayAngle} 410 950)`}
          style={{ transformOrigin: "410px 950px" }}
        >
          {/* Rangka Menara Pencakar Langit (59 Lantai) */}
          <polygon
            points="240,80 580,80 580,780 240,780"
            fill="url(#glassFacade)"
            stroke="#0f172a"
            strokeWidth="8"
          />

          {/* Atap Miring Ikonik Khas Pencakar Langit (Chevron Roof) */}
          <polygon
            points="240,80 580,80 240,-40"
            fill="#475569"
            stroke="#0f172a"
            strokeWidth="8"
          />
          <polygon
            points="255,70 565,70 255,-25"
            fill="#64748b"
            opacity={0.6}
          />

          {/* Pola Kisi Kaca & Struktur Truss Diagonal (Mega Bracing) */}
          {[160, 240, 320, 400, 480, 560, 640, 720].map((ly, i) => (
            <line
              key={i}
              x1="240"
              y1={ly}
              x2="580"
              y2={ly}
              stroke="#64748b"
              strokeWidth="3"
              opacity={0.7}
            />
          ))}

          {/* Rangka Silang Diagonal Penahan Beban (Chevron Mega-Trusses) */}
          <line x1="240" y1="80" x2="580" y2="240" stroke="#facc15" strokeWidth="5" opacity={0.6} />
          <line x1="580" y1="80" x2="240" y2="240" stroke="#facc15" strokeWidth="5" opacity={0.6} />
          <line x1="240" y1="240" x2="580" y2="400" stroke="#facc15" strokeWidth="5" opacity={0.6} />
          <line x1="580" y1="240" x2="240" y2="400" stroke="#facc15" strokeWidth="5" opacity={0.6} />
          <line x1="240" y1="400" x2="580" y2="560" stroke="#facc15" strokeWidth="5" opacity={0.6} />
          <line x1="580" y1="400" x2="240" y2="560" stroke="#facc15" strokeWidth="5" opacity={0.6} />
          <line x1="240" y1="560" x2="580" y2="720" stroke="#facc15" strokeWidth="5" opacity={0.6} />
          <line x1="580" y1="560" x2="240" y2="720" stroke="#facc15" strokeWidth="5" opacity={0.6} />

          {/* 4 PILAR UTAMA (STILTS) DI PUSAT SISI GEDUNG */}
          {/* Pilar Kiri */}
          <rect x="250" y="780" width="45" height="170" fill="#cbd5e1" stroke="#0f172a" strokeWidth="6" rx="4" />
          {/* Pilar Tengah Utama */}
          <rect x="388" y="780" width="44" height="170" fill="#cbd5e1" stroke="#0f172a" strokeWidth="6" rx="4" />
          {/* Pilar Kanan */}
          <rect x="525" y="780" width="45" height="170" fill="#cbd5e1" stroke="#0f172a" strokeWidth="6" rx="4" />

          {/* Ruang Bebas di Bawah Gedung (Gereja / Atrium) */}
          <path d="M 295 860 L 388 860 L 388 950 L 295 950 Z" fill="#94a3b8" opacity={0.3} />
          <path d="M 432 860 L 525 860 L 525 950 L 432 950 Z" fill="#94a3b8" opacity={0.3} />

          {/* Lantai Dasar & Fondasi Pijakan Beton */}
          <rect x="180" y="950" width="460" height="50" fill="#475569" stroke="#0f172a" strokeWidth="6" rx="6" />

          {/* 3. TITIK TEGANGAN MERAH MEMBARA (STRESS POINTS 160%) */}
          {showStressPoints && (
            <g>
              {/* Stress Point 1: Pilar Kiri Bawah */}
              <circle cx="272" cy="780" r={42 * stressPulse} fill="url(#stressGlow)" />
              <circle cx="272" cy="780" r="14" fill="#ef4444" stroke="#ffffff" strokeWidth="3" />

              {/* Stress Point 2: Sambungan Pilar Tengah */}
              <circle cx="410" cy="780" r={48 * stressPulse} fill="url(#stressGlow)" />
              <circle cx="410" cy="780" r="16" fill="#ef4444" stroke="#ffffff" strokeWidth="3.5" />

              {/* Stress Point 3: Pilar Kanan */}
              <circle cx="547" cy="780" r={42 * stressPulse} fill="url(#stressGlow)" />
              <circle cx="547" cy="780" r="14" fill="#ef4444" stroke="#ffffff" strokeWidth="3" />

              {/* Panah Indikator Beban Ekstrem Tegangan */}
              <g transform="translate(410, 715)">
                {/* Vektor Panah Beban Berkedip */}
                <line x1="0" y1="-50" x2="0" y2="-10" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" />
                <polygon points="0,0 -14,-20 14,-20" fill="#ef4444" />
                <rect x="-120" y="-100" width="240" height="38" rx="6" fill="#dc2626" stroke="#ffffff" strokeWidth="3" />
                <text x="0" y="-75" fill="#ffffff" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Impact">
                  ⚠️ TEGANGAN KRITIS +160%!
                </text>
              </g>
            </g>
          )}

          {/* 4. DETAIL SAMBUNGAN BAUT BIASA (LEMAH VS LAS) */}
          {highlightBolts && (
            <g transform="translate(490, 740)">
              <rect x="0" y="0" width="280" height="70" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="3" />
              <text x="140" y="28" fill="#f87171" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
                SAMBUNGAN VITAL:
              </text>
              <text x="140" y="52" fill="#facc15" fontSize="17" fontWeight="900" textAnchor="middle" fontFamily="Impact">
                ❌ BAUT BIASA (BUKAN LAS)!
              </text>
              {/* Gambar Baut Retak Terancam Patah */}
              <circle cx="30" cy="35" r="12" fill="#64748b" stroke="#ef4444" strokeWidth="2.5" />
              <line x1="22" y1="27" x2="38" y2="43" stroke="#ef4444" strokeWidth="3" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 2. KOMPONEN VEKTOR: FONDASI AMBLAS & KERETAKAN TANAH (SOIL CRACKS)
// ============================================================================
interface SoilSettlementCracks2DProps {
  scale?: number;
  crackProgress?: number; // 0 sampai 1
}

const SoilSettlementCracks2D: React.FC<SoilSettlementCracks2DProps> = ({
  scale = 1.0,
  crackProgress = 1.0,
}) => {
  const frame = useCurrentFrame();
  const seismicShake = Math.sin(frame * 0.4) * (crackProgress > 0.3 ? 3 : 0);

  // Retakan tanah bercabang dinamis
  const crackLength = crackProgress * 500;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 680 * scale,
        transform: `translate(${seismicShake}px, 0px)`,
        filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.5))",
      }}
    >
      <svg viewBox="0 0 860 680" width="100%" height="100%">
        <defs>
          <linearGradient id="soilMud" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="50%" stopColor="#581c87" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
          <linearGradient id="bedrockGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        {/* 1. LAPISAN TANAH PENAMPANG GEOLOGIS (CROSS SECTION) */}
        {/* Lapisan Tanah Lumpur Lembek (Soft Clay / Silt) */}
        <rect x="30" y="160" width="800" height="340" fill="url(#soilMud)" stroke="#451a03" strokeWidth="5" rx="8" />

        {/* Lapisan Batuan Dasar Keras (Solid Bedrock) */}
        <rect x="30" y="500" width="800" height="150" fill="url(#bedrockGrad)" stroke="#0f172a" strokeWidth="6" rx="4" />
        <text x="430" y="580" fill="#94a3b8" fontSize="20" fontWeight="900" textAnchor="middle" fontFamily="Impact" letterSpacing="3">
          ⛰️ LAPISAN BATUAN DASAR KOKOH (BEDROCK)
        </text>

        {/* Garis Horizon Permukaan Tanah */}
        <line x1="20" y1="160" x2="840" y2="160" stroke="#16a34a" strokeWidth="8" strokeLinecap="round" />

        {/* 2. BLOK FONDASI BETON GEDUNG YANG AMBLAS MIRING (DIFFERENTIAL SETTLEMENT) */}
        <g transform="translate(180, 70) rotate(5 250 80)">
          {/* Plat Fondasi Beton Raksasa Miring */}
          <rect x="0" y="0" width="500" height="120" rx="6" fill="#cbd5e1" stroke="#0f172a" strokeWidth="6" />
          {/* Tulangan Besi Beton yang Terekspos */}
          <line x1="20" y1="30" x2="480" y2="30" stroke="#94a3b8" strokeWidth="4" strokeDasharray="10,8" />
          <line x1="20" y1="60" x2="480" y2="60" stroke="#94a3b8" strokeWidth="4" strokeDasharray="10,8" />
          <line x1="20" y1="90" x2="480" y2="90" stroke="#94a3b8" strokeWidth="4" strokeDasharray="10,8" />

          {/* Indikator Beban 100.000 Ton Menekan */}
          <g transform="translate(250, 40)">
            <text x="0" y="15" fill="#b91c1c" fontSize="22" fontWeight="900" textAnchor="middle" fontFamily="Impact">
              BEBAN 150.000 TON
            </text>
            <line x1="0" y1="25" x2="0" y2="55" stroke="#dc2626" strokeWidth="7" />
            <polygon points="0,65 -12,45 12,45" fill="#dc2626" />
          </g>

          {/* Sudut Amblas Miring */}
          <path d="M 470 120 L 520 120 L 520 160" stroke="#ef4444" strokeWidth="3" fill="none" strokeDasharray="4,4" />
          <text x="525" y="145" fill="#ef4444" fontSize="13" fontWeight="900" fontFamily="Impact">AMBLAS 35 CM!</text>
        </g>

        {/* 3. RETAKAN TANAH DAN STRUKTUR BERGERIGI BERCABANG (CRACK PROPAGATION) */}
        {crackProgress > 0 && (
          <g>
            {/* Cabang Retakan Utama 1 (Menembus Beton ke Lapisan Tanah) */}
            <path
              d="M 380 180 L 395 240 L 370 290 L 415 360 L 390 420 L 430 495"
              stroke="#000000"
              strokeWidth="9"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="500"
              strokeDashoffset={Math.max(0, 500 - crackLength)}
            />
            <path
              d="M 380 180 L 395 240 L 370 290 L 415 360 L 390 420 L 430 495"
              stroke="#ef4444"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="500"
              strokeDashoffset={Math.max(0, 500 - crackLength)}
            />

            {/* Cabang Retakan Sekunder 2 (Menjalar ke Sisi Kiri) */}
            <path
              d="M 370 290 L 320 330 L 280 390 L 250 440"
              stroke="#000000"
              strokeWidth="7"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="300"
              strokeDashoffset={Math.max(0, 300 - crackLength * 0.8)}
            />
            <path
              d="M 370 290 L 320 330 L 280 390 L 250 440"
              stroke="#f97316"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="300"
              strokeDashoffset={Math.max(0, 300 - crackLength * 0.8)}
            />

            {/* Cabang Retakan Sekunder 3 (Menjalar ke Sisi Kanan) */}
            <path
              d="M 415 360 L 470 400 L 510 460"
              stroke="#000000"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="250"
              strokeDashoffset={Math.max(0, 250 - crackLength * 0.7)}
            />
            <path
              d="M 415 360 L 470 400 L 510 460"
              stroke="#eab308"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="250"
              strokeDashoffset={Math.max(0, 250 - crackLength * 0.7)}
            />

            {/* Pecahan Puing & Batu Lepas */}
            <circle cx="365" cy="300" r="5" fill="#f87171" />
            <circle cx="420" cy="370" r="7" fill="#451a03" />
            <circle cx="385" cy="430" r="6" fill="#f87171" />
          </g>
        )}

        {/* 4. LABEL PERINGATAN KEKUATAN TANAH GAGAL */}
        <g transform="translate(100, 210)">
          <rect x="0" y="0" width="260" height="42" rx="6" fill="#991b1b" stroke="#ffffff" strokeWidth="2.5" />
          <text x="130" y="27" fill="#ffffff" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            ⚠️ KEGAGALAN STRUKTUR TANAH!
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. KOMPONEN VEKTOR: ALAT BERAT RIG BOR & SUNTIK BETON TEKANAN TINGGI
// ============================================================================
interface ConcreteInjectionRig2DProps {
  scale?: number;
}

const ConcreteInjectionRig2D: React.FC<ConcreteInjectionRig2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();

  // Animasi semprotan beton bertekanan tinggi (jet grouting slurry pulse)
  const slurryFlow = (frame * 15) % 80;
  const drillRumble = Math.sin(frame * 0.8) * 2;
  const bulbExpansion = 1 + Math.sin(frame * 0.2) * 0.08;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 740 * scale,
        filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.45))",
      }}
    >
      <svg viewBox="0 0 860 740" width="100%" height="100%">
        <defs>
          <radialGradient id="concreteBulb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#78350f" />
          </radialGradient>
          <linearGradient id="slurryPipe" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="50%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>
        </defs>

        {/* 1. LAPISAN TANAH & BATUAN DASAR BAWAH TANAH */}
        <rect x="40" y="260" width="780" height="280" fill="#78350f" stroke="#451a03" strokeWidth="5" rx="6" />
        <rect x="40" y="540" width="780" height="170" fill="#1e293b" stroke="#0f172a" strokeWidth="5" rx="4" />
        <line x1="30" y1="260" x2="830" y2="260" stroke="#16a34a" strokeWidth="7" strokeLinecap="round" />

        {/* 2. ALAT BERAT RIG PENGEBORAN HIDROLIK (DRILLING RIG) */}
        <g transform={`translate(140, ${80 + drillRumble})`}>
          {/* Rantai Roda Crawler Track Baja */}
          <rect x="0" y="140" width="240" height="48" rx="16" fill="#1e293b" stroke="#0f172a" strokeWidth="5" />
          {[20, 60, 100, 140, 180, 220].map((rx, idx) => (
            <circle key={idx} cx={rx} cy="164" r="14" fill="#64748b" stroke="#0f172a" strokeWidth="3" />
          ))}

          {/* Bodi Utama Alat Berat & Kabin Kontrol Kuning Terang */}
          <rect x="30" y="70" width="170" height="75" rx="8" fill="#eab308" stroke="#0f172a" strokeWidth="5" />
          {/* Jendela Kabin Operator */}
          <rect x="45" y="80" width="65" height="40" rx="4" fill="#38bdf8" stroke="#0f172a" strokeWidth="3" />

          {/* Menara Tiang Bor Baja Vertikal (Mast Tower) */}
          <rect x="180" y="-70" width="24" height="230" fill="#cbd5e1" stroke="#0f172a" strokeWidth="5" />
          <line x1="180" y1="-50" x2="204" y2="140" stroke="#0f172a" strokeWidth="3" />
          <line x1="204" y1="-50" x2="180" y2="140" stroke="#0f172a" strokeWidth="3" />

          {/* Motor Penggerak Pengebor Hidrolik di Menara */}
          <rect x="170" y="10" width="44" height="45" rx="4" fill="#dc2626" stroke="#0f172a" strokeWidth="4" />

          {/* Label Truk Rig Injeksi */}
          <rect x="50" y="125" width="110" height="16" fill="#0f172a" rx="3" />
          <text x="105" y="138" fill="#facc15" fontSize="10" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            JET GROUTING RIG
          </text>
        </g>

        {/* 3. PIPA INJEKSI BAJA MENEMBUS KEDALAMAN TANAH KE BATUAN DASAR */}
        <g transform="translate(332, 220)">
          {/* Batang Pipa Bor Baja Menembus Tanah (Diameter 18px, Kedalaman 380px) */}
          <rect x="0" y="0" width="20" height="360" fill="url(#slurryPipe)" stroke="#0f172a" strokeWidth="4" />

          {/* Aliran Pasta Semen Beton Cair Bertekanan Tinggi di Dalam Pipa */}
          {[0, 60, 120, 180, 240, 300].map((py, idx) => (
            <circle
              key={idx}
              cx="10"
              cy={(py + slurryFlow) % 350}
              r="4.5"
              fill="#fbbf24"
            />
          ))}

          {/* Nozzle / Ujung Spindle Semprot Jet Grouting */}
          <polygon points="0,360 20,360 10,380" fill="#dc2626" stroke="#0f172a" strokeWidth="3" />

          {/* 4. SUNTIKAN BETON CAIR MENGEMBANG DI BATUAN DASAR (CONCRETE BULB) */}
          <g transform={`translate(10, 380) scale(${bulbExpansion})`}>
            {/* Bohlam Kolom Beton Masif Mengunci Tanah */}
            <ellipse cx="0" cy="40" rx="140" ry="85" fill="url(#concreteBulb)" stroke="#ca8a04" strokeWidth="5" />
            <ellipse cx="0" cy="40" rx="100" ry="60" fill="#fef08a" opacity={0.6} />

            {/* Semburan Tekanan Jet Radial Keluar Mengunci Retakan */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
              <line
                key={i}
                x1="0"
                y1="40"
                x2="0"
                y2="120"
                stroke="#facc15"
                strokeWidth="5"
                strokeLinecap="round"
                transform={`rotate(${deg} 0 40)`}
                opacity={0.8}
              />
            ))}

            <text x="0" y="47" fill="#451a03" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Impact">
              KOLOM BETON 400 BAR!
            </text>
          </g>
        </g>

        {/* 5. INDIKATOR TEKNIS OPERASI INJEKSI */}
        <g transform="translate(480, 140)">
          <rect x="0" y="0" width="320" height="80" rx="8" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="160" y="30" fill="#facc15" fontSize="15" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            💉 INJEKSI BETON TEKANAN TINGGI
          </text>
          <text x="160" y="52" fill="#38bdf8" fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
            Mengunci batuan dasar menopang fondasi
          </text>
          <text x="160" y="70" fill="#ffffff" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="Poppins">
            Kekuatan tekan: 60 Megapascal
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 4. KOMPONEN VEKTOR: KAWAT BAJA PRATEGANG & PENGELASAN PELAT BAJA
// ============================================================================
interface TensionCablesHydraulic2DProps {
  scale?: number;
}

const TensionCablesHydraulic2D: React.FC<TensionCablesHydraulic2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();

  // Getaran kawat baja bertegangan tinggi (harmonic cable twang)
  const cableTensionTwang = Math.sin(frame * 0.6) * 3;
  // Bunga api las malam hari (welding sparks)
  const sparkSeed = (frame * 3) % 20;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 740 * scale,
        filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.5))",
      }}
    >
      <svg viewBox="0 0 860 740" width="100%" height="100%">
        <defs>
          <linearGradient id="steelPlateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="50%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <radialGradient id="weldGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="30%" stopColor="#38bdf8" stopOpacity="0.8" />
            <stop offset="70%" stopColor="#0284c7" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. RANGKA BAJA KOLOM DAN BALOK UTAMA GEDUNG */}
        {/* Kolom Baja Vertikal Kiri */}
        <rect x="100" y="80" width="80" height="580" fill="url(#steelPlateGrad)" stroke="#0f172a" strokeWidth="6" rx="4" />
        {/* Kolom Baja Vertikal Kanan */}
        <rect x="680" y="80" width="80" height="580" fill="url(#steelPlateGrad)" stroke="#0f172a" strokeWidth="6" rx="4" />
        {/* Balok Baja Horizontal Tengah */}
        <rect x="100" y="320" width="660" height="80" fill="url(#steelPlateGrad)" stroke="#0f172a" strokeWidth="6" rx="4" />

        {/* 2. KABEL KAWAT BAJA PRATEGANG DIAGONAL (MULTI-STRAND TENSION CABLES) */}
        {/* Kabel Diagonal 1: Dari Kiri Atas ke Titik Pusat Sambungan */}
        <path
          d={`M 140 120 Q ${430 + cableTensionTwang} 240 430 360`}
          stroke="#0f172a"
          strokeWidth="16"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={`M 140 120 Q ${430 + cableTensionTwang} 240 430 360`}
          stroke="#38bdf8"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
        />

        {/* Kabel Diagonal 2: Dari Kanan Atas ke Titik Pusat Sambungan */}
        <path
          d={`M 720 120 Q ${430 - cableTensionTwang} 240 430 360`}
          stroke="#0f172a"
          strokeWidth="16"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={`M 720 120 Q ${430 - cableTensionTwang} 240 430 360`}
          stroke="#38bdf8"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
        />

        {/* Kabel Diagonal 3: Dari Kiri Bawah ke Pusat */}
        <path
          d={`M 140 600 Q ${430 + cableTensionTwang} 480 430 360`}
          stroke="#0f172a"
          strokeWidth="16"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={`M 140 600 Q ${430 + cableTensionTwang} 480 430 360`}
          stroke="#38bdf8"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
        />

        {/* Kabel Diagonal 4: Dari Kanan Bawah ke Pusat */}
        <path
          d={`M 720 600 Q ${430 - cableTensionTwang} 480 430 360`}
          stroke="#0f172a"
          strokeWidth="16"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={`M 720 600 Q ${430 - cableTensionTwang} 480 430 360`}
          stroke="#38bdf8"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
        />

        {/* 3. DONGKRAK HIDROLIK PENARIK KABEL (HYDRAULIC TENSION CYLINDER) */}
        <g transform="translate(370, 190)">
          <rect x="0" y="0" width="120" height="50" rx="8" fill="#eab308" stroke="#0f172a" strokeWidth="4" />
          {/* Piston Hidrolik Perak */}
          <rect x="35" y="-20" width="50" height="25" fill="#f8fafc" stroke="#0f172a" strokeWidth="3" />
          {/* Indikator Pressure Gauge Jarum Tekanan */}
          <circle cx="60" cy="25" r="16" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="60" y1="25" x2="68" y2="18" stroke="#dc2626" strokeWidth="3" />
          <circle cx="60" cy="25" r="3" fill="#0f172a" />
        </g>

        {/* 4. PELAT BAJA PENGUAT TEBAL 2 INCI DI SAMBUNGAN PUSAT */}
        <g transform="translate(330, 260)">
          {/* Plat Baja Berat Menutup Sambungan */}
          <rect x="0" y="0" width="200" height="200" rx="12" fill="#334155" stroke="#facc15" strokeWidth="6" />
          {/* Deretan Baut Baja Kelas Tinggi (High-Strength Bolts) */}
          {[25, 75, 125, 175].map((bx) =>
            [25, 75, 125, 175].map((by) => (
              <circle
                key={`${bx}-${by}`}
                cx={bx}
                cy={by}
                r="8"
                fill="#cbd5e1"
                stroke="#0f172a"
                strokeWidth="2"
              />
            ))
          )}
          <rect x="20" y="85" width="160" height="30" rx="4" fill="#0f172a" />
          <text x="100" y="105" fill="#facc15" fontSize="12" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            PELAT BAJA 2 INCI (DILAS)
          </text>
        </g>

        {/* 5. PERCIKAN API LAS MALAM HARI (WELDING SPARKS EFFECT) */}
        <g transform="translate(530, 360)">
          {/* Pendaran Cahaya Las Biru Putih */}
          <circle cx="0" cy="0" r="50" fill="url(#weldGlow)" />
          <circle cx="0" cy="0" r="12" fill="#ffffff" />

          {/* Percikan Bunga Api Menyebar */}
          {[-25, -10, 5, 20, 35].map((angle, idx) => {
            const sparkDist = 20 + ((sparkSeed * 7 + idx * 15) % 45);
            const rad = ((angle + sparkSeed * 8) * Math.PI) / 180;
            const sx = Math.cos(rad) * sparkDist;
            const sy = Math.sin(rad) * sparkDist;
            return (
              <circle
                key={idx}
                cx={sx}
                cy={sy}
                r={2 + (idx % 2)}
                fill="#fde047"
              />
            );
          })}

          <text x="50" y="-15" fill="#38bdf8" fontSize="14" fontWeight="900" fontFamily="Impact">
            ⚡ PENGELASAN MARATON!
          </text>
        </g>

        {/* 6. LABEL STATUS KEKUATAN STRUKTUR BARU */}
        <g transform="translate(260, 640)">
          <rect x="0" y="0" width="340" height="42" rx="8" fill="#15803d" stroke="#86efac" strokeWidth="2.5" />
          <text x="170" y="28" fill="#ffffff" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            ✅ TEGANGAN TERNORMALISASI SEMPURNA!
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// SUB-KOMPONEN SHOT 3: FONDASI AMBLAS & KERETAKAN TANAH
// ============================================================================
const Shot3SoilSettlement: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 200], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <ParchmentBg mood="parchment" />
      <SpeedLines intensity={0.5} />

      {/* Penampang Lapisan Tanah Geologis & Retakan */}
      <div
        style={{
          position: "absolute",
          top: "18%",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 8,
        }}
      >
        <SoilSettlementCracks2D scale={1.05} crackProgress={progress} />
      </div>

      {/* Stickman Terguncang di Tepi Retakan */}
      <div
        style={{
          position: "absolute",
          bottom: "3%",
          left: "10%",
          zIndex: 15,
        }}
      >
        <Stickman
          pose="lunge_action"
          face="shocked"
          accessory="hard_hat"
          scale={0.48}
        />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: ENGINEERING RESCUES EXPLAINER (GAYA TIMEFORGE)
// ============================================================================
export const EngineeringRescuesExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }} durationInFrames={2117}>
      {/* 1. Voiceover Narasi Audio (Edge-TTS ArdiNeural +8% Fast Comic Pace) */}
      <Audio src={staticFile("audio/engineering_rescues_narasi.mp3")} volume={1.0} />

      {/* 2. Urutan Adegan (Total 2180 frames = 72.6 detik @ 30 FPS) */}
      <Series>
        {/* ================================================================= */}
        {/* SHOT 1: THE NIGHTMARE SKYSCRAPER HOOK (0 - 245f / 8.2s)           */}
        {/* Gedung pencakar langit megah di atas salah hitung fatal             */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={245}>
          <CameraShots durationInFrames={245} offset={0} mode="subtle">
            <AbsoluteFill>
              <ParchmentBg mood="parchment" />
              <SpeedLines intensity={0.4} />

              {/* Gedung Megah di Tengah Layar */}
              <div
                style={{
                  position: "absolute",
                  top: "16%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 8,
                }}
              >
                <SkyscraperStress2D scale={0.90} showStressPoints={true} windAngle={35} highlightBolts={false} sway={true} />
              </div>

              {/* Stickman Insinyur Panik Berkeringat Menatap Blueprint */}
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
                  scale={0.48}
                />
              </div>

              {/* Tanda Seru Panik Manga */}
              <div
                style={{
                  position: "absolute",
                  bottom: "32%",
                  left: "26%",
                  zIndex: 20,
                  fontSize: 52,
                  fontWeight: 900,
                  color: "#dc2626",
                  fontFamily: "Impact",
                  textShadow: "0 0 20px rgba(220,38,38,0.8)",
                }}
              >
                ⁉️
              </div>
            </AbsoluteFill>
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 2: ANGIN DIAGONAL 45° & TITIK BEBAN TEGANGAN (245 - 565f)    */}
        {/* Angin badai diagonal melipatgandakan tegangan 160% + baut biasa    */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={320}>
          <CameraShots durationInFrames={320} offset={245} mode="subtle">
            <AbsoluteFill>
              <ParchmentBg mood="parchment" />
              <SpeedLines intensity={0.65} />

              {/* Close-up Gedung & Titik Sambungan Tegangan Membara */}
              <div
                style={{
                  position: "absolute",
                  top: "15%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 8,
                }}
              >
                <SkyscraperStress2D scale={0.98} showStressPoints={true} windAngle={50} highlightBolts={true} sway={true} />
              </div>

              {/* Insinyur Menunjuk Pilar dengan Tekad & Cemas */}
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
                  face="shocked"
                  accessory="hard_hat"
                  scale={0.48}
                  flipX={true}
                />
              </div>
            </AbsoluteFill>
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 3: FONDASI AMBLAS & KERETAKAN TANAH (565 - 890f / 10.8s)     */}
        {/* Beban ratusan ribu ton memicu retakan dahsyat di dasar tanah       */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={325}>
          <CameraShots durationInFrames={325} offset={565} mode="subtle">
            <Shot3SoilSettlement />
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 4: SUNTIKAN BETON CAIR TEKANAN TINGGI (890 - 1310f / 14.0s)  */}
        {/* Rig bor mengebor tanah dan menyuntikkan beton ke batuan dasar     */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={420}>
          <CameraShots durationInFrames={420} offset={890} mode="subtle">
            <AbsoluteFill>
              <ParchmentBg mood="parchment" />
              <SpeedLines intensity={0.45} />

              {/* Rig Pengeboran & Injeksi Jet Grouting */}
              <div
                style={{
                  position: "absolute",
                  top: "16%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 8,
                }}
              >
                <ConcreteInjectionRig2D scale={1.05} />
              </div>

              {/* Insinyur Mandor Mengarahkan Operasi Pengeboran */}
              <div
                style={{
                  position: "absolute",
                  bottom: "3%",
                  right: "10%",
                  zIndex: 15,
                }}
              >
                <Stickman
                  pose="point_forward"
                  face="determined"
                  accessory="hard_hat"
                  scale={0.48}
                  flipX={true}
                />
              </div>
            </AbsoluteFill>
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 5: KAWAT BAJA PRATEGANG & PENGELASAN PELAT (1310 - 1760f)    */}
        {/* Dongkrak hidrolik menarik kabel baja + pengelasan pelat 2 inci    */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={450}>
          <CameraShots durationInFrames={450} offset={1310} mode="subtle">
            <AbsoluteFill>
              <ParchmentBg mood="parchment" />
              <SpeedLines intensity={0.55} />

              {/* Visual Kabel Baja Tegang & Pelat Baja Las */}
              <div
                style={{
                  position: "absolute",
                  top: "16%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 8,
                }}
              >
                <TensionCablesHydraulic2D scale={1.05} />
              </div>

              {/* Stickman Mekanik / Insinyur Bekerja */}
              <div
                style={{
                  position: "absolute",
                  bottom: "3%",
                  left: "10%",
                  zIndex: 15,
                }}
              >
                <Stickman
                  pose="lunge_action"
                  face="determined"
                  accessory="hard_hat"
                  scale={0.48}
                />
              </div>
            </AbsoluteFill>
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 6: TRIUMPH & OUTRO CTA (1760 - 2180f / 14.0s)                */}
        {/* Gedung kokoh abadi & Call to Action TimeForge                     */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={420}>
          <CameraShots durationInFrames={420} offset={1760} mode="subtle">
            <AbsoluteFill>
              <ParchmentBg mood="parchment" />
              <SpeedLines intensity={0.3} />

              {/* Gedung Megah yang Berdiri Kokoh Abadi */}
              <div
                style={{
                  position: "absolute",
                  top: "20%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 8,
                }}
              >
                <SkyscraperStress2D scale={0.86} showStressPoints={false} windAngle={0} highlightBolts={false} sway={false} />
              </div>

              {/* Insinyur Berdiri Bangga di Depan Mahakarya Rekayasa */}
              <div
                style={{
                  position: "absolute",
                  bottom: "2%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 15,
                }}
              >
                <Stickman
                  pose="proud"
                  face="confident"
                  accessory="hard_hat"
                  scale={0.48}
                />
              </div>

              {/* Komponen Outro CTA TimeForge (Like, Subscribe, Komentar) */}
              <OutroCTA
                categoryLabel="MEGA REKAYASA"
                headingWhite="KEGAGALAN TEKNIK"
                headingGold="MANA LAGI?"
                commentText="CITICORP TOWER MIN!"
                bottomBannerText="TULIS DI KOLOM KOMENTAR 👇"
              />
            </AbsoluteFill>
          </CameraShots>
        </Series.Sequence>
      </Series>

      {/* 3. Kinetic Subtitle Punchy Bergaris Outline Hitam Khas TimeForge */}
      <KineticSubtitle words={SUBTITLE_WORDS} />

      {/* 4. Cover Badge Detik 0 (Frame 0-60 Safe Zone Thumbnail) */}
      <CoverBadge
        label="MEGA REKAYASA"
        title="SALAH HITUNG FATAL!"
        hideAt={1760}
      />

      {/* 5. Watermark Kapsul The Architales di Pojok Kanan Atas */}
      <Watermark preset="architales" />
    </AbsoluteFill>
  );
};
