import React from "react";
import {
  AbsoluteFill,
  interpolate,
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
// 67.4 detik audio @ 30 FPS + padding = 2060 frames (~68.6s)
export const DURATION_IN_FRAMES = 2060;

// ============================================================================
// TIMELINE KINETIC SUBTITLE (ANTI-DRIFT 100% VERBATIM DARI WORD-BOUNDARY TTS)
// ============================================================================
const SUBTITLE_WORDS: KineticWord[] = [
  { text: "MENARA PISA MIRING", startFrame: 3, endFrame: 26 },
  { text: "BUKAN KARENA", startFrame: 26, endFrame: 41 },
  { text: "DISENGAJA ATAU", startFrame: 41, endFrame: 60 },
  { text: "KUTUKAN", startFrame: 60, endFrame: 87, emphasis: true },
  { text: "TAPI MURNI KARENA", startFrame: 87, endFrame: 112 },
  { text: "KESALAHAN FATAL", startFrame: 112, endFrame: 134, emphasis: true },
  { text: "ARSITEKNYA", startFrame: 134, endFrame: 161 },
  { text: "TAHUN 1173", startFrame: 182, endFrame: 245 },
  { text: "MENARA LONCENG MEGAH", startFrame: 245, endFrame: 270 },
  { text: "SEBERAT EMPAT BELAS", startFrame: 270, endFrame: 294 },
  { text: "RIBU TON INI", startFrame: 294, endFrame: 312 },
  { text: "NEKAT DIBANGUN DI", startFrame: 312, endFrame: 335 },
  { text: "ATAS FONDASI SEDALAM", startFrame: 335, endFrame: 368 },
  { text: "TIGA METER SAJA", startFrame: 368, endFrame: 404, emphasis: true },
  { text: "PADAHAL TANAH DI", startFrame: 425, endFrame: 447 },
  { text: "BAWAHNYA ADALAH RAWA", startFrame: 447, endFrame: 479 },
  { text: "LUMPUR LEMBEK", startFrame: 479, endFrame: 505 },
  { text: "BARU NAIK LANTAI", startFrame: 527, endFrame: 548 },
  { text: "TIGA MENARA INI", startFrame: 548, endFrame: 586 },
  { text: "LANGSUNG AMBLAS DAN", startFrame: 586, endFrame: 612 },
  { text: "MIRING KE SELATAN", startFrame: 612, endFrame: 643, emphasis: true },
  { text: "TAPI IRONISNYA", startFrame: 665, endFrame: 702 },
  { text: "PERANG BERDARAH", startFrame: 702, endFrame: 718, emphasis: true },
  { text: "MELAWAN GENOA", startFrame: 718, endFrame: 736 },
  { text: "MENUNDA PROYEK INI", startFrame: 736, endFrame: 762 },
  { text: "SELAMA HAMPIR SEABAD", startFrame: 762, endFrame: 802 },
  { text: "JEDA PERANG INILAH", startFrame: 823, endFrame: 852 },
  { text: "YANG", startFrame: 852, endFrame: 856 },
  { text: "MENYELAMATKAN", startFrame: 856, endFrame: 873, emphasis: true },
  { text: "MENARA PISA", startFrame: 873, endFrame: 899 },
  { text: "TANAH DI BAWAHNYA", startFrame: 921, endFrame: 946 },
  { text: "SEMPAT MEMADAT ALAMI", startFrame: 946, endFrame: 975 },
  { text: "SEBELUM BEBAN", startFrame: 975, endFrame: 993 },
  { text: "DELAPAN LANTAI", startFrame: 993, endFrame: 1010 },
  { text: "TUNTAS", startFrame: 1010, endFrame: 1032 },
  { text: "TAHUN 1990", startFrame: 1054, endFrame: 1117 },
  { text: "KEMIRINGANNYA", startFrame: 1117, endFrame: 1133 },
  { text: "MENCAPAI TITIK", startFrame: 1133, endFrame: 1152 },
  { text: "KRITIS LIMA KOMA", startFrame: 1152, endFrame: 1176 },
  {
    text: "LIMA DERAJAT DAN",
    startFrame: 1176,
    endFrame: 1200,
    emphasis: true,
  },
  { text: "NYARIS RUNTUH", startFrame: 1200, endFrame: 1218, emphasis: true },
  { text: "SEKETIKA", startFrame: 1218, endFrame: 1241 },
  { text: "APAKAH MENARANYA", startFrame: 1262, endFrame: 1287 },
  { text: "DIBONGKAR", startFrame: 1287, endFrame: 1312, emphasis: true },
  { text: "TERNYATA TIDAK", startFrame: 1333, endFrame: 1369, emphasis: true },
  { text: "PARA INSINYUR", startFrame: 1390, endFrame: 1408 },
  { text: "MENGIKAT MENARA", startFrame: 1408, endFrame: 1428 },
  {
    text: "DENGAN KABEL BAJA",
    startFrame: 1428,
    endFrame: 1451,
    emphasis: true,
  },
  { text: "RAKSASA", startFrame: 1451, endFrame: 1480 },
  { text: "MEMASANG RATUSAN TON", startFrame: 1480, endFrame: 1510 },
  { text: "TIMBEL", startFrame: 1510, endFrame: 1518 },
  { text: "PENYEIMBANG", startFrame: 1518, endFrame: 1547 },
  { text: "LALU MENYEDOT TANAH", startFrame: 1547, endFrame: 1573 },
  { text: "DARI SISI YANG", startFrame: 1573, endFrame: 1591 },
  { text: "BERLAWANAN", startFrame: 1591, endFrame: 1616 },
  { text: "HASILNYA", startFrame: 1638, endFrame: 1668 },
  { text: "MENARA BERHASIL", startFrame: 1668, endFrame: 1688 },
  { text: "DITARIK TEGAK EMPAT", startFrame: 1688, endFrame: 1713 },
  {
    text: "PULUH SENTIMETER DAN",
    startFrame: 1713,
    endFrame: 1740,
    emphasis: true,
  },
  { text: "AMAN UNTUK TIGA", startFrame: 1740, endFrame: 1766 },
  { text: "ABAD KE DEPAN", startFrame: 1766, endFrame: 1793 },
  { text: "MENURUT KALIAN", startFrame: 1814, endFrame: 1850 },
  { text: "MENARA PISA LEBIH", startFrame: 1850, endFrame: 1872 },
  {
    text: "KEREN TETAP MIRING",
    startFrame: 1872,
    endFrame: 1894,
    emphasis: true,
  },
  { text: "ATAU SENGAJA", startFrame: 1894, endFrame: 1912 },
  {
    text: "DITEGAKKAN TOTAL",
    startFrame: 1912,
    endFrame: 1943,
    emphasis: true,
  },
  { text: "TULIS PENDAPATMU DI", startFrame: 1965, endFrame: 1992 },
  { text: "KOLOM KOMENTAR", startFrame: 1992, endFrame: 2023 },
];

// ============================================================================
// 2D VECTOR GRAPHIC NOVEL PISA TOWER (KOMPONEN SVG TEMA TIMFORGE)
// ============================================================================
interface PisaTower2DProps {
  tilt?: number; // derajat kemiringan (positif = miring ke kanan / selatan)
  scale?: number;
  showCables?: boolean;
  showCounterweights?: boolean;
  showDrills?: boolean;
  builtTiers?: number; // 3 saat awal pembangunan, 8 saat tuntas
}

export const PisaTower2D: React.FC<PisaTower2DProps> = ({
  tilt = 4.0,
  scale = 1.0,
  showCables = false,
  showCounterweights = false,
  showDrills = false,
  builtTiers = 8,
}) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame * 0.08) * 0.2; // slight micro sway

  return (
    <div
      style={{
        position: "relative",
        width: 460 * scale,
        height: 1050 * scale,
        transformOrigin: "bottom center",
        transform: `rotate(${tilt + sway}deg)`,
        filter: "drop-shadow(0 25px 35px rgba(0, 0, 0, 0.45))",
      }}
    >
      <svg
        viewBox="0 0 460 1050"
        width="100%"
        height="100%"
        style={{ overflow: "visible" }}
      >
        <defs>
          <linearGradient id="pisaMarble" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fdf6e7" />
            <stop offset="35%" stopColor="#f4ebd9" />
            <stop offset="85%" stopColor="#dfd2bc" />
            <stop offset="100%" stopColor="#bfae93" />
          </linearGradient>
          <linearGradient id="pisaShade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2c221a" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#1a120c" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* --- TIER 1: BASE SOLID LANTAI 1 --- */}
        <g id="base-tier">
          <rect
            x="110"
            y="900"
            width="240"
            height="140"
            rx="4"
            fill="url(#pisaMarble)"
            stroke="#1a120c"
            strokeWidth="5"
          />
          <rect
            x="110"
            y="900"
            width="240"
            height="140"
            fill="url(#pisaShade)"
          />
          {/* Base blind arcades */}
          {[130, 165, 200, 235, 270, 305].map((x, idx) => (
            <g key={idx}>
              <path
                d={`M ${x} 1030 L ${x} 940 Q ${x + 12.5} 920 ${x + 25} 940 L ${x + 25} 1030 Z`}
                fill="#3a2e24"
                stroke="#1a120c"
                strokeWidth="3.5"
              />
              <circle cx={x + 12.5} cy={935} r="3" fill="#fdf6e7" />
            </g>
          ))}
          {/* Doorway */}
          <path
            d="M 215 1040 L 215 970 Q 230 955 245 970 L 245 1040 Z"
            fill="#120c08"
            stroke="#1a120c"
            strokeWidth="4"
          />
        </g>

        {/* --- TIER 2 & 3: LANTAI AWAL (SELALU TERBANGUN) --- */}
        {[2, 3].map((tier) => {
          const y = 900 - (tier - 1) * 110;
          return (
            <g key={tier} id={`tier-${tier}`}>
              {/* Balcony slab */}
              <rect
                x="95"
                y={y + 98}
                width="270"
                height="14"
                rx="3"
                fill="#f4ebd9"
                stroke="#1a120c"
                strokeWidth="4"
              />
              {/* Wall behind gallery */}
              <rect
                x="120"
                y={y}
                width="220"
                height="100"
                fill="url(#pisaMarble)"
                stroke="#1a120c"
                strokeWidth="4"
              />
              {/* Pillars and Arches */}
              {[105, 133, 161, 189, 217, 245, 273, 301, 329].map((px, pIdx) => (
                <g key={pIdx}>
                  <rect
                    x={px}
                    y={y + 12}
                    width="6"
                    height="86"
                    fill="#fffdf8"
                    stroke="#1a120c"
                    strokeWidth="2.5"
                  />
                  <path
                    d={`M ${px} ${y + 16} Q ${px + 14} ${y - 4} ${px + 28} ${y + 16}`}
                    fill="none"
                    stroke="#1a120c"
                    strokeWidth="3"
                  />
                </g>
              ))}
            </g>
          );
        })}

        {/* --- TIER 4 HINGGA 7: LANTAI LANJUTAN --- */}
        {builtTiers >= 4 &&
          [4, 5, 6, 7].map((tier) => {
            const y = 900 - (tier - 1) * 110;
            return (
              <g key={tier} id={`tier-${tier}`}>
                <rect
                  x="100"
                  y={y + 98}
                  width="260"
                  height="14"
                  rx="3"
                  fill="#f4ebd9"
                  stroke="#1a120c"
                  strokeWidth="4"
                />
                <rect
                  x="122"
                  y={y}
                  width="216"
                  height="100"
                  fill="url(#pisaMarble)"
                  stroke="#1a120c"
                  strokeWidth="4"
                />
                {[110, 137, 164, 191, 218, 245, 272, 299, 326].map(
                  (px, pIdx) => (
                    <g key={pIdx}>
                      <rect
                        x={px}
                        y={y + 12}
                        width="6"
                        height="86"
                        fill="#fffdf8"
                        stroke="#1a120c"
                        strokeWidth="2.5"
                      />
                      <path
                        d={`M ${px} ${y + 16} Q ${px + 13.5} ${y - 4} ${px + 27} ${y + 16}`}
                        fill="none"
                        stroke="#1a120c"
                        strokeWidth="3"
                      />
                    </g>
                  ),
                )}
              </g>
            );
          })}

        {/* --- TIER 8: BELFRY (PUNCAK LONCENG) --- */}
        {builtTiers >= 8 && (
          <g id="belfry-tier">
            {/* Base platform */}
            <rect
              x="115"
              y="225"
              width="230"
              height="16"
              rx="4"
              fill="#f4ebd9"
              stroke="#1a120c"
              strokeWidth="4"
            />
            {/* Belfry room */}
            <rect
              x="135"
              y="110"
              width="190"
              height="120"
              rx="6"
              fill="url(#pisaMarble)"
              stroke="#1a120c"
              strokeWidth="4.5"
            />
            {/* Bells inside arches */}
            {[155, 205, 255].map((bx, bIdx) => (
              <g key={bIdx}>
                <path
                  d={`M ${bx} 210 L ${bx} 145 Q ${bx + 20} 125 ${bx + 40} 145 L ${bx + 40} 210 Z`}
                  fill="#2c221a"
                  stroke="#1a120c"
                  strokeWidth="3"
                />
                {/* Bronze Bell */}
                <path
                  d={`M ${bx + 14} 165 Q ${bx + 20} 155 ${bx + 26} 165 L ${bx + 29} 185 L ${bx + 11} 185 Z`}
                  fill="#c29342"
                  stroke="#1a120c"
                  strokeWidth="2"
                />
                <circle cx={bx + 20} cy={188} r="3" fill="#6d4b1a" />
              </g>
            ))}
            {/* Top crown roof */}
            <path
              d="M 130 110 L 230 40 L 330 110 Z"
              fill="#dfd2bc"
              stroke="#1a120c"
              strokeWidth="5"
            />
            {/* Flag on top */}
            <line
              x1="230"
              y1="40"
              x2="230"
              y2="0"
              stroke="#1a120c"
              strokeWidth="4"
            />
            <polygon
              points="230,0 275,15 230,30"
              fill="#dc2626"
              stroke="#1a120c"
              strokeWidth="2.5"
            />
          </g>
        )}

        {/* --- REKAYASA PENYELAMATAN: KABEL BAJA, TIMBEL, & DRILL (SHOT 5) --- */}
        {showCables && (
          <g id="rescue-cables">
            {/* Steel cables pulling from left (North) */}
            <line
              x1="-120"
              y1="450"
              x2="115"
              y2="400"
              stroke="#475569"
              strokeWidth="9"
              strokeDasharray="16,6"
            />
            <line
              x1="-120"
              y1="465"
              x2="115"
              y2="415"
              stroke="#1e293b"
              strokeWidth="5"
            />
            <line
              x1="-140"
              y1="680"
              x2="110"
              y2="650"
              stroke="#475569"
              strokeWidth="9"
              strokeDasharray="16,6"
            />
            <line
              x1="-140"
              y1="695"
              x2="110"
              y2="665"
              stroke="#1e293b"
              strokeWidth="5"
            />
            {/* Harness ring around tower */}
            <rect
              x="110"
              y="395"
              width="240"
              height="24"
              rx="6"
              fill="#334155"
              stroke="#0f172a"
              strokeWidth="4"
            />
            <rect
              x="105"
              y="645"
              width="250"
              height="24"
              rx="6"
              fill="#334155"
              stroke="#0f172a"
              strokeWidth="4"
            />
          </g>
        )}

        {showCounterweights && (
          <g id="counterweights">
            {/* 600 tons of lead ingots stacked on the north side */}
            <g transform="translate(10, 840)">
              <rect
                x="0"
                y="0"
                width="85"
                height="180"
                rx="4"
                fill="#64748b"
                stroke="#0f172a"
                strokeWidth="4"
              />
              {[0, 30, 60, 90, 120, 150].map((wy, widx) => (
                <line
                  key={widx}
                  x1="0"
                  y1={wy}
                  x2="85"
                  y2={wy}
                  stroke="#334155"
                  strokeWidth="3"
                />
              ))}
              <text
                x="42"
                y="100"
                fill="#ffffff"
                fontSize="22"
                fontWeight="900"
                textAnchor="middle"
                fontFamily="Impact"
              >
                600T
              </text>
            </g>
          </g>
        )}

        {showDrills && (
          <g id="underexcavation-drills">
            {/* Soil suction drill pipes under north side */}
            <path
              d="M -60 1020 L 140 1010"
              stroke="#eab308"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M -60 1050 L 160 1040"
              stroke="#ca8a04"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <circle cx="140" cy="1010" r="10" fill="#dc2626" />
            <circle cx="160" cy="1040" r="10" fill="#dc2626" />
          </g>
        )}
      </svg>
    </div>
  );
};

// ============================================================================
// MAIN COMPOSITION EXPLAINER (MENARA PISA)
// ============================================================================
export const MenaraPisaExplainer: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0c10", overflow: "hidden" }}>
      {/* 1. Global Baritone Narration Audio */}
      <Audio src={staticFile("audio/menara_pisa_narasi.mp3")} volume={1} />

      {/* 2. Visual Comic Sequences (6 Dynamic Shots) */}
      <Series>
        {/* ================================================================= */}
        {/* SHOT 1: THE HOOK - MISTERI KESALAHAN ARSITEK (0 - 175f / ~5.8s)   */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={175}>
          <CameraShots durationInFrames={175} offset={0} mode="off">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.3} />

                  {/* Pisa Tower tilted in background */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "8%",
                      left: "34%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <PisaTower2D tilt={4.8} scale={0.78} builtTiers={8} />
                  </div>

                  {/* Stickman Architect Panic (Proporsional & Aman dari Crop) */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "6%",
                      left: "72%",
                      transform: "translateX(-50%)",
                      zIndex: 30,
                    }}
                  >
                    <Stickman
                      pose="shocked"
                      face="shocked"
                      accessory="none"
                      scale={0.58}
                      flipX={true}
                    />
                  </div>

                  {/* Dramatic Callout Comic Bubble */}
                  <div
                    style={{
                      position: "absolute",
                      top: "32%",
                      left: "68%",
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
                        fontSize: "34px",
                        color: "#dc2626",
                        letterSpacing: "1px",
                      }}
                    >
                      KOK MIRING?! 😱
                    </span>
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 2: TAHUN 1173 - FONDASI 3 METER DI RAWA (175 - 650f / ~15.8s)*/}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={475}>
          <CameraShots durationInFrames={475} offset={1} mode="subtle">
            {(() => {
              const relFrame = frame - 175;
              const progressiveTilt = interpolate(
                relFrame,
                [60, 380],
                [0.5, 4.2],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              );
              const sinkY = interpolate(relFrame, [60, 380], [0, 40], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });

              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.4} />

                  {/* Cutaway Cross Section of Underground Soil (3 Meter Danger Foundation) */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: "320px",
                      backgroundColor: "#543d2b",
                      borderTop: "8px solid #1a120c",
                      zIndex: 15,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      padding: "20px 36px",
                    }}
                  >
                    {/* Layer indicator */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div
                        style={{
                          backgroundColor: "#dc2626",
                          color: "#ffffff",
                          fontFamily: "Impact",
                          fontSize: "28px",
                          padding: "6px 18px",
                          borderRadius: "8px",
                          border: "3px solid #000000",
                        }}
                      >
                        ⚠️ FONDASI CUMA 3 METER!
                      </div>
                      <div
                        style={{
                          backgroundColor: "#1e293b",
                          color: "#38bdf8",
                          fontFamily: "Impact",
                          fontSize: "26px",
                          padding: "6px 18px",
                          borderRadius: "8px",
                          border: "3px solid #000000",
                        }}
                      >
                        BERAT: 14.000 TON
                      </div>
                    </div>

                    <div
                      style={{
                        color: "#d6c7b2",
                        fontFamily: "Impact",
                        fontSize: "26px",
                        letterSpacing: "1.5px",
                      }}
                    >
                      TANAH LUMPUR & RAWA LEMBEK (AMBLAS)
                    </div>
                  </div>

                  {/* Pisa Tower sinking in soil */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: `${240 - sinkY}px`,
                      left: "32%",
                      transform: "translateX(-50%)",
                      zIndex: 12,
                    }}
                  >
                    <PisaTower2D
                      tilt={progressiveTilt}
                      scale={0.72}
                      builtTiers={3}
                    />
                  </div>

                  {/* Stickman Construction Worker (Proporsional & Tidak Terpotong) */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "240px",
                      left: "74%",
                      transform: "translateX(-50%)",
                      zIndex: 25,
                    }}
                  >
                    <Stickman
                      pose="point_forward"
                      face="shocked"
                      accessory="none"
                      scale={0.52}
                      flipX={true}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 3: PERANG GENOA 100 TAHUN PENYELAMAT (650 - 1040f / ~13.0s)  */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={390}>
          <CameraShots durationInFrames={390} offset={2} mode="subtle">
            {(() => {
              const relFrame = frame - 650;
              const clashAnim = Math.sin(relFrame * 0.3) * 6;

              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.6} />

                  {/* Big Banner Stamp: JEDA PERANG 100 TAHUN (Di bawah safe zone agar tidak tabrakan) */}
                  <div
                    style={{
                      position: "absolute",
                      top: "230px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "820px",
                      backgroundColor: "#991b1b",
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
                        fontSize: "38px",
                        color: "#fef08a",
                        letterSpacing: "1.5px",
                      }}
                    >
                      ⚔️ PERANG MENUNDA 100 TAHUN!
                    </div>
                    <div
                      style={{
                        fontFamily: "Impact",
                        fontSize: "24px",
                        color: "#ffffff",
                        marginTop: "2px",
                      }}
                    >
                      TANAH SEMPAT MEMADAT ALAMI
                    </div>
                  </div>

                  {/* Half-Built Tower in Center Background */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "8%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                    }}
                  >
                    <PisaTower2D tilt={3.8} scale={0.68} builtTiers={4} />
                  </div>

                  {/* Duel Stickman Soldiers (Pisa vs Genoa) - Skala Proporsional */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "6%",
                      left: `calc(24% + ${clashAnim}px)`,
                      transform: "translateX(-50%)",
                      zIndex: 30,
                    }}
                  >
                    <Stickman
                      pose="lunge_action"
                      face="determined"
                      accessory="headband"
                      prop="sword"
                      scale={0.54}
                    />
                  </div>

                  <div
                    style={{
                      position: "absolute",
                      bottom: "6%",
                      left: `calc(76% - ${clashAnim}px)`,
                      transform: "translateX(-50%)",
                      zIndex: 30,
                    }}
                  >
                    <Stickman
                      pose="hold_weapon"
                      face="determined"
                      accessory="turban"
                      prop="sword"
                      scale={0.54}
                      flipX={true}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 4: KRISIS 1990 - 5.5 DERAJAT (DIBONGKAR? TIDAK!) (1040-1380f)*/}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={340}>
          <CameraShots durationInFrames={340} offset={3} mode="subtle">
            {(() => {
              const relFrame = frame - 1040;
              const flash = relFrame > 240 && relFrame % 10 < 5;

              return (
                <AbsoluteFill>
                  <ParchmentBg mood="spotlight" />
                  <SpeedLines intensity={0.5} />

                  {/* Emergency Warning Signs */}
                  <div
                    style={{
                      position: "absolute",
                      top: "220px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "820px",
                      backgroundColor: flash ? "#dc2626" : "#0f172a",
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
                        fontSize: "38px",
                        color: "#ffffff",
                        letterSpacing: "1.5px",
                      }}
                    >
                      🚨 1990: MIRING KRITIS 5,5°!
                    </div>
                    <div
                      style={{
                        fontFamily: "Impact",
                        fontSize: "28px",
                        color: "#facc15",
                      }}
                    >
                      NYARIS RUNTUH TOTAL
                    </div>
                  </div>

                  {/* Danger Lean Tower */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "8%",
                      left: "34%",
                      transform: "translateX(-50%)",
                      zIndex: 12,
                    }}
                  >
                    <PisaTower2D tilt={5.5} scale={0.76} builtTiers={8} />
                  </div>

                  {/* Big Stamp Question / Answer */}
                  {relFrame >= 180 && (
                    <div
                      style={{
                        position: "absolute",
                        top: "42%",
                        right: "8%",
                        transform: "rotate(-8deg)",
                        backgroundColor: "#ffffff",
                        border: "6px solid #dc2626",
                        padding: "14px 24px",
                        borderRadius: "16px",
                        boxShadow: "0 10px 0 #000000",
                        zIndex: 45,
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "Impact",
                          fontSize: "28px",
                          color: "#1e293b",
                        }}
                      >
                        DIBONGKAR?
                      </div>
                      <div
                        style={{
                          fontFamily: "Impact",
                          fontSize: "48px",
                          color: "#dc2626",
                        }}
                      >
                        TIDAK! ❌
                      </div>
                    </div>
                  )}

                  {/* Anxious Inspector Stickman (Proporsional) */}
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
                      pose="shocked"
                      face="shivering_cry"
                      accessory="colonial_hat"
                      scale={0.54}
                      flipX={true}
                    />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 5: OPERASI PENYELAMATAN REKAYASA TEKNIK (1380 - 1800f / ~14s)*/}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={420}>
          <CameraShots durationInFrames={420} offset={4} mode="subtle">
            {(() => {
              const relFrame = frame - 1380;
              const straightenedTilt = interpolate(
                relFrame,
                [120, 360],
                [5.5, 3.99],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              );

              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.4} />

                  {/* Technical Operation HUD Banner */}
                  <div
                    style={{
                      position: "absolute",
                      top: "220px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "860px",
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
                        fontSize: "32px",
                        color: "#38bdf8",
                        letterSpacing: "1.5px",
                      }}
                    >
                      ⚙️ OPERASI PENYELAMATAN:
                    </div>
                    <div
                      style={{
                        fontFamily: "Impact",
                        fontSize: "24px",
                        color: "#f8fafc",
                        marginTop: "2px",
                      }}
                    >
                      KABEL BAJA + 600T TIMBEL + SEDOT TANAH
                    </div>
                  </div>

                  {/* Pisa Tower being rescued */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "8%",
                      left: "38%",
                      transform: "translateX(-50%)",
                      zIndex: 15,
                    }}
                  >
                    <PisaTower2D
                      tilt={straightenedTilt}
                      scale={0.76}
                      showCables={true}
                      showCounterweights={true}
                      showDrills={true}
                      builtTiers={8}
                    />
                  </div>

                  {/* Straightening Result Badge */}
                  {relFrame > 220 && (
                    <div
                      style={{
                        position: "absolute",
                        top: "42%",
                        right: "6%",
                        backgroundColor: "#16a34a",
                        border: "5px solid #000000",
                        padding: "14px 20px",
                        borderRadius: "16px",
                        boxShadow: "0 8px 0 #000000",
                        zIndex: 45,
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "Impact",
                          fontSize: "24px",
                          color: "#ffffff",
                        }}
                      >
                        BERHASIL DITARIK
                      </div>
                      <div
                        style={{
                          fontFamily: "Impact",
                          fontSize: "44px",
                          color: "#fef08a",
                        }}
                      >
                        40 CM! ✅
                      </div>
                      <div
                        style={{
                          fontFamily: "Impact",
                          fontSize: "20px",
                          color: "#ffffff",
                        }}
                      >
                        AMAN 300 TAHUN
                      </div>
                    </div>
                  )}

                  {/* Proud Lead Engineer Stickman */}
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
              );
            })()}
          </CameraShots>
        </Series.Sequence>

        {/* ================================================================= */}
        {/* SHOT 6: OUTRO CTA AUDIENS TEMPLATE (1800 - 2060f / ~8.6s)         */}
        {/* ================================================================= */}
        <Series.Sequence durationInFrames={260}>
          <CameraShots durationInFrames={260} offset={5} mode="off">
            {(() => {
              return (
                <AbsoluteFill>
                  <ParchmentBg mood="parchment" />
                  <SpeedLines intensity={0.4} />

                  {/* Tower Centered at Bottom */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "2%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 12,
                    }}
                  >
                    <PisaTower2D tilt={3.99} scale={0.72} builtTiers={8} />
                  </div>

                  {/* Outro CTA Template Sesuai Referensi Channel The Architales */}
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

      {/* 3. CoverBadge Detik 0 (IG Grid 1:1 Safe Zone Y: 420-1500) */}
      <CoverBadge
        label="MISTERI DUNIA"
        title="KESALAHAN ARSITEK!"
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
