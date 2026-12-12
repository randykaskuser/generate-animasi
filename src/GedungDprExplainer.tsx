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
  CoverBadge,
  KineticSubtitle,
  KineticWord,
  SpeedLines,
  Stickman,
  Watermark,
} from "./components/timeforge";
import kineticSubtitlesData from "../content/gedung-dpr/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 2112; // 70.4s @ 30 FPS

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// KOMPONEN ARSITEKTUR REAL-LIFE: GEDUNG NUSANTARA (KURA-KURA) & TOWER DPR
// ============================================================================
const RealLifeGedungDprComplex: React.FC<{
  showShield?: boolean;
  sunsetMode?: boolean;
}> = ({ showShield = false, sunsetMode = false }) => {
  const frame = useCurrentFrame();
  const fountainJet = Math.sin(frame * 0.35) * 6;
  const flagWave = Math.sin(frame * 0.25) * 5;

  return (
    <svg viewBox="0 0 1080 680" width="100%" height="100%">
      <defs>
        {/* Warna Asli Kubah Tembaga Patina Hijau Toska Gedung Nusantara */}
        <linearGradient id="patinaDomeLeft" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#43b5a0" />
          <stop offset="45%" stopColor="#2d9a86" />
          <stop offset="85%" stopColor="#1b6b5c" />
          <stop offset="100%" stopColor="#0f4c41" />
        </linearGradient>
        <linearGradient id="patinaDomeRight" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#34a892" />
          <stop offset="50%" stopColor="#218371" />
          <stop offset="100%" stopColor="#0d4238" />
        </linearGradient>
        <linearGradient id="glassTower" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="50%" stopColor="#334155" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <radialGradient id="acousticAura" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
          <stop offset="75%" stopColor="#10b981" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ================================================================== */}
      {/* 1. GEDUNG NUSANTARA I (MENARA 24 LANTAI DI SISI KANAN BELAKANG)    */}
      {/* ================================================================== */}
      <g transform="translate(760, 70)">
        {/* Struktur Utama Tower 24 Lantai */}
        <rect x="0" y="0" width="175" height="440" rx="4" fill="url(#glassTower)" stroke="#94a3b8" strokeWidth="3" />
        {/* Kolom Kisi Vertikal Putih Khas Gedung Nusantara I */}
        {Array.from({ length: 8 }).map((_, c) => (
          <line key={`tcol-${c}`} x1={18 + c * 20} y1="6" x2={18 + c * 20} y2="434" stroke="#cbd5e1" strokeWidth="3" opacity="0.7" />
        ))}
        {/* Garis Lantai Horizontal (24 Lantai) */}
        {Array.from({ length: 22 }).map((_, r) => (
          <line key={`trow-${r}`} x1="6" y1={18 + r * 19} x2="169" y2={18 + r * 19} stroke="#0f172a" strokeWidth="2.5" opacity="0.65" />
        ))}
        {/* Puncak Helipad & Antena Menara */}
        <rect x="25" y="-14" width="125" height="14" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
        <line x1="87" y1="-14" x2="87" y2="-48" stroke="#e2e8f0" strokeWidth="3" />
        <circle cx="87" cy="-50" r="4" fill="#ef4444" />
      </g>

      {/* ================================================================== */}
      {/* 2. GEDUNG NUSANTARA II/III (SAYAP KIRI BELAKANG)                   */}
      {/* ================================================================== */}
      <g transform="translate(95, 290)">
        <rect x="0" y="0" width="190" height="210" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="2.5" />
        {Array.from({ length: 6 }).map((_, r) => (
          <rect key={`wleft-${r}`} x="12" y={18 + r * 30} width="166" height="14" fill="#0f172a" opacity="0.6" />
        ))}
      </g>

      {/* ================================================================== */}
      {/* 3. GEDUNG NUSANTARA UTAMA (KUBAH DUA SAYap PELANA HIPERBOLIK)       */}
      {/* ================================================================== */}
      {showShield && (
        <ellipse cx="510" cy="360" rx="430" ry="220" fill="url(#acousticAura)" stroke="#34d399" strokeWidth="3" strokeDasharray="14 8" />
      )}

      <g transform="translate(150, 175)">
        {/* Sayap Kubah Kiri (Melengkung Pelana ke Atas Kiri) */}
        <path
          d="M 10 250 Q 110 35 352 105 L 352 265 L 10 265 Z"
          fill="url(#patinaDomeLeft)"
          stroke="#0d4238"
          strokeWidth="4"
        />
        {/* Sayap Kubah Kanan (Melengkung Pelana ke Atas Kanan) */}
        <path
          d="M 710 250 Q 610 35 368 105 L 368 265 L 710 265 Z"
          fill="url(#patinaDomeRight)"
          stroke="#0d4238"
          strokeWidth="4"
        />

        {/* Garis-Garis Jahitan Lembaran Tembaga (Copper Seam Ribs) Real-Life */}
        {Array.from({ length: 7 }).map((_, i) => {
          const xLeft = 50 + i * 45;
          const yTopLeft = 225 - Math.sin(((i + 1) / 8) * Math.PI) * 115;
          const xRight = 670 - i * 45;
          return (
            <g key={`seam-${i}`} opacity="0.55">
              <line x1={xLeft} y1={yTopLeft} x2={xLeft + 12} y2="262" stroke="#06372e" strokeWidth="2.5" />
              <line x1={xRight} y1={yTopLeft} x2={xRight - 12} y2="262" stroke="#06372e" strokeWidth="2.5" />
            </g>
          );
        })}
        {/* Garis Lengkung Horizontal Panel Tembaga */}
        <path d="M 35 200 Q 180 115 352 148" stroke="#6ee7b7" strokeWidth="2" fill="none" opacity="0.45" />
        <path d="M 685 200 Q 540 115 368 148" stroke="#6ee7b7" strokeWidth="2" fill="none" opacity="0.45" />
        <path d="M 22 232 Q 180 165 352 192" stroke="#06372e" strokeWidth="2.5" fill="none" opacity="0.5" />
        <path d="M 698 232 Q 540 165 368 192" stroke="#06372e" strokeWidth="2.5" fill="none" opacity="0.5" />

        {/* Celah Tengah Vertikal Kaca (Central Skylight Spine Khas Gedung DPR) */}
        <rect x="350" y="102" width="20" height="163" fill="#0f172a" stroke="#e2e8f0" strokeWidth="3" />
        {Array.from({ length: 8 }).map((_, k) => (
          <line key={`sp-${k}`} x1="350" y1={115 + k * 18} x2="370" y2={115 + k * 18} stroke="#38bdf8" strokeWidth="2" />
        ))}

        {/* Fasad Podium Bawah Kubah: Brise-Soleil Kolom Kisi Putih Modernis */}
        <rect x="65" y="262" width="590" height="82" fill="#1e293b" stroke="#e2e8f0" strokeWidth="4" />
        {/* Deretan Kolom Vertikal Putih (Fasad Asli Gedung Nusantara) */}
        {Array.from({ length: 28 }).map((_, c) => (
          <rect key={`fin-${c}`} x={75 + c * 20.5} y="264" width="8" height="78" fill="#f8fafc" />
        ))}
        {/* Kanopi Porte-Cochere & Pintu Utama */}
        <rect x="260" y="295" width="200" height="12" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
        <rect x="295" y="307" width="130" height="37" fill="#090d16" />

        {/* Tangga Agung Monumental Gedung DPR (Grand Staircase) */}
        <polygon points="220,344 500,344 545,395 175,395" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />
        {Array.from({ length: 6 }).map((_, s) => (
          <line key={`step-${s}`} x1={212 - s * 6} y1={352 + s * 7} x2={508 + s * 6} y2={352 + s * 7} stroke="#475569" strokeWidth="2" />
        ))}
        {/* Railing Tangga */}
        <line x1="220" y1="344" x2="175" y2="395" stroke="#f8fafc" strokeWidth="4" />
        <line x1="500" y1="344" x2="545" y2="395" stroke="#f8fafc" strokeWidth="4" />
        <line x1="360" y1="344" x2="360" y2="395" stroke="#f8fafc" strokeWidth="3" />
      </g>

      {/* ================================================================== */}
      {/* 4. PLAZA, KOLAM AIR MANCUR, PATUNG ESTETIK & PEPOHONAN SENAYAN     */}
      {/* ================================================================== */}
      {/* Hamparan Rumput Hijau Kompleks Parlemen */}
      <rect x="0" y="565" width="1080" height="115" fill={sunsetMode ? "#14532d" : "#065f46"} />
      {/* Jalan Protokol Dalam Kompleks */}
      <polygon points="240,565 840,565 960,680 120,680" fill="#475569" stroke="#cbd5e1" strokeWidth="3" />

      {/* Kolam Air Mancur Memanjang di Depan Tangga Agung */}
      <rect x="270" y="582" width="480" height="48" rx="8" fill="#0284c7" stroke="#e2e8f0" strokeWidth="4" />
      <rect x="280" y="588" width="460" height="36" rx="4" fill="#38bdf8" opacity="0.65" />
      {/* Semburan Air Mancur Bergerak Hidup */}
      {Array.from({ length: 9 }).map((_, j) => (
        <g key={`jet-${j}`} transform={`translate(${315 + j * 48}, 605)`}>
          <line x1="0" y1="0" x2="0" y2={-22 - (j % 2 === 0 ? fountainJet : -fountainJet)} stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
          <circle cx="0" cy={-26 - (j % 2 === 0 ? fountainJet : -fountainJet)} r="3.5" fill="#e0f2fe" />
          <ellipse cx="0" cy="2" rx="10" ry="3" fill="#ffffff" opacity="0.7" />
        </g>
      ))}

      {/* Patung Elemen Estetik Tembaga (Ikonik di Plaza DPR) */}
      <g transform="translate(205, 575)">
        <rect x="-18" y="25" width="36" height="18" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 0 25 C -22 5 -10 -25 0 -42 C 12 -25 22 5 0 25 Z" fill="#b45309" stroke="#f59e0b" strokeWidth="2.5" />
        <circle cx="0" cy="-15" r="7" fill="#fde047" />
      </g>

      {/* Tiang Bendera Utama & Merah Putih Berkibar */}
      <g transform="translate(510, 185)">
        <line x1="0" y1="95" x2="0" y2="0" stroke="#f8fafc" strokeWidth="5" />
        <path d={`M 0 4 Q 28 ${4 + flagWave} 56 8 L 56 24 Q 28 ${24 + flagWave} 0 22 Z`} fill="#ef4444" />
        <path d={`M 0 22 Q 28 ${22 + flagWave} 56 24 L 56 40 Q 28 ${40 + flagWave} 0 38 Z`} fill="#ffffff" />
      </g>

      {/* Pepohonan Rindang Kompleks Senayan (Kiri & Kanan) */}
      {[55, 115, 920, 985, 1035].map((tx, idx) => (
        <g key={`tree-${idx}`} transform={`translate(${tx}, 535)`}>
          <rect x="-6" y="10" width="12" height="32" fill="#451a03" />
          <circle cx="0" cy="-5" r="32" fill="#15803d" stroke="#052e16" strokeWidth="3" />
          <circle cx="-14" cy="4" r="22" fill="#166534" />
          <circle cx="14" cy="4" r="22" fill="#16a34a" />
        </g>
      ))}
    </svg>
  );
};

// ============================================================================
// 1. SCENE 1: HOOK — DEMO REAL-LIFE DI JL. GATOT SUBROTO VS KUBAH DPR (0-270f)
// ============================================================================
const Scene1HookDemo: React.FC = () => {
  const frame = useCurrentFrame();

  const wave1 = (frame * 10) % 220;
  const wave2 = ((frame + 55) * 10) % 220;
  const wave3 = ((frame + 110) * 10) % 220;
  const crowdBob = Math.sin(frame * 0.45) * 5;
  const speakerPulse = 1 + Math.sin(frame * 0.8) * 0.05;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0f172a" }}>
      {/* Langit Jakarta Siang Menjelang Sore Mendung */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #1e293b 0%, #334155 28%, #64748b 52%, #1e293b 100%)",
        }}
      />
      <SpeedLines intensity={0.28} />

      {/* ================================================================ */}
      {/* 1. BACKGROUND: KOMPLEKS GEDUNG DPR RI REAL-LIFE (JARAK JAUH)     */}
      {/* ================================================================ */}
      <div style={{ position: "absolute", top: 155, left: 0, right: 0, height: 680, zIndex: 5 }}>
        <RealLifeGedungDprComplex showShield={true} />
      </div>

      {/* Indikator Desibel di Atas Kubah DPR: 32 dB SENYAP */}
      <div style={{ position: "absolute", top: 345, left: "46%", transform: "translateX(-50%)", zIndex: 15 }}>
        <div
          style={{
            backgroundColor: "rgba(6, 78, 59, 0.92)",
            border: "2.5px solid #34d399",
            borderRadius: "9999px",
            padding: "6px 20px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 4px 20px rgba(16,185,129,0.5)",
          }}
        >
          <div style={{ width: 11, height: 11, borderRadius: "50%", backgroundColor: "#34d399" }} />
          <span style={{ fontSize: "15px", fontWeight: 900, color: "#ecfdf5", letterSpacing: "0.8px" }}>
            RUANG PARIPURNA: 32 dB (SENYAP TOTAL 🛡️)
          </span>
        </div>
      </div>

      {/* ================================================================ */}
      {/* 2. MIDGROUND: PAGAR BESI & PILAR BETON ASLI GERBANG DPR SENAYAN  */}
      {/* ================================================================ */}
      <div style={{ position: "absolute", top: 755, left: 0, right: 0, height: 310, zIndex: 16 }}>
        <svg viewBox="0 0 1080 310" width="100%" height="100%">
          {/* Tembok Pondasi Batu/Beton Bawah Pagar */}
          <rect x="0" y="220" width="1080" height="55" fill="#64748b" stroke="#1e293b" strokeWidth="4" />
          {/* Tekstur Sambungan Beton */}
          {Array.from({ length: 12 }).map((_, k) => (
            <line key={`joint-${k}`} x1={k * 90} y1="220" x2={k * 90} y2="275" stroke="#475569" strokeWidth="3" />
          ))}

          {/* Jeruji Pagar Besi Vertikal Hitam-Hijau Tua & Tombak Emas */}
          {Array.from({ length: 54 }).map((_, i) => (
            <g key={`bar-${i}`} transform={`translate(${i * 20 + 6}, 0)`}>
              <line x1="0" y1="45" x2="0" y2="220" stroke="#0f172a" strokeWidth="5.5" />
              <polygon points="0,28 -5,46 5,46" fill="#eab308" stroke="#713f12" strokeWidth="1" />
            </g>
          ))}
          {/* Palang Besi Horizontal Pagar */}
          <rect x="0" y="70" width="1080" height="10" fill="#1e293b" />
          <rect x="0" y="190" width="1080" height="10" fill="#1e293b" />

          {/* Pilar-Pilar Beton Abu-Abu Kokoh Pembagi Segmen Pagar (Khas DPR) */}
          {[40, 290, 790, 1040].map((px, idx) => (
            <g key={`pil-${idx}`} transform={`translate(${px - 22}, 30)`}>
              <rect x="0" y="0" width="44" height="245" fill="#94a3b8" stroke="#1e293b" strokeWidth="4" />
              <rect x="-6" y="-8" width="56" height="14" rx="2" fill="#cbd5e1" stroke="#1e293b" strokeWidth="3" />
              <rect x="8" y="25" width="28" height="180" fill="#64748b" />
            </g>
          ))}

          {/* Pintu Gerbang Besi Geser Utama di Tengah (Tertutup Rapat) */}
          <g transform="translate(312, 42)">
            <rect x="0" y="0" width="456" height="230" fill="rgba(15, 23, 42, 0.35)" stroke="#0f172a" strokeWidth="8" />
            <line x1="228" y1="0" x2="228" y2="230" stroke="#0f172a" strokeWidth="8" />
            <rect x="0" y="95" width="456" height="24" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
            {/* Emblem Lambang DPR di Tengah Gerbang */}
            <circle cx="228" cy="107" r="24" fill="#eab308" stroke="#713f12" strokeWidth="3" />
            <circle cx="228" cy="107" r="14" fill="#713f12" />
          </g>

          {/* Gulungan Kawat Berduri / Razor Wire Berlapis di Puncak Pagar & Depan Gerbang */}
          {Array.from({ length: 24 }).map((_, b) => (
            <ellipse key={`topwire-${b}`} cx={b * 46 + 15} cy="25" rx="28" ry="15" fill="none" stroke="#cbd5e1" strokeWidth="2.5" />
          ))}

          {/* Barikade Beton MCB (Concrete Jersey Barriers) di Depan Gerbang */}
          {Array.from({ length: 6 }).map((_, m) => (
            <g key={`mcb-${m}`} transform={`translate(${265 + m * 92}, 235)`}>
              <polygon points="10,0 78,0 88,45 0,45" fill={m % 2 === 0 ? "#e2e8f0" : "#f97316"} stroke="#1e293b" strokeWidth="3" />
              <rect x="20" y="8" width="48" height="8" fill="#1e293b" opacity="0.3" />
            </g>
          ))}

          {/* Kanstin Trotoar Belang Hitam-Putih Khas Jalan Protokol Jakarta */}
          <g transform="translate(0, 275)">
            <rect x="0" y="0" width="1080" height="16" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2" />
            {Array.from({ length: 27 }).map((_, c) => (
              <rect key={`curb-${c}`} x={c * 40} y="16" width="20" height="18" fill={c % 2 === 0 ? "#0f172a" : "#f8fafc"} stroke="#0f172a" strokeWidth="1.5" />
            ))}
          </g>
        </svg>
      </div>

      {/* ================================================================ */}
      {/* 3. FOREGROUND: JL. GATOT SUBROTO, MOBIL KOMANDO & KERUMUNAN DEMO */}
      {/* ================================================================ */}
      <div style={{ position: "absolute", top: 1050, left: 0, right: 0, bottom: 0, zIndex: 20 }}>
        {/* Aspal Jalan Gatot Subroto */}
        <div style={{ position: "absolute", inset: 0, backgroundColor: "#1e293b" }}>
          {/* Garis Marka Jalan Putih Putus-Putus */}
          <div style={{ position: "absolute", top: 135, left: 0, right: 0, borderTop: "6px dashed rgba(248,250,252,0.35)" }} />

          {/* GELOMBANG SUARA MERAH RAKSASA DARI MOBIL KOMANDO KE PAGAR */}
          <div style={{ position: "absolute", top: -210, left: 140, width: 760, height: 340, pointerEvents: "none", zIndex: 28 }}>
            <svg viewBox="0 0 760 340" width="100%" height="100%">
              {/* 3 Lapis Gelombang Suara Mengarah ke Pagar & Terpecah */}
              <path
                d={`M 160 280 Q ${260 + wave1 * 0.8} ${140 - wave1 * 0.4} ${380 + wave1 * 0.5} ${220 - wave1 * 0.6}`}
                fill="none"
                stroke="#ef4444"
                strokeWidth="7"
                opacity={Math.max(0, 1 - wave1 / 220)}
              />
              <circle cx="210" cy="240" r={35 + wave1} fill="none" stroke="#ef4444" strokeWidth="6" opacity={Math.max(0, 1 - wave1 / 220)} />
              <circle cx="210" cy="240" r={35 + wave2} fill="none" stroke="#f97316" strokeWidth="5" opacity={Math.max(0, 1 - wave2 / 220)} />
              <circle cx="210" cy="240" r={35 + wave3} fill="none" stroke="#facc15" strokeWidth="4" opacity={Math.max(0, 1 - wave3 / 220)} />

              {/* Efek Pantulan / Redaman di Pagar (Suara Mental) */}
              <g transform="translate(380, 55)">
                <rect x="0" y="0" width="350" height="44" rx="8" fill="rgba(127, 29, 29, 0.95)" stroke="#ef4444" strokeWidth="3" />
                <text x="175" y="28" fill="#fef08a" fontSize="18" fontWeight="900" textAnchor="middle">
                  🔊 95 dB TERTAHAN PAGAR & JARAK!
                </text>
              </g>
            </svg>
          </div>

          {/* ============================================================== */}
          {/* MOBIL KOMANDO ORASI (TRUK SOUND SYSTEM DEMO REAL-LIFE DI KIRI) */}
          {/* ============================================================== */}
          <div style={{ position: "absolute", top: 25, left: 15, width: 340, height: 270, zIndex: 26 }}>
            <svg viewBox="0 0 340 270" width="100%" height="100%">
              {/* Bak Belakang & Rangka Besi Panggung Orasi */}
              <rect x="15" y="135" width="195" height="58" rx="4" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
              <line x1="25" y1="45" x2="25" y2="135" stroke="#475569" strokeWidth="6" />
              <line x1="195" y1="45" x2="195" y2="135" stroke="#475569" strokeWidth="6" />
              <line x1="20" y1="45" x2="205" y2="45" stroke="#475569" strokeWidth="6" />

              {/* Tumpukan Speaker Subwoofer Sound System Raksasa (Bergetar) */}
              <g transform={`translate(115, 52) scale(${speakerPulse})`}>
                <rect x="0" y="0" width="72" height="82" rx="4" fill="#090d16" stroke="#475569" strokeWidth="3" />
                <circle cx="22" cy="24" r="13" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                <circle cx="50" cy="24" r="13" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                <circle cx="22" cy="58" r="15" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                <circle cx="50" cy="58" r="15" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                {/* Horn Toa Kembar di Atas Speaker */}
                <polygon points="40,0 85,-22 85,12 40,-4" fill="#e2e8f0" stroke="#0f172a" strokeWidth="3" />
                <polygon points="55,-12 100,-34 100,-2 55,-16" fill="#f8fafc" stroke="#0f172a" strokeWidth="3" />
              </g>

              {/* Kabin Depan Truk Mobil Komando */}
              <path d="M 210 85 L 275 85 L 308 132 L 315 193 L 210 193 Z" fill="#b91c1c" stroke="#0f172a" strokeWidth="4" />
              {/* Kaca Depan Kabin */}
              <polygon points="222,95 270,95 296,130 222,130" fill="#bae6fd" stroke="#0f172a" strokeWidth="3" />
              {/* Lampu Depan */}
              <rect x="303" y="150" width="12" height="20" rx="2" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />

              {/* Spanduk Merah di Samping Bak Mobil Komando */}
              <rect x="18" y="142" width="188" height="44" rx="4" fill="#dc2626" stroke="#fef08a" strokeWidth="2.5" />
              <text x="112" y="162" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle">
                MOBIL KOMANDO
              </text>
              <text x="112" y="179" fill="#fde047" fontSize="11" fontWeight="800" textAnchor="middle">
                SUARA RAKYAT INDONESIA
              </text>

              {/* Roda Truk Kiri & Kanan */}
              <circle cx="75" cy="198" r="32" fill="#090d16" stroke="#334155" strokeWidth="6" />
              <circle cx="75" cy="198" r="14" fill="#94a3b8" />
              <circle cx="262" cy="198" r="32" fill="#090d16" stroke="#334155" strokeWidth="6" />
              <circle cx="262" cy="198" r="14" fill="#94a3b8" />
            </svg>

            {/* Orator Berdiri di Atas Panggung Mobil Komando (Scale Proporsional 0.13) */}
            <div style={{ position: "absolute", top: -65, left: 32, transform: `translateY(${crowdBob}px)` }}>
              <Stickman pose="point_forward" face="determined" accessory="headband" scale={0.13} />
            </div>
          </div>

          {/* ============================================================== */}
          {/* BARISAN TENGAH MASSA AKSI (8 ORANG DEKAT PAGAR, SCALE 0.13)    */}
          {/* ============================================================== */}
          {[
            { left: 340, pose: "lunge_action" as const, acc: "headband" as const, prop: "flag" as const, flip: false },
            { left: 430, pose: "point_forward" as const, acc: "hard_hat" as const, prop: "none" as const, flip: false },
            { left: 520, pose: "proud" as const, acc: "headband" as const, prop: "none" as const, flip: false },
            { left: 610, pose: "shocked" as const, acc: "none" as const, prop: "none" as const, flip: true },
            { left: 700, pose: "lunge_action" as const, acc: "headband" as const, prop: "flag" as const, flip: true },
            { left: 790, pose: "point_forward" as const, acc: "hard_hat" as const, prop: "none" as const, flip: true },
            { left: 880, pose: "lunge_action" as const, acc: "headband" as const, prop: "none" as const, flip: true },
            { left: 955, pose: "point_forward" as const, acc: "none" as const, prop: "flag" as const, flip: true },
          ].map((m, idx) => (
            <div
              key={`mid-crowd-${idx}`}
              style={{
                position: "absolute",
                top: -25 + (idx % 3) * 14,
                left: m.left,
                transform: `translateY(${Math.sin(frame * 0.4 + idx) * 5}px)`,
                zIndex: 22,
              }}
            >
              <Stickman pose={m.pose} face="determined" accessory={m.acc} prop={m.prop} scale={0.13} flipX={m.flip} />
            </div>
          ))}

          {/* Spanduk Membentang di Barisan Tengah */}
          <div
            style={{
              position: "absolute",
              top: 25,
              left: 455,
              width: 240,
              height: 46,
              backgroundColor: "#fef08a",
              border: "3px solid #0f172a",
              borderRadius: 6,
              transform: `rotate(-2deg) translateY(${crowdBob}px)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 23,
              boxShadow: "0 4px 10px rgba(0,0,0,0.4)",
            }}
          >
            <span style={{ fontSize: "14px", fontWeight: 900, color: "#0f172a" }}>
              DENGARKAN ASPIRASI KAMI! ✊
            </span>
          </div>

          <div
            style={{
              position: "absolute",
              top: 30,
              left: 755,
              width: 215,
              height: 44,
              backgroundColor: "#ffffff",
              border: "3px solid #dc2626",
              borderRadius: 6,
              transform: `rotate(3deg) translateY(${-crowdBob}px)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 23,
              boxShadow: "0 4px 10px rgba(0,0,0,0.4)",
            }}
          >
            <span style={{ fontSize: "13px", fontWeight: 900, color: "#dc2626" }}>
              WAKIL RAKYAT BUKA PINTU!
            </span>
          </div>

          {/* ============================================================== */}
          {/* BARISAN DEPAN MASSA AKSI (6 ORANG FOREGROUND, SCALE 0.155)     */}
          {/* ============================================================== */}
          {[
            { left: 310, pose: "point_forward" as const, acc: "headband" as const, prop: "none" as const, flip: false },
            { left: 445, pose: "lunge_action" as const, acc: "hard_hat" as const, prop: "flag" as const, flip: false },
            { left: 580, pose: "proud" as const, acc: "headband" as const, prop: "none" as const, flip: false },
            { left: 710, pose: "point_forward" as const, acc: "none" as const, prop: "none" as const, flip: true },
            { left: 830, pose: "lunge_action" as const, acc: "headband" as const, prop: "flag" as const, flip: true },
            { left: 935, pose: "shocked" as const, acc: "hard_hat" as const, prop: "none" as const, flip: true },
          ].map((f, idx) => (
            <div
              key={`front-crowd-${idx}`}
              style={{
                position: "absolute",
                top: 125 + (idx % 2) * 18,
                left: f.left,
                transform: `translateY(${Math.cos(frame * 0.45 + idx) * 6}px)`,
                zIndex: 27,
              }}
            >
              <Stickman pose={f.pose} face="determined" accessory={f.acc} prop={f.prop} scale={0.155} flipX={f.flip} />
            </div>
          ))}

          {/* Spanduk Besar Barisan Depan */}
          <div
            style={{
              position: "absolute",
              top: 225,
              left: 480,
              width: 320,
              height: 52,
              backgroundColor: "#b91c1c",
              border: "3px solid #fef08a",
              borderRadius: 8,
              transform: `rotate(-1deg) translateY(${crowdBob}px)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 28,
              boxShadow: "0 6px 15px rgba(0,0,0,0.5)",
            }}
          >
            <span style={{ fontSize: "15px", fontWeight: 900, color: "#ffffff", letterSpacing: "0.5px" }}>
              📢 SUARA RAKYAT DI DEPAN GERBANG!
            </span>
          </div>
        </div>
      </div>

      {/* Stiker Komentar Hook @Bajindoel21 di Kiri Atas */}
      <div style={{ position: "absolute", top: 105, left: 45, zIndex: 40, width: 530 }}>
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.95)",
            border: "3px solid #38bdf8",
            borderRadius: "16px",
            padding: "12px 18px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.65)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
            <div style={{ width: 26, height: 26, borderRadius: "50%", backgroundColor: "#38bdf8", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: "13px", color: "#0f172a" }}>
              B
            </div>
            <span style={{ fontSize: "14px", fontWeight: 800, color: "#38bdf8" }}>@Bajindoel21</span>
            <span style={{ fontSize: "12px", color: "#94a3b8" }}>• Komentar Penonton</span>
          </div>
          <div style={{ fontSize: "15px", fontWeight: 800, color: "#f8fafc", lineHeight: "1.35" }}>
            "Kenapa Gedung DPR bisa sekedap suara itu & kelihatan sulit banget dibobol waktu ada demo? 🤔"
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. SCENE 2: CETAK BIRU 1965 & FILOSOFI ASLI KEPAKAN SAYAP (270 - 780 frames)
// ============================================================================
const Scene2CetakBiruSayap: React.FC = () => {
  const frame = useCurrentFrame();

  const wingProgress = interpolate(frame, [45, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wingFlap = Math.sin(frame * 0.12) * (10 * wingProgress);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#06182c" }}>
      {/* Kertas Kalkir Blueprint Arsitektur 1965 dengan Grid & Garis Ukur */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #071e3d 0%, #0b2545 55%, #041226 100%)",
        }}
      >
        <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ opacity: 0.28 }}>
          {Array.from({ length: 27 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 40} y1="0" x2={i * 40} y2="1920" stroke="#38bdf8" strokeWidth={i % 5 === 0 ? "2" : "0.8"} />
          ))}
          {Array.from({ length: 48 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 40} x2="1080" y2={i * 40} stroke="#38bdf8" strokeWidth={i % 5 === 0 ? "2" : "0.8"} />
          ))}
          {/* Lingkaran Kompas Geometri Arsitektur */}
          <circle cx="540" cy="720" r="380" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="10 8" />
          <circle cx="540" cy="720" r="260" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Stempel Dokumen Blueprint CONEFO 1965 di Kiri Atas */}
      <div style={{ position: "absolute", top: 110, left: 50, zIndex: 20 }}>
        <div style={{ border: "3px solid #38bdf8", backgroundColor: "rgba(7, 30, 61, 0.92)", padding: "12px 20px", borderRadius: 10 }}>
          <div style={{ fontSize: "12px", fontWeight: 900, color: "#38bdf8", letterSpacing: "2px" }}>
            DOKUMEN ARSIP NEGARA • SKALA 1:200
          </div>
          <div style={{ fontSize: "20px", fontWeight: 900, color: "#facc15", marginTop: "2px" }}>
            MASTERPLAN CONEFO — JAKARTA 1965
          </div>
          <div style={{ fontSize: "13px", color: "#bae6fd", fontWeight: 700, marginTop: "2px" }}>
            Gagasan: Presiden Soekarno • Arsitek: Ir. Soejoedi Wirjoatmodjo (ITB/TU Berlin)
          </div>
        </div>
      </div>

      {/* ================================================================ */}
      {/* ELEVASI TEKNIS GEDUNG NUSANTARA & METAMORFOSIS SAYAP BURUNG      */}
      {/* ================================================================ */}
      <div style={{ position: "absolute", top: 260, left: "50%", transform: "translateX(-50%)", width: 1020, height: 860, zIndex: 15 }}>
        <svg viewBox="0 0 1020 860" width="100%" height="100%">
          <defs>
            <linearGradient id="goldWingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#b45309" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Garis Dimensi Bentang 100 Meter Tanpa Tiang Tengah */}
          <line x1="90" y1="85" x2="930" y2="85" stroke="#facc15" strokeWidth="3" strokeDasharray="10 6" />
          <line x1="90" y1="65" x2="90" y2="105" stroke="#facc15" strokeWidth="4" />
          <line x1="930" y1="65" x2="930" y2="105" stroke="#facc15" strokeWidth="4" />
          <rect x="250" y="58" width="520" height="44" rx="8" fill="#071e3d" stroke="#facc15" strokeWidth="2.5" />
          <text x="510" y="86" fill="#fde047" fontSize="18" fontWeight="900" textAnchor="middle">
            ◄ BENTANG BEBAS CANGKANG: 100 METER TANPA KOLOM ►
          </text>

          {/* ============================================================== */}
          {/* LAPISAN SILUET SAYAP BURUNG RAKSASA (FILOSOFI KEBEBASAN)       */}
          {/* ============================================================== */}
          <g opacity={wingProgress} transform="translate(0, -10)">
            {/* Sayap Kiri Mengepak ke Atas */}
            <g transform={`translate(510, 420) rotate(${-wingFlap}) translate(-510, -420)`}>
              <path
                d="M 510 380 Q 330 140 50 160 Q 130 250 110 310 Q 210 330 190 380 Q 320 400 510 430 Z"
                fill="url(#goldWingGrad)"
                stroke="#fde047"
                strokeWidth="4"
              />
              {/* Detail Helai Bulu Sayap Geometris */}
              <path d="M 80 185 Q 260 220 450 360" stroke="#fef08a" strokeWidth="3" fill="none" />
              <path d="M 125 255 Q 290 285 460 385" stroke="#fef08a" strokeWidth="2.5" fill="none" />
              <path d="M 165 325 Q 320 350 470 405" stroke="#fef08a" strokeWidth="2" fill="none" />
            </g>

            {/* Sayap Kanan Mengepak ke Atas */}
            <g transform={`translate(510, 420) rotate(${wingFlap}) translate(-510, -420)`}>
              <path
                d="M 510 380 Q 690 140 970 160 Q 890 250 910 310 Q 810 330 830 380 Q 700 400 510 430 Z"
                fill="url(#goldWingGrad)"
                stroke="#fde047"
                strokeWidth="4"
              />
              <path d="M 940 185 Q 760 220 570 360" stroke="#fef08a" strokeWidth="3" fill="none" />
              <path d="M 895 255 Q 730 285 560 385" stroke="#fef08a" strokeWidth="2.5" fill="none" />
              <path d="M 855 325 Q 700 350 550 405" stroke="#fef08a" strokeWidth="2" fill="none" />
            </g>

            {/* Label Filosofi Sayap */}
            <rect x="330" y="135" width="360" height="40" rx="20" fill="#78350f" stroke="#fde047" strokeWidth="2.5" />
            <text x="510" y="161" fill="#fef08a" fontSize="16" fontWeight="900" textAnchor="middle">
              🦅 SIMBOL KEPAKAN SAYAP BURUNG MERDEKA
            </text>
          </g>

          {/* ============================================================== */}
          {/* GAMBAR KERJA POTONGAN TAMPAK DEPAN GEDUNG NUSANTARA (CAD)      */}
          {/* ============================================================== */}
          <g transform="translate(130, 220)">
            {/* Busur Kubah Kiri & Kanan dalam Garis Konstruksi Blueprint Cyan */}
            <path
              d="M 20 290 Q 130 55 370 125 L 370 290 Z"
              fill="rgba(16, 185, 129, 0.25)"
              stroke="#38bdf8"
              strokeWidth="4"
            />
            <path
              d="M 740 290 Q 630 55 390 125 L 390 290 Z"
              fill="rgba(16, 185, 129, 0.25)"
              stroke="#38bdf8"
              strokeWidth="4"
            />

            {/* Grid Rusuk Struktur Cangkang (Hyperbolic Paraboloid Ribs) */}
            {Array.from({ length: 10 }).map((_, r) => (
              <g key={`cadrib-${r}`} opacity="0.75">
                <line x1={45 + r * 32} y1={275 - Math.sin(((r + 1) / 10) * Math.PI) * 130} x2={45 + r * 32} y2="290" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="5 4" />
                <line x1={715 - r * 32} y1={275 - Math.sin(((r + 1) / 10) * Math.PI) * 130} x2={715 - r * 32} y2="290" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="5 4" />
              </g>
            ))}

            {/* Vektor Gaya Tarik & Tekan Struktur (Panah Teknik) */}
            <path d="M 60 220 Q 190 110 340 140" stroke="#facc15" strokeWidth="3" fill="none" strokeDasharray="8 5" />
            <polygon points="60,220 75,205 80,222" fill="#facc15" />
            <path d="M 700 220 Q 570 110 420 140" stroke="#facc15" strokeWidth="3" fill="none" strokeDasharray="8 5" />
            <polygon points="700,220 685,205 680,222" fill="#facc15" />

            {/* Fasad Podium & Tangga dalam Blueprint */}
            <rect x="80" y="290" width="600" height="80" fill="rgba(11, 37, 69, 0.85)" stroke="#38bdf8" strokeWidth="3" />
            {Array.from({ length: 24 }).map((_, c) => (
              <line key={`bcol-${c}`} x1={96 + c * 24} y1="290" x2={96 + c * 24} y2="370" stroke="#7dd3fc" strokeWidth="2" />
            ))}

            {/* Pondasi Tiang Pancang Beton di Bawah Tanah (Deep Pile Foundation) */}
            <line x1="-40" y1="370" x2="800" y2="370" stroke="#38bdf8" strokeWidth="4" />
            <text x="-30" y="360" fill="#7dd3fc" fontSize="13" fontWeight="800">
              ELEVASI TANAH ±0.00
            </text>
            {[95, 220, 355, 405, 540, 665].map((px, idx) => (
              <g key={`pile-${idx}`} transform={`translate(${px}, 370)`}>
                <polygon points="-18,0 18,0 26,30 -26,30" fill="#1e3a8a" stroke="#38bdf8" strokeWidth="2" />
                <rect x="-8" y="30" width="16" height="65" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="6 4" />
              </g>
            ))}
            <text x="380" y="455" fill="#93c5fd" fontSize="14" fontWeight="800" textAnchor="middle">
              PONDASI TIANG PANCANG PENOPANG BUSUR UTAMA (TANPA TIANG TENGAH)
            </text>
          </g>
        </svg>
      </div>

      {/* ================================================================ */}
      {/* MEJA GAMBAR ARSITEK SOEJOEDI & PRESIDEN SOEKARNO (PROPORSIONAL)  */}
      {/* ================================================================ */}
      <div style={{ position: "absolute", bottom: "16%", left: 0, right: 0, height: 360, zIndex: 25 }}>
        {/* Meja Kerja Arsitek Miring (Drafting Table) di Tengah */}
        <div style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)", width: 460, height: 190 }}>
          <svg viewBox="0 0 460 190" width="100%" height="100%">
            {/* Papan Gambar Miring */}
            <polygon points="30,45 430,25 445,65 15,85" fill="#fef3c7" stroke="#f59e0b" strokeWidth="4" />
            {/* Gulungan Kertas Blueprint & Jangka di Atas Meja */}
            <ellipse cx="95" cy="42" rx="28" ry="10" fill="#38bdf8" stroke="#0284c7" strokeWidth="2.5" />
            <line x1="250" y1="35" x2="235" y2="5" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="250" y1="35" x2="265" y2="5" stroke="#cbd5e1" strokeWidth="4" />
            {/* Kaki Meja Besi */}
            <line x1="90" y1="80" x2="70" y2="185" stroke="#64748b" strokeWidth="10" />
            <line x1="370" y1="70" x2="390" y2="185" stroke="#64748b" strokeWidth="10" />
            <line x1="80" y1="135" x2="380" y2="135" stroke="#475569" strokeWidth="7" />

            {/* Kotak Fakta Sejarah di Depan Meja */}
            <rect x="45" y="95" width="370" height="75" rx="10" fill="#071e3d" stroke="#facc15" strokeWidth="3" />
            <text x="230" y="124" fill="#fde047" fontSize="16" fontWeight="900" textAnchor="middle">
              BUKAN KURA-KURA, TAPI SAYAP BURUNG!
            </text>
            <text x="230" y="148" fill="#bae6fd" fontSize="13" fontWeight="700" textAnchor="middle">
              Simbol Kepakan Sayap Kebebasan & Ruang Sidang Internasional
            </text>
          </svg>
        </div>

        {/* Arsitek Soejoedi Wirjoatmodjo di Sisi Kiri Meja (Scale 0.19) */}
        <div style={{ position: "absolute", bottom: 35, left: 95, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Stickman pose="point_forward" face="confident" accessory="hard_hat" scale={0.19} />
          <div style={{ marginTop: "-8px", backgroundColor: "#0b2545", border: "2px solid #38bdf8", padding: "4px 12px", borderRadius: 6, fontSize: "13px", fontWeight: 900, color: "#38bdf8" }}>
            IR. SOEJOEDI (ARSITEK)
          </div>
        </div>

        {/* Presiden Soekarno di Sisi Kanan Meja (Scale 0.19) */}
        <div style={{ position: "absolute", bottom: 35, right: 95, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Stickman pose="proud" face="confident" accessory="none" scale={0.19} flipX={true} />
          <div style={{ marginTop: "-8px", backgroundColor: "#0b2545", border: "2px solid #facc15", padding: "4px 12px", borderRadius: 6, fontSize: "13px", fontWeight: 900, color: "#facc15" }}>
            PRESIDEN SOEKARNO (1965)
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 3. SCENE 3: FAKTA TEKNIS 1 — POTONGAN MELINTANG & RUANG PARIPURNA (780-1290f)
// ============================================================================
const Scene3PotonganAkustik: React.FC = () => {
  const frame = useCurrentFrame();

  const extWave = (frame * 9) % 140;
  const micWave = (frame * 5) % 110;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#090f1d" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #0f172a 0%, #1c1917 55%, #090d16 100%)",
        }}
      />

      {/* Header Teknis */}
      <div style={{ position: "absolute", top: 105, left: "50%", transform: "translateX(-50%)", zIndex: 40 }}>
        <div
          style={{
            backgroundColor: "#064e3b",
            border: "2.5px solid #34d399",
            borderRadius: "9999px",
            padding: "8px 26px",
            color: "#ecfdf5",
            fontWeight: 900,
            fontSize: "16px",
            boxShadow: "0 4px 16px rgba(16,185,129,0.4)",
          }}
        >
          🔬 BEDAH ANATOMI KUBAH: 4 LAPISAN KEDAP SUARA & INTERIOR PARIPURNA
        </div>
      </div>

      {/* ================================================================ */}
      {/* CROSS-SECTION ARSITEKTUR REAL-LIFE RUANG SIDANG PARIPURNA DPR    */}
      {/* ================================================================ */}
      <div style={{ position: "absolute", top: 185, left: "50%", transform: "translateX(-50%)", width: 1040, height: 1080 }}>
        <svg viewBox="0 0 1040 1080" width="100%" height="100%">
          <defs>
            <linearGradient id="woodWallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#78350f" />
              <stop offset="50%" stopColor="#451a03" />
              <stop offset="100%" stopColor="#290f02" />
            </linearGradient>
            <linearGradient id="coveLightGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* ============================================================== */}
          {/* 4 LAPISAN ATAP CANGKANG GEDUNG NUSANTARA (CUTAWAY DETAIL)      */}
          {/* ============================================================== */}
          {/* Lapisan 1: Tembaga Patina Hijau (Outer Cladding) */}
          <path
            d="M 40 490 Q 520 80 1000 490 L 1000 508 Q 520 100 40 508 Z"
            fill="#10b981"
            stroke="#064e3b"
            strokeWidth="3"
          />

          {/* Lapisan 2: Membran Bitumen & Insulasi Glasswool (Kuning) */}
          <path
            d="M 40 508 Q 520 100 1000 508 L 1000 526 Q 520 120 40 526 Z"
            fill="#eab308"
            stroke="#713f12"
            strokeWidth="2"
          />

          {/* Lapisan 3: Cangkang Beton Bertulang Masif 20-30 cm (Inti Peredam) */}
          <path
            d="M 40 526 Q 520 120 1000 526 L 1000 595 Q 520 190 40 595 Z"
            fill="#64748b"
            stroke="#1e293b"
            strokeWidth="4"
          />
          {/* Besi Tulangan Baja Ganda di Dalam Beton */}
          {Array.from({ length: 22 }).map((_, i) => {
            const rx = 85 + i * 41;
            const ry = 548 - Math.sin((i / 21) * Math.PI) * 185;
            return (
              <g key={`reb-${i}`}>
                <circle cx={rx} cy={ry} r="5" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1.5" />
                <circle cx={rx} cy={ry + 16} r="5" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1.5" />
              </g>
            );
          })}

          {/* Lapisan 4: Rongga Udara Plenum & Plafon Panel Akustik Berlubang */}
          <path
            d="M 75 635 Q 520 245 965 635 L 965 660 Q 520 270 75 660 Z"
            fill="#92400e"
            stroke="#f59e0b"
            strokeWidth="3"
          />
          {/* Hanger Baja Penggantung Plafon Akustik */}
          {Array.from({ length: 15 }).map((_, h) => {
            const hx = 130 + h * 55;
            const hyTop = 580 - Math.sin((h / 14) * Math.PI) * 180;
            return (
              <g key={`hang-${h}`}>
                <line x1={hx} y1={hyTop} x2={hx} y2={hyTop + 48} stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="4 3" />
                {/* Panel Baffle Akustik Berlubang */}
                <rect x={hx - 20} y={hyTop + 42} width="40" height="22" rx="3" fill="#d97706" stroke="#fef08a" strokeWidth="2" />
                <circle cx={hx - 10} cy={hyTop + 53} r="2.5" fill="#451a03" />
                <circle cx={hx} cy={hyTop + 53} r="2.5" fill="#451a03" />
                <circle cx={hx + 10} cy={hyTop + 53} r="2.5" fill="#451a03" />
              </g>
            );
          })}

          {/* ============================================================== */}
          {/* INTERIOR ASLI RUANG SIDANG PARIPURNA GEDUNG NUSANTARA          */}
          {/* ============================================================== */}
          {/* Dinding Panel Kayu Jati Melengkung & Cove Lighting Khas Paripurna */}
          <path d="M 95 655 Q 520 285 945 655 L 945 980 L 95 980 Z" fill="url(#woodWallGrad)" stroke="#78350f" strokeWidth="4" />

          {/* Garis Sabuk Lampu Tersembunyi (Warm Recessed Cove Lighting DPR) */}
          {[0, 1, 2].map((lvl) => (
            <path
              key={`cove-${lvl}`}
              d={`M ${135 + lvl * 45} ${640 + lvl * 35} Q 520 ${335 + lvl * 55} ${905 - lvl * 45} ${640 + lvl * 35}`}
              stroke="#fef08a"
              strokeWidth="6"
              fill="none"
              opacity="0.75"
            />
          ))}

          {/* Tekstur Kisi Kayu Vertikal Dinding Belakang Podium */}
          {Array.from({ length: 32 }).map((_, w) => (
            <line key={`slat-${w}`} x1={140 + w * 24} y1="620" x2={140 + w * 24} y2="830" stroke="#451a03" strokeWidth="3" opacity="0.6" />
          ))}

          {/* Lambang Garuda Pancasila Emas di Dinding Utama Ruang Paripurna */}
          <g transform="translate(520, 575)">
            <circle cx="0" cy="0" r="38" fill="rgba(250, 204, 21, 0.18)" stroke="#facc15" strokeWidth="2" />
            <polygon points="0,-26 -28,-6 -18,22 0,14 18,22 28,-6" fill="#facc15" stroke="#78350f" strokeWidth="2" />
            <rect x="-8" y="-10" width="16" height="18" rx="2" fill="#dc2626" stroke="#ffffff" strokeWidth="1.5" />
          </g>

          {/* Podium Meja Pimpinan Sidang (Presidium) & Mikrofon */}
          <g transform="translate(520, 685)">
            <polygon points="-140,0 140,0 165,45 -165,45" fill="#92400e" stroke="#f59e0b" strokeWidth="3" />
            <rect x="-120" y="10" width="240" height="25" fill="#78350f" />
            {/* Mikrofon Podium Memancarkan Suara Jernih (Tanpa Gema) */}
            <circle cx="0" cy="-12" r="6" fill="#22c55e" />
            <circle cx="0" cy="-12" r={22 + micWave} fill="none" stroke="#4ade80" strokeWidth="3.5" opacity={Math.max(0, 1 - micWave / 110)} />
            <circle cx="0" cy="-12" r={50 + micWave} fill="none" stroke="#86efac" strokeWidth="2.5" opacity={Math.max(0, 1 - micWave / 110)} />
          </g>

          {/* Barisan Meja Kayu Melengkung & Kursi Hijau Anggota Dewan (Real-Life) */}
          {[0, 1, 2, 3].map((row) => {
            const ry = 765 + row * 52;
            const span = 240 + row * 55;
            return (
              <g key={`parl-row-${row}`}>
                {/* Meja Kayu Melengkung */}
                <path
                  d={`M ${520 - span} ${ry} Q 520 ${ry + 32} ${520 + span} ${ry}`}
                  stroke="#b45309"
                  strokeWidth="14"
                  fill="none"
                  strokeLinecap="round"
                />
                {/* Deretan Kursi Kulit Hijau & Mikrofon Meja */}
                {Array.from({ length: 7 + row * 2 }).map((_, s) => {
                  const t = s / (6 + row * 2);
                  const sx = 520 - span + t * (span * 2);
                  const sy = ry + Math.sin(t * Math.PI) * 16 - 10;
                  return (
                    <g key={`chair-${row}-${s}`} transform={`translate(${sx}, ${sy})`}>
                      <rect x="-11" y="-12" width="22" height="16" rx="4" fill="#10b981" stroke="#064e3b" strokeWidth="2" />
                      <circle cx="0" cy="-18" r="6" fill="#cbd5e1" />
                    </g>
                  );
                })}
              </g>
            );
          })}

          {/* ============================================================== */}
          {/* SIMULASI FISIKA GELOMBANG BISING LUAR MENTAL DI CANGKANG BETON */}
          {/* ============================================================== */}
          <g transform="translate(55, 190)">
            <circle cx="45" cy="95" r={30 + extWave} fill="none" stroke="#ef4444" strokeWidth="6" opacity={Math.max(0, 1 - extWave / 140)} />
            <circle cx="45" cy="95" r={60 + extWave} fill="none" stroke="#f97316" strokeWidth="5" opacity={Math.max(0, 1 - extWave / 140)} />
            {/* Panah Gelombang Suara Mental Balik */}
            <path d="M 85 115 L 185 175 L 125 225" stroke="#ef4444" strokeWidth="6" fill="none" strokeLinecap="round" />
            <polygon points="115,232 125,210 140,226" fill="#ef4444" />
            <rect x="0" y="5" width="320" height="58" rx="10" fill="#7f1d1d" stroke="#ef4444" strokeWidth="3" />
            <text x="160" y="30" fill="#fef08a" fontSize="16" fontWeight="900" textAnchor="middle">
              ⚡ BISING LUAR 95 dB MENTAL!
            </text>
            <text x="160" y="50" fill="#fecaca" fontSize="12" fontWeight="800" textAnchor="middle">
              Diblokir Massa Beton 30cm (Redaman -55 dB)
            </text>
          </g>

          {/* Keterangan 4 Lapisan Struktur di Kanan Atas */}
          <g transform="translate(655, 95)">
            <rect x="0" y="0" width="355" height="160" rx="12" fill="rgba(15, 23, 42, 0.95)" stroke="#38bdf8" strokeWidth="3" />
            <text x="18" y="28" fill="#38bdf8" fontSize="14" fontWeight="900">
              ANATOMI 4 LAPIS KUBAH KEDAP SUARA:
            </text>
            <circle cx="26" cy="52" r="7" fill="#10b981" />
            <text x="42" y="57" fill="#f8fafc" fontSize="13" fontWeight="800">
              1. Lapisan Tembaga Patina (Reflektor Luar)
            </text>
            <circle cx="26" cy="80" r="7" fill="#eab308" />
            <text x="42" y="85" fill="#f8fafc" fontSize="13" fontWeight="800">
              2. Insulasi Glasswool & Membran Kedap
            </text>
            <circle cx="26" cy="108" r="7" fill="#64748b" />
            <text x="42" y="113" fill="#f8fafc" fontSize="13" fontWeight="800">
              3. Cangkang Beton Masif 20–30 cm
            </text>
            <circle cx="26" cy="136" r="7" fill="#d97706" />
            <text x="42" y="141" fill="#f8fafc" fontSize="13" fontWeight="800">
              4. Rongga Plenum & Panel Kayu Akustik
            </text>
          </g>
        </svg>
      </div>

      {/* Panel Perbandingan Akustik Luar vs Dalam di Bawah */}
      <div style={{ position: "absolute", bottom: "16%", left: "50%", transform: "translateX(-50%)", width: 920, zIndex: 30 }}>
        <div style={{ display: "flex", gap: "18px" }}>
          <div style={{ flex: 1, backgroundColor: "rgba(127, 29, 29, 0.92)", border: "3px solid #ef4444", borderRadius: "14px", padding: "12px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: "13px", fontWeight: 900, color: "#fca5a5" }}>SUARA LUAR GEDUNG</div>
              <div style={{ fontSize: "12px", color: "#fecaca" }}>Orasi & Lalu Lintas</div>
            </div>
            <div style={{ fontSize: "32px", fontWeight: 900, color: "#ffffff" }}>95 dB 🔴</div>
          </div>

          <div style={{ flex: 1, backgroundColor: "rgba(6, 78, 59, 0.92)", border: "3px solid #10b981", borderRadius: "14px", padding: "12px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: "13px", fontWeight: 900, color: "#6ee7b7" }}>DALAM RUANG SIDANG</div>
              <div style={{ fontSize: "12px", color: "#a7f3d0" }}>Bebas Gema & Hening</div>
            </div>
            <div style={{ fontSize: "32px", fontWeight: 900, color: "#ffffff" }}>32 dB 🟢</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 4. SCENE 4: FAKTA TEKNIS 2 — MASTERPLAN SENAYAN & SETBACK 300M (1290-1780f)
// ============================================================================
const Scene4TataJarakKeamanan: React.FC = () => {
  const frame = useCurrentFrame();

  const laserProgress = interpolate(frame, [15, 85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const carMove = (frame * 6) % 1100;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#071324" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #0b2545 0%, #0f172a 60%, #020617 100%)",
        }}
      />

      {/* Header Teknis */}
      <div style={{ position: "absolute", top: 105, left: "50%", transform: "translateX(-50%)", zIndex: 40 }}>
        <div
          style={{
            backgroundColor: "#0f172a",
            border: "2.5px solid #facc15",
            borderRadius: "9999px",
            padding: "8px 26px",
            color: "#fde047",
            fontWeight: 900,
            fontSize: "16px",
            boxShadow: "0 4px 16px rgba(250,204,21,0.35)",
          }}
        >
          🛰️ CITRA MASTERPLAN SENAYAN: ZONA BUFFER 300 METER & 3 RING OBVITNAS
        </div>
      </div>

      {/* ================================================================ */}
      {/* PETA AERIAL MASTERPLAN KOMPLEKS PARLEMEN SENAYAN REAL-LIFE       */}
      {/* ================================================================ */}
      <div style={{ position: "absolute", top: 180, left: "50%", transform: "translateX(-50%)", width: 1020, height: 1060 }}>
        <svg viewBox="0 0 1020 1060" width="100%" height="100%">
          {/* Lahan Kompleks Parlemen 45 Hektar */}
          <rect x="50" y="40" width="920" height="820" rx="18" fill="#064e3b" stroke="#10b981" strokeWidth="4" />

          {/* Grid Koordinat Satelit */}
          {Array.from({ length: 9 }).map((_, g) => (
            <line key={`sg-${g}`} x1="50" y1={120 + g * 90} x2="970" y2={120 + g * 90} stroke="#34d399" strokeWidth="1" opacity="0.25" strokeDasharray="6 6" />
          ))}

          {/* ============================================================== */}
          {/* ZONA RING 1 (ATAS): KOMPLEKS GEDUNG INTI DPR/MPR               */}
          {/* ============================================================== */}
          <g transform="translate(510, 210)">
            {/* Zona Perimeter Beton Dalam (Ring 1) */}
            <rect x="-380" y="-135" width="760" height="270" rx="16" fill="rgba(15, 23, 42, 0.55)" stroke="#34d399" strokeWidth="3" strokeDasharray="12 6" />
            <text x="-355" y="-105" fill="#6ee7b7" fontSize="14" fontWeight="900">
              RING 1: ZONA INTI PARLEMEN
            </text>

            {/* Gedung Nusantara II & III (Sayap Kiri) */}
            <rect x="-340" y="-45" width="120" height="110" rx="6" fill="#334155" stroke="#94a3b8" strokeWidth="3" />
            <text x="-280" y="15" fill="#cbd5e1" fontSize="11" fontWeight="800" textAnchor="middle">
              NUSANTARA III
            </text>

            {/* Gedung Nusantara (Kubah Hijau Kura-Kura di Tengah) */}
            <ellipse cx="0" cy="-10" rx="175" ry="72" fill="#10b981" stroke="#047857" strokeWidth="5" />
            <path d="M -145 -10 Q 0 -65 145 -10 Q 0 45 -145 -10 Z" fill="#34d399" />
            <rect x="-10" y="-75" width="20" height="130" fill="#0f172a" />
            {/* Tangga Agung */}
            <rect x="-95" y="55" width="190" height="35" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
            <text x="0" y="112" fill="#fde047" fontSize="16" fontWeight="900" textAnchor="middle">
              GEDUNG NUSANTARA (RUANG PARIPURNA)
            </text>

            {/* Gedung Nusantara I (Tower 24 Lantai di Kanan) */}
            <rect x="215" y="-65" width="135" height="145" rx="6" fill="#475569" stroke="#e2e8f0" strokeWidth="3" />
            <circle cx="282" cy="7" r="24" fill="none" stroke="#facc15" strokeWidth="2.5" />
            <text x="282" y="13" fill="#facc15" fontSize="14" fontWeight="900" textAnchor="middle">
              H
            </text>
            <text x="282" y="102" fill="#cbd5e1" fontSize="12" fontWeight="800" textAnchor="middle">
              TOWER 24 LANTAI
            </text>
          </g>

          {/* ============================================================== */}
          {/* ZONA RING 2 (TENGAH): BUFFER ZONE SETBACK 300+ METER           */}
          {/* ============================================================== */}
          {/* Jalan Boulevard Kembar & Kolam Air Mancur */}
          <rect x="380" y="345" width="55" height="510" fill="#334155" />
          <rect x="585" y="345" width="55" height="510" fill="#334155" />

          {/* Kolam Air Mancur & Plaza Tengah */}
          <rect x="450" y="385" width="120" height="240" rx="10" fill="#0284c7" stroke="#bae6fd" strokeWidth="3" />
          {Array.from({ length: 5 }).map((_, f) => (
            <circle key={`fnt-${f}`} cx="510" cy={415 + f * 42} r="10" fill="#e0f2fe" opacity="0.8" />
          ))}

          {/* Lapangan Rumput & Pepohonan Rindang Penyerap Suara */}
          {[140, 220, 300, 710, 790, 870].map((tx, idx) => (
            <g key={`maptree-${idx}`}>
              <circle cx={tx} cy="450" r="28" fill="#15803d" stroke="#052e16" strokeWidth="2" />
              <circle cx={tx + 20} cy="560" r="32" fill="#166534" stroke="#052e16" strokeWidth="2" />
              <circle cx={tx - 15} cy="680" r="26" fill="#15803d" stroke="#052e16" strokeWidth="2" />
            </g>
          ))}

          {/* Pos Pemeriksaan Pengamanan Dalam (Pamdal) */}
          <rect x="355" y="665" width="310" height="36" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="3" />
          <text x="510" y="688" fill="#fde047" fontSize="13" fontWeight="900" textAnchor="middle">
            POS PEMERIKSAAN LAPIS KEDUA (PAMDAL & BARIKADE)
          </text>

          {/* ============================================================== */}
          {/* ZONA RING 3 (BAWAH): PAGAR BAJA & GERBANG JL. GATOT SUBROTO    */}
          {/* ============================================================== */}
          <g transform="translate(0, 855)">
            {/* Garis Pagar Besi & Beton Perimeter Sepanjang Jl. Gatot Subroto */}
            <line x1="50" y1="0" x2="970" y2="0" stroke="#000000" strokeWidth="16" />
            <line x1="50" y1="-4" x2="970" y2="-4" stroke="#f59e0b" strokeWidth="5" strokeDasharray="18 10" />

            {/* Gerbang Utama & Barikade Beton MCB */}
            <rect x="410" y="-22" width="200" height="40" rx="6" fill="#7f1d1d" stroke="#ef4444" strokeWidth="4" />
            <text x="510" y="3" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle">
              GERBANG UTAMA (RING 3)
            </text>

            {/* Jalan Raya Gatot Subroto & Tol Dalam Kota di Luar Pagar */}
            <rect x="0" y="20" width="1020" height="145" fill="#1e293b" />
            <line x1="0" y1="20" x2="1020" y2="20" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="0" y1="90" x2="1020" y2="90" stroke="#facc15" strokeWidth="4" />
            <line x1="0" y1="55" x2="1020" y2="55" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="16 12" />
            <line x1="0" y1="125" x2="1020" y2="125" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="16 12" />

            {/* Kerumunan Massa Demo & Mobil Komando Tertahan di Luar Gerbang */}
            <g transform="translate(510, 42)">
              <rect x="-130" y="-12" width="260" height="28" rx="14" fill="rgba(239, 68, 68, 0.35)" stroke="#ef4444" strokeWidth="2" />
              {Array.from({ length: 14 }).map((_, d) => (
                <circle key={`dot-${d}`} cx={-105 + d * 16} cy="2" r="5" fill="#f87171" stroke="#ffffff" strokeWidth="1" />
              ))}
            </g>

            {/* Kendaraan Melintas di Jl. Gatot Subroto */}
            <rect x={carMove - 80} y="100" width="55" height="22" rx="4" fill="#38bdf8" />
            <rect x={1020 - carMove} y="62" width="70" height="22" rx="4" fill="#f59e0b" />
            <text x="160" y="152" fill="#94a3b8" fontSize="14" fontWeight="900">
              ARTERI JL. GATOT SUBROTO & TOL DALAM KOTA
            </text>
          </g>

          {/* ============================================================== */}
          {/* GARIS PENGUKUR JARAK LASER EMAS: SETBACK ±300 METER            */}
          {/* ============================================================== */}
          <g transform="translate(765, 0)">
            <line
              x1="0"
              y1="850"
              x2="0"
              y2={850 - 560 * laserProgress}
              stroke="#facc15"
              strokeWidth="6"
              strokeDasharray="12 8"
            />
            <polygon points="0,285 -14,312 14,312" fill="#facc15" opacity={laserProgress} />
            <polygon points="0,855 -14,828 14,828" fill="#facc15" />

            {/* Callout Box Jarak 300 Meter */}
            <rect x="-185" y="490" width="350" height="105" rx="14" fill="#090d16" stroke="#facc15" strokeWidth="4" />
            <text x="-10" y="525" fill="#fde047" fontSize="24" fontWeight="900" textAnchor="middle">
              SETBACK: ±300 METER
            </text>
            <text x="-10" y="550" fill="#38bdf8" fontSize="13" fontWeight="800" textAnchor="middle">
              Jarak Gerbang Luar ke Ruang Sidang Utama
            </text>
            <text x="-10" y="572" fill="#a7f3d0" fontSize="12" fontWeight="700" textAnchor="middle">
              Suara Turun Drastis -49 dB Sebelum Mencapai Gedung!
            </text>
          </g>
        </svg>
      </div>

      {/* Ringkasan 3 Lapis Pertahanan Standar Objek Vital Nasional */}
      <div style={{ position: "absolute", bottom: "16%", left: "50%", transform: "translateX(-50%)", width: 940, zIndex: 30 }}>
        <div style={{ display: "flex", gap: "14px" }}>
          <div style={{ flex: 1, backgroundColor: "rgba(15, 23, 42, 0.95)", border: "2.5px solid #ef4444", borderRadius: "12px", padding: "12px 14px" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "#f87171" }}>LAPIS 1: PERIMETER LUAR</div>
            <div style={{ fontSize: "15px", fontWeight: 900, color: "#ffffff", marginTop: "2px" }}>Pagar Baja & Beton MCB</div>
            <div style={{ fontSize: "11px", color: "#cbd5e1" }}>Pilar beton bertulang & kawat silet</div>
          </div>
          <div style={{ flex: 1, backgroundColor: "rgba(15, 23, 42, 0.95)", border: "2.5px solid #facc15", borderRadius: "12px", padding: "12px 14px" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "#fde047" }}>LAPIS 2: ZONA BUFFER</div>
            <div style={{ fontSize: "15px", fontWeight: 900, color: "#ffffff", marginTop: "2px" }}>Setback 300m & Kolam</div>
            <div style={{ fontSize: "11px", color: "#cbd5e1" }}>Meredam laju massa & gelombang suara</div>
          </div>
          <div style={{ flex: 1, backgroundColor: "rgba(15, 23, 42, 0.95)", border: "2.5px solid #10b981", borderRadius: "12px", padding: "12px 14px" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "#34d399" }}>LAPIS 3: OBVITNAS</div>
            <div style={{ fontSize: "15px", fontWeight: 900, color: "#ffffff", marginTop: "2px" }}>Cangkang Beton Kubah</div>
            <div style={{ fontSize: "11px", color: "#cbd5e1" }}>Standar pengamanan Objek Vital Negara</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 5. SCENE 5: KESIMPULAN ARSITEKTUR VS PENGAMANAN & OUTRO CTA (1780-2112f)
// ============================================================================
const Scene5KesimpulanCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const ringRotate = (frame * 1.5) % 360;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#07172b" }}>
      {/* Langit Senja Keemasan di Atas Kompleks Parlemen Senayan */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #0f172a 0%, #1e1b4b 28%, #9a3412 58%, #090d16 100%)",
        }}
      />
      <SpeedLines intensity={0.25} />

      {/* Panorama Real-Life Gedung DPR RI di Waktu Senja */}
      <div style={{ position: "absolute", top: 140, left: 0, right: 0, height: 680, zIndex: 10 }}>
        <RealLifeGedungDprComplex showShield={true} sunsetMode={true} />
      </div>

      {/* Kartu Kesimpulan Teknis: Kombinasi Akustik & Tata Jarak */}
      <div style={{ position: "absolute", top: 830, left: "50%", transform: "translateX(-50%)", width: 920, zIndex: 30 }}>
        <div
          style={{
            backgroundColor: "rgba(9, 13, 22, 0.94)",
            border: "3.5px solid #facc15",
            borderRadius: "20px",
            padding: "22px 28px",
            textAlign: "center",
            boxShadow: "0 12px 35px rgba(0,0,0,0.8)",
          }}
        >
          <div style={{ fontSize: "14px", fontWeight: 900, color: "#38bdf8", letterSpacing: "2px" }}>
            KESIMPULAN BEDAH ARSITEKTUR & REKAYASA SIPIL
          </div>
          <div style={{ fontSize: "30px", fontWeight: 900, color: "#fde047", marginTop: "6px" }}>
            ARSITEKTUR ATAU PENGAMANAN? 🤔
          </div>
          <div style={{ fontSize: "16px", color: "#e2e8f0", fontWeight: 700, marginTop: "10px", lineHeight: "1.5" }}>
            Perpaduan <span style={{ color: "#34d399", fontWeight: 900 }}>Cangkang Beton Tembaga + Panel Akustik 1965</span> serta{" "}
            <span style={{ color: "#facc15", fontWeight: 900 }}>Tata Jarak Buffer 300 Meter</span> membuat Ruang Sidang tetap senyap dari kebisingan luar.
          </div>
        </div>
      </div>

      {/* CTA Interaktif Komunitas The Architales */}
      <div style={{ position: "absolute", bottom: "16%", left: "50%", transform: "translateX(-50%)", width: 920, zIndex: 35 }}>
        <div
          style={{
            backgroundColor: "#06182c",
            border: "3px solid #38bdf8",
            borderRadius: "18px",
            padding: "18px 24px",
            display: "flex",
            alignItems: "center",
            gap: "22px",
            boxShadow: "0 8px 28px rgba(56,189,248,0.35)",
          }}
        >
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: "50%",
              backgroundColor: "#0b2545",
              border: "3px solid #facc15",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `rotate(${ringRotate}deg)`,
              flexShrink: 0,
            }}
          >
            <span style={{ fontSize: "34px" }}>🏛️</span>
          </div>

          <div>
            <div style={{ fontSize: "20px", fontWeight: 900, color: "#f8fafc" }}>
              BANGUNAN IKONIK MANA LAGI YANG WAJIB DIBEDAH ARCHITALES?
            </div>
            <div style={{ fontSize: "15px", color: "#fde047", fontWeight: 800, marginTop: "4px" }}>
              Tulis request-mu di kolom komentar & Follow @TheArchitales! 💬
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// KOMPOSISI UTAMA GAYA TIMEFORGE: RAHASIA GEDUNG DPR (2112 FRAMES / 70.4 DETIK)
// ============================================================================
export const GedungDprExplainer: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0d1117",
        fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      }}
    >
      {/* 1. Audio Narasi Pria Bariton ArdiNeural (69.4 detik) */}
      <Audio src={staticFile("audio/gedung_dpr_narasi.mp3")} volume={1.0} />

      {/* 2. Urutan 5 Adegan Full-Canvas Real-Life Architectural Animation */}
      <Series>
        {/* SCENE 1: HOOK — DEMO DI DEPAN PAGAR VS KUBAH HIJAU SENYAP (0-270f) */}
        <Series.Sequence durationInFrames={270}>
          <Scene1HookDemo />
        </Series.Sequence>

        {/* SCENE 2: SEJARAH 1965 & FILOSOFI KEPAKAN SAYAP (270-780f) */}
        <Series.Sequence durationInFrames={510}>
          <Scene2CetakBiruSayap />
        </Series.Sequence>

        {/* SCENE 3: FAKTA TEKNIS 1 — POTONGAN AKUSTIK KEDAP SUARA (780-1290f) */}
        <Series.Sequence durationInFrames={510}>
          <Scene3PotonganAkustik />
        </Series.Sequence>

        {/* SCENE 4: FAKTA TEKNIS 2 — PERIMETER & TATA JARAK 300M (1290-1780f) */}
        <Series.Sequence durationInFrames={490}>
          <Scene4TataJarakKeamanan />
        </Series.Sequence>

        {/* SCENE 5: KESIMPULAN ARSITEKTUR & OUTRO CTA (1780-2112f) */}
        <Series.Sequence durationInFrames={332}>
          <Scene5KesimpulanCTA />
        </Series.Sequence>
      </Series>

      {/* 3. Subtitle Kinetic TimeForge di Area Bawah */}
      <KineticSubtitle words={SUBTITLE_WORDS} top="87%" fontSize={50} />

      {/* 4. Watermark Preset The Architales di Pojok Kanan Atas */}
      <Watermark preset="architales" />

      {/* 5. CoverBadge Detik 0 (IG Safe Zone Thumbnail Frame 0-60) */}
      <CoverBadge
        label="ARSITEKTUR & REKAYASA 🏛️"
        title="RAHASIA GEDUNG DPR KEDAP SUARA & SULIT DIBOBOL"
        accentColor="#22c55e"
        panelColor="#071e3d"
        hideAt={60}
      />
    </AbsoluteFill>
  );
};
