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
import subtitlesData from "../content/hajatan-kampung/subtitles.json";

export const DURATION_IN_FRAMES = 2450; // 81.6s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// 1. KOMPONEN EFEK: PARTIKEL DAUN & DEBU SORE BERGUGURAN (KHAS DEDAUN)
// ============================================================================
const DedaunAtmosphere: React.FC<{ leafCount?: number }> = ({ leafCount = 8 }) => {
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
      {Array.from({ length: leafCount }).map((_, i) => {
        const speed = 0.6 + (i % 3) * 0.25;
        const startX = 60 + i * 125;
        const y = (frame * speed * 2 + i * 180) % 1920;
        const drift = Math.sin((frame + i * 40) * 0.04) * 35;
        const rot = (frame * 1.2 + i * 50) % 360;
        const opacity = 0.25 + (Math.sin(frame * 0.05 + i) + 1) * 0.2;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: y,
              left: startX + drift,
              transform: `rotate(${rot}deg)`,
              opacity,
            }}
          >
            {/* Daun Cokelat Kering / Emas Gugur */}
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
// 2. KOMPONEN VEKTOR: MEJA REMBUK KELUARGA (UNDANGAN, AMPLOP & UANG BELANJA)
// ============================================================================
const MejaUndanganKeluarga2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const bulbGlow = 1 + Math.sin(frame * 0.08) * 0.05;

  return (
    <div
      style={{
        position: "relative",
        width: 720 * scale,
        height: 520 * scale,
        filter: "drop-shadow(0 15px 30px rgba(0,0,0,0.35))",
      }}
    >
      <svg viewBox="0 0 720 520" width="100%" height="100%" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Lampu Bohlam Gantung Ruang Tamu - Kabel Menjulur ke Langit-langit */}
        <line x1="360" y1="-600" x2="360" y2="80" stroke="#475569" strokeWidth="4" />
        <ellipse cx="360" cy="85" rx="14" ry="8" fill="#334155" />
        <circle cx="360" cy="105" r="18" fill="#fef08a" stroke="#eab308" strokeWidth="3" />
        <circle cx="360" cy="110" r="120" fill="url(#lampGlow)" opacity={0.6 * bulbGlow} />

        {/* Meja Kayu Sederhana */}
        <polygon points="60,260 660,260 620,380 100,380" fill="#78350f" stroke="#451a03" strokeWidth="4" />
        {/* Kaki Meja */}
        <rect x="110" y="380" width="28" height="120" fill="#451a03" rx="4" />
        <rect x="580" y="380" width="28" height="120" fill="#451a03" rx="4" />

        {/* 1. Tumpukan Kartu Undangan Hajatan Mewah (Merah Marun & Emas) */}
        <g transform="translate(130, 240) rotate(-6)">
          {/* Undangan 1 (Bawah) */}
          <rect x="0" y="10" width="160" height="100" rx="8" fill="#991b1b" stroke="#facc15" strokeWidth="2.5" />
          {/* Undangan 2 (Tengah) */}
          <rect x="10" y="5" width="160" height="100" rx="8" fill="#7f1d1d" stroke="#facc15" strokeWidth="2.5" />
          {/* Undangan 3 (Atas) */}
          <rect x="18" y="0" width="160" height="100" rx="8" fill="#b91c1c" stroke="#facc15" strokeWidth="3" />
          {/* Pita Emas & Tulisan UNDANGAN */}
          <rect x="18" y="38" width="160" height="24" fill="#facc15" />
          <text x="98" y="55" fill="#78350f" fontSize="12" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            UNDANGAN RESEPSI
          </text>
          <circle cx="98" cy="20" r="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
        </g>

        {/* 2. Amplop Putih Kondangan dengan Uang Rp100.000 Terbuka */}
        <g transform="translate(360, 270)">
          {/* Amplop Putih */}
          <rect x="0" y="10" width="180" height="110" rx="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="3" />
          {/* Lipatan Segitiga Amplop */}
          <polygon points="0,10 90,65 180,10" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
          {/* Selembar Uang Seratus Ribu Merah Menyembul Keluar */}
          <g transform="translate(25, -20) rotate(-4)">
            <rect x="0" y="0" width="130" height="60" rx="4" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
            <circle cx="65" cy="30" r="16" fill="#f87171" stroke="#b91c1c" strokeWidth="1.5" />
            <text x="65" y="35" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Impact">
              100.000
            </text>
          </g>
          {/* Tulisan Tangan di Amplop: Buwuhan / Hajatan */}
          <line x1="25" y1="85" x2="155" y2="85" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="25" y1="98" x2="115" y2="98" stroke="#cbd5e1" strokeWidth="2" />
        </g>

        {/* 3. Sisa Uang Kertas Lusuh & Koin di Sudut Meja */}
        <g transform="translate(560, 290)">
          <rect x="0" y="0" width="55" height="30" rx="3" fill="#65a30d" stroke="#3f6212" strokeWidth="1.5" transform="rotate(12)" />
          <text x="25" y="20" fill="#ffffff" fontSize="10" fontWeight="900" fontFamily="Impact" transform="rotate(12)">2.000</text>
          <circle cx="45" cy="40" r="10" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
          <circle cx="60" cy="45" r="9" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
        </g>

        {/* 4. Cangkir Kopi Dingin */}
        <g transform="translate(100, 310)">
          <ellipse cx="25" cy="35" rx="22" ry="6" fill="#451a03" />
          <rect x="8" y="10" width="34" height="25" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" rx="3" />
          <ellipse cx="25" cy="10" rx="17" ry="5" fill="#451a03" />
          <path d="M 42 16 Q 52 22 42 28" fill="none" stroke="#94a3b8" strokeWidth="2.5" />
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. KOMPONEN VEKTOR: BUKU TAMU HAJATAN & KOTAK BUWUHAN (MEJA PENERIMA TAMU)
// ============================================================================
const MejaPenerimaTamu2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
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
        {/* Meja Penerima Tamu Bertaplak Renda Putih & Marun */}
        <rect x="50" y="260" width="640" height="200" fill="#991b1b" stroke="#7f1d1d" strokeWidth="4" rx="8" />
        <rect x="50" y="260" width="640" height="30" fill="#facc15" />
        <path
          d="M 50 290 Q 75 310 100 290 Q 125 310 150 290 Q 175 310 200 290 Q 225 310 250 290 Q 275 310 300 290 Q 325 310 350 290 Q 375 310 400 290 Q 425 310 450 290 Q 475 310 500 290 Q 525 310 550 290 Q 575 310 600 290 Q 625 310 650 290 Q 675 310 690 290"
          fill="#ffffff"
          stroke="#e2e8f0"
          strokeWidth="2"
        />

        {/* 1. Kotak Sumbangan / Buwuhan Kayu Berlubang (Gembok Kunci) */}
        <g transform="translate(100, 140)">
          <rect x="0" y="0" width="210" height="140" rx="8" fill="#b45309" stroke="#78350f" strokeWidth="4" />
          {/* Lubang Masuk Amplop di Atas */}
          <rect x="45" y="12" width="120" height="12" rx="4" fill="#0f172a" />
          {/* Tulisan KOTAK SUMBANGAN */}
          <rect x="25" y="45" width="160" height="32" rx="6" fill="#fef3c7" stroke="#ca8a04" strokeWidth="2" />
          <text x="105" y="67" fill="#78350f" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            KOTAK SUMBANGAN
          </text>
          {/* Gembok Kuningan */}
          <rect x="95" y="95" width="20" height="22" rx="3" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
          <path d="M 99 95 C 99 82 111 82 111 95" fill="none" stroke="#ca8a04" strokeWidth="3" />
        </g>

        {/* 2. Buku Tamu Hajatan Terbuka (Pencatat Nama & Amplop) */}
        <g transform="translate(360, 160)">
          {/* Kertas Terbuka */}
          <rect x="0" y="0" width="260" height="120" rx="6" fill="#f8fafc" stroke="#94a3b8" strokeWidth="3" />
          <line x1="130" y1="0" x2="130" y2="120" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="4,4" />
          
          {/* Judul Buku Tamu */}
          <text x="65" y="24" fill="#0f172a" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            DAFTAR HADIR
          </text>
          <text x="195" y="24" fill="#0f172a" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            CATATAN SUMBANGAN
          </text>

          {/* Baris-Baris Nama Warga & Nominal */}
          <line x1="15" y1="42" x2="115" y2="42" stroke="#64748b" strokeWidth="2" />
          <line x1="145" y1="42" x2="245" y2="42" stroke="#dc2626" strokeWidth="2" />

          <line x1="15" y1="62" x2="115" y2="62" stroke="#64748b" strokeWidth="2" />
          <line x1="145" y1="62" x2="245" y2="62" stroke="#dc2626" strokeWidth="2" />

          <line x1="15" y1="82" x2="115" y2="82" stroke="#64748b" strokeWidth="2" />
          <line x1="145" y1="82" x2="245" y2="82" stroke="#dc2626" strokeWidth="2" />

          {/* Pulpen Di Atas Buku */}
          <line x1="180" y1="80" x2="230" y2="110" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 4. KOMPONEN VEKTOR: DILEMA UANG SUSU VS AMPLOP (SCENE 3)
// ============================================================================
const DilemaSusuAmplop2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  return (
    <div
      style={{
        position: "relative",
        width: 720 * scale,
        height: 480 * scale,
        filter: "drop-shadow(0 15px 30px rgba(0,0,0,0.3))",
      }}
    >
      <svg viewBox="0 0 720 480" width="100%" height="100%">
        {/* Sisi Kiri: Biaya Kebutuhan Anak (Kaleng Susu & Buku SPP) */}
        <g transform="translate(100, 120)">
          {/* Kaleng Susu Bayi */}
          <rect x="0" y="40" width="110" height="150" rx="14" fill="#0284c7" stroke="#0369a1" strokeWidth="4" />
          <rect x="0" y="55" width="110" height="50" fill="#bae6fd" />
          <ellipse cx="55" cy="40" rx="55" ry="12" fill="#e0f2fe" stroke="#0369a1" strokeWidth="3" />
          <text x="55" y="85" fill="#0369a1" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            SUSU
          </text>
          <text x="55" y="160" fill="#ffffff" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
            GIZI ANAK
          </text>

          {/* Buku Tulis Sekolah & SPP */}
          <g transform="translate(130, 70)">
            <rect x="0" y="0" width="105" height="120" rx="6" fill="#16a34a" stroke="#15803d" strokeWidth="4" />
            <rect x="0" y="15" width="105" height="30" fill="#bbf7d0" />
            <text x="52" y="35" fill="#14532d" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
              SPP & BUKU
            </text>
            <line x1="20" y1="65" x2="85" y2="65" stroke="#ffffff" strokeWidth="2.5" />
            <line x1="20" y1="85" x2="70" y2="85" stroke="#ffffff" strokeWidth="2.5" />
          </g>

          <rect x="15" y="210" width="200" height="34" rx="8" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" />
          <text x="115" y="233" fill="#b91c1c" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            KEBUTUHAN DARURAT
          </text>
        </g>

        {/* Tanda Silang Merah / Tanda Panah Pindah */}
        <g transform="translate(370, 200)">
          <path d="M 0 20 L 50 20 L 35 5 M 50 20 L 35 35" fill="none" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
        </g>

        {/* Sisi Kanan: Amplop Kondangan Gengsi */}
        <g transform="translate(450, 140)">
          <rect x="0" y="0" width="180" height="120" rx="8" fill="#ffffff" stroke="#eab308" strokeWidth="4" />
          <polygon points="0,0 90,60 180,0" fill="#fef9c3" stroke="#eab308" strokeWidth="2.5" />
          
          {/* Uang Merah Rp100.000 Masuk ke Amplop */}
          <g transform="translate(25, -25) rotate(-6)">
            <rect x="0" y="0" width="130" height="65" rx="4" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
            <circle cx="65" cy="32" r="16" fill="#f87171" stroke="#b91c1c" strokeWidth="1.5" />
            <text x="65" y="38" fill="#ffffff" fontSize="14" fontWeight="900" textAnchor="middle" fontFamily="Impact">
              100.000
            </text>
          </g>

          <rect x="-10" y="145" width="200" height="34" rx="8" fill="#fef3c7" stroke="#ca8a04" strokeWidth="2" />
          <text x="90" y="168" fill="#78350f" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            DEMI GENGSI SOSIAL
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 5. KOMPONEN VEKTOR: TENDA HAJATAN KAMPUNG & SOUND SYSTEM MENUTUP GANG
// ============================================================================
const TendaHajatanKampung2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const soundWave = (frame * 4) % 30;

  return (
    <div
      style={{
        position: "relative",
        width: 780 * scale,
        height: 540 * scale,
        filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.4))",
      }}
    >
      <svg viewBox="0 0 780 540" width="100%" height="100%">
        {/* Rangka Tenda Hajatan Garis-Garis Kuning Emas & Merah Marun Menutup Gang */}
        <polygon points="30,120 750,120 710,20 70,20" fill="#991b1b" stroke="#7f1d1d" strokeWidth="4" />
        {[110, 190, 270, 350, 430, 510, 590, 670].map((tx, idx) => (
          <polygon key={idx} points={`${tx},120 ${tx + 40},120 ${tx + 30},20 ${tx - 10},20`} fill="#facc15" />
        ))}

        {/* Tiang Besi Penyangga Tenda di Gang Sempit */}
        <rect x="50" y="120" width="16" height="380" fill="#475569" stroke="#1e293b" strokeWidth="3" />
        <rect x="714" y="120" width="16" height="380" fill="#475569" stroke="#1e293b" strokeWidth="3" />

        {/* Janur Kuning Melengkung di Tiang Kiri */}
        <path d="M 60 140 Q 20 220 50 300" fill="none" stroke="#eab308" strokeWidth="6" strokeLinecap="round" />
        <line x1="40" y1="200" x2="15" y2="190" stroke="#facc15" strokeWidth="4" />
        <line x1="35" y1="230" x2="10" y2="235" stroke="#facc15" strokeWidth="4" />

        {/* Janur Kuning Melengkung di Tiang Kanan */}
        <path d="M 720 140 Q 760 220 730 300" fill="none" stroke="#eab308" strokeWidth="6" strokeLinecap="round" />
        <line x1="740" y1="200" x2="765" y2="190" stroke="#facc15" strokeWidth="4" />
        <line x1="745" y1="230" x2="770" y2="235" stroke="#facc15" strokeWidth="4" />

        {/* Pelaminan Mewah di Tengah Gang */}
        <rect x="180" y="160" width="420" height="240" fill="#fef3c7" stroke="#ca8a04" strokeWidth="4" rx="12" />
        <rect x="220" y="180" width="340" height="40" fill="#b45309" rx="6" />
        <text x="390" y="206" fill="#fef08a" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
          RESEPSI PERNIKAHAN MEWAH
        </text>

        {/* Speaker Raksasa Sound System Hajatan Gantung (Sound Horeg) */}
        <g transform="translate(80, 160)">
          <rect x="0" y="0" width="80" height="150" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="4" />
          <circle cx="40" cy="40" r="24" fill="#1e293b" stroke="#64748b" strokeWidth="3" />
          <circle cx="40" cy="105" r="30" fill="#1e293b" stroke="#64748b" strokeWidth="3" />
          {/* Gelombang Suara Menggelegar */}
          <path d={`M 90 20 A 30 30 0 0 1 90 ${60 + soundWave * 0.5}`} fill="none" stroke="#facc15" strokeWidth="3" />
          <path d={`M 105 10 A 50 50 0 0 1 105 ${70 + soundWave * 0.5}`} fill="none" stroke="#facc15" strokeWidth="2.5" />
        </g>

        {/* Papan Bunga Ucapan Selamat di Depan Gang */}
        <g transform="translate(240, 360)">
          <rect x="0" y="0" width="300" height="120" rx="10" fill="#dc2626" stroke="#b91c1c" strokeWidth="4" />
          <rect x="10" y="10" width="280" height="100" fill="#fef08a" rx="6" />
          <text x="150" y="45" fill="#b91c1c" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            SELAMAT BERBAHAGIA
          </text>
          <text x="150" y="75" fill="#451a03" fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
            Keluarga Besar Bpk. & Ibu
          </text>
          <circle cx="25" cy="90" r="8" fill="#16a34a" />
          <circle cx="275" cy="90" r="8" fill="#16a34a" />
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 6. KOMPONEN VEKTOR: REALITA NOTA UTANG & TABUNGAN LUDES (SCENE 5)
// ============================================================================
const NotaUtangHajatan2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  return (
    <div
      style={{
        position: "relative",
        width: 720 * scale,
        height: 480 * scale,
        filter: "drop-shadow(0 15px 30px rgba(0,0,0,0.35))",
      }}
    >
      <svg viewBox="0 0 720 480" width="100%" height="100%">
        {/* Dokumen Nota Kuitansi Sewa Tenda & Katering */}
        <g transform="translate(90, 80) rotate(-5)">
          <rect x="0" y="0" width="240" height="280" rx="8" fill="#f8fafc" stroke="#64748b" strokeWidth="3" />
          <rect x="15" y="15" width="210" height="35" fill="#fee2e2" rx="4" />
          <text x="120" y="38" fill="#991b1b" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            KUITANSI SEWA TENDA & SOUND
          </text>

          <line x1="20" y1="70" x2="160" y2="70" stroke="#94a3b8" strokeWidth="2" />
          <text x="180" y="74" fill="#0f172a" fontSize="11" fontWeight="700">Rp 15 Juta</text>

          <line x1="20" y1="100" x2="160" y2="100" stroke="#94a3b8" strokeWidth="2" />
          <text x="180" y="104" fill="#0f172a" fontSize="11" fontWeight="700">Rp 25 Juta</text>

          <line x1="20" y1="130" x2="160" y2="130" stroke="#94a3b8" strokeWidth="2" />
          <text x="180" y="134" fill="#0f172a" fontSize="11" fontWeight="700">Rp 10 Juta</text>

          {/* Stempel MERAH JATUH TEMPO */}
          <g transform="translate(35, 170) rotate(-15)">
            <rect x="0" y="0" width="160" height="45" rx="6" fill="none" stroke="#dc2626" strokeWidth="3" strokeDasharray="6,4" />
            <text x="80" y="28" fill="#dc2626" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Impact">
              BELUM LUNAS!
            </text>
          </g>
        </g>

        {/* Buku Tabungan Darurat Terbuka (Saldo Habis) */}
        <g transform="translate(380, 110) rotate(4)">
          <rect x="0" y="0" width="260" height="240" rx="8" fill="#0284c7" stroke="#0369a1" strokeWidth="4" />
          {/* Halaman Buku Tabungan Putih */}
          <rect x="15" y="15" width="230" height="210" rx="4" fill="#ffffff" />
          
          <text x="130" y="45" fill="#0369a1" fontSize="14" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            BUKU TABUNGAN DARURAT
          </text>
          <line x1="25" y1="58" x2="235" y2="58" stroke="#0284c7" strokeWidth="2" />

          {/* Baris Transaksi Tarik Tunai Habis */}
          <text x="30" y="85" fill="#64748b" fontSize="11">Tarik Hajatan</text>
          <text x="150" y="85" fill="#dc2626" fontSize="11" fontWeight="700">- Rp 45.000.000</text>

          {/* Sisa Saldo Rp 0 */}
          <rect x="30" y="125" width="200" height="50" rx="6" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" />
          <text x="130" y="148" fill="#991b1b" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
            SISA SALDO TERAKHIR:
          </text>
          <text x="130" y="168" fill="#dc2626" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="Impact">
            Rp 0,-
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// MAIN COMPOSITION: HAJATAN KAMPUNG EXPLAINER (GAYA DEDAUN SORE)
// ============================================================================
export const HajatanKampungExplainer: React.FC = () => {
  return (
    <AbsoluteFill
      style={{ backgroundColor: "#fdf8ee", overflow: "hidden" }}
      durationInFrames={2396}
    >
      {/* 1. Voiceover Narasi Audio (Edge-TTS ArdiNeural -8% Tempo Tenang) */}
      <Audio src={staticFile("audio/hajatan_kampung_narasi.mp3")} volume={1.0} />

      {/* 2. Suasana Partikel Daun & Debu Sore Gugur */}
      <DedaunAtmosphere leafCount={9} />

      {/* 3. Urutan Adegan (Total 2450 frames = 81.6 detik @ 30 FPS) */}
      <Series>
        {/* ================================================================== */}
        {/* SCENE 1 (0 - 370 frames / 0 - 12.3s)                               */}
        {/* Hook: Rumah petak sempit, Pak Joko & istri di depan tumpukan undangan */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={370}>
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
              🏮 REALITA KELAS PEKERJA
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
                BUDAYA "GAK ENAKAN" & HAJATAN KAMPUNG
              </div>
              <div style={{ fontSize: "16px", color: "#b45309", marginTop: 4 }}>
                Dilema Amplop Sumbangan vs Tabungan Masa Depan
              </div>
            </div>

            {/* Lantai Rumah Petak Sederhana */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "38%",
                backgroundColor: "#78350f",
                borderTop: "6px solid #451a03",
              }}
            />

            {/* Meja Rembuk Undangan di Tengah */}
            <div style={{ position: "absolute", bottom: "21%", left: "50%", transform: "translateX(-50%)", zIndex: 5 }}>
              <MejaUndanganKeluarga2D scale={1.35} />
            </div>

            {/* Pak Joko di Kiri Meja */}
            <div style={{ position: "absolute", bottom: "21%", left: "10%", zIndex: 10 }}>
              <DedaunCharacter role="pekerja_harian" facing="right" scale={1.05} action="idle" />
            </div>

            {/* Istri Pak Joko di Kanan Meja Menunduk Prihatin */}
            <div style={{ position: "absolute", bottom: "21%", right: "10%", zIndex: 10 }}>
              <DedaunCharacter role="istri_pekerja" facing="left" scale={1.05} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 2 (370 - 695 frames / 12.3 - 23.1s)                          */}
        {/* "Kalau ngamplop sedikit, nanti dicap pelit & jadi omongan pos ronda" */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={325}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #fef8ee 0%, #fed7aa 60%, #fdba74 100%)",
            }}
          >
            {/* Pill Tekanan Sosial */}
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
              🗣️ TEKANAN GENGSI LINGKUNGAN
            </div>

            {/* Card Fenomena */}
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
                TAKUT DICAP PELIT & JADI OMONGAN
              </div>
              <div style={{ fontSize: "16px", color: "#b91c1c", marginTop: 4 }}>
                Buku Catatan Sumbangan Yang Menghakimi
              </div>
            </div>

            {/* Lantai */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "38%",
                backgroundColor: "#78350f",
                borderTop: "6px solid #451a03",
              }}
            />

            {/* Meja Penerima Tamu / Kotak Buwuhan di Tengah */}
            <div style={{ position: "absolute", bottom: "21%", left: "50%", transform: "translateX(-50%)", zIndex: 5 }}>
              <MejaPenerimaTamu2D scale={1.35} />
            </div>

            {/* Pak Joko Termenung Menatap Kotak Amplop */}
            <div style={{ position: "absolute", bottom: "21%", left: "10%", zIndex: 10 }}>
              <DedaunCharacter role="pekerja_harian" facing="right" scale={1.05} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 3 (695 - 1115 frames / 23.1 - 37.1s)                         */}
        {/* Uang seratus ribu terakhir masuk amplop, uang susu & SPP anak lenyap */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={420}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #fef8ee 0%, #fee2e2 60%, #fecaca 100%)",
            }}
          >
            {/* Pill Pengorbanan Pahit */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#b91c1c",
                borderRadius: "9999px",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(185, 28, 28, 0.3)",
                zIndex: 20,
              }}
            >
              💔 PENGORBANAN YANG SALAH ARAH
            </div>

            {/* Card Dilema */}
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
                UANG SUSU & BUKU SEKOLAH TERKORBANKAN
              </div>
              <div style={{ fontSize: "16px", color: "#b91c1c", marginTop: 4 }}>
                Selembar Uang Terakhir Lenyap Demi Martabat di Mata Tetangga
              </div>
            </div>

            {/* Lantai */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "38%",
                backgroundColor: "#78350f",
                borderTop: "6px solid #451a03",
              }}
            />

            {/* Dilema Susu vs Amplop di Tengah */}
            <div style={{ position: "absolute", bottom: "22%", left: "42%", transform: "translateX(-50%)", zIndex: 5 }}>
              <DilemaSusuAmplop2D scale={1.35} />
            </div>

            {/* Istri Pak Joko Menangis / Cemas di Samping */}
            <div style={{ position: "absolute", bottom: "21%", right: "8%", zIndex: 10 }}>
              <DedaunCharacter role="istri_pekerja" facing="left" scale={1.05} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 4 (1115 - 1480 frames / 37.1 - 49.3s)                        */}
        {/* Pelaminan megah di ujung gang, sound horeg menutup jalan, katering */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={365}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #fef8ee 0%, #fef3c7 60%, #fed7aa 100%)",
            }}
          >
            {/* Pill Panggung Mewah */}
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
              🎪 PESTA SEHARI SEMALAM
            </div>

            {/* Card Hajatan */}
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
                TENDA MEGAH MENUTUP GANG SEMPIT
              </div>
              <div style={{ fontSize: "16px", color: "#b45309", marginTop: 4 }}>
                Sound System Menggelegar & Aneka Hidangan Katering Melimpah
              </div>
            </div>

            {/* Jalan Aspal Gang Kampung */}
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

            {/* Tenda Hajatan Gang di Tengah */}
            <div style={{ position: "absolute", bottom: "19%", left: "50%", transform: "translateX(-50%)", zIndex: 5 }}>
              <TendaHajatanKampung2D scale={1.32} />
            </div>

            {/* Tuan Rumah Berbatik Emas Menyapa di Kanan */}
            <div style={{ position: "absolute", bottom: "21%", right: "8%", zIndex: 10 }}>
              <DedaunCharacter role="tuan_rumah" facing="left" scale={1.05} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 5 (1480 - 1855 frames / 49.3 - 61.8s)                        */}
        {/* Di balik senyum: jeratan utang pinjaman & tabungan darurat ludes   */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={375}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #fef8ee 0%, #fee2e2 60%, #fecaca 100%)",
            }}
          >
            {/* Pill Realita Pahit */}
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
              ⚠️ REALITA DI BALIK SENYUM PESTA
            </div>

            {/* Card Nota Utang */}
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
                TABUNGAN LUDES • TERJERAT UTANG PINJAMAN
              </div>
              <div style={{ fontSize: "16px", color: "#b91c1c", marginTop: 4 }}>
                Satu Hari Dipuji Tetangga, Berbulan-bulan Dikejar Cicilan
              </div>
            </div>

            {/* Lantai */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "38%",
                backgroundColor: "#78350f",
                borderTop: "6px solid #451a03",
              }}
            />

            {/* Nota Utang & Buku Tabungan Rp 0 di Tengah */}
            <div style={{ position: "absolute", bottom: "22%", left: "50%", transform: "translateX(-50%)", zIndex: 5 }}>
              <NotaUtangHajatan2D scale={1.35} />
            </div>

            {/* Tuan Rumah Menatap Cemas Kuitansi */}
            <div style={{ position: "absolute", bottom: "21%", left: "10%", zIndex: 10 }}>
              <DedaunCharacter role="tuan_rumah" facing="right" scale={1.05} action="shocked" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 6 (1855 - 2185 frames / 61.8 - 72.8s)                        */}
        {/* Pesta usai, tenda dibongkar, beban cicilan dipikul sendirian dalam sunyi */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={330}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #1e293b 0%, #0f172a 60%, #020617 100%)",
            }}
          >
            {/* Pill Sunyi Malam */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#334155",
                borderRadius: "9999px",
                color: "#94a3b8",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(15, 23, 42, 0.4)",
                zIndex: 20,
              }}
            >
              🌙 KETIKA PESTA BERAKHIR
            </div>

            {/* Card Sunyi */}
            <div
              style={{
                position: "absolute",
                top: 220,
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "rgba(15, 23, 42, 0.85)",
                border: "2px solid #475569",
                borderRadius: "16px",
                padding: "16px 28px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
                zIndex: 10,
              }}
            >
              <div style={{ fontSize: "24px", fontWeight: 900, color: "#f1f5f9" }}>
                BEBAN CICILAN DIPIKUL SENDIRIAN
              </div>
              <div style={{ fontSize: "16px", color: "#94a3b8", marginTop: 4 }}>
                Tenda Dibongkar, Tamu Pulang, Yang Tersisa Hanyalah Sunyi & Tagihan
              </div>
            </div>

            {/* Jalan Aspal Malam Sunyi */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "38%",
                backgroundColor: "#0f172a",
                borderTop: "6px solid #1e293b",
              }}
            />

            {/* Sisa Sampah Piring & Daun Kering di Jalan */}
            <div style={{ position: "absolute", bottom: "22%", left: "50%", transform: "translateX(-50%)", zIndex: 5 }}>
              <div style={{ width: 600, height: 120, position: "relative" }}>
                <rect x="50" y="30" width="40" height="15" rx="3" fill="#64748b" />
                <rect x="180" y="45" width="50" height="12" rx="2" fill="#475569" />
                <rect x="340" y="20" width="35" height="16" rx="4" fill="#64748b" />
                <rect x="490" y="50" width="45" height="14" rx="3" fill="#475569" />
              </div>
            </div>

            {/* Pak Joko / Warga Terduduk Lesu di Tengah Malam */}
            <div style={{ position: "absolute", bottom: "21%", left: "50%", transform: "translateX(-50%)", zIndex: 10 }}>
              <DedaunCharacter role="pekerja_harian" facing="right" scale={1.08} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 7 (2185 - 2450 frames / 72.8 - 81.6s)                        */}
        {/* Makna & Pesan Reflektif Dedaun Sore / Negeri Dongeng               */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={265}>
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
                HAJATAN ITU DOA & RASA SYUKUR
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
                Jangan biarkan rasa "gak enakan" kepada tetangga,
                mengorbankan ketenangan dan masa depan keluarga kita sendiri.
              </div>
            </div>

            {/* Lantai Kayu Hangat */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "38%",
                backgroundColor: "#78350f",
                borderTop: "6px solid #451a03",
              }}
            />

            {/* Keluarga Bersatu di Rumah Hangat */}
            <div style={{ position: "absolute", bottom: "21%", left: "28%", zIndex: 10 }}>
              <DedaunCharacter role="pekerja_harian" facing="right" scale={1.05} action="proud" />
            </div>

            <div style={{ position: "absolute", bottom: "21%", right: "28%", zIndex: 10 }}>
              <DedaunCharacter role="istri_pekerja" facing="left" scale={1.05} action="proud" />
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
