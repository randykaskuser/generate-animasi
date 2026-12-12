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
import subtitlesData from "../content/simulasi-dua-negeri/subtitles.json";

export const DURATION_IN_FRAMES = 3150; // 105.0s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// 1. KOMPONEN EFEK: PARTIKEL DAUN & DEBU SORE GUGUR (KHAS DEDAUN)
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
// 2. VEKTOR 1: DUA NEGERI KEMBAR & TIMBANGAN MODAL IDENTIK (SCENE 1: 0 - 300f)
// ============================================================================
const TwinKingdomsMap2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const coinShine = 1 + Math.sin(frame * 0.15) * 0.08;
  const balanceWobble = Math.sin(frame * 0.05) * 1.5;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.2))",
      }}
    >
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        <defs>
          <linearGradient id="skyValley" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="60%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <linearGradient id="hillA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>

          <linearGradient id="hillB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="100%" stopColor="#166534" />
          </linearGradient>

          <linearGradient id="goldCoin" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#ca8a04" />
          </linearGradient>
        </defs>

        {/* Latar Langit Lembah Hijau */}
        <rect x="20" y="20" width="820" height="380" rx="24" fill="url(#skyValley)" stroke="#94a3b8" strokeWidth="4" />

        {/* Pegunungan Kembar di Kejauhan */}
        <polygon points="120,240 240,110 360,240" fill="#93c5fd" opacity="0.6" />
        <polygon points="500,240 620,110 740,240" fill="#93c5fd" opacity="0.6" />

        {/* Bukit Hijau Subur Kiri (Negeri A) */}
        <path d="M 20 320 Q 220 180 430 310 L 430 400 L 20 400 Z" fill="url(#hillA)" />
        {/* Bukit Hijau Subur Kanan (Negeri B) */}
        <path d="M 840 320 Q 640 180 430 310 L 430 400 L 840 400 Z" fill="url(#hillB)" />

        {/* Sungai Lembah Pembatas Simetris */}
        <path d="M 430 310 Q 420 350 440 400" stroke="#38bdf8" strokeWidth="16" fill="none" opacity="0.85" />
        <path d="M 430 310 Q 420 350 440 400" stroke="#ffffff" strokeWidth="4" fill="none" strokeDasharray="8 6" />

        {/* ================================================================ */}
        {/* KASTIL NEGERI A (KIRI - BIRU ELEGAN)                              */}
        {/* ================================================================ */}
        <g transform="translate(140, 160)">
          <rect x="0" y="40" width="120" height="70" fill="#f8fafc" stroke="#334155" strokeWidth="3" rx="4" />
          <polygon points="0,40 20,40 20,28 35,28 35,40 50,40 50,28 65,28 65,40 85,40 85,28 100,28 100,40 120,40 120,50 0,50" fill="#0284c7" />
          <rect x="35" y="10" width="50" height="40" fill="#e2e8f0" stroke="#334155" strokeWidth="3" />
          <polygon points="30,10 60,-25 90,10" fill="#0369a1" stroke="#0f172a" strokeWidth="2" />
          <line x1="60" y1="-25" x2="60" y2="-50" stroke="#334155" strokeWidth="3" />
          <polygon points="60,-50 95,-40 60,-30" fill="#0284c7" />
          <rect x="-10" y="75" width="140" height="30" rx="8" fill="#0369a1" stroke="#38bdf8" strokeWidth="2" />
          <text x="60" y="96" fill="#ffffff" fontSize="15" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            NEGERI A (JUJUR)
          </text>
        </g>

        {/* ================================================================ */}
        {/* KASTIL NEGERI B (KANAN - MERAH/EMAS IDENTIK)                     */}
        {/* ================================================================ */}
        <g transform="translate(600, 160)">
          <rect x="0" y="40" width="120" height="70" fill="#f8fafc" stroke="#334155" strokeWidth="3" rx="4" />
          <polygon points="0,40 20,40 20,28 35,28 35,40 50,40 50,28 65,28 65,40 85,40 85,28 100,28 100,40 120,40 120,50 0,50" fill="#dc2626" />
          <rect x="35" y="10" width="50" height="40" fill="#e2e8f0" stroke="#334155" strokeWidth="3" />
          <polygon points="30,10 60,-25 90,10" fill="#b91c1c" stroke="#0f172a" strokeWidth="2" />
          <line x1="60" y1="-25" x2="60" y2="-50" stroke="#334155" strokeWidth="3" />
          <polygon points="60,-50 95,-40 60,-30" fill="#dc2626" />
          <rect x="-10" y="75" width="140" height="30" rx="8" fill="#b91c1c" stroke="#f87171" strokeWidth="2" />
          <text x="60" y="96" fill="#ffffff" fontSize="15" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            NEGERI B (KORUP)
          </text>
        </g>

        {/* ================================================================ */}
        {/* TIMBANGAN EMAS NERACA MODAL SEIMBANG DI TENGAH BAWAH             */}
        {/* ================================================================ */}
        <g transform={`translate(430, 480) rotate(${balanceWobble})`}>
          <line x1="0" y1="-70" x2="0" y2="40" stroke="#78350f" strokeWidth="8" strokeLinecap="round" />
          <circle cx="0" cy="-70" r="12" fill="#facc15" stroke="#ca8a04" strokeWidth="3" />
          <line x1="-160" y1="-70" x2="160" y2="-70" stroke="#ca8a04" strokeWidth="6" strokeLinecap="round" />

          {/* Mangkuk Timbangan Kiri (Modal Negeri A) */}
          <line x1="-160" y1="-70" x2="-190" y2="-10" stroke="#ca8a04" strokeWidth="2" />
          <line x1="-160" y1="-70" x2="-130" y2="-10" stroke="#ca8a04" strokeWidth="2" />
          <ellipse cx="-160" cy="-10" rx="45" ry="14" fill="#fef08a" stroke="#ca8a04" strokeWidth="3" />
          <g transform={`translate(-160, -22) scale(${coinShine})`}>
            <circle cx="-16" cy="0" r="14" fill="url(#goldCoin)" stroke="#78350f" strokeWidth="1.5" />
            <circle cx="16" cy="0" r="14" fill="url(#goldCoin)" stroke="#78350f" strokeWidth="1.5" />
            <circle cx="0" cy="-10" r="15" fill="url(#goldCoin)" stroke="#78350f" strokeWidth="1.5" />
          </g>

          {/* Mangkuk Timbangan Kanan (Modal Negeri B) */}
          <line x1="160" y1="-70" x2="130" y2="-10" stroke="#ca8a04" strokeWidth="2" />
          <line x1="160" y1="-70" x2="190" y2="-10" stroke="#ca8a04" strokeWidth="2" />
          <ellipse cx="160" cy="-10" rx="45" ry="14" fill="#fef08a" stroke="#ca8a04" strokeWidth="3" />
          <g transform={`translate(160, -22) scale(${coinShine})`}>
            <circle cx="-16" cy="0" r="14" fill="url(#goldCoin)" stroke="#78350f" strokeWidth="1.5" />
            <circle cx="16" cy="0" r="14" fill="url(#goldCoin)" stroke="#78350f" strokeWidth="1.5" />
            <circle cx="0" cy="-10" r="15" fill="url(#goldCoin)" stroke="#78350f" strokeWidth="1.5" />
          </g>
        </g>

        {/* Papan Keterangan Modal Awal Kas Negara */}
        <rect x="180" y="555" width="500" height="60" rx="14" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
        <text x="430" y="583" fill="#facc15" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
          MODAL AWAL: 100% PERSIS SAMA
        </text>
        <text x="430" y="603" fill="#e2e8f0" fontSize="13" fontWeight="600" textAnchor="middle" fontFamily="Poppins">
          Luas Wilayah, Kekayaan Alam & Kas Anggaran Tidak Ada Bedanya
        </text>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. VEKTOR 2: ATURAN KETAT NEGERI A (PROSEDUR DISIPLIN TANPA JALUR PINTAS)
// (SCENE 2: 300 - 980f)
// ============================================================================
const StrictRulesProcedure2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const queueBob = Math.sin(frame * 0.1) * 3;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 600 * scale,
        filter: "drop-shadow(0 20px 35px rgba(2,132,199,0.25))",
      }}
    >
      <svg viewBox="0 0 860 600" width="100%" height="100%">
        {/* Kantor Pelayanan Publik Negeri A - Bersih & Transparan */}
        <rect x="30" y="70" width="800" height="490" rx="20" fill="#f8fafc" stroke="#0284c7" strokeWidth="5" />
        <rect x="50" y="90" width="760" height="450" rx="14" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="2" />

        {/* Spanduk Header: Aturan Ketat Demi Keselamatan */}
        <rect x="90" y="115" width="680" height="42" rx="8" fill="#0284c7" />
        <text x="430" y="142" fill="#ffffff" fontSize="17" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
          STANDAR RESMI NEGERI A: PROSEDUR KETAT TANPA KOMPROMI
        </text>

        {/* 3 Loket Prosedur Resmi Bertahap */}
        {[
          {
            step: "TAHAP 1: BERKAS & PAJAK",
            desc: "Verifikasi Pajak Transparan",
            badge: "WAJIB LENGKAP ✓",
            color: "#0369a1",
          },
          {
            step: "TAHAP 2: UJI KELAYAKAN",
            desc: "Uji Beban & Ketahanan Gempa",
            badge: "STANDAR TINGGI ✓",
            color: "#0284c7",
          },
          {
            step: "TAHAP 3: SERTIFIKAT RESMI",
            desc: "Tanpa Calo & Bebas Suap",
            badge: "RESMI TERJAMIN ✓",
            color: "#16a34a",
          },
        ].map((loket, idx) => (
          <g key={idx} transform={`translate(${85 + idx * 235}, 180)`}>
            <rect x="0" y="0" width="220" height="230" rx="12" fill="#ffffff" stroke={loket.color} strokeWidth="3" />
            <rect x="10" y="12" width="200" height="32" rx="6" fill={loket.color} />
            <text x="110" y="33" fill="#ffffff" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
              {loket.step}
            </text>
            <text x="110" y="80" fill="#334155" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
              {loket.desc}
            </text>

            {/* Ikon Loket */}
            {idx === 0 && (
              <g transform="translate(85, 105)">
                <rect x="0" y="0" width="50" height="65" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
                <line x1="8" y1="16" x2="42" y2="16" stroke="#0284c7" strokeWidth="2" />
                <line x1="8" y1="28" x2="42" y2="28" stroke="#0284c7" strokeWidth="2" />
                <line x1="8" y1="40" x2="30" y2="40" stroke="#0284c7" strokeWidth="2" />
              </g>
            )}
            {idx === 1 && (
              <g transform="translate(85, 105)">
                {/* Alat Uji Beban Teknis */}
                <rect x="5" y="45" width="40" height="20" rx="3" fill="#64748b" />
                <line x1="25" y1="10" x2="25" y2="45" stroke="#0f172a" strokeWidth="4" />
                <circle cx="25" cy="10" r="10" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
              </g>
            )}
            {idx === 2 && (
              <g transform="translate(85, 105)">
                {/* Sertifikat Bersegel Emas */}
                <rect x="0" y="0" width="50" height="65" rx="4" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
                <circle cx="25" cy="35" r="14" fill="#f59e0b" />
                <polygon points="25,28 28,34 35,34 29,38 31,44 25,40 19,44 21,38 15,34 22,34" fill="#ffffff" />
              </g>
            )}

            <rect x="30" y="185" width="160" height="30" rx="6" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" />
            <text x="110" y="205" fill="#15803d" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
              {loket.badge}
            </text>
          </g>
        ))}

        {/* Garis Antrean Tertib Warga (Merasa Kaku tapi Patuh) */}
        <g transform={`translate(100, 440) translate(0, ${queueBob})`}>
          <rect x="0" y="0" width="660" height="75" rx="10" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
          <rect x="15" y="15" width="160" height="45" rx="6" fill="#fef2f2" stroke="#dc2626" strokeWidth="2" />
          <text x="95" y="35" fill="#dc2626" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            DILARANG UANG PELICIN!
          </text>
          <text x="95" y="50" fill="#7f1d1d" fontSize="9" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
            Semua Wajib Antre Disiplin
          </text>

          <text x="430" y="35" fill="#1e293b" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
            "Awalnya terasa lambat, kaku, dan merepotkan..."
          </text>
          <text x="430" y="55" fill="#0369a1" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
            Tetapi tidak ada bangunan yang roboh atau izin fiktif yang lolos!
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 4. VEKTOR 3: ATURAN LONGGAR NEGERI B (SERBA DIPELICIN DENGAN UANG ROKOK)
// (SCENE 3: 980 - 1660f)
// ============================================================================
const LooseRulesBribedPermits2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const bribeWiggle = Math.sin(frame * 0.15) * 8;
  const stampSlam = Math.min(1, Math.max(0.4, (frame % 45) / 12));

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 600 * scale,
        filter: "drop-shadow(0 20px 35px rgba(220,38,38,0.25))",
      }}
    >
      <svg viewBox="0 0 860 600" width="100%" height="100%">
        {/* Kantor Negeri B - Redup & Penuh Kompromi */}
        <rect x="30" y="70" width="800" height="490" rx="20" fill="#450a0a" stroke="#dc2626" strokeWidth="5" />
        <rect x="50" y="90" width="760" height="450" rx="14" fill="#1c1917" />

        {/* Spanduk Header: Serba Longgar & Dipermudah */}
        <rect x="90" y="115" width="680" height="42" rx="8" fill="#991b1b" />
        <text x="430" y="142" fill="#fef08a" fontSize="17" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
          NEGERI B: PERATURAN LONGGAR & SERBA BISA DIATUR
        </text>

        {/* SISI KIRI: Loket Jalur Belakang Cepat Selesai */}
        <g transform="translate(85, 175)">
          <rect x="0" y="0" width="340" height="250" rx="12" fill="#292524" stroke="#f59e0b" strokeWidth="3" />
          <rect x="15" y="15" width="310" height="34" rx="6" fill="#b45309" />
          <text x="170" y="38" fill="#fef08a" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            LOKET JALUR BELAKANG (EXPRESS)
          </text>

          {/* Coretan Uji Kelayakan & Amdal */}
          <g transform="translate(25, 65)">
            <rect x="0" y="0" width="290" height="34" rx="6" fill="#1c1917" stroke="#44403c" strokeWidth="1.5" />
            <text x="15" y="22" fill="#a8a29e" fontSize="12" fontWeight="700" fontFamily="Poppins">
              Uji Beban & Kelayakan Struktur
            </text>
            <line x1="10" y1="17" x2="280" y2="17" stroke="#ef4444" strokeWidth="4" />
          </g>

          <g transform="translate(25, 110)">
            <rect x="0" y="0" width="290" height="34" rx="6" fill="#1c1917" stroke="#44403c" strokeWidth="1.5" />
            <text x="15" y="22" fill="#a8a29e" fontSize="12" fontWeight="700" fontFamily="Poppins">
              Analisis Dampak Lingkungan (Amdal)
            </text>
            <line x1="10" y1="17" x2="280" y2="17" stroke="#ef4444" strokeWidth="4" />
          </g>

          {/* Stempel Kilat: ACC TANPA UJI */}
          <g transform={`translate(170, 195) scale(${stampSlam})`}>
            <rect x="-110" y="-22" width="220" height="44" rx="8" fill="#ef4444" stroke="#fca5a5" strokeWidth="3" />
            <text x="0" y="6" fill="#ffffff" fontSize="14" fontWeight="900" textAnchor="middle" fontFamily="Poppins" letterSpacing="1">
              ACC KILAT TANPA UJI!
            </text>
          </g>
        </g>

        {/* SISI KANAN: Transaksi Uang Rokok / Pelicin */}
        <g transform="translate(455, 175)">
          <rect x="0" y="0" width="320" height="250" rx="12" fill="#292524" stroke="#ef4444" strokeWidth="3" />
          <rect x="15" y="15" width="290" height="34" rx="6" fill="#7f1d1d" />
          <text x="160" y="38" fill="#fca5a5" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            KUNCI KELANCARAN: UANG PELICIN
          </text>

          {/* Amplop Cokelat Pelicin Wiggle */}
          <g transform={`translate(${160 + bribeWiggle}, 115)`}>
            <rect x="-60" y="-35" width="120" height="70" rx="6" fill="#d97706" stroke="#facc15" strokeWidth="3" />
            <polygon points="-60,-35 0,10 60,-35" fill="#b45309" />
            {/* Segepok Uang Hijau Pelicin */}
            <rect x="-40" y="-50" width="80" height="25" rx="4" fill="#15803d" stroke="#4ade80" strokeWidth="2" />
            <text x="0" y="-33" fill="#ffffff" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
              UANG ROKOK
            </text>
          </g>

          {/* Balon Kata Pembenaran */}
          <rect x="25" y="170" width="270" height="60" rx="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
          <text x="160" y="195" fill="#78350f" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            "ASAL SAMA-SAMA UNTUNG..."
          </text>
          <text x="160" y="215" fill="#b91c1c" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
            Birokrasi Cepat, Hukum Bisa Dinegosiasi
          </text>
        </g>

        {/* Papan Realita Bawah */}
        <g transform="translate(100, 440)">
          <rect x="0" y="0" width="660" height="75" rx="10" fill="#1c1917" stroke="#7f1d1d" strokeWidth="2" />
          <text x="330" y="32" fill="#fef08a" fontSize="14" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
            Rakyat merasa hidup praktis karena semua urusan cepat selesai...
          </text>
          <text x="330" y="55" fill="#f87171" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            Namun standar keamanan runtuh, bom waktu bencana mulai berdetik!
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 5. VEKTOR 4: JALAN PINTAS JADI BENCANA SISTEMIK (SCENE 4: 1660 - 2040f)
// (Truk Overload Lolos Timbangan & Bangunan Tanpa Standar Retak)
// ============================================================================
const OverloadBridgeCollapse2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const truckShake = Math.sin(frame * 0.4) * 3;
  const crackProgress = Math.min(1, (frame % 150) / 40);

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 600 * scale,
        filter: "drop-shadow(0 20px 35px rgba(220,38,38,0.3))",
      }}
    >
      <svg viewBox="0 0 860 600" width="100%" height="100%">
        {/* Latar Langit Kelabu Debu Bencana */}
        <rect x="30" y="70" width="800" height="490" rx="20" fill="#1c1917" stroke="#ef4444" strokeWidth="4" />

        {/* Header: Racun Sistemik Mulai Menggerogoti */}
        <rect x="90" y="105" width="680" height="42" rx="8" fill="#7f1d1d" />
        <text x="430" y="132" fill="#fef08a" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
          KEMUDAHAN SEMU BERUBAH MENJADI RACUN SISTEMIK
        </text>

        {/* ================================================================ */}
        {/* KIRI: POS JEMBATAN TIMBANG JALAN RAYA (DISUAP TRUK OVERLOAD)       */}
        {/* ================================================================ */}
        <g transform="translate(60, 165)">
          <rect x="0" y="0" width="350" height="360" rx="12" fill="#292524" stroke="#78350f" strokeWidth="2" />
          <text x="175" y="30" fill="#fef08a" fontSize="14" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            POS TIMBANGAN JALAN RAYA
          </text>

          {/* Indikator Muatan Truk Merah Bahaya */}
          <rect x="25" y="48" width="300" height="38" rx="6" fill="#450a0a" stroke="#dc2626" strokeWidth="2" />
          <text x="175" y="72" fill="#ef4444" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            BEBAN: 45 TON! (BATAS MAX: 15 TON)
          </text>

          {/* Truk Raksasa Overload Mengguncang */}
          <g transform={`translate(40, ${110 + truckShake})`}>
            {/* Muatan Kayu/Tambang Raksasa Melebihi Kapasitas */}
            <rect x="0" y="0" width="170" height="80" rx="4" fill="#78350f" stroke="#451a03" strokeWidth="2" />
            <polygon points="-10,-25 180,-25 170,0 0,0" fill="#92400e" />
            <text x="85" y="-6" fill="#fef08a" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
              OVERLOAD 300%
            </text>
            {/* Kepala Truk */}
            <rect x="170" y="25" width="60" height="55" rx="6" fill="#0284c7" />
            <circle cx="40" cy="85" r="14" fill="#0f172a" stroke="#475569" strokeWidth="3" />
            <circle cx="130" cy="85" r="14" fill="#0f172a" stroke="#475569" strokeWidth="3" />
            <circle cx="195" cy="85" r="14" fill="#0f172a" stroke="#475569" strokeWidth="3" />
          </g>

          {/* Pos Petugas Menerima Amplop Pelicin */}
          <g transform="translate(230, 210)">
            <rect x="0" y="0" width="95" height="70" rx="6" fill="#0f172a" stroke="#facc15" strokeWidth="2" />
            <rect x="10" y="8" width="30" height="20" fill="#d97706" />
            <text x="47" y="55" fill="#4ade80" fontSize="10" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
              LOLOS SUAP ✓
            </text>
          </g>

          {/* Jalan Aspal Hancur Remuk Akibat Overload */}
          <rect x="15" y="295" width="320" height="45" rx="6" fill="#1c1917" />
          <path d="M 25 315 L 75 330 L 140 310 L 220 330 L 310 315" stroke="#ef4444" strokeWidth="4" fill="none" />
          <text x="175" y="325" fill="#fca5a5" fontSize="11" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
            ASPAL HANCUR TOTAL
          </text>
        </g>

        {/* ================================================================ */}
        {/* KANAN: GEDUNG IZIN BODONG RETAK TERANCAM AMBRUK                   */}
        {/* ================================================================ */}
        <g transform="translate(450, 165)">
          <rect x="0" y="0" width="350" height="360" rx="12" fill="#292524" stroke="#ef4444" strokeWidth="2" />
          <text x="175" y="30" fill="#fca5a5" fontSize="14" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            BANGUNAN TANPA UJI STRUKTUR
          </text>

          {/* Rangka Gedung Miring Retak */}
          <g transform="translate(75, 55)">
            <rect x="0" y="0" width="200" height="220" rx="6" fill="#57534e" stroke="#44403c" strokeWidth="3" />
            {/* Jendela Retak */}
            <rect x="25" y="30" width="40" height="45" fill="#78716c" />
            <rect x="85" y="30" width="40" height="45" fill="#78716c" />
            <rect x="145" y="30" width="40" height="45" fill="#78716c" />

            {/* Retakan Struktural Menjalar Merah Menyala */}
            <path
              d="M 10 180 L 60 120 L 90 140 L 140 70 L 190 20"
              stroke="#ef4444"
              strokeWidth="5"
              fill="none"
              strokeDasharray="250"
              strokeDashoffset={250 * (1 - crackProgress)}
            />

            {/* Pita Kuning Peringatan Bahaya */}
            <rect x="-10" y="160" width="220" height="30" fill="#facc15" stroke="#000" strokeWidth="1.5" transform="rotate(-6 100 175)" />
            <text x="100" y="177" fill="#000000" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="Poppins" transform="rotate(-6 100 175)">
              BAHAYA: RAWAN RUNTUH!
            </text>
          </g>

          <rect x="25" y="295" width="300" height="45" rx="6" fill="#450a0a" stroke="#dc2626" strokeWidth="1.5" />
          <text x="175" y="322" fill="#ffffff" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
            AKIBAT IZIN INSTAN TANPA STANDAR
          </text>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 6. VEKTOR 5: PERBANDINGAN NYATA 20 TAHUN KEMUDIAN (SCENE 5: 2040 - 2720f)
// ============================================================================
const ContrastAfter20Years2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const carDrive = (frame * 5) % 400;

  return (
    <div
      style={{
        position: "relative",
        width: 900 * scale,
        height: 640 * scale,
        filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.3))",
      }}
    >
      <svg viewBox="0 0 900 640" width="100%" height="100%">
        {/* Frame Pembagi Split Screen */}
        <rect x="20" y="20" width="860" height="600" rx="20" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />

        {/* ================================================================ */}
        {/* SISI KIRI (430px): NEGERI A (HASIL ATURAN KETAT: SEJAHTERA & KOKOH)*/}
        {/* ================================================================ */}
        <g transform="translate(30, 30)">
          <clipPath id="clipSideA">
            <rect x="0" y="0" width="415" height="580" rx="14" />
          </clipPath>
          <g clipPath="url(#clipSideA)">
            <rect x="0" y="0" width="415" height="320" fill="#e0f2fe" />
            <ellipse cx="120" cy="80" rx="50" ry="20" fill="#ffffff" opacity="0.9" />
            <ellipse cx="280" cy="110" rx="60" ry="25" fill="#ffffff" opacity="0.9" />

            <rect x="20" y="20" width="240" height="36" rx="8" fill="#0284c7" />
            <text x="140" y="44" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
              NEGERI A: BUAH ATURAN KETAT
            </text>

            {/* Gedung Sekolah & RS Tahan Gempa */}
            <rect x="40" y="140" width="160" height="160" rx="8" fill="#f8fafc" stroke="#334155" strokeWidth="3" />
            <polygon points="30,140 120,80 210,140" fill="#0369a1" />
            <rect x="60" y="160" width="35" height="40" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
            <rect x="125" y="160" width="35" height="40" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />

            {/* Rumah Sakit Publik Modern */}
            <rect x="230" y="160" width="150" height="140" rx="8" fill="#f0fdf4" stroke="#16a34a" strokeWidth="3" />
            <rect x="295" y="180" width="20" height="40" fill="#16a34a" rx="3" />
            <rect x="285" y="190" width="40" height="20" fill="#16a34a" rx="3" />
            <text x="305" y="250" fill="#15803d" fontSize="12" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
              RS AMAN
            </text>

            {/* Jalan Aspal Mulus Bertahan Puluhan Tahun */}
            <rect x="0" y="300" width="415" height="280" fill="#334155" />
            <line x1="0" y1="440" x2="415" y2="440" stroke="#f8fafc" strokeWidth="8" strokeDasharray="30 20" />

            <rect x="30" y="500" width="355" height="55" rx="10" fill="#0f172a" stroke="#22c55e" strokeWidth="2" />
            <text x="207" y="525" fill="#4ade80" fontSize="14" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
              ✓ ASPAL MULUS & GEDUNG KOKOH
            </text>
            <text x="207" y="543" fill="#ffffff" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="Poppins">
              Dulu Dicap Kaku, Kini Warga Hidup Damai
            </text>
          </g>
        </g>

        {/* Garis Pembatas Emas */}
        <line x1="450" y1="20" x2="450" y2="620" stroke="#facc15" strokeWidth="6" />

        {/* ================================================================ */}
        {/* SISI KANAN (430px): NEGERI B (BUAH SERBA DIPELICIN: AMBRUK & RUSAK)*/}
        {/* ================================================================ */}
        <g transform="translate(455, 30)">
          <clipPath id="clipSideB">
            <rect x="0" y="0" width="415" height="580" rx="14" />
          </clipPath>
          <g clipPath="url(#clipSideB)">
            <rect x="0" y="0" width="415" height="320" fill="#78716c" />

            <rect x="20" y="20" width="240" height="36" rx="8" fill="#dc2626" />
            <text x="140" y="44" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
              NEGERI B: BUAH SERBA DIPELICIN
            </text>

            {/* Jembatan Ambruk Terbelah Dua */}
            <g transform="translate(40, 140)">
              {/* Tiang Jembatan Patah */}
              <polygon points="0,50 140,50 120,110 0,110" fill="#44403c" />
              <polygon points="200,50 330,50 330,110 220,110" fill="#44403c" />
              {/* Bagian Tengah Amblas Jatuh ke Bawah */}
              <polygon points="120,80 200,120 180,140 100,100" fill="#b91c1c" />
              <text x="165" y="105" fill="#fef08a" fontSize="12" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
                JEMBATAN AMBRUK!
              </text>
            </g>

            {/* Jalan Hancur Berlubang Kubangan Lumpur */}
            <rect x="0" y="300" width="415" height="280" fill="#57534e" />
            <ellipse cx="140" cy="400" rx="60" ry="24" fill="#292524" stroke="#dc2626" strokeWidth="2" />
            <ellipse cx="140" cy="402" rx="45" ry="16" fill="#78350f" />
            <ellipse cx="320" cy="460" rx="50" ry="20" fill="#292524" stroke="#dc2626" strokeWidth="2" />

            {/* Mobil Pejabat Mencipratkan Lumpur */}
            <g transform={`translate(${carDrive - 100}, 340)`}>
              <rect x="0" y="15" width="120" height="40" rx="8" fill="#000000" stroke="#ca8a04" strokeWidth="2" />
              <polygon points="25,15 45,-5 95,-5 105,15" fill="#1e293b" />
              <circle cx="30" cy="55" r="14" fill="#334155" stroke="#facc15" strokeWidth="3" />
              <circle cx="95" cy="55" r="14" fill="#334155" stroke="#facc15" strokeWidth="3" />
              <circle cx="-15" cy="50" r="6" fill="#78350f" />
            </g>

            <rect x="30" y="500" width="355" height="55" rx="10" fill="#450a0a" stroke="#ef4444" strokeWidth="2" />
            <text x="207" y="525" fill="#fca5a5" fontSize="14" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
              ⚠️ JEMBATAN AMBRUK & JALAN HANCUR
            </text>
            <text x="207" y="543" fill="#ffffff" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="Poppins">
              Dulu Dipermudah, Kini Rakyat Ketakutan
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 7. VEKTOR 6: REFLEKSI FILOSOFIS & INTEGRITAS (SCENE 6: 2720 - 3150f)
// ============================================================================
const IntegrityReflection2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const auraPulse = 1 + Math.sin(frame * 0.08) * 0.06;

  return (
    <div
      style={{
        position: "relative",
        width: 860 * scale,
        height: 600 * scale,
        filter: "drop-shadow(0 20px 35px rgba(245,158,11,0.3))",
      }}
    >
      <svg viewBox="0 0 860 600" width="100%" height="100%">
        {/* Latar Senja Emas Hangat Khas Dedaun */}
        <rect x="30" y="80" width="800" height="480" rx="24" fill="#fef3c7" stroke="#b45309" strokeWidth="5" />
        <rect x="50" y="100" width="760" height="440" rx="16" fill="#fffbeb" />

        {/* Siluet Dua Kerajaan di Ufuk Senja */}
        <path d="M 60 380 Q 240 280 430 360 Q 620 280 800 380 L 800 460 L 60 460 Z" fill="#fed7aa" opacity="0.6" />

        {/* Lencana Emas Integritas di Tengah Atas */}
        <g transform={`translate(430, 210) scale(${auraPulse})`}>
          <circle cx="0" cy="0" r="75" fill="#fef08a" opacity="0.4" />
          <circle cx="0" cy="0" r="55" fill="#fde047" opacity="0.6" />
          <path
            d="M 0 -45 L 38 -20 L 38 15 C 38 40 0 52 0 52 C 0 52 -38 40 -38 15 L -38 -20 Z"
            fill="#d97706"
            stroke="#78350f"
            strokeWidth="4"
          />
          <line x1="0" y1="-25" x2="0" y2="25" stroke="#ffffff" strokeWidth="3" />
          <line x1="-22" y1="-12" x2="22" y2="-12" stroke="#ffffff" strokeWidth="3" />
          <polygon points="-22,-12 -28,5 -16,5" fill="#fef08a" />
          <polygon points="22,-12 16,5 28,5" fill="#fef08a" />
        </g>

        {/* Kartu Pesan Renungan Moral Utama */}
        <rect x="90" y="300" width="680" height="200" rx="16" fill="#78350f" stroke="#f59e0b" strokeWidth="3" />
        <text x="430" y="338" fill="#fef08a" fontSize="21" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
          RENUNGAN SEBUAH BANGSA
        </text>
        <text x="430" y="375" fill="#ffffff" fontSize="15" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
          Aturan yang ketat dan jujur mungkin terasa melelahkan di awal,
        </text>
        <text x="430" y="405" fill="#fde68a" fontSize="16" fontWeight="800" textAnchor="middle" fontFamily="Poppins">
          namun ia menjaga keselamatan dan peradaban masa depan.
        </text>
        <text x="430" y="445" fill="#fca5a5" fontSize="15" fontWeight="700" textAnchor="middle" fontFamily="Poppins">
          Sementara kemudahan lewat uang pelicin,
        </text>
        <text x="430" y="475" fill="#ffffff" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
          adalah jebakan manis yang menghancurkan negeri kita sendiri.
        </text>
      </svg>
    </div>
  );
};

// ============================================================================
// MAIN COMPOSITION: SIMULASI DUA NEGERI EXPLAINER (GAYA DEDAUN SORE)
// ============================================================================
export const SimulasiDuaNegeriExplainer: React.FC = () => {
  return (
    <AbsoluteFill
      style={{ backgroundColor: "#fdf8ee", overflow: "hidden" }}
      durationInFrames={DURATION_IN_FRAMES}
    >
      {/* 1. Voiceover Narasi Audio (Edge-TTS ArdiNeural -6% Tempo Tenang & Reflektif) */}
      <Audio src={staticFile("audio/simulasi_dua_negeri_narasi.mp3")} volume={1.0} />

      {/* 2. Suasana Partikel Daun Gugur Emas Khas Dedaun */}
      <DedaunAtmosphere leafCount={9} />

      {/* 3. Urutan 6 Adegan Narasi (Total 3150 frames = 105.0 detik @ 30 FPS) */}
      <Series>
        {/* ================================================================== */}
        {/* SCENE 1 (0 - 300 frames / 0 - 10.0s)                               */}
        {/* Prolog: Lembah subur dua negeri kembar dengan modal identik        */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={300}>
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
                backgroundColor: "#0284c7",
                borderRadius: "9999px",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(2, 132, 199, 0.3)",
                zIndex: 20,
              }}
            >
              ⚖️ EKSPERIMEN MORAL & EKONOMI
            </div>

            {/* Header Judul Utama */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#ffffff",
                border: "3px solid #0284c7",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontSize: "30px",
                  fontWeight: 900,
                  color: "#0369a1",
                  fontFamily: "Poppins",
                }}
              >
                DUA NEGERI DENGAN MODAL SAMA
              </div>
              <div
                style={{
                  fontSize: "16px",
                  color: "#475569",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                Kekayaan Alam & Anggaran Persis Sama, Tapi Nasib Berbeda!
              </div>
            </div>

            {/* Ilustrasi Vektor Peta Lembah & Timbangan Seimbang */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <TwinKingdomsMap2D scale={0.96} />
            </div>

            {/* Lantai / Tanah Lembah Hijau */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#166534",
                borderTop: "6px solid #14532d",
                zIndex: 5,
              }}
            />

            {/* Karakter Warga Menatap Takjub di Bawah */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="rakyat_jelata" facing="right" scale={0.92} action="idle" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pekerja_harian" facing="left" scale={0.92} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 2 (300 - 980 frames / 10.0 - 32.7s)                          */}
        {/* Negeri A: Aturan Sangat Ketat, Uji Kelayakan, Prosedur Disiplin     */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={680}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #f0fdf4 0%, #dcfce7 60%, #bbf7d0 100%)",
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
                backgroundColor: "#15803d",
                borderRadius: "9999px",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(21, 128, 61, 0.3)",
                zIndex: 20,
              }}
            >
              🛡️ NEGERI A: PERATURAN SANGAT KETAT
            </div>

            {/* Header Deskripsi Negeri A */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#ffffff",
                border: "3px solid #16a34a",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 900,
                  color: "#15803d",
                  fontFamily: "Poppins",
                }}
              >
                SEMUA URUSAN LEWAT PROSEDUR RESMI
              </div>
              <div
                style={{
                  fontSize: "15px",
                  color: "#166534",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                Tanpa Jalur Pintas, Wajib Uji Kelayakan & Antre Tertib
              </div>
            </div>

            {/* Ilustrasi Prosedur Ketat & Disiplin */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <StrictRulesProcedure2D scale={0.96} />
            </div>

            {/* Lantai Marmer Biru Kantor Kas */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#075985",
                borderTop: "6px solid #0284c7",
                zIndex: 5,
              }}
            />

            {/* Pejabat Jujur Bersikap Tegas di Bawah */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pejabat" facing="right" scale={0.95} action="proud" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="rakyat_jelata" facing="left" scale={0.92} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 3 (980 - 1660 frames / 32.7 - 55.3s)                         */}
        {/* Negeri B: Aturan Longgar, Serba Dipermudah / Dipelicin Uang Rokok   */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={680}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #fef2f2 0%, #fee2e2 60%, #fca5a5 100%)",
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
                backgroundColor: "#b91c1c",
                borderRadius: "9999px",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(185, 28, 28, 0.3)",
                zIndex: 20,
              }}
            >
              ⚠️ NEGERI B: PERATURAN SERBA LONGGAR
            </div>

            {/* Header Deskripsi Negeri B */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#ffffff",
                border: "3px solid #dc2626",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 900,
                  color: "#991b1b",
                  fontFamily: "Poppins",
                }}
              >
                SEGALA URUSAN RAKYAT DIPELICIN
              </div>
              <div
                style={{
                  fontSize: "15px",
                  color: "#7f1d1d",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                Izin Cepat Tanpa Syarat Rumit, Asal Ada Uang Rokok
              </div>
            </div>

            {/* Ilustrasi Jalur Belakang & Uang Pelicin */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <LooseRulesBribedPermits2D scale={0.96} />
            </div>

            {/* Lantai Karpet Merah Birokrasi Gelap */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#450a0a",
                borderTop: "6px solid #991b1b",
                zIndex: 5,
              }}
            />

            {/* Pejabat Korup Tertawa & Warga Santai Merasa Praktis */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pejabat" facing="right" scale={0.95} action="laugh" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pekerja_harian" facing="left" scale={0.92} action="proud" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 4 (1660 - 2040 frames / 55.3 - 68.0s)                        */}
        {/* Bencana Sistemik: Truk Overload Suap Pos Timbangan & Gedung Retak  */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={380}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #f8fafc 0%, #e2e8f0 60%, #cbd5e1 100%)",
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
                backgroundColor: "#475569",
                borderRadius: "9999px",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(71, 85, 105, 0.3)",
                zIndex: 20,
              }}
            >
              💥 DAMPAK JALUR PINTAS
            </div>

            {/* Header Deskripsi Bencana Sistemik */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#ffffff",
                border: "3px solid #64748b",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 900,
                  color: "#1e293b",
                  fontFamily: "Poppins",
                }}
              >
                KEMUDAHAN SEMU JADI BENCANA
              </div>
              <div
                style={{
                  fontSize: "15px",
                  color: "#475569",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                Gedung Rapuh Berdiri, Truk Overload Bebas Melintas Suap Pos
              </div>
            </div>

            {/* Ilustrasi Truk Overload & Gedung Retak */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <OverloadBridgeCollapse2D scale={0.96} />
            </div>

            {/* Lantai Baja Ruang Kontrol */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#1e293b",
                borderTop: "6px solid #475569",
                zIndex: 5,
              }}
            />

            {/* Warga Kaget Menatap Bahaya Bencana */}
            <div style={{ position: "absolute", bottom: "22%", left: "15%", zIndex: 15 }}>
              <DedaunCharacter role="sarjana" facing="right" scale={0.92} action="shocked" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "15%", zIndex: 15 }}>
              <DedaunCharacter role="pekerja_harian" facing="left" scale={0.92} action="shocked" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 5 (2040 - 2720 frames / 68.0 - 90.7s)                        */}
        {/* Hasil Nyata 20 Tahun Kemudian: Bumi vs Langit                      */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={680}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #fefce8 0%, #fef9c3 60%, #fef08a 100%)",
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
                backgroundColor: "#ca8a04",
                borderRadius: "9999px",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(202, 138, 4, 0.3)",
                zIndex: 20,
              }}
            >
              🌍 20 TAHUN KEMUDIAN: BUMI VS LANGIT
            </div>

            {/* Header Hasil Nyata */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#ffffff",
                border: "3px solid #eab308",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 900,
                  color: "#854d0e",
                  fontFamily: "Poppins",
                }}
              >
                BUAH DISIPLIN KETAT VS BUAH PELICIN
              </div>
              <div
                style={{
                  fontSize: "15px",
                  color: "#713f12",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                Negeri A Damai & Kokoh, Negeri B Jembatan Ambruk & Penuh Ketakutan
              </div>
            </div>

            {/* Ilustrasi Split Screen 20 Tahun Kemudian */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <ContrastAfter20Years2D scale={0.96} />
            </div>

            {/* Lantai Split Screen Bawah */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#1e293b",
                borderTop: "6px solid #facc15",
                zIndex: 5,
              }}
            />

            {/* Warga Sejahtera di Kiri vs Warga Terbebani di Kanan */}
            <div style={{ position: "absolute", bottom: "22%", left: "10%", zIndex: 15 }}>
              <DedaunCharacter role="istri_pekerja" facing="right" scale={0.92} action="proud" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "10%", zIndex: 15 }}>
              <DedaunCharacter role="pekerja_harian" facing="left" scale={0.92} action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 6 (2720 - 3150 frames / 90.7 - 105.0s)                       */}
        {/* Epilog & Renungan Moral: Integritas Adalah Jiwa Bangsa             */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={430}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #fef3c7 0%, #fed7aa 50%, #fcd34d 100%)",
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
              ✨ REFLEKSI & PESAN MORAL
            </div>

            {/* Header Kesimpulan Jiwa Bangsa */}
            <div
              style={{
                position: "absolute",
                top: 190,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#ffffff",
                border: "3px solid #b45309",
                borderRadius: "16px",
                padding: "16px 20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 900,
                  color: "#78350f",
                  fontFamily: "Poppins",
                }}
              >
                KEMUDAHAN SEMU ADALAH RACUN
              </div>
              <div
                style={{
                  fontSize: "15px",
                  color: "#92400e",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                Aturan Ketat Menjaga Masa Depan, Uang Pelicin Menghancurkan Peradaban
              </div>
            </div>

            {/* Ilustrasi Refleksi Lencana Integritas */}
            <div
              style={{
                position: "absolute",
                top: "16%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <IntegrityReflection2D scale={0.96} />
            </div>

            {/* Lantai Kayu Senja Hangat */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "22%",
                backgroundColor: "#78350f",
                borderTop: "6px solid #451a03",
                zIndex: 5,
              }}
            />

            {/* Tokoh Rakyat & Generasi Masa Depan Menatap Bersama */}
            <div style={{ position: "absolute", bottom: "22%", left: "18%", zIndex: 15 }}>
              <DedaunCharacter role="rakyat_jelata" facing="right" scale={0.92} action="proud" />
            </div>
            <div style={{ position: "absolute", bottom: "22%", right: "18%", zIndex: 15 }}>
              <DedaunCharacter role="sarjana" facing="left" scale={0.92} action="proud" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>
      </Series>

      {/* 4. Subtitle Hangat Dedaun Sore di Sepertiga Bawah (Zona Aman Lantai) */}
      <DedaunSubtitle words={SUBTITLE_WORDS} top="89%" fontSize={46} />

      {/* 5. Watermark Kapsul Pojok Kanan Atas Preset Negeri Dongeng */}
      <Watermark preset="negeri_dongeng" />
    </AbsoluteFill>
  );
};
