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
  CameraShots,
  CoverBadge,
  KineticSubtitle,
  KineticWord,
  OutroCTA,
  ParchmentBg,
  SpeedLines,
  Stickman,
  Watermark,
} from "./components/timeforge";
import kineticSubtitlesData from "../content/candi-borobudur/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
// 62.4 detik audio + outro cushion = 1960 frames (~65.3s)
export const DURATION_IN_FRAMES = 1960;

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// 1. KOMPONEN VEKTOR: CANDI BOROBUDUR 2D (STUPA INDUK & TERAS MANDALA)
// ============================================================================
interface BorobudurTemple2DProps {
  scale?: number;
  highlightLayer?: "all" | "kamadhatu" | "rupadhatu" | "arupadhatu";
  glowCenter?: boolean;
}

const BorobudurTemple2D: React.FC<BorobudurTemple2DProps> = ({
  scale = 1.0,
  highlightLayer = "all",
  glowCenter = true,
}) => {
  const frame = useCurrentFrame();
  const aura = glowCenter ? 1 + Math.sin(frame * 0.1) * 0.08 : 1;

  const isKama = highlightLayer === "kamadhatu";
  const isRupa = highlightLayer === "rupadhatu";
  const isArupa = highlightLayer === "arupadhatu";

  return (
    <div
      style={{
        position: "relative",
        width: 820 * scale,
        height: 680 * scale,
        filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.45))",
      }}
    >
      <svg viewBox="0 0 820 680" width="100%" height="100%">
        {/* Halo Cahaya Emas di Balik Stupa Utama */}
        {glowCenter && (
          <circle
            cx="410"
            cy="150"
            r="160"
            fill="url(#goldAura)"
            opacity={0.6 * aura}
          />
        )}

        <defs>
          <radialGradient id="goldAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ================================================================ */}
        {/* 1. TINGKAT DASAR: KAMADHATU (Fondasi Luas / Dunia Hawa Nafsu)    */}
        {/* ================================================================ */}
        <g opacity={isRupa || isArupa ? 0.35 : 1}>
          {/* Undakan Pondasi Terbawah */}
          <rect
            x="20"
            y="540"
            width="780"
            height="110"
            fill={isKama ? "#b45309" : "#1e293b"}
            stroke="#0f172a"
            strokeWidth="5"
            rx="6"
          />
          {/* Tekstur Balok Relief Batu Andesit */}
          {[60, 160, 260, 360, 460, 560, 660, 740].map((rx, idx) => (
            <line
              key={idx}
              x1={rx}
              y1="540"
              x2={rx}
              y2="650"
              stroke="#0f172a"
              strokeWidth="3"
            />
          ))}
          <line x1="20" y1="595" x2="800" y2="595" stroke="#0f172a" strokeWidth="3" />
        </g>

        {/* ================================================================ */}
        {/* 2. TINGKAT TENGAH: RUPADHATU (5 Teras Bujur Sangkar Bertingkat)  */}
        {/* ================================================================ */}
        <g opacity={isKama || isArupa ? 0.35 : 1}>
          {/* Teras 1 */}
          <rect
            x="70"
            y="460"
            width="680"
            height="80"
            fill={isRupa ? "#d97706" : "#334155"}
            stroke="#0f172a"
            strokeWidth="5"
            rx="5"
          />
          {/* Teras 2 */}
          <rect
            x="120"
            y="390"
            width="580"
            height="70"
            fill={isRupa ? "#d97706" : "#1e293b"}
            stroke="#0f172a"
            strokeWidth="5"
            rx="5"
          />
          {/* Teras 3 */}
          <rect
            x="170"
            y="330"
            width="480"
            height="60"
            fill={isRupa ? "#d97706" : "#334155"}
            stroke="#0f172a"
            strokeWidth="4"
            rx="4"
          />
          {/* Hiasan Ceruk Relung Arca Buddha di Teras Persegi */}
          {[160, 260, 360, 460, 560, 640].map((nx, idx) => (
            <rect
              key={idx}
              x={nx}
              y="475"
              width="36"
              height="50"
              fill="#0f172a"
              rx="18"
            />
          ))}
          {[210, 310, 410, 510, 600].map((nx, idx) => (
            <rect
              key={idx}
              x={nx}
              y="405"
              width="30"
              height="44"
              fill="#0f172a"
              rx="15"
            />
          ))}
        </g>

        {/* ================================================================ */}
        {/* 3. TINGKAT ATAS: ARUPADHATU (3 Teras Melingkar & 72 Stupa)       */}
        {/* ================================================================ */}
        <g opacity={isKama || isRupa ? 0.35 : 1}>
          {/* Teras Bundar 1 */}
          <ellipse
            cx="410"
            cy="330"
            rx="210"
            ry="25"
            fill={isArupa ? "#facc15" : "#475569"}
            stroke="#0f172a"
            strokeWidth="4"
          />
          {/* Teras Bundar 2 */}
          <ellipse
            cx="410"
            cy="290"
            rx="160"
            ry="20"
            fill={isArupa ? "#facc15" : "#334155"}
            stroke="#0f172a"
            strokeWidth="4"
          />

          {/* Barisan Stupa Terawang Berongga (Kiri & Kanan) */}
          {/* Kiri Bawah */}
          <path
            d="M 230 330 C 230 290 250 270 270 270 C 290 270 310 290 310 330 Z"
            fill="#1e293b"
            stroke="#0f172a"
            strokeWidth="3"
          />
          <circle cx="270" cy="265" r="5" fill="#facc15" />
          {/* Lubang Belah Ketupat Stupa Terawang */}
          <polygon points="270,290 276,298 270,306 264,298" fill="#fef08a" />
          <polygon points="254,305 260,313 254,321 248,313" fill="#fef08a" />
          <polygon points="286,305 292,313 286,321 280,313" fill="#fef08a" />

          {/* Kanan Bawah */}
          <path
            d="M 510 330 C 510 290 530 270 550 270 C 570 270 590 290 590 330 Z"
            fill="#1e293b"
            stroke="#0f172a"
            strokeWidth="3"
          />
          <circle cx="550" cy="265" r="5" fill="#facc15" />
          <polygon points="550,290 556,298 550,306 544,298" fill="#fef08a" />
          <polygon points="534,305 540,313 534,321 528,313" fill="#fef08a" />
          <polygon points="566,305 572,313 566,321 560,313" fill="#fef08a" />

          {/* Kiri Tengah */}
          <path
            d="M 300 290 C 300 255 315 240 335 240 C 355 240 370 255 370 290 Z"
            fill="#1e293b"
            stroke="#0f172a"
            strokeWidth="3"
          />
          <circle cx="335" cy="235" r="4" fill="#facc15" />
          <polygon points="335,260 340,266 335,272 330,266" fill="#fef08a" />

          {/* Kanan Tengah */}
          <path
            d="M 450 290 C 450 255 465 240 485 240 C 505 240 520 255 520 290 Z"
            fill="#1e293b"
            stroke="#0f172a"
            strokeWidth="3"
          />
          <circle cx="485" cy="235" r="4" fill="#facc15" />
          <polygon points="485,260 490,266 485,272 480,266" fill="#fef08a" />

          {/* STUPA INDUK UTAMA MAHKOTA BOROBUDUR */}
          <path
            d="M 330 260 C 330 150 370 120 410 120 C 450 120 490 150 490 260 Z"
            fill={isArupa ? "#facc15" : "#334155"}
            stroke="#0f172a"
            strokeWidth="5"
          />
          {/* Tiang Puncak Yasti / Chhatra */}
          <rect x="406" y="40" width="8" height="80" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />
          <circle cx="410" cy="35" r="10" fill="#facc15" stroke="#78350f" strokeWidth="2" />
          <circle cx="410" cy="15" r="5" fill="#ffffff" />
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 2. KOMPONEN VEKTOR: BALOK BATU PUZZLE KUNCIAN PURUS & LUBANG (NO CEMENT)
// ============================================================================
const PuzzleStoneJoint2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  // Animasi mengunci klik
  const lockProgress = interpolate(frame % 90, [0, 45, 90], [0, 1, 0]);
  const leftX = interpolate(lockProgress, [0, 1], [-25, 0]);
  const rightX = interpolate(lockProgress, [0, 1], [25, 0]);

  return (
    <div
      style={{
        position: "relative",
        width: 600 * scale,
        height: 380 * scale,
        filter: "drop-shadow(0 15px 30px rgba(0,0,0,0.5))",
      }}
    >
      <svg viewBox="0 0 600 380" width="100%" height="100%">
        {/* Balok Batu Kiri (Membawa Tonjolan Purus / Tenon) */}
        <g transform={`translate(${leftX}, 0)`}>
          <path
            d="M 40 80 L 260 80 L 260 140 L 320 140 L 320 220 L 260 220 L 260 280 L 40 280 Z"
            fill="#334155"
            stroke="#0f172a"
            strokeWidth="5"
          />
          {/* Tekstur Batu Pahat Andesit */}
          <line x1="60" y1="110" x2="230" y2="110" stroke="#1e293b" strokeWidth="3" />
          <line x1="80" y1="180" x2="280" y2="180" stroke="#1e293b" strokeWidth="3" />
          <line x1="60" y1="240" x2="220" y2="240" stroke="#1e293b" strokeWidth="3" />
          <text x="140" y="190" fill="#94a3b8" fontSize="22" fontWeight="900" fontFamily="Impact">
            PURUS
          </text>
        </g>

        {/* Balok Batu Kanan (Membawa Lekukan Lubang / Mortise) */}
        <g transform={`translate(${rightX}, 0)`}>
          <path
            d="M 560 80 L 340 80 L 340 140 L 280 140 L 280 220 L 340 220 L 340 280 L 560 280 Z"
            fill="#475569"
            stroke="#0f172a"
            strokeWidth="5"
          />
          <line x1="370" y1="110" x2="530" y2="110" stroke="#1e293b" strokeWidth="3" />
          <line x1="350" y1="180" x2="510" y2="180" stroke="#1e293b" strokeWidth="3" />
          <line x1="370" y1="240" x2="540" y2="240" stroke="#1e293b" strokeWidth="3" />
          <text x="420" y="190" fill="#cbd5e1" fontSize="22" fontWeight="900" fontFamily="Impact">
            LUBANG
          </text>
        </g>

        {/* Simbol Dilarang Semen / 0% PEREKAT */}
        <circle cx="300" cy="50" r="35" fill="#ef4444" stroke="#991b1b" strokeWidth="4" />
        <line x1="275" y1="50" x2="325" y2="50" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" />
        <line x1="278" y1="28" x2="322" y2="72" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
      </svg>
    </div>
  );
};

// ============================================================================
// 3. KOMPONEN VEKTOR: ERUPSI GUNUNG MERAPI & HUTAN BELANTARA
// ============================================================================
const MerapiEruption2D: React.FC<{ scale?: number }> = ({ scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const smokePuff = (frame * 1.5) % 80;

  return (
    <div
      style={{
        position: "relative",
        width: 720 * scale,
        height: 520 * scale,
      }}
    >
      <svg viewBox="0 0 720 520" width="100%" height="100%">
        {/* Asap Vulkanik Mengepul dari Kawah */}
        <circle cx="360" cy={160 - smokePuff} r={40 + smokePuff * 0.6} fill="#475569" opacity={0.6} />
        <circle cx="330" cy={130 - smokePuff * 1.2} r={55 + smokePuff * 0.7} fill="#334155" opacity={0.5} />
        <circle cx="390" cy={110 - smokePuff * 1.3} r={50 + smokePuff * 0.8} fill="#1e293b" opacity={0.7} />

        {/* Kerucut Gagah Gunung Merapi */}
        <polygon points="120,440 360,180 600,440" fill="#334155" stroke="#0f172a" strokeWidth="5" />
        {/* Aliran Lahar / Abu di Lereng */}
        <polygon points="360,180 340,300 360,440 375,320" fill="#1e293b" />
        <polygon points="360,180 380,260 410,440" fill="#475569" />

        {/* Hutan Belantara & Pohon Tropis Menutupi Kaki Candi */}
        {[80, 180, 280, 380, 480, 580, 660].map((tx, idx) => (
          <g key={idx} transform={`translate(${tx}, 360)`}>
            <rect x="15" y="40" width="16" height="60" fill="#78350f" rx="3" />
            <circle cx="23" cy="20" r="38" fill="#166534" stroke="#14532d" strokeWidth="3" />
            <circle cx="35" cy="30" r="28" fill="#15803d" />
            <circle cx="8" cy="32" r="26" fill="#14532d" />
          </g>
        ))}

        {/* Semak Belukar Merambat di Bawah */}
        <path
          d="M 0 460 Q 180 430 360 460 T 720 460 L 720 520 L 0 520 Z"
          fill="#14532d"
          stroke="#052e16"
          strokeWidth="4"
        />
      </svg>
    </div>
  );
};

// ============================================================================
// KOMPOSISI UTAMA: CANDI BOROBUDUR EXPLAINER (TIMEFORGE)
// ============================================================================
export const CandiBorobudurExplainer: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#18120c", // Dark aged backing
      }}
    >
      {/* 1. Voiceover Audio Narasi */}
      <Audio src={staticFile("audio/candi_borobudur_narasi.mp3")} />

      {/* 2. Rangkaian Adegan Visual (6 Shots) */}
      <Series>
        {/* ================================================================= */}
        {/* SHOT 1: HOOK BOROBUDUR VS ANGKOR WAT (0 - 300f / 0.0 - 10.0s)     */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={300}>
          <CameraShots durationInFrames={300} offset={0} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.45} />

                  {/* Siluet Candi Borobudur Megah di Tengah */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "10%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <BorobudurTemple2D scale={1.05} glowCenter={true} />
                  </div>

                  {/* Stickman Terkejut Melotot */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "6%",
                      right: "8%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="shocked"
                      face="shocked"
                      scale={0.55}
                      flipX={true}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 2: TEKNIK KUNCIAN TANPA SEMEN (300 - 800f / 10.0 - 26.6s)    */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={500}>
          <CameraShots durationInFrames={500} offset={1} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="sunburst" />
                  <SpeedLines intensity={0.35} />

                  {/* Banner Fakta Kuncian */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#991b1b",
                      border: "3px solid #facc15",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#fef08a", fontFamily: "Impact", letterSpacing: "1px" }}>
                      55.000 M³ BATU • 0% SEMEN!
                    </div>
                    <div style={{ fontSize: "18px", color: "#ffffff", fontWeight: 800, marginTop: "4px" }}>
                      Teknik Kuncian Purus & Lubang (Lego Raksasa)
                    </div>
                  </div>

                  {/* Animasi Kuncian Batu Andesit di Tengah */}
                  <div
                    style={{
                      position: "absolute",
                      top: "28%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 12,
                    }}
                  >
                    <PuzzleStoneJoint2D scale={1.25} />
                  </div>

                  {/* Stickman Menjelaskan dengan Takjub */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "5%",
                      left: "10%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="point_forward"
                      face="confident"
                      scale={0.56}
                      flipX={false}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 3: 3 TINGKATAN KOSMIK BOROBUDUR (800 - 1150f / 26.6 - 38.3s) */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={350}>
          <CameraShots durationInFrames={350} offset={2} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />

                  {/* Header 3 Alam Semesta */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#0f172a",
                      border: "3px solid #38bdf8",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "30px", fontWeight: 900, color: "#38bdf8", fontFamily: "Impact" }}>
                      3 TINGKATAN ALAM SEMESTA
                    </div>
                    <div style={{ fontSize: "16px", color: "#f8fafc", fontWeight: 700, marginTop: "4px" }}>
                      Kamadhatu (Nafsu) • Rupadhatu (Wujud) • Arupadhatu (Nirwana)
                    </div>
                  </div>

                  {/* Diagram Candi dengan Teras Terang */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "12%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <BorobudurTemple2D scale={1.05} highlightLayer="arupadhatu" glowCenter={true} />
                  </div>

                  {/* Stickman Berpikir Mendalam */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "6%",
                      left: "8%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="proud"
                      face="determined"
                      scale={0.54}
                      flipX={false}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 4: HILANG & TERKUBUR MERAPI (1150 - 1440f / 38.3 - 48.0s)   */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={290}>
          <CameraShots durationInFrames={290} offset={3} mode="dramatic">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="dark_storm" />
                  <SpeedLines intensity={0.5} />

                  {/* Banner Misteri Hilang */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#451a03",
                      border: "3px solid #f97316",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#f97316", fontFamily: "Impact" }}>
                      HILANG DITELAN ABU & HUTAN!
                    </div>
                    <div style={{ fontSize: "18px", color: "#fed7aa", fontWeight: 700, marginTop: "4px" }}>
                      Erupsi Dahsyat Merapi Menyembunyikan Borobudur
                    </div>
                  </div>

                  {/* Gunung Merapi & Rimba Tropis */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "12%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <MerapiEruption2D scale={1.2} />
                  </div>

                  {/* Stickman Panik / Menggigil */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "6%",
                      right: "10%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="shocked"
                      face="shivering_cry"
                      scale={0.55}
                      flipX={true}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 5: DITEMUKAN 1814 & RESTORASI UNESCO (1440 - 1680f / 48.0-56s)*/}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={240}>
          <CameraShots durationInFrames={240} offset={4} mode="subtle">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />

                  {/* Banner Restorasi Akbar */}
                  <div
                    style={{
                      position: "absolute",
                      top: 140,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      backgroundColor: "#1e3a8a",
                      border: "3px solid #60a5fa",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      textAlign: "center",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: "32px", fontWeight: 900, color: "#93c5fd", fontFamily: "Impact" }}>
                      DITEMUKAN 1814 • RESTORASI UNESCO
                    </div>
                    <div style={{ fontSize: "18px", color: "#ffffff", fontWeight: 700, marginTop: "4px" }}>
                      Dibongkar Total Batu demi Batu Melawan Gempa
                    </div>
                  </div>

                  {/* Candi Borobudur Berdiri Megah Kokoh */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "12%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <BorobudurTemple2D scale={1.0} glowCenter={true} />
                  </div>

                  {/* Stickman Bangga & Percaya Diri */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "6%",
                      left: "10%",
                      zIndex: 15,
                    }}
                  >
                    <Stickman
                      pose="proud"
                      face="confident"
                      scale={0.55}
                      flipX={false}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 6: OUTRO CTA TEMPLATE THE ARCHITALES (1680 - 1960f / 56-65.3s)*/}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={280}>
          <CameraShots durationInFrames={280} offset={5} mode="off">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.4} />

                  {/* Borobudur di Bagian Bawah */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "0%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                      opacity: 0.85,
                    }}
                  >
                    <BorobudurTemple2D scale={0.78} glowCenter={true} />
                  </div>

                  {/* Outro CTA Template Sesuai Desain Standar The Architales */}
                  <OutroCTA
                    categoryLabel="KEAJAIBAN DUNIA"
                    headingWhite="BANGUNAN DUNIA"
                    headingGold="MANA LAGI?"
                    commentUser="@kamu"
                    commentText="PIRAMIDA MESIR MIN!"
                    bottomBannerText="TULIS DI KOLOM KOMENTAR 👇"
                    centerY={350}
                    showButtons={true}
                  />
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>
      </Series>

      {/* 3. CoverBadge Detik 0 (Safe Zone Instagram/Shorts) */}
      <CoverBadge
        label="KEAJAIBAN DUNIA 🇮🇩"
        title="PUZZLE 2 JUTA BATU!"
        titleUntil={45}
        dockAt={60}
        hideAt={1680}
      />

      {/* 4. Global Kinetic Subtitle di Dada / Tengah Layar */}
      <KineticSubtitle words={SUBTITLE_WORDS} />

      {/* 5. Persistent Watermark Kapsul Pojok Kanan Atas */}
      <Watermark preset="architales" />
    </AbsoluteFill>
  );
};
