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
import kineticSubtitlesData from "../content/mahakarya-kuno/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
// 68.4 detik audio + outro cushion = 2180 frames (~72.6s)
export const DURATION_IN_FRAMES = 2180;

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// 1. KOMPONEN VEKTOR: 3 MAHAKARYA SILUET TRIO (COVER SHOT 1 & OUTRO SHOT 6)
// ============================================================================
interface AncientTrio2DProps {
  scale?: number;
  showLabels?: boolean;
  showBasePedestal?: boolean;
}

const AncientTrio2D: React.FC<AncientTrio2DProps> = ({
  scale = 1.0,
  showLabels = true,
  showBasePedestal = false,
}) => {
  const frame = useCurrentFrame();
  const auraPulse = 1 + Math.sin(frame * 0.12) * 0.08;
  const vbHeight = showBasePedestal ? 940 : 480;

  return (
    <div
      style={{
        position: "relative",
        width: 960 * scale,
        height: vbHeight * scale,
        filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.5))",
      }}
    >
      <svg viewBox={`0 0 960 ${vbHeight}`} width="100%" height="100%">
        <defs>
          <radialGradient id="trioAura" cx="50%" cy="40%" r="50%">
            <stop offset="0%" stopColor="#facc15" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#d97706" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#78350f" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Aura Cahaya Emas di Balik Trio */}
        <ellipse cx="480" cy="240" rx="450" ry="220" fill="url(#trioAura)" opacity={auraPulse} />

        {/* 1. PIRAMIDA GIZA (KIRI) */}
        <g transform="translate(60, 90)">
          {/* Sisi Terang */}
          <polygon points="170,20 20,330 170,340" fill="#d97706" stroke="#0f172a" strokeWidth="4" />
          {/* Sisi Bayangan */}
          <polygon points="170,20 170,340 320,330" fill="#78350f" stroke="#0f172a" strokeWidth="4" />
          {/* Capstone Emas */}
          <polygon points="170,20 155,70 170,73" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
          <polygon points="170,20 170,73 185,70" fill="#eab308" stroke="#0f172a" strokeWidth="2" />
          {/* Balok-Balok Batu */}
          {[120, 170, 220, 270].map((ly, i) => (
            <line
              key={i}
              x1={170 - (ly - 20) * 0.45}
              y1={ly}
              x2={170 + (ly - 20) * 0.45}
              y2={ly}
              stroke="#451a03"
              strokeWidth="2"
              opacity={0.6}
            />
          ))}
          {showLabels && (
            <g>
              <rect x="75" y="335" width="190" height="30" rx="6" fill="#0f172a" stroke="#facc15" strokeWidth="2" />
              <text x="170" y="356" fill="#fef08a" fontSize="14" fontWeight="900" textAnchor="middle" fontFamily="Impact">
                PIRAMIDA GIZA
              </text>
            </g>
          )}
        </g>

        {/* 2. KUIL KAILASA MONOLIT (TENGAH TERTINGGI) */}
        <g transform="translate(340, 20)">
          {/* Dinding Tebing Basalt */}
          <polygon points="10,50 50,50 40,410 10,410" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
          <polygon points="230,50 270,50 270,410 240,410" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
          {/* Shikhara & Aula Kailasa */}
          <polygon points="50,410 70,260 210,260 230,410" fill="#92400e" stroke="#0f172a" strokeWidth="4" />
          <polygon points="90,260 110,120 170,120 190,260" fill="#b45309" stroke="#0f172a" strokeWidth="4" />
          <ellipse cx="140" cy="110" rx="28" ry="16" fill="#f59e0b" stroke="#0f172a" strokeWidth="3" />
          <circle cx="140" cy="78" r="7" fill="#fef08a" />
          {/* Relung Pilar Mandapa */}
          {[95, 125, 155, 185].map((px, i) => (
            <rect key={i} x={px} y={280} width="8" height="50" fill="#1e293b" rx="2" />
          ))}
          {showLabels && (
            <g>
              <rect x="45" y="405" width="190" height="30" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
              <text x="140" y="426" fill="#38bdf8" fontSize="14" fontWeight="900" textAnchor="middle" fontFamily="Impact">
                KUIL KAILASA
              </text>
            </g>
          )}
        </g>

        {/* 3. KUBAH PANTHEON ROMAWI (KANAN) */}
        <g transform="translate(620, 100)">
          {/* Kubah Unreinforced Concrete */}
          <path d="M 20 310 C 20 120 280 120 280 310 Z" fill="#475569" stroke="#0f172a" strokeWidth="4" />
          {/* Oculus & Sinar */}
          <ellipse cx="150" cy="130" rx="24" ry="10" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
          <polygon points="126,130 174,130 230,310 70,310" fill="#fef08a" opacity="0.3" />
          {/* Portico Kolom Romawi */}
          <rect x="20" y="310" width="260" height="35" fill="#334155" stroke="#0f172a" strokeWidth="3" />
          {[45, 85, 125, 165, 205, 245].map((cx, idx) => (
            <line key={idx} x1={cx} y1={310} x2={cx} y2={345} stroke="#0f172a" strokeWidth="3" />
          ))}
          {showLabels && (
            <g>
              <rect x="55" y="335" width="190" height="30" rx="6" fill="#0f172a" stroke="#34d399" strokeWidth="2" />
              <text x="150" y="356" fill="#6ee7b7" fontSize="14" fontWeight="900" textAnchor="middle" fontFamily="Impact">
                KUBAH PANTHEON
              </text>
            </g>
          )}
        </g>

        {/* 4. DASAR PEDESTAL BATU KUNO (MEMBENTANG KE BAWAH) */}
        {showBasePedestal && (
          <g transform="translate(40, 485)">
            <rect x="0" y="0" width="880" height="40" rx="6" fill="#78350f" stroke="#291102" strokeWidth="4" />
            <rect x="25" y="40" width="830" height="45" rx="4" fill="#451a03" stroke="#92400e" strokeWidth="3" />
            <rect x="50" y="85" width="780" height="50" rx="4" fill="#78350f" stroke="#291102" strokeWidth="3" />
            <rect x="75" y="135" width="730" height="65" rx="4" fill="#451a03" stroke="#facc15" strokeWidth="3" />
            <rect x="100" y="200" width="680" height="90" rx="4" fill="#78350f" stroke="#291102" strokeWidth="4" />
            <rect x="120" y="290" width="640" height="160" rx="4" fill="#451a03" stroke="#92400e" strokeWidth="4" />
            {/* Tekstur Balok Relief Kuno */}
            {[140, 240, 340, 440, 540, 640, 740].map((bx, i) => (
              <line key={i} x1={bx} y1={135} x2={bx} y2={450} stroke="#92400e" strokeWidth="2.5" />
            ))}
          </g>
        )}
      </svg>
    </div>
  );
};

// ============================================================================
// 2. KOMPONEN VEKTOR: PIRAMIDA GIZA & PRESISI ASTRONOMI
// ============================================================================
interface GizaPyramid2DProps {
  scale?: number;
  showConstellation?: boolean;
}

const GizaPyramid2D: React.FC<GizaPyramid2DProps> = ({
  scale = 1.0,
  showConstellation = true,
}) => {
  const frame = useCurrentFrame();
  const starPulse = 1 + Math.sin(frame * 0.15) * 0.12;
  const beamDash = (frame * 3) % 24;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 720 * scale,
        filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.45))",
      }}
    >
      <svg viewBox="0 0 860 720" width="100%" height="100%">
        <defs>
          <linearGradient id="pyrLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="60%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>

          <linearGradient id="pyrDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="70%" stopColor="#78350f" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>

          <linearGradient id="goldCap" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#eab308" />
          </linearGradient>

          <radialGradient id="polarisHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#0284c7" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0369a1" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ---------------- BINTANG KUTUB & GARIS PRESISI UTARA ---------------- */}
        {showConstellation && (
          <g>
            <circle cx="430" cy="80" r="45" fill="url(#polarisHalo)" opacity={starPulse * 0.8} />
            <circle cx="430" cy="80" r="9" fill="#ffffff" />
            <circle cx="430" cy="80" r="14" stroke="#7dd3fc" strokeWidth="2" strokeDasharray="3,3" />

            {/* Bintang Pendamping Rasi */}
            <circle cx="340" cy="50" r="4" fill="#fef08a" opacity={starPulse} />
            <circle cx="510" cy="65" r="5" fill="#fef08a" opacity={starPulse} />
            <circle cx="580" cy="40" r="3" fill="#ffffff" opacity={0.8} />
            <circle cx="270" cy="70" r="4" fill="#ffffff" opacity={0.7} />

            {/* Garis Hubung Rasi */}
            <line x1="340" y1="50" x2="430" y2="80" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4,4" opacity={0.5} />
            <line x1="430" y1="80" x2="510" y2="65" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4,4" opacity={0.5} />

            {/* Berkas Laser / Benang Lot Presisi Utara Sejati */}
            <line
              x1="430"
              y1="90"
              x2="430"
              y2="240"
              stroke="#0284c7"
              strokeWidth="4"
              strokeDasharray="8,6"
              strokeDashoffset={-beamDash}
            />
            {/* Label Presisi Astronomi */}
            <rect x="330" y="115" width="200" height="34" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
            <text x="430" y="138" fill="#38bdf8" fontSize="15" fontWeight="900" textAnchor="middle" fontFamily="Impact">
              UTARA SEJATI: 99.99%
            </text>
          </g>
        )}

        {/* ---------------- BENTUK UTAMA PIRAMIDA GIZA ---------------- */}
        {/* Sisi Terang (Kiri) */}
        <polygon
          points="430,240 110,630 430,650"
          fill="url(#pyrLight)"
          stroke="#1e293b"
          strokeWidth="4"
        />

        {/* Sisi Bayangan (Kanan) */}
        <polygon
          points="430,240 430,650 750,630"
          fill="url(#pyrDark)"
          stroke="#1e293b"
          strokeWidth="4"
        />

        {/* Tekstur Balok-Balok Batu Bertingkat */}
        {[290, 340, 390, 440, 490, 540, 590, 630].map((y, idx) => {
          const ratio = (y - 240) / 400;
          const leftX = 430 - ratio * 310;
          const rightX = 430 + ratio * 310;
          return (
            <g key={idx}>
              <line
                x1={leftX}
                y1={y}
                x2={430}
                y2={y + 12}
                stroke="#78350f"
                strokeWidth="2.5"
                opacity={0.8}
              />
              <line
                x1={430}
                y1={y + 12}
                x2={rightX}
                y2={y}
                stroke="#291102"
                strokeWidth="2.5"
                opacity={0.8}
              />
            </g>
          );
        })}

        {/* Puncak Emas Pyramidion */}
        <polygon
          points="430,240 395,290 430,295"
          fill="url(#goldCap)"
          stroke="#1e293b"
          strokeWidth="3"
        />
        <polygon
          points="430,240 430,295 465,290"
          fill="#ca8a04"
          stroke="#1e293b"
          strokeWidth="3"
        />

        {/* Tanah Padang Pasir */}
        <ellipse cx="430" cy="660" rx="420" ry="24" fill="#92400e" opacity={0.4} />

        {/* Tongkat Gnomon Bayangan Matahari */}
        <g transform="translate(170, 580)">
          <ellipse cx="40" cy="55" rx="45" ry="8" fill="#451a03" opacity={0.6} />
          <line x1="10" y1="55" x2="10" y2="10" stroke="#451a03" strokeWidth="6" strokeLinecap="round" />
          <circle cx="10" cy="8" r="5" fill="#facc15" />
          <line x1="10" y1="10" x2="65" y2="55" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4,3" />
          <text x="25" y="0" fill="#78350f" fontSize="13" fontWeight="900" fontFamily="sans-serif">
            GNOMON
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. KOMPONEN VEKTOR: KUIL KAILASA (MONOLIT DARI SATU GUNUNG UTUH)
// ============================================================================
interface KailasaTemple2DProps {
  scale?: number;
  excavationProgress?: number;
}

const KailasaTemple2D: React.FC<KailasaTemple2DProps> = ({
  scale = 1.0,
  excavationProgress = 1.0,
}) => {
  const frame = useCurrentFrame();
  const sparkAnim = Math.sin(frame * 0.4) > 0;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 720 * scale,
        filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.5))",
      }}
    >
      <svg viewBox="0 0 860 720" width="100%" height="100%">
        <defs>
          <linearGradient id="basaltRock" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <linearGradient id="templeCarved" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="30%" stopColor="#92400e" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>
        </defs>

        {/* ---------------- TEBING GUNUNG BATU KIRI & KANAN (PARIT GALIAN) ---------------- */}
        <polygon
          points="20,80 220,80 200,660 20,660"
          fill="url(#basaltRock)"
          stroke="#0f172a"
          strokeWidth="4"
        />
        <polyline points="40,160 120,200 80,320 180,420 120,560" stroke="#475569" strokeWidth="3" fill="none" />
        <polyline points="80,100 160,180 140,290 190,480" stroke="#090d16" strokeWidth="4" fill="none" />
        <text x="110" y="60" fill="#94a3b8" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Impact">
          TEBING BASALT
        </text>

        <polygon
          points="640,80 840,80 840,660 660,660"
          fill="url(#basaltRock)"
          stroke="#0f172a"
          strokeWidth="4"
        />
        <polyline points="820,160 740,200 780,320 680,420 740,560" stroke="#475569" strokeWidth="3" fill="none" />
        <polyline points="780,100 700,180 720,290 670,480" stroke="#090d16" strokeWidth="4" fill="none" />
        <text x="740" y="60" fill="#94a3b8" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Impact">
          TEBING BASALT
        </text>

        {/* ---------------- PANAH INDIKATOR EXCAVATION ---------------- */}
        <g opacity={excavationProgress}>
          <line x1="240" y1="110" x2="240" y2="280" stroke="#ef4444" strokeWidth="5" strokeDasharray="8,6" />
          <polygon points="230,280 250,280 240,305" fill="#ef4444" />
          <line x1="620" y1="110" x2="620" y2="280" stroke="#ef4444" strokeWidth="5" strokeDasharray="8,6" />
          <polygon points="610,280 630,280 620,305" fill="#ef4444" />

          <rect x="270" y="35" width="320" height="40" rx="8" fill="#7f1d1d" stroke="#f87171" strokeWidth="2.5" />
          <text x="430" y="62" fill="#fef2f2" fontSize="17" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            ↓ DIPAHAT DARI PUNCAK KE BAWAH ↓
          </text>
        </g>

        {/* ---------------- KUIL KAILASA MONOLIT DI TENGAH LEMBAH ---------------- */}
        <rect
          x="230"
          y="520"
          width="400"
          height="140"
          fill="#582404"
          stroke="#1e293b"
          strokeWidth="4"
          rx="6"
        />
        {/* Patung Gajah Penopang Kuil */}
        {[270, 350, 430, 510, 580].map((gx, idx) => (
          <g key={idx}>
            <circle cx={gx} cy="580" r="22" fill="#78350f" stroke="#0f172a" strokeWidth="2" />
            <rect x={gx - 18} y="580" width="36" height="35" fill="#78350f" rx="4" />
            <path d={`M ${gx - 10} 590 Q ${gx - 22} 615 ${gx - 5} 615`} stroke="#451a03" strokeWidth="4" fill="none" />
          </g>
        ))}

        {/* Mandapa / Aula Utama Bertingkat */}
        <polygon
          points="270,520 290,380 570,380 590,520"
          fill="url(#templeCarved)"
          stroke="#0f172a"
          strokeWidth="4"
        />
        {[320, 380, 440, 500, 550].map((px, idx) => (
          <rect key={idx} x={px - 8} y="410" width="16" height="85" fill="#1e293b" rx="3" stroke="#0f172a" strokeWidth="2" />
        ))}

        {/* Menara Utama Shikhara */}
        <polygon
          points="350,380 380,210 480,210 510,380"
          fill="#b45309"
          stroke="#0f172a"
          strokeWidth="4"
        />
        {[330, 290, 250].map((ly, idx) => (
          <line key={idx} x1={360 + idx * 8} y1={ly} x2={500 - idx * 8} y2={ly} stroke="#0f172a" strokeWidth="3" />
        ))}

        {/* Kubah Kalasha Mahkota Puncak */}
        <ellipse cx="430" cy="190" rx="36" ry="24" fill="#f59e0b" stroke="#0f172a" strokeWidth="3" />
        <path d="M 430 145 L 420 175 L 440 175 Z" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
        <circle cx="430" cy="140" r="7" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />

        {/* Percikan Api Pahat Kuno */}
        {sparkAnim && (
          <g>
            <circle cx="380" cy="210" r="5" fill="#fef08a" />
            <line x1="380" y1="210" x2="365" y2="195" stroke="#f97316" strokeWidth="3" />
            <line x1="380" y1="210" x2="395" y2="190" stroke="#facc15" strokeWidth="2" />
            <circle cx="480" cy="210" r="5" fill="#fef08a" />
            <line x1="480" y1="210" x2="495" y2="195" stroke="#f97316" strokeWidth="3" />
          </g>
        )}

        {/* Pilar Monolit Kiri & Kanan */}
        <rect x="225" y="320" width="22" height="200" fill="#78350f" stroke="#0f172a" strokeWidth="3" rx="3" />
        <polygon points="220,320 236,290 252,320" fill="#f59e0b" stroke="#0f172a" strokeWidth="2" />

        <rect x="615" y="320" width="22" height="200" fill="#78350f" stroke="#0f172a" strokeWidth="3" rx="3" />
        <polygon points="610,320 626,290 642,320" fill="#f59e0b" stroke="#0f172a" strokeWidth="2" />
      </svg>
    </div>
  );
};

// ============================================================================
// 4. KOMPONEN VEKTOR: KUBAH PANTHEON & BETON MENYEMBUHKAN SENDIRI
// ============================================================================
interface PantheonConcrete2DProps {
  scale?: number;
  showSelfHealing?: boolean;
}

const PantheonConcrete2D: React.FC<PantheonConcrete2DProps> = ({
  scale = 1.0,
  showSelfHealing = true,
}) => {
  const frame = useCurrentFrame();

  const healProgress = interpolate(
    frame % 120,
    [30, 90],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const rainOffset = (frame * 12) % 180;
  const crystalGlow = 0.5 + Math.sin(frame * 0.2) * 0.4;

  return (
    <div
      style={{
        position: "relative",
        width: 880 * scale,
        height: 720 * scale,
        filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.5))",
      }}
    >
      <svg viewBox="0 0 880 720" width="100%" height="100%">
        <defs>
          <linearGradient id="pantheonDome" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="60%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>

          <linearGradient id="oculusRay" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0.05" />
          </linearGradient>

          <linearGradient id="concreteMatrix" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>

        {/* ---------------- 1. TAMPILAN KUBAH PANTHEON ---------------- */}
        <path
          d="M 120 320 C 120 100 760 100 760 320 Z"
          fill="url(#pantheonDome)"
          stroke="#0f172a"
          strokeWidth="5"
        />

        {/* Kaseton Garis Busur Beton Kuno */}
        {[180, 230, 280].map((rY, idx) => (
          <path
            key={idx}
            d={`M ${160 + idx * 50} 320 C ${160 + idx * 50} ${130 + idx * 45} ${720 - idx * 50} ${130 + idx * 45} ${720 - idx * 50} 320`}
            fill="none"
            stroke="#0f172a"
            strokeWidth="3.5"
            strokeDasharray="16,8"
          />
        ))}

        {/* Lubang Matahari Oculus (9 Meter) */}
        <ellipse cx="440" cy="120" rx="42" ry="16" fill="#fef08a" stroke="#0f172a" strokeWidth="4" />
        <polygon points="398,120 482,120 590,320 290,320" fill="url(#oculusRay)" />

        {/* Portico Kolom Romawi */}
        <rect x="120" y="320" width="640" height="35" fill="#334155" stroke="#0f172a" strokeWidth="4" />
        <line x1="120" y1="340" x2="760" y2="340" stroke="#facc15" strokeWidth="4" />

        {/* ---------------- 2. PANEL CUTAWAY: SELF-HEALING CONCRETE REACTION ---------------- */}
        {showSelfHealing && (
          <g transform="translate(140, 380)">
            <rect
              x="0"
              y="0"
              width="600"
              height="300"
              rx="16"
              fill="url(#concreteMatrix)"
              stroke="#facc15"
              strokeWidth="4"
            />

            {/* Header Badge Panel */}
            <rect x="15" y="15" width="280" height="36" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
            <text x="155" y="39" fill="#38bdf8" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Impact">
              REAKSI SELF-HEALING CONCRETE
            </text>

            <rect x="310" y="15" width="275" height="36" rx="6" fill="#7f1d1d" stroke="#f87171" strokeWidth="2" />
            <text x="447" y="39" fill="#fef2f2" fontSize="15" fontWeight="900" textAnchor="middle" fontFamily="Impact">
              ABU VULKANIK + KAPUR TOHOR
            </text>

            {/* Inklusi Butiran Kapur Tohor (Lime Clasts) */}
            {[
              [80, 110], [140, 190], [210, 130], [280, 220],
              [350, 100], [420, 200], [490, 120], [530, 210]
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
                <circle cx={cx + 2} cy={cy - 2} r="5" fill="#e2e8f0" />
              </g>
            ))}

            {/* Retakan Beton / Crack Jalur Air */}
            <path
              d="M 300 70 L 290 120 L 320 170 L 295 220 L 310 270"
              stroke={healProgress > 0.8 ? "#38bdf8" : "#090d16"}
              strokeWidth={interpolate(healProgress, [0, 1], [9, 2])}
              fill="none"
              strokeLinecap="round"
            />

            {/* Kristal Kalsium Karbonat Menutup Retakan */}
            <path
              d="M 300 70 L 290 120 L 320 170 L 295 220 L 310 270"
              stroke="#ffffff"
              strokeWidth={interpolate(healProgress, [0, 1], [0, 12])}
              fill="none"
              strokeLinecap="round"
              opacity={healProgress * crystalGlow}
            />

            {/* Tetesan Air Hujan yang Meresap ke Retakan */}
            <g opacity={1 - healProgress}>
              <ellipse cx="300" cy={70 + rainOffset * 0.4} rx="3" ry="8" fill="#38bdf8" />
              <ellipse cx="295" cy={110 + rainOffset * 0.4} rx="3" ry="8" fill="#38bdf8" />
              <ellipse cx="315" cy={150 + rainOffset * 0.4} rx="3" ry="8" fill="#38bdf8" />
            </g>

            {/* Indikator Status Penyembuhan Retakan */}
            <g transform="translate(180, 245)">
              <rect x="0" y="0" width="240" height="34" rx="6" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
              <text x="120" y="23" fill="#ffffff" fontSize="15" fontWeight="900" textAnchor="middle" fontFamily="Impact">
                {healProgress < 0.5 ? "💧 AIR HUJAN MERESAP..." : "✨ KRISTAL MENUTUP RETAKAN!"}
              </text>
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};

// ============================================================================
// 5. KOMPONEN VEKTOR: SAINS PURBA & GEOMETRI ASTRONOMI
// ============================================================================
interface AncientScience2DProps {
  scale?: number;
}

const AncientScience2D: React.FC<AncientScience2DProps> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const rotate1 = (frame * 0.6) % 360;
  const rotate2 = (-frame * 0.4) % 360;

  return (
    <div
      style={{
        position: "relative",
        width: 800 * scale,
        height: 700 * scale,
      }}
    >
      <svg viewBox="0 0 800 700" width="100%" height="100%">
        <defs>
          <radialGradient id="sacredAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#facc15" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#ea580c" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#7c2d12" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="400" cy="350" r="320" fill="url(#sacredAura)" />

        <g transform={`rotate(${rotate1} 400 350)`}>
          <circle cx="400" cy="350" r="280" fill="none" stroke="#d97706" strokeWidth="3" strokeDasharray="12,8" />
          <circle cx="400" cy="350" r="250" fill="none" stroke="#b45309" strokeWidth="1.5" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="400"
              y1="70"
              x2="400"
              y2="90"
              stroke="#f59e0b"
              strokeWidth="2.5"
              transform={`rotate(${deg} 400 350)`}
            />
          ))}
        </g>

        <g transform={`rotate(${rotate2} 400 350)`}>
          <polygon
            points="400,160 560,440 240,440"
            fill="none"
            stroke="#facc15"
            strokeWidth="3"
            opacity={0.8}
          />
          <polygon
            points="400,540 560,260 240,260"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
            opacity={0.6}
          />
        </g>

        {/* Tali Bandul Lot (Plumb Line) Purba */}
        <g transform="translate(400, 180)">
          <line x1="0" y1="0" x2="0" y2="280" stroke="#0f172a" strokeWidth="4" />
          <polygon points="-16,280 16,280 0,330" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <circle cx="0" cy="330" r="4" fill="#facc15" />
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// MAIN COMPOSITION: MAHAKARYA KUNO EXPLAINER
// ============================================================================
export const MahakaryaKunoExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }} durationInFrames={2088}>
      {/* 1. Voiceover Narasi Audio (Edge-TTS ArdiNeural) */}
      <Audio src={staticFile("audio/mahakarya_kuno_narasi.mp3")} volume={1.0} />

      {/* 2. Urutan Adegan (Total 2180 frames = 72.6 detik @ 30 FPS) */}
      <Series>
        {/* ================================================================= */}
        {/* SHOT 1: HOOK TANPA ALAT BERAT / GARUK KEPALA (0 - 315f / 10.5s)   */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={315}>
          <CameraShots durationInFrames={315} offset={0} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.35} />

                  {/* Trio 3 Mahakarya di Area Tengah Layar */}
                  <div
                    style={{
                      position: "absolute",
                      top: "27%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 8,
                    }}
                  >
                    <AncientTrio2D scale={0.96} showLabels={true} showBasePedestal={false} />
                  </div>

                  {/* Stickman Garuk Kepala Kebingungan */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "3%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="shocked"
                      face="shocked"
                      scale={0.50}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 2: PIRAMIDA AGUNG GIZA & PRESISI UTARA (315 - 760f / 14.8s)  */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={445}>
          <CameraShots durationInFrames={445} offset={1} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="sunburst" />
                  <SpeedLines intensity={0.4} />

                  {/* Banner Fakta Piramida Giza */}
                  <div
                    style={{
                      position: "absolute",
                      top: 130,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "86%",
                      backgroundColor: "#991b1b",
                      border: "3px solid #facc15",
                      borderRadius: "16px",
                      padding: "14px 18px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
                      zIndex: 20,
                    }}
                  >
                    <div
                      style={{
                        fontSize: "30px",
                        fontWeight: 900,
                        color: "#fef08a",
                        fontFamily: "Impact",
                        letterSpacing: "1px",
                      }}
                    >
                      PIRAMIDA AGUNG GIZA (MESIR)
                    </div>
                    <div
                      style={{
                        fontSize: "17px",
                        color: "#ffffff",
                        fontWeight: 800,
                        marginTop: "4px",
                      }}
                    >
                      2.300.000 Balok Batu • Presisi Sejajar Utara Sejati!
                    </div>
                  </div>

                  {/* Piramida Giza di Area Atas-Tengah */}
                  <div
                    style={{
                      position: "absolute",
                      top: "18%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <GizaPyramid2D scale={0.88} showConstellation={true} />
                  </div>

                  {/* Stickman Menunjuk Kagum ke Piramida */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "3%",
                      right: "6%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="point_forward"
                      face="determined"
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
        {/* SHOT 3: KUIL KAILASA DIPAHAT DARI PUNCAK GUNUNG (760 - 1240f)     */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={480}>
          <CameraShots durationInFrames={480} offset={2} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="dark_storm" />
                  <SpeedLines intensity={0.45} />

                  {/* Banner Fakta Kuil Kailasa */}
                  <div
                    style={{
                      position: "absolute",
                      top: 130,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "86%",
                      backgroundColor: "#1e1b4b",
                      border: "3px solid #38bdf8",
                      borderRadius: "16px",
                      padding: "14px 18px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
                      zIndex: 20,
                    }}
                  >
                    <div
                      style={{
                        fontSize: "30px",
                        fontWeight: 900,
                        color: "#38bdf8",
                        fontFamily: "Impact",
                        letterSpacing: "1px",
                      }}
                    >
                      KUIL KAILASA (INDIA)
                    </div>
                    <div
                      style={{
                        fontSize: "17px",
                        color: "#ffffff",
                        fontWeight: 800,
                        marginTop: "4px",
                      }}
                    >
                      Dipahat Dari 1 Gunung Utuh • 200.000 Ton Batu Basalt!
                    </div>
                  </div>

                  {/* Kuil Kailasa Monolit di Tengah Layar */}
                  <div
                    style={{
                      position: "absolute",
                      top: "18%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <KailasaTemple2D scale={0.88} excavationProgress={1.0} />
                  </div>

                  {/* Stickman Terbelalak Melotot di Samping Kiri */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "3%",
                      left: "6%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="shocked"
                      face="shocked"
                      scale={0.48}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 4: BETON ROMAWI PANTHEON SELF-HEALING (1240 - 1680f / 14.7s) */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={440}>
          <CameraShots durationInFrames={440} offset={3} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="spotlight" />
                  <SpeedLines intensity={0.35} />

                  {/* Banner Fakta Beton Romawi */}
                  <div
                    style={{
                      position: "absolute",
                      top: 130,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "86%",
                      backgroundColor: "#064e3b",
                      border: "3px solid #34d399",
                      borderRadius: "16px",
                      padding: "14px 18px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
                      zIndex: 20,
                    }}
                  >
                    <div
                      style={{
                        fontSize: "30px",
                        fontWeight: 900,
                        color: "#6ee7b7",
                        fontFamily: "Impact",
                        letterSpacing: "1px",
                      }}
                    >
                      KUBAH PANTHEON (ROMA)
                    </div>
                    <div
                      style={{
                        fontSize: "17px",
                        color: "#ffffff",
                        fontWeight: 800,
                        marginTop: "4px",
                      }}
                    >
                      2.000 Tahun Kokoh • Beton Menyembuhkan Retak Sendiri!
                    </div>
                  </div>

                  {/* Kubah Pantheon & Reaksi Self-Healing */}
                  <div
                    style={{
                      position: "absolute",
                      top: "18%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <PantheonConcrete2D scale={0.84} showSelfHealing={true} />
                  </div>

                  {/* Stickman Menjelaskan dengan Percaya Diri */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "3%",
                      right: "6%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="point_forward"
                      face="confident"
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
        {/* SHOT 5: KESIMPULAN SAINS PURBA MELAMPAUI ZAMAN (1680 - 1880f)     */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={200}>
          <CameraShots durationInFrames={200} offset={4} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="sunburst" />
                  <SpeedLines intensity={0.5} />

                  {/* Banner Kesimpulan */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "86%",
                      backgroundColor: "#78350f",
                      border: "3px solid #facc15",
                      borderRadius: "16px",
                      padding: "14px 18px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
                      zIndex: 20,
                    }}
                  >
                    <div
                      style={{
                        fontSize: "28px",
                        fontWeight: 900,
                        color: "#fef08a",
                        fontFamily: "Impact",
                        letterSpacing: "1px",
                      }}
                    >
                      KECERDASAN SAINS TANPA LISTRIK!
                    </div>
                    <div
                      style={{
                        fontSize: "17px",
                        color: "#ffffff",
                        fontWeight: 800,
                        marginTop: "4px",
                      }}
                    >
                      Nenek Moyang Kita Telah Melampaui Zaman
                    </div>
                  </div>

                  {/* Geometri & Astrolabe Sains Purba */}
                  <div
                    style={{
                      position: "absolute",
                      top: "22%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 8,
                    }}
                  >
                    <AncientScience2D scale={1.05} />
                  </div>

                  {/* Stickman Bangga di Panggung Kejayaan */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "3%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="proud"
                      face="confident"
                      scale={0.52}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 6: OUTRO CTA TIMEFORGE STANDAR (1880 - 2180f / 10.0s)        */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={300}>
          <CameraShots durationInFrames={300} offset={5} mode="off">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.4} />

                  {/* 3 Mahakarya Kuno di Tengah Layar Sesuai Request */}
                  <div
                    style={{
                      position: "absolute",
                      top: "27%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                      opacity: 0.95,
                    }}
                  >
                    <AncientTrio2D scale={1.05} showLabels={true} showBasePedestal={true} />
                  </div>

                  {/* Outro CTA Template Sesuai Desain Standar The Architales */}
                  <OutroCTA
                    categoryLabel="KEAJAIBAN DUNIA"
                    headingWhite="BANGUNAN DUNIA"
                    headingGold="MANA LAGI?"
                    commentUser="@kamu"
                    commentText="STONEHENGE MIN!"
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
        label="KEAJAIBAN DUNIA"
        title="TEKNIK PURBA GILA!"
        titleUntil={45}
        dockAt={60}
        hideAt={315}
      />

      {/* 4. Global Kinetic Subtitle di Dada / Tengah Layar */}
      <KineticSubtitle words={SUBTITLE_WORDS} top="59.5%" />

      {/* 5. Persistent Watermark Kapsul Pojok Kanan Atas (The Architales) */}
      <Watermark preset="architales" />
    </AbsoluteFill>
  );
};
