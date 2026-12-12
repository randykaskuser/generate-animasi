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
  DedaunCharacter,
  DedaunSubtitle,
  Watermark,
  WordCue,
} from "./components/dedaun";
import { CoverBadge } from "./components/timeforge/CoverBadge";
import subtitlesData from "../content/seni-berdamai/subtitles.json";

export const DURATION_IN_FRAMES = 2149; // 71.63s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// KOMPONEN ATMOSFER DEDAUN: PARTIKEL CAHAYA, HUJAN & DAUN GUGUR
// ============================================================================
const DedaunAtmosphere: React.FC<{
  leafCount?: number;
  mood?: "warm_morning" | "rain_storm" | "night_fog" | "sunrise_hope" | "golden_cafe";
}> = ({ leafCount = 8, mood = "warm_morning" }) => {
  const frame = useCurrentFrame();

  const particleColor =
    mood === "rain_storm" || mood === "night_fog"
      ? "rgba(148, 163, 184, "
      : mood === "sunrise_hope"
      ? "rgba(253, 224, 71, "
      : "rgba(251, 191, 36, ";

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 45,
      }}
    >
      {/* Partikel Debu Cahaya */}
      {Array.from({ length: 16 }).map((_, i) => {
        const posX = (i * 73 + Math.sin(frame * 0.03 + i * 1.4) * 42) % 1080;
        const posY = (110 + i * 105 + Math.cos(frame * 0.035 + i) * 38) % 1800;
        const pulse = (Math.sin(frame * 0.08 + i * 2) + 1) * 0.32 + 0.15;

        return (
          <div
            key={`dust-${i}`}
            style={{
              position: "absolute",
              top: posY,
              left: posX,
              width: 5,
              height: 5,
              borderRadius: "50%",
              backgroundColor: `${particleColor}${pulse})`,
              boxShadow: `0 0 12px ${particleColor}0.8)`,
            }}
          />
        );
      })}

      {/* Rintik Hujan Deras Khusus Mood Rain Storm */}
      {mood === "rain_storm" &&
        Array.from({ length: 42 }).map((_, r) => {
          const rx = (r * 31 + ((frame * 8) % 180)) % 1080;
          const ry = (r * 67 + frame * 34) % 1920;
          return (
            <div
              key={`rain-${r}`}
              style={{
                position: "absolute",
                top: ry,
                left: rx,
                width: 2.5,
                height: 36,
                backgroundColor: "rgba(186, 230, 253, 0.48)",
                transform: "rotate(12deg)",
                borderRadius: 2,
              }}
            />
          );
        })}

      {/* Daun Berguguran Melayang */}
      {Array.from({ length: leafCount }).map((_, i) => {
        const fallSpeed = 0.85 + (i % 3) * 0.28;
        const leafY = (frame * fallSpeed + i * 215) % 2100;
        const leafX = 55 + i * 118 + Math.sin(frame * 0.025 + i) * 48;
        const leafRotate = (frame * 1.1 + i * 45) % 360;
        const leafFill = i % 2 === 0 ? "#f59e0b" : "#d97706";

        return (
          <svg
            key={`leaf-${i}`}
            width="24"
            height="24"
            viewBox="0 0 24 24"
            style={{
              position: "absolute",
              top: leafY - 100,
              left: leafX,
              transform: `rotate(${leafRotate}deg)`,
              opacity: mood === "rain_storm" ? 0.35 : 0.65,
            }}
          >
            <path
              d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z"
              fill={leafFill}
            />
          </svg>
        );
      })}
    </div>
  );
};

// ============================================================================
// 1. SCENE 1: KAMAR MASA MUDA & PAPAN TARGET HIDUP RAPI (0 - 355f)
// ============================================================================
const Scene1KamarTargetMuda: React.FC = () => {
  const frame = useCurrentFrame();

  const checkPop1 = interpolate(frame, [150, 175], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const checkPop2 = interpolate(frame, [205, 230], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const checkPop3 = interpolate(frame, [270, 295], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#27170e" }}>
      <DedaunAtmosphere mood="warm_morning" leafCount={6} />

      {/* ================================================================ */}
      {/* FULL-CANVAS LIVING SCENE: INTERIOR KAMAR MASA MUDA YANG RAPI     */}
      {/* ================================================================ */}
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="bedroomWall" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="62%" stopColor="#78350f" />
            <stop offset="62.1%" stopColor="#3e2723" />
            <stop offset="100%" stopColor="#1c0f0a" />
          </linearGradient>
          <linearGradient id="morningWindowSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="65%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
          <radialGradient id="deskLampGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Dinding Kamar Hangat & Lantai Parket Kayu (y=1190) */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#bedroomWall)" />
        {/* Garis Plint Lantai Kayu */}
        <rect x="0" y="1175" width="1080" height="22" fill="#271409" stroke="#92400e" strokeWidth="2" />
        {/* Garis Perspektif Papan Lantai Kayu */}
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={`plank-${i}`}
            x1={i * 155}
            y1="1197"
            x2={(i - 2) * 210}
            y2="1920"
            stroke="#271409"
            strokeWidth="3"
            opacity="0.55"
          />
        ))}

        {/* ============================================================== */}
        {/* JENDELA KAMAR BESAR DI SISI KIRI (SINAR PAGI & PEPOHONAN)      */}
        {/* ============================================================== */}
        <g transform="translate(55, 220)">
          <rect x="0" y="0" width="270" height="440" rx="10" fill="url(#morningWindowSky)" stroke="#451a03" strokeWidth="14" />
          {/* Matahari Pagi & Siluet Pohon Rindang di Luar Jendela */}
          <circle cx="85" cy="95" r="38" fill="#fef08a" opacity="0.9" />
          <circle cx="65" cy="360" r="85" fill="#16a34a" />
          <circle cx="175" cy="380" r="95" fill="#15803d" />
          <circle cx="240" cy="350" r="70" fill="#166534" />
          {/* Kisi Kusen Jendela */}
          <line x1="135" y1="0" x2="135" y2="440" stroke="#451a03" strokeWidth="10" />
          <line x1="0" y1="220" x2="270" y2="220" stroke="#451a03" strokeWidth="10" />
          {/* Tirai Gorden Kiri & Kanan */}
          <path d="M -12 -10 L 55 -10 Q 35 220 18 450 L -12 450 Z" fill="#b45309" />
          <path d="M 282 -10 L 215 -10 Q 235 220 252 450 L 282 450 Z" fill="#b45309" />
          {/* Berkas Cahaya Pagi Masuk ke Kamar */}
          <polygon points="10,440 270,440 520,1180 95,1180" fill="#fef08a" opacity="0.11" />
        </g>

        {/* ============================================================== */}
        {/* PAPAN TARGET HIDUP (VISION BOARD) DI DINDING TENGAH-KANAN      */}
        {/* ============================================================== */}
        <g transform="translate(380, 175)">
          {/* Bingkai Papan Gabus Kayu (Corkboard) */}
          <rect x="0" y="0" width="640" height="495" rx="14" fill="#b45309" stroke="#451a03" strokeWidth="12" />
          <rect x="14" y="14" width="612" height="467" rx="8" fill="#d97706" />

          {/* Header Papan Rencana Hidup */}
          <rect x="120" y="28" width="400" height="52" rx="10" fill="#fef3c7" stroke="#78350f" strokeWidth="3" />
          <text x="320" y="61" fill="#451a03" fontSize="22" fontWeight="900" textAnchor="middle">
            📌 DAFTAR TARGET HIDUPKU
          </text>

          {/* Kartu Target 1: Usia 22 Lulus Kuliah */}
          <g transform={`translate(36, 105) scale(${0.92 + checkPop1 * 0.08})`}>
            <rect x="0" y="0" width="265" height="155" rx="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="3" />
            <circle cx="132" cy="16" r="8" fill="#ef4444" />
            <text x="22" y="48" fill="#713f12" fontSize="19" fontWeight="900">
              🎯 USIA 22 TAHUN:
            </text>
            <text x="22" y="80" fill="#1e293b" fontSize="18" fontWeight="800">
              Lulus Kuliah Tepat
            </text>
            <text x="22" y="105" fill="#1e293b" fontSize="18" fontWeight="800">
              Waktu &amp; Cumlaude!
            </text>
            <rect x="22" y="118" width="115" height="26" rx="6" fill="#16a34a" opacity={checkPop1} />
            <text x="80" y="136" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle" opacity={checkPop1}>
              ✓ RENCANA #1
            </text>
          </g>

          {/* Kartu Target 2: Usia 24 Karier Impian */}
          <g transform={`translate(335, 105) scale(${0.92 + checkPop2 * 0.08})`}>
            <rect x="0" y="0" width="268" height="155" rx="10" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
            <circle cx="134" cy="16" r="8" fill="#ef4444" />
            <text x="22" y="48" fill="#0c4a6e" fontSize="19" fontWeight="900">
              💼 USIA 24 TAHUN:
            </text>
            <text x="22" y="80" fill="#1e293b" fontSize="18" fontWeight="800">
              Kerja di Perusahaan
            </text>
            <text x="22" y="105" fill="#1e293b" fontSize="18" fontWeight="800">
              Besar &amp; Gaji Tinggi
            </text>
            <rect x="22" y="118" width="115" height="26" rx="6" fill="#0284c7" opacity={checkPop2} />
            <text x="80" y="136" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle" opacity={checkPop2}>
              ✓ RENCANA #2
            </text>
          </g>

          {/* Kartu Target 3: Usia 27 Hidup Mapan Tanpa Beban */}
          <g transform={`translate(115, 285) scale(${0.92 + checkPop3 * 0.08})`}>
            <rect x="0" y="0" width="410" height="165" rx="12" fill="#dcfce7" stroke="#16a34a" strokeWidth="3.5" />
            <circle cx="205" cy="16" r="8" fill="#ef4444" />
            <text x="205" y="52" fill="#14532d" fontSize="21" fontWeight="900" textAnchor="middle">
              🏡 USIA 27 TAHUN: HIDUP MAPAN!
            </text>
            <text x="205" y="84" fill="#1e293b" fontSize="17" fontWeight="800" textAnchor="middle">
              Punya Rumah Sendiri, Tabungan Penuh
            </text>
            <text x="205" y="110" fill="#1e293b" fontSize="17" fontWeight="800" textAnchor="middle">
              &amp; Hidup Tenang Tanpa Beban
            </text>
            <rect x="135" y="124" width="140" height="28" rx="6" fill="#15803d" opacity={checkPop3} />
            <text x="205" y="143" fill="#ffffff" fontSize="14" fontWeight="900" textAnchor="middle" opacity={checkPop3}>
              ✓ SEMUA TERJADWAL
            </text>
          </g>
        </g>

        {/* ============================================================== */}
        {/* MEJA BELAJAR KAYU, KURSI, LAPTOP, LAMPU MEJA & TEMPAT TIDUR    */}
        {/* ============================================================== */}
        {/* Meja Belajar di Kiri Bawah */}
        <g transform="translate(55, 895)">
          {/* Pendar Lampu Belajar */}
          <circle cx="115" cy="-45" r="130" fill="url(#deskLampGlow)" />
          {/* Tumpukan Buku & Laptop di Atas Meja */}
          <rect x="35" y="-26" width="85" height="26" rx="4" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2" />
          <rect x="42" y="-48" width="72" height="22" rx="4" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="2" />
          {/* Laptop Terbuka */}
          <polygon points="155,0 245,0 260,-58 170,-58" fill="#334155" stroke="#cbd5e1" strokeWidth="3" />
          <rect x="140" y="-6" width="110" height="8" rx="3" fill="#94a3b8" />
          {/* Daun Meja & Kaki Meja */}
          <rect x="0" y="0" width="340" height="24" rx="6" fill="#92400e" stroke="#451a03" strokeWidth="3" />
          <rect x="18" y="24" width="22" height="265" fill="#78350f" />
          <rect x="300" y="24" width="22" height="265" fill="#78350f" />
          <rect x="210" y="24" width="95" height="140" fill="#b45309" stroke="#451a03" strokeWidth="2.5" />
          <circle cx="257" cy="65" r="6" fill="#fef08a" />
          <circle cx="257" cy="120" r="6" fill="#fef08a" />
        </g>

        {/* Tempat Tidur Kayu Rapi di Sisi Kanan */}
        <g transform="translate(680, 945)">
          {/* Sandaran Kepala Tempat Tidur */}
          <rect x="285" y="-85" width="38" height="330" rx="8" fill="#5c2d0c" stroke="#271409" strokeWidth="3" />
          {/* Kasur, Bantal & Selimut */}
          <rect x="0" y="45" width="295" height="95" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
          <rect x="205" y="18" width="75" height="38" rx="14" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
          <rect x="0" y="45" width="195" height="95" rx="12" fill="#0284c7" />
          {/* Rangka Bawah Kasur */}
          <rect x="-10" y="125" width="320" height="45" rx="6" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="5" y="170" width="24" height="75" fill="#451a03" />
          <rect x="275" y="170" width="24" height="75" fill="#451a03" />
        </g>
      </svg>

      {/* ================================================================ */}
      {/* KARAKTER PROPORSIONAL DI DALAM KAMAR (Scale 0.68 - 0.72)         */}
      {/* ================================================================ */}
      {/* Tokoh Utama Muda (Sarjana) Menatap Papan Target dengan Bangga */}
      <div
        style={{
          position: "absolute",
          top: 790,
          left: 410,
          zIndex: 25,
        }}
      >
        <DedaunCharacter role="sarjana" scale={0.72} facing="right" action="proud" />
      </div>

      {/* Sahabat Kuliah Ikut Tersenyum Mendukung */}
      <div
        style={{
          position: "absolute",
          top: 805,
          left: 225,
          zIndex: 24,
        }}
      >
        <DedaunCharacter role="murid" scale={0.66} facing="right" action="laugh" />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. SCENE 2: HUJAN PENOLAKAN DI HALTE & GEDUNG KANTOR (355 - 730f)
// ============================================================================
const Scene2HaltePenolakanHujan: React.FC = () => {
  const frame = useCurrentFrame();

  // Mobil Sedan Teman Sebaya Melaju Maju dari Kanan ke Kiri (x: 1180 -> -280)
  const carX = interpolate(frame, [20, 340], [1180, -280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = -((frame * 15) % 360);

  // Pejalan Kaki & Pekerja Kantoran Berlalu-lalang di Trotoar (Scale 0.54 - 0.62)
  const passerby1X = interpolate(frame, [0, 375], [980, 120]);
  const passerby2X = interpolate(frame, [0, 375], [140, 920]);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0f172a" }}>
      <DedaunAtmosphere mood="rain_storm" leafCount={5} />

      {/* ================================================================ */}
      {/* FULL-CANVAS LIVING SCENE: JALAN RAYA PERKANTORAN & HALTE BUS     */}
      {/* ================================================================ */}
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="rainySky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill="url(#rainySky)" />

        {/* Deretan Gedung Perkantoran Tinggi di Latar Belakang */}
        <g opacity="0.88">
          {/* Gedung Kiri: Menara Korporat */}
          <rect x="35" y="180" width="290" height="940" fill="#1e293b" stroke="#475569" strokeWidth="3" />
          {Array.from({ length: 14 }).map((_, r) =>
            Array.from({ length: 4 }).map((__, c) => (
              <rect
                key={`wl-${r}-${c}`}
                x={60 + c * 62}
                y={215 + r * 58}
                width="44"
                height="36"
                fill={(r + c) % 3 === 0 ? "#fef08a" : "#0f172a"}
                opacity={(r + c) % 3 === 0 ? 0.65 : 0.8}
              />
            ))
          )}
          {/* Pintu Lobi Gedung Tertutup dengan Plang "LOWONGAN DITUTUP" */}
          <rect x="95" y="965" width="170" height="155" fill="#0f172a" stroke="#ef4444" strokeWidth="4" />
          <line x1="180" y1="965" x2="180" y2="1120" stroke="#ef4444" strokeWidth="3" />
          <rect x="65" y="915" width="230" height="40" rx="6" fill="#7f1d1d" stroke="#ef4444" strokeWidth="2.5" />
          <text x="180" y="941" fill="#fef2f2" fontSize="15" fontWeight="900" textAnchor="middle">
            ⛔ PINTU REKRUTMEN TUTUP
          </text>

          {/* Gedung Kanan: Menara Kaca */}
          <rect x="730" y="230" width="310" height="890" fill="#1e293b" stroke="#475569" strokeWidth="3" />
          {Array.from({ length: 12 }).map((_, r) => (
            <rect
              key={`wr-${r}`}
              x="755"
              y={265 + r * 62}
              width="260"
              height="34"
              fill={r % 2 === 0 ? "#0284c7" : "#0f172a"}
              opacity="0.55"
            />
          ))}
        </g>

        {/* ============================================================== */}
        {/* KARTU RENCANA HIDUP YANG TERCORET MERAH DI LANGIT MENDUNG      */}
        {/* ============================================================== */}
        <g transform="translate(345, 165)">
          <rect x="0" y="0" width="390" height="230" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#ef4444" strokeWidth="3.5" />
          <text x="195" y="42" fill="#fca5a5" fontSize="18" fontWeight="900" textAnchor="middle">
            📋 RENCANA AWAL YANG PATAH:
          </text>
          <text x="35" y="88" fill="#cbd5e1" fontSize="17" fontWeight="800">
            • Usia 24: Karier Impian
          </text>
          <line x1="25" y1="82" x2="355" y2="82" stroke="#ef4444" strokeWidth="4" />
          <text x="35" y="132" fill="#cbd5e1" fontSize="17" fontWeight="800">
            • Lulus Seleksi Kerja Pertama
          </text>
          <line x1="25" y1="126" x2="355" y2="126" stroke="#ef4444" strokeWidth="4" />
          <rect x="30" y="158" width="330" height="48" rx="8" fill="#7f1d1d" />
          <text x="195" y="188" fill="#ffffff" fontSize="15" fontWeight="900" textAnchor="middle">
            ✉️ &quot;MAAF, LAMARAN ANDA DITOLAK&quot;
          </text>
        </g>

        {/* ============================================================== */}
        {/* HALTE BUS KOTA BERATAP KANOPI DI TENGAH TROTOAR                */}
        {/* ============================================================== */}
        <g transform="translate(355, 760)">
          {/* Atap Kanopi Halte */}
          <polygon points="-25,0 415,0 385,32 5,32" fill="#334155" stroke="#94a3b8" strokeWidth="3" />
          {/* Tiang Besi Penyangga Halte */}
          <rect x="18" y="32" width="14" height="330" fill="#475569" />
          <rect x="358" y="32" width="14" height="330" fill="#475569" />
          {/* Dinding Kaca Belakang Halte */}
          <rect x="32" y="45" width="326" height="260" fill="rgba(148, 163, 184, 0.18)" stroke="#64748b" strokeWidth="2" />
          {/* Bangku Tunggu Halte */}
          <rect x="65" y="265" width="260" height="18" rx="6" fill="#92400e" stroke="#451a03" strokeWidth="2" />
          <rect x="85" y="283" width="12" height="78" fill="#334155" />
          <rect x="293" y="283" width="12" height="78" fill="#334155" />
        </g>

        {/* Trotoar Pejalan Kaki & Kanstin Belang Hitam-Putih */}
        <rect x="0" y="1115" width="1080" height="125" fill="#475569" stroke="#64748b" strokeWidth="3" />
        {Array.from({ length: 18 }).map((_, k) => (
          <rect
            key={`curb-${k}`}
            x={k * 60}
            y="1222"
            width="30"
            height="18"
            fill={k % 2 === 0 ? "#f8fafc" : "#0f172a"}
          />
        ))}

        {/* Jalan Raya Aspal Basah Memantulkan Cahaya (y: 1240..1920) */}
        <rect x="0" y="1240" width="1080" height="680" fill="#0f172a" />
        <line x1="0" y1="1410" x2="1080" y2="1410" stroke="#facc15" strokeWidth="5" strokeDasharray="36 24" opacity="0.75" />

        {/* Mobil Sedan Mewah ("Teman Sebaya Melaju Lebih Dulu") Maju ke Kiri */}
        <g transform={`translate(${carX}, 1275)`}>
          {/* Sorot Lampu Depan Menghadap Kiri */}
          <polygon points="0,52 -150,15 -150,90" fill="#fef08a" opacity="0.38" />
          {/* Bodi Sedan Menghadap Kiri */}
          <path
            d="M 10 48 L 55 40 L 105 12 L 225 12 L 265 40 L 295 45 L 295 76 L 10 76 Z"
            fill="#0284c7"
            stroke="#e0f2fe"
            strokeWidth="3"
          />
          <polygon points="65,40 110,18 165,18 165,40" fill="#bae6fd" />
          <polygon points="173,18 220,18 252,40 173,40" fill="#bae6fd" />
          <rect x="6" y="50" width="10" height="14" rx="3" fill="#fef08a" />
          <rect x="286" y="48" width="9" height="14" rx="3" fill="#ef4444" />
          {/* Roda Berputar Maju (Counter-Clockwise) */}
          <g transform={`translate(65, 76) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="22" fill="#090d16" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-16" y1="0" x2="16" y2="0" stroke="#94a3b8" strokeWidth="3" />
            <line x1="0" y1="-16" x2="0" y2="16" stroke="#94a3b8" strokeWidth="3" />
          </g>
          <g transform={`translate(235, 76) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="22" fill="#090d16" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="-16" y1="0" x2="16" y2="0" stroke="#94a3b8" strokeWidth="3" />
            <line x1="0" y1="-16" x2="0" y2="16" stroke="#94a3b8" strokeWidth="3" />
          </g>
        </g>
      </svg>

      {/* ================================================================ */}
      {/* KARAKTER DI HALTE & PEJALAN KAKI DI TROTOAR (Scale 0.54 - 0.68)  */}
      {/* ================================================================ */}
      {/* Pejalan Kaki Latar Belakang Trotoar */}
      <div style={{ position: "absolute", top: 715, left: passerby1X, zIndex: 18, opacity: 0.85 }}>
        <DedaunCharacter role="guru_pns" scale={0.56} facing="left" action="walk" />
      </div>
      <div style={{ position: "absolute", top: 725, left: passerby2X, zIndex: 18, opacity: 0.85 }}>
        <DedaunCharacter role="pejabat" scale={0.56} facing="right" action="walk" />
      </div>
      <div style={{ position: "absolute", top: 730, left: 105, zIndex: 19, opacity: 0.9 }}>
        <DedaunCharacter role="dokter" scale={0.58} facing="left" action="idle" />
      </div>
      <div style={{ position: "absolute", top: 730, left: 815, zIndex: 19, opacity: 0.9 }}>
        <DedaunCharacter role="guru_honorer" scale={0.58} facing="right" action="idle" />
      </div>

      {/* Tokoh Utama Terduduk/Berdiri Lesu di Bawah Halte Bus Memegang Map Lamaran */}
      <div
        style={{
          position: "absolute",
          top: 735,
          left: 415,
          zIndex: 25,
        }}
      >
        <DedaunCharacter role="perantau" scale={0.68} facing="left" action="shocked" />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 3. SCENE 3: JALAN MEMUTAR YANG BERLIKU & SUNYI (730 - 1060f)
// ============================================================================
const Scene3JalanMemutarSunyi: React.FC = () => {
  const frame = useCurrentFrame();

  // Tokoh utama berjalan menanjak menyusuri jalan memutar dari kiri ke kanan atas
  const walkX = interpolate(frame, [0, 330], [160, 620], { extrapolateRight: "clamp" });
  const walkY = interpolate(frame, [0, 330], [830, 690], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#090d16" }}>
      <DedaunAtmosphere mood="night_fog" leafCount={7} />

      {/* ================================================================ */}
      {/* FULL-CANVAS LIVING SCENE: PERSIMPANGAN JALAN MEMUTAR MALAM HARI  */}
      {/* ================================================================ */}
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="nightHillSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#050811" />
            <stop offset="50%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <radialGradient id="streetLampGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill="url(#nightHillSky)" />

        {/* Bintang-bintang & Bulan Sabit di Langit Malam */}
        {Array.from({ length: 28 }).map((_, s) => (
          <circle
            key={`star-${s}`}
            cx={(s * 97) % 1040}
            cy={60 + ((s * 53) % 450)}
            r={1.5 + (s % 2)}
            fill="#f8fafc"
            opacity={0.4 + Math.sin(frame * 0.08 + s) * 0.3}
          />
        ))}
        <circle cx="880" cy="180" r="46" fill="#fef08a" opacity="0.88" />
        <circle cx="862" cy="168" r="42" fill="#070b16" />

        {/* Siluet Perbukitan Berlapis & Rumah-rumah Kecil di Kejauhan */}
        <path d="M 0 980 Q 320 760 680 860 T 1080 720 L 1080 1920 L 0 1920 Z" fill="#111827" />
        <path d="M 0 1120 Q 420 920 820 980 T 1080 890 L 1080 1920 L 0 1920 Z" fill="#1f2937" />

        {/* Jalan Berliku Menanjak ke Bukit (Winding Detour Road) */}
        <path
          d="M -40 1320 Q 380 1240 690 1060 Q 920 920 480 780 Q 180 680 860 540"
          fill="none"
          stroke="#334155"
          strokeWidth="135"
          strokeLinecap="round"
        />
        <path
          d="M -40 1320 Q 380 1240 690 1060 Q 920 920 480 780 Q 180 680 860 540"
          fill="none"
          stroke="#fde047"
          strokeWidth="4"
          strokeDasharray="24 18"
          opacity="0.7"
        />

        {/* Barikade Jalan Utama Ditutup & Rambu Pengalihan "JALAN MEMUTAR" */}
        <g transform="translate(85, 1120)">
          {/* Palang Barikade Belang Kuning-Hitam */}
          <rect x="0" y="0" width="250" height="32" rx="6" fill="#facc15" stroke="#0f172a" strokeWidth="3" />
          {Array.from({ length: 6 }).map((_, b) => (
            <polygon
              key={`bar-${b}`}
              points={`${b * 42},0 ${b * 42 + 20},0 ${b * 42 + 8},32 ${b * 42 - 12},32`}
              fill="#0f172a"
            />
          ))}
          <rect x="25" y="32" width="12" height="90" fill="#475569" />
          <rect x="210" y="32" width="12" height="90" fill="#475569" />

          {/* Papan Rambu Kuning "JALAN MEMUTAR" */}
          <rect x="280" y="-55" width="380" height="96" rx="12" fill="#eab308" stroke="#0f172a" strokeWidth="4" />
          <text x="470" y="-15" fill="#0f172a" fontSize="22" fontWeight="900" textAnchor="middle">
            ↪️ JALAN MEMUTAR (JAUH)
          </text>
          <text x="470" y="18" fill="#451a03" fontSize="15" fontWeight="800" textAnchor="middle">
            Rute Lebih Panjang, Menanjak &amp; Berliku
          </text>
        </g>

        {/* Tiang Lampu Jalan Tua Sepanjang Jalan Memutar */}
        {[
          { x: 240, y: 920 },
          { x: 760, y: 780 },
          { x: 460, y: 580 },
        ].map((lamp, idx) => (
          <g key={`lamp-${idx}`} transform={`translate(${lamp.x}, ${lamp.y})`}>
            <circle cx="0" cy="0" r="110" fill="url(#streetLampGlow)" />
            <line x1="0" y1="0" x2="0" y2="260" stroke="#475569" strokeWidth="8" />
            <path d="M 0 0 Q -25 -18 -38 0" fill="none" stroke="#475569" strokeWidth="6" />
            <circle cx="-38" cy="4" r="10" fill="#fef08a" />
          </g>
        ))}
      </svg>

      {/* Siluet Perantau Lain di Kejauhan Atas Bukit (Scale 0.46) */}
      <div style={{ position: "absolute", top: 430, left: 480, zIndex: 18, opacity: 0.7 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.46} facing="right" action="walk" />
      </div>

      {/* Tokoh Utama Melangkah Menyusuri Jalan Memutar (Scale 0.66) */}
      <div
        style={{
          position: "absolute",
          top: walkY,
          left: walkX,
          zIndex: 25,
        }}
      >
        <DedaunCharacter role="perantau" scale={0.66} facing="right" action="carry_walk" />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 4. SCENE 4: JALAN MEMUTAR YANG MENYELAMATKAN DARI BADAI (1060 - 1440f)
// ============================================================================
const Scene4RahasiaWaktuMenyelamatkan: React.FC = () => {
  const frame = useCurrentFrame();

  const lightningFlash = frame % 70 < 5 ? 0.85 : 0.15;
  const sunRiseY = interpolate(frame, [0, 380], [340, 210], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0f172a" }}>
      <DedaunAtmosphere mood="sunrise_hope" leafCount={8} />

      {/* ================================================================ */}
      {/* FULL-CANVAS LIVING SCENE: TEBING AMAN VS JEMBATAN LURUS PUTUS    */}
      {/* ================================================================ */}
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="splitSky" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="45%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill="url(#splitSky)" />

        {/* Matahari Pagi Terbit di Sisi Kanan (Di Atas Bukit Jalan Memutar) */}
        <circle cx="820" cy={sunRiseY} r="130" fill="#fef08a" opacity="0.45" />
        <circle cx="820" cy={sunRiseY} r="75" fill="#fde047" />

        {/* ============================================================== */}
        {/* SISI KIRI BAWAH: "JALAN LURUS / CEPAT" YANG PUTUS DITERJANG BADAI */}
        {/* ============================================================== */}
        <g transform="translate(30, 360)">
          {/* Awan Badai Hitam Pekat di Atas Lembah Kiri */}
          <ellipse cx="220" cy="80" rx="210" ry="70" fill="#0f172a" />
          <ellipse cx="320" cy="100" rx="160" ry="55" fill="#1e293b" />
          {/* Sambaran Petir di Lembah Jalan Lurus */}
          <polyline
            points="210,130 165,245 215,245 155,390"
            fill="none"
            stroke="#fde047"
            strokeWidth="7"
            opacity={lightningFlash}
          />
          <polyline
            points="310,145 275,260 315,260 265,410"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="5"
            opacity={1 - lightningFlash * 0.5}
          />

          {/* Jembatan "Jalan Lurus" yang Runtuh / Putus di Tengah Jurang */}
          <rect x="0" y="380" width="155" height="36" fill="#475569" stroke="#ef4444" strokeWidth="3" />
          <polygon points="155,380 195,435 140,425" fill="#334155" />
          <rect x="315" y="380" width="135" height="36" fill="#475569" stroke="#ef4444" strokeWidth="3" />
          {/* Puing-puing Jembatan Jatuh ke Jurang */}
          <rect x="210" y="455" width="38" height="22" transform="rotate(28 210 455)" fill="#475569" />
          <rect x="255" y="510" width="44" height="24" transform="rotate(-18 255 510)" fill="#334155" />

          {/* Label Peringatan Jalan Lurus yang Runtuh */}
          <rect x="10" y="265" width="430" height="82" rx="12" fill="rgba(127, 29, 29, 0.94)" stroke="#ef4444" strokeWidth="3" />
          <text x="225" y="300" fill="#fca5a5" fontSize="18" fontWeight="900" textAnchor="middle">
            ⚡ &quot;JALAN LURUS&quot; YANG DULU DITANGISI:
          </text>
          <text x="225" y="328" fill="#ffffff" fontSize="15" fontWeight="700" textAnchor="middle">
            Ternyata Jembatannya Putus Diterjang Badai!
          </text>
        </g>

        {/* ============================================================== */}
        {/* SISI KANAN & DEPAN: BUKIT JALAN MEMUTAR YANG AMAN & BERBUNGA    */}
        {/* ============================================================== */}
        <path
          d="M 0 1220 Q 340 1090 580 980 Q 820 880 1080 900 L 1080 1920 L 0 1920 Z"
          fill="#15803d"
          stroke="#166534"
          strokeWidth="4"
        />
        <path
          d="M 180 1920 L 580 980 L 920 980 L 720 1920 Z"
          fill="#d97706"
          opacity="0.45"
        />

        {/* Pohon Rindang & Bunga-bunga Bermekaran di Bukit Jalan Memutar */}
        <g transform="translate(885, 760)">
          <rect x="-18" y="0" width="36" height="165" fill="#78350f" />
          <circle cx="0" cy="-55" r="95" fill="#16a34a" />
          <circle cx="-55" cy="-15" r="70" fill="#15803d" />
          <circle cx="55" cy="-15" r="70" fill="#22c55e" />
        </g>

        {/* Pagar Kayu Gardu Pandang Bukit */}
        {Array.from({ length: 12 }).map((_, p) => (
          <rect
            key={`fp-${p}`}
            x={380 + p * 58}
            y="955"
            width="12"
            height="85"
            rx="3"
            fill="#78350f"
            stroke="#451a03"
            strokeWidth="2"
          />
        ))}
        <line x1="370" y1="978" x2="1040" y2="978" stroke="#92400e" strokeWidth="8" />
        <line x1="370" y1="1012" x2="1040" y2="1012" stroke="#92400e" strokeWidth="8" />

        {/* Banner Hikmah Jalan Memutar */}
        <g transform="translate(460, 495)">
          <rect x="0" y="0" width="560" height="105" rx="16" fill="rgba(6, 78, 59, 0.94)" stroke="#34d399" strokeWidth="3.5" />
          <text x="280" y="42" fill="#6ee7b7" fontSize="20" fontWeight="900" textAnchor="middle">
            🌿 JALAN MEMUTAR = PENYELAMAT
          </text>
          <text x="280" y="74" fill="#ecfdf5" fontSize="16" fontWeight="700" textAnchor="middle">
            Keterlambatan yang Menjauhkan Kita dari Bencana
          </text>
        </g>
      </svg>

      {/* Karakter Proporsional di Gardu Pandang Bukit (Scale 0.62 - 0.66) */}
      <div style={{ position: "absolute", top: 655, left: 530, zIndex: 25 }}>
        <DedaunCharacter role="perantau" scale={0.66} facing="left" action="proud" />
      </div>
      <div style={{ position: "absolute", top: 670, left: 720, zIndex: 24 }}>
        <DedaunCharacter role="nenek" scale={0.62} facing="left" action="idle" />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 5. SCENE 5: DIPERTEMUKAN DENGAN TEMPAT BARU & ORANG TULUS (1440 - 1770f)
// ============================================================================
const Scene5KedaiTumbuhBersama: React.FC = () => {
  const frame = useCurrentFrame();
  const bulbGlow = 0.7 + Math.sin(frame * 0.2) * 0.3;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#271409" }}>
      <DedaunAtmosphere mood="golden_cafe" leafCount={9} />

      {/* ================================================================ */}
      {/* FULL-CANVAS LIVING SCENE: KEDAI KOPI & RUANG KARYA YANG HANGAT   */}
      {/* ================================================================ */}
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="warmEveningSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="40%" stopColor="#9a3412" />
            <stop offset="75%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill="url(#warmEveningSky)" />

        {/* Untaian Lampu Taman (Warm String Lights) Melintang di Atas Halaman Kedai */}
        <path d="M 0 210 Q 540 310 1080 190" fill="none" stroke="#451a03" strokeWidth="4" />
        <path d="M 0 330 Q 540 430 1080 310" fill="none" stroke="#451a03" strokeWidth="4" />
        {Array.from({ length: 11 }).map((_, l) => {
          const lx = 70 + l * 94;
          const ly1 = 210 + Math.sin((l / 10) * Math.PI) * 52;
          const ly2 = 330 + Math.sin((l / 10) * Math.PI) * 52;
          return (
            <g key={`bulb-${l}`}>
              <circle cx={lx} cy={ly1 + 10} r="18" fill="#fef08a" opacity={bulbGlow * 0.4} />
              <circle cx={lx} cy={ly1 + 10} r="8" fill="#fef9c3" />
              <circle cx={lx} cy={ly2 + 10} r="18" fill="#fef08a" opacity={bulbGlow * 0.4} />
              <circle cx={lx} cy={ly2 + 10} r="8" fill="#fef9c3" />
            </g>
          );
        })}

        {/* ============================================================== */}
        {/* BANGUNAN KEDAI KOPI & TOKO BUKU "TEMPAT BERTUMBUH"             */}
        {/* ============================================================== */}
        <g transform="translate(80, 440)">
          {/* Dinding Bata Ekspos & Kayu Hangat */}
          <rect x="0" y="0" width="920" height="660" rx="16" fill="#78350f" stroke="#451a03" strokeWidth="8" />
          {/* Atap Kanopi Garis Hijau-Krem Khas Kedai Klasik */}
          <polygon points="-35,-15 955,-15 985,68 -65,68" fill="#15803d" stroke="#052e16" strokeWidth="4" />
          {Array.from({ length: 10 }).map((_, s) => (
            <rect key={`stripe-${s}`} x={-20 + s * 96} y="-12" width="48" height="78" fill="#fef3c7" opacity="0.9" />
          ))}

          {/* Papan Nama Kedai */}
          <rect x="210" y="-78" width="500" height="64" rx="12" fill="#271409" stroke="#facc15" strokeWidth="4" />
          <text x="460" y="-38" fill="#fef08a" fontSize="24" fontWeight="900" textAnchor="middle">
            ☕ KEDAI &amp; RUANG KARYA &quot;SINGGAH&quot;
          </text>

          {/* Jendela Kaca Lebar Kedai yang Memancarkan Cahaya Hangat */}
          <rect x="55" y="105" width="360" height="290" rx="10" fill="#fef08a" stroke="#451a03" strokeWidth="8" opacity="0.88" />
          {/* Rak Buku & Tanaman di Dalam Jendela */}
          <line x1="65" y1="210" x2="405" y2="210" stroke="#92400e" strokeWidth="8" />
          <line x1="65" y1="305" x2="405" y2="305" stroke="#92400e" strokeWidth="8" />

          {/* Pintu Kayu Terbuka Ramah di Tengah */}
          <rect x="455" y="115" width="165" height="545" rx="8" fill="#451a03" stroke="#271409" strokeWidth="6" />
          <rect x="475" y="140" width="125" height="240" rx="6" fill="#fde047" opacity="0.8" />

          {/* Jendela Kanan & Meja Barista */}
          <rect x="655" y="105" width="215" height="290" rx="10" fill="#fef08a" stroke="#451a03" strokeWidth="8" opacity="0.88" />
        </g>

        {/* Lantai Teras Batu Alam & Taman Bunga di Depan Kedai (y: 1100..1920) */}
        <rect x="0" y="1100" width="1080" height="820" fill="#3e2723" stroke="#78350f" strokeWidth="4" />

        {/* 2 Meja Bundar Teras dengan Cangkir Kopi Berasap */}
        {[220, 820].map((tx, idx) => (
          <g key={`table-${idx}`} transform={`translate(${tx}, 1150)`}>
            <ellipse cx="0" cy="0" rx="95" ry="26" fill="#b45309" stroke="#451a03" strokeWidth="4" />
            <rect x="-12" y="24" width="24" height="115" fill="#451a03" />
            <ellipse cx="0" cy="140" rx="52" ry="14" fill="#271409" />
            {/* Cangkir Kopi Hangat */}
            <rect x="-35" y="-22" width="22" height="18" rx="4" fill="#f8fafc" />
            <rect x="18" y="-22" width="22" height="18" rx="4" fill="#f8fafc" />
          </g>
        ))}
      </svg>

      {/* ================================================================ */}
      {/* 7 KARAKTER PROPORSIONAL BERINTERAKSI HANGAT DI KEDAI (0.58-0.68) */}
      {/* ================================================================ */}
      {/* Meja Kiri: Sahabat-sahabat Baru Mengobrol */}
      <div style={{ position: "absolute", top: 760, left: 45, zIndex: 24 }}>
        <DedaunCharacter role="guru_honorer" scale={0.62} facing="right" action="laugh" />
      </div>
      <div style={{ position: "absolute", top: 775, left: 265, zIndex: 24 }}>
        <DedaunCharacter role="dokter" scale={0.60} facing="left" action="idle" />
      </div>

      {/* Tengah Depan Pintu Kedai: Tokoh Utama (Tuan Rumah) & Pasangan/Sahabat Tulus */}
      <div style={{ position: "absolute", top: 750, left: 420, zIndex: 28 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.68} facing="right" action="laugh" />
      </div>
      <div style={{ position: "absolute", top: 760, left: 565, zIndex: 28 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.65} facing="left" action="laugh" />
      </div>

      {/* Meja Kanan: Pengunjung & Tetangga yang Ramah */}
      <div style={{ position: "absolute", top: 770, left: 705, zIndex: 24 }}>
        <DedaunCharacter role="rakyat_jelata" scale={0.60} facing="right" action="idle" />
      </div>
      <div style={{ position: "absolute", top: 760, left: 885, zIndex: 24 }}>
        <DedaunCharacter role="pedagang_martabak" scale={0.62} facing="left" action="laugh" />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 6. SCENE 6: PENUTUP PUITIS — BERDAMAI DENGAN HARAPAN (1770 - 2149f)
// ============================================================================
const Scene6BerdamaiDenganHarapan: React.FC = () => {
  const frame = useCurrentFrame();
  const cardOpacity = interpolate(frame, [20, 75], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#1a0d08" }}>
      <DedaunAtmosphere mood="golden_cafe" leafCount={12} />

      {/* ================================================================ */}
      {/* FULL-CANVAS LIVING SCENE: SENJA KEEMASAN DI BALKON BUKIT KOTA    */}
      {/* ================================================================ */}
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="sunsetPeaceSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="32%" stopColor="#4c1d95" />
            <stop offset="62%" stopColor="#ea580c" />
            <stop offset="85%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#271409" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill="url(#sunsetPeaceSky)" />

        {/* Matahari Terbenam Hangat di Cakrawala Lembah */}
        <circle cx="540" cy="790" r="220" fill="#fef08a" opacity="0.35" />
        <circle cx="540" cy="790" r="135" fill="#fde047" opacity="0.8" />

        {/* Siluet Lembah Kota yang Berkilau Lampu Senja */}
        <path d="M 0 980 Q 280 860 540 910 T 1080 850 L 1080 1220 L 0 1220 Z" fill="#1e1b4b" />
        {Array.from({ length: 36 }).map((_, l) => (
          <circle
            key={`city-light-${l}`}
            cx={45 + ((l * 89) % 990)}
            cy={930 + ((l * 47) % 180)}
            r={3 + (l % 3)}
            fill="#fef08a"
            opacity="0.75"
          />
        ))}

        {/* Balkon Teras Kayu & Pagar Pembatas */}
        <rect x="0" y="1140" width="1080" height="780" fill="#271409" />
        <line x1="0" y1="1030" x2="1080" y2="1030" stroke="#78350f" strokeWidth="12" />
        {Array.from({ length: 18 }).map((_, r) => (
          <rect key={`bal-${r}`} x={25 + r * 60} y="1030" width="12" height="110" fill="#5c2d0c" />
        ))}
      </svg>

      {/* Kartu Refleksi Puitis Dedaun */}
      <div
        style={{
          position: "absolute",
          top: 185,
          left: "50%",
          transform: "translateX(-50%)",
          width: 900,
          opacity: cardOpacity,
          zIndex: 35,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(28, 15, 10, 0.9)",
            border: "3px solid #f59e0b",
            borderRadius: 22,
            padding: "28px 38px",
            textAlign: "center",
            boxShadow: "0 16px 40px rgba(0,0,0,0.75)",
          }}
        >
          <div style={{ fontSize: "24px", fontWeight: 900, color: "#fde047", marginBottom: 12 }}>
            🍂 SENI BERDAMAI DENGAN WAKTU
          </div>
          <div style={{ fontSize: "19px", fontWeight: 700, color: "#fef3c7", lineHeight: 1.55 }}>
            &ldquo;Terkadang, cara terbaik semesta menjaga kita adalah dengan menggagalkan rencana kita—demi memberikan akhir yang jauh lebih indah.&rdquo;
          </div>
        </div>
      </div>

      {/* Karakter Menikmati Senja dengan Tenang & Bahagia (Scale 0.65 - 0.68) */}
      <div style={{ position: "absolute", top: 735, left: 375, zIndex: 28 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.68} facing="right" action="proud" />
      </div>
      <div style={{ position: "absolute", top: 748, left: 535, zIndex: 28 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.65} facing="left" action="laugh" />
      </div>
      <div style={{ position: "absolute", top: 760, left: 175, zIndex: 26 }}>
        <DedaunCharacter role="guru_honorer" scale={0.62} facing="right" action="idle" />
      </div>
      <div style={{ position: "absolute", top: 760, left: 745, zIndex: 26 }}>
        <DedaunCharacter role="nenek" scale={0.60} facing="left" action="idle" />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ROOT COMPOSITION: SENI BERDAMAI EXPLAINER (GAYA DEDAUN)
// ============================================================================
export const SeniBerdamaiExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#1c0f0a" }}>
      {/* Audio Narasi Utama */}
      <Audio src={staticFile("audio/seni_berdamai_narasi.mp3")} volume={1} />

      {/* CoverBadge Detik 0 untuk IG Grid Safe Zone */}
      <CoverBadge
        label="RENUNGAN HIDUP"
        title="RENCANA YANG PATAH"
        titleUntil={45}
        dockAt={60}
      />

      {/* Watermark Negeri Dongeng */}
      <Watermark preset="negeri_dongeng" />

      {/* 6 Adegan Full-Canvas Living World (Gaya Dedaun) */}
      <Series>
        <Series.Sequence durationInFrames={355}>
          <Scene1KamarTargetMuda />
        </Series.Sequence>
        <Series.Sequence durationInFrames={375}>
          <Scene2HaltePenolakanHujan />
        </Series.Sequence>
        <Series.Sequence durationInFrames={330}>
          <Scene3JalanMemutarSunyi />
        </Series.Sequence>
        <Series.Sequence durationInFrames={380}>
          <Scene4RahasiaWaktuMenyelamatkan />
        </Series.Sequence>
        <Series.Sequence durationInFrames={330}>
          <Scene5KedaiTumbuhBersama />
        </Series.Sequence>
        <Series.Sequence durationInFrames={379}>
          <Scene6BerdamaiDenganHarapan />
        </Series.Sequence>
      </Series>

      {/* Subtitle Dedaun Word-by-Word Highlight */}
      <DedaunSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
