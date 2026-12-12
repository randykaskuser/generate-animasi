import React from "react";
import {
  AbsoluteFill,
  Audio,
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
import subtitlesData from "../content/kalah-cepat/subtitles.json";

export const DURATION_IN_FRAMES = 2580; // 86.0s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// 1. KOMPONEN ATMOSFER DEDAUN: DEBU CAHAYA & DAUN EMAS BERGUGURAN
// ============================================================================
const DedaunAtmosphere: React.FC<{ leafCount?: number; mood?: "night" | "dusk" | "city" | "nostalgia" }> = ({
  leafCount = 8,
  mood = "night",
}) => {
  const frame = useCurrentFrame();

  const particleColor =
    mood === "night"
      ? "rgba(148, 163, 184, "
      : mood === "dusk"
      ? "rgba(249, 115, 22, "
      : mood === "city"
      ? "rgba(239, 68, 68, "
      : "rgba(251, 191, 36, ";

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
      {/* Pendar Debu Halus Melayang */}
      {Array.from({ length: 12 }).map((_, i) => {
        const posX = (i * 95 + Math.sin(frame * 0.03 + i) * 60) % 1080;
        const posY = (220 + i * 110 + Math.cos(frame * 0.04 + i) * 50) % 1500;
        const pulse = (Math.sin(frame * 0.1 + i * 2) + 1) * 0.4 + 0.1;

        return (
          <div
            key={`dust-${i}`}
            style={{
              position: "absolute",
              top: posY,
              left: posX,
              width: 6,
              height: 6,
              borderRadius: "50%",
              backgroundColor: `${particleColor}${pulse})`,
              boxShadow: `0 0 12px ${particleColor}0.8)`,
            }}
          />
        );
      })}

      {/* Daun-daun Rezeki Melayang Lembut */}
      {Array.from({ length: leafCount }).map((_, i) => {
        const fallSpeed = 1.2 + (i % 3) * 0.4;
        const leafY = (frame * fallSpeed + i * 220) % 2000;
        const leafX = 100 + i * 115 + Math.sin(frame * 0.04 + i) * 45;
        const leafRotate = (frame * 1.5 + i * 45) % 360;
        const leafFill = i % 2 === 0 ? "#f59e0b" : "#d97706";

        return (
          <svg
            key={`leaf-${i}`}
            viewBox="0 0 24 24"
            width={24 + (i % 3) * 6}
            height={24 + (i % 3) * 6}
            style={{
              position: "absolute",
              top: leafY,
              left: leafX,
              transform: `rotate(${leafRotate}deg)`,
              opacity: 0.55,
            }}
          >
            <path
              d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z"
              fill={leafFill}
            />
          </svg>
        );
      })}
    </div>
  );
};

// ============================================================================
// 2. KOMPONEN VEKTOR SCENE 1: SCROLL LARUT MALAM & ILUSI FEED MEDSOS
// ============================================================================
const ScrollLarutMalam2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const screenGlow = Math.sin(frame * 0.1) * 0.15 + 0.85;
  const feedScroll = (frame * 1.2) % 180;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(15,23,42,0.6))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="midnightRoom" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="50%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>

          <linearGradient id="phoneScreenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>

          <linearGradient id="goldCardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>

        {/* Bingkai Kamar Kos Malam Hari */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#midnightRoom)" stroke="#334155" strokeWidth="4" />

        {/* Jendela Kamar dengan Bulan Sabit & Bintang */}
        <rect x="60" y="60" width="180" height="240" rx="12" fill="#020617" stroke="#475569" strokeWidth="3" />
        <line x1="150" y1="60" x2="150" y2="300" stroke="#475569" strokeWidth="2.5" />
        <line x1="60" y1="180" x2="240" y2="180" stroke="#475569" strokeWidth="2.5" />
        {/* Bulan Sabit */}
        <path d="M 120 110 A 18 18 0 0 0 135 130 A 14 14 0 0 1 120 110" fill="#fef08a" />
        {/* Bintang Gemerlap */}
        <circle cx="180" cy="100" r="2" fill="#ffffff" opacity="0.8" />
        <circle cx="200" cy="140" r="2.5" fill="#fde047" opacity="0.9" />
        <circle cx="90" cy="220" r="1.5" fill="#ffffff" opacity="0.7" />

        {/* Kasur Sederhana di Sudut */}
        <rect x="40" y="380" width="280" height="230" rx="14" fill="#1e293b" stroke="#334155" strokeWidth="2" />
        {/* Bantal Kumal */}
        <rect x="60" y="400" width="120" height="60" rx="10" fill="#334155" />
        {/* Selimut Tipis */}
        <rect x="40" y="470" width="280" height="140" fill="#0f172a" />

        {/* ================================================================ */}
        {/* SMARTPHONE BESAR DI TENGAH: FEED MEDIA SOSIAL PENUH FLEXING      */}
        {/* ================================================================ */}
        <g transform="translate(360, 45)">
          {/* Bayangan Pendar Layar HP ke Wajah */}
          <ellipse cx="210" cy="270" rx="230" ry="260" fill="#38bdf8" opacity={screenGlow * 0.12} />

          {/* Bodi Smartphone */}
          <rect x="30" y="10" width="360" height="520" rx="36" fill="#020617" stroke="#64748b" strokeWidth="6" />
          <rect x="45" y="30" width="330" height="480" rx="22" fill="url(#phoneScreenGrad)" />

          {/* Kamera Depan Notch */}
          <rect x="160" y="18" width="100" height="14" rx="7" fill="#0f172a" />
          <circle cx="210" cy="25" r="3.5" fill="#334155" />

          {/* Top Bar Instagram / Medsos */}
          <rect x="45" y="30" width="330" height="42" fill="#0f172a" opacity="0.8" />
          <text x="70" y="58" fill="#ffffff" fontSize="16" fontWeight="900" fontFamily="sans-serif">
            Story Teman Sebaya
          </text>
          <circle cx="340" cy="51" r="5" fill="#ef4444" />

          {/* Feed Content Melayang (Scroll Effect) */}
          <g transform={`translate(0, ${-feedScroll * 0.3})`}>
            {/* Postingan 1: Saldo Rekening Ratusan Juta */}
            <g transform="translate(65, 90)">
              <rect x="0" y="0" width="290" height="135" rx="14" fill="#0f172a" stroke="#eab308" strokeWidth="2.5" />
              <rect x="15" y="15" width="40" height="40" rx="20" fill="#f59e0b" />
              <text x="35" y="40" fill="#000000" fontSize="18" fontWeight="900" textAnchor="middle">
                💰
              </text>
              <text x="65" y="33" fill="#94a3b8" fontSize="12" fontWeight="700">
                MUTASI REKENING INSTAN
              </text>
              <text x="65" y="50" fill="#22c55e" fontSize="13" fontWeight="900">
                BERHASIL DITRANSFER
              </text>
              {/* Angka Saldo Raksasa */}
              <rect x="15" y="65" width="260" height="52" rx="8" fill="#14532d" stroke="#22c55e" strokeWidth="1.5" />
              <text x="145" y="100" fill="#4ade80" fontSize="22" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
                Rp 985.450.000,-
              </text>
            </g>

            {/* Postingan 2: Kunci Mobil Sport Baru */}
            <g transform="translate(65, 245)">
              <rect x="0" y="0" width="290" height="145" rx="14" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
              <rect x="15" y="15" width="40" height="40" rx="20" fill="#3b82f6" />
              <text x="35" y="40" fill="#ffffff" fontSize="18" fontWeight="900" textAnchor="middle">
                🏎️
              </text>
              <text x="65" y="33" fill="#e2e8f0" fontSize="13" fontWeight="900">
                Alhamdulillah mobil baru!
              </text>
              <text x="65" y="50" fill="#a5b4fc" fontSize="11" fontWeight="600">
                Usia 22 tahun bisa beli cash ✨
              </text>
              {/* Kunci Mobil Mewah Vektor */}
              <rect x="15" y="65" width="260" height="65" rx="8" fill="#0f172a" />
              <circle cx="65" cy="98" r="18" fill="#64748b" />
              <rect x="75" y="94" width="40" height="8" rx="2" fill="#cbd5e1" />
              <text x="140" y="104" fill="#fbbf24" fontSize="14" fontWeight="800">
                "Kerja cerdas, bro!"
              </text>
            </g>

            {/* Postingan 3: Pamer Uang Segepok */}
            <g transform="translate(65, 410)">
              <rect x="0" y="0" width="290" height="110" rx="14" fill="#312e81" stroke="#c084fc" strokeWidth="2" />
              <text x="25" y="35" fill="#f43f5e" fontSize="14" fontWeight="900">
                💵 Gak perlu capek UMR lagi!
              </text>
              <text x="25" y="60" fill="#cbd5e1" fontSize="12" fontWeight="600">
                Modal klik doang, saldo ngalir terus 🚀
              </text>
            </g>
          </g>
        </g>

        {/* Badge Peringatan: Ilusi Layar Kaca */}
        <g transform="translate(140, 560)">
          <rect x="0" y="0" width="580" height="48" rx="12" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
          <text x="290" y="30" fill="#fde047" fontSize="16" fontWeight="900" textAnchor="middle">
            ⚠️ MERASA TERPANGGANG KETIKA MELIHAT KEBERHASILAN ORANG LAIN
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. KOMPONEN VEKTOR SCENE 2: KERINGAT SUBUH & GAJI HALAL YANG SEDERHANA
// ============================================================================
const KeringatSubuh2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const steamCoffee = Math.sin(frame * 0.08) * 6;
  const rainOffset = (frame * 6) % 80;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(30,41,59,0.5))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="dawnSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="40%" stopColor="#1e293b" />
            <stop offset="80%" stopColor="#334155" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          <linearGradient id="woodDesk" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>
        </defs>

        {/* Background Langit Subuh Dingin Berkabut */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#dawnSky)" stroke="#64748b" strokeWidth="4" />

        {/* Gerimis Pagi Subuh */}
        {Array.from({ length: 16 }).map((_, i) => (
          <line
            key={`rain-${i}`}
            x1={50 + i * 50}
            y1={40 + ((i * 30 + rainOffset) % 300)}
            x2={35 + i * 50}
            y2={70 + ((i * 30 + rainOffset) % 300)}
            stroke="#94a3b8"
            strokeWidth="1.5"
            opacity="0.4"
          />
        ))}

        {/* Siluet Lampu Jalan & Motor Bebek Tua di Luar Jendela */}
        <g transform="translate(60, 60)">
          {/* Tiang Lampu Jalan Kuning Temaram */}
          <line x1="120" y1="20" x2="120" y2="280" stroke="#1e293b" strokeWidth="8" />
          <path d="M 120 20 Q 150 10 160 30" fill="none" stroke="#1e293b" strokeWidth="6" />
          <circle cx="160" cy="35" r="14" fill="#fef08a" opacity="0.9" filter="drop-shadow(0 0 15px #facc15)" />

          {/* Siluet Motor Bebek Tua */}
          <g transform="translate(160, 160)">
            {/* Roda Depan & Belakang */}
            <circle cx="40" cy="100" r="30" fill="#0f172a" stroke="#64748b" strokeWidth="4" />
            <circle cx="160" cy="100" r="30" fill="#0f172a" stroke="#64748b" strokeWidth="4" />
            {/* Rangka Motor */}
            <path d="M 40 100 L 90 70 L 140 70 L 160 100" stroke="#334155" strokeWidth="6" fill="none" />
            <path d="M 90 70 L 110 30 L 130 30" stroke="#334155" strokeWidth="6" fill="none" />
            {/* Jok Motor */}
            <rect x="90" y="55" width="55" height="15" rx="5" fill="#0f172a" />
            {/* Helm Sederhana Tergantung */}
            <circle cx="120" cy="40" r="14" fill="#3b82f6" />
          </g>
        </g>

        {/* Meja Kayu Sederhana Tempat Menaruh Amplop Gaji & Kopi */}
        <g transform="translate(420, 120)">
          <rect x="0" y="60" width="380" height="280" rx="16" fill="url(#woodDesk)" stroke="#92400e" strokeWidth="3" />

          {/* Secangkir Kopi Hitam Panas */}
          <g transform="translate(50, 90)">
            <rect x="15" y="30" width="45" height="40" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
            <path d="M 60 38 Q 75 48 60 60" fill="none" stroke="#cbd5e1" strokeWidth="3" />
            <ellipse cx="37" cy="34" rx="20" ry="7" fill="#451a03" />

            {/* Asap Kopi Panas */}
            <path
              d={`M 32 25 Q ${28 + steamCoffee} 12 ${38 - steamCoffee} 0 Q ${42 + steamCoffee} -10 35 -20`}
              fill="none"
              stroke="#f1f5f9"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.65"
            />
          </g>

          {/* Amplop Cokelat Gaji Bulanan Halal */}
          <g transform="translate(160, 110)">
            <rect x="0" y="0" width="180" height="120" rx="6" fill="#d97706" stroke="#b45309" strokeWidth="2.5" />
            <polygon points="0,0 90,60 180,0" fill="#b45309" stroke="#78350f" strokeWidth="1.5" />
            <rect x="25" y="45" width="130" height="50" rx="4" fill="#fef3c7" />
            <text x="90" y="68" fill="#78350f" fontSize="12" fontWeight="900" textAnchor="middle">
              AMPLOP GAJI HALAL
            </text>
            <text x="90" y="85" fill="#15803d" fontSize="14" fontWeight="900" textAnchor="middle">
              Rp 3.200.000,-
            </text>
          </g>

          {/* Jam Weker Kayu Tua (Waktu Berjalan Cepat) */}
          <g transform="translate(70, 200)">
            <circle cx="35" cy="35" r="28" fill="#fef08a" stroke="#ca8a04" strokeWidth="3" />
            <circle cx="35" cy="35" r="3" fill="#000000" />
            <line x1="35" y1="35" x2="35" y2="18" stroke="#000000" strokeWidth="2.5" />
            <line x1="35" y1="35" x2="48" y2="35" stroke="#ef4444" strokeWidth="2" />
            <text x="80" y="40" fill="#fde047" fontSize="13" fontWeight="900">
              04:45 WIB
            </text>
          </g>
        </g>

        {/* Kutipan Reflektif: Peluh Kejujuran */}
        <g transform="translate(100, 480)">
          <rect x="0" y="0" width="660" height="110" rx="16" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <text x="330" y="38" fill="#38bdf8" fontSize="20" fontWeight="900" textAnchor="middle">
            KITA TIDAK PERNAH KALAH CEPAT
          </text>
          <text x="330" y="68" fill="#f8fafc" fontSize="15" fontWeight="700" textAnchor="middle">
            Nafkah Halal yang Kamu Bawa Pulang adalah Kemuliaan Sejati
          </text>
          <text x="330" y="93" fill="#cbd5e1" fontSize="13" fontWeight="600" textAnchor="middle">
            Walau Terasa Pas-Pasan, Ia Menghidupi Jiwa Tanpa Menyimpan Rasa Bersalah
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 4. KOMPONEN VEKTOR SCENE 3: ILUSI PANGGUNG SANDIWARA & JEBAKAN JALAN PINTAS
// ============================================================================
const TopengJalanPintas2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const alertBlink = frame % 20 < 10 ? 1 : 0.4;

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
          <linearGradient id="dramaStageGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <linearGradient id="ruinDarkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#450a0a" />
            <stop offset="100%" stopColor="#18181b" />
          </linearGradient>
        </defs>

        {/* Frame Dasar Kartu Split */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="#090d16" stroke="#ef4444" strokeWidth="4" />

        {/* Garis Pembagi Tengah (Dua Sisi Realitas) */}
        <line x1="430" y1="20" x2="430" y2="480" stroke="#facc15" strokeWidth="4" strokeDasharray="10 8" />

        {/* ================================================================ */}
        {/* SISI KIRI: PANGGUNG DEPAN (FLEXING SEWAAN & EDITAN)              */}
        {/* ================================================================ */}
        <g transform="translate(35, 70)">
          <rect x="0" y="0" width="375" height="390" rx="16" fill="url(#dramaStageGrad)" stroke="#6366f1" strokeWidth="2.5" />

          {/* Header Sisi Kiri */}
          <rect x="25" y="20" width="325" height="40" rx="8" fill="#4338ca" />
          <text x="187" y="46" fill="#e0e7ff" fontSize="15" fontWeight="900" textAnchor="middle">
            🎭 PANGGUNG DEPAN (ILUSI KONTEN)
          </text>

          {/* Kamera Ring Light Vektor */}
          <circle cx="70" cy="115" r="28" fill="none" stroke="#ffffff" strokeWidth="8" opacity="0.9" />
          <circle cx="70" cy="115" r="28" fill="none" stroke="#38bdf8" strokeWidth="3" opacity="0.8" />
          <rect x="58" y="100" width="24" height="30" rx="4" fill="#020617" />

          {/* Mobil Mewah Sewaan dengan Stempel "SEWAAN" */}
          <g transform="translate(125, 80)">
            <rect x="0" y="0" width="220" height="75" rx="8" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
            <text x="110" y="30" fill="#f8fafc" fontSize="13" fontWeight="900" textAnchor="middle">
              🏎️ MOBIL MEWAH SEWAAN
            </text>
            <rect x="35" y="42" width="150" height="24" rx="4" fill="#dc2626" />
            <text x="110" y="58" fill="#ffffff" fontSize="11" fontWeight="900" textAnchor="middle">
              ⚠️ KHUSUS FOTO KONTEN
            </text>
          </g>

          {/* Saldo Rekening Hasil Manipulasi Inspect Element */}
          <g transform="translate(25, 180)">
            <rect x="0" y="0" width="325" height="90" rx="10" fill="#0f172a" stroke="#22c55e" strokeWidth="2" />
            <text x="20" y="30" fill="#94a3b8" fontSize="12" fontWeight="700">
              TAMPILAN SALDO REKAYASA:
            </text>
            <text x="20" y="60" fill="#4ade80" fontSize="20" fontWeight="900" fontFamily="sans-serif">
              Rp 1.500.000.000,-
            </text>
            <rect x="180" y="20" width="130" height="22" rx="4" fill="#78350f" />
            <text x="245" y="35" fill="#fef08a" fontSize="10" fontWeight="900" textAnchor="middle">
              EDITAN INSPECT ELEMEN
            </text>
          </g>

          {/* Status Validasi Semu */}
          <g transform="translate(25, 290)">
            <rect x="0" y="0" width="325" height="70" rx="10" fill="#312e81" />
            <text x="162" y="32" fill="#c7d2fe" fontSize="13" fontWeight="800" textAnchor="middle">
              "Kelihatannya Sukses di Mata Netizen..."
            </text>
            <text x="162" y="52" fill="#f43f5e" fontSize="12" fontWeight="700" textAnchor="middle">
              Demi Like & Tepuk Tangan Semu
            </text>
          </g>
        </g>

        {/* ================================================================ */}
        {/* SISI KANAN: REALITAS KELAM (JUDI ONLINE & JERATAN PINJOL)        */}
        {/* ================================================================ */}
        <g transform="translate(450, 70)">
          <rect x="0" y="0" width="375" height="390" rx="16" fill="url(#ruinDarkGrad)" stroke="#ef4444" strokeWidth="2.5" />

          {/* Header Sisi Kanan */}
          <rect x="25" y="20" width="325" height="40" rx="8" fill="#991b1b" />
          <text x="187" y="46" fill="#fee2e2" fontSize="15" fontWeight="900" textAnchor="middle">
            💀 REALITAS KELAM DI BALIK LAYAR
          </text>

          {/* Mesin Taruhan Judi Online yang Menjerat */}
          <g transform="translate(25, 80)">
            <rect x="0" y="0" width="325" height="85" rx="10" fill="#0f172a" stroke="#ef4444" strokeWidth="2" />
            <text x="20" y="28" fill="#f87171" fontSize="13" fontWeight="900">
              🎰 RACUN JUDI & TARUHAN ONLINE
            </text>
            {/* Slot Angka Berputar Menipu */}
            <g transform="translate(20, 38)">
              <rect x="0" y="0" width="80" height="36" rx="4" fill="#18181b" stroke="#7f1d1d" strokeWidth="1.5" />
              <text x="40" y="25" fill="#eab308" fontSize="18" fontWeight="900" textAnchor="middle">
                {frame % 15 < 7 ? "777" : "XXX"}
              </text>
              <rect x="95" y="0" width="190" height="36" rx="4" fill="#450a0a" />
              <text x="190" y="23" fill="#fca5a5" fontSize="12" fontWeight="800" textAnchor="middle">
                99% PASTI RUNGKAD & HANCUR
              </text>
            </g>
          </g>

          {/* Surat Somasi & Tagihan Utang Pinjol */}
          <g transform="translate(25, 185)">
            <rect x="0" y="0" width="325" height="95" rx="10" fill="#1c1917" stroke="#b91c1c" strokeWidth="2" />
            <rect x="15" y="15" width="295" height="30" rx="6" fill="#7f1d1d" opacity={alertBlink} />
            <text x="162" y="35" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle">
              🚨 SURAT PENAGIHAN PINJOL & BUNGA
            </text>
            <text x="162" y="65" fill="#fca5a5" fontSize="12" fontWeight="700" textAnchor="middle">
              Tabungan Lenyap, Rumah Digadaikan
            </text>
            <text x="162" y="82" fill="#ef4444" fontSize="11" fontWeight="800" textAnchor="middle">
              Keluarga Terpecah Demi Bayar Bunga Utang
            </text>
          </g>

          {/* Status Kenyataan Pahit */}
          <g transform="translate(25, 300)">
            <rect x="0" y="0" width="325" height="60" rx="10" fill="#0f172a" />
            <text x="162" y="28" fill="#f87171" fontSize="13" fontWeight="900" textAnchor="middle">
              KEMENANGAN SEMU BERUJUNG PENJARA
            </text>
            <text x="162" y="48" fill="#cbd5e1" fontSize="11" fontWeight="600" textAnchor="middle">
              Masa Depan Hangus Demi Jalan Pintas
            </text>
          </g>
        </g>

        {/* Banner Penyadaran */}
        <g transform="translate(100, 490)">
          <rect x="0" y="0" width="660" height="105" rx="16" fill="#0f172a" stroke="#eab308" strokeWidth="3" />
          <text x="330" y="38" fill="#fde047" fontSize="20" fontWeight="900" textAnchor="middle">
            JANGAN PERNAH TERTIPU OLEH KILAU SEMENTARA
          </text>
          <text x="330" y="68" fill="#ffffff" fontSize="15" fontWeight="700" textAnchor="middle">
            Apa Gunanya Pamer Harta Jika Diperoleh dari Cara yang Menghancurkan Jiwa?
          </text>
          <text x="330" y="92" fill="#cbd5e1" fontSize="13" fontWeight="600" textAnchor="middle">
            Jalan Pintas Selalu Meminta Tebusan yang Jauh Lebih Mahal dari yang Kamu Bayangkan
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 5. KOMPONEN VEKTOR SCENE 4: METAFORA POHON REZEKI BERAKAR KOKOH
// ============================================================================
const PohonRezekiBerakar2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const stormSway = Math.sin(frame * 0.2) * 16;
  const leafBreeze = Math.sin(frame * 0.08) * 8;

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
          <linearGradient id="natureSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#064e3b" />
            <stop offset="60%" stopColor="#047857" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>

          <linearGradient id="soilGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="100%" stopColor="#1c1917" />
          </linearGradient>
        </defs>

        {/* Frame Dasar Kartu Alam */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#natureSkyGrad)" stroke="#34d399" strokeWidth="4" />

        {/* Garis Tanah Subur & Bawah Tanah */}
        <rect x="20" y="360" width="820" height="250" fill="url(#soilGrad)" rx="12" />
        <line x1="20" y1="360" x2="840" y2="360" stroke="#84cc16" strokeWidth="6" />

        {/* ================================================================ */}
        {/* SISI KIRI: POHON RAPUH JALAN PINTAS (TUMBANG DISAPU BADAI)       */}
        {/* ================================================================ */}
        <g transform="translate(60, 40)">
          {/* Awan Badai Gelap Menghantam */}
          <ellipse cx="140" cy="80" rx="90" ry="40" fill="#0f172a" opacity="0.85" />
          <line x1="120" y1="120" x2="90" y2="170" stroke="#facc15" strokeWidth="3" />

          {/* Batang Pohon Kering Miring Mau Patah */}
          <g transform={`rotate(${stormSway}, 140, 320)`}>
            <line x1="140" y1="320" x2="140" y2="150" stroke="#78350f" strokeWidth="16" strokeLinecap="round" />
            <line x1="140" y1="220" x2="80" y2="170" stroke="#78350f" strokeWidth="8" />
            <line x1="140" y1="200" x2="200" y2="160" stroke="#78350f" strokeWidth="8" />
            {/* Ranting Patah */}
            <line x1="140" y1="180" x2="160" y2="200" stroke="#451a03" strokeWidth="6" strokeDasharray="6 4" />
          </g>

          {/* Akar Sangat Dangkal (Gampang Tercabut) */}
          <path d="M 130 320 Q 110 340 100 350" stroke="#b45309" strokeWidth="5" fill="none" />
          <path d="M 150 320 Q 170 340 180 345" stroke="#b45309" strokeWidth="5" fill="none" />

          {/* Label Pohon Rapuh */}
          <rect x="20" y="270" width="240" height="42" rx="8" fill="#7f1d1d" stroke="#ef4444" strokeWidth="2" />
          <text x="140" y="296" fill="#fecaca" fontSize="13" fontWeight="900" textAnchor="middle">
            ❌ HARTA INSTAN: RAPUH & CEPAT TUMBANG
          </text>
        </g>

        {/* ================================================================ */}
        {/* SISI KANAN: POHON JATI HALAL (RINDANG & BERAKAR EMAS KOKOH)      */}
        {/* ================================================================ */}
        <g transform="translate(460, 40)">
          {/* Cahaya Mentari Hangat Menyinari */}
          <circle cx="260" cy="70" r="45" fill="#fef08a" opacity="0.9" filter="drop-shadow(0 0 25px #fde047)" />

          {/* Rimbun Daun Hijau Segar */}
          <g transform={`translate(${leafBreeze}, 0)`}>
            <circle cx="160" cy="150" r="75" fill="#15803d" />
            <circle cx="120" cy="170" r="60" fill="#16a34a" />
            <circle cx="200" cy="170" r="60" fill="#22c55e" />
            <circle cx="160" cy="110" r="55" fill="#4ade80" />

            {/* Buah Kebaikan Kuning Ranum */}
            <circle cx="130" cy="150" r="10" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
            <circle cx="180" cy="130" r="10" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
            <circle cx="160" cy="180" r="10" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
          </g>

          {/* Batang Pohon Jati Kokoh */}
          <path d="M 145 190 L 140 320 L 180 320 L 175 190 Z" fill="#78350f" stroke="#451a03" strokeWidth="4" />

          {/* Jalinan Akar Emas Menancap Jauh ke Bawah Tanah */}
          <g transform="translate(0, 320)">
            <path d="M 145 0 Q 120 60 70 120 Q 40 160 20 220" stroke="#facc15" strokeWidth="8" fill="none" />
            <path d="M 175 0 Q 200 70 250 130 Q 280 180 300 230" stroke="#facc15" strokeWidth="8" fill="none" />
            <path d="M 160 0 Q 160 80 150 150 Q 140 210 130 250" stroke="#fef08a" strokeWidth="6" fill="none" />
            <path d="M 120 70 Q 80 110 50 140" stroke="#eab308" strokeWidth="4" fill="none" />
            <path d="M 210 80 Q 240 120 260 160" stroke="#eab308" strokeWidth="4" fill="none" />
          </g>

          {/* Label Pohon Halal */}
          <rect x="30" y="270" width="260" height="42" rx="8" fill="#14532d" stroke="#4ade80" strokeWidth="2" />
          <text x="160" y="296" fill="#bbf7d0" fontSize="13" fontWeight="900" textAnchor="middle">
            ✨ REZEKI HALAL: BERAKAR KUAT & BERKAH
          </text>
        </g>

        {/* Kutipan Penutup Metafora */}
        <g transform="translate(100, 500)">
          <rect x="0" y="0" width="660" height="95" rx="14" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="330" y="38" fill="#fde047" fontSize="20" fontWeight="900" textAnchor="middle">
            REZIKI SEJATINYA ADALAH PERTUMBUHAN AKAR
          </text>
          <text x="330" y="68" fill="#ffffff" fontSize="15" fontWeight="700" textAnchor="middle">
            Mungkin Tidak Terlihat dari Atas, Tapi Ia Menopang Hidupmu Selamanya
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 6. KOMPONEN VEKTOR SCENE 5: KETENANGAN RUMAH & MAKAN DENGAN BERSYUKUR
// ============================================================================
const RumahKetenangan2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const warmLightPulse = Math.sin(frame * 0.06) * 0.1 + 0.9;
  const foodSteam = Math.sin(frame * 0.1) * 5;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(180,83,9,0.4))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="warmHomeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="50%" stopColor="#92400e" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>

          <radialGradient id="lampGlow" cx="50%" cy="30%" r="60%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ruang Makan Hangat */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#warmHomeGrad)" stroke="#f59e0b" strokeWidth="4" />

        {/* Pendar Lampu Gantung Hangat */}
        <ellipse cx="430" cy="180" rx="360" ry="240" fill="url(#lampGlow)" opacity={warmLightPulse} />

        {/* Lampu Gantung Antik */}
        <line x1="430" y1="10" x2="430" y2="110" stroke="#0f172a" strokeWidth="4" />
        <path d="M 390 120 L 470 120 L 450 150 L 410 150 Z" fill="#ca8a04" stroke="#78350f" strokeWidth="2" />
        <circle cx="430" cy="155" r="14" fill="#fef08a" opacity="0.95" />

        {/* Jendela Rumah Memperlihatkan Pepohonan Sore */}
        <rect x="70" y="80" width="180" height="220" rx="10" fill="#1e3a5f" stroke="#78350f" strokeWidth="6" />
        <line x1="160" y1="80" x2="160" y2="300" stroke="#78350f" strokeWidth="4" />
        <line x1="70" y1="190" x2="250" y2="190" stroke="#78350f" strokeWidth="4" />
        <circle cx="210" cy="130" r="22" fill="#f97316" opacity="0.8" />

        {/* Meja Makan Kayu Bundar Penuh Hidangan Sederhana */}
        <g transform="translate(180, 260)">
          {/* Daun Meja Bundar */}
          <ellipse cx="250" cy="140" rx="250" ry="90" fill="#78350f" stroke="#ca8a04" strokeWidth="4" />
          <ellipse cx="250" cy="135" rx="240" ry="80" fill="#92400e" />

          {/* Tudung Saji Bambu Terbuka */}
          <path d="M 160 115 Q 210 60 260 115 Z" fill="#d97706" stroke="#78350f" strokeWidth="2" />

          {/* Piring Nasi Putih Hangat */}
          <ellipse cx="320" cy="130" rx="40" ry="20" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          <path d="M 295 125 Q 320 105 345 125 Z" fill="#ffffff" />
          {/* Uap Nasi */}
          <path
            d={`M 320 110 Q ${315 + foodSteam} 95 ${325 - foodSteam} 80`}
            fill="none"
            stroke="#f1f5f9"
            strokeWidth="2"
            opacity="0.7"
          />

          {/* Sepiring Tempe Goreng & Tahu Hangat */}
          <ellipse cx="210" cy="150" rx="45" ry="20" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="185" y="140" width="22" height="12" rx="3" fill="#ca8a04" transform="rotate(-15, 195, 145)" />
          <rect x="210" y="142" width="22" height="12" rx="3" fill="#d97706" transform="rotate(10, 220, 148)" />

          {/* Mangkok Sayur Bening Segar */}
          <ellipse cx="140" cy="125" rx="35" ry="18" fill="#15803d" stroke="#166534" strokeWidth="2" />
          <ellipse cx="140" cy="122" rx="30" ry="14" fill="#86efac" opacity="0.6" />

          {/* Dua Gelas Teh Hangat */}
          <rect x="380" y="115" width="20" height="26" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x="410" y="125" width="20" height="26" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        </g>

        {/* Lencana Ketenangan Batin */}
        <g transform="translate(100, 480)">
          <rect x="0" y="0" width="660" height="110" rx="16" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <text x="330" y="38" fill="#fde047" fontSize="20" fontWeight="900" textAnchor="middle">
            TIDAK ADA YANG MENGALAHKAN MAKAN DENGAN TENANG
          </text>
          <text x="330" y="68" fill="#ffffff" fontSize="15" fontWeight="700" textAnchor="middle">
            Tanpa Perlu Takut Dikejar Polisi, Penagih Utang, atau Rasa Dosa
          </text>
          <text x="330" y="93" fill="#fef3c7" fontSize="13" fontWeight="600" textAnchor="middle">
            Rezeki Halal Membawa Berkah Tidur Nyenyak dan Senyum Hangat Keluarga
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 7. KOMPONEN VEKTOR SCENE 6: JALAN BERKAH & REZEKI TAK SALAH ALAMAT
// ============================================================================
const JalanBerkahDedaun2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const sunPulse = Math.sin(frame * 0.05) * 10;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(245,158,11,0.45))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="morningSunriseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="40%" stopColor="#fef08a" />
            <stop offset="80%" stopColor="#bbf7d0" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>

          <radialGradient id="sunBurst" cx="50%" cy="30%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="40%" stopColor="#fde047" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Frame Kartu Fajar Kemenangan Sejati */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#morningSunriseGrad)" stroke="#f59e0b" strokeWidth="4" />

        {/* Pendar Sinar Matahari Pagi (God Rays) */}
        <circle cx="430" cy="180" r={160 + sunPulse} fill="url(#sunBurst)" />

        {/* Bukit-Bukit Hijau Menyambut Pagi */}
        <path d="M 10 380 Q 220 300 440 350 Q 660 400 850 320 L 850 630 L 10 630 Z" fill="#15803d" />
        <path d="M 10 440 Q 300 370 550 420 Q 720 450 850 400 L 850 630 L 10 630 Z" fill="#166534" />

        {/* Jalan Setapak Tanah Berliku Menuju Cahaya Fajar */}
        <path
          d="M 430 350 Q 420 420 460 480 Q 500 540 430 630 L 370 630 Q 440 540 400 480 Q 370 420 410 350 Z"
          fill="#d97706"
          stroke="#b45309"
          strokeWidth="2"
        />

        {/* Siluet Pepohonan Rindang di Tepi Jalan */}
        <circle cx="160" cy="330" r="50" fill="#047857" />
        <line x1="160" y1="380" x2="160" y2="430" stroke="#78350f" strokeWidth="10" />

        <circle cx="720" cy="310" r="55" fill="#047857" />
        <line x1="720" y1="365" x2="720" y2="420" stroke="#78350f" strokeWidth="12" />

        {/* Daun-daun Emas Berguguran di Udara */}
        {Array.from({ length: 6 }).map((_, i) => (
          <ellipse
            key={`gold-leaf-${i}`}
            cx={250 + i * 80 + Math.sin(frame * 0.05 + i) * 30}
            cy={220 + ((i * 45 + frame * 1.5) % 300)}
            rx="12"
            ry="6"
            fill="#facc15"
            transform={`rotate(${frame * 2 + i * 40}, ${250 + i * 80}, ${220 + ((i * 45 + frame * 1.5) % 300)})`}
            opacity="0.8"
          />
        ))}

        {/* Kartu Pesan Keberkahan Rezeki */}
        <g transform="translate(100, 470)">
          <rect x="0" y="0" width="660" height="125" rx="18" fill="#0f172a" stroke="#facc15" strokeWidth="3.5" />
          <text x="330" y="38" fill="#fef08a" fontSize="22" fontWeight="900" textAnchor="middle" letterSpacing="0.5">
            REZEKIMU TIDAK AKAN PERNAH TERTUKAR
          </text>
          <text x="330" y="70" fill="#ffffff" fontSize="16" fontWeight="700" textAnchor="middle">
            Berjalanlah dengan Tenang, Tegak, & Terhormat di Jalanmu
          </text>
          <text x="330" y="98" fill="#fde047" fontSize="14" fontWeight="600" textAnchor="middle">
            Kebaikan dan Rezeki yang Berkah Tidak Akan Pernah Salah Alamat ✨
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 8. KOMPOSISI UTAMA: KalahCepatExplainer
// ============================================================================
export const KalahCepatExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16" }} durationInFrames={2392}>
      {/* 1. Track Audio Narasi Utama Edge-TTS */}
      <Audio src={staticFile("audio/kalah_cepat_narasi.mp3")} />

      {/* 2. Rangkaian Seri Adegan (6 Scene Terstruktur Total 2580 Frame / 86.0s) */}
      <Series>
        {/* ================================================================== */}
        {/* SCENE 1 (0 - 390 frames / 0 - 13.0s)                                */}
        {/* Sesak di Larut Malam & Ilusi Feed Media Sosial                     */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={390}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #020617 0%, #0f172a 40%, #1e1b4b 100%)" }}>
            <DedaunAtmosphere mood="night" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#1e1b4b",
                border: "2px solid #818cf8",
                borderRadius: "9999px",
                color: "#c7d2fe",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(99,102,241,0.4)",
                zIndex: 20,
              }}
            >
              📱 ILUSI LAYAR DIGITAL
            </div>

            {/* Header Judul */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#090d16",
                border: "3px solid #818cf8",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#fde047", fontFamily: "Poppins, sans-serif" }}>
                SESAK DI LARUT MALAM
              </div>
              <div style={{ fontSize: "15px", color: "#e0e7ff", fontWeight: 700, marginTop: "4px" }}>
                Melihat Flexing Saldo Ratusan Juta & Kemewahan Instan Teman Sebaya
              </div>
            </div>

            {/* Ilustrasi Scroll Larut Malam */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <ScrollLarutMalam2D scale={0.96} />
            </div>

            {/* Lantai Kamar Sederhana */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#020617",
                borderTop: "6px solid #334155",
                zIndex: 5,
              }}
            />

            {/* Karakter Duduk Termenung */}
            <div style={{ position: "absolute", bottom: "22%", left: "12%", zIndex: 15 }}>
              <DedaunCharacter role="perantau" facing="right" scale={0.94} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 2 (390 - 840 frames / 13.0 - 28.0s / 450 frames)             */}
        {/* Bangun Subuh Memeras Keringat Demi Nafkah Halal                    */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={450}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #0f172a 0%, #1e293b 50%, #334155 100%)" }}>
            <DedaunAtmosphere mood="dusk" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#0369a1",
                border: "2px solid #38bdf8",
                borderRadius: "9999px",
                color: "#e0f2fe",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(2,132,199,0.4)",
                zIndex: 20,
              }}
            >
              🌅 KERINGAT & KEJUJURAN
            </div>

            {/* Header Judul */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#0f172a",
                border: "3px solid #38bdf8",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#38bdf8", fontFamily: "Poppins, sans-serif" }}>
                APAKAH AKU YANG KALAH CEPAT?
              </div>
              <div style={{ fontSize: "15px", color: "#f1f5f9", fontWeight: 700, marginTop: "4px" }}>
                Bangun Subuh Memeras Keringat Demi Nafkah Halal yang Pas-Pasan
              </div>
            </div>

            {/* Ilustrasi Keringat Subuh */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <KeringatSubuh2D scale={0.96} />
            </div>

            {/* Lantai Aspal Dingin Subuh */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#0f172a",
                borderTop: "6px solid #38bdf8",
                zIndex: 5,
              }}
            />

            {/* Karakter Pekerja Harian Berdiri Tegar */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pekerja_harian" facing="right" scale={0.92} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 3 (840 - 1540 frames / 28.0 - 51.33s / 700 frames)           */}
        {/* Ilusi Panggung Sandiwara & Jebakan Taruhan Online                  */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={700}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #450a0a 0%, #1e1b4b 50%, #0f172a 100%)" }}>
            <DedaunAtmosphere mood="city" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#7f1d1d",
                border: "2px solid #ef4444",
                borderRadius: "9999px",
                color: "#fecaca",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(239,68,68,0.4)",
                zIndex: 20,
              }}
            >
              🎭 TOPENG KEPALSUAN
            </div>

            {/* Header Judul */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#18181b",
                border: "3px solid #ef4444",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#ef4444", fontFamily: "Poppins, sans-serif" }}>
                ILUSI PANGGUNG SANDIWARA
              </div>
              <div style={{ fontSize: "15px", color: "#fecaca", fontWeight: 700, marginTop: "4px" }}>
                Flexing Sewaan, Jeratan Pinjol, & Racun Judi Online yang Menghancurkan
              </div>
            </div>

            {/* Ilustrasi Topeng Jalan Pintas */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <TopengJalanPintas2D scale={0.96} />
            </div>

            {/* Lantai Abu-abu Kelam */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#18181b",
                borderTop: "6px solid #ef4444",
                zIndex: 5,
              }}
            />

            {/* Karakter Kaget / Shocked Menatap Bahaya */}
            <div style={{ position: "absolute", bottom: "22%", left: "12%", zIndex: 15 }}>
              <DedaunCharacter role="perantau" facing="right" scale={0.92} action="shocked" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "12%", zIndex: 15 }}>
              <DedaunCharacter role="pejabat" facing="left" scale={0.92} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 4 (1540 - 1830 frames / 51.33 - 61.0s / 290 frames)          */}
        {/* Metafora Pohon Rezeki Berakar vs Pohon Rapuh Jalan Pintas         */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={290}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #064e3b 0%, #047857 50%, #065f46 100%)" }}>
            <DedaunAtmosphere mood="nostalgia" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#065f46",
                border: "2px solid #34d399",
                borderRadius: "9999px",
                color: "#d1fae5",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(5,150,105,0.4)",
                zIndex: 20,
              }}
            >
              🌳 METAFORA KEHIDUPAN
            </div>

            {/* Header Judul */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#064e3b",
                border: "3px solid #34d399",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#34d399", fontFamily: "Poppins, sans-serif" }}>
                REZEKI BUKAN LARI CEPAT
              </div>
              <div style={{ fontSize: "15px", color: "#d1fae5", fontWeight: 700, marginTop: "4px" }}>
                Harta Jalan Pintas Mudah Roboh, Rezeki Halal Tumbuh Berakar Dalam
              </div>
            </div>

            {/* Ilustrasi Pohon Rezeki Berakar */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <PohonRezekiBerakar2D scale={0.96} />
            </div>

            {/* Lantai Tanah Rumput */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#022c22",
                borderTop: "6px solid #10b981",
                zIndex: 5,
              }}
            />

            {/* Karakter Bangga & Tenang */}
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="perantau" facing="left" scale={0.92} action="proud" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 5 (1830 - 2090 frames / 61.0 - 69.67s / 260 frames)          */}
        {/* Ketenangan Jiwa Rezeki Halal vs Tumpukan Uang Pameran              */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={260}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #78350f 0%, #92400e 50%, #451a03 100%)" }}>
            <DedaunAtmosphere mood="nostalgia" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#78350f",
                border: "2px solid #f59e0b",
                borderRadius: "9999px",
                color: "#fef3c7",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(245,158,11,0.4)",
                zIndex: 20,
              }}
            >
              🏡 KEDAMAIAN BATIN
            </div>

            {/* Header Judul */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#451a03",
                border: "3px solid #f59e0b",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#fde047", fontFamily: "Poppins, sans-serif" }}>
                KETENANGAN YANG TAK TERTANDINGI
              </div>
              <div style={{ fontSize: "15px", color: "#fef3c7", fontWeight: 700, marginTop: "4px" }}>
                Makan dengan Tenang Tanpa Was-Was Dikejar Hutang & Dosa
              </div>
            </div>

            {/* Ilustrasi Rumah Ketenangan */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <RumahKetenangan2D scale={0.96} />
            </div>

            {/* Lantai Kayu Hangat */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#451a03",
                borderTop: "6px solid #f59e0b",
                zIndex: 5,
              }}
            />

            {/* Karakter Keluarga Bersyukur */}
            <div style={{ position: "absolute", bottom: "22%", left: "14%", zIndex: 15 }}>
              <DedaunCharacter role="pekerja_harian" facing="right" scale={0.92} action="laugh" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "14%", zIndex: 15 }}>
              <DedaunCharacter role="istri_pekerja" facing="left" scale={0.92} action="proud" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 6 (2090 - 2580 frames / 69.67 - 86.0s / 490 frames)          */}
        {/* Pesan Cerita Dedaun: Rezeki Tidak Pernah Salah Alamat             */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={490}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #ea580c 0%, #d97706 40%, #15803d 100%)" }}>
            <DedaunAtmosphere mood="nostalgia" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#78350f",
                border: "2px solid #facc15",
                borderRadius: "9999px",
                color: "#fef08a",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(234,88,12,0.4)",
                zIndex: 20,
              }}
            >
              ✨ PESAN CERITA DEDAUN
            </div>

            {/* Header Judul */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#451a03",
                border: "3px solid #facc15",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#fef08a", fontFamily: "Poppins, sans-serif" }}>
                REZEKI TIDAK AKAN SALAH ALAMAT
              </div>
              <div style={{ fontSize: "15px", color: "#fef3c7", fontWeight: 700, marginTop: "4px" }}>
                Jangan Silau Kecepatan Orang Lain, Berjalanlah Tenang di Jalan yang Berkah
              </div>
            </div>

            {/* Ilustrasi Jalan Berkah */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <JalanBerkahDedaun2D scale={0.96} />
            </div>

            {/* Lantai Jalan Rumput Pagi */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#14532d",
                borderTop: "6px solid #facc15",
                zIndex: 5,
              }}
            />

            {/* Karakter Berjalan Tenang Menuju Masa Depan */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="perantau" facing="right" scale={0.94} action="proud" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="nenek" facing="left" scale={0.92} action="laugh" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>
      </Series>

      {/* 3. Subtitle Hangat Dedaun di Sepertiga Bawah (Zona Lantai Bersih) */}
      <DedaunSubtitle words={SUBTITLE_WORDS} top="88%" fontSize={46} />

      {/* 4. Watermark Kapsul Pojok Kanan Atas Preset Negeri Dongeng */}
      <Watermark preset="negeri_dongeng" />
    </AbsoluteFill>
  );
};
