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
import subtitlesData from "../content/pos-ronda/subtitles.json";

export const DURATION_IN_FRAMES = 2880; // 96.0s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// 1. KOMPONEN EFEK: PARTIKEL DAUN & KELAP-KELIP MALAM KAMPUNG
// ============================================================================
const DedaunNightAtmosphere: React.FC<{ leafCount?: number }> = ({ leafCount = 8 }) => {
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
      {/* Kelap-kelip Kunang-Kunang Malam Hari */}
      {Array.from({ length: 12 }).map((_, i) => {
        const fireflyX = (i * 90 + Math.sin(frame * 0.03 + i) * 60) % 1080;
        const fireflyY = (300 + i * 110 + Math.cos(frame * 0.04 + i) * 50) % 1500;
        const pulse = (Math.sin(frame * 0.15 + i * 2) + 1) * 0.4 + 0.1;

        return (
          <div
            key={`firefly-${i}`}
            style={{
              position: "absolute",
              top: fireflyY,
              left: fireflyX,
              width: 6,
              height: 6,
              borderRadius: "50%",
              backgroundColor: "#fef08a",
              boxShadow: "0 0 12px #facc15",
              opacity: pulse,
            }}
          />
        );
      })}

      {/* Partikel Daun Malam Melayang Halus */}
      {Array.from({ length: leafCount }).map((_, i) => {
        const speed = 0.5 + (i % 3) * 0.2;
        const startX = 50 + i * 130;
        const y = (frame * speed * 2 + i * 190) % 1920;
        const drift = Math.sin((frame + i * 40) * 0.03) * 40;
        const rot = (frame * 1.0 + i * 60) % 360;
        const opacity = 0.2 + (Math.sin(frame * 0.04 + i) + 1) * 0.15;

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
            <svg width="22" height="22" viewBox="0 0 24 24">
              <path
                d="M 4 20 C 4 10 14 4 20 4 C 20 14 14 20 4 20 Z"
                fill="#d97706"
                opacity="0.75"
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
// 2. VEKTOR 1: GARDU POS RONDA BAMBU & KENTONGAN (SCENE 1: 0 - 400f)
// ============================================================================
const PosRondaGardu2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const bulbSwing = Math.sin(frame * 0.08) * 6;
  const kentonganSwing = Math.sin(frame * 0.25) * 4;
  const glowPulse = 1 + Math.sin(frame * 0.12) * 0.08;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 600 * scale,
        filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.4))",
      }}
    >
      <svg viewBox="0 0 860 600" width="100%" height="100%">
        <defs>
          <radialGradient id="nightBulbGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
            <stop offset="40%" stopColor="#f59e0b" stopOpacity="0.4" />
            <stop offset="80%" stopColor="#b45309" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#78350f" stopOpacity="0" />
          </radialGradient>

          <pattern id="bambooWall" width="20" height="40" patternUnits="userSpaceOnUse">
            <rect width="18" height="40" fill="#a16207" rx="3" />
            <rect width="2" height="40" x="18" fill="#713f12" />
          </pattern>
        </defs>

        {/* Latar Belakang Malam Kampung Biru Gelap */}
        <rect x="20" y="20" width="820" height="560" rx="20" fill="#0f172a" stroke="#334155" strokeWidth="4" />

        {/* Bulan Sabit Malam Hari & Bintang-Bintang */}
        <path d="M 120 70 A 30 30 0 1 0 145 115 A 25 25 0 1 1 120 70 Z" fill="#fef08a" />
        <circle cx="210" cy="80" r="2.5" fill="#ffffff" opacity="0.8" />
        <circle cx="280" cy="110" r="2" fill="#ffffff" opacity="0.6" />
        <circle cx="680" cy="90" r="3" fill="#ffffff" opacity="0.75" />
        <circle cx="740" cy="130" r="2" fill="#ffffff" opacity="0.6" />

        {/* Siluet Pepohonan Rindang di Belakang Pos */}
        <ellipse cx="200" cy="220" rx="140" ry="90" fill="#1e293b" opacity="0.85" />
        <ellipse cx="660" cy="220" rx="150" ry="95" fill="#1e293b" opacity="0.85" />

        {/* ================================================================ */}
        {/* STRUKTUR GARDU POS RONDA BAMBU                                   */}
        {/* ================================================================ */}
        {/* Atap Genteng / Ijuk Miring */}
        <polygon points="180,180 680,180 740,240 120,240" fill="#78350f" stroke="#451a03" strokeWidth="4" />
        <polygon points="200,165 660,165 680,180 180,180" fill="#92400e" />

        {/* Dinding Anyaman Bambu Pos */}
        <rect x="180" y="240" width="500" height="200" fill="url(#bambooWall)" stroke="#451a03" strokeWidth="4" />

        {/* Tiang Bambu Penyangga Kokoh */}
        <rect x="180" y="240" width="24" height="260" rx="6" fill="#ca8a04" stroke="#713f12" strokeWidth="3" />
        <rect x="656" y="240" width="24" height="260" rx="6" fill="#ca8a04" stroke="#713f12" strokeWidth="3" />

        {/* Jendela Pos Ronda & Papan Jam Malam */}
        <rect x="240" y="270" width="220" height="120" rx="8" fill="#1e293b" stroke="#713f12" strokeWidth="3" />
        <text x="350" y="315" fill="#facc15" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
          JAM RONDA MALAM
        </text>
        <rect x="270" y="335" width="160" height="36" rx="6" fill="#0f172a" stroke="#facc15" strokeWidth="1.5" />
        <text x="350" y="360" fill="#ef4444" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="Impact" letterSpacing="2">
          00:00 WIB
        </text>

        {/* Papan Identitas Pos Kamling */}
        <rect x="280" y="200" width="300" height="34" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
        <text x="430" y="223" fill="#78350f" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
          POS KAMLING RT 04 / RW 07
        </text>

        {/* ================================================================ */}
        {/* LAMPU BOHLAM KUNING TEMARAM BERGOYANG PELAN                     */}
        {/* ================================================================ */}
        <g transform={`translate(430, 240) rotate(${bulbSwing})`}>
          <line x1="0" y1="0" x2="0" y2="45" stroke="#000000" strokeWidth="2.5" />
          <ellipse cx="0" cy="48" rx="10" ry="6" fill="#334155" />
          <circle cx="0" cy="62" r="14" fill="#fef08a" stroke="#facc15" strokeWidth="2" />
          {/* Pendaran Cahaya Bohlam */}
          <circle cx="0" cy="65" r="95" fill="url(#nightBulbGlow)" opacity={0.7 * glowPulse} />
        </g>

        {/* ================================================================ */}
        {/* KENTONGAN KAYU BESAR MENGGANTUNG BERDENTANG                      */}
        {/* ================================================================ */}
        <g transform={`translate(560, 260) rotate(${kentonganSwing})`}>
          {/* Tali Gantung */}
          <line x1="0" y1="0" x2="0" y2="30" stroke="#78350f" strokeWidth="3" />
          {/* Tabung Kayu Kentongan */}
          <rect x="-18" y="30" width="36" height="130" rx="12" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          {/* Celah Suara Kentongan */}
          <rect x="-4" y="45" width="8" height="95" rx="3" fill="#1c1917" />
          {/* Pemukul Kentongan Kayu */}
          <line x1="28" y1="50" x2="28" y2="120" stroke="#ca8a04" strokeWidth="5" strokeLinecap="round" />
          <circle cx="28" cy="50" r="9" fill="#92400e" stroke="#451a03" strokeWidth="2" />

          {/* Gelombang Suara Dentang "Thok... Thok..." */}
          <text x="50" y="80" fill="#facc15" fontSize="16" fontWeight="900" fontFamily="Poppins">
            Thok!
          </text>
          <text x="65" y="115" fill="#fde047" fontSize="14" fontWeight="800" fontFamily="Poppins">
            Thok!
          </text>
        </g>

        {/* Bale Bambu Tempat Duduk di Bawah */}
        <rect x="150" y="440" width="560" height="50" rx="8" fill="#a16207" stroke="#713f12" strokeWidth="4" />
        <line x1="150" y1="465" x2="710" y2="465" stroke="#713f12" strokeWidth="3" strokeDasharray="12 8" />

        {/* Plakat Bawah: Suara Penjaga Malam */}
        <g transform="translate(430, 530)">
          <rect x="-250" y="-20" width="500" height="45" rx="10" fill="#1e293b" stroke="#facc15" strokeWidth="2" />
          <text x="0" y="8" fill="#fef08a" fontSize="14" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
            DENTANG KENTONGAN PENANDA RASA AMAN SEISI KAMPUNG
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. VEKTOR 2: BALE BAMBU & JADWAL RONDA BERKUMPUL TANPA KASTA (SCENE 2: 400 - 940f)
// ============================================================================
const BaleBambuRonda2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 600 * scale,
        filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.35))",
      }}
    >
      <svg viewBox="0 0 860 600" width="100%" height="100%">
        {/* Dinding Anyaman Bambu Pos Ronda Hangat */}
        <rect x="30" y="70" width="800" height="490" rx="20" fill="#292524" stroke="#78350f" strokeWidth="5" />
        <rect x="50" y="90" width="760" height="450" rx="14" fill="#1c1917" />

        {/* Header: Bersatu di Atas Bale yang Sama */}
        <rect x="90" y="115" width="680" height="42" rx="8" fill="#78350f" />
        <text x="430" y="142" fill="#fef08a" fontSize="17" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
          DUDUK BERSILA BERSAMA TANPA SEKAT STATUS SOSIAL
        </text>

        {/* SISI KIRI: Papan Jadwal Ronda Malam Resmi */}
        <g transform="translate(80, 180)">
          <rect x="0" y="0" width="340" height="250" rx="10" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
          <rect x="15" y="12" width="310" height="32" rx="6" fill="#b45309" />
          <text x="170" y="34" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            JADWAL RONDA MALAM INI
          </text>

          {/* Daftar 3 Warga dengan Latar Pekerjaan Berbeda */}
          {[
            { nama: "1. Pak Joko", kerja: "Pensiunan Pegawai", badge: "HADIR ✓", color: "#15803d" },
            { nama: "2. Mas Yanto", kerja: "Buruh Pabrik Harian", badge: "HADIR ✓", color: "#15803d" },
            { nama: "3. Cak Man", kerja: "Penjual Gorengan", badge: "HADIR ✓", color: "#15803d" },
          ].map((w, idx) => (
            <g key={idx} transform={`translate(15, ${60 + idx * 55})`}>
              <rect x="0" y="0" width="310" height="45" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="12" y="24" fill="#0f172a" fontSize="13" fontWeight="800" fontFamily="Poppins">
                {w.nama}
              </text>
              <text x="12" y="39" fill="#64748b" fontSize="10" fontWeight="600" fontFamily="Poppins">
                {w.kerja}
              </text>
              <rect x="220" y="8" width="80" height="28" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" />
              <text x="260" y="26" fill="#15803d" fontSize="10" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
                {w.badge}
              </text>
            </g>
          ))}
        </g>

        {/* SISI KANAN: Simbol Guyub & Sarung Terlilit */}
        <g transform="translate(450, 180)">
          <rect x="0" y="0" width="330" height="250" rx="10" fill="#292524" stroke="#d97706" strokeWidth="3" />

          {/* Sarung Kotak-Kotak Tergantung di Tiang */}
          <g transform="translate(50, 30)">
            <rect x="0" y="0" width="100" height="130" rx="6" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="2" />
            {/* Pola Garis Kotak Sarung */}
            <line x1="25" y1="0" x2="25" y2="130" stroke="#93c5fd" strokeWidth="2" />
            <line x1="50" y1="0" x2="50" y2="130" stroke="#facc15" strokeWidth="2" />
            <line x1="75" y1="0" x2="75" y2="130" stroke="#93c5fd" strokeWidth="2" />
            <line x1="0" y1="35" x2="100" y2="35" stroke="#93c5fd" strokeWidth="2" />
            <line x1="0" y1="70" x2="100" y2="70" stroke="#facc15" strokeWidth="2" />
            <line x1="0" y1="100" x2="100" y2="100" stroke="#93c5fd" strokeWidth="2" />
          </g>

          {/* Senter Besi Jadul */}
          <g transform="translate(180, 50)">
            <rect x="0" y="20" width="90" height="30" rx="4" fill="#475569" stroke="#94a3b8" strokeWidth="2" />
            <polygon points="90,15 125,5 125,65 90,55" fill="#ca8a04" />
            <circle cx="125" cy="35" r="14" fill="#fef08a" />
          </g>

          <rect x="25" y="180" width="280" height="50" rx="8" fill="#78350f" stroke="#facc15" strokeWidth="1.5" />
          <text x="165" y="202" fill="#fef08a" fontSize="12" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            "SIANG BERBEDA DUNIA,
          </text>
          <text x="165" y="220" fill="#ffffff" fontSize="12" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
            MALAM BERSATU MENJAGA WARGA"
          </text>
        </g>

        {/* Papan Keterangan Bawah */}
        <g transform="translate(100, 455)">
          <rect x="0" y="0" width="660" height="65" rx="10" fill="#0f172a" stroke="#ca8a04" strokeWidth="2" />
          <text x="330" y="28" fill="#fef08a" fontSize="14" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
            Di atas bale bambu ini, tak ada pangkat, seragam, atau jabatan...
          </text>
          <text x="330" y="48" fill="#ffffff" fontSize="13" fontWeight="600" textAnchor="middle" fontFamily="Poppins">
            Hanya sesama tetangga yang saling menjaga dengan tulus dan ikhlas.
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 4. VEKTOR 3: TERMOS JADUL, KOPI HITAM & GORENGAN DINGIN (SCENE 3: 940 - 1370f)
// ============================================================================
const KopiGorenganPos2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const steamWave = (frame % 30) * 1.5;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 600 * scale,
        filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.35))",
      }}
    >
      <svg viewBox="0 0 860 600" width="100%" height="100%">
        {/* Permukaan Meja Kayu Panjang Pos Kamling */}
        <rect x="30" y="70" width="800" height="490" rx="20" fill="#1c1917" stroke="#ca8a04" strokeWidth="4" />
        <rect x="50" y="90" width="760" height="450" rx="14" fill="#292524" />

        {/* Header Sajian Sederhana */}
        <rect x="90" y="115" width="680" height="42" rx="8" fill="#92400e" />
        <text x="430" y="142" fill="#fef08a" fontSize="17" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
          RITUAL SEDERHANA: TERMOS JADUL, KOPI HITAM & GORENGAN DINGIN
        </text>

        {/* ================================================================ */}
        {/* 1. TERMOS AIR PANAS SENG JADUL MOTIF BUNGA                       */}
        {/* ================================================================ */}
        <g transform="translate(130, 180)">
          {/* Badan Termos Silinder */}
          <rect x="0" y="60" width="130" height="200" rx="14" fill="#fef08a" stroke="#78350f" strokeWidth="4" />
          {/* Corak Bunga Merah Vintage */}
          <circle cx="65" cy="140" r="18" fill="#dc2626" />
          <circle cx="50" cy="130" r="12" fill="#ef4444" />
          <circle cx="80" cy="130" r="12" fill="#ef4444" />
          <circle cx="65" cy="120" r="12" fill="#f87171" />
          <circle cx="65" cy="140" r="7" fill="#facc15" />
          {/* Daun Hijau di Termos */}
          <path d="M 65 160 Q 40 180 30 170" stroke="#16a34a" strokeWidth="4" fill="none" />
          <path d="M 65 160 Q 90 180 100 170" stroke="#16a34a" strokeWidth="4" fill="none" />

          {/* Tutup Termos Plastik Merah & Gagang */}
          <rect x="25" y="30" width="80" height="30" rx="6" fill="#dc2626" stroke="#991b1b" strokeWidth="3" />
          <rect x="45" y="10" width="40" height="20" rx="4" fill="#991b1b" />
          <path d="M 0 90 Q -25 150 0 210" stroke="#78350f" strokeWidth="5" fill="none" />

          <text x="65" y="285" fill="#fef08a" fontSize="12" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
            TERMOS JADUL
          </text>
        </g>

        {/* ================================================================ */}
        {/* 2. CANGKIR SENG LORENG / BLIRIK HIJAU KOPI HITAM                 */}
        {/* ================================================================ */}
        <g transform="translate(340, 210)">
          {/* Asap Uap Kopi Mengepul Hangat */}
          <path
            d={`M 40 ${60 - steamWave} Q 25 ${40 - steamWave} 45 ${20 - steamWave} Q 60 ${0 - steamWave} 40 ${-20 - steamWave}`}
            stroke="#ffffff"
            strokeWidth="3.5"
            fill="none"
            opacity="0.75"
          />
          <path
            d={`M 75 ${60 - steamWave} Q 90 ${40 - steamWave} 70 ${20 - steamWave} Q 55 ${0 - steamWave} 75 ${-20 - steamWave}`}
            stroke="#ffffff"
            strokeWidth="3.5"
            fill="none"
            opacity="0.65"
          />

          {/* Cangkir Seng Blirik */}
          <rect x="15" y="70" width="90" height="85" rx="8" fill="#f0fdf4" stroke="#166534" strokeWidth="4" />
          {/* Corak Blirik Hijau */}
          <ellipse cx="35" cy="90" rx="10" ry="6" fill="#15803d" />
          <ellipse cx="75" cy="95" rx="12" ry="7" fill="#15803d" />
          <ellipse cx="50" cy="125" rx="14" ry="8" fill="#15803d" />
          {/* Kopi Tubruk Hitam Pekat di Atas */}
          <ellipse cx="60" cy="70" rx="45" ry="14" fill="#1c1917" stroke="#451a03" strokeWidth="2" />
          <ellipse cx="60" cy="70" rx="36" ry="10" fill="#000000" />
          {/* Gagang Cangkir */}
          <path d="M 105 85 Q 130 110 105 135" stroke="#166534" strokeWidth="5" fill="none" />

          <text x="60" y="180" fill="#fef08a" fontSize="12" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
            KOPI TUBRUK
          </text>
        </g>

        {/* ================================================================ */}
        {/* 3. SEPIRING GORENGAN DINGIN & CABAI RAWIT HIJAU                  */}
        {/* ================================================================ */}
        <g transform="translate(520, 220)">
          {/* Piring Seng Loreng Putih Hijau */}
          <ellipse cx="110" cy="100" rx="110" ry="40" fill="#f8fafc" stroke="#166534" strokeWidth="4" />
          <ellipse cx="110" cy="100" rx="95" ry="32" fill="#dcfce7" />

          {/* Tahu Isi Kuning Kecokelatan */}
          <polygon points="50,90 90,65 105,95 65,115" fill="#d97706" stroke="#78350f" strokeWidth="2" />
          {/* Bakwan Sayur Garing */}
          <ellipse cx="125" cy="85" rx="35" ry="18" fill="#ca8a04" stroke="#78350f" strokeWidth="2" />
          <line x1="105" y1="85" x2="145" y2="85" stroke="#15803d" strokeWidth="2" />
          {/* Tempe Mendoan Lebar */}
          <polygon points="100,105 160,85 175,115 115,130" fill="#eab308" stroke="#a16207" strokeWidth="2" />

          {/* Cabai Rawit Hijau Segar */}
          <path d="M 80 120 Q 95 110 100 125" stroke="#16a34a" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M 140 125 Q 155 115 160 130" stroke="#16a34a" strokeWidth="4" fill="none" strokeLinecap="round" />

          <text x="110" y="165" fill="#fef08a" fontSize="12" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
            SEPIRING GORENGAN
          </text>
        </g>

        {/* Papan Keterangan Bawah */}
        <g transform="translate(100, 470)">
          <rect x="0" y="0" width="660" height="55" rx="10" fill="#0f172a" stroke="#ca8a04" strokeWidth="2" />
          <text x="330" y="24" fill="#fef08a" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
            Gorengan mungkin sudah dingin, kopi mungkin tinggal setengah gelas...
          </text>
          <text x="330" y="44" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            Namun kebersamaan yang terjalin terasa jauh lebih mewah dari apa pun!
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 5. VEKTOR 4: OBROLAN HANGAT & GELAK TAWA PENAWAR LELAH (SCENE 4: 1370 - 1810f)
// ============================================================================
const ObrolanHangatMalam2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const bubbleFloat = Math.sin(frame * 0.1) * 5;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 600 * scale,
        filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.35))",
      }}
    >
      <svg viewBox="0 0 860 600" width="100%" height="100%">
        {/* Latar Belakang Obrolan Malam Pos Ronda */}
        <rect x="30" y="70" width="800" height="490" rx="20" fill="#1e1b4b" stroke="#6366f1" strokeWidth="4" />
        <rect x="50" y="90" width="760" height="450" rx="14" fill="#0f172a" />

        {/* Header: Dari Bola hingga Keluh Kesah Hidup */}
        <rect x="90" y="115" width="680" height="42" rx="8" fill="#4338ca" />
        <text x="430" y="142" fill="#fef08a" fontSize="17" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
          OBROLAN LEPAS PENAWAR LELAH MEMBANTING TULANG
        </text>

        {/* Balon Kata 1: Candaan Sepak Bola */}
        <g transform={`translate(100, ${180 + bubbleFloat})`}>
          <rect x="0" y="0" width="310" height="75" rx="12" fill="#ffffff" stroke="#38bdf8" strokeWidth="2.5" />
          <polygon points="40,75 55,90 70,75" fill="#ffffff" />
          <text x="20" y="32" fill="#0369a1" fontSize="13" fontWeight="900" fontFamily="Poppins">
            ⚽ "KEMARIN JAGOANKU MENANG TELAK!"
          </text>
          <text x="20" y="55" fill="#334155" fontSize="12" fontWeight="700" fontFamily="Poppins">
            Candaan ringan yang mencairkan malam.
          </text>
        </g>

        {/* Balon Kata 2: Curhat Harga Sembako & Biaya Sekolah */}
        <g transform={`translate(450, ${220 - bubbleFloat})`}>
          <rect x="0" y="0" width="320" height="80" rx="12" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.5" />
          <polygon points="250,80 265,95 280,80" fill="#fef3c7" />
          <text x="20" y="32" fill="#b45309" fontSize="13" fontWeight="900" fontFamily="Poppins">
            🌾 "HARGA BERAS LAGI NAIK YA..."
          </text>
          <text x="20" y="55" fill="#78350f" fontSize="11" fontWeight="700" fontFamily="Poppins">
            Keluh kesah keluarga didengarkan dengan empati.
          </text>
        </g>

        {/* Balon Kata 3: Tawa Bahagia Haha-Hihi Saling Menguatkan */}
        <g transform={`translate(180, ${320 + bubbleFloat * 0.8})`}>
          <rect x="0" y="0" width="500" height="75" rx="12" fill="#dcfce7" stroke="#16a34a" strokeWidth="3" />
          <text x="250" y="34" fill="#15803d" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            😄 "HAHAHA... KITA HARUS TETAP SEMANGAT CAK!"
          </text>
          <text x="250" y="58" fill="#166534" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
            Beban hidup terasa ringan saat dipikul bersama kawan.
          </text>
        </g>

        {/* Papan Keterangan Bawah */}
        <g transform="translate(100, 460)">
          <rect x="0" y="0" width="660" height="55" rx="10" fill="#1e1b4b" stroke="#a5b4fc" strokeWidth="2" />
          <text x="330" y="24" fill="#fef08a" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
            Di pos ronda, tak ada yang merasa lebih tinggi atau lebih rendah...
          </text>
          <text x="330" y="44" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            Semua saling mendengarkan, saling menghibur, dan saling menguatkan.
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 6. VEKTOR 5: PATROLI KELILING GANG & RASA AMAN WARGA (SCENE 5: 1810 - 2240f)
// ============================================================================
const PatroliGangKampung2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const flashlightBeam = 1 + Math.sin(frame * 0.15) * 0.05;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 600 * scale,
        filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.35))",
      }}
    >
      <svg viewBox="0 0 860 600" width="100%" height="100%">
        <defs>
          {/* Sorot Cahaya Senter Bulat */}
          <radialGradient id="flashlightCone" cx="0%" cy="50%" r="80%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
            <stop offset="40%" stopColor="#fef08a" stopOpacity="0.45" />
            <stop offset="80%" stopColor="#fde047" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Latar Belakang Gang Kampung Malam Hari */}
        <rect x="30" y="70" width="800" height="490" rx="20" fill="#0f172a" stroke="#475569" strokeWidth="4" />
        <rect x="50" y="90" width="760" height="450" rx="14" fill="#020617" />

        {/* Header: Menjaga Rumah Warga Agar Lelap */}
        <rect x="90" y="115" width="680" height="42" rx="8" fill="#1e3a8a" />
        <text x="430" y="142" fill="#93c5fd" fontSize="17" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
          PATROLI KELILING GANG: MEMASTIKAN WARGA TERTIDUR LELAP
        </text>

        {/* Deretan Rumah Warga Sederhana di Gang */}
        <g transform="translate(90, 180)">
          {/* Rumah 1: Lampu Teras Kuning Menyala */}
          <rect x="0" y="40" width="160" height="120" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="2" />
          <polygon points="-10,40 80,0 170,40" fill="#78350f" />
          <circle cx="80" cy="55" r="8" fill="#fef08a" />
          {/* Pagar Terkunci Aman */}
          <rect x="15" y="130" width="130" height="30" fill="none" stroke="#64748b" strokeWidth="2" />
          <rect x="65" y="125" width="30" height="20" rx="4" fill="#15803d" />
          <text x="80" y="139" fill="#ffffff" fontSize="9" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            AMAN ✓
          </text>
        </g>

        <g transform="translate(290, 180)">
          {/* Rumah 2 */}
          <rect x="0" y="40" width="160" height="120" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="2" />
          <polygon points="-10,40 80,0 170,40" fill="#78350f" />
          <circle cx="80" cy="55" r="8" fill="#fef08a" />
          <rect x="15" y="130" width="130" height="30" fill="none" stroke="#64748b" strokeWidth="2" />
          <rect x="65" y="125" width="30" height="20" rx="4" fill="#15803d" />
          <text x="80" y="139" fill="#ffffff" fontSize="9" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            AMAN ✓
          </text>
        </g>

        {/* Tiang Listrik Besi yang Diketuk Kentongan */}
        <g transform="translate(500, 170)">
          <rect x="0" y="0" width="16" height="220" fill="#64748b" stroke="#334155" strokeWidth="2" />
          <line x1="-20" y1="20" x2="36" y2="20" stroke="#475569" strokeWidth="4" />
          <circle cx="-10" cy="20" r="5" fill="#fef08a" />
          <circle cx="26" cy="20" r="5" fill="#fef08a" />
          {/* Ketukan Tiang Listrik */}
          <text x="35" y="80" fill="#facc15" fontSize="13" fontWeight="900" fontFamily="Poppins">
            Ting! Ting!
          </text>
        </g>

        {/* Sorotan Lampu Senter Patroli Membelah Gang */}
        <g transform="translate(600, 240)">
          {/* Corong Cahaya Senter */}
          <polygon points="0,30 -220,-20 -220,100" fill="url(#flashlightCone)" transform={`scale(${flashlightBeam})`} />
          <rect x="0" y="15" width="55" height="26" rx="4" fill="#475569" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="5" cy="28" r="10" fill="#fef08a" />
          <text x="25" y="65" fill="#fef08a" fontSize="11" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
            SOROT SENTER
          </text>
        </g>

        {/* Papan Keterangan Bawah */}
        <g transform="translate(100, 460)">
          <rect x="0" y="0" width="660" height="55" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="330" y="24" fill="#bae6fd" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
            Bayarannya bukan uang atau upah...
          </text>
          <text x="330" y="44" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            Melainkan ketentraman tetangga yang tertidur lelap tanpa rasa cemas!
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 7. VEKTOR 6: JIWA GUYUB & PERSAUDARAAN ABADI (SCENE 6: 2240 - 2880f)
// ============================================================================
const JiwaGuyubEpilog2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const heartPulse = 1 + Math.sin(frame * 0.1) * 0.06;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 600 * scale,
        filter: "drop-shadow(0 20px 35px rgba(245,158,11,0.35))",
      }}
    >
      <svg viewBox="0 0 860 600" width="100%" height="100%">
        {/* Latar Belakang Fajar Biru-Emas Khas Dedaun */}
        <rect x="30" y="70" width="800" height="490" rx="20" fill="#78350f" stroke="#ca8a04" strokeWidth="4" />
        <rect x="50" y="90" width="760" height="450" rx="14" fill="#fef3c7" />

        {/* Siluet Pos Ronda di Kejauhan Menyongsong Fajar */}
        <polygon points="120,250 320,250 350,280 90,280" fill="#b45309" opacity="0.4" />
        <rect x="130" y="280" width="180" height="80" fill="#78350f" opacity="0.3" />

        {/* Lencana Emas Gotong Royong & Persaudaraan di Tengah */}
        <g transform={`translate(430, 205) scale(${heartPulse})`}>
          {/* Cahaya Pendaran Suci */}
          <circle cx="0" cy="0" r="75" fill="#fde047" opacity="0.4" />
          <circle cx="0" cy="0" r="55" fill="#facc15" opacity="0.6" />
          {/* Lingkaran Lambang Persaudaraan */}
          <circle cx="0" cy="0" r="45" fill="#b45309" stroke="#78350f" strokeWidth="3" />
          {/* Ikon Kentongan & Cangkir Kopi */}
          <rect x="-8" y="-28" width="16" height="56" rx="6" fill="#fef08a" stroke="#78350f" strokeWidth="2" />
          <rect x="-2" y="-18" width="4" height="36" fill="#78350f" />
        </g>

        {/* Kartu Pesan Renungan Jiwa Bangsa */}
        <rect x="90" y="295" width="680" height="210" rx="16" fill="#78350f" stroke="#f59e0b" strokeWidth="3" />
        <text x="430" y="335" fill="#fef08a" fontSize="21" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
          RUANG HANGAT BERNAMA POS RONDA
        </text>
        <text x="430" y="375" fill="#ffffff" fontSize="15" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
          Bukan sekadar tempat menjaga kampung dari bahaya,
        </text>
        <text x="430" y="405" fill="#fde68a" fontSize="16" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
          melainkan ruang sakral tempat persaudaraan dirawat tanpa sekat.
        </text>
        <text x="430" y="445" fill="#ffffff" fontSize="15" fontWeight="600" textAnchor="middle" fontFamily="Poppins">
          Di sini kita disadarkan bahwa kita semua setara:
        </text>
        <text x="430" y="475" fill="#fef08a" fontSize="17" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
          Sesama manusia yang saling menjaga dan menguatkan.
        </text>
      </svg>
    </div>
  );
};

// ============================================================================
// MAIN COMPOSITION: POS RONDA EXPLAINER (GAYA DEDAUN MALAM)
// ============================================================================
export const PosRondaExplainer: React.FC = () => {
  return (
    <AbsoluteFill
      style={{ backgroundColor: "#020617", overflow: "hidden" }}
      durationInFrames={2832}
    >
      {/* 1. Voiceover Narasi Audio (Edge-TTS ArdiNeural -8% Tempo Tenang & Hangat) */}
      <Audio src={staticFile("audio/pos_ronda_narasi.mp3")} volume={1.0} />

      {/* 2. Suasana Kunang-Kunang & Partikel Daun Malam Khas Dedaun */}
      <DedaunNightAtmosphere leafCount={9} />

      {/* 3. Urutan 6 Adegan Narasi (Total 2880 frames = 96.0 detik @ 30 FPS) */}
      <Series>
        {/* ================================================================== */}
        {/* SCENE 1 (0 - 400 frames / 0 - 13.3s)                               */}
        {/* Dentang Kentongan & Gardu Pos Ronda Malam                          */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={400}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #020617 0%, #0f172a 60%, #1e293b 100%)",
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
                boxShadow: "0 4px 15px rgba(180, 83, 9, 0.4)",
                zIndex: 20,
              }}
            >
              🏮 KEHANGATAN MALAM KAMPUNG
            </div>

            {/* Header Judul Utama */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#1e293b",
                border: "3px solid #f59e0b",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontSize: "30px",
                  fontWeight: 900,
                  color: "#fef08a",
                  fontFamily: "Poppins",
                }}
              >
                SUARA KENTONGAN & OBROLAN POS RONDA
              </div>
              <div
                style={{
                  fontSize: "15px",
                  color: "#e2e8f0",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                Di Balik Dinginnya Malam, Ada Persaudaraan yang Menghangatkan
              </div>
            </div>

            {/* Ilustrasi Vektor Gardu Pos Ronda & Kentongan */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <PosRondaGardu2D scale={0.96} />
            </div>

            {/* Lantai Tanah Gang Kampung */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#1c1917",
                borderTop: "6px solid #78350f",
                zIndex: 5,
              }}
            />

            {/* Karakter Warga Ronda Berjaga */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pekerja_harian" facing="right" scale={0.92} action="idle" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="bapak_motor" facing="left" scale={0.92} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 2 (400 - 940 frames / 13.3 - 31.3s)                          */}
        {/* Berkumpul Bersila Tanpa Sekat Kasta Sosial                         */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={540}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #0f172a 0%, #1e293b 60%, #334155 100%)",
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
                backgroundColor: "#d97706",
                borderRadius: "9999px",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(217, 119, 6, 0.4)",
                zIndex: 20,
              }}
            >
              ☕ BALE KEBERSAMAAN
            </div>

            {/* Header Deskripsi */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#1e293b",
                border: "3px solid #facc15",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 900,
                  color: "#fef08a",
                  fontFamily: "Poppins",
                }}
              >
                BERKUMPUL BERSILA TANPA SEKAT
              </div>
              <div
                style={{
                  fontSize: "15px",
                  color: "#e2e8f0",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                Pensiunan Pegawai, Buruh Pabrik, dan Pedagang Duduk Berdampingan
              </div>
            </div>

            {/* Ilustrasi Bale Bambu & Jadwal Ronda */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <BaleBambuRonda2D scale={0.96} />
            </div>

            {/* Lantai Kayu Pos Ronda */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#292524",
                borderTop: "6px solid #ca8a04",
                zIndex: 5,
              }}
            />

            {/* Pak Joko (Pegawai) & Mas Yanto (Buruh) Duduk Guyub */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pejabat" facing="right" scale={0.95} action="proud" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pekerja_harian" facing="left" scale={0.92} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 3 (940 - 1370 frames / 31.3 - 45.7s)                         */}
        {/* Termos Jadul, Kopi Hitam & Gorengan Dingin                         */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={430}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #1c1917 0%, #292524 60%, #44403c 100%)",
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
                backgroundColor: "#78350f",
                borderRadius: "9999px",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(120, 53, 15, 0.4)",
                zIndex: 20,
              }}
            >
              ☕ SAJIAN HANGAT KAMPUNG
            </div>

            {/* Header Deskripsi */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#292524",
                border: "3px solid #d97706",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 900,
                  color: "#fef08a",
                  fontFamily: "Poppins",
                }}
              >
                KOPI HITAM & GORENGAN DINGIN
              </div>
              <div
                style={{
                  fontSize: "15px",
                  color: "#fde68a",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                Menu Sederhana yang Menjadi Mewah Saat Dinikmati Bersama
              </div>
            </div>

            {/* Ilustrasi Termos Jadul, Cangkir Blirik & Gorengan */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <KopiGorenganPos2D scale={0.96} />
            </div>

            {/* Lantai Kayu Pos Ronda */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#1c1917",
                borderTop: "6px solid #d97706",
                zIndex: 5,
              }}
            />

            {/* Cak Man (Pedagang Martabak) & Warga Menikmati Kopi */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pedagang_martabak" facing="right" scale={0.92} action="proud" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="bapak_motor" facing="left" scale={0.92} action="laugh" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 4 (1370 - 1810 frames / 45.7 - 60.3s)                        */}
        {/* Obrolan Lepas & Gelak Tawa Penawar Lelah                           */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={440}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #0f172a 0%, #1e1b4b 60%, #312e81 100%)",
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
                backgroundColor: "#4338ca",
                borderRadius: "9999px",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(67, 56, 202, 0.4)",
                zIndex: 20,
              }}
            >
              😄 TAWA PENAWAR LELAH
            </div>

            {/* Header Deskripsi */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#1e1b4b",
                border: "3px solid #818cf8",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 900,
                  color: "#c7d2fe",
                  fontFamily: "Poppins",
                }}
              >
                OBROLAN LEPAS TANPA SEKAT KASTA
              </div>
              <div
                style={{
                  fontSize: "15px",
                  color: "#e0e7ff",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                Dari Guyonan Sepak Bola hingga Curhat Biaya Sekolah Anak
              </div>
            </div>

            {/* Ilustrasi Balon-Balon Obrolan Akrab */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <ObrolanHangatMalam2D scale={0.96} />
            </div>

            {/* Lantai Malam Hari */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#0f172a",
                borderTop: "6px solid #6366f1",
                zIndex: 5,
              }}
            />

            {/* Para Bapak Tertawa Lepas Saling Menguatkan */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pekerja_harian" facing="right" scale={0.92} action="laugh" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pejabat" facing="left" scale={0.95} action="laugh" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 5 (1810 - 2240 frames / 60.3 - 74.7s)                        */}
        {/* Patroli Keliling Gang: Rasa Aman Warga yang Terjaga                */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={430}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #020617 0%, #0f172a 60%, #1e293b 100%)",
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
                backgroundColor: "#0369a1",
                borderRadius: "9999px",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(3, 105, 161, 0.4)",
                zIndex: 20,
              }}
            >
              🔦 PATROLI MALAM KAMPUNG
            </div>

            {/* Header Deskripsi */}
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
                boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 900,
                  color: "#38bdf8",
                  fontFamily: "Poppins",
                }}
              >
                MEMASTIKAN TETANGGA TERTIDUR LELAP
              </div>
              <div
                style={{
                  fontSize: "15px",
                  color: "#e0f2fe",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                Sorot Senter dan Ketukan Tiang Listrik Penjaga Kedamaian
              </div>
            </div>

            {/* Ilustrasi Patroli Gang & Sorot Senter */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <PatroliGangKampung2D scale={0.96} />
            </div>

            {/* Lantai Paving Block Gang Kampung */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#1c1917",
                borderTop: "6px solid #38bdf8",
                zIndex: 5,
              }}
            />

            {/* Dua Bapak Berpatroli Membawa Senter & Kentongan */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="bapak_motor" facing="right" scale={0.92} action="walk" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pekerja_harian" facing="left" scale={0.92} action="walk" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 6 (2240 - 2880 frames / 74.7 - 96.0s)                        */}
        {/* Epilog & Renungan Jiwa Guyub Indonesia                             */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={640}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #1c1917 0%, #78350f 50%, #b45309 100%)",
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
                backgroundColor: "#78350f",
                borderRadius: "9999px",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(120, 53, 15, 0.4)",
                zIndex: 20,
              }}
            >
              ✨ JIWA GUYUB NUSANTARA
            </div>

            {/* Header Kesimpulan */}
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
                boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 900,
                  color: "#fef08a",
                  fontFamily: "Poppins",
                }}
              >
                RUANG SAKRAL BERNAMA POS RONDA
              </div>
              <div
                style={{
                  fontSize: "15px",
                  color: "#fef3c7",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                Tempat Persaudaraan Dirawat Tanpa Memandang Harta dan Pangkat
              </div>
            </div>

            {/* Ilustrasi Epilog Renungan Jiwa Guyub */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <JiwaGuyubEpilog2D scale={0.96} />
            </div>

            {/* Lantai Fajar Hangat */}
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

            {/* Warga Bersalaman Penuh Kehangatan Menjelang Subuh */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pejabat" facing="right" scale={0.95} action="proud" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pedagang_martabak" facing="left" scale={0.92} action="proud" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>
      </Series>

      {/* 4. Subtitle Hangat Dedaun di Sepertiga Bawah (Zona Lantai Bersih) */}
      <DedaunSubtitle words={SUBTITLE_WORDS} top="89%" fontSize={46} />

      {/* 5. Watermark Kapsul Pojok Kanan Atas Preset Negeri Dongeng */}
      <Watermark preset="negeri_dongeng" />
    </AbsoluteFill>
  );
};

