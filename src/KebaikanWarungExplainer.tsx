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
import subtitlesData from "../content/kebaikan-warung-makan/subtitles.json";

export const DURATION_IN_FRAMES = 2700; // 90.0s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// 1. KOMPONEN VEKTOR: ETALASE KACA WARTEG SEDERHANA & LAMPU BOHLAM HANGAT
// ============================================================================
const EtalaseWarteg2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const lightPulse = 1 + Math.sin(frame * 0.08) * 0.04;

  return (
    <div
      style={{
        position: "relative",
        width: 680 * scale,
        height: 520 * scale,
        filter: "drop-shadow(0 15px 30px rgba(0,0,0,0.3))",
      }}
    >
      <svg viewBox="0 0 680 520" width="100%" height="100%">
        {/* Lampu Bohlam Gantung Kuning Hangat */}
        <line x1="340" y1="0" x2="340" y2="90" stroke="#475569" strokeWidth="4" />
        <ellipse cx="340" cy="95" rx="16" ry="10" fill="#334155" />
        <circle cx="340" cy="115" r="22" fill="#fef08a" stroke="#facc15" strokeWidth="3" />
        {/* Pendaran Cahaya Bohlam */}
        <circle
          cx="340"
          cy="120"
          r="140"
          fill="url(#warmGlow)"
          opacity={0.55 * lightPulse}
        />

        <defs>
          <radialGradient id="warmGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Tenda Kanopi Warteg Garis-Garis Hijau & Kuning */}
        <path d="M 20 120 L 660 120 L 630 50 L 50 50 Z" fill="#15803d" stroke="#14532d" strokeWidth="4" />
        {[100, 180, 260, 340, 420, 500, 580].map((tx, idx) => (
          <path key={idx} d={`M ${tx} 120 L ${tx + 40} 120 L ${tx + 30} 50 L ${tx - 10} 50 Z`} fill="#facc15" />
        ))}

        {/* Rangka Etalase Kaca Aluminium */}
        <rect x="40" y="120" width="600" height="260" fill="rgba(240, 249, 255, 0.45)" stroke="#334155" strokeWidth="6" rx="8" />
        <line x1="40" y1="240" x2="640" y2="240" stroke="#334155" strokeWidth="5" />
        <line x1="340" y1="120" x2="340" y2="380" stroke="#334155" strokeWidth="4" />

        {/* Piring Lauk di Rak Atas */}
        {/* Piring 1: Tempe Goreng Kuning */}
        <ellipse cx="140" cy="235" rx="65" ry="16" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
        <rect x="95" y="210" width="40" height="18" fill="#d97706" rx="3" transform="rotate(-8 115 219)" />
        <rect x="135" y="212" width="42" height="18" fill="#b45309" rx="3" transform="rotate(6 156 221)" />

        {/* Piring 2: Telur Dadar Tebal */}
        <ellipse cx="270" cy="235" rx="55" ry="15" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
        <ellipse cx="270" cy="228" rx="42" ry="12" fill="#f59e0b" stroke="#d97706" strokeWidth="2" />
        <circle cx="260" cy="226" r="3" fill="#15803d" />
        <circle cx="280" cy="228" r="3" fill="#dc2626" />

        {/* Piring 3: Mangkuk Sayur Lodeh/Sop */}
        <ellipse cx="440" cy="235" rx="65" ry="18" fill="#e2e8f0" stroke="#64748b" strokeWidth="3" />
        <ellipse cx="440" cy="230" rx="58" ry="14" fill="#fef08a" />
        <circle cx="420" cy="228" r="8" fill="#84cc16" />
        <circle cx="455" cy="230" r="7" fill="#ea580c" />

        {/* Piring 4: Sambal Merah Ulek */}
        <ellipse cx="560" cy="235" rx="45" ry="14" fill="#1e293b" />
        <ellipse cx="560" cy="232" rx="38" ry="10" fill="#dc2626" />

        {/* Bagian Bawah Meja Etalase Kayu Cokelat */}
        <rect x="30" y="380" width="620" height="120" fill="#78350f" stroke="#451a03" strokeWidth="5" rx="6" />
        <rect x="50" y="400" width="580" height="30" fill="#92400e" rx="4" />
        {/* Spanduk Tulisan WARUNG MAKAN SEDERHANA */}
        <rect x="120" y="445" width="440" height="42" fill="#fef3c7" stroke="#b45309" strokeWidth="3" rx="6" />
        <text x="340" y="473" fill="#78350f" fontSize="20" fontWeight="900" textAnchor="middle" fontFamily="Poppins">
          WARUNG MAKAN SEDERHANA
        </text>
      </svg>
    </div>
  );
};

// ============================================================================
// 2. KOMPONEN VEKTOR: MEJA MAKAN WARTEG, PIRING NASI TELUR TEMPE & TEH PANAS
// ============================================================================
const MejaMakanWarteg2D: React.FC<{ scale?: number; showTears?: boolean }> = ({
  scale = 1.0,
  showTears = false,
}) => {
  const frame = useCurrentFrame();
  const steamY = (frame % 30) * 1.2;
  const tearDrop = (frame % 45) * 1.5;

  return (
    <div
      style={{
        position: "relative",
        width: 720 * scale,
        height: 480 * scale,
        filter: "drop-shadow(0 15px 25px rgba(0,0,0,0.25))",
      }}
    >
      <svg viewBox="0 0 720 480" width="100%" height="100%">
        {/* Meja Kayu Panjang Warteg */}
        <rect x="20" y="240" width="680" height="200" fill="#a16207" stroke="#713f12" strokeWidth="6" rx="8" />
        <rect x="10" y="220" width="700" height="35" fill="#ca8a04" rx="6" />

        {/* 1. SEPIRING NASI HANGAT + TELUR DADAR TEBAL + TEMPE + KUAH GULAI */}
        <g transform="translate(140, 110)">
          {/* Piring Putih Melamin */}
          <ellipse cx="140" cy="140" rx="110" ry="32" fill="#ffffff" stroke="#cbd5e1" strokeWidth="3" />
          {/* Gundukan Nasi Putih Pulen */}
          <ellipse cx="130" cy="125" rx="80" ry="24" fill="#f8fafc" />
          <ellipse cx="130" cy="115" rx="65" ry="20" fill="#ffffff" />

          {/* Kuah Gulai/Kari Kuning Melimpah */}
          <path d="M 70 135 Q 130 155 190 135 Q 160 145 100 145 Z" fill="#eab308" opacity={0.85} />

          {/* Telur Dadar Tebal Keemasan */}
          <ellipse cx="165" cy="115" rx="42" ry="18" fill="#f59e0b" stroke="#d97706" strokeWidth="2" transform="rotate(-12 165 115)" />
          <circle cx="155" cy="114" r="3" fill="#166534" />
          <circle cx="172" cy="116" r="3" fill="#dc2626" />

          {/* 2 Potong Tempe Goreng Hangat */}
          <rect x="75" y="105" width="38" height="22" fill="#b45309" stroke="#78350f" strokeWidth="2" rx="3" transform="rotate(15 94 116)" />
          <rect x="90" y="112" width="36" height="20" fill="#d97706" stroke="#78350f" strokeWidth="2" rx="3" transform="rotate(-8 108 122)" />

          {/* Sendok Makan Stainless */}
          <ellipse cx="230" cy="140" rx="18" ry="8" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" transform="rotate(25 230 140)" />
          <rect x="238" y="142" width="40" height="6" fill="#94a3b8" rx="2" transform="rotate(25 258 145)" />

          {/* Kepulan Uap Panas Makanan */}
          <path
            d={`M 120 ${100 - steamY} Q 130 ${80 - steamY} 125 ${60 - steamY}`}
            stroke="rgba(255,255,255,0.7)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d={`M 150 ${105 - steamY} Q 160 ${85 - steamY} 155 ${65 - steamY}`}
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        </g>

        {/* 2. GELAS TEH MANIS PANAS KHAS WARTEG */}
        <g transform="translate(450, 130)">
          {/* Badan Gelas Kaca Belimbing */}
          <path d="M 30 50 L 80 50 L 72 130 L 38 130 Z" fill="rgba(254, 240, 138, 0.4)" stroke="#94a3b8" strokeWidth="3" rx="4" />
          {/* Air Teh Cokelat Manis */}
          <path d="M 33 65 L 77 65 L 70 126 L 40 126 Z" fill="#b45309" opacity={0.88} />
          {/* Tatakan Piring Kecil Gelas */}
          <ellipse cx="55" cy="132" rx="35" ry="8" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
          {/* Sendok Teh Menjulang */}
          <line x1="55" y1="35" x2="52" y2="120" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
          {/* Uap Teh Hangat */}
          <path
            d={`M 55 ${45 - steamY} Q 62 ${30 - steamY} 58 ${15 - steamY}`}
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
        </g>

        {/* 3. KALENG KRUPUK PUTIH JADUL WARTEG (Sisi Kanan) */}
        <g transform="translate(560, 80)">
          <rect x="20" y="40" width="90" height="140" fill="#0284c7" stroke="#0369a1" strokeWidth="4" rx="8" />
          {/* Tutup Kaleng Bundar */}
          <ellipse cx="65" cy="40" rx="35" ry="12" fill="#38bdf8" stroke="#0284c7" strokeWidth="3" />
          {/* Kaca Kaleng Krupuk */}
          <circle cx="65" cy="105" r="28" fill="rgba(255,255,255,0.6)" stroke="#0284c7" strokeWidth="3" />
          <circle cx="62" cy="100" r="14" fill="#ffffff" opacity={0.8} />
          <circle cx="70" cy="112" r="12" fill="#ffffff" opacity={0.8} />
        </g>

        {/* Tetesan Air Mata Haru di Atas Meja (Jika showTears = true) */}
        {showTears && (
          <g transform="translate(220, 240)">
            <ellipse cx="40" cy={30 + tearDrop * 0.4} rx="6" ry="4" fill="#38bdf8" opacity={0.7} />
            <circle cx="60" cy="35" r="5" fill="#38bdf8" opacity={0.5} />
          </g>
        )}
      </svg>
    </div>
  );
};

// ============================================================================
// KOMPOSISI UTAMA: KEBAIKAN DI MEJA WARUNG MAKAN (DEDAUN SORE)
// ============================================================================
export const KebaikanWarungExplainer: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fef8ee", // Storybook warm parchment
        fontFamily: "Poppins, sans-serif",
      }}
    >
      {/* 1. Voiceover Audio Narasi */}
      <Audio src={staticFile("audio/kebaikan_warung_narasi.mp3")} />

      {/* 2. Rangkaian Adegan Visual (Series 6 Sequences) */}
      <Series>
        {/* ================================================================== */}
        {/* SCENE 1 (0 - 450 frames / 0.0 - 15.0s)                             */}
        {/* Bayu menatap etalase warteg, menggenggam uang 2000 & koin di saku   */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={450}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #1e293b 0%, #334155 50%, #475569 100%)",
            }}
          >
            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 24px",
                backgroundColor: "rgba(254, 240, 138, 0.95)",
                border: "2px solid #ca8a04",
                borderRadius: "9999px",
                boxShadow: "0 4px 14px rgba(202, 138, 4, 0.25)",
                zIndex: 20,
              }}
            >
              <span style={{ fontSize: "16px", fontWeight: 800, color: "#854d0e", letterSpacing: "1px" }}>
                REALITA NEGERI KITA 🍲
              </span>
            </div>

            {/* Banner Suasana Malam Kota */}
            <div
              style={{
                position: "absolute",
                top: 220,
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "rgba(15, 23, 42, 0.85)",
                border: "2px solid #fdba74",
                borderRadius: "16px",
                padding: "14px 28px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
                zIndex: 10,
              }}
            >
              <div style={{ fontSize: "24px", fontWeight: 900, color: "#fef08a" }}>
                MALAM DINGIN DI SUDUT KOTA
              </div>
              <div style={{ fontSize: "16px", color: "#e2e8f0", marginTop: "4px" }}>
                Saku Celana: Uang 2 Ribu Kumal & 2 Keping Koin
              </div>
            </div>

            {/* Trotoar Jalan Dingin */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "32%",
                backgroundColor: "#1e293b",
                borderTop: "6px solid #334155",
              }}
            />

            {/* Etalase Warteg di Kiri */}
            <div style={{ position: "absolute", bottom: "16%", left: "-40px" }}>
              <EtalaseWarteg2D scale={1.05} />
            </div>

            {/* Bayu Menatap Etalase dari Luar */}
            <div style={{ position: "absolute", bottom: "12%", right: "12%" }}>
              <DedaunCharacter role="perantau" scale={1.12} facing="left" action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 2 (450 - 920 frames / 15.0 - 30.6s)                          */}
        {/* Berbisik menahan malu: nasi + kuah seadanya, duduk menunduk lapar  */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={470}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #fef3c7 0%, #fed7aa 60%, #fdba74 100%)",
            }}
          >
            {/* Box Ucapan Pemuda Ragu */}
            <div
              style={{
                position: "absolute",
                top: 220,
                left: "50%",
                transform: "translateX(-50%)",
                width: "86%",
                backgroundColor: "#ffffff",
                border: "3px solid #f97316",
                borderRadius: "20px",
                padding: "20px 24px",
                boxShadow: "0 10px 25px rgba(249, 115, 22, 0.2)",
                zIndex: 15,
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "20px", fontWeight: 800, color: "#ea580c" }}>
                &quot;Bu... nasi putih sama kuah sayur aja ya...&quot;
              </div>
              <div style={{ fontSize: "16px", color: "#78716c", marginTop: "6px" }}>
                Menahan lapar seharian setelah lelah mencari pekerjaan
              </div>
            </div>

            {/* Lantai Warteg */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "30%",
                backgroundColor: "#78350f",
                borderTop: "6px solid #451a03",
              }}
            />

            {/* Meja Warteg Panjang */}
            <div style={{ position: "absolute", bottom: "12%", left: "50%", transform: "translateX(-50%)" }}>
              <MejaMakanWarteg2D scale={1.1} />
            </div>

            {/* Bayu Duduk Menunduk Lelah di Kiri */}
            <div style={{ position: "absolute", bottom: "16%", left: "14%" }}>
              <DedaunCharacter role="perantau" scale={1.08} facing="right" action="idle" />
            </div>

            {/* Ibu Warung Mendengarkan dari Kanan */}
            <div style={{ position: "absolute", bottom: "16%", right: "12%" }}>
              <DedaunCharacter role="ibu_warung" scale={1.08} facing="left" action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 3 (920 - 1380 frames / 30.6 - 46.0s)                         */}
        {/* Ibu warung peka: sepiring nasi telur dadar tebal, tempe & teh manis */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={460}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #fef8ee 0%, #fef3c7 60%, #fed7aa 100%)",
            }}
          >
            {/* Pill Kehangatan Hati */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "#16a34a",
                borderRadius: "9999px",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(22, 163, 74, 0.3)",
                zIndex: 20,
              }}
            >
              💚 KEBAIKAN TANPA DIMINTA
            </div>

            {/* Card Piring Penuh Berkah */}
            <div
              style={{
                position: "absolute",
                top: 220,
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#ffffff",
                border: "2px solid #84cc16",
                borderRadius: "16px",
                padding: "16px 28px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(132, 204, 22, 0.2)",
                zIndex: 10,
              }}
            >
              <div style={{ fontSize: "24px", fontWeight: 900, color: "#4d7c0f" }}>
                TELUR DADAR TEBAL & TEH MANIS HANGAT
              </div>
              <div style={{ fontSize: "16px", color: "#65a30d" }}>
                Tambahan Gratis dari Ketulusan Ibu Warung
              </div>
            </div>

            {/* Lantai */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "32%",
                backgroundColor: "#78350f",
                borderTop: "6px solid #451a03",
              }}
            />

            {/* Meja Warteg dengan Makanan Berasap Hangat */}
            <div style={{ position: "absolute", bottom: "14%", left: "50%", transform: "translateX(-50%)" }}>
              <MejaMakanWarteg2D scale={1.25} />
            </div>

            {/* Ibu Warung Tersenyum Hangat Menyodorkan */}
            <div style={{ position: "absolute", bottom: "18%", right: "8%" }}>
              <DedaunCharacter role="ibu_warung" scale={1.1} facing="left" action="proud" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 4 (1380 - 1820 frames / 46.0 - 60.6s)                        */}
        {/* Bayu panik hendak menolak, sang ibu mengusap pundak menenangkan    */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={440}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #fef3c7 0%, #ffedd5 60%, #fed7aa 100%)",
            }}
          >
            {/* Dialog Menyejukkan Sang Ibu */}
            <div
              style={{
                position: "absolute",
                top: 220,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "#ffffff",
                border: "3px solid #b45309",
                borderRadius: "20px",
                padding: "22px 28px",
                textAlign: "center",
                boxShadow: "0 10px 25px rgba(180, 83, 9, 0.2)",
                zIndex: 15,
              }}
            >
              <div style={{ fontSize: "22px", fontWeight: 900, color: "#92400e", lineHeight: "1.4" }}>
                &quot;Makan yang kenyang ya le. Anak muda di perantauan harus kuat, rezeki besok sudah ada yang mengatur.&quot;
              </div>
              <div style={{ fontSize: "16px", color: "#78350f", marginTop: "8px" }}>
                Kalimat sederhana yang menjadi obat bagi jiwa yang lelah
              </div>
            </div>

            {/* Lantai */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "32%",
                backgroundColor: "#78350f",
                borderTop: "6px solid #451a03",
              }}
            />

            {/* Dua Tokoh Saling Berhadapan di Dekat Meja */}
            <div style={{ position: "absolute", bottom: "16%", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "100px", alignItems: "flex-end" }}>
              <DedaunCharacter role="perantau" scale={1.12} facing="right" action="shocked" />
              <DedaunCharacter role="ibu_warung" scale={1.12} facing="left" action="proud" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 5 (1820 - 2250 frames / 60.6 - 75.0s)                        */}
        {/* Di suapan pertama, air mata Bayu menetes ke atas meja              */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={430}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #fef8ee 0%, #fed7aa 60%, #fdba74 100%)",
            }}
          >
            {/* Pill Keharuan */}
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
              💧 AIR MATA SEORANG PERANTAU
            </div>

            {/* Banner Refleksi Air Mata */}
            <div
              style={{
                position: "absolute",
                top: 220,
                left: "50%",
                transform: "translateX(-50%)",
                width: "86%",
                backgroundColor: "#ffffff",
                border: "2px solid #38bdf8",
                borderRadius: "18px",
                padding: "18px 24px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(56, 189, 248, 0.2)",
                zIndex: 10,
              }}
            >
              <div style={{ fontSize: "22px", fontWeight: 900, color: "#0369a1" }}>
                BUKAN KARENA PEDAS
              </div>
              <div style={{ fontSize: "16px", color: "#64748b", marginTop: "4px" }}>
                Melainkan karena hati yang dingin kembali dihangatkan
              </div>
            </div>

            {/* Lantai */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "32%",
                backgroundColor: "#78350f",
                borderTop: "6px solid #451a03",
              }}
            />

            {/* Meja Warteg dengan Tetesan Air Mata */}
            <div style={{ position: "absolute", bottom: "12%", left: "50%", transform: "translateX(-50%)" }}>
              <MejaMakanWarteg2D scale={1.25} showTears={true} />
            </div>

            {/* Bayu Menikmati Makanan dengan Syukur */}
            <div style={{ position: "absolute", bottom: "16%", left: "12%" }}>
              <DedaunCharacter role="perantau" scale={1.12} facing="right" action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 6 (2250 - 2700 frames / 75.0 - 90.0s)                        */}
        {/* Sentilan Penutup & Refleksi Moral: Empati Tulus Rakyat Kecil       */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={450}>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, #1e293b 0%, #334155 50%, #78350f 100%)",
            }}
          >
            {/* Badge Negeri Dongeng */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 24px",
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                borderRadius: "9999px",
                border: "2px solid #facc15",
                fontWeight: 900,
                fontSize: "17px",
                color: "#854d0e",
                zIndex: 20,
              }}
            >
              REFLEKSI NEGERI DONGENG 🕊️
            </div>

            {/* Box Sentilan Penutup (Tebal, Puitis & Penuh Makna) */}
            <div
              style={{
                position: "absolute",
                top: 220,
                left: "50%",
                transform: "translateX(-50%)",
                width: "88%",
                backgroundColor: "rgba(15, 23, 42, 0.95)",
                border: "3px solid #facc15",
                borderRadius: "20px",
                padding: "24px 28px",
                textAlign: "center",
                boxShadow: "0 12px 30px rgba(0,0,0,0.5)",
                zIndex: 20,
              }}
            >
              <div
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "24px",
                  fontWeight: 900,
                  color: "#fef08a",
                  lineHeight: "1.4",
                  marginBottom: "14px",
                }}
              >
                &quot;Di tengah kerasnya bertahan hidup, rasa saling peduli dari rakyat kecil adalah penyelamat paling nyata... tanpa perlu panggung publisitas.&quot;
              </div>
              <div
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "18px",
                  color: "#cbd5e1",
                }}
              >
                Pernahkah kamu dibantu orang asing saat sedang terpuruk? Tulis di komentar ya... 👇
              </div>
            </div>

            {/* Lantai */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "32%",
                backgroundColor: "#0f172a",
                borderTop: "6px solid #334155",
              }}
            />

            {/* Bayu Melangkah Tegap Berjalan Pulang Penuh Harapan */}
            <div style={{ position: "absolute", bottom: "14%", left: "50%", transform: "translateX(-50%)" }}>
              <DedaunCharacter role="perantau" scale={1.15} facing="right" action="walk" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>
      </Series>

      {/* 3. Subtitle Word-by-Word di Bawah dengan Yellow-Pill Highlight */}
      <DedaunSubtitle words={SUBTITLE_WORDS} top="84%" fontSize={44} />

      {/* 4. Watermark Kapsul Pojok Kanan Atas (Preset Negeri Dongeng) */}
      <Watermark preset="negeri_dongeng" />
    </AbsoluteFill>
  );
};

