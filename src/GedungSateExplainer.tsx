import React from "react";
import {
  AbsoluteFill,
  Audio,
  Series,
  staticFile,
  useCurrentFrame,
  interpolate,
} from "remotion";
import {
  CoverBadge,
  KineticSubtitle,
  KineticWord,
  OutroCTA,
  ParchmentBg,
  SpeedLines,
  Stickman,
  Watermark,
} from "./components/timeforge";
import subtitlesData from "../content/gedung-sate/kinetic_subtitles.json";

export const DURATION_IN_FRAMES = 2940; // 98.0s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: KineticWord[] = subtitlesData.phrases;

// ============================================================================
// 1. SHOT 1: ANIMASI NGEBANGUN GEDUNG SATE AKTIF DARI TANAH 1920
//    (Progressive Construction: Galian Pondasi -> Dinding & Jendela Lengkung ->
//     Menara Naik -> Derek Kayu Pasang Atap Meru -> Tiang Tusuk Sate Menancap)
// ============================================================================
const AnimasiNgebangunGedungSate2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();

  // Fase 0: Frame 0 - 90 -> Pondasi Batu Kali Andesit ditata di galian tanah
  const foundationProgress = Math.min(1, Math.max(0, frame / 75));

  // Fase 1: Frame 75 - 240 -> Dinding Sayap & Deretan Jendela Lengkung Terangkat
  const wallHeightProgress = Math.min(1, Math.max(0, (frame - 75) / 145));

  // Fase 2: Frame 220 - 360 -> Portico Depan & Menara Pusat Tingkat 1-2 Bertumbuh
  const towerProgress = Math.min(1, Math.max(0, (frame - 220) / 120));

  // Fase 3: Frame 340 - 460 -> Derek Kayu Mengerek & Menurunkan Atap Tumpang Sirap Meru Bali
  const roofDrop = interpolate(frame, [340, 440], [-200, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const roofOpacity = Math.min(1, Math.max(0, (frame - 330) / 30));

  // Fase 4: Frame 440 - 530 -> Derek Menurunkan Tiang Tusuk Sate 6 Bulatan Emas
  const sateDrop = interpolate(frame, [440, 520], [-260, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sateOpacity = Math.min(1, Math.max(0, (frame - 430) / 20));

  // Impact saat tiang menancap di kubah menara (frame 520+)
  const isImpact = frame >= 520;
  const impactShake = isImpact ? Math.sin((frame - 520) * 0.8) * Math.max(0, 1 - (frame - 520) / 25) * 6 : 0;
  const shockwaveRadius = isImpact ? Math.min(90, (frame - 520) * 4) : 0;
  const shockwaveOpacity = isImpact ? Math.max(0, 1 - (frame - 520) / 25) : 0;

  // Gerakan derek kayu zaman 1920 & tali seling katrol
  const craneArmAngle = Math.sin(frame * 0.08) * 3;
  const cableSway = Math.sin(frame * 0.15) * 4;

  // Pekerja dorong gerobak material di halaman bawah
  const cartX = ((frame * 2.5) % 800) - 100;

  // Status fase teks untuk HUD teknis
  let currentPhaseLabel = "FASE 1: PELETAKAN BATU KALI & PONDASI (27 JULI 1920)";
  let progressPct = Math.round(foundationProgress * 25);
  if (frame >= 75 && frame < 220) {
    currentPhaseLabel = "FASE 2: STRUKTUR DINDING & JENDELA LENGKUNG EROPA";
    progressPct = 25 + Math.round(wallHeightProgress * 30);
  } else if (frame >= 220 && frame < 340) {
    currentPhaseLabel = "FASE 3: PENDIRIAN MENARA PUSAT & PORTICO PILAR";
    progressPct = 55 + Math.round(towerProgress * 25);
  } else if (frame >= 340 && frame < 520) {
    currentPhaseLabel = "FASE 4: DEREK MANUAL PASANG ATAP MERU & TUSUK SATE";
    progressPct = 80 + Math.round(((frame - 340) / 180) * 18);
  } else if (frame >= 520) {
    currentPhaseLabel = "SELESAI: GOUVERNEMENTSBEDRIJVEN 1920 (MAHAKARYA GERBER)";
    progressPct = 100;
  }

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(15,23,42,0.6))",
        transform: `translateY(${impactShake}px)`,
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="skyGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="60%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>

          <linearGradient id="wallTexture" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>

          <linearGradient id="roofDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <linearGradient id="grassField" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#15803d" />
            <stop offset="100%" stopColor="#166534" />
          </linearGradient>

          {/* Mask Dinding Bertumbuh Naik */}
          <clipPath id="wallGrowthClip">
            <rect
              x="0"
              y={310 - 150 * wallHeightProgress}
              width="660"
              height={150 * wallHeightProgress + 10}
            />
          </clipPath>

          {/* Mask Menara Bertumbuh Naik */}
          <clipPath id="towerGrowthClip">
            <rect
              x="270"
              y={140 - 140 * towerProgress}
              width="120"
              height={140 * towerProgress + 10}
            />
          </clipPath>
        </defs>

        {/* Latar Langit Bandung Cerah */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#skyGrad1)" stroke="#0f172a" strokeWidth="4" />

        {/* Siluet Gunung Tangkuban Parahu di Kejauhan */}
        <path d="M 40 330 Q 240 220 430 260 Q 620 230 820 330 Z" fill="#60a5fa" opacity="0.4" />

        {/* Awan-awan Putih di Langit */}
        <ellipse cx="180" cy="110" rx="75" ry="22" fill="#ffffff" opacity="0.85" />
        <ellipse cx="230" cy="95" rx="45" ry="20" fill="#ffffff" opacity="0.9" />
        <ellipse cx="680" cy="120" rx="85" ry="25" fill="#ffffff" opacity="0.8" />

        {/* Grid Garis Konstruksi Arsitektur (CAD Grid Overlay) */}
        <g opacity="0.15">
          {Array.from({ length: 15 }).map((_, i) => (
            <line key={`grid-h-${i}`} x1="10" y1={40 + i * 40} x2="850" y2={40 + i * 40} stroke="#0284c7" strokeWidth="1" strokeDasharray="4 4" />
          ))}
          {Array.from({ length: 21 }).map((_, i) => (
            <line key={`grid-v-${i}`} x1={40 + i * 40} y1="10" x2={40 + i * 40} y2="630" stroke="#0284c7" strokeWidth="1" strokeDasharray="4 4" />
          ))}
        </g>

        {/* Halaman Rumput Hijau */}
        <rect x="10" y="470" width="840" height="160" rx="14" fill="url(#grassField)" stroke="#14532d" strokeWidth="2" />

        {/* ================================================================ */}
        {/* GEDUNG SATE KELOMPOK KONSTRUKSI AKTIF                           */}
        {/* ================================================================ */}
        <g transform="translate(100, 160)">
          {/* FASE 0: Pondasi Batu Kali Andesit Galian Bawah */}
          <g opacity={foundationProgress}>
            <rect x="-10" y="280" width="680" height="30" fill="#334155" stroke="#1e293b" strokeWidth="2" />
            {/* Deretan Batu Kali Andesit Tertata */}
            {Array.from({ length: 22 }).map((_, i) => (
              <circle
                key={`batu-${i}`}
                cx={5 + i * 30}
                cy={295 + (i % 2 === 0 ? -2 : 3)}
                r={12}
                fill={i % 3 === 0 ? "#475569" : i % 2 === 0 ? "#334155" : "#1e293b"}
                stroke="#0f172a"
                strokeWidth="1.5"
              />
            ))}
          </g>

          {/* FASE 1: Dinding Sayap Utama (Bertumbuh Naik dengan clipPath) */}
          <g clipPath="url(#wallGrowthClip)">
            {/* Dinding Utama */}
            <rect x="0" y="160" width="660" height="150" fill="url(#wallTexture)" stroke="#334155" strokeWidth="3" />
            {/* Garis-garis Blok Batu Andesit */}
            <line x1="0" y1="210" x2="660" y2="210" stroke="#cbd5e1" strokeWidth="1.5" />
            <line x1="0" y1="260" x2="660" y2="260" stroke="#cbd5e1" strokeWidth="1.5" />

            {/* Jendela Sayap Kiri (Renaissance Arch) */}
            {Array.from({ length: 6 }).map((_, i) => (
              <g key={`win-l-${i}`} transform={`translate(${25 + i * 40}, 180)`}>
                <rect x="0" y="10" width="22" height="40" rx="2" fill="#1e293b" />
                <path d="M 0 10 Q 11 -2 22 10 Z" fill="#1e293b" />
                <line x1="11" y1="0" x2="11" y2="50" stroke="#f8fafc" strokeWidth="1.5" />
                <line x1="0" y1="25" x2="22" y2="25" stroke="#f8fafc" strokeWidth="1.5" />
              </g>
            ))}

            {/* Jendela Sayap Kanan (Renaissance Arch) */}
            {Array.from({ length: 6 }).map((_, i) => (
              <g key={`win-r-${i}`} transform={`translate(${395 + i * 40}, 180)`}>
                <rect x="0" y="10" width="22" height="40" rx="2" fill="#1e293b" />
                <path d="M 0 10 Q 11 -2 22 10 Z" fill="#1e293b" />
                <line x1="11" y1="0" x2="11" y2="50" stroke="#f8fafc" strokeWidth="1.5" />
                <line x1="0" y1="25" x2="22" y2="25" stroke="#f8fafc" strokeWidth="1.5" />
              </g>
            ))}
          </g>

          {/* FASE 2: Portico Depan & Menara Pusat */}
          {/* Portico Tengah Berpilar */}
          <g opacity={towerProgress}>
            <rect x="270" y="140" width="120" height="170" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
            <line x1="285" y1="140" x2="285" y2="310" stroke="#64748b" strokeWidth="6" />
            <line x1="310" y1="140" x2="310" y2="310" stroke="#64748b" strokeWidth="6" />
            <line x1="350" y1="140" x2="350" y2="310" stroke="#64748b" strokeWidth="6" />
            <line x1="375" y1="140" x2="375" y2="310" stroke="#64748b" strokeWidth="6" />
            <path d="M 315 250 Q 330 230 345 250 L 345 310 L 315 310 Z" fill="#0f172a" />
          </g>

          {/* Menara Pusat Bertingkat */}
          <g clipPath="url(#towerGrowthClip)">
            {/* Badan Menara Tingkat 1 */}
            <rect x="280" y="60" width="100" height="80" fill="url(#wallTexture)" stroke="#334155" strokeWidth="2.5" />
            <rect x="315" y="80" width="30" height="45" rx="15" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
            {/* Badan Menara Tingkat 2 */}
            <rect x="295" y="15" width="70" height="30" fill="url(#wallTexture)" stroke="#334155" strokeWidth="2" />
          </g>

          {/* FASE 3: Atap Tumpang Sirap Meru Bali yang Diturunkan Derek */}
          <g
            transform={`translate(0, ${roofDrop})`}
            opacity={roofOpacity}
          >
            {/* Atap Tumpang Tingkat 1 */}
            <polygon points="260,60 400,60 380,42 280,42" fill="url(#roofDark)" stroke="#0f172a" strokeWidth="2.5" />
            {/* Atap Tumpang Tingkat 2 (Khas Pura Meru) */}
            <polygon points="275,18 385,18 365,0 295,0" fill="url(#roofDark)" stroke="#0f172a" strokeWidth="2.5" />
            {/* Kubah Mahkota Candi / Stupa Borobudur */}
            <ellipse cx="330" cy="-6" rx="28" ry="10" fill="#475569" stroke="#0f172a" strokeWidth="2" />
            <path d="M 310 -6 Q 330 -22 350 -6 Z" fill="#334155" stroke="#0f172a" strokeWidth="2" />
          </g>

          {/* FASE 4: Tiang Penangkal Petir 6 Bulatan Tusuk Sate Meluncur Turun */}
          <g
            transform={`translate(0, ${sateDrop})`}
            opacity={sateOpacity}
          >
            {/* Tiang Penangkal Petir Tembaga */}
            <line x1="330" y1="-22" x2="330" y2="-95" stroke="#f59e0b" strokeWidth="5" />
            <line x1="330" y1="-95" x2="330" y2="-125" stroke="#fef08a" strokeWidth="3" />

            {/* 6 Bulatan Emas */}
            {Array.from({ length: 6 }).map((_, i) => (
              <g key={`sate-drop-${i}`} transform={`translate(330, ${-32 - i * 10})`}>
                <circle cx="0" cy="0" r="7" fill="#facc15" stroke="#78350f" strokeWidth="1.5" />
                <circle cx="-2" cy="-2" r="2" fill="#ffffff" opacity="0.9" />
              </g>
            ))}
            <polygon points="330,-132 327,-123 333,-123" fill="#ffffff" />
          </g>

          {/* Efek Impact Shockwave saat Tiang Menancap */}
          {isImpact && shockwaveRadius > 0 && (
            <g transform="translate(330, -6)" opacity={shockwaveOpacity}>
              <circle cx="0" cy="0" r={shockwaveRadius} fill="none" stroke="#facc15" strokeWidth="4" />
              <circle cx="0" cy="0" r={shockwaveRadius * 0.6} fill="none" stroke="#ffffff" strokeWidth="2" />
              {/* Partikel Spark Emas */}
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = (i * Math.PI) / 4;
                const dist = shockwaveRadius * 0.8;
                return (
                  <circle
                    key={`spark-${i}`}
                    cx={Math.cos(angle) * dist}
                    cy={Math.sin(angle) * dist}
                    r={3}
                    fill="#fef08a"
                  />
                );
              })}
            </g>
          )}

          {/* ============================================================== */}
          {/* DEREK KAYU KUNO ERA 1920 & TALI SELING (WOODEN CRANE DERRICK)  */}
          {/* ============================================================== */}
          {frame < 540 && (
            <g transform={`translate(530, -70) rotate(${craneArmAngle}, 0, 220)`}>
              {/* Tiang Derek Kayu Vertikal */}
              <line x1="0" y1="220" x2="0" y2="40" stroke="#78350f" strokeWidth="12" strokeLinecap="round" />
              {/* Lengan Derek Boom Miring */}
              <line x1="0" y1="200" x2="-200" y2="30" stroke="#92400e" strokeWidth="9" strokeLinecap="round" />
              {/* Tali Seling Baja Derek */}
              <line x1="0" y1="40" x2="-200" y2="30" stroke="#cbd5e1" strokeWidth="2.5" />
              {/* Tali Derek Menjuntai ke Beban */}
              <line
                x1="-200"
                y1="30"
                x2={-200 + cableSway}
                y2={frame < 440 ? 110 : 80}
                stroke="#cbd5e1"
                strokeWidth="2.5"
                strokeDasharray="4 2"
              />
              {/* Hook Derek */}
              <circle cx={-200 + cableSway} cy={frame < 440 ? 110 : 80} r="7" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />
            </g>
          )}

          {/* Perancah Bambu (Scaffolding) Zaman Hindia Belanda di Sayap Kiri */}
          {frame < 480 && (
            <g transform="translate(40, 160)" opacity="0.8">
              {/* Tiang Bambu Vertikal */}
              <line x1="0" y1="0" x2="0" y2="140" stroke="#ca8a04" strokeWidth="3" />
              <line x1="40" y1="0" x2="40" y2="140" stroke="#ca8a04" strokeWidth="3" />
              <line x1="80" y1="0" x2="80" y2="140" stroke="#ca8a04" strokeWidth="3" />
              {/* Palang Horisontal */}
              <line x1="-10" y1="40" x2="90" y2="40" stroke="#a16207" strokeWidth="2.5" />
              <line x1="-10" y1="90" x2="90" y2="90" stroke="#a16207" strokeWidth="2.5" />
              {/* Palang Silang */}
              <line x1="0" y1="40" x2="40" y2="90" stroke="#ca8a04" strokeWidth="1.5" />
              <line x1="40" y1="40" x2="0" y2="90" stroke="#ca8a04" strokeWidth="1.5" />
            </g>
          )}
        </g>

        {/* Gerobak Dorong Siluet Material Pasir & Batu Zaman 1920 di Halaman Depan */}
        {frame < 460 && (
          <g transform={`translate(${cartX}, 475)`} opacity="0.85">
            {/* Roda Gerobak */}
            <circle cx="20" cy="15" r="9" fill="#78350f" stroke="#0f172a" strokeWidth="2" />
            {/* Badan Gerobak & Tumpukan Batu */}
            <polygon points="5,8 35,8 45,-2 -5,-2" fill="#92400e" stroke="#451a03" strokeWidth="1.5" />
            <ellipse cx="20" cy="-4" rx="16" ry="6" fill="#64748b" />
            {/* Pegangan Gerobak */}
            <line x1="35" y1="5" x2="55" y2="-6" stroke="#78350f" strokeWidth="2.5" />
            {/* Siluet Pekerja Mendorong */}
            <circle cx="65" cy="-14" r="5" fill="#0f172a" />
            <line x1="65" y1="-9" x2="60" y2="8" stroke="#0f172a" strokeWidth="2.5" />
            <line x1="60" y1="-2" x2="52" y2="-5" stroke="#0f172a" strokeWidth="2" />
          </g>
        )}

        {/* Kolam Air Mancur Bundar Depan (Muncul setelah gedung terbangun) */}
        {frame > 380 && (
          <g transform="translate(430, 520)" opacity={Math.min(1, (frame - 380) / 40)}>
            <ellipse cx="0" cy="0" rx="110" ry="28" fill="#38bdf8" stroke="#f8fafc" strokeWidth="3" />
            <ellipse cx="0" cy="-4" rx="95" ry="20" fill="#0284c7" />
            <path
              d={`M 0 -8 Q -15 ${-35 + Math.sin(frame * 0.2) * 5} -30 -10 Q 0 ${-50 - Math.sin(frame * 0.2) * 5} 0 -8 Q 15 ${-35 + Math.sin(frame * 0.2) * 5} 30 -10 Z`}
              fill="#e0f2fe"
              opacity="0.85"
            />
          </g>
        )}

        {/* ================================================================ */}
        {/* HUD PANEL: STATUS KONSTRUKSI DINAMIS ERA 1920                   */}
        {/* ================================================================ */}
        <g transform="translate(35, 30)">
          <rect x="0" y="0" width="370" height="92" rx="12" fill="#090d16" stroke="#f59e0b" strokeWidth="2.5" opacity="0.95" />
          <circle cx="22" cy="24" r="8" fill="#22c55e" />
          <text x="38" y="28" fill="#facc15" fontSize="13" fontWeight="900" letterSpacing="0.5">
            LOG KONSTRUKSI AKTIF 1920
          </text>
          <text x="22" y="52" fill="#ffffff" fontSize="11.5" fontWeight="800">
            {currentPhaseLabel}
          </text>
          {/* Progress Bar Dinamis */}
          <rect x="22" y="66" width="326" height="12" rx="6" fill="#1e293b" />
          <rect x="22" y="66" width={326 * (progressPct / 100)} height="12" rx="6" fill="#f59e0b" />
          <text x="320" y="64" fill="#38bdf8" fontSize="11" fontWeight="900" textAnchor="end">
            {progressPct}% SELESAI
          </text>
        </g>

        {/* Card Title Bar Bawah */}
        <g transform="translate(70, 555)">
          <rect x="0" y="0" width="720" height="65" rx="12" fill="#090d16" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="360" y="26" fill="#fde047" fontSize="17" fontWeight="900" textAnchor="middle" letterSpacing="0.5">
            GEDUNG SATE: GOUVERNEMENTSBEDRIJVEN (1920)
          </text>
          <text x="360" y="48" fill="#e2e8f0" fontSize="12" fontWeight="700" textAnchor="middle">
            Arsitek Ir. J. Gerber • Peletakan Batu Pertama 27 Juli 1920 • Pusat Pemerintahan Hindia Belanda
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 2. SHOT 2: BEDAH ARSITEKTUR HIBRIDA INDO-EROPA & SIMULASI ALIRAN UDARA
//    (Laser Scanner CAD + Sirkulasi Udara Cross-Ventilation + 3 Poin Sorotan)
// ============================================================================
const BedahHibridaDinamis2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();

  // Garis laser scanning naik turun real-time
  const scanY = 120 + ((Math.sin(frame * 0.06) + 1) / 2) * 360;

  // Aliran udara ventilasi silang dinamis (gelombang sinus partikel angin)
  const windOffset1 = (frame * 6) % 360;
  const windOffset2 = ((frame * 6) + 120) % 360;

  // Sorotan bergantian per fase (600 frame total)
  // 0 - 200: Busur Renaissance Italia
  // 200 - 400: Atap Meru Bali
  // 400 - 600: Stupa Borobudur
  const highlightPhase = Math.floor((frame % 600) / 200);

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(56,189,248,0.4))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="blueprintDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0c1a30" />
            <stop offset="50%" stopColor="#0f2744" />
            <stop offset="100%" stopColor="#071224" />
          </linearGradient>

          <linearGradient id="laserBeam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>

          <radialGradient id="highlightGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Latar Belakang Blueprint CAD */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#blueprintDark)" stroke="#38bdf8" strokeWidth="4" />

        {/* Grid Garis Koordinat Blueprint */}
        <g opacity="0.2">
          {Array.from({ length: 16 }).map((_, i) => (
            <line key={`cad-h-${i}`} x1="10" y1={30 + i * 38} x2="850" y2={30 + i * 38} stroke="#38bdf8" strokeWidth="1" />
          ))}
          {Array.from({ length: 22 }).map((_, i) => (
            <line key={`cad-v-${i}`} x1={30 + i * 38} y1="10" x2={30 + i * 38} y2="630" stroke="#38bdf8" strokeWidth="1" />
          ))}
        </g>

        {/* ================================================================ */}
        {/* SKETSA WIREFRAME CAD GEDUNG SATE                                */}
        {/* ================================================================ */}
        <g transform="translate(100, 160)">
          {/* Sayap Gedung Wireframe */}
          <rect x="0" y="160" width="660" height="150" fill="none" stroke="#60a5fa" strokeWidth="2.5" />
          <line x1="0" y1="230" x2="660" y2="230" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 4" />

          {/* Deretan Jendela Lengkung Sayap Kiri */}
          {Array.from({ length: 6 }).map((_, i) => (
            <g key={`arch-win-l-${i}`} transform={`translate(${25 + i * 40}, 180)`}>
              <rect x="0" y="10" width="22" height="40" rx="2" fill="none" stroke="#7dd3fc" strokeWidth="2" />
              <path d="M 0 10 Q 11 -2 22 10 Z" fill="none" stroke="#7dd3fc" strokeWidth="2" />
            </g>
          ))}

          {/* Deretan Jendela Lengkung Sayap Kanan */}
          {Array.from({ length: 6 }).map((_, i) => (
            <g key={`arch-win-r-${i}`} transform={`translate(${395 + i * 40}, 180)`}>
              <rect x="0" y="10" width="22" height="40" rx="2" fill="none" stroke="#7dd3fc" strokeWidth="2" />
              <path d="M 0 10 Q 11 -2 22 10 Z" fill="none" stroke="#7dd3fc" strokeWidth="2" />
            </g>
          ))}

          {/* Portico Tengah */}
          <rect x="270" y="140" width="120" height="170" fill="none" stroke="#93c5fd" strokeWidth="2.5" />
          <line x1="285" y1="140" x2="285" y2="310" stroke="#93c5fd" strokeWidth="3" />
          <line x1="310" y1="140" x2="310" y2="310" stroke="#93c5fd" strokeWidth="3" />
          <line x1="350" y1="140" x2="350" y2="310" stroke="#93c5fd" strokeWidth="3" />
          <line x1="375" y1="140" x2="375" y2="310" stroke="#93c5fd" strokeWidth="3" />

          {/* Menara Pusat */}
          <rect x="280" y="60" width="100" height="80" fill="none" stroke="#60a5fa" strokeWidth="2" />
          <polygon points="260,60 400,60 380,42 280,42" fill="none" stroke="#facc15" strokeWidth="2.5" />
          <rect x="295" y="15" width="70" height="30" fill="none" stroke="#60a5fa" strokeWidth="2" />
          <polygon points="275,18 385,18 365,0 295,0" fill="none" stroke="#facc15" strokeWidth="2.5" />

          {/* Kubah Stupa Borobudur & Tiang Tusuk Sate */}
          <ellipse cx="330" cy="-6" rx="28" ry="10" fill="none" stroke="#38bdf8" strokeWidth="2" />
          <path d="M 310 -6 Q 330 -22 350 -6 Z" fill="none" stroke="#38bdf8" strokeWidth="2" />
          <line x1="330" y1="-22" x2="330" y2="-125" stroke="#facc15" strokeWidth="3" />
          {Array.from({ length: 6 }).map((_, i) => (
            <circle key={`wire-sate-${i}`} cx="330" cy={-32 - i * 10} r="6" fill="none" stroke="#facc15" strokeWidth="2" />
          ))}

          {/* ============================================================== */}
          {/* SIMULASI ALIRAN ANGIN ALAMI (CROSS-VENTILATION DINGIN TANPA AC)*/}
          {/* ============================================================== */}
          <g>
            {/* Aliran Angin dari Sayap Kiri Menembus Koridor ke Menara */}
            <path
              d={`M -40 230 Q 120 ${210 + Math.sin(frame * 0.1) * 10} 270 230 Q 330 200 330 90 L 330 -10`}
              stroke="#38bdf8"
              strokeWidth="3.5"
              strokeDasharray="16 12"
              strokeDashoffset={-windOffset1}
              fill="none"
              opacity="0.85"
            />
            {/* Aliran Angin dari Sayap Kanan Menembus Koridor */}
            <path
              d={`M 700 230 Q 540 ${250 - Math.sin(frame * 0.1) * 10} 390 230 Q 330 200 330 90 L 330 -10`}
              stroke="#38bdf8"
              strokeWidth="3.5"
              strokeDasharray="16 12"
              strokeDashoffset={windOffset2}
              fill="none"
              opacity="0.85"
            />
            {/* Panah Indikator Udara Dingin Masuk */}
            <text x="-30" y="215" fill="#7dd3fc" fontSize="12" fontWeight="900">
              ANGIN DINGIN 22°C ➔
            </text>
            <text x="690" y="215" fill="#7dd3fc" fontSize="12" fontWeight="900" textAnchor="end">
              ⬅ ANGIN DINGIN 22°C
            </text>
            <text x="330" y="-30" fill="#fde047" fontSize="12" fontWeight="900" textAnchor="middle">
              ▲ UDARA PANAS KELUAR
            </text>
          </g>

          {/* ============================================================== */}
          {/* SPOTLIGHT DINAMIS SESUAI FASE                                  */}
          {/* ============================================================== */}
          {highlightPhase === 0 && (
            <g>
              <ellipse cx="140" cy="205" rx="130" ry="40" fill="url(#highlightGlow)" />
              <line x1="140" y1="205" x2="140" y2="120" stroke="#facc15" strokeWidth="2" strokeDasharray="3 3" />
              <rect x="30" y="80" width="220" height="40" rx="8" fill="#0f172a" stroke="#facc15" strokeWidth="2" />
              <text x="140" y="105" fill="#fde047" fontSize="13" fontWeight="900" textAnchor="middle">
                🏛️ RENAISSANCE ITALIA
              </text>
            </g>
          )}

          {highlightPhase === 1 && (
            <g>
              <ellipse cx="330" cy="30" rx="100" ry="45" fill="url(#highlightGlow)" />
              <line x1="410" y1="30" x2="520" y2="30" stroke="#facc15" strokeWidth="2" strokeDasharray="3 3" />
              <rect x="520" y="10" width="200" height="40" rx="8" fill="#0f172a" stroke="#facc15" strokeWidth="2" />
              <text x="620" y="35" fill="#fde047" fontSize="13" fontWeight="900" textAnchor="middle">
                🏯 PURA MERU BALI
              </text>
            </g>
          )}

          {highlightPhase === 2 && (
            <g>
              <ellipse cx="330" cy="-30" rx="70" ry="50" fill="url(#highlightGlow)" />
              <line x1="330" y1="-80" x2="330" y2="-120" stroke="#facc15" strokeWidth="2" strokeDasharray="3 3" />
              <rect x="210" y="-160" width="240" height="40" rx="8" fill="#0f172a" stroke="#facc15" strokeWidth="2" />
              <text x="330" y="-135" fill="#fde047" fontSize="13" fontWeight="900" textAnchor="middle">
                🪷 MAHKOTA STUPA BOROBUDUR
              </text>
            </g>
          )}
        </g>

        {/* Garis Laser Scanner Real-time */}
        <line x1="20" y1={scanY} x2="840" y2={scanY} stroke="url(#laserBeam)" strokeWidth="4" />
        <line x1="20" y1={scanY} x2="840" y2={scanY} stroke="#ffffff" strokeWidth="1.5" opacity="0.8" />

        {/* HUD Data Sensor CAD Arsitektur */}
        <g transform="translate(35, 30)">
          <rect x="0" y="0" width="310" height="65" rx="10" fill="#090d16" stroke="#38bdf8" strokeWidth="2" opacity="0.9" />
          <text x="15" y="24" fill="#38bdf8" fontSize="12" fontWeight="900">
            RADAR CAD: ANALISIS HIBRIDA INDO-EROPA
          </text>
          <text x="15" y="46" fill="#ffffff" fontSize="11" fontWeight="700">
            Suhu Luar: 31°C ➔ <tspan fill="#4ade80">Suhu Ruang: 23.5°C Alami</tspan>
          </text>
        </g>

        {/* Card Title Bar Bawah */}
        <g transform="translate(70, 545)">
          <rect x="0" y="0" width="720" height="75" rx="14" fill="#090d16" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="360" y="30" fill="#38bdf8" fontSize="18" fontWeight="900" textAnchor="middle" letterSpacing="0.5">
            BEDAH ANATOMI HIBRIDA: EROPA, BALI, & BOROBUDUR
          </text>
          <text x="360" y="55" fill="#e2e8f0" fontSize="12" fontWeight="700" textAnchor="middle">
            Ventilasi Silang Alami Tanpa AC Berpadu Seni Klasik Dunia di Dataran Tinggi Bandung
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. SHOT 3: PERAKITAN TUSUK SATE 6 BULATAN & COUNTER 6 JUTA GULDEN
//    (Animasi Bulatan Meluncur Turun Satu Per Satu + Counter Berputar + Sambaran Petir)
// ============================================================================
const PerakitanTusukSateDinamis2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();

  const ballDrops = [
    { start: 40, end: 80, targetY: 270, gulden: 1000000 },
    { start: 110, end: 150, targetY: 228, gulden: 2000000 },
    { start: 180, end: 220, targetY: 186, gulden: 3000000 },
    { start: 250, end: 290, targetY: 144, gulden: 4000000 },
    { start: 320, end: 360, targetY: 102, gulden: 5000000 },
    { start: 390, end: 430, targetY: 60, gulden: 6000000 },
  ];

  // Hitung jumlah bulatan yang sudah terpasang dan akumulasi nilai Gulden
  let currentGulden = 0;
  ballDrops.forEach((b) => {
    if (frame >= b.end) {
      currentGulden = b.gulden;
    } else if (frame >= b.start && frame < b.end) {
      const p = (frame - b.start) / (b.end - b.start);
      currentGulden = b.gulden - 1000000 + Math.round(p * 1000000);
    }
  });

  // Sambaran Petir Dramatis ke Ujung Penangkal Petir (Frame 480 - 550)
  const isLightning = frame >= 480 && frame <= 550;
  const lightningFlash = isLightning ? Math.sin((frame - 480) * 0.9) * 0.7 + 0.3 : 0;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(245,158,11,0.5))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="nightSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="60%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#0c1020" />
          </linearGradient>

          <radialGradient id="goldImpact" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Latar Belakang Malam Dramatis */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#nightSky)" stroke="#f59e0b" strokeWidth="4" />

        {/* Kilatan Petir di Langit Malam */}
        {isLightning && (
          <path
            d="M 600 20 L 520 150 L 550 160 L 460 300 L 480 310 L 400 450"
            stroke="#fef08a"
            strokeWidth="4"
            fill="none"
            opacity={lightningFlash}
            filter="drop-shadow(0 0 12px #facc15)"
          />
        )}

        {/* ================================================================ */}
        {/* BAGIAN KIRI: TIANG TEMBAGA PENANGKAL PETIR DENGAN 6 BULATAN       */}
        {/* ================================================================ */}
        <g transform="translate(180, 70)">
          {/* Puncak Atap Sirap & Mahkota Stupa Borobudur */}
          <polygon points="-80,470 280,470 180,380 20,380" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
          <path d="M 60 380 Q 100 330 140 380 Z" fill="#475569" stroke="#f59e0b" strokeWidth="3" />

          {/* Tiang Penangkal Petir Menjulang */}
          <line x1="100" y1="350" x2="100" y2="40" stroke="#f59e0b" strokeWidth="10" strokeLinecap="round" />
          <line x1="100" y1="40" x2="100" y2="10" stroke="#fef08a" strokeWidth="5" strokeLinecap="round" />
          <polygon points="100,5 93,18 107,18" fill="#ffffff" />

          {/* Sambaran Petir Menyentuh Pucuk Tiang */}
          {isLightning && (
            <g transform="translate(100, 5)">
              <circle cx="0" cy="0" r="28" fill="url(#goldImpact)" opacity={lightningFlash} />
              <line x1="0" y1="0" x2="0" y2="360" stroke="#67e8f9" strokeWidth="3" opacity={lightningFlash} />
            </g>
          )}

          {/* Animasi Meluncur & Mendarat 6 Bulatan Emas */}
          {ballDrops.map((b, i) => {
            let ballY = -60;
            let isLanded = false;
            let impactEffect = 0;

            if (frame >= b.end) {
              ballY = b.targetY;
              isLanded = true;
              if (frame < b.end + 20) {
                impactEffect = 1 - (frame - b.end) / 20;
              }
            } else if (frame >= b.start) {
              const p = (frame - b.start) / (b.end - b.start);
              ballY = -60 + p * (b.targetY + 60);
            }

            if (frame < b.start) return null;

            return (
              <g key={`ball-anim-${i}`} transform={`translate(100, ${ballY})`}>
                {/* Efek Shockwave saat mendarat di tiang */}
                {impactEffect > 0 && (
                  <circle cx="0" cy="0" r={16 + impactEffect * 30} fill="none" stroke="#fde047" strokeWidth="3" opacity={impactEffect} />
                )}
                {/* Pendar Bola Emas */}
                <circle cx="0" cy="0" r="26" fill="#f59e0b" opacity="0.3" />
                {/* Bola Emas Inti */}
                <circle cx="0" cy="0" r="18" fill="#facc15" stroke="#78350f" strokeWidth="2.5" />
                {/* Motif Kelopak Bunga Melati / Teratai */}
                <path d="M -10 -6 Q 0 -14 10 -6 Q 14 0 10 6 Q 0 14 -10 6 Z" fill="#eab308" />
                <ellipse cx="-6" cy="-6" rx="5" ry="3" fill="#ffffff" opacity="0.9" />

                {/* Garis Penunjuk ke Box Counter Nilai Kanan */}
                {isLanded && (
                  <g>
                    <line x1="22" y1="0" x2="160" y2="0" stroke="#fde047" strokeWidth="2" strokeDasharray="3 3" />
                    <circle cx="160" cy="0" r="4" fill="#fde047" />
                  </g>
                )}
              </g>
            );
          })}
        </g>

        {/* ================================================================ */}
        {/* BAGIAN KANAN: COUNTER BIAYA DINAMIS & INDIKATOR PETIR             */}
        {/* ================================================================ */}
        <g transform="translate(460, 50)">
          {/* Kotak Counter Utama */}
          <rect x="0" y="0" width="360" height="460" rx="18" fill="#090d16" stroke="#f59e0b" strokeWidth="3" />

          {/* Header Counter */}
          <rect x="15" y="15" width="330" height="44" rx="8" fill="#78350f" />
          <text x="180" y="43" fill="#fde047" fontSize="15" fontWeight="900" textAnchor="middle">
            ⚡ PERAKITAN 6 BULATAN GULDEN
          </text>

          {/* Rincian Butir Terpasang */}
          {ballDrops.map((b, i) => {
            const isInstalled = frame >= b.end;
            return (
              <g key={`counter-item-${i}`} transform={`translate(20, ${75 + (5 - i) * 44})`}>
                <rect
                  x="0"
                  y="0"
                  width="320"
                  height="36"
                  rx="6"
                  fill={isInstalled ? "#1e1b4b" : "#1e293b"}
                  stroke={isInstalled ? "#facc15" : "#475569"}
                  strokeWidth={isInstalled ? 2 : 1}
                />
                <circle cx="22" cy="18" r="11" fill={isInstalled ? "#facc15" : "#64748b"} />
                <text x="22" y="22" fill={isInstalled ? "#78350f" : "#ffffff"} fontSize="12" fontWeight="900" textAnchor="middle">
                  {i + 1}
                </text>
                <text x="45" y="23" fill={isInstalled ? "#ffffff" : "#94a3b8"} fontSize="12" fontWeight="800">
                  Bulatan {i + 1}: <tspan fill={isInstalled ? "#fde047" : "#64748b"}>1.000.000 Gulden</tspan>
                </text>
                {isInstalled && (
                  <text x="300" y="23" fill="#4ade80" fontSize="14" fontWeight="900" textAnchor="end">
                    ✓
                  </text>
                )}
              </g>
            );
          })}

          {/* Live Rolling Counter Box */}
          <g transform="translate(20, 350)">
            <rect x="0" y="0" width="320" height="92" rx="12" fill="#78350f" stroke="#fde047" strokeWidth="2.5" />
            <text x="160" y="26" fill="#fef08a" fontSize="13" fontWeight="900" textAnchor="middle">
              TOTAL BIAYA PEMBANGUNAN:
            </text>
            <text x="160" y="58" fill="#ffffff" fontSize="22" fontWeight="900" textAnchor="middle" letterSpacing="0.5">
              {currentGulden.toLocaleString("id-ID")} GULDEN
            </text>
            <text x="160" y="80" fill="#fde047" fontSize="11" fontWeight="700" textAnchor="middle">
              (Setara Triliunan Rupiah Nilai Modern!)
            </text>
          </g>
        </g>

        {/* Card Title Bar Bawah */}
        <g transform="translate(70, 545)">
          <rect x="0" y="0" width="720" height="75" rx="14" fill="#020617" stroke="#f59e0b" strokeWidth="3" />
          <text x="360" y="30" fill="#fde047" fontSize="19" fontWeight="900" textAnchor="middle" letterSpacing="0.5">
            BUKAN SEKADAR TUSUK SATE: SIMBOL 6 JUTA GULDEN!
          </text>
          <text x="360" y="55" fill="#ffffff" fontSize="13" fontWeight="700" textAnchor="middle">
            Enam Ornamen Jambangan Bunga Melati di Puncak Penangkal Petir Abadi Sejak 1920
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 4. SHOT 4: SIMULASI SAMBUNGAN PASAK KAYU JATI & REDAMAN GEMPA SESAR LEMBANG
//    (Zoom-In Mortise & Tenon Joint Mengunci + Uji Gempa Seismik Aktif)
// ============================================================================
const SimulasiPasakGempaDinamis2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();

  // Fase 1: Frame 0 - 140 -> Balok Jati Meluncur Masuk dan Pasak Kayu Mengunci
  const jointSlide = interpolate(frame, [0, 80], [-90, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pegSlide = interpolate(frame, [70, 130], [-120, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fase 2: Frame 140 - 650 -> SIMULASI GEMPA SESAR LEMBANG 6.8 SR
  const isEarthquake = frame >= 140;
  const seismicFrequency = 0.28;
  const seismicIntensity = isEarthquake ? Math.sin((frame - 140) * seismicFrequency) * 8 : 0;
  const woodFlex = isEarthquake ? Math.sin((frame - 140) * seismicFrequency) * 4 : 0;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(120,53,15,0.6))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="earthDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1c0d02" />
            <stop offset="60%" stopColor="#291202" />
            <stop offset="100%" stopColor="#0f0701" />
          </linearGradient>

          <linearGradient id="woodBeam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="50%" stopColor="#92400e" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>

          <linearGradient id="woodPeg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
        </defs>

        {/* Latar Belakang Laboratorium Teknik Seismik */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#earthDark)" stroke="#ea580c" strokeWidth="4" />

        {/* ================================================================ */}
        {/* BAGIAN ATAS: ZOOM-IN MEKANIKAL SAMBUNGAN PASAK KAYU JATI         */}
        {/* ================================================================ */}
        <g transform="translate(60, 40)">
          <rect x="0" y="0" width="740" height="270" rx="16" fill="#0c0702" stroke="#ea580c" strokeWidth="2.5" />
          <text x="25" y="32" fill="#fde047" fontSize="14" fontWeight="900">
            🪵 REKAYASA PASAK MORTISE & TENON (TANPA PAKU BESI)
          </text>

          {/* Balok Horisontal Utama Kayu Jati */}
          <g transform={`translate(80, 95) skewX(${woodFlex * 0.4})`}>
            {/* Balok Kiri dengan Lubang Mortise */}
            <rect x="0" y="0" width="240" height="80" rx="6" fill="url(#woodBeam)" stroke="#451a03" strokeWidth="3" />
            {/* Serat Kayu Jati Alami */}
            <line x1="20" y1="25" x2="220" y2="25" stroke="#b45309" strokeWidth="2.5" strokeDasharray="30 15" />
            <line x1="30" y1="55" x2="210" y2="55" stroke="#b45309" strokeWidth="2.5" strokeDasharray="40 20" />

            {/* Balok Kanan yang Meluncur Masuk (Tenon Joint) */}
            <g transform={`translate(${240 + jointSlide}, 0)`}>
              <rect x="0" y="15" width="110" height="50" rx="3" fill="#b45309" stroke="#451a03" strokeWidth="2" />
              <rect x="110" y="0" width="230" height="80" rx="6" fill="url(#woodBeam)" stroke="#451a03" strokeWidth="3" />
              <line x1="130" y1="25" x2="320" y2="25" stroke="#b45309" strokeWidth="2.5" strokeDasharray="30 15" />
              <line x1="140" y1="55" x2="310" y2="55" stroke="#b45309" strokeWidth="2.5" strokeDasharray="40 20" />
            </g>

            {/* Pasak Silinder Kayu Jati yang Mengunci Lubang (Peg Pin) */}
            <g transform={`translate(265, ${pegSlide})`}>
              <rect x="0" y="-35" width="34" height="150" rx="8" fill="url(#woodPeg)" stroke="#78350f" strokeWidth="3" />
              <text x="17" y="-45" fill="#fef08a" fontSize="13" fontWeight="900" textAnchor="middle">
                PASAK JATI MURNI
              </text>
            </g>

            {/* Vektor Gaya Penahan Gempa (Elastisitas Alami) */}
            {isEarthquake && (
              <g opacity="0.95">
                <line x1="280" y1="40" x2={280 + woodFlex * 9} y2="40" stroke="#22c55e" strokeWidth="4.5" />
                <polygon points={`${280 + woodFlex * 9},34 ${280 + woodFlex * 9 + 10},40 ${280 + woodFlex * 9},46`} fill="#22c55e" />
                <text x="280" y="115" fill="#4ade80" fontSize="13" fontWeight="900" textAnchor="middle">
                  FLEKSIBILITAS ELASTIS MEREDAM GETARAN
                </text>
              </g>
            )}
          </g>
        </g>

        {/* ================================================================ */}
        {/* BAGIAN BAWAH: SIMULASI GEMPA SESAR LEMBANG & PONDASI BATU KALI   */}
        {/* ================================================================ */}
        <g transform={`translate(60, 335)`}>
          <rect x="0" y="0" width="740" height="200" rx="16" fill="#090d16" stroke="#ea580c" strokeWidth="2.5" />

          {/* Indikator Status Seismograf Gempa */}
          <g transform="translate(25, 20)">
            <circle cx="10" cy="10" r="8" fill={isEarthquake ? "#ef4444" : "#22c55e"} />
            <text x="28" y="14" fill="#fde047" fontSize="13" fontWeight="900">
              SIMULATOR SEISMIK: {isEarthquake ? "GEMPA SESAR LEMBANG AKTIF (6.8 SR)" : "STANDBY"}
            </text>
          </g>

          {/* Miniatur Rangka Gedung Sate di Atas Pondasi (Goyang Lentur) */}
          <g transform={`translate(370, 75) skewX(${woodFlex * 0.3})`}>
            {/* Rangka Segitiga Atap Kuda-kuda Kayu Jati */}
            <polygon points="-80,30 80,30 0,-20" fill="none" stroke="#f59e0b" strokeWidth="4" />
            <line x1="0" y1="-20" x2="0" y2="30" stroke="#f59e0b" strokeWidth="3" />
            <line x1="-40" y1="5" x2="0" y2="5" stroke="#f59e0b" strokeWidth="2.5" />
            <line x1="40" y1="5" x2="0" y2="5" stroke="#f59e0b" strokeWidth="2.5" />
            <text x="0" y="-30" fill="#fed7aa" fontSize="11" fontWeight="800" textAnchor="middle">
              RANGKA JATI FLEKSIBEL
            </text>
          </g>

          {/* Lapisan Tanah & Pondasi Batu Kali Andesit yang Bergetar Seismik */}
          <g transform={`translate(${seismicIntensity}, 90)`}>
            {/* Lapisan Pondasi Batu Kali */}
            <rect x="25" y="30" width="690" height="40" fill="#334155" stroke="#1e293b" strokeWidth="2" />
            {Array.from({ length: 22 }).map((_, i) => (
              <circle
                key={`quake-stone-${i}`}
                cx={42 + i * 31}
                cy={50 + (i % 2 === 0 ? -4 : 4)}
                r={13}
                fill={i % 3 === 0 ? "#64748b" : "#475569"}
                stroke="#1e293b"
                strokeWidth="2"
              />
            ))}

            {/* Gelombang Seismik Sinus Merah */}
            {isEarthquake && (
              <path
                d="M 25 85 Q 95 60 165 85 Q 235 110 305 85 Q 375 60 445 85 Q 515 110 585 85 L 715 85"
                stroke="#ef4444"
                strokeWidth="3.5"
                fill="none"
              />
            )}
          </g>

          <text x="370" y="185" fill="#e2e8f0" fontSize="12" fontWeight="700" textAnchor="middle">
            Pondasi Batu Andesit Meredam Pergeseran Tanah • Rangka Kayu Jati Bertahan Tanpa Retak Sejak 1920
          </text>
        </g>

        {/* Card Title Bar Bawah */}
        <g transform="translate(70, 555)">
          <rect x="0" y="0" width="720" height="65" rx="12" fill="#090d16" stroke="#ea580c" strokeWidth="2.5" />
          <text x="360" y="26" fill="#fde047" fontSize="17" fontWeight="900" textAnchor="middle" letterSpacing="0.5">
            PONDASI BATU KALI & RANGKA JATI TANPA PAKU
          </text>
          <text x="360" y="48" fill="#e2e8f0" fontSize="12" fontWeight="700" textAnchor="middle">
            Rekayasa Pasak Kayu Tradisional & Pondasi Masif Menghadapi Gempa Patahan Sesar Lembang
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 5. SHOT 5: RESTORASI & PRESERVASI AKTIF BATU KALI & KAYU JATI
//    (Semprotan Kabut Air Presisi Mengikis Kerak Hitam Polusi 100 Tahun)
// ============================================================================
const PemugaranAktif2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();

  // Garis pembersih bergerak menyapu dari kiri ke kanan (frame 0 - 300)
  const cleanSweepX = interpolate(frame, [20, 260], [120, 720], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Semprotan nozzle kabut air bergetar
  const sprayPulse = Math.sin(frame * 0.4) * 8;
  const waterMistParticles = Array.from({ length: 16 });

  // Persentase kerak terangkat
  const cleanPct = Math.min(99.4, Math.max(12, Math.round((cleanSweepX / 720) * 100)));

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(56,189,248,0.5))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="cleanSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="60%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          {/* Dinding Bersih Andesit */}
          <linearGradient id="cleanStone" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="50%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>

          {/* Dinding Kotor Berkerak Lumut 100 Tahun */}
          <linearGradient id="dirtyStone" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          {/* Gradien Kabut Air Semprotan */}
          <radialGradient id="waterCone" cx="100%" cy="50%" r="100%">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>

          {/* Mask Area Bersih yang Sudah Dilewati Nozzle */}
          <clipPath id="cleanedWallClip">
            <rect x="80" y="90" width={cleanSweepX - 80} height="420" />
          </clipPath>
        </defs>

        {/* Latar Belakang Bengkel Restorasi Cagar Budaya */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#cleanSky)" stroke="#38bdf8" strokeWidth="4" />

        {/* ================================================================ */}
        {/* DINDING BATU ANDESIT ASLI GEDUNG SATE                           */}
        {/* ================================================================ */}
        {/* 1. Sisi Dasar: Dinding Kusam Berkerak Polusi & Lumut Hitam */}
        <g transform="translate(80, 90)">
          <rect x="0" y="0" width="680" height="420" rx="12" fill="url(#dirtyStone)" stroke="#0f172a" strokeWidth="4" />
          {/* Tekstur Batu Kotor Kusam */}
          {Array.from({ length: 7 }).map((_, r) => (
            <line key={`dirty-row-${r}`} x1="0" y1={r * 60} x2="680" y2={r * 60} stroke="#0f172a" strokeWidth="3" />
          ))}
          {/* Noda Kerak Jamur Hitam */}
          <ellipse cx="140" cy="180" rx="60" ry="35" fill="#090d16" opacity="0.6" />
          <ellipse cx="420" cy="240" rx="80" ry="40" fill="#090d16" opacity="0.6" />
          <ellipse cx="580" cy="120" rx="70" ry="45" fill="#090d16" opacity="0.7" />
        </g>

        {/* 2. Sisi Terbersihkan: Ditampilkan Lewat clipPath dinamis */}
        <g clipPath="url(#cleanedWallClip)">
          <g transform="translate(80, 90)">
            <rect x="0" y="0" width="680" height="420" rx="12" fill="url(#cleanStone)" stroke="#38bdf8" strokeWidth="4" />
            {/* Tekstur Batu Andesit Bersih Mengkilap */}
            {Array.from({ length: 7 }).map((_, r) => (
              <line key={`clean-row-${r}`} x1="0" y1={r * 60} x2="680" y2={r * 60} stroke="#64748b" strokeWidth="2.5" />
            ))}
            {/* Pori-pori Batu Sehat */}
            {Array.from({ length: 24 }).map((_, i) => (
              <circle
                key={`clean-dot-${i}`}
                cx={30 + (i * 28) % 640}
                cy={25 + Math.floor(i / 4) * 60}
                r={2}
                fill="#94a3b8"
              />
            ))}
          </g>
        </g>

        {/* Garis Pemisah Laser/Wiper Nozzle Restorasi */}
        <line x1={cleanSweepX} y1="90" x2={cleanSweepX} y2="510" stroke="#38bdf8" strokeWidth="4" />
        <line x1={cleanSweepX} y1="90" x2={cleanSweepX} y2="510" stroke="#ffffff" strokeWidth="1.5" />

        {/* ================================================================ */}
        {/* NOZZLE PENYEMPROT KABUT AIR PRESISI (ATOMIZED WATER MIST SPRAY) */}
        {/* ================================================================ */}
        <g transform={`translate(${cleanSweepX}, ${260 + sprayPulse})`}>
          {/* Lengan Selang Semprotan */}
          <line x1="60" y1="0" x2="0" y2="0" stroke="#94a3b8" strokeWidth="14" strokeLinecap="round" />
          <polygon points="0,-14 0,14 -18,9 -18,-9" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />

          {/* Semburan Kabut Air Presisi ke Kiri */}
          <path
            d="M -18 0 L -140 -80 L -140 80 Z"
            fill="url(#waterCone)"
            opacity="0.65"
          />
          {/* Partikel Titik Air Meluruhkan Kotoran */}
          {waterMistParticles.map((_, i) => {
            const partX = -22 - (i * 7);
            const partY = (i % 2 === 0 ? 1 : -1) * (i * 4.2);
            return (
              <circle key={`water-${i}`} cx={partX} cy={partY} r={2.8} fill="#e0f2fe" opacity="0.85" />
            );
          })}
        </g>

        {/* Label Perbandingan Sebelum & Sesudah */}
        <g transform="translate(110, 115)">
          <rect x="0" y="0" width="180" height="34" rx="8" fill="#090d16" stroke="#22c55e" strokeWidth="2" opacity="0.9" />
          <text x="90" y="22" fill="#4ade80" fontSize="12" fontWeight="900" textAnchor="middle">
            ✨ BATU ANDESIT BERSIH
          </text>
        </g>

        <g transform="translate(560, 115)">
          <rect x="0" y="0" width="180" height="34" rx="8" fill="#090d16" stroke="#ef4444" strokeWidth="2" opacity="0.9" />
          <text x="90" y="22" fill="#f87171" fontSize="12" fontWeight="900" textAnchor="middle">
            ⚠️ KERAK POLUSI 100 THN
          </text>
        </g>

        {/* HUD Data Preservasi Cagar Budaya */}
        <g transform="translate(35, 30)">
          <rect x="0" y="0" width="370" height="48" rx="10" fill="#090d16" stroke="#38bdf8" strokeWidth="2" opacity="0.95" />
          <text x="18" y="22" fill="#38bdf8" fontSize="12" fontWeight="900">
            METODE: ATOMIZED WATER MIST (NON-DESTRUKTIF)
          </text>
          <text x="18" y="38" fill="#fde047" fontSize="11" fontWeight="800">
            Pembersihan: {cleanPct}% • Serat Kayu Jati Terawat Alami
          </text>
        </g>

        {/* Card Title Bar Bawah */}
        <g transform="translate(70, 545)">
          <rect x="0" y="0" width="720" height="75" rx="14" fill="#090d16" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="360" y="30" fill="#38bdf8" fontSize="18" fontWeight="900" textAnchor="middle" letterSpacing="0.5">
            RESTORASI & PRESERVASI CAGAR BUDAYA
          </text>
          <text x="360" y="55" fill="#e2e8f0" fontSize="12" fontWeight="700" textAnchor="middle">
            Perawatan Non-Destruktif Batu Andesit & Proteksi Serat Kayu Jati Abad ke-21
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// KOMPOSISI UTAMA TIMEFORGE: GEDUNG SATE EXPLAINER (2940 FRAMES / 98.0 DETIK)
// ============================================================================
export const GedungSateExplainer: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0d1117",
        fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      }}
      durationInFrames={2888}
    >
      {/* 1. Audio Narasi Voiceover ArdiNeural (94.37 detik) */}
      <Audio src={staticFile("audio/gedung_sate_narasi.mp3")} volume={1.0} />

      {/* 2. Urutan Adegan Cerita Mahakarya Gedung Sate */}
      <Series>
        {/* ================================================================== */}
        {/* SHOT 1: ANIMASI NGEBANGUN GEDUNG SATE DARI NOL (0 - 600f / 20.0s)  */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={600}>
          <AbsoluteFill>
            <ParchmentBg mood="parchment" />
            <SpeedLines intensity={0.4} />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 75,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#0f172a",
                border: "2px solid #f59e0b",
                borderRadius: "9999px",
                color: "#fde047",
                fontWeight: 900,
                fontSize: "16px",
                boxShadow: "0 4px 15px rgba(245,158,11,0.4)",
                zIndex: 20,
              }}
            >
              🏛️ SEJARAH HINDIA BELANDA 1920
            </div>

            {/* Header Title Shot 1 */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#0f172a",
                border: "3px solid #f59e0b",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 24px rgba(15,23,42,0.5)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#facc15", fontFamily: "Impact, sans-serif" }}>
                PUSAT PEMERINTAHAN HINDIA BELANDA 1920
              </div>
              <div style={{ fontSize: "15px", color: "#e2e8f0", fontWeight: 700, marginTop: "4px" }}>
                Rancangan Ir. J. Gerber untuk Rencana Pemindahan Ibu Kota Kolonial ke Bandung
              </div>
            </div>

            {/* Visual Animasi Ngebangun Gedung Sate */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <AnimasiNgebangunGedungSate2D scale={0.96} />
            </div>

            {/* Stickman Arsitek Menjelaskan */}
            <div
              style={{
                position: "absolute",
                bottom: "1%",
                left: "8%",
                zIndex: 30,
              }}
            >
              <Stickman accessory="hard_hat" pose="point_forward" face="confident" scale={0.44} flipX={false} />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 2: BEDAH ARSITEKTUR HIBRIDA INDO-EROPA (600 - 1200f / 20.0s) */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={600}>
          <AbsoluteFill>
            <ParchmentBg mood="spotlight" />
            <SpeedLines intensity={0.5} />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 75,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#082f49",
                border: "2px solid #38bdf8",
                borderRadius: "9999px",
                color: "#7dd3fc",
                fontWeight: 900,
                fontSize: "16px",
                boxShadow: "0 4px 15px rgba(56,189,248,0.4)",
                zIndex: 20,
              }}
            >
              📐 ANATOMI HIBRIDA INDO-EROPA
            </div>

            {/* Header Title Shot 2 */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#0c1a30",
                border: "3px solid #38bdf8",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 24px rgba(12,26,48,0.6)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#38bdf8", fontFamily: "Impact, sans-serif" }}>
                PERPADUAN ARSITEKTUR DUNIA & NUSANTARA
              </div>
              <div style={{ fontSize: "15px", color: "#e0f2fe", fontWeight: 700, marginTop: "4px" }}>
                Renaissance Italia, Atap Pura Meru Bali, & Puncak Stupa Candi Borobudur
              </div>
            </div>

            {/* Visual Bedah Hibrida Dinamis */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <BedahHibridaDinamis2D scale={0.96} />
            </div>

            {/* Stickman Meneliti */}
            <div
              style={{
                position: "absolute",
                bottom: "1%",
                right: "8%",
                zIndex: 30,
              }}
            >
              <Stickman accessory="hard_hat" pose="point_forward" face="determined" scale={0.44} flipX={true} />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 3: PERAKITAN TUSUK SATE 6 JUTA GULDEN (1200 - 1850f / 21.7s)   */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={650}>
          <AbsoluteFill>
            <ParchmentBg mood="parchment" />
            <SpeedLines intensity={0.5} />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 75,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#0f172a",
                border: "2px solid #f59e0b",
                borderRadius: "9999px",
                color: "#fde047",
                fontWeight: 900,
                fontSize: "16px",
                boxShadow: "0 4px 15px rgba(245,158,11,0.4)",
                zIndex: 20,
              }}
            >
              🗡️ MISTERI ORNAMEN TUSUK SATE
            </div>

            {/* Header Title Shot 3 */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#0f172a",
                border: "3px solid #f59e0b",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 24px rgba(15,23,42,0.5)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#facc15", fontFamily: "Impact, sans-serif" }}>
                SIMBOL 6 BULATAN = 6 JUTA GULDEN!
              </div>
              <div style={{ fontSize: "15px", color: "#e2e8f0", fontWeight: 700, marginTop: "4px" }}>
                Ornamen Jambangan Bunga Melati di Puncak Penangkal Petir yang Melegenda
              </div>
            </div>

            {/* Visual Perakitan Tusuk Sate Dinamis */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <PerakitanTusukSateDinamis2D scale={0.96} />
            </div>

            {/* Stickman Terkejut Kagum */}
            <div
              style={{
                position: "absolute",
                bottom: "1%",
                left: "8%",
                zIndex: 30,
              }}
            >
              <Stickman accessory="hard_hat" pose="shocked" face="shocked" scale={0.44} flipX={false} />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 4: SAMBUNGAN PASAK JATI & REDAMAN GEMPA (1850 - 2500f / 21.7s)*/}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={650}>
          <AbsoluteFill>
            <ParchmentBg mood="parchment" />
            <SpeedLines intensity={0.4} />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 75,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#451a03",
                border: "2px solid #ea580c",
                borderRadius: "9999px",
                color: "#fdba74",
                fontWeight: 900,
                fontSize: "16px",
                boxShadow: "0 4px 15px rgba(234,88,12,0.4)",
                zIndex: 20,
              }}
            >
              🪵 STRUKTUR JATI & PONDASI BATU KALI
            </div>

            {/* Header Title Shot 4 */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#0f172a",
                border: "3px solid #ea580c",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 24px rgba(15,23,42,0.5)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#f97316", fontFamily: "Impact, sans-serif" }}>
                PONDASI BATU KALI & RANGKA JATI TANPA PAKU
              </div>
              <div style={{ fontSize: "15px", color: "#fed7aa", fontWeight: 700, marginTop: "4px" }}>
                Pemasangan Tiang di Atap Sirap Curam & Sambungan Pasak Kayu Tahan Gempa
              </div>
            </div>

            {/* Visual Simulasi Pasak & Gempa Dinamis */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <SimulasiPasakGempaDinamis2D scale={0.96} />
            </div>

            {/* Stickman Menjelaskan Teknik */}
            <div
              style={{
                position: "absolute",
                bottom: "1%",
                right: "8%",
                zIndex: 30,
              }}
            >
              <Stickman accessory="hard_hat" pose="point_forward" face="determined" scale={0.44} flipX={true} />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 5: RESTORASI & PRESERVASI AKTIF (2500 - 2800f / 10.0s)        */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={300}>
          <AbsoluteFill>
            <ParchmentBg mood="parchment" />
            <SpeedLines intensity={0.4} />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 75,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#0f172a",
                border: "2px solid #38bdf8",
                borderRadius: "9999px",
                color: "#7dd3fc",
                fontWeight: 900,
                fontSize: "16px",
                boxShadow: "0 4px 15px rgba(56,189,248,0.4)",
                zIndex: 20,
              }}
            >
              🛡️ PELESTARIAN CAGAR BUDAYA MODERN
            </div>

            {/* Header Title Shot 5 */}
            <div
              style={{
                position: "absolute",
                top: 130,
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
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#38bdf8", fontFamily: "Impact, sans-serif" }}>
                RESTORASI & PRESERVASI CAGAR BUDAYA
              </div>
              <div style={{ fontSize: "15px", color: "#e0f2fe", fontWeight: 700, marginTop: "4px" }}>
                Perawatan Non-Destruktif Batu Andesit & Proteksi Serat Kayu Jati Abad ke-21
              </div>
            </div>

            {/* Visual Pemugaran Aktif */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <PemugaranAktif2D scale={0.96} />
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
              <Stickman accessory="hard_hat" pose="proud" face="confident" scale={0.44} flipX={false} />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 6: OUTRO CTA TIMEFORGE (2800 - 2940f / 4.7s)                  */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={140}>
          <AbsoluteFill>
            <ParchmentBg mood="parchment" />
            <SpeedLines intensity={0.6} />

            <OutroCTA
              categoryLabel="MAHAKARYA ARSITEKTUR INDONESIA 🏛️"
              headingWhite="MAHAKARYA ARSITEKTUR"
              headingGold="MANA LAGI?"
              commentUser="@kamu"
              commentText="LAWANG SEWU / MONAS MIN!"
              bottomBannerText="TULIS DI KOLOM KOMENTAR 👇"
              centerY={340}
              showButtons={true}
              showRadar={false}
            />

            {/* Miniatur Gedung Sate di Outro Bawah */}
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
              <AnimasiNgebangunGedungSate2D scale={0.62} />
            </div>
          </AbsoluteFill>
        </Series.Sequence>
      </Series>

      {/* 3. Subtitle Kinetic Punchy All-Caps di Area Dada */}
      <KineticSubtitle words={SUBTITLE_WORDS} top="58%" fontSize={52} />

      {/* 4. Watermark Preset The Architales Pojok Kanan Atas */}
      <Watermark preset="architales" />

      {/* 5. CoverBadge Pembuka Video TimeForge Detik 0 (IG Safe Zone Thumbnail) */}
      <CoverBadge
        label="MAHAKARYA ARSITEKTUR INDONESIA 🏛️"
        title="MISTERI 6 JUTA GULDEN GEDUNG SATE!"
        accentColor="#ea580c"
        panelColor="#090d16"
        hideAt={65}
      />
    </AbsoluteFill>
  );
};
