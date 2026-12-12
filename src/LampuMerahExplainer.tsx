import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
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
import subtitlesData from "../content/lampu-merah/subtitles.json";

export const DURATION_IN_FRAMES = 2460; // 82.0s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// 1. KOMPONEN EFEK: PARTIKEL DAUN & RINTIK HUJAN HALUS (KHAS DEDAUN)
// ============================================================================
const DedaunAtmosphere: React.FC<{ leafCount?: number; rain?: boolean }> = ({
  leafCount = 8,
  rain = false,
}) => {
  const frame = useCurrentFrame();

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
      {/* Rintik Hujan Halus Sore jika rain=true */}
      {rain &&
        Array.from({ length: 24 }).map((_, i) => {
          const speed = 18 + (i % 5) * 3;
          const rx = (i * 48 + frame * 4) % 1080;
          const ry = (frame * speed + i * 90) % 1920;
          return (
            <div
              key={`rain-${i}`}
              style={{
                position: "absolute",
                top: ry,
                left: rx,
                width: 2,
                height: 18,
                backgroundColor: "rgba(56, 189, 248, 0.55)",
                transform: "rotate(-12deg)",
              }}
            />
          );
        })}

      {/* Partikel Daun Gugur Emas */}
      {Array.from({ length: leafCount }).map((_, i) => {
        const speed = 0.6 + (i % 3) * 0.25;
        const startX = 60 + i * 125;
        const y = (frame * speed * 2 + i * 180) % 1920;
        const drift = Math.sin((frame + i * 40) * 0.04) * 35;
        const rot = (frame * 1.2 + i * 50) % 360;
        const opacity = 0.25 + (Math.sin(frame * 0.05 + i) + 1) * 0.2;

        return (
          <div
            key={`leaf-${i}`}
            style={{
              position: "absolute",
              top: y,
              left: startX + drift,
              transform: `rotate(${rot}deg)`,
              opacity,
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path
                d="M 4 20 C 4 10 14 4 20 4 C 20 14 14 20 4 20 Z"
                fill="#d97706"
                opacity="0.8"
              />
              <line x1="4" y1="20" x2="16" y2="8" stroke="#78350f" strokeWidth="1.5" />
            </svg>
          </div>
        );
      })}
    </div>
  );
};

// ============================================================================
// 2. KOMPONEN VEKTOR: LAMPU LALU LINTAS & COUNTDOWN DIGITAL PERSIMPANGAN
// ============================================================================
const TrafficLightCountdown2D: React.FC<{ scale?: number; count?: number }> = ({
  scale = 1.0,
  count = 45,
}) => {
  const frame = useCurrentFrame();
  const redPulse = 1 + Math.sin(frame * 0.12) * 0.06;

  return (
    <div
      style={{
        position: "relative",
        width: 640 * scale,
        height: 540 * scale,
        filter: "drop-shadow(0 15px 30px rgba(0,0,0,0.35))",
      }}
    >
      <svg viewBox="0 0 640 540" width="100%" height="100%">
        <defs>
          <radialGradient id="redGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f87171" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#ef4444" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Tiang Lampu Jalan Besi Abu-abu Gelap */}
        <rect x="295" y="0" width="22" height="540" fill="#334155" stroke="#1e293b" strokeWidth="3" />
        {/* Lengan Tiang Horizontal */}
        <rect x="180" y="70" width="250" height="14" fill="#334155" stroke="#1e293b" strokeWidth="2.5" rx="3" />

        {/* Plang Nama Persimpangan Jalan */}
        <g transform="translate(160, 20)">
          <rect x="0" y="0" width="290" height="36" rx="6" fill="#15803d" stroke="#14532d" strokeWidth="2.5" />
          <text x="145" y="24" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            🚦 PERSIMPANGAN KOTA HANGAT
          </text>
        </g>

        {/* Kotak Lampu Lalu Lintas Vertikal (Traffic Light Housing) */}
        <g transform="translate(200, 95)">
          <rect x="0" y="0" width="90" height="230" rx="14" fill="#0f172a" stroke="#1e293b" strokeWidth="4" />
          {/* Topi Penudung Lampu */}
          <path d="M 10 30 Q 45 10 80 30" stroke="#334155" strokeWidth="5" fill="none" />
          <path d="M 10 105 Q 45 85 80 105" stroke="#334155" strokeWidth="5" fill="none" />
          <path d="M 10 180 Q 45 160 80 180" stroke="#334155" strokeWidth="5" fill="none" />

          {/* Lampu Merah (Menyala Terang Berpendar) */}
          <circle cx="45" cy="45" r={32 * redPulse} fill="url(#redGlow)" />
          <circle cx="45" cy="45" r="24" fill="#ef4444" stroke="#f87171" strokeWidth="3" />

          {/* Lampu Kuning (Redup) */}
          <circle cx="45" cy="115" r="22" fill="#713f12" stroke="#451a03" strokeWidth="2" opacity={0.6} />

          {/* Lampu Hijau (Redup) */}
          <circle cx="45" cy="185" r="22" fill="#14532d" stroke="#052e16" strokeWidth="2" opacity={0.6} />
        </g>

        {/* Box Countdown Digital Angka Detik Lampu Merah */}
        <g transform="translate(320, 140)">
          <rect x="0" y="0" width="130" height="110" rx="10" fill="#020617" stroke="#334155" strokeWidth="4" />
          {/* Label Digital */}
          <rect x="15" y="10" width="100" height="20" rx="4" fill="#0f172a" />
          <text x="65" y="24" fill="#94a3b8" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
            COUNTDOWN
          </text>
          {/* Angka Detik Merah Besar */}
          <text x="65" y="85" fill="#ef4444" fontSize="48" fontWeight="900" textAnchor="middle" fontFamily="Impact" letterSpacing="2">
            {count}
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. KOMPONEN VEKTOR: DUA MOTOR & PERINGATAN STANDAR SAMPING (SCENE 3)
// Mendukung transisi komedi:
// - Phase 1 (0-190f): Peringatan "Standar samping masih turun!"
// - Phase 2 (190-270f): Refleks panik nendang standar (animasi standar terangkat)
// - Phase 3 (270-350f): Bingung "Lho kan dari tadi udah naik?!" (efek tanda tanya)
// - Phase 4 (350-480f): Balon ledakan komik viral "HIHUUUUU! 😜"
// - Phase 5 (480-715f): Solidaritas tulus & saling menghargai
// ============================================================================
interface MotorStandarSamping2DProps {
  scale?: number;
  localFrame?: number;
}

const MotorStandarSamping2D: React.FC<MotorStandarSamping2DProps> = ({
  scale = 1.0,
  localFrame = 0,
}) => {
  const alertPulse = 1 + Math.sin(localFrame * 0.2) * 0.08;

  // Fase adegan berdasarkan frame lokal Scene 3 (0 - 715)
  const isWarning = localFrame < 190;
  const isKick = localFrame >= 190 && localFrame < 270;
  const isConfused = localFrame >= 270 && localFrame < 350;
  const isHihuuu = localFrame >= 350 && localFrame < 480;
  const isRespect = localFrame >= 480;

  // Animasi tendang standar naik (195f - 215f)
  const kickT = interpolate(localFrame, [195, 215], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const standX2 = isWarning
    ? 90
    : isKick
    ? interpolate(kickT, [0, 1], [90, 78])
    : 78;
  const standY2 = isWarning
    ? 235
    : isKick
    ? interpolate(kickT, [0, 1], [235, 194])
    : 194;

  // Animasi meledak balon viral HIHUUUUU! (350f - 480f)
  const hihuuuScale = interpolate(localFrame, [350, 365, 380], [0.3, 1.25, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hihuuuShake = isHihuuu ? Math.sin((localFrame - 350) * 0.9) * 4 : 0;
  const hihuuuRot = isHihuuu ? Math.sin((localFrame - 350) * 0.5) * 3 : 0;

  return (
    <div
      style={{
        position: "relative",
        width: 760 * scale,
        height: 520 * scale,
        filter: "drop-shadow(0 15px 30px rgba(0,0,0,0.35))",
      }}
    >
      <svg viewBox="0 0 760 520" width="100%" height="100%">
        {/* Garis Marka Jalan Aspal & Zebra Cross di Bawah */}
        <rect x="20" y="440" width="720" height="60" rx="6" fill="#334155" />
        <rect x="60" y="455" width="120" height="16" fill="#f8fafc" rx="3" />
        <rect x="230" y="455" width="120" height="16" fill="#f8fafc" rx="3" />
        <rect x="400" y="455" width="120" height="16" fill="#f8fafc" rx="3" />
        <rect x="570" y="455" width="120" height="16" fill="#f8fafc" rx="3" />

        {/* MOTOR 1 (KIRI): MOTOR MATIC KORBAN PRANK */}
        <g transform="translate(100, 210)">
          {/* Bodi Motor Matic Biru Pastel */}
          <path d="M 30 180 Q 90 90 190 120 L 230 190 L 40 190 Z" fill="#0284c7" stroke="#0369a1" strokeWidth="4" />
          <path d="M 120 120 L 190 60 L 210 70 L 160 130 Z" fill="#38bdf8" stroke="#0369a1" strokeWidth="3" />
          {/* Jok Hitam */}
          <path d="M 50 115 Q 110 95 160 115" stroke="#0f172a" strokeWidth="14" strokeLinecap="round" />
          {/* Roda Belakang & Depan */}
          <circle cx="50" cy="190" r="38" fill="#1e293b" stroke="#0f172a" strokeWidth="5" />
          <circle cx="50" cy="190" r="16" fill="#94a3b8" />
          <circle cx="220" cy="190" r="38" fill="#1e293b" stroke="#0f172a" strokeWidth="5" />
          <circle cx="220" cy="190" r="16" fill="#94a3b8" />
          {/* Knalpot */}
          <rect x="20" y="195" width="80" height="14" rx="4" fill="#64748b" stroke="#334155" strokeWidth="2" />

          {/* STANDAR SAMPING DENGAN ANIMASI NAIK */}
          <line
            x1="120"
            y1="190"
            x2={standX2}
            y2={standY2}
            stroke={isWarning ? "#dc2626" : isKick ? "#f59e0b" : "#64748b"}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <ellipse
            cx={standX2 - 2}
            cy={standY2}
            rx="8"
            ry="4"
            fill={isWarning ? "#991b1b" : isKick ? "#b45309" : "#334155"}
          />

          {/* Indikator Status Standar Motor */}
          {isWarning && (
            <g transform={`translate(10, 85) scale(${alertPulse})`}>
              <rect x="0" y="0" width="190" height="34" rx="6" fill="#ef4444" stroke="#ffffff" strokeWidth="2.5" />
              <text x="95" y="22" fill="#ffffff" fontSize="12" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
                ⚠️ STANDAR SAMPING TURUN!
              </text>
            </g>
          )}

          {isKick && (
            <g transform="translate(10, 85)">
              <rect x="0" y="0" width="190" height="34" rx="6" fill="#f59e0b" stroke="#ffffff" strokeWidth="2.5" />
              <text x="95" y="22" fill="#0f172a" fontSize="12" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
                ⚡ KLIK! REFLEKS NENDANG!
              </text>
            </g>
          )}

          {isConfused && (
            <g transform="translate(10, 85)">
              <rect x="0" y="0" width="190" height="34" rx="6" fill="#0284c7" stroke="#ffffff" strokeWidth="2.5" />
              <text x="95" y="22" fill="#ffffff" fontSize="12" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
                🤔 LHO... UDAH NAIK?!
              </text>
            </g>
          )}

          {isHihuuu && (
            <g transform="translate(10, 85)">
              <rect x="0" y="0" width="190" height="34" rx="6" fill="#ea580c" stroke="#ffffff" strokeWidth="2.5" />
              <text x="95" y="22" fill="#ffffff" fontSize="12" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
                😅 KENA PRANK JALANAN!
              </text>
            </g>
          )}

          {isRespect && (
            <g transform="translate(10, 85)">
              <rect x="0" y="0" width="190" height="34" rx="6" fill="#15803d" stroke="#ffffff" strokeWidth="2.5" />
              <text x="95" y="22" fill="#ffffff" fontSize="12" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
                ✅ STANDAR SUDAH AMAN
              </text>
            </g>
          )}

          {/* Ikon Tanda Tanya saat Bingung */}
          {isConfused && (
            <g transform="translate(120, 50)">
              <text x="-25" y="0" fill="#f59e0b" fontSize="24" fontWeight="900" textAnchor="middle" fontFamily="Poppins">❓</text>
              <text x="0" y="-12" fill="#ea580c" fontSize="30" fontWeight="900" textAnchor="middle" fontFamily="Poppins">❓</text>
              <text x="25" y="0" fill="#f59e0b" fontSize="24" fontWeight="900" textAnchor="middle" fontFamily="Poppins">❓</text>
            </g>
          )}
        </g>

        {/* MOTOR 2 (KANAN): MOTOR PENGENDARA SEBELAH */}
        <g transform="translate(420, 210)">
          {/* Bodi Motor Hijau Zaitun Pastel */}
          <path d="M 30 180 Q 90 90 190 120 L 230 190 L 40 190 Z" fill="#15803d" stroke="#166534" strokeWidth="4" />
          {/* Jok */}
          <path d="M 50 115 Q 110 95 160 115" stroke="#0f172a" strokeWidth="14" strokeLinecap="round" />
          {/* Roda Belakang & Depan */}
          <circle cx="50" cy="190" r="38" fill="#1e293b" stroke="#0f172a" strokeWidth="5" />
          <circle cx="50" cy="190" r="16" fill="#94a3b8" />
          <circle cx="220" cy="190" r="38" fill="#1e293b" stroke="#0f172a" strokeWidth="5" />
          <circle cx="220" cy="190" r="16" fill="#94a3b8" />
        </g>

        {/* ================================================================ */}
        {/* BALON UCAPAN INTERAKTIF SESUAI FASE ADENGAN                      */}
        {/* ================================================================ */}

        {/* 1. Fase Peringatan: Balon dari Pengendara Kanan */}
        {isWarning && (
          <g transform="translate(240, 55)">
            <rect x="0" y="0" width="340" height="70" rx="16" fill="#ffffff" stroke="#f59e0b" strokeWidth="3.5" />
            <polygon points="260,70 290,70 280,95" fill="#ffffff" stroke="#f59e0b" strokeWidth="3.5" />
            <polygon points="262,68 288,68 280,93" fill="#ffffff" />
            <text x="170" y="32" fill="#92400e" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
              &quot;Mas... standarnya masih turun!&quot;
            </text>
            <text x="170" y="54" fill="#b45309" fontSize="13" fontWeight="600" textAnchor="middle" fontFamily="Poppins">
              Kepedulian kecil yang menyelamatkan di tikungan
            </text>
          </g>
        )}

        {/* 2. Fase Refleks Panik: Balon dari Pengendara Kiri */}
        {isKick && (
          <g transform="translate(110, 55)">
            <rect x="0" y="0" width="340" height="70" rx="16" fill="#ffffff" stroke="#ea580c" strokeWidth="3.5" />
            <polygon points="80,70 110,70 95,95" fill="#ffffff" stroke="#ea580c" strokeWidth="3.5" />
            <polygon points="82,68 108,68 95,93" fill="#ffffff" />
            <text x="170" y="32" fill="#9a3412" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
              &quot;Ehh?! *refleks panik nendang*&quot;
            </text>
            <text x="170" y="54" fill="#c2410c" fontSize="13" fontWeight="600" textAnchor="middle" fontFamily="Poppins">
              Kaki langsung buru-buru mengayun ke bawah
            </text>
          </g>
        )}

        {/* 3. Fase Sadar Dikerjain: Balon dari Pengendara Kiri */}
        {isConfused && (
          <g transform="translate(110, 55)">
            <rect x="0" y="0" width="340" height="70" rx="16" fill="#ffffff" stroke="#0284c7" strokeWidth="3.5" />
            <polygon points="80,70 110,70 95,95" fill="#ffffff" stroke="#0284c7" strokeWidth="3.5" />
            <polygon points="82,68 108,68 95,93" fill="#ffffff" />
            <text x="170" y="32" fill="#0369a1" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
              &quot;Lho... kan dari tadi udah naik?!&quot;
            </text>
            <text x="170" y="54" fill="#0284c7" fontSize="13" fontWeight="600" textAnchor="middle" fontFamily="Poppins">
              Sadar kalau ternyata cuma dikerjain 😂
            </text>
          </g>
        )}

        {/* 4. Fase HIHUUUUU! Balon Ledakan Komik Viral */}
        {isHihuuu && (
          <g transform={`translate(${460 + hihuuuShake}, 85) rotate(${hihuuuRot}) scale(${hihuuuScale})`}>
            {/* Bentuk Ledakan Komik Bintang */}
            <path
              d="M -180 -55 L -100 -45 L -70 -70 L -20 -48 L 40 -75 L 80 -45 L 150 -65 L 140 -20 L 190 0 L 145 25 L 180 60 L 110 50 L 70 80 L 30 52 L -30 75 L -60 48 L -130 65 L -120 20 L -185 0 L -140 -25 Z"
              fill="#fef08a"
              stroke="#dc2626"
              strokeWidth="5"
            />
            {/* Ekor Balon Komik Menunjuk ke Pengendara Kanan */}
            <polygon points="40,45 80,45 60,85" fill="#fef08a" stroke="#dc2626" strokeWidth="4" />
            <polygon points="42,43 78,43 60,82" fill="#fef08a" />

            <text
              x="0"
              y="-6"
              fill="#dc2626"
              fontSize="44"
              fontWeight="900"
              textAnchor="middle"
              fontFamily="Impact, 'Arial Black', sans-serif"
              letterSpacing="2"
            >
              HIHUUUUU! 😜
            </text>
            <text
              x="0"
              y="26"
              fill="#991b1b"
              fontSize="14"
              fontWeight="900"
              textAnchor="middle"
              fontFamily="Poppins, sans-serif"
            >
              Kena Prank Jagang Khas Jalanan! 🛵💨
            </text>
          </g>
        )}

        {/* 5. Fase Solidaritas / Respect: Balon Saling Jaga */}
        {isRespect && (
          <g transform="translate(240, 55)">
            <rect x="0" y="0" width="340" height="70" rx="16" fill="#ffffff" stroke="#16a34a" strokeWidth="3.5" />
            <polygon points="260,70 290,70 280,95" fill="#ffffff" stroke="#16a34a" strokeWidth="3.5" />
            <polygon points="262,68 288,68 280,93" fill="#ffffff" />
            <text x="170" y="32" fill="#15803d" fontSize="15" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
              &quot;Bercanda Mas... tapi kalau beneran, saling jaga ya!&quot;
            </text>
            <text x="170" y="54" fill="#166534" fontSize="12" fontWeight="600" textAnchor="middle" fontFamily="Poppins">
              Refleks peduli ini nyata menyelamatkan di tikungan ❤️
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

// ============================================================================
// 4. KOMPONEN VEKTOR: HUJAN DERAS & BERBAGI JAS HUJAN DARURAT (SCENE 4)
// ============================================================================
const HujanJasHujanDarurat2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  return (
    <div
      style={{
        position: "relative",
        width: 740 * scale,
        height: 520 * scale,
        filter: "drop-shadow(0 15px 30px rgba(0,0,0,0.35))",
      }}
    >
      <svg viewBox="0 0 740 520" width="100%" height="100%">
        {/* Kanopi Halte / Kolong Jembatan Tempat Berteduh */}
        <polygon points="40,90 700,90 660,140 80,140" fill="#334155" stroke="#1e293b" strokeWidth="4" />
        <rect x="90" y="140" width="16" height="340" fill="#475569" rx="3" />
        <rect x="634" y="140" width="16" height="340" fill="#475569" rx="3" />

        {/* Tetesan Air Hujan Mengalir dari Ujung Kanopi */}
        {[140, 220, 300, 380, 460, 540, 620].map((tx, idx) => (
          <line key={idx} x1={tx} y1="140" x2={tx - 10} y2="185" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="6,4" />
        ))}

        {/* Lantai Trotoar Kering Tempat Berteduh */}
        <rect x="60" y="440" width="620" height="50" rx="6" fill="#64748b" stroke="#334155" strokeWidth="3" />

        {/* BALON UCAPAN BAPAK BERBAGI JAS HUJAN */}
        <g transform="translate(180, 180)">
          <rect x="0" y="0" width="400" height="74" rx="16" fill="#ffffff" stroke="#0284c7" strokeWidth="3.5" />
          <polygon points="120,74 150,74 130,98" fill="#ffffff" stroke="#0284c7" strokeWidth="3.5" />
          <polygon points="122,72 148,72 130,96" fill="#ffffff" />

          <text x="200" y="32" fill="#0369a1" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            &quot;Pakai ini aja Mas... rumah saya dekat.&quot;
          </text>
          <text x="200" y="56" fill="#0284c7" fontSize="13" fontWeight="600" textAnchor="middle" fontFamily="Poppins">
            Jas hujan plastik darurat sepuluh ribuan yang penuh ketulusan
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 5. KOMPONEN VEKTOR: AMBULANS MELINTAS & ANGKOT MENEPIS MEMBUKA JALAN (SCENE 5)
// ============================================================================
const AmbulansAngkot2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const sirenLight = frame % 16 < 8;

  return (
    <div
      style={{
        position: "relative",
        width: 780 * scale,
        height: 520 * scale,
        filter: "drop-shadow(0 15px 30px rgba(0,0,0,0.35))",
      }}
    >
      <svg viewBox="0 0 780 520" width="100%" height="100%">
        {/* Jalan Aspal Kota 2 Lajur */}
        <rect x="30" y="380" width="720" height="110" rx="8" fill="#334155" />
        <line x1="40" y1="435" x2="740" y2="435" stroke="#facc15" strokeWidth="5" strokeDasharray="30,20" />

        {/* 1. MOBIL ANGKUTAN KOTA (ANGKOT BIRU) MENEPIS KE KIRI JALAN */}
        <g transform="translate(60, 220)">
          {/* Bodi Angkot Biru */}
          <rect x="0" y="50" width="240" height="120" rx="16" fill="#0284c7" stroke="#0369a1" strokeWidth="4" />
          {/* Kaca Depan & Jendela Penumpang */}
          <rect x="15" y="65" width="45" height="40" rx="4" fill="#bae6fd" />
          <rect x="75" y="65" width="60" height="40" rx="4" fill="#bae6fd" />
          <rect x="150" y="65" width="75" height="40" rx="4" fill="#bae6fd" />
          {/* Pintu Belakang Terbuka Khas Angkot */}
          <rect x="175" y="105" width="55" height="65" fill="#0369a1" />
          {/* Roda Angkot */}
          <circle cx="50" cy="175" r="26" fill="#0f172a" />
          <circle cx="50" cy="175" r="10" fill="#cbd5e1" />
          <circle cx="190" cy="175" r="26" fill="#0f172a" />
          <circle cx="190" cy="175" r="10" fill="#cbd5e1" />

          {/* Lampu Sein Kiri Angkot Berkedip */}
          <circle cx="10" cy="120" r="8" fill={sirenLight ? "#facc15" : "#854d0e"} />

          <rect x="55" y="125" width="110" height="20" rx="4" fill="#fef3c7" />
          <text x="110" y="139" fill="#78350f" fontSize="10" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            ANGKOT KOTA
          </text>
        </g>

        {/* 2. MOBIL AMBULANS DARURAT MELAJU DI JALUR TENGAH */}
        <g transform="translate(420, 200)">
          {/* Bodi Ambulans Putih Bersih */}
          <rect x="0" y="50" width="280" height="135" rx="18" fill="#ffffff" stroke="#94a3b8" strokeWidth="4" />
          {/* Garis Strip Merah & Oranye Khas Ambulans */}
          <rect x="0" y="115" width="280" height="22" fill="#dc2626" />
          <rect x="0" y="137" width="280" height="8" fill="#f59e0b" />

          {/* Palang Medis Merah */}
          <rect x="120" y="70" width="12" height="36" fill="#dc2626" rx="2" />
          <rect x="108" y="82" width="36" height="12" fill="#dc2626" rx="2" />

          {/* Kaca Ambulans */}
          <path d="M 200 65 L 260 65 L 260 105 L 185 105 Z" fill="#bae6fd" stroke="#94a3b8" strokeWidth="2" />
          <rect x="25" y="65" width="60" height="40" rx="4" fill="#bae6fd" stroke="#94a3b8" strokeWidth="2" />

          {/* Roda Ambulans */}
          <circle cx="65" cy="190" r="28" fill="#0f172a" />
          <circle cx="65" cy="190" r="12" fill="#cbd5e1" />
          <circle cx="225" cy="190" r="28" fill="#0f172a" />
          <circle cx="225" cy="190" r="12" fill="#cbd5e1" />

          {/* Lampu Rotator Sirene di Atap (Berkedip Merah & Biru) */}
          <rect x="125" y="32" width="40" height="18" rx="4" fill="#334155" />
          <ellipse cx="135" cy="34" rx="12" ry="10" fill={sirenLight ? "#ef4444" : "#991b1b"} />
          <ellipse cx="155" cy="34" rx="12" ry="10" fill={sirenLight ? "#0284c7" : "#38bdf8"} />

          {/* Tulisan AMBULANCE */}
          <text x="140" y="162" fill="#dc2626" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            AMBULANS GAWAT DARURAT
          </text>
        </g>

        {/* Banner Sikap Mengalah Sopir Angkot */}
        <g transform="translate(190, 80)">
          <rect x="0" y="0" width="400" height="58" rx="12" fill="#f0fdf4" stroke="#22c55e" strokeWidth="3" />
          <text x="200" y="26" fill="#15803d" fontSize="15" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            ❤️ MENGALAH DEMI SATU NYAWA
          </text>
          <text x="200" y="46" fill="#166534" fontSize="12" fontWeight="600" textAnchor="middle" fontFamily="Poppins">
            Sopir angkot & pengendara kompak membuka jalur evakuasi
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// SCENE 3 SUB-COMPONENT: STANDAR SAMPING & VIRAL JOKE "HIHUUUUU!"
// ============================================================================
const Scene3StandarSamping: React.FC = () => {
  const localFrame = useCurrentFrame();

  const isWarning = localFrame < 190;
  const isKick = localFrame >= 190 && localFrame < 270;
  const isConfused = localFrame >= 270 && localFrame < 350;
  const isHihuuu = localFrame >= 350 && localFrame < 480;
  const isRespect = localFrame >= 480;

  // Header Pill
  const pillText = isWarning
    ? "🛵 TEGURAN YANG MENYELAMATKAN"
    : isKick
    ? "⚡ REFLEKS PANIK NENDANG STANDAR"
    : isConfused
    ? "🤔 KEBINGUNGAN SESAAT"
    : isHihuuu
    ? "🤣 TREN ISENG VIRAL JALANAN"
    : "❤️ SOLIDARITAS DI SETIAP TIKUNGAN";

  const pillBg = isHihuuu
    ? "#dc2626"
    : isKick
    ? "#ea580c"
    : isConfused
    ? "#0284c7"
    : isRespect
    ? "#15803d"
    : "#b45309";

  // Header Card
  const cardTitle = isWarning
    ? '"MAS... STANDAR SAMPINGNYA BELUM NAIK!"'
    : isKick
    ? "REFLEKS PANIK NENDANG STANDAR!"
    : isConfused
    ? "LHO... KAN SUDAH NAIK DARI TADI?!"
    : isHihuuu
    ? '"HIHUUUUU!" 😂 TREN ISENG JALANAN'
    : "MAU CANDAAN ATAU BENERAN...";

  const cardSub = isWarning
    ? "Saling Menjaga Keselamatan Tanpa Perlu Saling Mengenal"
    : isKick
    ? "Panik Seketika Takut Jatuh Pas Nanti Belok Kiri"
    : isConfused
    ? "Momen Sadar Kalau Ternyata Sedang Dikerjain"
    : isHihuuu
    ? "Candaan Receh yang Bikin Jengkel Sekaligus Bikin Ngakak"
    : "Refleks Saling Peduli Nyata Menyelamatkan Kita di Tikungan";

  return (
    <AbsoluteFill
      style={{
        background: isHihuuu
          ? "linear-gradient(180deg, #fef2f2 0%, #fee2e2 60%, #fed7aa 100%)"
          : "linear-gradient(180deg, #fef8ee 0%, #fef3c7 60%, #fed7aa 100%)",
      }}
    >
      <DedaunAtmosphere leafCount={8} />

      {/* Pill Tindakan Spontan */}
      <div
        style={{
          position: "absolute",
          top: 130,
          left: "50%",
          transform: "translateX(-50%)",
          padding: "8px 24px",
          backgroundColor: pillBg,
          borderRadius: "9999px",
          color: "#ffffff",
          fontWeight: 900,
          fontSize: "17px",
          boxShadow: `0 4px 15px ${pillBg}4d`,
          zIndex: 20,
          whiteSpace: "nowrap",
        }}
      >
        {pillText}
      </div>

      {/* Card Standar Samping */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: "50%",
          transform: "translateX(-50%)",
          backgroundColor: "#ffffff",
          border: isHihuuu ? "3px solid #dc2626" : "2px solid #f59e0b",
          borderRadius: "16px",
          padding: "16px 28px",
          textAlign: "center",
          boxShadow: isHihuuu
            ? "0 8px 25px rgba(220, 38, 38, 0.25)"
            : "0 8px 20px rgba(245, 158, 11, 0.2)",
          zIndex: 10,
          maxWidth: "880px",
        }}
      >
        <div
          style={{
            fontSize: isHihuuu ? "26px" : "24px",
            fontWeight: 900,
            color: isHihuuu ? "#dc2626" : "#92400e",
            fontFamily: isHihuuu ? "Impact, Poppins, sans-serif" : "Poppins",
            letterSpacing: isHihuuu ? "1px" : "0px",
          }}
        >
          {cardTitle}
        </div>
        <div
          style={{
            fontSize: "16px",
            color: isHihuuu ? "#991b1b" : "#b45309",
            marginTop: 4,
            fontWeight: 600,
          }}
        >
          {cardSub}
        </div>
      </div>

      {/* Aspal Jalan */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "38%",
          backgroundColor: "#334155",
          borderTop: "6px solid #1e293b",
        }}
      />

      {/* Visual Motor & Balon Ucapan Standar di Tengah */}
      <div
        style={{
          position: "absolute",
          bottom: "21%",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 5,
        }}
      >
        <MotorStandarSamping2D scale={1.22} localFrame={localFrame} />
      </div>

      {/* Pengendara Kiri (Korban Prank di Motor 1) */}
      <div style={{ position: "absolute", bottom: "21%", left: "8%", zIndex: 10 }}>
        <DedaunCharacter
          role="pengendara_motor"
          facing="right"
          scale={1.05}
          action={isWarning ? "idle" : isKick ? "shocked" : isConfused ? "shocked" : isHihuuu ? "laugh" : "proud"}
        />
      </div>

      {/* Pengendara Kanan (Teman Jalanan Iseng di Motor 2) */}
      <div style={{ position: "absolute", bottom: "21%", right: "8%", zIndex: 10 }}>
        <DedaunCharacter
          role="pengendara_motor"
          facing="left"
          scale={1.05}
          action={isHihuuu ? "laugh" : "proud"}
        />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: LAMPU MERAH & SENYUM DI BALIK MASKER (GAYA DEDAUN SORE)
// ============================================================================
export const LampuMerahExplainer: React.FC = () => {
  return (
    <AbsoluteFill
      style={{ backgroundColor: "#fdf8ee", overflow: "hidden" }}
      durationInFrames={2370}
    >
      {/* 1. Voiceover Narasi Audio (Edge-TTS ArdiNeural -8% Tempo Intim & Tenang) */}
      <Audio src={staticFile("audio/lampu_merah_narasi.mp3")} volume={1.0} />

      {/* 2. Suasana Partikel Daun Gugur & Suasana Sore Hangat */}
      <DedaunAtmosphere leafCount={8} />

      {/* 3. Urutan Adegan (Total 2100 frames = 70.0 detik @ 30 FPS) */}
      <Series>
        {/* ================================================================== */}
        {/* SCENE 1 (0 - 257 frames / 0 - 8.57s)                               */}
        {/* Persimpangan jalan, lampu merah menyala, puluhan kendaraan berjajar*/}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={257}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #fef8ee 0%, #fef3c7 60%, #fed7aa 100%)",
            }}
          >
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
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(180, 83, 9, 0.3)",
                zIndex: 20,
              }}
            >
              🚦 POTRET KEHIDUPAN JALANAN
            </div>

            {/* Judul Kartu Hook */}
            <div
              style={{
                position: "absolute",
                top: 220,
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#ffffff",
                border: "2px solid #d97706",
                borderRadius: "16px",
                padding: "16px 28px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(217, 119, 6, 0.2)",
                zIndex: 10,
              }}
            >
              <div style={{ fontSize: "24px", fontWeight: 900, color: "#92400e" }}>
                LAMPU MERAH & SENYUM DI BALIK MASKER
              </div>
              <div style={{ fontSize: "16px", color: "#b45309", marginTop: 4 }}>
                Kehangatan Tak Terduga di Antara Orang Asing di Jalan Kota
              </div>
            </div>

            {/* Aspal Jalan Raya Kota */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "38%",
                backgroundColor: "#334155",
                borderTop: "6px solid #1e293b",
              }}
            />

            {/* Tiang Lampu Lalu Lintas Countdown di Tengah */}
            <div style={{ position: "absolute", bottom: "21%", left: "50%", transform: "translateX(-50%)", zIndex: 5 }}>
              <TrafficLightCountdown2D scale={1.25} count={45} />
            </div>

            {/* Pengendara Motor Berjajar Menunggu Lampu Merah */}
            <div style={{ position: "absolute", bottom: "21%", left: "12%", zIndex: 10 }}>
              <DedaunCharacter role="pengendara_motor" facing="right" scale={1.05} action="idle" />
            </div>

            <div style={{ position: "absolute", bottom: "21%", right: "12%", zIndex: 10 }}>
              <DedaunCharacter role="bapak_motor" facing="left" scale={1.05} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 2 (257 - 465 frames / 8.57 - 15.5s)                          */}
        {/* Di kota yang keras dan terburu-buru, empati kecil menghangatkan hati */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={208}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #fef8ee 0%, #fed7aa 60%, #fdba74 100%)",
            }}
          >
            {/* Pill Refleksi Kota */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#c2410c",
                borderRadius: "9999px",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(194, 65, 12, 0.3)",
                zIndex: 20,
              }}
            >
              ❤️ SISI HANGAT KOTA METROPOLIS
            </div>

            {/* Card Kehangatan */}
            <div
              style={{
                position: "absolute",
                top: 220,
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#ffffff",
                border: "2px solid #ea580c",
                borderRadius: "16px",
                padding: "16px 28px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(234, 88, 12, 0.2)",
                zIndex: 10,
              }}
            >
              <div style={{ fontSize: "24px", fontWeight: 900, color: "#9a3412" }}>
                HAL KECIL YANG MENYENTUH HATI
              </div>
              <div style={{ fontSize: "16px", color: "#c2410c", marginTop: 4 }}>
                Di Tengah Aspal Panas, Rasa Saling Peduli Tak Pernah Padam
              </div>
            </div>

            {/* Aspal Jalan */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "38%",
                backgroundColor: "#334155",
                borderTop: "6px solid #1e293b",
              }}
            />

            {/* Countdown Menurun ke 28 Detik */}
            <div style={{ position: "absolute", bottom: "21%", left: "50%", transform: "translateX(-50%)", zIndex: 5 }}>
              <TrafficLightCountdown2D scale={1.25} count={28} />
            </div>

            {/* Pengendara Saling Menoleh Ramah */}
            <div style={{ position: "absolute", bottom: "21%", left: "20%", zIndex: 10 }}>
              <DedaunCharacter role="pengendara_motor" facing="right" scale={1.05} action="proud" />
            </div>

            <div style={{ position: "absolute", bottom: "21%", right: "20%", zIndex: 10 }}>
              <DedaunCharacter role="sopir_angkot" facing="left" scale={1.05} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 3 (465 - 1180 frames / 15.5 - 39.3s)                         */}
        {/* Teguran Standar Samping & Lelucon Viral "HIHUUUUU!"                 */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={715}>
          <Scene3StandarSamping />
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 4 (1180 - 1576 frames / 39.3 - 52.5s)                        */}
        {/* Hujan deras mendadak, bapak tua membagikan jas hujan plastik darurat */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={396}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #e0f2fe 0%, #bae6fd 60%, #7dd3fc 100%)",
            }}
          >
            {/* Rintik Hujan Khusus Scene Hujan */}
            <DedaunAtmosphere leafCount={4} rain={true} />

            {/* Pill Kebaikan Tanpa Syarat */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#0369a1",
                borderRadius: "9999px",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(3, 105, 161, 0.3)",
                zIndex: 20,
              }}
            >
              🌧️ BERBAGI DI KALA HUJAN DERAS
            </div>

            {/* Card Jas Hujan */}
            <div
              style={{
                position: "absolute",
                top: 220,
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#ffffff",
                border: "2px solid #0284c7",
                borderRadius: "16px",
                padding: "16px 28px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(2, 132, 199, 0.2)",
                zIndex: 10,
              }}
            >
              <div style={{ fontSize: "24px", fontWeight: 900, color: "#075985" }}>
                &quot;PAKAI INI MAS... RUMAH SAYA SUDAH DEKAT&quot;
              </div>
              <div style={{ fontSize: "16px", color: "#0284c7", marginTop: 4 }}>
                Jas Hujan Plastik Darurat yang Menghangatkan Jiwa
              </div>
            </div>

            {/* Trotoar Halte */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "38%",
                backgroundColor: "#475569",
                borderTop: "6px solid #334155",
              }}
            />

            {/* Kanopi Halte & Balon Berbagi di Tengah */}
            <div style={{ position: "absolute", bottom: "21%", left: "50%", transform: "translateX(-50%)", zIndex: 5 }}>
              <HujanJasHujanDarurat2D scale={1.22} />
            </div>

            {/* Bapak Tua Mengulurkan Jas Hujan di Kiri */}
            <div style={{ position: "absolute", bottom: "21%", left: "10%", zIndex: 10 }}>
              <DedaunCharacter role="bapak_motor" facing="right" scale={1.05} action="idle" />
            </div>

            {/* Pemuda Berteduh Kedinginan di Kanan */}
            <div style={{ position: "absolute", bottom: "21%", right: "10%", zIndex: 10 }}>
              <DedaunCharacter role="perantau" facing="left" scale={1.05} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 5 (1576 - 1901 frames / 52.5 - 63.4s)                        */}
        {/* Sirene ambulans meraung, sopir angkot & pengendara kompak buka jalan*/}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={325}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #fef8ee 0%, #fee2e2 60%, #fecaca 100%)",
            }}
          >
            {/* Pill Jiwa Kemanusiaan */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#dc2626",
                borderRadius: "9999px",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(220, 38, 38, 0.3)",
                zIndex: 20,
              }}
            >
              🚑 SOLIDARITAS BUKA JALAN
            </div>

            {/* Card Ambulans */}
            <div
              style={{
                position: "absolute",
                top: 220,
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#ffffff",
                border: "2px solid #ef4444",
                borderRadius: "16px",
                padding: "16px 28px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(239, 68, 68, 0.2)",
                zIndex: 10,
              }}
            >
              <div style={{ fontSize: "24px", fontWeight: 900, color: "#991b1b" }}>
                SIAP MENGALAH DEMI SATU NYAWA
              </div>
              <div style={{ fontSize: "16px", color: "#b91c1c", marginTop: 4 }}>
                Sopir Angkot Memutar Setir Menepi Tanpa Perlu Diminta
              </div>
            </div>

            {/* Aspal Jalan */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "38%",
                backgroundColor: "#334155",
                borderTop: "6px solid #1e293b",
              }}
            />

            {/* Visual Angkot & Ambulans di Tengah */}
            <div style={{ position: "absolute", bottom: "21%", left: "50%", transform: "translateX(-50%)", zIndex: 5 }}>
              <AmbulansAngkot2D scale={1.22} />
            </div>

            {/* Sopir Angkot Melambai Ramah di Kiri */}
            <div style={{ position: "absolute", bottom: "21%", left: "8%", zIndex: 10 }}>
              <DedaunCharacter role="sopir_angkot" facing="right" scale={1.05} action="proud" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 6 (1901 - 2117 frames / 63.4 - 70.6s)                        */}
        {/* Anggukan hormat dan senyum tulus terpancar di balik masker          */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={216}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #fef8ee 0%, #fef3c7 60%, #fed7aa 100%)",
            }}
          >
            {/* Pill Senyum di Balik Masker */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#d97706",
                borderRadius: "9999px",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(217, 119, 6, 0.3)",
                zIndex: 20,
              }}
            >
              😊 SENYUM YANG TERBACA DARI MATA
            </div>

            {/* Card Binar Mata */}
            <div
              style={{
                position: "absolute",
                top: 220,
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#ffffff",
                border: "2px solid #f59e0b",
                borderRadius: "16px",
                padding: "16px 28px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(245, 158, 11, 0.2)",
                zIndex: 10,
              }}
            >
              <div style={{ fontSize: "24px", fontWeight: 900, color: "#92400e" }}>
                ANGGUKAN HORMAT & BINAR MATA TULUS
              </div>
              <div style={{ fontSize: "16px", color: "#b45309", marginTop: 4 }}>
                Masker Menutup Bibir, Tapi Tak Pernah Mampu Menutup Ketulusan
              </div>
            </div>

            {/* Aspal Jalan */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "38%",
                backgroundColor: "#334155",
                borderTop: "6px solid #1e293b",
              }}
            />

            {/* Dua Pengendara Saling Memberi Jempol & Mengangguk */}
            <div style={{ position: "absolute", bottom: "21%", left: "28%", zIndex: 10 }}>
              <DedaunCharacter role="pengendara_motor" facing="right" scale={1.05} action="proud" />
            </div>

            <div style={{ position: "absolute", bottom: "21%", right: "28%", zIndex: 10 }}>
              <DedaunCharacter role="bapak_motor" facing="left" scale={1.05} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 7 (2117 - 2460 frames / 70.6 - 82.0s)                        */}
        {/* Makna & Pesan Reflektif Dedaun Sore / Negeri Dongeng               */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={343}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #fef8ee 0%, #fef3c7 60%, #fed7aa 100%)",
            }}
          >
            {/* Pill Refleksi Dedaun Sore */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#15803d",
                borderRadius: "9999px",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(21, 128, 61, 0.3)",
                zIndex: 20,
              }}
            >
              🕊️ PESAN NEGERI DONGENG
            </div>

            {/* Pesan Moral Hangat */}
            <div
              style={{
                position: "absolute",
                top: 220,
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#ffffff",
                border: "2px solid #84cc16",
                borderRadius: "16px",
                padding: "20px 32px",
                textAlign: "center",
                boxShadow: "0 8px 25px rgba(132, 204, 22, 0.25)",
                zIndex: 10,
                maxWidth: "880px",
              }}
            >
              <div style={{ fontSize: "25px", fontWeight: 900, color: "#3f6212" }}>
                KITA TIDAK PERNAH SENDIRIAN DI JALANAN
              </div>
              <div
                style={{
                  fontSize: "17px",
                  color: "#4d7c0f",
                  marginTop: 8,
                  lineHeight: "1.4",
                  fontWeight: 600,
                }}
              >
                Lampu merah mungkin menghentikan roda kendaraan kita sejenak,
                tapi di sanalah empati dan kehangatan manusia saling menyapa.
              </div>
            </div>

            {/* Aspal Jalan */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "38%",
                backgroundColor: "#334155",
                borderTop: "6px solid #1e293b",
              }}
            />

            {/* Warga Jalanan Berdampingan Harmonis */}
            <div style={{ position: "absolute", bottom: "21%", left: "15%", zIndex: 10 }}>
              <DedaunCharacter role="pengendara_motor" facing="right" scale={1.05} action="proud" />
            </div>

            <div style={{ position: "absolute", bottom: "21%", left: "50%", transform: "translateX(-50%)", zIndex: 10 }}>
              <DedaunCharacter role="bapak_motor" facing="right" scale={1.05} action="idle" />
            </div>

            <div style={{ position: "absolute", bottom: "21%", right: "15%", zIndex: 10 }}>
              <DedaunCharacter role="sopir_angkot" facing="left" scale={1.05} action="proud" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>
      </Series>

      {/* 4. Subtitle Dedaun Sore / Poppins Hangat di Sepertiga Bawah */}
      <DedaunSubtitle words={SUBTITLE_WORDS} top="85%" fontSize={46} />

      {/* 5. Watermark Kapsul Pojok Kanan Atas Preset Negeri Dongeng */}
      <Watermark preset="negeri_dongeng" />
    </AbsoluteFill>
  );
};

