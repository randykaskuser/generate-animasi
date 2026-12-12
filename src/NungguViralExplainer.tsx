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
import subtitlesData from "../content/nunggu-viral/subtitles.json";

export const DURATION_IN_FRAMES = 2880; // 96.0s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// 1. KOMPONEN ATMOSFER DEDAUN: DEBU PENERANGAN & DAUN EMAS MELAYANG
// ============================================================================
const DedaunAtmosphere: React.FC<{
  leafCount?: number;
  mood?: "night" | "dusk" | "street" | "social";
}> = ({ leafCount = 8, mood = "street" }) => {
  const frame = useCurrentFrame();

  const particleColor =
    mood === "night"
      ? "rgba(148, 163, 184, "
      : mood === "dusk"
      ? "rgba(249, 115, 22, "
      : mood === "social"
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

      {/* Daun-daun Refleksi Melayang Lembut */}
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
// 2. KOMPONEN VEKTOR SCENE 1: JALAN RUSAK & BERKAS LAPORAN MENUMPUK BERDEBU
// ============================================================================
const JalanRusakBerkas2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const waterRipple = Math.sin(frame * 0.12) * 4;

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
          <linearGradient id="roadSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="60%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          <linearGradient id="mudPuddleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="50%" stopColor="#451a03" />
            <stop offset="100%" stopColor="#292524" />
          </linearGradient>

          <linearGradient id="officeDeskGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        {/* Frame Dasar Kartu */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#roadSkyGrad)" stroke="#f59e0b" strokeWidth="4" />

        {/* ================================================================ */}
        {/* BAGIAN KIRI: JALANAN RUSAK & POHON PISANG PROTES WARGA           */}
        {/* ================================================================ */}
        {/* Permukaan Aspal Hitam Kusam Pecah */}
        <path d="M 20 220 L 440 220 L 440 620 L 20 620 Z" fill="#1e293b" />
        {/* Garis Marka Jalan Kuning Putus-Putus */}
        <line x1="220" y1="230" x2="220" y2="300" stroke="#facc15" strokeWidth="6" strokeDasharray="16 12" opacity="0.6" />
        <line x1="220" y1="340" x2="220" y2="430" stroke="#facc15" strokeWidth="6" strokeDasharray="16 12" opacity="0.6" />
        <line x1="220" y1="470" x2="220" y2="580" stroke="#facc15" strokeWidth="6" strokeDasharray="16 12" opacity="0.6" />

        {/* Retakan-Retakan Aspal Terjal */}
        <path d="M 60 280 L 110 320 L 90 360 L 150 400" stroke="#090d16" strokeWidth="4" fill="none" />
        <path d="M 380 270 L 320 330 L 350 390 L 300 450" stroke="#090d16" strokeWidth="4" fill="none" />
        <path d="M 180 500 L 240 530 L 210 580" stroke="#090d16" strokeWidth="4" fill="none" />

        {/* Kubangan Lubang Raksasa Berisi Air Keruh */}
        <ellipse cx="210" cy="410" rx="140" ry="65" fill="#0c1322" stroke="#451a03" strokeWidth="6" />
        <ellipse cx="210" cy="410" rx={128 + waterRipple} ry={55 + waterRipple * 0.4} fill="url(#mudPuddleGrad)" opacity="0.88" />
        {/* Riak Gelombang Air */}
        <ellipse cx="180" cy="405" rx="40" ry="14" stroke="#f59e0b" strokeWidth="2" fill="none" opacity="0.4" />
        <ellipse cx="230" cy="420" rx="60" ry="18" stroke="#cbd5e1" strokeWidth="1.5" fill="none" opacity="0.3" />

        {/* Pohon Pisang Ditanam Warga di Tengah Lubang Jalan */}
        <g transform="translate(190, 270)">
          {/* Batang Pohon Pisang */}
          <rect x="15" y="60" width="22" height="75" rx="6" fill="#15803d" stroke="#14532d" strokeWidth="2" />
          {/* Daun-daun Pisang Melengkung */}
          <path d="M 25 70 Q -40 20 -70 50 Q -30 65 25 75 Z" fill="#22c55e" stroke="#166534" strokeWidth="2" />
          <path d="M 25 65 Q 90 10 120 45 Q 80 65 25 75 Z" fill="#22c55e" stroke="#166534" strokeWidth="2" />
          <path d="M 25 60 Q 30 -20 20 -35 Q 10 -10 25 60 Z" fill="#4ade80" stroke="#166534" strokeWidth="2" />
          {/* Papan Kayu Tanda Bahaya */}
          <rect x="-35" y="105" width="125" height="28" rx="4" fill="#ea580c" stroke="#fef08a" strokeWidth="2" />
          <text x="27" y="124" fill="#ffffff" fontSize="12" fontWeight="900" textAnchor="middle" fontFamily="Impact, sans-serif">
            ⚠️ AWAS LUBANG MAUT!
          </text>
        </g>

        {/* ================================================================ */}
        {/* SEKAT PEMBATAS SPLIT SCREEN                                      */}
        {/* ================================================================ */}
        <line x1="440" y1="20" x2="440" y2="610" stroke="#ca8a04" strokeWidth="4" strokeDasharray="10 6" />

        {/* ================================================================ */}
        {/* BAGIAN KANAN: MEJA BIROKRASI & TUMPUKAN BERKAS BERDEBU           */}
        {/* ================================================================ */}
        <g transform="translate(450, 40)">
          {/* Header Ruang Kantor */}
          <rect x="20" y="20" width="350" height="42" rx="8" fill="#0f172a" stroke="#ca8a04" strokeWidth="2" />
          <text x="195" y="47" fill="#fde047" fontSize="14" fontWeight="900" textAnchor="middle">
            KANTOR DINAS: KELUHAN DIABAIKAN
          </text>

          {/* Dinding Kantor Kusam */}
          <rect x="20" y="75" width="350" height="440" rx="12" fill="url(#officeDeskGrad)" stroke="#334155" strokeWidth="2" />

          {/* Jam Dinding Berdetik Santai */}
          <circle cx="90" cy="140" r="32" fill="#0f172a" stroke="#94a3b8" strokeWidth="3" />
          <circle cx="90" cy="140" r="4" fill="#facc15" />
          <line x1="90" y1="140" x2="90" y2="120" stroke="#facc15" strokeWidth="3" />
          <line x1="90" y1="140" x2="105" y2="140" stroke="#ffffff" strokeWidth="2.5" />
          <text x="90" y="185" fill="#94a3b8" fontSize="10" fontWeight="700" textAnchor="middle">
            BERTAHUN-TAHUN
          </text>

          {/* Secangkir Kopi Dingin Birokrasi */}
          <rect x="280" y="220" width="32" height="36" rx="4" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
          <ellipse cx="296" cy="224" rx="12" ry="5" fill="#451a03" />
          <path d="M 312 230 Q 324 235 312 248" stroke="#cbd5e1" strokeWidth="2.5" fill="none" />

          {/* Tumpukan Map Berkas Laporan Pengaduan Warga */}
          <g transform="translate(60, 230)">
            {/* Map Berkas 1 (Dasar) */}
            <rect x="0" y="70" width="200" height="26" rx="3" fill="#b45309" stroke="#78350f" strokeWidth="2" />
            <text x="100" y="87" fill="#fef3c7" fontSize="10" fontWeight="800" textAnchor="middle">
              BERKAS ADUAN JALAN - TAHUN 2021
            </text>

            {/* Map Berkas 2 */}
            <rect x="10" y="44" width="190" height="26" rx="3" fill="#c2410c" stroke="#7c2d12" strokeWidth="2" />
            <text x="105" y="61" fill="#fef3c7" fontSize="10" fontWeight="800" textAnchor="middle">
              SURAT KELUHAN WARGA - 2022
            </text>

            {/* Map Berkas 3 */}
            <rect x="5" y="18" width="195" height="26" rx="3" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="2" />
            <text x="102" y="35" fill="#fef3c7" fontSize="10" fontWeight="800" textAnchor="middle">
              FORMULIR APLIKASI RESMI - 2023
            </text>

            {/* Map Berkas Paling Atas dengan Cap Stempel */}
            <rect x="15" y="-8" width="180" height="26" rx="3" fill="#d97706" stroke="#92400e" strokeWidth="2" />
            <text x="105" y="9" fill="#ffffff" fontSize="10" fontWeight="900" textAnchor="middle">
              ADUAN LAPANGAN TERBARU
            </text>

            {/* Cap Stempel Merah Khas Birokrasi */}
            <g transform="translate(70, -22) rotate(-8)">
              <rect x="0" y="0" width="150" height="28" rx="4" fill="#450a0a" stroke="#ef4444" strokeWidth="2" />
              <text x="75" y="18" fill="#f87171" fontSize="11" fontWeight="900" textAnchor="middle">
                MENUNGGU ANGGARAN
              </text>
            </g>
          </g>

          {/* Kotak Alasan Klise */}
          <g transform="translate(40, 390)">
            <rect x="0" y="0" width="310" height="75" rx="8" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
            <text x="155" y="24" fill="#a5b4fc" fontSize="12" fontWeight="900" textAnchor="middle">
              ALASAN RESMI BIROKRASI:
            </text>
            <text x="155" y="44" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
              • "Bukan wewenang instansi kami"
            </text>
            <text x="155" y="62" fill="#fde047" fontSize="11" fontWeight="700" textAnchor="middle">
              • "Masuk usulan anggaran tahun depan"
            </text>
          </g>
        </g>

        {/* Plakat Bawah Kartu */}
        <g transform="translate(140, 535)">
          <rect x="0" y="0" width="580" height="75" rx="14" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <text x="290" y="30" fill="#fde047" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="Poppins, sans-serif">
            JALAN RUSAK BERTAHUN-TAHUN DIABAIKAN
          </text>
          <text x="290" y="55" fill="#cbd5e1" fontSize="12" fontWeight="700" textAnchor="middle">
            Laporan Resmi Lewat Jalur Formal Menumpuk Berdebu Tanpa Tindakan Nyata
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. KOMPONEN VEKTOR SCENE 2: KORBAN BERJATUHAN & RUANG BIROKRASI DINGIN
// ============================================================================
const KorbanMalamDanBirokrasi2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const bumpShake = Math.sin(frame * 0.4) * 8;
  const ambulanceLight = Math.sin(frame * 0.6) > 0 ? 1 : 0.2;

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
          <linearGradient id="nightRoadGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#030712" />
            <stop offset="50%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#18181b" />
          </linearGradient>

          <linearGradient id="headlightBeam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Frame Dasar Kartu */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#nightRoadGlow)" stroke="#ef4444" strokeWidth="4" />

        {/* Gerimis Malam Melintang */}
        {Array.from({ length: 18 }).map((_, i) => (
          <line
            key={`rain-${i}`}
            x1={(i * 50 + frame * 4) % 860}
            y1={(i * 35 + frame * 8) % 360}
            x2={((i * 50 + frame * 4) % 860) - 15}
            y2={((i * 35 + frame * 8) % 360) + 30}
            stroke="#60a5fa"
            strokeWidth="1.5"
            opacity="0.35"
          />
        ))}

        {/* Siluet Ambulans Membawa Pasien Darurat di Kejauhan */}
        <g transform="translate(620, 160)">
          <rect x="0" y="20" width="140" height="60" rx="8" fill="#1e293b" stroke="#e2e8f0" strokeWidth="2" />
          <rect x="90" y="30" width="40" height="24" rx="3" fill="#38bdf8" opacity="0.6" />
          {/* Sirine Merah Berputar */}
          <polygon points="40,20 60,20 50,6" fill="#ef4444" opacity={ambulanceLight} />
          <circle cx="50" cy="10" r="14" fill="#ef4444" opacity={ambulanceLight * 0.4} />
          {/* Salib Medis */}
          <rect x="42" y="38" width="18" height="6" fill="#ef4444" />
          <rect x="48" y="32" width="6" height="18" fill="#ef4444" />
          <text x="70" y="95" fill="#fca5a5" fontSize="10" fontWeight="800" textAnchor="middle">
            AMBULANS TERGUNCANG
          </text>
        </g>

        {/* Kubangan Jalan Curam Malam Hari */}
        <path d="M 40 460 Q 260 430 460 480 Q 320 560 120 530 Z" fill="#020617" stroke="#451a03" strokeWidth="4" />
        <ellipse cx="260" cy="485" rx="170" ry="35" fill="#1c1917" opacity="0.9" />

        {/* Sepeda Motor Pengendara Oleng / Terperosok Masuk Lubang */}
        <g transform={`translate(260, ${330 + bumpShake}) rotate(-18)`}>
          {/* Sorot Lampu Motor Terpental Miring ke Bawah */}
          <polygon points="120,40 280,0 300,100" fill="url(#headlightBeam)" />

          {/* Roda Depan Masuk Lubang */}
          <circle cx="110" cy="65" r="28" fill="#090d16" stroke="#64748b" strokeWidth="7" />
          <circle cx="110" cy="65" r="8" fill="#cbd5e1" />

          {/* Roda Belakang Terangkat */}
          <circle cx="-60" cy="40" r="28" fill="#090d16" stroke="#64748b" strokeWidth="7" />
          <circle cx="-60" cy="40" r="8" fill="#cbd5e1" />

          {/* Rangka Motor Bebek / Matic */}
          <path d="M -50 35 L 20 20 L 70 30 L 105 55" stroke="#ef4444" strokeWidth="10" strokeLinecap="round" fill="none" />
          <rect x="0" y="8" width="55" height="18" rx="6" fill="#0284c7" />

          {/* Setang Motor & Lampu Depan */}
          <line x1="85" y1="20" x2="95" y2="-15" stroke="#334155" strokeWidth="5" />
          <circle cx="108" cy="18" r="10" fill="#fef08a" />

          {/* Kardus Barang Bawaan Pedagang Terlempar Tumpah */}
          <g transform={`translate(-80, ${-40 - bumpShake * 1.5}) rotate(25)`}>
            <rect x="0" y="0" width="50" height="42" rx="4" fill="#b45309" stroke="#f59e0b" strokeWidth="2" />
            <text x="25" y="26" fill="#ffffff" fontSize="9" fontWeight="800" textAnchor="middle">
              DAGANGAN
            </text>
            {/* Sayur & Buah Terhambur */}
            <circle cx="10" cy="-15" r="7" fill="#22c55e" />
            <circle cx="35" cy="-20" r="6" fill="#f97316" />
            <circle cx="55" cy="-5" r="6" fill="#ef4444" />
          </g>

          {/* Tanda Seru Bahaya Kaget */}
          <text x="80" y="-30" fill="#fde047" fontSize="36" fontWeight="900" fontFamily="Impact">
            💥 KRAK!
          </text>
        </g>

        {/* Kotak Kontras: Ruang Dingin Ber-AC Tanpa Empati */}
        <g transform="translate(60, 80)">
          <rect x="0" y="0" width="360" height="95" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="180" y="32" fill="#7dd3fc" fontSize="13" fontWeight="900" textAnchor="middle">
            ❄️ RUANG KANTOR BER-AC: DINGIN TANPA EMPATI
          </text>
          <text x="180" y="58" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
            "Keluhan warga di jalanan hanyalah angka statistik"
          </text>
          <text x="180" y="78" fill="#f87171" fontSize="11" fontWeight="800" textAnchor="middle">
            Tak ada pejabat yang peduli sebelum ada tekanan publik
          </text>
        </g>

        {/* Plakat Peringatan Bawah */}
        <g transform="translate(110, 525)">
          <rect x="0" y="0" width="640" height="80" rx="16" fill="#18181b" stroke="#ef4444" strokeWidth="3" />
          <text x="320" y="32" fill="#f87171" fontSize="19" fontWeight="900" textAnchor="middle" fontFamily="Poppins, sans-serif">
            KORBAN TERUS BERJATUHAN DI TENGAH MALAM
          </text>
          <text x="320" y="60" fill="#cbd5e1" fontSize="12" fontWeight="700" textAnchor="middle">
            Pengendara Terperosok & Ambulans Terguncang, Birokrasi Tetap Berdalih Prosedur
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 4. KOMPONEN VEKTOR SCENE 3: KAMERA SMARTPHONE WARGA & VIRAL DI MEDSOS
// ============================================================================
const KameraViralMedsos2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const counterLikes = Math.min(1420, Math.floor(frame * 2.8) * 10);
  const heartFloat = (frame * 3.5) % 320;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(239,68,68,0.5))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="phoneBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <linearGradient id="phoneScreenLive" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#18181b" />
            <stop offset="60%" stopColor="#27272a" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>

          <linearGradient id="tiktokRed" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#f43f5e" />
          </linearGradient>
        </defs>

        {/* Frame Dasar Kartu */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="#090d16" stroke="#f43f5e" strokeWidth="4" />

        {/* Tangan Warga Memegang Smartphone */}
        <g transform="translate(180, 480)">
          <path d="M 120 40 Q 150 120 160 160 L 320 160 Q 300 100 280 40 Z" fill="#d97706" opacity="0.6" />
        </g>

        {/* SMARTPHONE FRAME RAKSASA TAMPILAN FEED VIRAL */}
        <g transform="translate(260, 30)">
          {/* Casing Luar Smartphone */}
          <rect x="0" y="0" width="340" height="520" rx="36" fill="url(#phoneBodyGrad)" stroke="#64748b" strokeWidth="5" />
          {/* Speaker & Kamera Depan Punchhole */}
          <rect x="130" y="12" width="80" height="6" rx="3" fill="#334155" />
          <circle cx="170" cy="28" r="5" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />

          {/* Layar Smartphone Internal */}
          <rect x="14" y="44" width="312" height="456" rx="22" fill="url(#phoneScreenLive)" />

          {/* Video Playback di Layar: Rekaman Lubang Jalan Rusak */}
          <g transform="translate(24, 54)">
            <rect x="0" y="0" width="292" height="230" rx="14" fill="#1e293b" />
            {/* Rekaman Lubang Jalan Berair */}
            <ellipse cx="146" cy="140" rx="100" ry="40" fill="#451a03" stroke="#ea580c" strokeWidth="3" />
            {/* Pohon Pisang di Layar Video */}
            <rect x="140" y="70" width="12" height="50" rx="3" fill="#15803d" />
            <path d="M 146 75 Q 110 50 90 70 Z" fill="#22c55e" />
            <path d="M 146 75 Q 180 50 200 70 Z" fill="#22c55e" />

            {/* Badge LIVE & Kualitas Rekaman */}
            <rect x="12" y="12" width="60" height="22" rx="4" fill="#ef4444" />
            <text x="42" y="27" fill="#ffffff" fontSize="10" fontWeight="900" textAnchor="middle">
              🔴 VIRAL
            </text>

            <rect x="220" y="12" width="60" height="22" rx="4" fill="#0f172a" opacity="0.8" />
            <text x="250" y="27" fill="#facc15" fontSize="10" fontWeight="800" textAnchor="middle">
              HD 4K
            </text>
          </g>

          {/* Ikon Aksi Medsos di Sebelah Kanan Video */}
          <g transform="translate(270, 210)">
            {/* Tombol Hati / Like */}
            <circle cx="20" cy="20" r="18" fill="#1f2937" stroke="#ef4444" strokeWidth="2" />
            <path d="M 14 18 A 4 4 0 0 1 20 14 A 4 4 0 0 1 26 18 Q 20 28 20 28 Q 14 28 14 18 Z" fill="#ef4444" />
            <text x="20" y="48" fill="#ffffff" fontSize="9" fontWeight="900" textAnchor="middle">
              {counterLikes >= 1000 ? `${(counterLikes / 1000).toFixed(1)}M` : counterLikes}
            </text>

            {/* Tombol Komentar */}
            <circle cx="20" cy="80" r="18" fill="#1f2937" stroke="#38bdf8" strokeWidth="2" />
            <rect x="13" y="73" width="14" height="10" rx="2" fill="#38bdf8" />
            <text x="20" y="108" fill="#ffffff" fontSize="9" fontWeight="900" textAnchor="middle">
              86.4K
            </text>

            {/* Tombol Share / Bagikan */}
            <circle cx="20" cy="140" r="18" fill="#1f2937" stroke="#facc15" strokeWidth="2" />
            <path d="M 14 140 L 24 133 L 24 137 L 27 137 Q 29 137 29 144 Q 26 141 24 141 L 24 145 Z" fill="#facc15" />
            <text x="20" y="168" fill="#ffffff" fontSize="9" fontWeight="900" textAnchor="middle">
              125K
            </text>
          </g>

          {/* Caption Teks Video di Bawah Layar */}
          <g transform="translate(24, 300)">
            <text x="0" y="15" fill="#fde047" fontSize="13" fontWeight="900">
              @suara_warga_resah
            </text>
            <text x="0" y="34" fill="#ffffff" fontSize="11" fontWeight="700">
              5 tahun lapor dinas cuma disuruh nunggu!
            </text>
            <text x="0" y="50" fill="#cbd5e1" fontSize="10" fontWeight="600">
              Tiap malam ada korban jatuh. Tolong tag pejabatnya!
            </text>
            <text x="0" y="68" fill="#38bdf8" fontSize="11" fontWeight="800">
              #JalanRusak #NungguViralBaruGerak #TagDinas
            </text>

            {/* Komentar Netizen yang Bermunculan */}
            <g transform="translate(0, 85)">
              <rect x="0" y="0" width="235" height="42" rx="8" fill="#18181b" stroke="#334155" strokeWidth="1.5" />
              <text x="10" y="18" fill="#f43f5e" fontSize="10" fontWeight="800">
                @budi_santoso:
              </text>
              <text x="10" y="33" fill="#f1f5f9" fontSize="10" fontWeight="600">
                Kalo ga viral ga bakal dikerjain! Viral nomor 1!
              </text>
            </g>
          </g>

          {/* Hati Merah (Likes) Melayang Membuncah dari Tombol Like */}
          {Array.from({ length: 5 }).map((_, i) => {
            const hY = 360 - ((heartFloat + i * 60) % 260);
            const hX = 270 + Math.sin(frame * 0.1 + i) * 25;
            const hScale = 14 + (i % 3) * 6;

            return (
              <g key={`heart-${i}`} transform={`translate(${hX}, ${hY})`}>
                <circle cx="0" cy="0" r={hScale * 0.7} fill="url(#tiktokRed)" opacity="0.85" />
                <path
                  d="M -5 -3 A 3 3 0 0 1 0 -6 A 3 3 0 0 1 5 -3 Q 0 5 0 5 Q -5 5 -5 -3 Z"
                  fill="#ffffff"
                  transform="scale(1.2)"
                />
              </g>
            );
          })}
        </g>

        {/* Lencana Samping Kiri: Efek Gelombang Medsos */}
        <g transform="translate(40, 160)">
          <rect x="0" y="0" width="190" height="120" rx="14" fill="#0f172a" stroke="#f43f5e" strokeWidth="2.5" />
          <text x="95" y="32" fill="#f43f5e" fontSize="14" fontWeight="900" textAnchor="middle">
            🔥 TRENDING TOPIK
          </text>
          <text x="95" y="60" fill="#ffffff" fontSize="12" fontWeight="800" textAnchor="middle">
            1.4 JUTA PENONTON
          </text>
          <text x="95" y="82" fill="#cbd5e1" fontSize="10" fontWeight="600" textAnchor="middle">
            Ribuan Komentar Marah
          </text>
          <text x="95" y="104" fill="#fde047" fontSize="10" fontWeight="800" textAnchor="middle">
            Menagih Tanggung Jawab
          </text>
        </g>

        {/* Plakat Bawah Kartu */}
        <g transform="translate(100, 560)">
          <rect x="0" y="0" width="660" height="55" rx="12" fill="#1e1b4b" stroke="#f43f5e" strokeWidth="2.5" />
          <text x="330" y="34" fill="#fef08a" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Poppins, sans-serif">
            MELEDAK DI MEDSOS: BIROKRASI YANG DINGIN MENDADAK PANIK!
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 5. KOMPONEN VEKTOR SCENE 4: ALAT BERAT & ASPAL MENDADAK TURUN KILAT
// ============================================================================
const AspalMendadakTurun2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const steamPuff = Math.sin(frame * 0.3) * 6;
  const cameraFlash = frame % 25 < 6 ? 1 : 0.15;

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
          <linearGradient id="nightWorkSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <linearGradient id="freshAsphaltGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#18181b" />
            <stop offset="50%" stopColor="#09090b" />
            <stop offset="100%" stopColor="#000000" />
          </linearGradient>

          <linearGradient id="floodLightBeam" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Frame Dasar Kartu */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#nightWorkSky)" stroke="#f59e0b" strokeWidth="4" />

        {/* Sorotan Lampu Konstruksi Malam Hari (Floodlights) */}
        <polygon points="60,40 0,380 280,380" fill="url(#floodLightBeam)" opacity="0.4" />
        <polygon points="800,40 560,380 840,380" fill="url(#floodLightBeam)" opacity="0.4" />

        {/* Tiang Lampu Sorot Kiri & Kanan */}
        <line x1="60" y1="40" x2="60" y2="220" stroke="#94a3b8" strokeWidth="6" />
        <circle cx="60" cy="40" r="16" fill="#fef08a" />
        <line x1="800" y1="40" x2="800" y2="220" stroke="#94a3b8" strokeWidth="6" />
        <circle cx="800" cy="40" r="16" fill="#fef08a" />

        {/* ================================================================ */}
        {/* JALANAN BARU: ASPAL HITAM MULUS MENDADAK JADI                    */}
        {/* ================================================================ */}
        <rect x="20" y="340" width="820" height="190" fill="url(#freshAsphaltGrad)" stroke="#334155" strokeWidth="3" />
        {/* Garis Marka Putih Berkilau */}
        <line x1="40" y1="435" x2="820" y2="435" stroke="#ffffff" strokeWidth="8" strokeDasharray="35 25" />

        {/* Uap Panas Aspal Segar Mengepul */}
        <ellipse cx="220" cy={320 + steamPuff} rx="40" ry="14" fill="#ffffff" opacity="0.25" />
        <ellipse cx="260" cy={300 + steamPuff * 0.8} rx="55" ry="18" fill="#ffffff" opacity="0.2" />
        <ellipse cx="440" cy={325 + steamPuff} rx="45" ry="15" fill="#ffffff" opacity="0.25" />

        {/* ================================================================ */}
        {/* TRUK ASPAL & ALAT BERAT PENGGILAS (TANDEM ROLLER)               */}
        {/* ================================================================ */}
        {/* Dumptruck Kuning Pembawa Aspal Panas */}
        <g transform="translate(60, 180)">
          {/* Bak Truk Terangkat Menuang Aspal */}
          <polygon points="60,60 170,20 180,80 50,100" fill="#eab308" stroke="#ca8a04" strokeWidth="2.5" />
          {/* Kabin Supir Truk */}
          <rect x="180" y="45" width="55" height="55" rx="6" fill="#ca8a04" />
          <rect x="195" y="52" width="30" height="22" rx="3" fill="#38bdf8" />
          <circle cx="230" cy="85" r="5" fill="#fef08a" />
          {/* Roda-Roda Truk Raksasa */}
          <circle cx="85" cy="115" r="18" fill="#18181b" stroke="#71717a" strokeWidth="5" />
          <circle cx="135" cy="115" r="18" fill="#18181b" stroke="#71717a" strokeWidth="5" />
          <circle cx="210" cy="115" r="18" fill="#18181b" stroke="#71717a" strokeWidth="5" />
          <text x="140" y="145" fill="#fde047" fontSize="10" fontWeight="800" textAnchor="middle">
            TRUK ASPAL KILAT
          </text>
        </g>

        {/* Tandem Roller / Mesin Penggilas Aspal Silinder Baja */}
        <g transform="translate(320, 230)">
          {/* Bodi Mesin Kuning */}
          <rect x="30" y="25" width="95" height="45" rx="6" fill="#f59e0b" stroke="#b45309" strokeWidth="2.5" />
          <rect x="65" y="5" width="35" height="25" rx="4" fill="#0284c7" />
          {/* Silinder Roda Depan Penggilas Baja */}
          <rect x="0" y="50" width="35" height="36" rx="8" fill="#71717a" stroke="#27272a" strokeWidth="3" />
          {/* Silinder Roda Belakang */}
          <rect x="115" y="50" width="35" height="36" rx="8" fill="#71717a" stroke="#27272a" strokeWidth="3" />
          <text x="75" y="80" fill="#ffffff" fontSize="9" fontWeight="900" textAnchor="middle">
            ALAT BERAT
          </text>
        </g>

        {/* ================================================================ */}
        {/* PANGGUNG SIDAK PEJABAT & SOROT KAMERA WARTAWAN                   */}
        {/* ================================================================ */}
        <g transform="translate(540, 160)">
          {/* Spanduk Sidak Dadakan */}
          <rect x="0" y="0" width="260" height="45" rx="8" fill="#15803d" stroke="#facc15" strokeWidth="2.5" />
          <text x="130" y="20" fill="#ffffff" fontSize="11" fontWeight="900" textAnchor="middle">
            ⚡ SIDAK GERAK CEPAT TANGANI JALAN
          </text>
          <text x="130" y="36" fill="#fef08a" fontSize="10" fontWeight="700" textAnchor="middle">
            "Bukti Nyata Kepedulian Langsung Kepada Warga"
          </text>

          {/* Flash Kamera Wartawan Berkedip */}
          <g transform="translate(130, 80)">
            <circle cx="0" cy="0" r="35" fill="#ffffff" opacity={cameraFlash * 0.8} />
            <polygon
              points="0,-45 10,-10 45,0 10,10 0,45 -10,10 -45,0 -10,-10"
              fill="#fef08a"
              opacity={cameraFlash}
            />
          </g>

          {/* Mikrofon-Mikrofon Wartawan Berkerumun */}
          <g transform="translate(80, 120)">
            <line x1="10" y1="40" x2="25" y2="10" stroke="#475569" strokeWidth="4" />
            <rect x="20" y="2" width="12" height="16" rx="3" fill="#ef4444" />
            <line x1="50" y1="45" x2="45" y2="10" stroke="#475569" strokeWidth="4" />
            <rect x="38" y="2" width="14" height="16" rx="3" fill="#0284c7" />
            <line x1="85" y1="40" x2="65" y2="10" stroke="#475569" strokeWidth="4" />
            <rect x="58" y="2" width="12" height="16" rx="3" fill="#eab308" />
            <text x="50" y="60" fill="#94a3b8" fontSize="10" fontWeight="800" textAnchor="middle">
              PELIPUTAN MEDIA
            </text>
          </g>
        </g>

        {/* Plakat Bawah Kartu */}
        <g transform="translate(100, 540)">
          <rect x="0" y="0" width="660" height="70" rx="14" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <text x="330" y="28" fill="#fde047" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="Poppins, sans-serif">
            KEAJAIBAN SEMALAM: ANGGARAN & ASPAL MENDADAK TURUN!
          </text>
          <text x="330" y="52" fill="#cbd5e1" fontSize="12" fontWeight="700" textAnchor="middle">
            Bertahun-tahun Diabaikan, Begitu Viral Langsung Dibereskan dalam Hitungan Jam
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 6. KOMPONEN VEKTOR SCENE 5: REFLEKSI MORAL DEDAUN: PELAYANAN DARI HATI
// ============================================================================
const RefleksiPelayananHati2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const lanternPulse = Math.sin(frame * 0.1) * 0.15 + 0.85;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(234,88,12,0.4))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="warmDuskNight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="50%" stopColor="#312e81" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>

          <linearGradient id="goldReflectionCard" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="50%" stopColor="#78350f" />
            <stop offset="100%" stopColor="#1c1917" />
          </linearGradient>
        </defs>

        {/* Frame Dasar Kartu */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#warmDuskNight)" stroke="#facc15" strokeWidth="4" />

        {/* Lampu Jalan Desa Menyala Hangat */}
        <g transform="translate(140, 60)">
          {/* Tiang Lampu Besi Antik */}
          <path d="M 40 460 L 40 90 Q 40 40 80 40 Q 110 40 110 70" stroke="#475569" strokeWidth="10" fill="none" strokeLinecap="round" />
          {/* Rumah Lentera Kaca */}
          <polygon points="95,70 125,70 120,105 100,105" fill="#fef08a" stroke="#ca8a04" strokeWidth="3" />
          {/* Pendar Cahaya Emas Lembut Menyinari Jalan */}
          <circle cx="110" cy="90" r={85 * lanternPulse} fill="#fde047" opacity="0.25" />
          <circle cx="110" cy="90" r={140 * lanternPulse} fill="#fde047" opacity="0.12" />
        </g>

        {/* Jalanan yang Kini Sudah Rata di Bawah Cahaya Lampu */}
        <rect x="40" y="420" width="780" height="110" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="2" />
        <line x1="60" y1="475" x2="800" y2="475" stroke="#facc15" strokeWidth="5" strokeDasharray="25 20" opacity="0.7" />

        {/* Kartu Pesan Kebijaksanaan Emas Dedaun */}
        <g transform="translate(320, 70)">
          <rect x="0" y="0" width="480" height="320" rx="20" fill="url(#goldReflectionCard)" stroke="#facc15" strokeWidth="3" />

          {/* Header Pesan Moral */}
          <rect x="25" y="24" width="430" height="42" rx="8" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
          <text x="240" y="51" fill="#fde047" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Poppins, sans-serif">
            🌱 KETIKA AMANAH BARU BERGERAK
          </text>

          {/* Poin-Poin Refleksi Mendalam */}
          <g transform="translate(30, 95)">
            <circle cx="10" cy="18" r="6" fill="#facc15" />
            <text x="26" y="22" fill="#ffffff" fontSize="14" fontWeight="800">
              Bukan karena nurani yang terpanggil,
            </text>
            <text x="26" y="42" fill="#fef3c7" fontSize="12" fontWeight="600">
              melainkan rasa takut kehilangan panggung di depan publik.
            </text>

            <circle cx="10" cy="85" r="6" fill="#facc15" />
            <text x="26" y="89" fill="#ffffff" fontSize="14" fontWeight="800">
              Pelayanan publik sejati hadir dalam senyap,
            </text>
            <text x="26" y="109" fill="#fef3c7" fontSize="12" fontWeight="600">
              bekerja dengan ketulusan tanpa pamrih sorotan kamera.
            </text>

            <circle cx="10" cy="152" r="6" fill="#facc15" />
            <text x="26" y="156" fill="#fde047" fontSize="14" fontWeight="900">
              Jangan tunggu air mata warga jadi konten,
            </text>
            <text x="26" y="176" fill="#fed7aa" fontSize="12" fontWeight="700">
              karena amanah kepemimpinan akan dipertanggungjawabkan.
            </text>
          </g>
        </g>

        {/* Plakat Bawah Kartu */}
        <g transform="translate(120, 540)">
          <rect x="0" y="0" width="620" height="70" rx="14" fill="#090d16" stroke="#facc15" strokeWidth="3" />
          <text x="310" y="28" fill="#fef08a" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="Poppins, sans-serif">
            PELAYANAN SEJATI LAHIR DARI NURANI
          </text>
          <text x="310" y="52" fill="#e2e8f0" fontSize="12" fontWeight="700" textAnchor="middle">
            Bukan Sekadar Sandiwara yang Baru Mulai Ketika Kamera Mulai Merekam
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 7. KOMPOSISI UTAMA: NungguViralExplainer
// ============================================================================
export const NungguViralExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#020617" }} durationInFrames={2869}>
      {/* 1. Track Audio Narasi Utama Edge-TTS */}
      <Audio src={staticFile("audio/nunggu_viral_narasi.mp3")} />

      {/* 2. Rangkaian 5 Shot Cerita (Total 2880 frame / 96.0s @ 30 FPS) */}
      <Series>
        {/* ================================================================== */}
        {/* SHOT 1: JALAN RUSAK BERTAHUN-TAHUN & BERKAS MENUMPUK (0 - 600f)     */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={600}>
          <AbsoluteFill>
            <DedaunAtmosphere leafCount={8} mood="street" />

            {/* Badge Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#78350f",
                border: "2px solid #f59e0b",
                borderRadius: "30px",
                padding: "8px 24px",
                color: "#fef08a",
                fontSize: "18px",
                fontWeight: 900,
                letterSpacing: "2px",
                boxShadow: "0 4px 15px rgba(245,158,11,0.4)",
                zIndex: 20,
              }}
            >
              📌 REALITA BIROKRASI
            </div>

            {/* Header Judul Shot 1 */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#0f172a",
                border: "3px solid #f59e0b",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#fde047", fontFamily: "Poppins, sans-serif" }}>
                BUDAYA "NUNGGU VIRAL BARU GERAK"
              </div>
              <div style={{ fontSize: "15px", color: "#fef3c7", fontWeight: 700, marginTop: "4px" }}>
                Fasilitas Rusak Dilaporkan Bertahun-tahun, Ditolak Berbagai Alasan Birokrasi
              </div>
            </div>

            {/* Visual Jalan Rusak & Berkas Berdebu */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <JalanRusakBerkas2D scale={0.96} />
            </div>

            {/* Lantai Bawah Kartu */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#1e293b",
                borderTop: "6px solid #f59e0b",
                zIndex: 5,
              }}
            />

            {/* Karakter Warga Membawa Surat Laporan yang Diabaikan */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="rakyat_jelata" facing="right" scale={0.95} action="walk" />
            </div>
            {/* Karakter Birokrat Santai Menatap Berkas */}
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="guru_pns" facing="left" scale={0.92} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 2: KORBAN BERJATUHAN & RUANG BIROKRASI DINGIN (600 - 1170f)    */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={570}>
          <AbsoluteFill>
            <DedaunAtmosphere leafCount={8} mood="night" />

            {/* Badge Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#7f1d1d",
                border: "2px solid #ef4444",
                borderRadius: "30px",
                padding: "8px 24px",
                color: "#fee2e2",
                fontSize: "18px",
                fontWeight: 900,
                letterSpacing: "2px",
                boxShadow: "0 4px 15px rgba(239,68,68,0.4)",
                zIndex: 20,
              }}
            >
              ⚠️ KORBAN TERUS BERJATUHAN
            </div>

            {/* Header Judul Shot 2 */}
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
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#f87171", fontFamily: "Poppins, sans-serif" }}>
                DERETAN KORBAN DI MALAM HARI
              </div>
              <div style={{ fontSize: "15px", color: "#fef2f2", fontWeight: 700, marginTop: "4px" }}>
                Pengendara Terperosok & Ambulans Terguncang, Birokrasi Anggap Sekadar Statistik
              </div>
            </div>

            {/* Visual Korban Terperosok */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <KorbanMalamDanBirokrasi2D scale={0.96} />
            </div>

            {/* Lantai Bawah */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#09090b",
                borderTop: "6px solid #ef4444",
                zIndex: 5,
              }}
            />

            {/* Karakter Pengendara Motor Kaget & Terguncang */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pengendara_motor" facing="right" scale={0.94} action="shocked" />
            </div>
            {/* Karakter Warga Menatap Prihatin */}
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pekerja_harian" facing="left" scale={0.92} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 3: KAMERA WARGA MEREKAM & MELEDAK DI MEDSOS (1170 - 1880f)     */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={710}>
          <AbsoluteFill>
            <DedaunAtmosphere leafCount={9} mood="social" />

            {/* Badge Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#881337",
                border: "2px solid #f43f5e",
                borderRadius: "30px",
                padding: "8px 24px",
                color: "#ffe4e6",
                fontSize: "18px",
                fontWeight: 900,
                letterSpacing: "2px",
                boxShadow: "0 4px 15px rgba(244,63,94,0.4)",
                zIndex: 20,
              }}
            >
              💥 KEKUATAN VIRAL WARGA
            </div>

            {/* Header Judul Shot 3 */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#090d16",
                border: "3px solid #f43f5e",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#fda4af", fontFamily: "Poppins, sans-serif" }}>
                REKAMAN PONSEL MENGGUNCANG MEDSOS
              </div>
              <div style={{ fontSize: "15px", color: "#fef3c7", fontWeight: 700, marginTop: "4px" }}>
                Video Singkat 30 Detik Meledak Jutaan Views, Netizen Ramai Tag Pejabat
              </div>
            </div>

            {/* Visual Smartphone Feed Medsos */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <KameraViralMedsos2D scale={0.96} />
            </div>

            {/* Lantai Bawah */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#1e1b4b",
                borderTop: "6px solid #f43f5e",
                zIndex: 5,
              }}
            />

            {/* Karakter Pemuda Merekam HP */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="perantau" facing="right" scale={0.94} action="proud" />
            </div>
            {/* Karakter Warga Kaget Melihat Viral */}
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="sarjana" facing="left" scale={0.92} action="laugh" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 4: KEAJAIBAN SEMALAM: ASPAL & PEJABAT TURUN KILAT (1880-2300f) */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={420}>
          <AbsoluteFill>
            <DedaunAtmosphere leafCount={8} mood="street" />

            {/* Badge Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#78350f",
                border: "2px solid #f59e0b",
                borderRadius: "30px",
                padding: "8px 24px",
                color: "#fef3c7",
                fontSize: "18px",
                fontWeight: 900,
                letterSpacing: "2px",
                boxShadow: "0 4px 15px rgba(245,158,11,0.4)",
                zIndex: 20,
              }}
            >
              ⚡ KEAJAIBAN HITUNGAN JAM
            </div>

            {/* Header Judul Shot 4 */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#0f172a",
                border: "3px solid #f59e0b",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#fde047", fontFamily: "Poppins, sans-serif" }}>
                ANGGARAN MENDADAK CAIR & ASPAL TURUN!
              </div>
              <div style={{ fontSize: "15px", color: "#fef3c7", fontWeight: 700, marginTop: "4px" }}>
                Alat Berat Berdatangan di Tengah Malam, Pejabat Langsung Gelar Sidak Lengkap Liputan
              </div>
            </div>

            {/* Visual Aspal Panas & Sidak */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <AspalMendadakTurun2D scale={0.96} />
            </div>

            {/* Lantai Bawah */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#090d16",
                borderTop: "6px solid #f59e0b",
                zIndex: 5,
              }}
            />

            {/* Karakter Pejabat Sidak di Depan Kamera */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pejabat" facing="right" scale={0.95} action="proud" />
            </div>
            {/* Karakter Pekerja Konstruksi */}
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pekerja_harian" facing="left" scale={0.92} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SHOT 5: REFLEKSI MORAL DEDAUN: PELAYANAN DARI HATI (2300 - 2880f)  */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={580}>
          <AbsoluteFill>
            <DedaunAtmosphere leafCount={12} mood="dusk" />

            {/* Badge Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#451a03",
                border: "2px solid #facc15",
                borderRadius: "30px",
                padding: "8px 24px",
                color: "#fef08a",
                fontSize: "18px",
                fontWeight: 900,
                letterSpacing: "2px",
                boxShadow: "0 4px 15px rgba(234,88,12,0.4)",
                zIndex: 20,
              }}
            >
              ✨ PESAN CERITA DEDAUN
            </div>

            {/* Header Judul Shot 5 */}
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
                PELAYANAN SEJATI LAHIR DARI NURANI
              </div>
              <div style={{ fontSize: "15px", color: "#fef3c7", fontWeight: 700, marginTop: "4px" }}>
                Bekerja dalam Senyap Menjaga Amanah, Bukan Panggung Sandiwara Menunggu Kamera
              </div>
            </div>

            {/* Visual Refleksi Dedaun */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <RefleksiPelayananHati2D scale={0.96} />
            </div>

            {/* Lantai Bawah Rumput Hangat */}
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

            {/* Karakter Warga Merenung Tenang */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="rakyat_jelata" facing="right" scale={0.95} action="idle" />
            </div>
            {/* Karakter Nenek / Sesepuh Bersyukur */}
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
