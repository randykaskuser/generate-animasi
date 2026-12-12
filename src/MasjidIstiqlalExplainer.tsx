import React from "react";
import {
  AbsoluteFill,
  Series,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Audio } from "@remotion/media";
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

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
// 64.9 detik audio @ 30 FPS + padding = 1990 frames (~66.3s)
export const DURATION_IN_FRAMES = 1990;

// ============================================================================
// TIMELINE KINETIC SUBTITLE (ANTI-DRIFT 100% VERBATIM DARI WORD-BOUNDARY TTS)
// ============================================================================
const SUBTITLE_WORDS: KineticWord[] = [
  { text: "TAHUKAH KAMU", startFrame: 3, endFrame: 38 },
  { text: "MASJID TERBESAR DI", startFrame: 38, endFrame: 63 },
  { text: "ASIA TENGGARA INI", startFrame: 63, endFrame: 86 },
  { text: "TERNYATA", startFrame: 86, endFrame: 98 },
  { text: "DIRANCANG OLEH", startFrame: 98, endFrame: 116 },
  { text: "SEORANG PENGANUT", startFrame: 116, endFrame: 134 },
  { text: "KRISTEN PROTESTAN", startFrame: 134, endFrame: 156, emphasis: true },
  { text: "TAAT", startFrame: 156, endFrame: 175, emphasis: true },
  { text: "INILAH MASJID", startFrame: 196, endFrame: 221 },
  { text: "ISTIQLAL JAKARTA", startFrame: 221, endFrame: 260 },
  { text: "TAHUN 1955", startFrame: 282, endFrame: 350 },
  { text: "PRESIDEN SOEKARNO", startFrame: 350, endFrame: 373 },
  { text: "MENGGELAR", startFrame: 373, endFrame: 383 },
  { text: "SAYEMBARA RAHASIA", startFrame: 383, endFrame: 409, emphasis: true },
  { text: "UNTUK MERANCANG", startFrame: 409, endFrame: 429 },
  { text: "SIMBOL", startFrame: 429, endFrame: 439 },
  { text: "KEMERDEKAAN", startFrame: 439, endFrame: 455 },
  { text: "BANGSA", startFrame: 455, endFrame: 476 },
  { text: "DARI PULUHAN DESAIN", startFrame: 498, endFrame: 525 },
  { text: "TANPA NAMA", startFrame: 525, endFrame: 557 },
  { text: "KARYA BERSANDI", startFrame: 557, endFrame: 578 },
  { text: "KETUHANAN", startFrame: 578, endFrame: 591, emphasis: true },
  { text: "TERPILIH SECARA", startFrame: 591, endFrame: 612 },
  { text: "MUTLAK", startFrame: 612, endFrame: 631, emphasis: true },
  { text: "BEGITU AMPLOP DIBUKA", startFrame: 652, endFrame: 699 },
  { text: "PEMENANGNYA", startFrame: 699, endFrame: 713 },
  { text: "ADALAH FRIEDRICH", startFrame: 713, endFrame: 734 },
  { text: "SILABAN SEORANG ANAK", startFrame: 734, endFrame: 776, emphasis: true },
  { text: "PENDETA DARI", startFrame: 776, endFrame: 792 },
  { text: "TAPANULI", startFrame: 792, endFrame: 816 },
  { text: "BAHKAN LOKASI", startFrame: 837, endFrame: 858 },
  { text: "PEMBANGUNANNYA", startFrame: 858, endFrame: 879 },
  { text: "SEMPAT MEMICU", startFrame: 879, endFrame: 897 },
  { text: "PERDEBATAN SENGIT", startFrame: 897, endFrame: 922, emphasis: true },
  { text: "DENGAN BUNG HATTA", startFrame: 922, endFrame: 956 },
  { text: "BUNG KARNO", startFrame: 977, endFrame: 992 },
  { text: "BERSIKERAS", startFrame: 992, endFrame: 1007 },
  { text: "MENGHANCURKAN", startFrame: 1007, endFrame: 1024 },
  { text: "BENTENG PENJAJAH", startFrame: 1024, endFrame: 1046 },
  { text: "BELANDA", startFrame: 1046, endFrame: 1073 },
  { text: "DAN MENDIRIKAN", startFrame: 1073, endFrame: 1091 },
  { text: "ISTIQLAL TEPAT DI", startFrame: 1091, endFrame: 1113 },
  { text: "SEBERANG GEREJA", startFrame: 1113, endFrame: 1130 },
  { text: "KATEDRAL SEBAGAI", startFrame: 1130, endFrame: 1155 },
  { text: "SIMBOL ABADI", startFrame: 1155, endFrame: 1176 },
  { text: "TOLERANSI", startFrame: 1176, endFrame: 1191, emphasis: true },
  { text: "NUSANTARA", startFrame: 1191, endFrame: 1216, emphasis: true },
  { text: "MAHAKARYA INI SARAT", startFrame: 1238, endFrame: 1265 },
  { text: "FILOSOFI KUBAH BAJA", startFrame: 1265, endFrame: 1310 },
  { text: "RAKSASANYA", startFrame: 1310, endFrame: 1326 },
  { text: "BERDIAMETER EMPAT", startFrame: 1326, endFrame: 1349, emphasis: true },
  { text: "PULUH LIMA METER", startFrame: 1349, endFrame: 1366, emphasis: true },
  { text: "MELAMBANGKAN", startFrame: 1366, endFrame: 1381 },
  { text: "TAHUN KEMERDEKAAN", startFrame: 1381, endFrame: 1420 },
  { text: "DISANGGA DUA BELAS", startFrame: 1420, endFrame: 1444, emphasis: true },
  { text: "PILAR KOKOH LAMBANG", startFrame: 1444, endFrame: 1468 },
  { text: "KELAHIRAN NABI", startFrame: 1468, endFrame: 1485 },
  { text: "MUHAMMAD SERTA LIMA", startFrame: 1485, endFrame: 1526 },
  { text: "LANTAI PENANDA RUKUN", startFrame: 1526, endFrame: 1550 },
  { text: "ISLAM DAN PANCASILA", startFrame: 1550, endFrame: 1592, emphasis: true },
  { text: "TUJUH BELAS TAHUN", startFrame: 1614, endFrame: 1634 },
  { text: "DIBANGUN DI TENGAH", startFrame: 1634, endFrame: 1655 },
  { text: "KRISIS POLITIK", startFrame: 1655, endFrame: 1691 },
  { text: "KINI ISTIQLAL", startFrame: 1691, endFrame: 1710 },
  { text: "BERDIRI MEGAH", startFrame: 1710, endFrame: 1729 },
  { text: "MENAMPUNG DUA RATUS", startFrame: 1729, endFrame: 1754, emphasis: true },
  { text: "RIBU JEMAAH", startFrame: 1754, endFrame: 1783, emphasis: true },
  { text: "BANGUNAN", startFrame: 1804, endFrame: 1818 },
  { text: "BERSEJARAH MANA LAGI", startFrame: 1818, endFrame: 1846 },
  { text: "YANG MAU KITA", startFrame: 1846, endFrame: 1859 },
  { text: "BAHAS", startFrame: 1859, endFrame: 1879, emphasis: true },
  { text: "TULIS DI KOLOM", startFrame: 1900, endFrame: 1922 },
  { text: "KOMENTAR", startFrame: 1922, endFrame: 1946 },
];

// ============================================================================
// 2D VECTOR GRAPHIC NOVEL MASJID ISTIQLAL (KOMPONEN SVG TEMA TIMFORGE)
// ============================================================================
interface IstiqlalMosque2DProps {
  scale?: number;
  highlightPillars?: boolean;
  highlightDome?: boolean;
  highlightMinaret?: boolean;
}

export const IstiqlalMosque2D: React.FC<IstiqlalMosque2DProps> = ({
  scale = 1.0,
  highlightPillars = false,
  highlightDome = false,
  highlightMinaret = false,
}) => {
  const frame = useCurrentFrame();
  const glow = 0.5 + Math.sin(frame * 0.1) * 0.25;

  return (
    <div
      style={{
        position: "relative",
        width: 820 * scale,
        height: 680 * scale,
        filter: "drop-shadow(0 20px 30px rgba(0, 0, 0, 0.45))",
      }}
    >
      <svg
        viewBox="0 0 820 680"
        width="100%"
        height="100%"
        style={{ overflow: "visible" }}
      >
        <defs>
          {/* Marmer putih kemilau khas Istiqlal */}
          <linearGradient id="istiqlalMarble" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fdfefe" />
            <stop offset="40%" stopColor="#f1f5f9" />
            <stop offset="85%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>

          {/* Kubah baja stainless steel 45 meter */}
          <linearGradient id="steelDome" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="25%" stopColor="#e2e8f0" />
            <stop offset="70%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>

          {/* Kisi-kisi roster stainless steel modern */}
          <pattern id="istiqlalLattice" width="20" height="20" patternUnits="userSpaceOnUse">
            <rect width="20" height="20" fill="#f8fafc" />
            <rect x="2" y="2" width="16" height="16" fill="#334155" rx="3" />
            <circle cx="10" cy="10" r="3" fill="#e2e8f0" />
          </pattern>
        </defs>

        {/* --- 1. MENARA TUNGGAL 66.66 METER (SISI KANAN) --- */}
        <g id="minaret">
          {/* Tiang menara langsing */}
          <rect
            x="660"
            y="120"
            width="50"
            height="500"
            rx="4"
            fill={highlightMinaret ? "#fde047" : "url(#steelDome)"}
            stroke="#0f172a"
            strokeWidth="4"
          />
          {/* Garis-garis segmen menara */}
          {[200, 280, 360, 440, 520].map((my, idx) => (
            <line
              key={idx}
              x1="655"
              y1={my}
              x2="715"
              y2={my}
              stroke="#0f172a"
              strokeWidth="4"
            />
          ))}
          {/* Balkon atas menara */}
          <rect x="645" y="110" width="80" height="18" rx="3" fill="#cbd5e1" stroke="#0f172a" strokeWidth="4" />
          {/* Jarum puncak menara (Spire) */}
          <path d="M 685 110 L 685 30" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="685" cy="24" r="7" fill="#eab308" stroke="#0f172a" strokeWidth="3" />
        </g>

        {/* --- 2. KUBAH UTAMA BAJA RAKSASA 45 METER --- */}
        <g id="central-dome">
          {/* Kubah setengah bola bulat sempurna */}
          <path
            d="M 180 280 A 170 170 0 0 1 520 280 Z"
            fill={highlightDome ? "#38bdf8" : "url(#steelDome)"}
            stroke="#0f172a"
            strokeWidth="5"
          />
          {/* Rusuk-rusuk kubah lengkung stainless steel */}
          <path d="M 350 110 Q 300 190 230 280" fill="none" stroke="#475569" strokeWidth="3" />
          <path d="M 350 110 Q 400 190 470 280" fill="none" stroke="#475569" strokeWidth="3" />
          <path d="M 350 110 L 350 280" fill="none" stroke="#475569" strokeWidth="3.5" />

          {/* Mahkota Finial Bulan Bintang di Puncak Kubah */}
          <line x1="350" y1="110" x2="350" y2="70" stroke="#0f172a" strokeWidth="5" />
          <circle cx="350" cy="62" r="9" fill="#facc15" stroke="#0f172a" strokeWidth="3" />
          <path
            d="M 345 54 A 8 8 0 1 1 355 70 A 6 6 0 1 0 345 54 Z"
            fill="#eab308"
          />

          {/* Ring dudukan kubah */}
          <rect
            x="160"
            y="275"
            width="380"
            height="20"
            rx="4"
            fill="#e2e8f0"
            stroke="#0f172a"
            strokeWidth="4"
          />
        </g>

        {/* --- 3. GEDUNG UTAMA 5 LANTAI DENGAN KISI-KISI ROSTER --- */}
        <g id="main-building">
          {/* Dinding utama marmer */}
          <rect
            x="100"
            y="295"
            width="510"
            height="325"
            rx="6"
            fill="url(#istiqlalMarble)"
            stroke="#0f172a"
            strokeWidth="5"
          />

          {/* 5 Lantai Horizontal Strips (Lattice windows) */}
          {[315, 375, 435, 495, 555].map((ly, lIdx) => (
            <g key={lIdx}>
              <rect
                x="120"
                y={ly}
                width="470"
                height="45"
                rx="4"
                fill="url(#istiqlalLattice)"
                stroke="#0f172a"
                strokeWidth="3.5"
              />
            </g>
          ))}

          {/* 12 Tiang / Pilar Penopang Utama (Highlight jika prop aktif) */}
          {highlightPillars && (
            <g id="twelve-pillars" opacity={glow + 0.3}>
              {[140, 180, 220, 260, 300, 340, 380, 420, 460, 500, 540, 570].map((px, pIdx) => (
                <rect
                  key={pIdx}
                  x={px}
                  y="300"
                  width="14"
                  height="315"
                  fill="#facc15"
                  stroke="#0f172a"
                  strokeWidth="2.5"
                />
              ))}
            </g>
          )}

          {/* Gerbang / Tangga Monumental Bawah */}
          <rect
            x="60"
            y="615"
            width="590"
            height="35"
            rx="4"
            fill="#94a3b8"
            stroke="#0f172a"
            strokeWidth="5"
          />
          <rect
            x="30"
            y="645"
            width="650"
            height="25"
            rx="4"
            fill="#64748b"
            stroke="#0f172a"
            strokeWidth="4"
          />
        </g>

        {/* Callout Label Badges jika aktif */}
        {highlightDome && (
          <g transform="translate(190, 80)">
            <rect x="0" y="0" width="160" height="42" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
            <text x="80" y="28" fill="#38bdf8" fontSize="22" fontWeight="900" textAnchor="middle" fontFamily="Impact">
              KUBAH 45 METER
            </text>
          </g>
        )}

        {highlightPillars && (
          <g transform="translate(260, 625)">
            <rect x="0" y="0" width="190" height="42" rx="8" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
            <text x="95" y="28" fill="#facc15" fontSize="22" fontWeight="900" textAnchor="middle" fontFamily="Impact">
              12 PILAR UTAMA
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

// ============================================================================
// MAIN COMPOSITION EXPLAINER (MASJID ISTIQLAL)
// ============================================================================
export const MasjidIstiqlalExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0c10", overflow: "hidden" }}>
      {/* 1. Global Baritone Narration Audio */}
      <Audio src={staticFile("audio/masjid_istiqlal_narasi.mp3")} volume={1} />

      {/* 2. Visual Comic Sequences (6 Dynamic Shots) */}
      <Series>
        {/* ================================================================= */}
        {/* SHOT 1: THE HOOK - KRISTEN PROTESTAN TAAT (0 - 185f / ~6.1s)      */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={185}>
          <CameraShots durationInFrames={185} offset={0} mode="off">
            <AbsoluteFill>
              <ParchmentBg mood="parchment" />
              <SpeedLines intensity={0.3} />

              {/* Masjid Istiqlal in Background */}
              <div
                style={{
                  position: "absolute",
                  bottom: "10%",
                  left: "32%",
                  transform: "translateX(-50%)",
                  zIndex: 10,
                }}
              >
                <IstiqlalMosque2D scale={0.76} />
              </div>

              {/* Friedrich Silaban (Arsitek Berpeci / Kemeja) */}
              <div
                style={{
                  position: "absolute",
                  bottom: "6%",
                  left: "75%",
                  transform: "translateX(-50%)",
                  zIndex: 30,
                }}
              >
                <Stickman
                  pose="proud"
                  face="confident"
                  accessory="none"
                  scale={0.56}
                  flipX={true}
                />
              </div>

              {/* Dramatic Callout Comic Bubble */}
              <div
                style={{
                  position: "absolute",
                  top: "32%",
                  left: "70%",
                  transform: "translate(-50%, -50%)",
                  backgroundColor: "#ffffff",
                  border: "5px solid #000000",
                  padding: "14px 24px",
                  borderRadius: "22px",
                  boxShadow: "0 8px 0 #000000",
                  zIndex: 35,
                }}
              >
                <span
                  style={{
                    fontFamily: "Impact",
                    fontSize: "32px",
                    color: "#dc2626",
                    letterSpacing: "1px",
                  }}
                >
                  KRISTEN PROTESTAN?! 😲
                </span>
              </div>
            </AbsoluteFill>
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 2: SAYEMBARA RAHASIA 1955: "KETUHANAN" (185 - 640f / ~15.1s)  */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={455}>
          <CameraShots durationInFrames={455} offset={1} mode="subtle">
            <AbsoluteFill>
              <ParchmentBg mood="parchment" />
              <SpeedLines intensity={0.4} />

              {/* Secret Envelope Stamp Banner */}
              <div
                style={{
                  position: "absolute",
                  top: "220px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "820px",
                  backgroundColor: "#0f172a",
                  border: "5px solid #eab308",
                  padding: "14px 28px",
                  borderRadius: "16px",
                  boxShadow: "0 10px 0 #000000",
                  zIndex: 40,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "Impact",
                    fontSize: "36px",
                    color: "#facc15",
                    letterSpacing: "1.5px",
                  }}
                >
                  ✉️ SAYEMBARA DESAIN NASIONAL 1955
                </div>
                <div
                  style={{
                    fontFamily: "Impact",
                    fontSize: "26px",
                    color: "#ffffff",
                    marginTop: "2px",
                  }}
                >
                  KARYA BERSANDI: &quot;KETUHANAN&quot; TERPILIH MUTLAK!
                </div>
              </div>

              {/* Blueprint Design of Istiqlal */}
              <div
                style={{
                  position: "absolute",
                  bottom: "10%",
                  left: "34%",
                  transform: "translateX(-50%)",
                  zIndex: 12,
                }}
              >
                <IstiqlalMosque2D scale={0.72} />
              </div>

              {/* Bung Karno Memegang Amplop Rahasia */}
              <div
                style={{
                  position: "absolute",
                  bottom: "6%",
                  left: "76%",
                  transform: "translateX(-50%)",
                  zIndex: 25,
                }}
              >
                <Stickman
                  pose="point_forward"
                  face="confident"
                  accessory="headband"
                  scale={0.54}
                  flipX={true}
                />
              </div>
            </AbsoluteFill>
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 3: DEBAT LOKASI BUNG HATTA & KATEDRAL (640 - 1225f / ~19.5s) */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={585}>
          <CameraShots durationInFrames={585} offset={2} mode="subtle">
            <AbsoluteFill>
              <ParchmentBg mood="parchment" />
              <SpeedLines intensity={0.5} />

              {/* Tolerance Banner */}
              <div
                style={{
                  position: "absolute",
                  top: "220px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "860px",
                  backgroundColor: "#166534",
                  border: "5px solid #000000",
                  padding: "14px 28px",
                  borderRadius: "16px",
                  boxShadow: "0 10px 0 #000000",
                  zIndex: 40,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "Impact",
                    fontSize: "36px",
                    color: "#fef08a",
                    letterSpacing: "1.5px",
                  }}
                >
                  🤝 DIBANGUN DI SEBERANG GEREJA KATEDRAL
                </div>
                <div
                  style={{
                    fontFamily: "Impact",
                    fontSize: "24px",
                    color: "#ffffff",
                    marginTop: "2px",
                  }}
                >
                  MERUNTUHKAN BENTENG PENJAJAH MENJADI SIMBOL TOLERANSI
                </div>
              </div>

              {/* Istiqlal Centered */}
              <div
                style={{
                  position: "absolute",
                  bottom: "8%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 10,
                }}
              >
                <IstiqlalMosque2D scale={0.78} />
              </div>

              {/* Bung Karno & Bung Hatta Berdiskusi Hangat */}
              <div
                style={{
                  position: "absolute",
                  bottom: "6%",
                  left: "22%",
                  transform: "translateX(-50%)",
                  zIndex: 30,
                }}
              >
                <Stickman
                  pose="proud"
                  face="determined"
                  accessory="headband"
                  scale={0.52}
                />
              </div>

              <div
                style={{
                  position: "absolute",
                  bottom: "6%",
                  left: "78%",
                  transform: "translateX(-50%)",
                  zIndex: 30,
                }}
              >
                <Stickman
                  pose="hold_weapon"
                  face="confident"
                  accessory="none"
                  scale={0.52}
                  flipX={true}
                />
              </div>
            </AbsoluteFill>
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 4: FILOSOFI ANGKA: KUBAH 45M & 12 PILAR (1225 - 1600f / ~12.5s)*/}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={375}>
          <CameraShots durationInFrames={375} offset={3} mode="subtle">
            <AbsoluteFill>
              <ParchmentBg mood="spotlight" />
              <SpeedLines intensity={0.5} />

              {/* Philosophy HUD Banner */}
              <div
                style={{
                  position: "absolute",
                  top: "220px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "840px",
                  backgroundColor: "#0f172a",
                  border: "5px solid #38bdf8",
                  padding: "14px 28px",
                  borderRadius: "16px",
                  boxShadow: "0 10px 0 #000000",
                  zIndex: 40,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "Impact",
                    fontSize: "34px",
                    color: "#38bdf8",
                    letterSpacing: "1.5px",
                  }}
                >
                  📐 FALSAFAH ARSITEKTUR ISLAM & BANGSA:
                </div>
                <div
                  style={{
                    fontFamily: "Impact",
                    fontSize: "24px",
                    color: "#f8fafc",
                    marginTop: "2px",
                  }}
                >
                  KUBAH 45M (1945) • 12 PILAR (RABIUL AWWAL) • 5 LANTAI (RUKUN ISLAM)
                </div>
              </div>

              {/* Istiqlal with Highlighted Dome & 12 Pillars */}
              <div
                style={{
                  position: "absolute",
                  bottom: "8%",
                  left: "48%",
                  transform: "translateX(-50%)",
                  zIndex: 12,
                }}
              >
                <IstiqlalMosque2D
                  scale={0.82}
                  highlightDome={true}
                  highlightPillars={true}
                  highlightMinaret={true}
                />
              </div>
            </AbsoluteFill>
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 5: 17 TAHUN PEMBANGUNAN & KAPASITAS (1600 - 1795f / ~6.5s)   */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={195}>
          <CameraShots durationInFrames={195} offset={4} mode="subtle">
            <AbsoluteFill>
              <ParchmentBg mood="parchment" />
              <SpeedLines intensity={0.6} />

              {/* Triumph Record Badge */}
              <div
                style={{
                  position: "absolute",
                  top: "220px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "820px",
                  backgroundColor: "#15803d",
                  border: "5px solid #000000",
                  padding: "14px 28px",
                  borderRadius: "16px",
                  boxShadow: "0 10px 0 #000000",
                  zIndex: 40,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "Impact",
                    fontSize: "36px",
                    color: "#ffffff",
                    letterSpacing: "1.5px",
                  }}
                >
                  🕌 DIRESMIKAN 22 FEBRUARI 1978
                </div>
                <div
                  style={{
                    fontFamily: "Impact",
                    fontSize: "38px",
                    color: "#fef08a",
                    marginTop: "2px",
                  }}
                >
                  DAYA TAMPUNG: 200.000 JEMAAH!
                </div>
              </div>

              {/* Majestic Istiqlal */}
              <div
                style={{
                  position: "absolute",
                  bottom: "8%",
                  left: "38%",
                  transform: "translateX(-50%)",
                  zIndex: 15,
                }}
              >
                <IstiqlalMosque2D scale={0.8} />
              </div>

              {/* Proud Architect Stickman */}
              <div
                style={{
                  position: "absolute",
                  bottom: "6%",
                  left: "78%",
                  transform: "translateX(-50%)",
                  zIndex: 30,
                }}
              >
                <Stickman
                  pose="proud"
                  face="confident"
                  accessory="none"
                  scale={0.54}
                  flipX={true}
                />
              </div>
            </AbsoluteFill>
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 6: OUTRO CTA AUDIENS TEMPLATE (1795 - 1990f / ~6.5s)         */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={195}>
          <CameraShots durationInFrames={195} offset={5} mode="off">
            <AbsoluteFill>
              <ParchmentBg mood="parchment" />
              <SpeedLines intensity={0.4} />

              {/* Masjid Istiqlal Centered at Bottom */}
              <div
                style={{
                  position: "absolute",
                  bottom: "2%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 12,
                }}
              >
                <IstiqlalMosque2D scale={0.72} />
              </div>

              {/* Outro CTA Template Sesuai Standar Channel The Architales */}
              <OutroCTA
                categoryLabel="SEJARAH NUSANTARA"
                headingWhite="BANGUNAN SEJARAH"
                headingGold="MANA LAGI?"
                commentUser="@kamu"
                commentText="CANDI BOROBUDUR MIN!"
                bottomBannerText="TULIS DI KOLOM KOMENTAR 👇"
                centerY={350}
                showButtons={true}
              />
            </AbsoluteFill>
          </CameraShots>
        </Series.Sequence>
      </Series>

      {/* 3. CoverBadge Detik 0 (IG Grid 1:1 Safe Zone Y: 420-1500) */}
      <CoverBadge
        label="SEJARAH INDONESIA"
        title="ARSITEK ISTIQLAL!"
        titleUntil={45}
        dockAt={60}
      />

      {/* 4. Global Kinetic Subtitle di Dada / Tengah Layar */}
      <KineticSubtitle words={SUBTITLE_WORDS} />

      {/* 5. Persistent Watermark Kapsul Pojok Kanan Atas */}
      <Watermark channelName="The Architales" />
    </AbsoluteFill>
  );
};

