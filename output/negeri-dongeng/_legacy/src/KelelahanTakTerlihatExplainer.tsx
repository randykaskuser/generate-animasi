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
import subtitlesData from "../content/kelelahan-tak-terlihat/subtitles.json";

export const DURATION_IN_FRAMES = 2207; // 73.57s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// KOMPONEN ATMOSFER DEDAUN: PARTIKEL CAHAYA, EMBUN MALAM & DAUN GUGUR
// ============================================================================
const DedaunAtmosphere: React.FC<{
  leafCount?: number;
  mood?: "morning_bakery" | "office_day" | "warm_home" | "cold_night" | "dawn_peace";
}> = ({ leafCount = 8, mood = "morning_bakery" }) => {
  const frame = useCurrentFrame();

  const particleColor =
    mood === "cold_night"
      ? "rgba(148, 163, 184, "
      : mood === "office_day"
      ? "rgba(186, 230, 253, "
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
      {/* Partikel Cahaya Halus */}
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

      {/* Daun Berguguran Melayang Lambat */}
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
              opacity: mood === "cold_night" ? 0.35 : 0.62,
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
// 1. SCENE 1: TERSENYUM RAMAH SAAT MELAYANI PELANGGAN DI PAGI HARI (0 - 340f)
// ============================================================================
const Scene1SenyumMelayaniPelanggan: React.FC = () => {
  const frame = useCurrentFrame();
  const steamOffset = Math.sin(frame * 0.15) * 8;
  const batteryBlink = 0.4 + Math.abs(Math.sin(frame * 0.18)) * 0.6;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#271409" }}>
      <DedaunAtmosphere mood="morning_bakery" leafCount={6} />

      {/* ================================================================ */}
      {/* FULL-CANVAS LIVING SCENE: TOKO ROTI & KEDAI KOPI PAGI HARI       */}
      {/* ================================================================ */}
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="shopWall" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="62%" stopColor="#78350f" />
            <stop offset="62.1%" stopColor="#3e2723" />
            <stop offset="100%" stopColor="#1c0f0a" />
          </linearGradient>
          <linearGradient id="streetMorning" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="70%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill="url(#shopWall)" />
        <rect x="0" y="1175" width="1080" height="22" fill="#271409" stroke="#92400e" strokeWidth="2" />

        {/* Jendela Kaca Depan Toko Memperlihatkan Suasana Pagi di Luar */}
        <g transform="translate(55, 210)">
          <rect x="0" y="0" width="360" height="470" rx="12" fill="url(#streetMorning)" stroke="#451a03" strokeWidth="14" />
          <circle cx="95" cy="95" r="42" fill="#fef08a" opacity="0.9" />
          <circle cx="85" cy="395" r="90" fill="#16a34a" />
          <circle cx="245" cy="405" r="105" fill="#15803d" />
          {/* Kanopi Toko di Atas Jendela */}
          <polygon points="-20,-10 380,-10 400,55 -40,55" fill="#b91c1c" stroke="#450a0a" strokeWidth="4" />
          {Array.from({ length: 6 }).map((_, s) => (
            <rect key={`st-${s}`} x={-5 + s * 64} y="-8" width="32" height="60" fill="#fef3c7" />
          ))}
          {/* Plang "BUKA — SELAMAT PAGI" */}
          <rect x="85" y="120" width="190" height="58" rx="8" fill="#fef3c7" stroke="#78350f" strokeWidth="3" />
          <text x="180" y="146" fill="#15803d" fontSize="16" fontWeight="900" textAnchor="middle">
            ☀️ BUKA 06:00 PAGI
          </text>
          <text x="180" y="166" fill="#451a03" fontSize="12" fontWeight="800" textAnchor="middle">
            Senyum &amp; Sapa Pelanggan
          </text>
        </g>

        {/* Rak Dinding Belakang Kasir & Papan Menu Kedai */}
        <g transform="translate(475, 200)">
          <rect x="0" y="0" width="545" height="175" rx="12" fill="#1e293b" stroke="#92400e" strokeWidth="8" />
          <text x="272" y="48" fill="#fde047" fontSize="22" fontWeight="900" textAnchor="middle">
            ☕ KEDAI ROTI &amp; KOPI PAGI
          </text>
          <text x="145" y="95" fill="#f8fafc" fontSize="16" fontWeight="700" textAnchor="middle">
            • Kopi Susu Hangat .... 12k
          </text>
          <text x="145" y="130" fill="#f8fafc" fontSize="16" fontWeight="700" textAnchor="middle">
            • Roti Bakar Coklat ... 15k
          </text>
          <text x="410" y="95" fill="#f8fafc" fontSize="16" fontWeight="700" textAnchor="middle">
            • Teh Melati Pagi ..... 8k
          </text>
          <text x="410" y="130" fill="#34d399" fontSize="15" fontWeight="900" textAnchor="middle">
            &quot;Melayani dengan Senyum!&quot;
          </text>

          {/* Rak Toples Kopi & Bahan Kue */}
          <rect x="0" y="220" width="545" height="18" rx="4" fill="#451a03" />
          {[45, 135, 225, 315, 405, 480].map((jx, idx) => (
            <rect
              key={`jar-${idx}`}
              x={jx}
              y="165"
              width="42"
              height="55"
              rx="6"
              fill={idx % 2 === 0 ? "#fde047" : "#fb923c"}
              stroke="#451a03"
              strokeWidth="2.5"
            />
          ))}
        </g>

        {/* ============================================================== */}
        {/* INDIKATOR BATIN YANG TERSEMBUNYI DI BALIK SENYUM RAMAH         */}
        {/* ============================================================== */}
        <g transform="translate(555, 485)">
          <rect x="0" y="0" width="445" height="130" rx="16" fill="rgba(15, 23, 42, 0.92)" stroke="#f87171" strokeWidth="3" />
          <text x="222" y="38" fill="#fca5a5" fontSize="17" fontWeight="900" textAnchor="middle">
            💭 YANG TAK TERLIHAT DI BALIK SENYUMNYA:
          </text>
          {/* Ikon Baterai Emosi Kritis (15%) */}
          <rect x="40" y="56" width="90" height="36" rx="6" fill="none" stroke="#f87171" strokeWidth="3" />
          <rect x="130" y="66" width="7" height="16" rx="2" fill="#f87171" />
          <rect x="46" y="62" width="22" height="24" rx="3" fill="#ef4444" opacity={batteryBlink} />
          <text x="150" y="76" fill="#fef2f2" fontSize="15" fontWeight="800">
            Energi Batin: 15% (Kurang Tidur)
          </text>
          <text x="150" y="98" fill="#cbd5e1" fontSize="13" fontWeight="700">
            Menahan Cemas Tagihan &amp; Lelah Sendirian
          </text>
        </g>
      </svg>

      {/* ================================================================ */}
      {/* KARAKTER PEKERJA DI BALIK MEJA KASIR & ANTREAN PELANGGAN         */}
      {/* ================================================================ */}
      {/* Pekerja Kedai Tersenyum Ramah di Balik Meja Kasir (Scale 0.68) */}
      <div style={{ position: "absolute", top: 755, left: 685, zIndex: 20 }}>
        <DedaunCharacter role="ibu_warung" scale={0.68} facing="left" action="laugh" />
      </div>

      {/* Meja Etalase Kasir & Mesin Kopi di Depan Pekerja (Foreground Layer) */}
      <div
        style={{
          position: "absolute",
          top: 935,
          left: 520,
          width: 510,
          height: 290,
          zIndex: 24,
          pointerEvents: "none",
        }}
      >
        <svg viewBox="0 0 510 290" width="100%" height="100%">
          {/* Mesin Kopi Espresso & Uap Panas */}
          <rect x="360" y="10" width="95" height="90" rx="8" fill="#334155" stroke="#cbd5e1" strokeWidth="3" />
          <path
            d={`M 390 0 Q ${380 + steamOffset} -25 395 -45`}
            fill="none"
            stroke="#f8fafc"
            strokeWidth="3"
            opacity="0.6"
          />
          {/* Etalase Kaca Roti */}
          <rect x="25" y="18" width="210" height="82" rx="8" fill="rgba(186, 230, 253, 0.35)" stroke="#fde047" strokeWidth="3" />
          <ellipse cx="75" cy="72" rx="26" ry="14" fill="#d97706" />
          <ellipse cx="135" cy="72" rx="26" ry="14" fill="#b45309" />
          <ellipse cx="190" cy="72" rx="24" ry="14" fill="#f59e0b" />
          {/* Meja Kayu Kasir */}
          <rect x="0" y="100" width="510" height="175" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="5" />
          <rect x="15" y="118" width="480" height="140" rx="6" fill="#92400e" />
        </svg>
      </div>

      {/* Antrean 3 Pelanggan Pagi di Depan Kasir (Scale 0.60 - 0.66) */}
      <div style={{ position: "absolute", top: 765, left: 325, zIndex: 26 }}>
        <DedaunCharacter role="guru_pns" scale={0.66} facing="right" action="idle" />
      </div>
      <div style={{ position: "absolute", top: 775, left: 165, zIndex: 25 }}>
        <DedaunCharacter role="dokter" scale={0.63} facing="right" action="idle" />
      </div>
      <div style={{ position: "absolute", top: 790, left: 25, zIndex: 24 }}>
        <DedaunCharacter role="murid" scale={0.58} facing="right" action="idle" />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. SCENE 2: TETAP PROFESIONAL DI RUANG KERJA KANTOR (340 - 760f)
// ============================================================================
const Scene2ProfesionalDiKantor: React.FC = () => {
  const frame = useCurrentFrame();
  const heartWave = Math.sin(frame * 0.4) * 14;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0f172a" }}>
      <DedaunAtmosphere mood="office_day" leafCount={5} />

      {/* ================================================================ */}
      {/* FULL-CANVAS LIVING SCENE: INTERIOR RUANG KERJA KANTOR MODERN     */}
      {/* ================================================================ */}
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="officeWall" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="62%" stopColor="#334155" />
            <stop offset="62.1%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill="url(#officeWall)" />
        <rect x="0" y="1180" width="1080" height="18" fill="#475569" />

        {/* Jendela Kaca Besar Ruang Kantor Menghadap Gedung Pencakar Langit */}
        <g transform="translate(55, 195)">
          <rect x="0" y="0" width="520" height="460" rx="10" fill="#0284c7" stroke="#475569" strokeWidth="12" opacity="0.85" />
          {/* Siluet Gedung Kota di Luar Jendela */}
          <rect x="40" y="140" width="95" height="320" fill="#1e293b" opacity="0.65" />
          <rect x="160" y="90" width="115" height="370" fill="#0f172a" opacity="0.65" />
          <rect x="305" y="165" width="90" height="295" fill="#1e293b" opacity="0.65" />
          <rect x="415" y="115" width="85" height="345" fill="#0f172a" opacity="0.65" />
          <line x1="260" y1="0" x2="260" y2="460" stroke="#475569" strokeWidth="10" />
          <line x1="0" y1="230" x2="520" y2="230" stroke="#475569" strokeWidth="10" />
        </g>

        {/* Papan Tulis Target Kerja & Deadline Kantor di Kanan Atas */}
        <g transform="translate(615, 205)">
          <rect x="0" y="0" width="410" height="260" rx="12" fill="#f8fafc" stroke="#475569" strokeWidth="10" />
          <text x="205" y="42" fill="#0f172a" fontSize="20" fontWeight="900" textAnchor="middle">
            📊 TARGET &amp; DEADLINE HARI INI
          </text>
          <line x1="25" y1="58" x2="385" y2="58" stroke="#cbd5e1" strokeWidth="3" />
          <rect x="35" y="80" width="340" height="36" rx="6" fill="#fee2e2" />
          <text x="205" y="104" fill="#991b1b" fontSize="15" fontWeight="900" textAnchor="middle">
            • REVISI LAPORAN (HARUS SELESAI SORE INI!)
          </text>
          <rect x="35" y="130" width="340" height="36" rx="6" fill="#fef3c7" />
          <text x="205" y="154" fill="#92400e" fontSize="15" fontWeight="900" textAnchor="middle">
            • Target Kuartal: Wajib 100% Tanpa Salah
          </text>
          <text x="205" y="210" fill="#334155" fontSize="15" fontWeight="800" textAnchor="middle">
            &quot;Tetap Terlihat Tenang &amp; Profesional&quot;
          </text>
        </g>

        {/* ============================================================== */}
        {/* VISUALISASI GEMURUH DI DALAM DADA (EKG CEMAS & TAKUT GAGAL)    */}
        {/* ============================================================== */}
        <g transform="translate(590, 505)">
          <rect x="0" y="0" width="445" height="145" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3" />
          <text x="222" y="36" fill="#7dd3fc" fontSize="16" fontWeight="900" textAnchor="middle">
            ⚡ DI LUAR TAMPAK TENANG, DI DALAM DADA GEMURUH:
          </text>
          {/* Gelombang Detak Jantung Cemas */}
          <path
            d={`M 35 82 L 110 82 L 130 ${48 - heartWave} L 152 ${115 + heartWave} L 175 55 L 195 105 L 215 82 L 410 82`}
            fill="none"
            stroke="#ef4444"
            strokeWidth="4"
          />
          <text x="222" y="125" fill="#fca5a5" fontSize="14" fontWeight="800" textAnchor="middle">
            Menahan Kecewa, Tekanan &amp; Rasa Takut Gagal Sendirian
          </text>
        </g>

        {/* Deretan Meja Kerja Kantor, Monitor Komputer & Tumpukan Dokumen */}
        {[80, 440, 780].map((dx, idx) => (
          <g key={`desk-${idx}`} transform={`translate(${dx}, 965)`}>
            {/* Tumpukan Map Berkas Tinggi */}
            <rect x="15" y="-48" width="75" height="16" rx="3" fill="#facc15" stroke="#713f12" strokeWidth="1.5" />
            <rect x="20" y="-32" width="75" height="16" rx="3" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="1.5" />
            <rect x="12" y="-16" width="80" height="16" rx="3" fill="#f87171" stroke="#7f1d1d" strokeWidth="1.5" />
            {/* Monitor Komputer */}
            <rect x="115" y="-75" width="95" height="62" rx="6" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
            <rect x="152" y="-13" width="20" height="13" fill="#94a3b8" />
            {/* Meja Kerja */}
            <rect x="0" y="0" width="235" height="22" rx="4" fill="#cbd5e1" stroke="#475569" strokeWidth="2.5" />
            <rect x="15" y="22" width="18" height="205" fill="#475569" />
            <rect x="202" y="22" width="18" height="205" fill="#475569" />
          </g>
        ))}
      </svg>

      {/* ================================================================ */}
      {/* KARAKTER PEKERJA PROFESIONAL, ATASAN & REKAN KERJA (0.60 - 0.68) */}
      {/* ================================================================ */}
      {/* Tokoh Utama Tetap Tegar & Tersenyum Profesional di Tengah (Scale 0.68) */}
      <div style={{ position: "absolute", top: 755, left: 455, zIndex: 25 }}>
        <DedaunCharacter role="guru_honorer" scale={0.68} facing="left" action="proud" />
      </div>

      {/* Atasan / Klien Memberikan Tumpukan Tugas (Scale 0.66) */}
      <div style={{ position: "absolute", top: 760, left: 265, zIndex: 25 }}>
        <DedaunCharacter role="pejabat" scale={0.66} facing="right" action="idle" />
      </div>

      {/* Rekan Kerja di Meja Kiri & Kanan (Scale 0.60) */}
      <div style={{ position: "absolute", top: 775, left: 75, zIndex: 22 }}>
        <DedaunCharacter role="sarjana" scale={0.60} facing="right" action="idle" />
      </div>
      <div style={{ position: "absolute", top: 775, left: 790, zIndex: 22 }}>
        <DedaunCharacter role="dokter" scale={0.60} facing="left" action="idle" />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 3. SCENE 3: TAMPAK KUAT DI DEPAN KELUARGA SAAT SORE HARI (760 - 1150f)
// ============================================================================
const Scene3TampakKuatDiKeluarga: React.FC = () => {
  const frame = useCurrentFrame();
  const warmLamp = 0.75 + Math.sin(frame * 0.15) * 0.2;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#271409" }}>
      <DedaunAtmosphere mood="warm_home" leafCount={6} />

      {/* ================================================================ */}
      {/* FULL-CANVAS LIVING SCENE: RUANG KELUARGA & MEJA MAKAN SORE HARI  */}
      {/* ================================================================ */}
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="familyRoomWall" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="62%" stopColor="#78350f" />
            <stop offset="62.1%" stopColor="#3e2723" />
            <stop offset="100%" stopColor="#1c0f0a" />
          </linearGradient>
          <radialGradient id="homeLampAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill="url(#familyRoomWall)" />
        <rect x="0" y="1175" width="1080" height="22" fill="#271409" stroke="#92400e" strokeWidth="2" />

        {/* Lampu Gantung Ruang Keluarga */}
        <line x1="540" y1="0" x2="540" y2="210" stroke="#271409" strokeWidth="6" />
        <polygon points="480,245 600,245 570,195 510,195" fill="#f59e0b" stroke="#78350f" strokeWidth="4" />
        <circle cx="540" cy="340" r="320" fill="url(#homeLampAura)" opacity={warmLamp} />

        {/* Pintu Kayu Rumah di Sisi Kiri (Baru Dibuka Saat Pulang Sore) */}
        <g transform="translate(55, 430)">
          <rect x="0" y="0" width="235" height="745" rx="8" fill="#451a03" stroke="#271409" strokeWidth="10" />
          <rect x="22" y="28" width="191" height="310" rx="6" fill="#78350f" stroke="#271409" strokeWidth="4" />
          <rect x="22" y="375" width="191" height="330" rx="6" fill="#78350f" stroke="#271409" strokeWidth="4" />
          <circle cx="192" cy="365" r="10" fill="#facc15" />
        </g>

        {/* Bingkai Foto Keluarga & Jam Dinding di Tengah */}
        <g transform="translate(365, 290)">
          <rect x="0" y="0" width="175" height="130" rx="8" fill="#fef3c7" stroke="#451a03" strokeWidth="8" />
          <circle cx="58" cy="55" r="18" fill="#d97706" />
          <circle cx="115" cy="55" r="18" fill="#b45309" />
          <path d="M 30 110 Q 87 75 145 110" fill="#15803d" />
          <text x="87" y="158" fill="#fde68a" fontSize="14" fontWeight="800" textAnchor="middle">
            KELUARGA HARAPAN
          </text>
        </g>

        {/* Balon Dialog "Semuanya Baik-Baik Saja, Bu..." vs Isi Hati */}
        <g transform="translate(330, 495)">
          <rect x="0" y="0" width="665" height="150" rx="18" fill="rgba(254, 243, 199, 0.96)" stroke="#d97706" strokeWidth="4" />
          <text x="332" y="42" fill="#15803d" fontSize="20" fontWeight="900" textAnchor="middle">
            😊 LISAN BERKATA: &quot;Kerjaan lancar kok Bu, aku sehat dan baik-baik saja!&quot;
          </text>
          <line x1="35" y1="64" x2="630" y2="64" stroke="#d97706" strokeWidth="2" strokeDasharray="8 6" />
          <text x="332" y="102" fill="#991b1b" fontSize="17" fontWeight="900" textAnchor="middle">
            💔 ISI HATI: &quot;Jangan sampai Ibu &amp; Bapak tahu betapa beratnya hariku...&quot;
          </text>
          <text x="332" y="128" fill="#78350f" fontSize="14" fontWeight="700" textAnchor="middle">
            Memakai Topeng Ketegaran Demi Menjaga Ketenangan Orang Tua
          </text>
        </g>

        {/* Meja Ruang Tamu / Ruang Makan Keluarga di Kanan */}
        <g transform="translate(520, 1020)">
          <rect x="0" y="0" width="460" height="24" rx="8" fill="#92400e" stroke="#451a03" strokeWidth="4" />
          <rect x="35" y="24" width="24" height="165" fill="#78350f" />
          <rect x="400" y="24" width="24" height="165" fill="#78350f" />
          {/* Hidangan Teh Hangat & Kue Buah Tangan */}
          <ellipse cx="185" cy="-10" rx="52" ry="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="285" y="-26" width="24" height="24" rx="4" fill="#fef08a" />
          <rect x="325" y="-26" width="24" height="24" rx="4" fill="#fef08a" />
        </g>
      </svg>

      {/* ================================================================ */}
      {/* KARAKTER ANAK PULANG & KELUARGA MENYAMBUT HANGAT (0.60 - 0.68)   */}
      {/* ================================================================ */}
      {/* Tokoh Utama Baru Masuk Pintu Sambil Tersenyum Tegar (Scale 0.68) */}
      <div style={{ position: "absolute", top: 755, left: 265, zIndex: 26 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="right" action="laugh" />
      </div>

      {/* Ibu (Nenek) Menyambut dengan Senyum Hangat (Scale 0.65) */}
      <div style={{ position: "absolute", top: 765, left: 545, zIndex: 25 }}>
        <DedaunCharacter role="nenek" scale={0.65} facing="left" action="laugh" />
      </div>

      {/* Bapak (Tuan Rumah) & Adik di Sisi Kanan (Scale 0.60 - 0.66) */}
      <div style={{ position: "absolute", top: 760, left: 720, zIndex: 25 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.66} facing="left" action="proud" />
      </div>
      <div style={{ position: "absolute", top: 785, left: 880, zIndex: 24 }}>
        <DedaunCharacter role="murid" scale={0.58} facing="left" action="idle" />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 4. SCENE 4: MALAM TURUN — PERJALANAN PULang & KAMAR SUNYI (1150 - 1540f)
// ============================================================================
const Scene4PerjalananPulangMalam: React.FC = () => {
  const frame = useCurrentFrame();

  // Motor Pekerja Melaju MAJU dari Kanan ke Kiri di Jalan Malam yang Dingin
  const bikeX = interpolate(frame, [0, 390], [1120, -260], { extrapolateRight: "clamp" });
  const wheelRot = -((frame * 12) % 360);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#050811" }}>
      <DedaunAtmosphere mood="cold_night" leafCount={6} />

      {/* ================================================================ */}
      {/* FULL-CANVAS LIVING SCENE: JALAN MALAM DINGIN & SUDUT SUNYI       */}
      {/* ================================================================ */}
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="coldNightSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#020617" />
            <stop offset="55%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <radialGradient id="lonelyStreetLamp" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill="url(#coldNightSky)" />

        {/* Bulan & Bintang Malam */}
        <circle cx="860" cy="210" r="48" fill="#e2e8f0" opacity="0.85" />
        {Array.from({ length: 24 }).map((_, s) => (
          <circle
            key={`ns-${s}`}
            cx={(s * 97) % 1040}
            cy={70 + ((s * 59) % 380)}
            r="2"
            fill="#cbd5e1"
            opacity="0.55"
          />
        ))}

        {/* Deretan Ruko yang Sudah Tutup & Jendela Kamar Kos yang Menyala Sendiri */}
        <g transform="translate(55, 420)">
          {/* Bangunan Kos / Apartemen Sederhana */}
          <rect x="0" y="0" width="460" height="710" fill="#0f172a" stroke="#334155" strokeWidth="4" />
          {/* Hanya 1 Jendela Kamar di Sudut Atas yang Masih Menyala (Tempat Menumpahkan Lelah) */}
          <rect x="55" y="65" width="145" height="125" rx="6" fill="#fef08a" stroke="#ca8a04" strokeWidth="4" />
          {/* Siluet Seseorang Menunduk di Balik Jendela Kamar yang Sunyi */}
          <circle cx="128" cy="125" r="22" fill="#451a03" opacity="0.75" />
          <path d="M 95 185 Q 128 145 160 185 Z" fill="#451a03" opacity="0.75" />

          {/* Jendela-jendela Lain Sudah Gelap (Tidur) */}
          <rect x="255" y="65" width="145" height="125" rx="6" fill="#1e293b" stroke="#334155" strokeWidth="3" />
          <rect x="55" y="245" width="145" height="125" rx="6" fill="#1e293b" stroke="#334155" strokeWidth="3" />
          <rect x="255" y="245" width="145" height="125" rx="6" fill="#1e293b" stroke="#334155" strokeWidth="3" />

          {/* Ruko Sebelah Kanan yang Sudah Tutup Rolling Door */}
          <rect x="500" y="240" width="465" height="470" fill="#111827" stroke="#374151" strokeWidth="4" />
          {Array.from({ length: 12 }).map((_, r) => (
            <line key={`rd-${r}`} x1="535" y1={340 + r * 28} x2="930" y2={340 + r * 28} stroke="#1f2937" strokeWidth="4" />
          ))}
        </g>

        {/* Lampu Jalan Malam yang Berpendar Sendu */}
        <g transform="translate(740, 560)">
          <circle cx="-45" cy="15" r="190" fill="url(#lonelyStreetLamp)" />
          <line x1="0" y1="0" x2="0" y2="570" stroke="#475569" strokeWidth="10" />
          <path d="M 0 0 Q -40 -25 -65 5" fill="none" stroke="#475569" strokeWidth="8" />
          <ellipse cx="-65" cy="10" rx="16" ry="8" fill="#fef08a" />
        </g>

        {/* Trotoar & Jalan Raya Malam yang Dingin (y: 1130..1920) */}
        <rect x="0" y="1130" width="1080" height="110" fill="#334155" stroke="#475569" strokeWidth="3" />
        <rect x="0" y="1240" width="1080" height="680" fill="#090d16" />
        <line x1="0" y1="1400" x2="1080" y2="1400" stroke="#cbd5e1" strokeWidth="4" strokeDasharray="32 24" opacity="0.45" />

        {/* ============================================================== */}
        {/* MOTOR PEKERJA PULANG MALAM MELAJU MAJU KE KIRI                 */}
        {/* ============================================================== */}
        <g transform={`translate(${bikeX}, 1210)`}>
          {/* Sorot Lampu Depan Motor Menghadap Kiri */}
          <polygon points="10,105 -190,55 -190,155" fill="#fef08a" opacity="0.38" />
          {/* Roda Depan (Kiri) & Belakang (Kanan) Berputar Maju (Counter-Clockwise) */}
          <g transform={`translate(45, 158) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="32" fill="#0f172a" stroke="#94a3b8" strokeWidth="6" />
            <line x1="-24" y1="0" x2="24" y2="0" stroke="#cbd5e1" strokeWidth="3" />
            <line x1="0" y1="-24" x2="0" y2="24" stroke="#cbd5e1" strokeWidth="3" />
          </g>
          <g transform={`translate(195, 158) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="32" fill="#0f172a" stroke="#94a3b8" strokeWidth="6" />
            <line x1="-24" y1="0" x2="24" y2="0" stroke="#cbd5e1" strokeWidth="3" />
            <line x1="0" y1="-24" x2="0" y2="24" stroke="#cbd5e1" strokeWidth="3" />
          </g>
          {/* Bodi Motor Menghadap Kiri */}
          <path d="M 35 150 L 65 82 L 105 82 L 125 130 L 210 130 L 220 152 Z" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3" />
          <rect x="105" y="102" width="95" height="24" rx="8" fill="#1e293b" />
          <circle cx="52" cy="95" r="12" fill="#fef08a" stroke="#ca8a04" strokeWidth="3" />
          {/* Pengendara Motor Berhelm Menembus Dingin Malam */}
          <rect x="115" y="38" width="52" height="68" rx="12" fill="#334155" stroke="#1e293b" strokeWidth="2.5" />
          <circle cx="138" cy="14" r="24" fill="#facc15" stroke="#713f12" strokeWidth="3" />
          <rect x="114" y="8" width="22" height="14" rx="3" fill="#0f172a" />
          <line x1="122" y1="55" x2="78" y2="78" stroke="#334155" strokeWidth="12" strokeLinecap="round" />
        </g>
      </svg>

      {/* Karakter Duduk/Berdiri Sendirian di Bawah Lampu Jalan Malam (Scale 0.64) */}
      <div style={{ position: "absolute", top: 720, left: 625, zIndex: 24 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.64} facing="left" action="shocked" />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 5. SCENE 5: DI DALAM KAMAR HENING — BAHU KITA BUTUH ISTIRAHAT (1540 - 1840f)
// ============================================================================
const Scene5SudutKamarIstirahat: React.FC = () => {
  const frame = useCurrentFrame();
  const moonGlow = 0.6 + Math.sin(frame * 0.1) * 0.2;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0c1322" }}>
      <DedaunAtmosphere mood="cold_night" leafCount={5} />

      {/* ================================================================ */}
      {/* FULL-CANVAS LIVING SCENE: KAMAR TIDUR MALAM YANG TENANG & HENING */}
      {/* ================================================================ */}
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="quietBedroomWall" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="62%" stopColor="#1e293b" />
            <stop offset="62.1%" stopColor="#1c1917" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>
          <radialGradient id="bedsideLampGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill="url(#quietBedroomWall)" />
        <rect x="0" y="1175" width="1080" height="22" fill="#0f172a" stroke="#334155" strokeWidth="2" />

        {/* Jendela Kamar Malam dengan Sinar Bulan Lembut */}
        <g transform="translate(80, 220)">
          <rect x="0" y="0" width="340" height="450" rx="12" fill="#020617" stroke="#334155" strokeWidth="14" />
          <circle cx="235" cy="110" r="42" fill="#fef08a" opacity="0.88" />
          <circle cx="220" cy="98" r="38" fill="#020617" />
          {Array.from({ length: 12 }).map((_, s) => (
            <circle key={`ws-${s}`} cx={35 + ((s * 67) % 270)} cy={45 + ((s * 43) % 240)} r="2" fill="#f8fafc" opacity="0.7" />
          ))}
          <line x1="170" y1="0" x2="170" y2="450" stroke="#334155" strokeWidth="10" />
          <line x1="0" y1="225" x2="340" y2="225" stroke="#334155" strokeWidth="10" />
          {/* Sinar Bulan Masuk ke Lantai Kamar */}
          <polygon points="10,450 340,450 560,1180 120,1180" fill="#bae6fd" opacity={moonGlow * 0.12} />
        </g>

        {/* Kartu Pesan Penguatan Diri */}
        <g transform="translate(470, 235)">
          <rect x="0" y="0" width="540" height="240" rx="18" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="3.5" />
          <text x="270" y="52" fill="#fde047" fontSize="22" fontWeight="900" textAnchor="middle">
            🌙 TIDAK APA-APA JIKA HARI INI LELAH
          </text>
          <text x="270" y="102" fill="#f8fafc" fontSize="18" fontWeight="700" textAnchor="middle">
            &quot;Menjadi sosok yang kuat bagi semua orang
          </text>
          <text x="270" y="134" fill="#f8fafc" fontSize="18" fontWeight="700" textAnchor="middle">
            sering membuat kita lupa bahwa bahu kita
          </text>
          <text x="270" y="166" fill="#7dd3fc" fontSize="19" fontWeight="900" textAnchor="middle">
            sendiri juga butuh istirahat.&quot;
          </text>
        </g>

        {/* Meja Nakas, Lampu Tidur Hangat & Segelas Air Putih */}
        <g transform="translate(520, 960)">
          <circle cx="70" cy="-40" r="145" fill="url(#bedsideLampGlow)" />
          <polygon points="40,-35 100,-35 85,-80 55,-80" fill="#fde047" stroke="#ca8a04" strokeWidth="3" />
          <rect x="64" y="-35" width="12" height="35" fill="#78350f" />
          {/* Segelas Air Putih */}
          <rect x="125" y="-32" width="24" height="32" rx="3" fill="#bae6fd" stroke="#f8fafc" strokeWidth="2" opacity="0.8" />
          <rect x="15" y="0" width="165" height="215" rx="8" fill="#451a03" stroke="#271409" strokeWidth="4" />
        </g>

        {/* Tempat Tidur Nyaman di Sisi Kanan */}
        <g transform="translate(715, 930)">
          <rect x="275" y="-75" width="36" height="320" rx="8" fill="#451a03" />
          <rect x="0" y="55" width="285" height="90" rx="14" fill="#f8fafc" />
          <rect x="195" y="28" width="75" height="36" rx="12" fill="#fde047" />
          <rect x="0" y="55" width="185" height="90" rx="12" fill="#0284c7" />
          <rect x="-10" y="130" width="310" height="45" rx="6" fill="#78350f" />
        </g>
      </svg>

      {/* Tokoh Utama Melepas Lelah dengan Tenang di Dekat Jendela Kamar (Scale 0.68) */}
      <div style={{ position: "absolute", top: 755, left: 295, zIndex: 26 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="left" action="idle" />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 6. SCENE 6: PENUTUP — TERIMA KASIH SUDAH BERTAHAN (1840 - 2207f)
// ============================================================================
const Scene6PesanPejuangDalamDiam: React.FC = () => {
  const frame = useCurrentFrame();
  const cardOpacity = interpolate(frame, [15, 70], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#1a0d08" }}>
      <DedaunAtmosphere mood="dawn_peace" leafCount={12} />

      {/* ================================================================ */}
      {/* FULL-CANVAS LIVING SCENE: FAJAR TENANG DI BALKON RUMAH           */}
      {/* ================================================================ */}
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="dawnPeaceSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="35%" stopColor="#312e81" />
            <stop offset="65%" stopColor="#d97706" />
            <stop offset="85%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#271409" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill="url(#dawnPeaceSky)" />

        {/* Cahaya Hangat Ketenteraman Hati */}
        <circle cx="540" cy="810" r="230" fill="#fef08a" opacity="0.35" />
        <circle cx="540" cy="810" r="140" fill="#fde047" opacity="0.78" />

        {/* Siluet Bukit & Kota yang Tenang */}
        <path d="M 0 980 Q 280 870 540 915 T 1080 860 L 1080 1220 L 0 1220 Z" fill="#1e1b4b" />
        {Array.from({ length: 30 }).map((_, l) => (
          <circle
            key={`dl-${l}`}
            cx={50 + ((l * 93) % 980)}
            cy={940 + ((l * 43) % 160)}
            r="3"
            fill="#fef08a"
            opacity="0.7"
          />
        ))}

        {/* Balkon Teras Kayu */}
        <rect x="0" y="1140" width="1080" height="780" fill="#271409" />
        <line x1="0" y1="1030" x2="1080" y2="1030" stroke="#78350f" strokeWidth="12" />
        {Array.from({ length: 18 }).map((_, r) => (
          <rect key={`r-${r}`} x={25 + r * 60} y="1030" width="12" height="110" fill="#5c2d0c" />
        ))}
      </svg>

      {/* Kartu Apresiasi untuk Pejuang dalam Diam */}
      <div
        style={{
          position: "absolute",
          top: 180,
          left: "50%",
          transform: "translateX(-50%)",
          width: 900,
          opacity: cardOpacity,
          zIndex: 35,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(28, 15, 10, 0.92)",
            border: "3px solid #f59e0b",
            borderRadius: 22,
            padding: "28px 38px",
            textAlign: "center",
            boxShadow: "0 16px 40px rgba(0,0,0,0.75)",
          }}
        >
          <div style={{ fontSize: "24px", fontWeight: 900, color: "#fde047", marginBottom: 12 }}>
            🤍 UNTUKMU YANG BERJUANG DALAM DIAM
          </div>
          <div style={{ fontSize: "19px", fontWeight: 700, color: "#fef3c7", lineHeight: 1.55 }}>
            &ldquo;Terima kasih sudah bertahan sejauh ini meski tak ada yang tahu betapa beratnya langkahmu. Semoga malam ini, hatimu menemukan tenang yang sesungguhnya.&rdquo;
          </div>
        </div>
      </div>

      {/* Para Pejuang Harian Menatap Langit dengan Hati Lebih Tenang (Scale 0.62 - 0.68) */}
      <div style={{ position: "absolute", top: 735, left: 380, zIndex: 28 }}>
        <DedaunCharacter role="perantau" scale={0.68} facing="right" action="proud" />
      </div>
      <div style={{ position: "absolute", top: 745, left: 540, zIndex: 28 }}>
        <DedaunCharacter role="ibu_warung" scale={0.66} facing="left" action="laugh" />
      </div>
      <div style={{ position: "absolute", top: 755, left: 175, zIndex: 26 }}>
        <DedaunCharacter role="guru_honorer" scale={0.63} facing="right" action="idle" />
      </div>
      <div style={{ position: "absolute", top: 755, left: 745, zIndex: 26 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.63} facing="left" action="idle" />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ROOT COMPOSITION: KELELAHAN TAK TERLIHAT EXPLAINER (GAYA DEDAUN)
// ============================================================================
export const KelelahanTakTerlihatExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#1c0f0a" }}>
      {/* Audio Narasi Utama */}
      <Audio src={staticFile("audio/kelelahan_tak_terlihat_narasi.mp3")} volume={1} />

      {/* CoverBadge Detik 0 untuk IG Grid Safe Zone */}
      <CoverBadge
        label="PEJUANG SUNYI"
        title="LELAH YANG TAK TERLIHAT"
        titleUntil={45}
        dockAt={60}
      />

      {/* Watermark Negeri Dongeng */}
      <Watermark preset="negeri_dongeng" />

      {/* 6 Adegan Full-Canvas Living World (Gaya Dedaun) */}
      <Series>
        <Series.Sequence durationInFrames={340}>
          <Scene1SenyumMelayaniPelanggan />
        </Series.Sequence>
        <Series.Sequence durationInFrames={420}>
          <Scene2ProfesionalDiKantor />
        </Series.Sequence>
        <Series.Sequence durationInFrames={390}>
          <Scene3TampakKuatDiKeluarga />
        </Series.Sequence>
        <Series.Sequence durationInFrames={390}>
          <Scene4PerjalananPulangMalam />
        </Series.Sequence>
        <Series.Sequence durationInFrames={300}>
          <Scene5SudutKamarIstirahat />
        </Series.Sequence>
        <Series.Sequence durationInFrames={367}>
          <Scene6PesanPejuangDalamDiam />
        </Series.Sequence>
      </Series>

      {/* Subtitle Dedaun Word-by-Word Highlight */}
      <DedaunSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
