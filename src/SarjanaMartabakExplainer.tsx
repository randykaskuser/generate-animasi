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
import subtitlesData from "../content/sarjana-vs-martabak/subtitles.json";

export const DURATION_IN_FRAMES = 2250; // 75.0s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// 2D GEROBAK MARTABAK STORYBOOK (KOMPONEN VEKTOR DEDAUN SORE)
// ============================================================================
const GerobakMartabak2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const steam1 = (frame % 45) / 45;
  const steam2 = ((frame + 22) % 45) / 45;

  return (
    <div
      style={{
        position: "relative",
        width: 520 * scale,
        height: 480 * scale,
        filter: "drop-shadow(0 15px 25px rgba(60, 45, 35, 0.25))",
      }}
    >
      <svg viewBox="0 0 520 480" width="100%" height="100%" style={{ overflow: "visible" }}>
        {/* Tenda Terpal Garis-garis Biru Oranye */}
        <path
          d="M 10 110 L 510 110 L 480 30 L 40 30 Z"
          fill="#0284c7"
          stroke="#3d3534"
          strokeWidth="4"
        />
        {/* Garis oranye tenda */}
        {[80, 160, 240, 320, 400].map((tx, idx) => (
          <polygon
            key={idx}
            points={`${tx},110 ${tx + 40},110 ${tx + 30},30 ${tx - 10},30`}
            fill="#f97316"
          />
        ))}
        {/* Rumbai Tenda */}
        <path
          d="M 10 110 Q 30 130 50 110 Q 70 130 90 110 Q 110 130 130 110 Q 150 130 170 110 Q 190 130 210 110 Q 230 130 250 110 Q 270 130 290 110 Q 310 130 330 110 Q 350 130 370 110 Q 390 130 410 110 Q 430 130 450 110 Q 470 130 490 110 Q 510 130 510 110"
          fill="#fef08a"
          stroke="#3d3534"
          strokeWidth="3.5"
        />

        {/* Tiang Besi Penopang Tenda */}
        <line x1="45" y1="110" x2="45" y2="240" stroke="#3d3534" strokeWidth="5" />
        <line x1="475" y1="110" x2="475" y2="240" stroke="#3d3534" strokeWidth="5" />

        {/* Lampu Gantung Pijar Oranye Hangat */}
        <line x1="260" y1="110" x2="260" y2="150" stroke="#3d3534" strokeWidth="3" />
        <circle cx="260" cy="162" r="14" fill="#fde047" stroke="#ca8a04" strokeWidth="2.5" />
        {/* Pendar Cahaya Lampu */}
        <circle cx="260" cy="162" r="60" fill="rgba(253, 224, 71, 0.25)" filter="blur(8px)" />

        {/* Etalase Kaca Toples Cokelat & Keju */}
        <rect x="60" y="160" width="400" height="80" rx="6" fill="#f1f5f9" stroke="#3d3534" strokeWidth="4" />
        {/* Toples Ceres */}
        <rect x="85" y="175" width="45" height="55" rx="4" fill="#451a03" stroke="#3d3534" strokeWidth="2.5" />
        <rect x="90" y="168" width="35" height="10" rx="2" fill="#ca8a04" />
        {/* Blok Keju Cheddar */}
        <rect x="145" y="185" width="55" height="45" rx="4" fill="#facc15" stroke="#3d3534" strokeWidth="2.5" />
        {/* Kaleng Susu Kental Manis */}
        <rect x="215" y="180" width="38" height="50" rx="3" fill="#3b82f6" stroke="#3d3534" strokeWidth="2.5" />
        <rect x="260" y="180" width="38" height="50" rx="3" fill="#ef4444" stroke="#3d3534" strokeWidth="2.5" />

        {/* Badan Meja Gerobak Kayu Hangat */}
        <rect x="40" y="240" width="440" height="150" rx="8" fill="#d4b996" stroke="#3d3534" strokeWidth="5" />
        {/* Tekstur Papan Kayu */}
        <line x1="40" y1="290" x2="480" y2="290" stroke="#b89b77" strokeWidth="3" />
        <line x1="40" y1="340" x2="480" y2="340" stroke="#b89b77" strokeWidth="3" />

        {/* Tulisan Papan Nama Gerobak */}
        <rect x="110" y="260" width="300" height="48" rx="8" fill="#78350f" stroke="#3d3534" strokeWidth="3.5" />
        <text
          x="260"
          y="292"
          fill="#fef08a"
          fontSize="20"
          fontWeight="900"
          textAnchor="middle"
          fontFamily="Poppins, sans-serif"
          letterSpacing="1px"
        >
          MARTABAK BANG DANU
        </text>

        {/* Roda Gerobak Kayu Klasik */}
        <circle cx="120" cy="405" r="42" fill="#b45309" stroke="#3d3534" strokeWidth="5" />
        <circle cx="120" cy="405" r="16" fill="#78350f" stroke="#3d3534" strokeWidth="4" />
        <line x1="120" y1="363" x2="120" y2="447" stroke="#3d3534" strokeWidth="4" />
        <line x1="78" y1="405" x2="162" y2="405" stroke="#3d3534" strokeWidth="4" />

        {/* Kaki Penopang Belakang */}
        <rect x="410" y="385" width="22" height="55" rx="3" fill="#78350f" stroke="#3d3534" strokeWidth="4" />

        {/* Kepulan Uap Mentega Hangat */}
        <g opacity={1 - steam1} transform={`translate(0, ${-steam1 * 25})`}>
          <circle cx="340" cy="180" r="12" fill="rgba(255,255,255,0.7)" filter="blur(3px)" />
        </g>
        <g opacity={1 - steam2} transform={`translate(0, ${-steam2 * 25})`}>
          <circle cx="355" cy="170" r="16" fill="rgba(255,255,255,0.6)" filter="blur(4px)" />
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// EFEK HUJAN RINTIK LEMBUT (DEDAUN RAIN OVERLAY)
// ============================================================================
const DedaunRain: React.FC<{ intensity?: number }> = ({ intensity = 25 }) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 20 }}>
      {Array.from({ length: intensity }).map((_, i) => {
        const x = (i * 47 + 15) % 1080;
        const speed = 25 + (i % 5) * 4;
        const y = ((frame * speed + i * 85) % 2000) - 80;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${x}px`,
              top: `${y}px`,
              width: "2.5px",
              height: "36px",
              backgroundColor: "rgba(186, 230, 253, 0.55)",
              transform: "rotate(-12deg)",
              borderRadius: "2px",
            }}
          />
        );
      })}
    </div>
  );
};

// ============================================================================
// MAIN COMPOSITION EXPLAINER (SARJANA VS MARTABAK)
// ============================================================================
export const SarjanaMartabakExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fef8ee", overflow: "hidden" }}>
      {/* 1. Global Baritone Reflektif Audio */}
      <Audio src={staticFile("audio/sarjana_martabak_narasi.mp3")} volume={1} />

      {/* 2. Visual Storybook Sequences (6 Fully Staged Melodrama Scenes) */}
      <Series>
        {/* ================================================================= */}
        {/* SHOT 1: ARIS MENATAP ETALASE & MAP LUSUH (0 - 320f / ~10.6s)      */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={320}>
          <AbsoluteFill style={{ backgroundColor: "#fef8ee" }}>
            {/* Latar Kota Cerah Pastel */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "68%",
                background: "linear-gradient(180deg, #fce7d2 0%, #fef8ee 100%)",
              }}
            />

            {/* Etalase Kaca Toko di Sebelah Kiri */}
            <div
              style={{
                position: "absolute",
                bottom: "26%",
                left: "8%",
                width: "360px",
                height: "560px",
                backgroundColor: "#e0f2fe",
                border: "8px solid #b89b77",
                borderRadius: "16px",
                boxShadow: "0 10px 20px rgba(0,0,0,0.06)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "24px",
              }}
            >
              <div
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "#0369a1",
                  backgroundColor: "#ffffff",
                  padding: "6px 16px",
                  borderRadius: "20px",
                }}
              >
                TOKO BUKU KOTA
              </div>
              <div
                style={{
                  width: "100%",
                  height: "2px",
                  backgroundColor: "rgba(3, 105, 161, 0.2)",
                  marginTop: "20px",
                  transform: "rotate(45deg)",
                }}
              />
            </div>

            {/* Trotoar Jalan Hangat */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "28%",
                backgroundColor: "#e7d7c1",
                borderTop: "8px solid #b89b77",
              }}
            />

            {/* Badge Kategori Dedaun Sore */}
            <div
              style={{
                position: "absolute",
                top: "140px",
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#fef08a",
                border: "3px solid #ca8a04",
                borderRadius: "30px",
                padding: "8px 28px",
                boxShadow: "0 6px 14px rgba(0,0,0,0.08)",
              }}
            >
              <span
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "24px",
                  fontWeight: 800,
                  color: "#854d0e",
                  letterSpacing: "1px",
                }}
              >
                REALITA NEGERI KITA 🎓
              </span>
            </div>

            {/* Aris Si Sarjana (Minder & Lelah) */}
            <div
              style={{
                position: "absolute",
                bottom: "16%",
                left: "64%",
                transform: "translateX(-50%)",
              }}
            >
              <DedaunCharacter role="sarjana" scale={1.25} facing="left" action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 2: DITOLAK: SYARAT PENGALAMAN 3 TAHUN (320 - 750f / ~14.3s)   */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={430}>
          <AbsoluteFill style={{ backgroundColor: "#fef8ee" }}>
            {/* Latar Gedung Kantor Dingin */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "65%",
                background: "linear-gradient(180deg, #e2e8f0 0%, #f8fafc 100%)",
              }}
            />

            {/* Kartu Syarat Lowongan Absurd Melayang */}
            <div
              style={{
                position: "absolute",
                top: "220px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "720px",
                backgroundColor: "#ffffff",
                border: "4px solid #ef4444",
                borderRadius: "20px",
                padding: "24px 32px",
                boxShadow: "0 12px 24px rgba(0,0,0,0.08)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "26px",
                  fontWeight: 900,
                  color: "#dc2626",
                  marginBottom: "8px",
                }}
              >
                ❌ LAMARAN DITOLAK
              </div>
              <div
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "22px",
                  color: "#334155",
                  lineHeight: "1.4",
                }}
              >
                &quot;Dibutuhkan Fresh Graduate, Maksimal Usia 23 Tahun, Pengalaman Kerja Minimal 3 Tahun.&quot;
              </div>
            </div>

            {/* Lantai Kantor */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "35%",
                backgroundColor: "#cbd5e1",
                borderTop: "8px solid #94a3b8",
              }}
            />

            {/* Aris Tertunduk Lesu */}
            <div
              style={{
                position: "absolute",
                bottom: "20%",
                left: "50%",
                transform: "translateX(-50%)",
              }}
            >
              <DedaunCharacter role="sarjana" scale={1.22} facing="right" action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 3: HUJAN SORE & TENDA GEROBAK MARTABAK (750 - 1220f / ~15.6s) */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={470}>
          <AbsoluteFill style={{ backgroundColor: "#475569" }}>
            {/* Langit Mendung Hujan Sore */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "68%",
                background: "linear-gradient(180deg, #334155 0%, #64748b 100%)",
              }}
            />

            {/* Jalan Basah */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "32%",
                backgroundColor: "#1e293b",
                borderTop: "8px solid #0f172a",
              }}
            />

            {/* Efek Hujan Lembut */}
            <DedaunRain intensity={30} />

            {/* Gerobak Martabak Hangat di Kiri */}
            <div style={{ position: "absolute", bottom: "16%", left: "10%" }}>
              <GerobakMartabak2D scale={0.92} />
            </div>

            {/* Danu Menyapa Ceria dari Depan Gerobak */}
            <div style={{ position: "absolute", bottom: "16%", left: "42%" }}>
              <DedaunCharacter role="pedagang_martabak" scale={1.12} facing="right" action="proud" />
            </div>

            {/* Aris Basah Kuyup Menepi Masuk ke Tenda */}
            <div style={{ position: "absolute", bottom: "16%", left: "78%" }}>
              <DedaunCharacter role="sarjana" scale={1.15} facing="left" action="shocked" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 4: MARTABAK COKELAT KEJU HANGAT TANPA BAYAR (1220-1650f)     */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={430}>
          <AbsoluteFill style={{ backgroundColor: "#fef8ee" }}>
            {/* Suasana Hangat di Bawah Terpal Gerobak */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "65%",
                background: "linear-gradient(180deg, #fed7aa 0%, #fef8ee 100%)",
              }}
            />

            {/* Kotak Martabak Manis Spesial Melayang */}
            <div
              style={{
                position: "absolute",
                top: "230px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "560px",
                backgroundColor: "#ffffff",
                border: "4px solid #ca8a04",
                borderRadius: "20px",
                padding: "20px 28px",
                boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
                display: "flex",
                alignItems: "center",
                gap: "20px",
              }}
            >
              <div
                style={{
                  width: "70px",
                  height: "70px",
                  borderRadius: "50%",
                  backgroundColor: "#fef08a",
                  border: "3px solid #ca8a04",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "36px",
                  flexShrink: 0,
                }}
              >
                🥞
              </div>
              <div>
                <div style={{ fontFamily: "Poppins", fontSize: "24px", fontWeight: 800, color: "#854d0e" }}>
                  &quot;Makan Dulu, Ris...&quot;
                </div>
                <div style={{ fontFamily: "Poppins", fontSize: "18px", color: "#64748b" }}>
                  Martabak Cokelat Keju Tebal Masih Hangat
                </div>
              </div>
            </div>

            {/* Lantai Trotoar Kering */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "35%",
                backgroundColor: "#e7d7c1",
                borderTop: "8px solid #b89b77",
              }}
            />

            {/* Danu Menyuguhkan Martabak */}
            <div style={{ position: "absolute", bottom: "18%", left: "32%" }}>
              <DedaunCharacter role="pedagang_martabak" scale={1.18} facing="right" action="proud" />
            </div>

            {/* Aris Menerima Terharu */}
            <div style={{ position: "absolute", bottom: "18%", left: "68%" }}>
              <DedaunCharacter role="sarjana" scale={1.18} facing="left" action="idle" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 5: TAWARAN CABANG KETIGA & KELOLA KEUANGAN (1650 - 2020f)    */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={370}>
          <AbsoluteFill style={{ backgroundColor: "#fef8ee" }}>
            {/* Latar Senja Keemasan Penuh Harapan */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "65%",
                background: "linear-gradient(180deg, #fdba74 0%, #fef3c7 100%)",
              }}
            />

            {/* Dialog Card Danu */}
            <div
              style={{
                position: "absolute",
                top: "220px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "740px",
                backgroundColor: "#ffffff",
                border: "4px solid #16a34a",
                borderRadius: "20px",
                padding: "24px 32px",
                boxShadow: "0 12px 24px rgba(0,0,0,0.08)",
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: "Poppins", fontSize: "24px", fontWeight: 800, color: "#15803d", marginBottom: "6px" }}>
                🤝 &quot;MAU BANTU KELOLA USAHAKU, RIS?&quot;
              </div>
              <div style={{ fontFamily: "Poppins", fontSize: "20px", color: "#334155" }}>
                Baru buka cabang ketiga, butuh sahabat yang paham pembukuan & pajak.
              </div>
            </div>

            {/* Lantai */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "35%",
                backgroundColor: "#e7d7c1",
                borderTop: "8px solid #b89b77",
              }}
            />

            {/* Danu & Aris Berdampingan Saling Tersenyum */}
            <div style={{ position: "absolute", bottom: "18%", left: "34%" }}>
              <DedaunCharacter role="pedagang_martabak" scale={1.2} facing="right" action="proud" />
            </div>

            <div style={{ position: "absolute", bottom: "18%", left: "66%" }}>
              <DedaunCharacter role="sarjana" scale={1.2} facing="left" action="proud" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 6: REFLEKSI AKHIR DEDAUN SORE (2020 - 2250f / ~7.7s)         */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={230}>
          <AbsoluteFill style={{ backgroundColor: "#1e293b" }}>
            {/* Latar Malam Reflektif Storybook */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "70%",
                background: "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)",
              }}
            />

            {/* Bintang-bintang Kecil Malam */}
            {[
              [140, 180],
              [320, 140],
              [520, 200],
              [740, 150],
              [900, 220],
            ].map(([bx, by], idx) => (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: `${bx}px`,
                  top: `${by}px`,
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  backgroundColor: "#fef08a",
                  boxShadow: "0 0 10px #fef08a",
                }}
              />
            ))}

            {/* Kotak Pesan Moral Refleksi */}
            <div
              style={{
                position: "absolute",
                top: "250px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "780px",
                backgroundColor: "rgba(15, 23, 42, 0.85)",
                border: "3px solid #facc15",
                borderRadius: "24px",
                padding: "28px 36px",
                boxShadow: "0 14px 28px rgba(0,0,0,0.4)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "30px",
                  fontWeight: 800,
                  color: "#fef08a",
                  lineHeight: "1.4",
                  marginBottom: "14px",
                }}
              >
                &quot;Rezeki kita bukan tertutup oleh ijazah, tapi oleh gengsi yang terlalu tinggi.&quot;
              </div>
              <div
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "20px",
                  color: "#e2e8f0",
                }}
              >
                Pernahkah kamu dibantu teman yang tak terduga? Tulis di komentar ya... 👇
              </div>
            </div>

            {/* Lantai */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "30%",
                backgroundColor: "#0f172a",
                borderTop: "6px solid #334155",
              }}
            />

            {/* Dua Sahabat di Bawah Cahaya Lampu */}
            <div style={{ position: "absolute", bottom: "12%", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "60px" }}>
              <DedaunCharacter role="pedagang_martabak" scale={1.12} facing="right" action="proud" />
              <DedaunCharacter role="sarjana" scale={1.12} facing="left" action="proud" />
            </div>
          </AbsoluteFill>
        </Series.Sequence>
      </Series>

      {/* 3. Subtitle Word-by-Word di Bawah dengan Yellow-Pill Highlight */}
      <DedaunSubtitle words={SUBTITLE_WORDS} top="84%" fontSize={44} />

      {/* 4. Persistent Watermark Kapsul Pojok Kanan Atas (Preset Negeri Dongeng) */}
      <Watermark preset="negeri_dongeng" />
    </AbsoluteFill>
  );
};
