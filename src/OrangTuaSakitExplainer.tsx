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
import { CoverBadge } from "./components/timeforge/CoverBadge";
import subtitlesData from "../content/orang-tua/subtitles.json";

export const DURATION_IN_FRAMES = 2730; // 91.0s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// 1. KOMPONEN ATMOSFER DEDAUN: DEBU CAHAYA & DAUN EMAS BERGUGURAN
// ============================================================================
const DedaunAtmosphere: React.FC<{
  leafCount?: number;
  mood?: "warm_home" | "night_room" | "sad_memory" | "nostalgia";
}> = ({ leafCount = 8, mood = "warm_home" }) => {
  const frame = useCurrentFrame();

  const particleColor =
    mood === "night_room"
      ? "rgba(148, 163, 184, "
      : mood === "sad_memory"
      ? "rgba(239, 68, 68, "
      : mood === "nostalgia"
      ? "rgba(245, 158, 11, "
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
      {Array.from({ length: 14 }).map((_, i) => {
        const posX = (i * 85 + Math.sin(frame * 0.03 + i * 1.5) * 50) % 1080;
        const posY = (180 + i * 115 + Math.cos(frame * 0.035 + i) * 45) % 1650;
        const pulse = (Math.sin(frame * 0.08 + i * 2) + 1) * 0.35 + 0.15;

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
              boxShadow: `0 0 10px ${particleColor}0.8)`,
            }}
          />
        );
      })}

      {/* Daun-daun Emas Berguguran Lembut */}
      {Array.from({ length: leafCount }).map((_, i) => {
        const fallSpeed = 1.0 + (i % 3) * 0.35;
        const leafY = (frame * fallSpeed + i * 230) % 2100;
        const leafX = 80 + i * 110 + Math.sin(frame * 0.03 + i) * 50;
        const leafRotate = (frame * 1.2 + i * 40) % 360;
        const leafFill = i % 2 === 0 ? "#f59e0b" : "#d97706";

        return (
          <svg
            key={`leaf-${i}`}
            viewBox="0 0 24 24"
            width={22 + (i % 3) * 6}
            height={22 + (i % 3) * 6}
            style={{
              position: "absolute",
              top: leafY,
              left: leafX,
              transform: `rotate(${leafRotate}deg)`,
              opacity: 0.5,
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
// 2. KOMPONEN VEKTOR SCENE 1: PANGGILAN RUMAH DARI PERANTAUAN
// ============================================================================
const PanggilanRantau2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const screenGlow = Math.sin(frame * 0.1) * 0.15 + 0.85;
  const signalPulse = Math.sin(frame * 0.15) * 4;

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
          <linearGradient id="splitKosGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0b1329" />
            <stop offset="60%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <linearGradient id="splitKampungGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="50%" stopColor="#78350f" />
            <stop offset="100%" stopColor="#291202" />
          </linearGradient>

          <radialGradient id="kampungBulb" cx="50%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
            <stop offset="40%" stopColor="#f59e0b" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Bingkai Dasar Luar */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="#0f172a" stroke="#475569" strokeWidth="4" />

        {/* ================================================================ */}
        {/* SISI KIRI (x=15 sampai x=425): KAMAR KOS PERANTAU DI KOTA        */}
        {/* ================================================================ */}
        <g clipPath="url(#clipLeft)">
          <clipPath id="clipLeft">
            <rect x="14" y="14" width="414" height="612" rx="20" />
          </clipPath>
          <rect x="14" y="14" width="414" height="612" fill="url(#splitKosGrad)" />

          {/* Jendela Kos Malam Kota */}
          <rect x="40" y="50" width="160" height="200" rx="10" fill="#020617" stroke="#334155" strokeWidth="3" />
          {/* Siluet Gedung & Lampu Jendela Kota */}
          <rect x="60" y="100" width="45" height="150" fill="#0f172a" />
          <rect x="120" y="70" width="55" height="180" fill="#1e293b" />
          <circle cx="75" cy="120" r="2" fill="#fef08a" opacity="0.8" />
          <circle cx="90" cy="140" r="2" fill="#fef08a" opacity="0.6" />
          <circle cx="140" cy="90" r="2.5" fill="#fef08a" opacity="0.9" />
          <circle cx="155" cy="115" r="2" fill="#38bdf8" opacity="0.8" />
          <circle cx="135" cy="150" r="2" fill="#fef08a" opacity="0.7" />

          {/* Lampu Neon Putih Dingin */}
          <rect x="240" y="35" width="120" height="12" rx="6" fill="#f8fafc" />
          <rect x="235" y="30" width="130" height="22" rx="10" fill="#38bdf8" opacity="0.15" />

          {/* Meja Kerja Sempit & Ransel */}
          <rect x="40" y="420" width="360" height="30" rx="4" fill="#334155" />
          <rect x="80" y="450" width="20" height="160" fill="#1e293b" />
          <rect x="340" y="450" width="20" height="160" fill="#1e293b" />

          {/* Ransel Kerja di Bawah Meja */}
          <rect x="260" y="470" width="70" height="90" rx="14" fill="#1e293b" stroke="#475569" strokeWidth="2" />
          <path d="M 280 470 Q 295 445 310 470" stroke="#64748b" strokeWidth="4" fill="none" />

          {/* Karakter Anak Perantau Memegang HP */}
          <g transform="translate(180, 240)">
            {/* Tubuh Duduk Bersandar */}
            <path d="M 40 100 L 70 190 L 10 200" stroke="#60a5fa" strokeWidth="22" strokeLinecap="round" />
            <circle cx="65" cy="65" r="26" fill="#fde047" stroke="#0f172a" strokeWidth="3" />
            {/* Rambut Acak-acakan Lelah */}
            <path d="M 45 55 Q 65 35 85 55" fill="#1e293b" />
            {/* Mata & Ekspresi Lelah Rindu */}
            <circle cx="75" cy="66" r="3" fill="#0f172a" />
            <path d="M 72 78 Q 80 82 85 77" stroke="#0f172a" strokeWidth="2.5" fill="none" />

            {/* Smartphone dengan Layar Panggilan Hijau */}
            <g transform="translate(75, 75)">
              <rect x="0" y="0" width="46" height="74" rx="8" fill="#020617" stroke="#38bdf8" strokeWidth="2" />
              <rect x="4" y="6" width="38" height="62" rx="5" fill="#0f766e" />
              <circle cx="23" cy="24" r="8" fill="#14b8a6" />
              <text x="23" y="48" fill="#ffffff" fontSize="7" fontWeight="900" textAnchor="middle">
                IBU ❤️
              </text>
              <text x="23" y="58" fill="#a7f3d0" fontSize="6" fontWeight="700" textAnchor="middle">
                03:24
              </text>
              {/* Pendar Layar ke Wajah */}
              <ellipse cx="-15" cy="-10" rx="35" ry="35" fill="#38bdf8" opacity={screenGlow * 0.18} />
            </g>
          </g>

          {/* Label Kamar Kos */}
          <rect x="35" y="25" width="130" height="24" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="100" y="41" fill="#7dd3fc" fontSize="11" fontWeight="800" textAnchor="middle">
            🏙️ KAMAR KOS KOTA
          </text>
        </g>

        {/* Garis Pemisah Vertikal Estetis */}
        <line x1="430" y1="14" x2="430" y2="626" stroke="#f59e0b" strokeWidth="3" strokeDasharray="6 6" />

        {/* ================================================================ */}
        {/* SISI KANAN (x=435 sampai x=845): RUMAH KAYU ORANG TUA DI KAMPUNG  */}
        {/* ================================================================ */}
        <g clipPath="url(#clipRight)">
          <clipPath id="clipRight">
            <rect x="432" y="14" width="414" height="612" rx="20" />
          </clipPath>
          <rect x="432" y="14" width="414" height="612" fill="url(#splitKampungGrad)" />

          {/* Cahaya Pijar Hangat dari Lampu Bohlam Gantung */}
          <ellipse cx="640" cy="180" rx="260" ry="200" fill="url(#kampungBulb)" />
          <line x1="640" y1="14" x2="640" y2="80" stroke="#000000" strokeWidth="3" />
          <circle cx="640" cy="85" r="10" fill="#fef08a" />

          {/* Dinding Papan Kayu Kampung */}
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={`wood-${i}`}
              x1="432"
              y1={60 + i * 70}
              x2="846"
              y2={60 + i * 70}
              stroke="#291202"
              strokeWidth="2"
              opacity="0.4"
            />
          ))}

          {/* Kalender Dinding Sederhana */}
          <rect x="460" y="60" width="75" height="95" rx="6" fill="#f8fafc" stroke="#78350f" strokeWidth="2" />
          <rect x="460" y="60" width="75" height="25" fill="#dc2626" />
          <text x="497" y="77" fill="#ffffff" fontSize="10" fontWeight="900" textAnchor="middle">
            DESEMBER
          </text>
          <text x="497" y="125" fill="#1e293b" fontSize="32" fontWeight="900" textAnchor="middle">
            28
          </text>

          {/* Kursi Rotan Tua Tempat Bapak Duduk */}
          <rect x="710" y="320" width="110" height="180" rx="16" fill="#92400e" stroke="#f59e0b" strokeWidth="2" />
          {/* Bapak Duduk di Kursi */}
          <g transform="translate(730, 260)">
            <circle cx="35" cy="35" r="22" fill="#fed7aa" stroke="#78350f" strokeWidth="2" />
            {/* Peci Hitam Bapak */}
            <path d="M 16 26 L 54 26 L 50 14 L 20 14 Z" fill="#0f172a" />
            <circle cx="44" cy="38" r="2.5" fill="#0f172a" />
            <path d="M 38 46 Q 44 49 50 45" stroke="#78350f" strokeWidth="2" fill="none" />
            {/* Tangan Melambai Lemah */}
            <path d="M 25 70 Q 10 90 20 120" stroke="#f59e0b" strokeWidth="12" strokeLinecap="round" />
          </g>

          {/* Ibu Memegang Gagang Telepon / Handphone Jadul */}
          <g transform="translate(520, 220)">
            <circle cx="50" cy="50" r="26" fill="#fed7aa" stroke="#78350f" strokeWidth="2" />
            {/* Kerudung / Jilbab Sederhana */}
            <path d="M 24 50 Q 50 15 76 50 Q 80 85 50 90 Q 20 85 24 50" fill="#d97706" />
            <circle cx="46" cy="50" r="22" fill="#fed7aa" />
            {/* Senyum Ibu yang Dipaksakan Bahagia */}
            <circle cx="54" cy="48" r="2.5" fill="#0f172a" />
            <path d="M 44 58 Q 54 66 64 58" stroke="#78350f" strokeWidth="3" fill="none" />

            {/* Handphone di Telinga Ibu */}
            <rect x="66" y="36" width="18" height="34" rx="4" fill="#0f172a" stroke="#facc15" strokeWidth="1.5" />

            {/* Gelombang Suara Cinta */}
            <path
              d={`M 75 25 Q ${85 + signalPulse} 15 75 5`}
              stroke="#facc15"
              strokeWidth="2.5"
              fill="none"
              opacity="0.8"
            />
            <path
              d={`M 82 30 Q ${95 + signalPulse} 15 82 0`}
              stroke="#facc15"
              strokeWidth="2"
              fill="none"
              opacity="0.6"
            />
          </g>

          {/* Balon Dialog Senyum Orang Tua */}
          <g transform="translate(470, 165)">
            <rect x="0" y="0" width="310" height="52" rx="12" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <polygon points="90,52 105,64 115,52" fill="#fef3c7" />
            <text x="155" y="24" fill="#92400e" fontSize="13" fontWeight="900" textAnchor="middle">
              "Bapak sama Ibu di sini sehat, Le..."
            </text>
            <text x="155" y="42" fill="#b45309" fontSize="11" fontWeight="700" textAnchor="middle">
              "Kamu yang sehat di rantau, jangan mikirin kami."
            </text>
          </g>

          {/* Label Rumah Kampung */}
          <rect x="670" y="25" width="145" height="24" rx="6" fill="#78350f" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="742" y="41" fill="#fef3c7" fontSize="11" fontWeight="800" textAnchor="middle">
            🏡 RUMAH KAMPUNG
          </text>
        </g>

        {/* ================================================================ */}
        {/* KARTU KUTIPAN BAWAH                                              */}
        {/* ================================================================ */}
        <g transform="translate(80, 500)">
          <rect x="0" y="0" width="700" height="105" rx="16" fill="#090d16" stroke="#f59e0b" strokeWidth="3" />
          <text x="350" y="40" fill="#fde047" fontSize="21" fontWeight="900" textAnchor="middle" letterSpacing="0.5">
            "KAMI SEHAT-SEHAT SAJA, LE..."
          </text>
          <text x="350" y="68" fill="#ffffff" fontSize="14" fontWeight="700" textAnchor="middle">
            Jawaban Spontan Penuh Senyum di Setiap Ujung Panggilan Telepon
          </text>
          <text x="350" y="88" fill="#cbd5e1" fontSize="12" fontWeight="500" textAnchor="middle">
            Menyembunyikan Segala Lelah Demi Ketenangan Jiwa Anak yang Merantau
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. KOMPONEN VEKTOR SCENE 2: TOPENG KECERIAAN DI BALIK SPEAKER
// ============================================================================
const TopengKeceriaan2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const pulseAlert = (Math.sin(frame * 0.12) + 1) * 0.3 + 0.7;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(217,119,6,0.45))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="phoneCardGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="50%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#18181b" />
          </linearGradient>
        </defs>

        {/* Panel Latar Belakang Gelap Elegan */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#phoneCardGrad)" stroke="#6366f1" strokeWidth="3" />

        {/* Header Telepon Terhubung */}
        <g transform="translate(60, 40)">
          <rect x="0" y="0" width="740" height="65" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="45" cy="32" r="14" fill="#22c55e" />
          <path d="M 38 32 L 43 37 L 52 27" stroke="#ffffff" strokeWidth="3" fill="none" />
          <text x="80" y="32" fill="#ffffff" fontSize="16" fontWeight="900">
            PANGGILAN SUARA AKTIF: IBU & BAPAK
          </text>
          <text x="80" y="50" fill="#94a3b8" fontSize="12" fontWeight="700">
            Kualitas Suara Jernih • Durasi Panggilan 05:42
          </text>
          <rect x="610" y="18" width="100" height="30" rx="8" fill="#ef4444" opacity={pulseAlert} />
          <text x="660" y="38" fill="#ffffff" fontSize="12" fontWeight="900" textAnchor="middle">
            END CALL
          </text>
        </g>

        {/* Dua Sisi Kontras: Apa yang Didengar vs Apa yang Dirasakan */}
        {/* SISI KIRI: SUARA RENYAH YANG DIDENGAR ANAK */}
        <g transform="translate(60, 130)">
          <rect x="0" y="0" width="355" height="340" rx="16" fill="#090d16" stroke="#22c55e" strokeWidth="2.5" />

          <rect x="20" y="18" width="315" height="36" rx="8" fill="#14532d" />
          <text x="177" y="42" fill="#86efac" fontSize="13" fontWeight="900" textAnchor="middle">
            🔊 APA YANG DIDENGAR ANAK DI KOTA
          </text>

          {/* Ikon Speaker Ceria */}
          <circle cx="177" cy="115" r="42" fill="#15803d" opacity="0.3" />
          <circle cx="177" cy="115" r="28" fill="#22c55e" />
          <path d="M 167 115 L 175 107 L 185 107 L 185 123 L 175 123 Z" fill="#ffffff" />
          <path d="M 191 109 Q 196 115 191 121" stroke="#ffffff" strokeWidth="2.5" fill="none" />

          {/* Spektrum Gelombang Suara Ceria */}
          <g transform="translate(45, 185)">
            {Array.from({ length: 18 }).map((_, i) => {
              const h = Math.abs(Math.sin(frame * 0.15 + i * 0.4)) * 48 + 10;
              return (
                <rect
                  key={`wave-${i}`}
                  x={i * 15}
                  y={40 - h / 2}
                  width="8"
                  height={h}
                  rx="4"
                  fill="#4ade80"
                />
              );
            })}
          </g>

          {/* Teks Penjelasan Sisi Kiri */}
          <text x="177" y="270" fill="#fef08a" fontSize="14" fontWeight="800" textAnchor="middle">
            "Nada Bicara Renyah & Ringan"
          </text>
          <text x="177" y="295" fill="#cbd5e1" fontSize="12" fontWeight="600" textAnchor="middle">
            Tawa hangat yang seolah menepis segala duka
          </text>
          <text x="177" y="315" fill="#86efac" fontSize="11" fontWeight="700" textAnchor="middle">
            Memberi rasa aman bagi anak yang berjuang
          </text>
        </g>

        {/* SISI KANAN: ENERGI YANG DIKERAHKAN ORANG TUA */}
        <g transform="translate(445, 130)">
          <rect x="0" y="0" width="355" height="340" rx="16" fill="#090d16" stroke="#f59e0b" strokeWidth="2.5" />

          <rect x="20" y="18" width="315" height="36" rx="8" fill="#78350f" />
          <text x="177" y="42" fill="#fde047" fontSize="13" fontWeight="900" textAnchor="middle">
            🎭 ENERGI DI BALIK SANDIWARA
          </text>

          {/* Mask / Wajah Tersenyum Bertumpu Lelah */}
          <g transform="translate(137, 75)">
            <circle cx="40" cy="40" r="38" fill="#451a03" stroke="#f59e0b" strokeWidth="2.5" />
            {/* Garis Kerutan Dahi */}
            <path d="M 25 24 Q 40 20 55 24" stroke="#d97706" strokeWidth="2" fill="none" />
            <path d="M 28 30 Q 40 26 52 30" stroke="#d97706" strokeWidth="2" fill="none" />
            {/* Mata Ceria di Luar, Lelah di Dalam */}
            <circle cx="30" cy="38" r="3" fill="#fef08a" />
            <circle cx="50" cy="38" r="3" fill="#fef08a" />
            {/* Senyum yang Sengaja Dikuatkan */}
            <path d="M 24 54 Q 40 68 56 54" stroke="#fde047" strokeWidth="3.5" fill="none" />
          </g>

          {/* Bar Kekuatan Baterai Raga */}
          <g transform="translate(35, 185)">
            <rect x="0" y="0" width="285" height="26" rx="6" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
            <rect x="3" y="3" width="70" height="20" rx="4" fill="#ef4444" />
            <text x="142" y="18" fill="#ffffff" fontSize="11" fontWeight="800" textAnchor="middle">
              SISA TENAGA RAGA: 20% (LEMAH)
            </text>
          </g>

          <text x="177" y="250" fill="#f87171" fontSize="13" fontWeight="900" textAnchor="middle">
            MENYEMBUNYIKAN BATUK & RINGISAN
          </text>
          <text x="177" y="275" fill="#fde047" fontSize="12" fontWeight="700" textAnchor="middle">
            "Jangan sampai anak tahu nafas kita berat..."
          </text>
          <text x="177" y="300" fill="#cbd5e1" fontSize="11" fontWeight="600" textAnchor="middle">
            Setiap tawa adalah pengorbanan batin terdalam
          </text>
          <text x="177" y="320" fill="#94a3b8" fontSize="10" fontWeight="500" textAnchor="middle">
            Demi anak tidak gelisah memikirkan kampung
          </text>
        </g>

        {/* Kutipan Footer */}
        <g transform="translate(80, 495)">
          <rect x="0" y="0" width="700" height="110" rx="16" fill="#020617" stroke="#6366f1" strokeWidth="3" />
          <text x="350" y="38" fill="#a5b4fc" fontSize="19" fontWeight="900" textAnchor="middle">
            SUARA RENYAH DI UJUNG TELEPON
          </text>
          <text x="350" y="66" fill="#ffffff" fontSize="14" fontWeight="700" textAnchor="middle">
            Mereka Mengerahkan Seluruh Sisa Energi Hanya untuk Terdengar Bugar
          </text>
          <text x="350" y="88" fill="#facc15" fontSize="12" fontWeight="600" textAnchor="middle">
            Sebuah Sandiwara Paling Suci yang Dilakukan Sepasang Ayah dan Ibu
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 4. KOMPONEN VEKTOR SCENE 3: HELAAN NAPAS SETELAH PANGGILAN USUS
// ============================================================================
const HelaanNapas2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const achePulse = (Math.sin(frame * 0.15) + 1) * 0.4 + 0.6;
  const sighSteam = Math.sin(frame * 0.08) * 6;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(69,26,3,0.6))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="dimHomeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#291202" />
            <stop offset="60%" stopColor="#451a03" />
            <stop offset="100%" stopColor="#1c0d02" />
          </linearGradient>

          <radialGradient id="acheGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
            <stop offset="70%" stopColor="#dc2626" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Latar Belakang Ruang Tamu Kampung yang Sunyi */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#dimHomeGrad)" stroke="#78350f" strokeWidth="4" />

        {/* Jam Dinding Tua dengan Bandul Mengayun */}
        <g transform="translate(80, 60)">
          <rect x="0" y="0" width="70" height="130" rx="10" fill="#78350f" stroke="#ca8a04" strokeWidth="2.5" />
          <circle cx="35" cy="40" r="24" fill="#fef3c7" stroke="#451a03" strokeWidth="2" />
          <line x1="35" y1="40" x2="35" y2="25" stroke="#000000" strokeWidth="2" />
          <line x1="35" y1="40" x2="48" y2="40" stroke="#000000" strokeWidth="2" />
          {/* Bandul Jam */}
          <line
            x1="35"
            y1="75"
            x2={35 + Math.sin(frame * 0.1) * 15}
            y2="115"
            stroke="#ca8a04"
            strokeWidth="3"
          />
          <circle cx={35 + Math.sin(frame * 0.1) * 15} cy="115" r="7" fill="#facc15" />
        </g>

        {/* Meja Bundar dengan Telepon yang Baru Ditutup */}
        <g transform="translate(190, 220)">
          <ellipse cx="120" cy="140" rx="120" ry="40" fill="#78350f" stroke="#a16207" strokeWidth="3" />
          <rect x="110" y="140" width="20" height="140" fill="#451a03" />

          {/* Handphone di Atas Meja: Layar Hitam (Panggilan Berakhir) */}
          <rect x="90" y="115" width="60" height="30" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
          <text x="120" y="134" fill="#94a3b8" fontSize="8" fontWeight="800" textAnchor="middle">
            CALL ENDED
          </text>
        </g>

        {/* ================================================================ */}
        {/* IBU DUDUK DI KURSI ROTAN: MENUNDUK LEMAS & HELAAN NAPAS          */}
        {/* ================================================================ */}
        <g transform="translate(240, 250)">
          {/* Sandaran Kursi */}
          <rect x="-10" y="60" width="80" height="150" rx="12" fill="#92400e" stroke="#ca8a04" strokeWidth="2" />

          {/* Tubuh Ibu Menunduk */}
          <circle cx="65" cy="55" r="28" fill="#fed7aa" stroke="#78350f" strokeWidth="2" />
          <path d="M 40 55 Q 65 20 90 55 Q 95 90 65 95 Q 35 90 40 55" fill="#d97706" />
          <circle cx="60" cy="55" r="24" fill="#fed7aa" />

          {/* Tangan Memijit Pelipis Sakit Kepala */}
          <path d="M 68 55 Q 75 50 82 56" stroke="#78350f" strokeWidth="2.5" fill="none" />
          <path d="M 48 64 Q 60 62 72 64" stroke="#78350f" strokeWidth="2" fill="none" />
          <circle cx="48" cy="55" r="8" fill="#fed7aa" />

          {/* Helaan Napas Berat (Uap Tipis Keluar dari Mulut) */}
          <path
            d={`M 75 70 Q ${85 + sighSteam} 60 ${95 - sighSteam} 50 Q ${110 + sighSteam} 45 125 55`}
            stroke="#ffffff"
            strokeWidth="3"
            fill="none"
            opacity="0.6"
          />
          <text x="140" y="60" fill="#fef3c7" fontSize="12" fontWeight="700" fontStyle="italic">
            *huuuh...*
          </text>
        </g>

        {/* ================================================================ */}
        {/* BAPAK BERDIRI TERTATIH: MEMEGANG PINGGANG LINU & TONGKAT        */}
        {/* ================================================================ */}
        <g transform="translate(560, 160)">
          {/* Pendar Merah Ngilu Pinggang (Ache Pulse) */}
          <circle cx="70" cy="180" r="45" fill="url(#acheGlow)" opacity={achePulse} />

          {/* Kepala & Peci Bapak */}
          <circle cx="70" cy="50" r="26" fill="#fed7aa" stroke="#78350f" strokeWidth="2" />
          <path d="M 48 40 L 92 40 L 88 24 L 52 24 Z" fill="#0f172a" />
          {/* Garis Kerutan Dahi */}
          <path d="M 58 35 Q 70 32 82 35" stroke="#78350f" strokeWidth="2" fill="none" />
          <circle cx="78" cy="50" r="3" fill="#0f172a" />
          {/* Mulut Meringis Menahan Ngilu */}
          <path d="M 68 64 Q 78 60 84 66" stroke="#b91c1c" strokeWidth="3" fill="none" />

          {/* Badan Bungkuk & Baju Lurik Cokelat */}
          <path d="M 70 76 Q 60 130 75 180" stroke="#78350f" strokeWidth="24" strokeLinecap="round" />
          <line x1="58" y1="100" x2="82" y2="100" stroke="#ca8a04" strokeWidth="2" />
          <line x1="56" y1="130" x2="84" y2="130" stroke="#ca8a04" strokeWidth="2" />

          {/* Tangan Kanan Menekan Pinggang Belakang */}
          <path d="M 70 100 L 95 130 L 75 170" stroke="#fed7aa" strokeWidth="9" strokeLinecap="round" />
          <ellipse cx="75" cy="170" rx="10" ry="8" fill="#dc2626" opacity="0.6" />

          {/* Tangan Kiri Bertumpu pada Tongkat Kayu */}
          <path d="M 70 100 L 40 140 L 30 180" stroke="#fed7aa" strokeWidth="9" strokeLinecap="round" />
          {/* Tongkat Kayu Bambu Menancap ke Lantai */}
          <line x1="28" y1="150" x2="28" y2="300" stroke="#a16207" strokeWidth="8" strokeLinecap="round" />
          <circle cx="28" cy="148" r="8" fill="#78350f" />

          {/* Kaki Melangkah Tertatih */}
          <line x1="72" y1="190" x2="60" y2="290" stroke="#451a03" strokeWidth="12" strokeLinecap="round" />
          <line x1="75" y1="190" x2="90" y2="285" stroke="#451a03" strokeWidth="12" strokeLinecap="round" />

          {/* Balon Rasa Sakit */}
          <g transform="translate(90, 110)">
            <rect x="0" y="0" width="165" height="52" rx="8" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1.5" />
            <text x="82" y="24" fill="#fee2e2" fontSize="12" fontWeight="900" textAnchor="middle">
              ⚡ LINU PINGGANG & SENDI
            </text>
            <text x="82" y="42" fill="#fca5a5" fontSize="10" fontWeight="700" textAnchor="middle">
              Seharian Menahan Nyeri Berat
            </text>
          </g>
        </g>

        {/* Footer Kutipan Realitas */}
        <g transform="translate(80, 500)">
          <rect x="0" y="0" width="700" height="105" rx="16" fill="#0f172a" stroke="#ea580c" strokeWidth="3" />
          <text x="350" y="38" fill="#fb923c" fontSize="20" fontWeight="900" textAnchor="middle">
            HELAAN NAPAS SETELAH PANGGILAN TERPUTUS
          </text>
          <text x="350" y="66" fill="#ffffff" fontSize="14" fontWeight="700" textAnchor="middle">
            Senyum Meredup, Tangan Menopang Pinggang Linu & Langkah Tertatih
          </text>
          <text x="350" y="88" fill="#fde047" fontSize="12" fontWeight="600" textAnchor="middle">
            Rasa Sakit yang Sengaja Mereka Tahan Sekuat Tenaga Selama Telepon Berlangsung
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 5. KOMPONEN VEKTOR SCENE 4: RAHASIA LACI MEJA KAYU TUA
// ============================================================================
const LaciRahasia2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const drawerSlide = Math.min(1, frame / 30); // Laci ditarik keluar smooth
  const bottleGlow = Math.sin(frame * 0.1) * 0.15 + 0.85;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(120,53,15,0.5))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="drawerWood" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="50%" stopColor="#92400e" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>

          <linearGradient id="insideDrawer" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1c0d02" />
            <stop offset="100%" stopColor="#291202" />
          </linearGradient>
        </defs>

        {/* Latar Belakang Meja Kayu Tua */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#drawerWood)" stroke="#f59e0b" strokeWidth="4" />

        {/* Serat-serat Kayu Jati */}
        {Array.from({ length: 10 }).map((_, i) => (
          <path
            key={`grain-${i}`}
            d={`M 20 ${60 + i * 55} Q 430 ${50 + i * 55 + (i % 2 === 0 ? 15 : -15)} 840 ${60 + i * 55}`}
            stroke="#451a03"
            strokeWidth="2.5"
            fill="none"
            opacity="0.3"
          />
        ))}

        {/* Bingkai Meja & Lubang Slot Laci */}
        <rect x="60" y="60" width="740" height="420" rx="16" fill="#180a02" stroke="#451a03" strokeWidth="6" />

        {/* ================================================================ */}
        {/* LACI YANG DITARIK TERBUKA KE DEPAN                               */}
        {/* ================================================================ */}
        <g transform={`translate(75, ${80 + drawerSlide * 40})`}>
          {/* Badan Laci Terbuka */}
          <rect x="0" y="0" width="710" height="340" rx="12" fill="url(#insideDrawer)" stroke="#ca8a04" strokeWidth="3" />

          {/* Pegangan Laci Logam Antik Kuningan */}
          <rect x="305" y="-14" width="100" height="18" rx="6" fill="#ca8a04" stroke="#78350f" strokeWidth="2" />
          <circle cx="320" cy="-5" r="4" fill="#451a03" />
          <circle cx="390" cy="-5" r="4" fill="#451a03" />

          {/* SEKAT 1: BOTOL MINYAK ANGIN TANDAS */}
          <g transform="translate(35, 40)">
            <rect x="0" y="0" width="195" height="255" rx="10" fill="#0f172a" stroke="#16a34a" strokeWidth="2" />
            <rect x="15" y="15" width="165" height="30" rx="6" fill="#14532d" />
            <text x="97" y="36" fill="#86efac" fontSize="11" fontWeight="900" textAnchor="middle">
              MINYAK ANGIN TANDAS
            </text>

            {/* Gambar Botol Kaca Hijau Minyak Angin Cap Kapak */}
            <g transform="translate(58, 65)">
              {/* Tutup Botol Putih */}
              <rect x="25" y="0" width="30" height="20" rx="4" fill="#f8fafc" stroke="#64748b" strokeWidth="2" />
              {/* Leher Botol */}
              <rect x="30" y="20" width="20" height="15" fill="#15803d" />
              {/* Badan Botol Kaca Hijau */}
              <rect x="5" y="35" width="70" height="95" rx="10" fill="#166534" stroke="#4ade80" strokeWidth="2" />
              {/* Sisa Minyak Tinggal Sedikit di Dasar */}
              <rect x="9" y="105" width="62" height="20" rx="4" fill="#86efac" opacity={bottleGlow} />
              {/* Label Minyak */}
              <rect x="15" y="55" width="50" height="40" rx="4" fill="#fef08a" />
              <text x="40" y="78" fill="#14532d" fontSize="9" fontWeight="900" textAnchor="middle">
                MINYAK
              </text>
              <text x="40" y="90" fill="#14532d" fontSize="8" fontWeight="800" textAnchor="middle">
                ANGIN
              </text>
            </g>

            <text x="97" y="215" fill="#fef08a" fontSize="11" fontWeight="800" textAnchor="middle">
              "Tinggal Tetesan Terakhir"
            </text>
            <text x="97" y="235" fill="#94a3b8" fontSize="10" fontWeight="600" textAnchor="middle">
              Dioles tipis agar tak cepat habis
            </text>
          </g>

          {/* SEKAT 2: LEMBARAN KOYO PEREDA NYERI */}
          <g transform="translate(255, 40)">
            <rect x="0" y="0" width="200" height="255" rx="10" fill="#0f172a" stroke="#ea580c" strokeWidth="2" />
            <rect x="15" y="15" width="170" height="30" rx="6" fill="#7c2d12" />
            <text x="100" y="36" fill="#fdba74" fontSize="11" fontWeight="900" textAnchor="middle">
              KOYO CABE PEREDA NYERI
            </text>

            {/* Bungkus & Lembaran Koyo Merah Berpori */}
            <g transform="translate(45, 65)">
              <rect x="0" y="0" width="110" height="125" rx="8" fill="#b91c1c" stroke="#fca5a5" strokeWidth="2" />
              {/* Titik-titik Pori Koyo */}
              {Array.from({ length: 4 }).map((_, r) =>
                Array.from({ length: 4 }).map((_, c) => (
                  <circle
                    key={`dot-${r}-${c}`}
                    cx={25 + c * 20}
                    cy={25 + r * 24}
                    r="4"
                    fill="#fef2f2"
                  />
                ))
              )}
            </g>

            <text x="100" y="215" fill="#fca5a5" fontSize="11" fontWeight="800" textAnchor="middle">
              Sahabat Pinggang & Pundak
            </text>
            <text x="100" y="235" fill="#cbd5e1" fontSize="10" fontWeight="600" textAnchor="middle">
              Menemani tidur yang sering ngilu
            </text>
          </g>

          {/* SEKAT 3: STRIP OBAT WARUNG GENERIK */}
          <g transform="translate(480, 40)">
            <rect x="0" y="0" width="195" height="255" rx="10" fill="#0f172a" stroke="#3b82f6" strokeWidth="2" />
            <rect x="15" y="15" width="165" height="30" rx="6" fill="#1e3a8a" />
            <text x="97" y="36" fill="#93c5fd" fontSize="11" fontWeight="900" textAnchor="middle">
              OBAT WARUNG GENERIK
            </text>

            {/* Strip Tablet Foil Perak */}
            <g transform="translate(38, 65)">
              <rect x="0" y="0" width="120" height="120" rx="6" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="2" />
              {/* Tablet Bulat (Sebagian sudah diminum / bolong) */}
              <circle cx="35" cy="30" r="14" fill="#ffffff" />
              <circle cx="85" cy="30" r="14" fill="#334155" /> {/* Bolong */}
              <circle cx="35" cy="65" r="14" fill="#334155" /> {/* Bolong */}
              <circle cx="85" cy="65" r="14" fill="#ffffff" />
              <circle cx="35" cy="100" r="14" fill="#ffffff" />
              <circle cx="85" cy="100" r="14" fill="#334155" /> {/* Bolong */}
            </g>

            <text x="97" y="215" fill="#fde047" fontSize="11" fontWeight="800" textAnchor="middle">
              Enggan ke Rumah Sakit
            </text>
            <text x="97" y="235" fill="#94a3b8" fontSize="10" fontWeight="600" textAnchor="middle">
              "Nanti habis banyak uang kiriman"
            </text>
          </g>
        </g>

        {/* Kunci Gembok Kecil Simbol Rahasia */}
        <g transform="translate(730, 40)">
          <rect x="0" y="15" width="40" height="30" rx="6" fill="#ca8a04" stroke="#78350f" strokeWidth="2" />
          <path d="M 10 15 L 10 6 Q 20 -4 30 6 L 30 15" stroke="#ca8a04" strokeWidth="3" fill="none" />
          <circle cx="20" cy="30" r="3" fill="#000000" />
        </g>

        {/* Footer Judul Scene */}
        <g transform="translate(80, 505)">
          <rect x="0" y="0" width="700" height="105" rx="16" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <text x="350" y="38" fill="#fde047" fontSize="20" fontWeight="900" textAnchor="middle">
            KOTAK OBAT YANG SELALU DISEMBUNYIKAN
          </text>
          <text x="350" y="66" fill="#ffffff" fontSize="14" fontWeight="700" textAnchor="middle">
            Minyak Angin Tandas, Koyo Pinggang, & Strip Paracetamol Warung
          </text>
          <text x="350" y="88" fill="#cbd5e1" fontSize="12" fontWeight="600" textAnchor="middle">
            Sengaja Dikunci Rapat Agar Tak Pernah Terlihat Saat Anak Pulang Kampung
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 6. KOMPONEN VEKTOR SCENE 5: CINTA TANPA SYARAT & DOA ORANG TUA
// ============================================================================
const CintaTanpaSyarat2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const heartBeat = (Math.sin(frame * 0.12) + 1) * 0.15 + 0.9;
  const rainOffset = (frame * 6) % 180;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(234,88,12,0.45))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="parentLoveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#431407" />
            <stop offset="60%" stopColor="#7c2d12" />
            <stop offset="100%" stopColor="#1c0a04" />
          </linearGradient>

          <radialGradient id="heartGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.8" />
            <stop offset="70%" stopColor="#e11d48" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Latar Belakang Hangat Penuh Kasih */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#parentLoveGrad)" stroke="#ea580c" strokeWidth="4" />

        {/* SISI KIRI: ANAK MEMIKUL BEBAN PERJUANGAN DI KOTA */}
        <g transform="translate(50, 60)">
          <rect x="0" y="0" width="350" height="420" rx="16" fill="#090d16" stroke="#3b82f6" strokeWidth="2.5" />
          <rect x="20" y="20" width="310" height="34" rx="8" fill="#1e3a8a" />
          <text x="175" y="43" fill="#bfdbfe" fontSize="13" fontWeight="900" textAnchor="middle">
            💼 KERASNYA TANAH RANTAU
          </text>

          {/* Hujan Gerimis Kota Malam */}
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={`rain-${i}`}
              x1={40 + i * 35}
              y1={80 + ((rainOffset + i * 25) % 180)}
              x2={35 + i * 35}
              y2={95 + ((rainOffset + i * 25) % 180)}
              stroke="#60a5fa"
              strokeWidth="2"
              opacity="0.5"
            />
          ))}

          {/* Siluet Anak Memikul Beban Hidup */}
          <g transform="translate(130, 160)">
            {/* Ransel Sangat Besar */}
            <rect x="-35" y="20" width="55" height="75" rx="12" fill="#1e293b" stroke="#64748b" strokeWidth="3" />
            <text x="-8" y="60" fill="#94a3b8" fontSize="10" fontWeight="900" textAnchor="middle">
              BEBAN
            </text>
            <text x="-8" y="75" fill="#94a3b8" fontSize="9" fontWeight="800" textAnchor="middle">
              KERJA
            </text>

            {/* Badan Menunduk Melangkah Maju */}
            <circle cx="35" cy="20" r="20" fill="#fde047" stroke="#0f172a" strokeWidth="2" />
            <path d="M 30 40 L 40 100 L 20 160" stroke="#3b82f6" strokeWidth="18" strokeLinecap="round" />
            <line x1="40" y1="100" x2="60" y2="155" stroke="#1d4ed8" strokeWidth="16" strokeLinecap="round" />
          </g>

          <text x="175" y="360" fill="#fde047" fontSize="14" fontWeight="800" textAnchor="middle">
            "Anakku Sedang Berjuang..."
          </text>
          <text x="175" y="385" fill="#cbd5e1" fontSize="11" fontWeight="600" textAnchor="middle">
            Orang tua tahu betapa lelahnya mencari nafkah
          </text>
          <text x="175" y="402" fill="#93c5fd" fontSize="10" fontWeight="500" textAnchor="middle">
            Mereka tak ingin menambah beban baru
          </text>
        </g>

        {/* HATI BERCINTA DI TENGAH: JEMBATAN KASIH SAYANG */}
        <g transform="translate(430, 270)">
          <circle cx="0" cy="0" r="50" fill="url(#heartGlow)" transform={`scale(${heartBeat})`} />
          <path
            d="M 0 -15 C -20 -35 -45 -10 -20 15 L 0 35 L 20 15 C 45 -10 20 -35 0 -15 Z"
            fill="#f43f5e"
            stroke="#ffffff"
            strokeWidth="2.5"
            transform={`scale(${heartBeat})`}
          />
        </g>

        {/* SISI KANAN: DOA & KASIH SAYANG TANPA SYARAT */}
        <g transform="translate(460, 60)">
          <rect x="0" y="0" width="350" height="420" rx="16" fill="#090d16" stroke="#f59e0b" strokeWidth="2.5" />
          <rect x="20" y="20" width="310" height="34" rx="8" fill="#78350f" />
          <text x="175" y="43" fill="#fde047" fontSize="13" fontWeight="900" textAnchor="middle">
            🤍 KASIH TULUS DI KAMPUNG
          </text>

          {/* Foto Wisuda Anak Terpajang Bangga di Dinding */}
          <g transform="translate(115, 80)">
            <rect x="0" y="0" width="120" height="110" rx="8" fill="#fef3c7" stroke="#ca8a04" strokeWidth="3" />
            <circle cx="60" cy="50" r="24" fill="#fed7aa" />
            {/* Toga Wisuda */}
            <polygon points="60,20 30,35 60,45 90,35" fill="#0f172a" />
            <line x1="60" y1="35" x2="78" y2="48" stroke="#facc15" strokeWidth="2" />
            <text x="60" y="98" fill="#78350f" fontSize="10" fontWeight="900" textAnchor="middle">
              KEBANGGAAN
            </text>
          </g>

          {/* Sepasang Orang Tua Menengadahkan Tangan Berdoa */}
          <g transform="translate(75, 210)">
            {/* Ibu */}
            <circle cx="50" cy="40" r="22" fill="#fed7aa" />
            <path d="M 28 40 Q 50 12 72 40 Q 75 70 50 75 Z" fill="#d97706" />
            {/* Bapak */}
            <circle cx="150" cy="40" r="22" fill="#fed7aa" />
            <path d="M 130 30 L 170 30 L 166 18 L 134 18 Z" fill="#0f172a" />
            {/* Tangan Terangkat Berdoa */}
            <path d="M 85 70 Q 100 50 115 70" stroke="#fed7aa" strokeWidth="8" strokeLinecap="round" />
          </g>

          <text x="175" y="340" fill="#fde047" fontSize="14" fontWeight="900" textAnchor="middle">
            "CUKUP KAMI YANG MENAHAN"
          </text>
          <text x="175" y="365" fill="#ffffff" fontSize="12" fontWeight="700" textAnchor="middle">
            Melihatmu Sukses Adalah Obat Terindah
          </text>
          <text x="175" y="388" fill="#fde047" fontSize="11" fontWeight="600" textAnchor="middle">
            Bohong yang Lahir dari Cinta Terbesar
          </text>
        </g>

        {/* Footer Judul Scene */}
        <g transform="translate(80, 505)">
          <rect x="0" y="0" width="700" height="105" rx="16" fill="#0f172a" stroke="#ea580c" strokeWidth="3" />
          <text x="350" y="38" fill="#fb923c" fontSize="20" fontWeight="900" textAnchor="middle">
            TAK INGIN MENJADI BEBAN DI PUNDAKMU
          </text>
          <text x="350" y="66" fill="#ffffff" fontSize="14" fontWeight="700" textAnchor="middle">
            Menelan Rasa Sakit Sendirian Demi Kelancaran Perjuangan Anak di Kota
          </text>
          <text x="350" y="88" fill="#fde047" fontSize="12" fontWeight="600" textAnchor="middle">
            Bagi Mereka, Mengetahui Anaknya Baik-Baik Saja Adalah Penawar Sakit Paling Mujarab
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 7. KOMPONEN VEKTOR SCENE 6: PULANGLAH SELAGI SEMPAT (OUTRO HARU)
// ============================================================================
const PulanglahSelagiSempat2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const teaSteam = Math.sin(frame * 0.1) * 4;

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
          <linearGradient id="warmSunsetHome" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="50%" stopColor="#92400e" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>

          <radialGradient id="sunGlow" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
            <stop offset="40%" stopColor="#f59e0b" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Latar Belakang Teras Rumah Kampung Sore Hari */}
        <rect x="10" y="10" width="840" height="620" rx="24" fill="url(#warmSunsetHome)" stroke="#f59e0b" strokeWidth="4" />

        {/* Pendar Matahari Sore Hangat */}
        <ellipse cx="430" cy="180" rx="350" ry="220" fill="url(#sunGlow)" />

        {/* Pintu Kayu Rumah Kampung Terbuka Lebar */}
        <g transform="translate(120, 80)">
          {/* Kusen Pintu */}
          <rect x="0" y="0" width="220" height="340" rx="12" fill="#291202" stroke="#78350f" strokeWidth="4" />
          {/* Daun Pintu Kayu Terbuka ke Dalam */}
          <rect x="15" y="15" width="85" height="310" rx="6" fill="#78350f" stroke="#ca8a04" strokeWidth="2" />
          {/* Cahaya Emas dari Dalam Rumah */}
          <rect x="100" y="15" width="105" height="310" fill="#fef3c7" opacity="0.3" />
        </g>

        {/* Meja Teras Kecil dengan Teh Hangat & Pisang Goreng */}
        <g transform="translate(620, 260)">
          <ellipse cx="70" cy="80" rx="70" ry="30" fill="#78350f" stroke="#ca8a04" strokeWidth="3" />
          <rect x="62" y="80" width="16" height="80" fill="#451a03" />

          {/* Cangkir Enamel Belang Hijau */}
          <ellipse cx="60" cy="70" rx="16" ry="8" fill="#15803d" stroke="#f8fafc" strokeWidth="1.5" />
          {/* Uap Teh Hangat */}
          <path
            d={`M 60 62 Q ${56 + teaSteam} 45 ${64 - teaSteam} 30`}
            stroke="#ffffff"
            strokeWidth="2.5"
            fill="none"
            opacity="0.8"
          />

          {/* Piring Kue Tradisional */}
          <ellipse cx="100" cy="74" rx="22" ry="10" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
          <ellipse cx="98" cy="72" rx="14" ry="6" fill="#d97706" />
        </g>

        {/* ================================================================ */}
        {/* MOMEN HARU: PELUKAN HANGAT ANAK PERANTAU DAN ORANG TUA          */}
        {/* ================================================================ */}
        <g transform="translate(350, 160)">
          {/* Karakter Ibu (Di Tengah) */}
          <circle cx="60" cy="65" r="24" fill="#fed7aa" />
          <path d="M 38 65 Q 60 35 82 65 Q 85 95 60 100 Z" fill="#d97706" />
          <path d="M 50 68 Q 60 74 70 68" stroke="#78350f" strokeWidth="3" fill="none" />
          {/* Air Mata Bahagia */}
          <circle cx="68" cy="66" r="2.5" fill="#38bdf8" />

          {/* Karakter Bapak (Di Kanan Merangkul) */}
          <circle cx="120" cy="55" r="24" fill="#fed7aa" />
          <path d="M 98 44 L 142 44 L 138 30 L 102 30 Z" fill="#0f172a" />
          <path d="M 100 80 Q 80 110 50 110" stroke="#78350f" strokeWidth="12" strokeLinecap="round" />

          {/* Karakter Anak Perantau Memeluk Erat dari Kiri */}
          <circle cx="10" cy="70" r="22" fill="#fde047" stroke="#0f172a" strokeWidth="2" />
          {/* Lengan Anak Memeluk Ibu */}
          <path d="M 15 90 Q 50 105 75 90" stroke="#3b82f6" strokeWidth="14" strokeLinecap="round" />
          {/* Ransel Tergeletak di Lantai */}
          <rect x="-60" y="170" width="50" height="70" rx="10" fill="#1e293b" stroke="#475569" strokeWidth="2" />
        </g>

        {/* ================================================================ */}
        {/* KOTAK PESAN PENUTUP REFLEKTIF DEDAUN                            */}
        {/* ================================================================ */}
        <g transform="translate(80, 430)">
          <rect x="0" y="0" width="700" height="175" rx="20" fill="#090d16" stroke="#f59e0b" strokeWidth="3.5" />

          {/* Judul Refleksi */}
          <text x="350" y="42" fill="#fef08a" fontSize="22" fontWeight="900" textAnchor="middle" letterSpacing="0.5">
            KAPAN TERAKHIR KALI KAMU MEMELUK MEREKA?
          </text>
          <text x="350" y="74" fill="#ffffff" fontSize="15" fontWeight="700" textAnchor="middle">
            Luangkan Waktu untuk Menelepon & Dengarkan Helaan Napasnya
          </text>
          <text x="350" y="98" fill="#fde047" fontSize="13" fontWeight="600" textAnchor="middle">
            Dan Jika Ada Kesempatan... Pulanglah Selagi Pintu Rumah Masih Terbuka 🏡
          </text>

          {/* Tombol Interaktif Dedaun */}
          <g transform="translate(150, 118)">
            {/* Tombol Like */}
            <rect x="0" y="0" width="180" height="38" rx="19" fill="#dc2626" />
            <text x="90" y="24" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle">
              ❤️ SAYANGI MEREKA
            </text>

            {/* Tombol Bagikan */}
            <rect x="220" y="0" width="180" height="38" rx="19" fill="#0f766e" />
            <text x="310" y="24" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle">
              📢 BAGIKAN KISAH
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 8. KOMPOSISI UTAMA: OrangTuaSakitExplainer
// ============================================================================
export const OrangTuaSakitExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16" }} durationInFrames={2707}>
      {/* 1. Track Audio Narasi Utama Edge-TTS */}
      <Audio src={staticFile("audio/orang_tua_sakit_narasi.mp3")} />

      {/* 2. Rangkaian Seri Adegan (Total 2730 Frame / 91.0s @ 30 FPS) */}
      <Series>
        {/* ================================================================== */}
        {/* SCENE 1 (0 - 520 frames / 0 - 17.3s)                                */}
        {/* Panggilan dari Perantauan: Jawaban yang Selalu Sama                */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={520}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #020617 0%, #0f172a 40%, #1c0a04 100%)" }}>
            <DedaunAtmosphere mood="night_room" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 26px",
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
              📞 PANGGILAN DARI PERANTAUAN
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
                border: "3px solid #f59e0b",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#fde047", fontFamily: "Poppins, sans-serif" }}>
                "KAMI SEHAT-SEHAT SAJA, LE..."
              </div>
              <div style={{ fontSize: "15px", color: "#e0e7ff", fontWeight: 700, marginTop: "4px" }}>
                Jawaban Spontan Penuh Senyum di Setiap Ujung Telepon dari Kamar Kos
              </div>
            </div>

            {/* Ilustrasi Utama Scene 1 */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <PanggilanRantau2D scale={0.96} />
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

            {/* Karakter Perantau Menatap ke Atas */}
            <div style={{ position: "absolute", bottom: "22%", left: "10%", zIndex: 15 }}>
              <DedaunCharacter role="perantau" facing="right" scale={0.92} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 2 (520 - 920 frames / 17.3s - 30.7s)                          */}
        {/* Topeng Keceriaan di Balik Speaker: Sandiwara Suara Bugar          */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={400}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #090d16 0%, #1e1b4b 45%, #0f172a 100%)" }}>
            <DedaunAtmosphere mood="sad_memory" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 26px",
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
              🎭 TOPENG KECERIAAN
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
                border: "3px solid #6366f1",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#a5b4fc", fontFamily: "Poppins, sans-serif" }}>
                SUARA RENYAH DI UJUNG TELEPON
              </div>
              <div style={{ fontSize: "15px", color: "#e2e8f0", fontWeight: 700, marginTop: "4px" }}>
                Mengerahkan Seluruh Sisa Energi Hanya untuk Terdengar Bugar di Telinga Anak
              </div>
            </div>

            {/* Ilustrasi Utama Scene 2 */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <TopengKeceriaan2D scale={0.96} />
            </div>

            {/* Lantai Bawah */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#020617",
                borderTop: "6px solid #4338ca",
                zIndex: 5,
              }}
            />

            {/* Karakter Ibu Menatap Telepon */}
            <div style={{ position: "absolute", bottom: "22%", right: "12%", zIndex: 15 }}>
              <DedaunCharacter role="nenek" facing="left" scale={0.92} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 3 (920 - 1420 frames / 30.7s - 47.3s)                         */}
        {/* Helaan Napas Begitu Panggilan Terputus                             */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={500}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #180a02 0%, #291202 45%, #451a03 100%)" }}>
            <DedaunAtmosphere mood="sad_memory" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 26px",
                backgroundColor: "#7f1d1d",
                border: "2px solid #ef4444",
                borderRadius: "9999px",
                color: "#fee2e2",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(239,68,68,0.4)",
                zIndex: 20,
              }}
            >
              🥀 KETIKA TELEPON DITUTUP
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
                border: "3px solid #ef4444",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "28px", fontWeight: 900, color: "#f87171", fontFamily: "Poppins, sans-serif" }}>
                HELAAN NAPAS DI RUANG SUNYI
              </div>
              <div style={{ fontSize: "15px", color: "#fde047", fontWeight: 700, marginTop: "4px" }}>
                Senyum Meredup, Tangan Menopang Pinggang Linu & Langkah Tertatih
              </div>
            </div>

            {/* Ilustrasi Utama Scene 3 */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <HelaanNapas2D scale={0.96} />
            </div>

            {/* Lantai Papan Kayu Kampung */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#1c0d02",
                borderTop: "6px solid #78350f",
                zIndex: 5,
              }}
            />

            {/* Karakter Bapak Menahan Linu */}
            <div style={{ position: "absolute", bottom: "22%", left: "10%", zIndex: 15 }}>
              <DedaunCharacter role="pekerja_harian" facing="right" scale={0.94} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 4 (1420 - 1920 frames / 47.3s - 64.0s)                        */}
        {/* Rahasia di Balik Laci Meja Kayu Tua                                */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={500}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #1c0d02 0%, #451a03 50%, #291202 100%)" }}>
            <DedaunAtmosphere mood="warm_home" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 26px",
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
              💊 RAHASIA LACI MEJA KAYU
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
                border: "3px solid #f59e0b",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "28px", fontWeight: 900, color: "#fde047", fontFamily: "Poppins, sans-serif" }}>
                KOTAK OBAT YANG DISEMBUNYIKAN
              </div>
              <div style={{ fontSize: "15px", color: "#fef3c7", fontWeight: 700, marginTop: "4px" }}>
                Minyak Angin Tandas, Koyo Pinggang, & Strip Paracetamol Warung
              </div>
            </div>

            {/* Ilustrasi Utama Scene 4 */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <LaciRahasia2D scale={0.96} />
            </div>

            {/* Lantai Bawah */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#180a02",
                borderTop: "6px solid #ca8a04",
                zIndex: 5,
              }}
            />

            {/* Karakter Ibu Memegang Koyo */}
            <div style={{ position: "absolute", bottom: "22%", right: "10%", zIndex: 15 }}>
              <DedaunCharacter role="nenek" facing="left" scale={0.92} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 5 (1920 - 2400 frames / 64.0s - 80.0s)                        */}
        {/* Cinta Tanpa Syarat: Tak Ingin Jadi Beban di Pundak Anak            */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={480}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #1c0a04 0%, #431407 50%, #7c2d12 100%)" }}>
            <DedaunAtmosphere mood="nostalgia" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 26px",
                backgroundColor: "#991b1b",
                border: "2px solid #f87171",
                borderRadius: "9999px",
                color: "#fee2e2",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(239,68,68,0.4)",
                zIndex: 20,
              }}
            >
              🤍 CINTA TANPA SYARAT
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
                border: "3px solid #ea580c",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "28px", fontWeight: 900, color: "#fb923c", fontFamily: "Poppins, sans-serif" }}>
                TAK INGIN MENJADI BEBAN DI PUNDAKMU
              </div>
              <div style={{ fontSize: "15px", color: "#fef3c7", fontWeight: 700, marginTop: "4px" }}>
                Menelan Rasa Sakit Sendirian Demi Kelancaran Perjuangan Anak di Kota
              </div>
            </div>

            {/* Ilustrasi Utama Scene 5 */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <CintaTanpaSyarat2D scale={0.96} />
            </div>

            {/* Lantai Bawah */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#180a02",
                borderTop: "6px solid #ea580c",
                zIndex: 5,
              }}
            />

            {/* Karakter Perantau Menatap Penuh Rasa Bersalah & Hormat */}
            <div style={{ position: "absolute", bottom: "22%", left: "10%", zIndex: 15 }}>
              <DedaunCharacter role="perantau" facing="right" scale={0.92} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 6 (2400 - 2730 frames / 80.0s - 91.0s)                        */}
        {/* Pulanglah Selagi Sempat: Pelukan Hangat di Rumah Kampung           */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={330}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #291202 0%, #78350f 50%, #451a03 100%)" }}>
            <DedaunAtmosphere mood="nostalgia" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 26px",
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
              🏡 PULANGLAH SELAGI SEMPAT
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
                border: "3px solid #f59e0b",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
                zIndex: 20,
              }}
            >
              <div style={{ fontSize: "28px", fontWeight: 900, color: "#fde047", fontFamily: "Poppins, sans-serif" }}>
                TELEPONLAH MEREKA HARI INI
              </div>
              <div style={{ fontSize: "15px", color: "#fef3c7", fontWeight: 700, marginTop: "4px" }}>
                Dengarkan Helaan Napasnya, Peluk Erat Selagi Pintu Rumah Masih Terbuka
              </div>
            </div>

            {/* Ilustrasi Utama Scene 6 */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <PulanglahSelagiSempat2D scale={0.96} />
            </div>

            {/* Lantai Teras Rumah Kampung */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#1c0d02",
                borderTop: "6px solid #ca8a04",
                zIndex: 5,
              }}
            />

            {/* Karakter Ibu Tersenyum Bahagia */}
            <div style={{ position: "absolute", bottom: "22%", right: "12%", zIndex: 15 }}>
              <DedaunCharacter role="nenek" facing="left" scale={0.92} action="laugh" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>
      </Series>

      {/* 3. Subtitle Kinetic Dedaun Berjalan Dinamis di Atas Karakter */}
      <DedaunSubtitle words={SUBTITLE_WORDS} top="86%" fontSize={46} />

      {/* 4. Watermark Preset Negeri Dongeng (Dedaun) Pojok Kanan Atas */}
      <Watermark preset="negeri_dongeng" />

      {/* 5. CoverBadge Pembuka Video Dedaun Detik 0 (IG Safe Zone Thumbnail) */}
      <CoverBadge
        label="REFLEKSI KEHIDUPAN 🍂"
        title="KENAPA ORANG TUA JARANG MENGELUH SAKIT?"
        accentColor="#f59e0b"
        panelColor="#090d16"
        hideAt={65}
      />
    </AbsoluteFill>
  );
};
