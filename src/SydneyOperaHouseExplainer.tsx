import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Series,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CoverBadge,
  KineticSubtitle,
  KineticWord,
  SpeedLines,
  Stickman,
  Watermark,
} from "./components/timeforge";
import kineticSubtitlesData from "../content/sydney-opera-house/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 2171; // 71.38s @ 30 FPS

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// REUSABLE COMPONENT: DETAILED SYDNEY OPERA HOUSE ARCHITECTURE
// Iconic Interlocking Vaulted Precast Concrete Shells, Chevron Ceramic Ribs,
// Bronze Glass Curtain Walls, and Red-Granite Bennelong Point Podium & Stairs
// ============================================================================
const SydneyOperaHouseStructure: React.FC<{
  mode?: "complete" | "crisis_wireframe" | "spherical_ribs" | "acoustic_cutaway";
  sparklePhase?: number;
}> = ({ mode = "complete", sparklePhase = 0 }) => {
  const isWireframe = mode === "crisis_wireframe";
  const isRibs = mode === "spherical_ribs";
  const isCutaway = mode === "acoustic_cutaway";

  const shellFill = isWireframe
    ? "rgba(239, 68, 68, 0.18)"
    : isRibs
    ? "#cbd5e1"
    : "#f8fafc";
  const shellStroke = isWireframe ? "#ef4444" : "#0f172a";
  const ribStroke = isWireframe ? "#f87171" : isRibs ? "#0284c7" : "#cbd5e1";

  return (
    <g transform="translate(0, 125)">
      {/* Distant Sydney Harbour Bridge Silhouette on Left Horizon */}
      <g transform="translate(20, 920)" opacity="0.48">
        <path
          d="M 0 180 Q 190 10 380 180"
          fill="none"
          stroke="#475569"
          strokeWidth="12"
        />
        <path
          d="M 0 180 Q 190 55 380 180"
          fill="none"
          stroke="#475569"
          strokeWidth="8"
        />
        {[40, 85, 130, 175, 220, 265, 310, 345].map((bx) => (
          <line key={bx} x1={bx} y1="95" x2={bx} y2="180" stroke="#475569" strokeWidth="4" />
        ))}
        <rect x="-5" y="110" width="28" height="75" fill="#334155" />
        <rect x="360" y="110" width="28" height="75" fill="#334155" />
      </g>

      {/* ================================================================== */}
      {/* GROUP 1 (LEFT): CONCERT HALL INTERLOCKING VAULTED SHELLS           */}
      {/* ================================================================== */}
      <g>
        {/* Rear / Side Shell A1 */}
        <path
          d="M 95 1030 Q 105 740 245 615 Q 290 820 275 1030 Z"
          fill={shellFill}
          stroke={shellStroke}
          strokeWidth="5"
          strokeDasharray={isWireframe ? "14 8" : undefined}
        />
        {/* Main Tallest Concert Hall Shell A2 */}
        <path
          d="M 165 1030 Q 195 620 385 495 Q 445 760 415 1030 Z"
          fill={isCutaway ? "#1e1b4b" : shellFill}
          stroke={shellStroke}
          strokeWidth="5.5"
          strokeDasharray={isWireframe ? "14 8" : undefined}
        />
        {/* Precast Concrete Spherical Ribs on Shell A2 */}
        {!isCutaway && (
          <g stroke={ribStroke} strokeWidth={isRibs ? "4" : "2.5"} fill="none">
            <path d="M 205 1030 Q 230 680 385 495" />
            <path d="M 250 1030 Q 275 720 385 495" />
            <path d="M 295 1030 Q 320 760 385 495" />
            <path d="M 345 1030 Q 365 810 385 495" />
          </g>
        )}

        {/* X-RAY ACOUSTIC CUTAWAY OF MAIN CONCERT HALL (Scene 5) */}
        {isCutaway && (
          <g>
            {/* Warm Timber Birch Acoustic Vault Lining */}
            <path
              d="M 185 1020 Q 215 660 380 535 Q 425 770 400 1020 Z"
              fill="#78350f"
              stroke="#facc15"
              strokeWidth="4"
            />
            {/* Suspended Magenta Acoustic Petal Reflectors */}
            {[
              { cx: 295, cy: 680, r: 22 },
              { cx: 345, cy: 705, r: 24 },
              { cx: 265, cy: 735, r: 20 },
              { cx: 325, cy: 760, r: 22 },
              { cx: 375, cy: 775, r: 19 },
            ].map((petal, idx) => (
              <g key={`petal-${idx}`}>
                <line
                  x1={petal.cx}
                  y1={petal.cy - 55}
                  x2={petal.cx}
                  y2={petal.cy}
                  stroke="#fef08a"
                  strokeWidth="2"
                />
                <ellipse
                  cx={petal.cx}
                  cy={petal.cy}
                  rx={petal.r}
                  ry={petal.r * 0.48}
                  fill="#ec4899"
                  stroke="#fef08a"
                  strokeWidth="2.5"
                />
              </g>
            ))}
            {/* Golden Sound Wave Arcs Inside Concert Hall */}
            <path
              d="M 250 930 Q 315 830 385 930"
              fill="none"
              stroke="#fde047"
              strokeWidth="3.5"
              strokeDasharray="8 6"
            />
            <path
              d="M 225 880 Q 315 760 395 880"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="3.5"
              strokeDasharray="8 6"
            />
            {/* Stage & Grand Organ Pipes */}
            <rect x="220" y="950" width="165" height="65" rx="6" fill="#d97706" stroke="#0f172a" strokeWidth="3" />
          </g>
        )}

        {/* Forward Shell A3 + Bronze Glass Curtain Wall Arch */}
        <path
          d="M 295 1030 Q 335 710 495 595 Q 535 815 485 1030 Z"
          fill={shellFill}
          stroke={shellStroke}
          strokeWidth="5"
          strokeDasharray={isWireframe ? "14 8" : undefined}
        />
        {/* Bronze Glass Curtain Wall Under Shell Arch */}
        <path
          d="M 325 1030 Q 410 780 480 1030 Z"
          fill="#78350f"
          stroke="#0f172a"
          strokeWidth="4"
        />
        <line x1="365" y1="905" x2="365" y2="1030" stroke="#f59e0b" strokeWidth="2.5" />
        <line x1="402" y1="865" x2="402" y2="1030" stroke="#f59e0b" strokeWidth="2.5" />
        <line x1="440" y1="905" x2="440" y2="1030" stroke="#f59e0b" strokeWidth="2.5" />
      </g>

      {/* ================================================================== */}
      {/* GROUP 2 (RIGHT): JOAN SUTHERLAND THEATRE INTERLOCKING SHELLS       */}
      {/* ================================================================== */}
      <g>
        {/* Shell B1 */}
        <path
          d="M 520 1030 Q 545 730 695 605 Q 740 820 705 1030 Z"
          fill={shellFill}
          stroke={shellStroke}
          strokeWidth="5"
          strokeDasharray={isWireframe ? "14 8" : undefined}
        />
        {/* Main Tall Shell B2 */}
        <path
          d="M 595 1030 Q 630 650 810 530 Q 860 775 825 1030 Z"
          fill={shellFill}
          stroke={shellStroke}
          strokeWidth="5.5"
          strokeDasharray={isWireframe ? "14 8" : undefined}
        />
        <g stroke={ribStroke} strokeWidth={isRibs ? "4" : "2.5"} fill="none">
          <path d="M 635 1030 Q 665 710 810 530" />
          <path d="M 680 1030 Q 705 745 810 530" />
          <path d="M 725 1030 Q 750 785 810 530" />
          <path d="M 770 1030 Q 785 825 810 530" />
        </g>

        {/* Forward Shell B3 + Bronze Glass Arch */}
        <path
          d="M 725 1030 Q 760 745 915 635 Q 950 835 905 1030 Z"
          fill={shellFill}
          stroke={shellStroke}
          strokeWidth="5"
          strokeDasharray={isWireframe ? "14 8" : undefined}
        />
        <path
          d="M 755 1030 Q 830 805 895 1030 Z"
          fill="#78350f"
          stroke="#0f172a"
          strokeWidth="4"
        />
        <line x1="795" y1="915" x2="795" y2="1030" stroke="#f59e0b" strokeWidth="2.5" />
        <line x1="830" y1="885" x2="830" y2="1030" stroke="#f59e0b" strokeWidth="2.5" />
        <line x1="865" y1="915" x2="865" y2="1030" stroke="#f59e0b" strokeWidth="2.5" />

        {/* Smallest Bennelong Restaurant Shell on Far Right */}
        <path
          d="M 885 1030 Q 915 845 1015 770 Q 1035 910 1005 1030 Z"
          fill={shellFill}
          stroke={shellStroke}
          strokeWidth="4.5"
        />
      </g>

      {/* Self-Cleaning Ceramic Tile Sparkles (When sparklePhase > 0) */}
      {sparklePhase > 0 &&
        [
          { x: 350, y: 580 },
          { x: 440, y: 690 },
          { x: 660, y: 670 },
          { x: 785, y: 610 },
          { x: 870, y: 720 },
        ].map((sp, i) => {
          const s = 0.6 + Math.sin(sparklePhase + i * 1.3) * 0.4;
          return (
            <g key={`sp-${i}`} transform={`translate(${sp.x}, ${sp.y}) scale(${s})`}>
              <polygon
                points="0,-18 5,-5 18,0 5,5 0,18 -5,5 -18,0 -5,-5"
                fill="#fef08a"
                stroke="#f59e0b"
                strokeWidth="2"
              />
            </g>
          );
        })}

      {/* ================================================================== */}
      {/* MONUMENTAL RED-GRANITE BENNELONG POINT PODIUM & BROAD STAIRS       */}
      {/* ================================================================== */}
      <g transform="translate(45, 1025)">
        {/* Upper Podium Terrace */}
        <rect
          x="0"
          y="0"
          width="990"
          height="68"
          rx="6"
          fill="#d6d3d1"
          stroke="#0f172a"
          strokeWidth="5"
        />
        {/* Monumental Forecourt Stairs */}
        {[18, 34, 50].map((sy) => (
          <line
            key={`step-${sy}`}
            x1="60"
            y1={sy}
            x2="520"
            y2={sy}
            stroke="#78716c"
            strokeWidth="3"
          />
        ))}
        {/* Lower Granite Seawall Base */}
        <rect
          x="-20"
          y="68"
          width="1030"
          height="95"
          rx="6"
          fill="#a8a29e"
          stroke="#0f172a"
          strokeWidth="5"
        />
        {/* Arched Sea-Water Cooling Intakes Along Harbour Wall */}
        {[80, 220, 360, 500, 640, 780, 910].map((ax) => (
          <rect
            key={`arch-${ax}`}
            x={ax}
            y="92"
            width="75"
            height="48"
            rx="12"
            fill="#57534e"
            stroke="#0f172a"
            strokeWidth="3.5"
          />
        ))}
      </g>
    </g>
  );
};

// ============================================================================
// SCENE 1 (0 - 515f | 515f): HOOK & SAYEMBARA DESAIN 1957 (JØRN UTZON)
// ============================================================================
const Scene1HookDanSayembara1957: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 14 } });
  // Sydney Harbour Ferry sailing forward (left-to-right) across the harbour
  const ferryX = interpolate(frame, [0, 515], [60, 680]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0c4a6e", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sydneyDaySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
        </defs>

        {/* Bright Sydney Harbour Sky */}
        <rect x="0" y="0" width="1080" height="1290" fill="url(#sydneyDaySky)" />

        {/* Sydney Harbour Water (Y: 1280 to 1700) */}
        <rect x="0" y="1280" width="1080" height="420" fill="#0369a1" />
        {[1340, 1410, 1490, 1570, 1640].map((ry, idx) => (
          <line
            key={`srip-${idx}`}
            x1={(idx * 120 + frame * 2) % 280}
            y1={ry}
            x2={((idx * 120 + frame * 2) % 280) + 650}
            y2={ry}
            stroke="#7dd3fc"
            strokeWidth="3"
            strokeDasharray="40 30"
            opacity="0.5"
          />
        ))}

        {/* SYDNEY OPERA HOUSE ON BENNELONG POINT */}
        <SydneyOperaHouseStructure mode="complete" />

        {/* Iconic Green-and-Gold Sydney Harbour Ferry Moving Forward Rightwards */}
        <g transform={`translate(${ferryX}, 1365)`}>
          <polygon
            points="10,65 250,65 275,30 0,30"
            fill="#15803d"
            stroke="#0f172a"
            strokeWidth="4"
          />
          <rect x="35" y="2" width="180" height="28" rx="6" fill="#facc15" stroke="#0f172a" strokeWidth="3.5" />
          {[50, 82, 114, 146, 178].map((wx) => (
            <rect key={wx} x={wx} y="8" width="20" height="14" rx="3" fill="#0f172a" />
          ))}
          {/* Bow Wave on Right (Forward Direction) */}
          <path d="M 268 65 Q 290 50 308 65" fill="none" stroke="#e0f2fe" strokeWidth="5" />
        </g>

        {/* Compact Foreground Harbour Promenade (Y: 1700 to 1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <rect x="0" y="1676" width="1080" height="24" fill="#cbd5e1" stroke="#0f172a" strokeWidth="4" />

        {/* Top Info Card Rendered in Foreground Layer (Y=168..398) */}
        <g transform={`translate(65, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="950"
            height="220"
            rx="24"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#38bdf8"
            strokeWidth="5"
          />
          <text x="475" y="50" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="23" fontWeight="900" fill="#38bdf8">
            🏆 SAYEMBARA INTERNASIONAL 1957 (233 DESAIN DARI 32 NEGARA)
          </text>
          <rect x="45" y="75" width="415" height="115" rx="16" fill="#1e293b" stroke="#facc15" strokeWidth="3.5" />
          <text x="252" y="114" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fde047">
            Pemenang: Jørn Utzon (Denmark)
          </text>
          <text x="252" y="146" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#cbd5e1">
            Menang Lewat Sketsa Tangan Sederhana
          </text>
          <text x="252" y="172" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="700" fill="#38bdf8">
            Hadiah Sayembara: £5.000 (Tahun 1957)
          </text>

          <rect x="490" y="75" width="415" height="115" rx="16" fill="#450a0a" stroke="#ef4444" strokeWidth="3.5" />
          <text x="697" y="114" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fca5a5">
            Masalah Besar: Belum Ada Rumus!
          </text>
          <text x="697" y="146" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#ffffff">
            Cangkang Layar Dianggap Mustahil
          </text>
          <text x="697" y="172" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="700" fill="#fde047">
            Dihitung Secara Matematika
          </text>
        </g>
      </svg>

      {/* Jørn Utzon, Judges & Engineers Standing on Foreground Promenade (scale 0.15 - 0.18) */}
      {[
        { x: 120, scale: 0.15, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const, face: "confident" as const },
        { x: 240, scale: 0.16, accessory: "none" as const, flipX: true, pose: "proud" as const, face: "confident" as const },
        { x: 390, scale: 0.18, accessory: "headband" as const, flipX: true, pose: "point_forward" as const, face: "determined" as const },
        { x: 550, scale: 0.17, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const, face: "confident" as const },
        { x: 690, scale: 0.16, accessory: "none" as const, flipX: false, pose: "point_forward" as const, face: "shocked" as const },
        { x: 840, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const, face: "confident" as const },
        { x: 955, scale: 0.15, accessory: "none" as const, flipX: false, pose: "proud" as const, face: "confident" as const },
      ].map((p, idx) => (
        <div
          key={`s1-p-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman
            scale={p.scale}
            flipX={p.flipX}
            pose={p.pose}
            accessory={p.accessory}
            face={p.face}
          />
        </div>
      ))}

      {/* Foreground 1957 Competition Sketch Table (Rendered AFTER Stickman with Front Modesty Panel) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform="translate(310, 1625)">
          <rect x="26" y="26" width="408" height="90" fill="#92400e" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="46" y="42" width="368" height="58" rx="4" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="20" y="26" width="24" height="145" fill="#78350f" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="416" y="26" width="24" height="145" fill="#78350f" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="0" y="0" width="460" height="28" rx="6" fill="#b45309" stroke="#0f172a" strokeWidth="5" />
          {/* Utzon's White Sketch Sheet on Table */}
          <rect x="85" y="-14" width="290" height="14" rx="3" fill="#f8fafc" stroke="#0f172a" strokeWidth="3" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (515 - 900f | 385f): KRISIS KONSTRUKSI 4 TAHUN (KURVA BEBAS & BIAYA BENGKAK)
// ============================================================================
const Scene2KrisisKonstruksiEmpatTahun: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 13 } });
  const shake = Math.sin(frame * 0.45) * 4;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e1b4b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Crisis Blueprint Grid Background */}
        <rect x="0" y="0" width="1080" height="1300" fill="#1e1b4b" />
        {Array.from({ length: 18 }).map((_, i) => (
          <line
            key={`cv-${i}`}
            x1={i * 60}
            y1="0"
            x2={i * 60}
            y2="1300"
            stroke="#ef4444"
            strokeWidth="1"
            opacity="0.16"
          />
        ))}
        {Array.from({ length: 22 }).map((_, i) => (
          <line
            key={`ch-${i}`}
            x1="0"
            y1={i * 60}
            x2="1080"
            y2={i * 60}
            stroke="#ef4444"
            strokeWidth="1"
            opacity="0.16"
          />
        ))}

        {/* Harbour Water & Compact Construction Deck */}
        <rect x="0" y="1280" width="1080" height="420" fill="#0f172a" />
        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        {/* Unstable Free-Form Parabolic Wireframe Shells Shaking */}
        <g transform={`translate(${shake}, 0)`}>
          <SydneyOperaHouseStructure mode="crisis_wireframe" />
        </g>

        {/* Red Engineering Warning Callouts On Shells */}
        <g transform="translate(95, 520)">
          <rect x="0" y="0" width="380" height="84" rx="14" fill="#7f1d1d" stroke="#f87171" strokeWidth="4" />
          <text x="190" y="36" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fef08a">
            ⚠️ TIAP CANGKANG BEDA UKURAN!
          </text>
          <text x="190" y="64" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#ffffff">
            Cetakan Kayu Tidak Bisa Dipakai Ulang
          </text>
        </g>

        <g transform="translate(590, 520)">
          <rect x="0" y="0" width="400" height="84" rx="14" fill="#7f1d1d" stroke="#f87171" strokeWidth="4" />
          <text x="200" y="36" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fef047">
            🚨 ATAP TERANCAM RUNTUH!
          </text>
          <text x="200" y="64" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#ffffff">
            12 Iterasi Desain Gagal (1958–1961)
          </text>
        </g>

        {/* Top Crisis Explanation Container in Foreground Layer (Y=168..398) */}
        <g transform={`translate(65, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="950"
            height="215"
            rx="24"
            fill="rgba(69, 10, 10, 0.96)"
            stroke="#ef4444"
            strokeWidth="5"
          />
          <text x="475" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#fca5a5">
            🛑 KRISIS TEKNIK KONSTRUKSI SELAMA 4 TAHUN (1958–1961)
          </text>
          <text x="475" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#ffffff">
            Lengkungan parabola bebas membuat setiap segmen harus dicor berbeda-beda:
          </text>
          <text x="475" y="152" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fde047">
            Biaya Cetakan Beton Membengkak Gila-gilaan &amp; Struktur Tak Stabil!
          </text>
        </g>
      </svg>

      {/* Engineers Panicking Behind Blueprint Desk & Along Site (scale 0.15 - 0.18) */}
      {[
        { x: 135, scale: 0.16, pose: "shocked" as const, flipX: true },
        { x: 265, scale: 0.15, pose: "point_forward" as const, flipX: true },
        { x: 410, scale: 0.18, pose: "shocked" as const, flipX: true },
        { x: 565, scale: 0.18, pose: "shocked" as const, flipX: false },
        { x: 705, scale: 0.17, pose: "point_forward" as const, flipX: false },
        { x: 855, scale: 0.16, pose: "shocked" as const, flipX: false },
      ].map((p, idx) => (
        <div
          key={`s2-p-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman
            scale={p.scale}
            flipX={p.flipX}
            pose={p.pose}
            accessory="hard_hat"
            face="shocked"
          />
        </div>
      ))}

      {/* Foreground Engineering Table Rendered AFTER Stickman with Front Modesty Panel */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform="translate(320, 1625)">
          <rect x="24" y="26" width="412" height="90" fill="#7f1d1d" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="44" y="42" width="372" height="58" rx="4" fill="#450a0a" stroke="#f87171" strokeWidth="3" />
          <rect x="18" y="26" width="24" height="145" fill="#450a0a" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="418" y="26" width="24" height="145" fill="#450a0a" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="0" y="0" width="460" height="28" rx="6" fill="#991b1b" stroke="#0f172a" strokeWidth="5" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (900 - 1390f | 490f): TEROBOSAN "SPHERICAL SOLUTION" (SATU BOLA R = 75,2M)
// ============================================================================
const Scene3SphericalSolution1961: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  const projectionPulse = 0.55 + Math.sin(frame * 0.15) * 0.35;

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617", overflow: "hidden" }}>
      <SpeedLines intensity={0.14} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Deep Engineering Geometry Background */}
        <rect x="0" y="0" width="1080" height="1300" fill="#0f172a" />
        <rect x="0" y="1280" width="1080" height="420" fill="#082f49" />
        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        {/* SYDNEY OPERA HOUSE WITH UNIFORM PRECAST CONCRETE RIBS */}
        <SydneyOperaHouseStructure mode="spherical_ribs" />

        {/* ================================================================== */}
        {/* THE GIANT 3D WIREFRAME SPHERE (R = 75.2 METERS) IN THE SKY         */}
        {/* Showing all shells sliced from the SAME single sphere!             */}
        {/* ================================================================== */}
        <g transform="translate(540, 555)">
          {/* Outer Sphere Circle */}
          <circle
            cx="0"
            cy="0"
            r="145"
            fill="rgba(2, 132, 199, 0.18)"
            stroke="#38bdf8"
            strokeWidth="5"
          />
          {/* Latitude & Longitude Wireframe Rings */}
          <ellipse cx="0" cy="0" rx="145" ry="52" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="8 6" />
          <ellipse cx="0" cy="0" rx="62" ry="145" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="8 6" />
          <ellipse cx="0" cy="0" rx="115" ry="145" fill="none" stroke="#38bdf8" strokeWidth="2" opacity="0.6" />

          {/* Highlighted Spherical Shell Segments Cut from the Sphere */}
          <path
            d="M -95 45 Q -60 -95 15 -115 Q 25 10 -15 55 Z"
            fill="rgba(250, 204, 21, 0.78)"
            stroke="#fef08a"
            strokeWidth="4"
          />
          <path
            d="M 25 55 Q 55 -70 115 -85 Q 120 15 85 60 Z"
            fill="rgba(74, 222, 128, 0.78)"
            stroke="#bbf7d0"
            strokeWidth="4"
          />

          {/* Radius Vector R = 75,2 Meter */}
          <line x1="0" y1="0" x2="132" y2="-58" stroke="#facc15" strokeWidth="4" />
          <circle cx="0" cy="0" r="7" fill="#facc15" />
          <rect x="-125" y="75" width="250" height="44" rx="10" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="0" y="103" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#facc15">
            R = 75,2 METER (SERAGAM)
          </text>
        </g>

        {/* Projection Lines From the Sphere Down to the Opera House Shells */}
        <g stroke="#facc15" strokeWidth="3.5" strokeDasharray="10 8" opacity={projectionPulse}>
          <line x1="480" y1="610" x2="360" y2="720" />
          <line x1="615" y1="610" x2="770" y2="730" />
        </g>

        {/* Left & Right Callout Badges */}
        <g transform="translate(55, 480)">
          <rect x="0" y="0" width="290" height="105" rx="16" fill="#0f172a" stroke="#4ade80" strokeWidth="4" />
          <text x="145" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#4ade80">
            ✓ 2.400 RUSUK PRACETAK
          </text>
          <text x="145" y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="700" fill="#ffffff">
            Dicor Presisi di Pabrik dari
          </text>
          <text x="145" y="90" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#fef08a">
            Cetakan Lengkungan yang Sama!
          </text>
        </g>

        <g transform="translate(735, 480)">
          <rect x="0" y="0" width="290" height="105" rx="16" fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
          <text x="145" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#38bdf8">
            🍊 ANALOGI KULIT JERUK
          </text>
          <text x="145" y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="700" fill="#ffffff">
            Semua Segitiga Cangkang Berasal
          </text>
          <text x="145" y="90" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#fef08a">
            dari 1 Permukaan Bola Utuh
          </text>
        </g>

        {/* Top Info Container Rendered in Foreground Layer (Y=168..375) */}
        <g transform={`translate(65, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="950"
            height="195"
            rx="24"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#facc15"
            strokeWidth="5"
          />
          <text x="475" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#facc15">
            💡 TEROBOSAN 1961: &quot;THE SPHERICAL SOLUTION&quot; (SOLUSI BOLA)
          </text>
          <text x="475" y="104" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#ffffff">
            Seluruh cangkang layar dipotong dari satu bola raksasa berjari-jari 75,2 meter,
          </text>
          <text x="475" y="146" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#4ade80">
            sehingga ribuan rusuk beton pracetak bisa diproduksi massal secara presisi!
          </text>
        </g>
      </svg>

      {/* Utzon & Engineers Celebrating Behind the Sphere Model Table */}
      {[
        { x: 150, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "point_forward" as const },
        { x: 280, scale: 0.16, accessory: "hard_hat" as const, flipX: true, pose: "proud" as const },
        { x: 430, scale: 0.18, accessory: "headband" as const, flipX: true, pose: "point_forward" as const },
        { x: 610, scale: 0.18, accessory: "hard_hat" as const, flipX: false, pose: "proud" as const },
        { x: 760, scale: 0.16, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 900, scale: 0.16, accessory: "none" as const, flipX: false, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s3-p-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman
            scale={p.scale}
            flipX={p.flipX}
            pose={p.pose}
            accessory={p.accessory}
            face="confident"
          />
        </div>
      ))}

      {/* Foreground Model Table Rendered AFTER Stickman with Front Modesty Panel */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform="translate(320, 1625)">
          <rect x="24" y="26" width="412" height="90" fill="#92400e" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="44" y="42" width="372" height="58" rx="4" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          <rect x="18" y="26" width="24" height="145" fill="#78350f" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="418" y="26" width="24" height="145" fill="#78350f" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="0" y="0" width="460" height="28" rx="6" fill="#b45309" stroke="#0f172a" strokeWidth="5" />
          {/* Wooden Sphere Model on Table */}
          <circle cx="230" cy="-26" r="26" fill="#f59e0b" stroke="#0f172a" strokeWidth="4" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1390 - 1725f | 335f): 1.056.006 UBIN KERAMIK SWEDIA PEMBERSIH MANDIRI
// ============================================================================
const Scene4SatuJutaUbinKeramikSwedia: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  const rainOffset = (frame * 14) % 240;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0c4a6e", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Rain-Washed Fresh Sky Over Sydney Harbour */}
        <rect x="0" y="0" width="1080" height="1300" fill="#1e293b" />
        <rect x="0" y="1280" width="1080" height="420" fill="#0369a1" />
        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        {/* Rain Clouds & Falling Self-Cleaning Raindrops */}
        <g fill="#64748b" opacity="0.85">
          <ellipse cx="260" cy="450" rx="140" ry="45" />
          <ellipse cx="540" cy="435" rx="165" ry="50" />
          <ellipse cx="820" cy="450" rx="140" ry="45" />
        </g>
        {Array.from({ length: 18 }).map((_, i) => {
          const rx = 110 + i * 52;
          const ry = 490 + ((rainOffset + i * 37) % 340);
          return (
            <line
              key={`rain-${i}`}
              x1={rx}
              y1={ry}
              x2={rx - 12}
              y2={ry + 32}
              stroke="#7dd3fc"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.7"
            />
          );
        })}

        {/* SYDNEY OPERA HOUSE WITH SPARKLING CLEAN CERAMIC TILES */}
        <SydneyOperaHouseStructure mode="complete" sparklePhase={frame * 0.18} />

        {/* Zoomed Callout of Chevron Swedish Ceramic Tile Pattern */}
        <g transform={`translate(75, 465) scale(${cardPop})`}>
          <rect x="0" y="0" width="420" height="150" rx="20" fill="#0f172a" stroke="#38bdf8" strokeWidth="4.5" />
          <text x="210" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8">
            🔍 DETAIL POLA CHEVRON (HÖGANÄS)
          </text>
          {/* Mini Chevron Tile Grid */}
          {[0, 1, 2, 3, 4].map((col) => (
            <g key={`tile-${col}`} transform={`translate(${55 + col * 62}, 60)`}>
              <polygon
                points="0,20 28,0 56,20 28,40"
                fill={col % 2 === 0 ? "#ffffff" : "#fef3c7"}
                stroke="#0f172a"
                strokeWidth="2.5"
              />
            </g>
          ))}
          <text x="210" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#fef08a">
            Kombinasi Putih Mengilap &amp; Krem Matte
          </text>
        </g>

        {/* Top Info Container Rendered in Foreground Layer (Y=168..385) */}
        <g transform={`translate(65, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="950"
            height="205"
            rx="24"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#38bdf8"
            strokeWidth="5"
          />
          <text x="475" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#38bdf8">
            ✨ 1.056.006 UBIN KERAMIK SWEDIA PEMBERSIH MANDIRI
          </text>
          <text x="475" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#ffffff">
            Disusun dalam 4.242 panel pola chevron yang tahan cuaca laut,
          </text>
          <text x="475" y="150" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#4ade80">
            serta otomatis meluruhkan debu setiap kali diguyur air hujan! 🌧️
          </text>
        </g>
      </svg>

      {/* Engineers & Visitors on Foreground Promenade */}
      {[140, 290, 460, 640, 800, 940].map((px, idx) => (
        <div
          key={`s4-p-${idx}`}
          style={{
            position: "absolute",
            left: px - 500 * 0.16,
            top: 1745 - 1460 * 0.16,
          }}
        >
          <Stickman
            scale={0.16}
            flipX={px < 540}
            pose={idx % 2 === 0 ? "point_forward" : "proud"}
            accessory={idx % 2 === 0 ? "hard_hat" : "none"}
            face="confident"
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1725 - 2171f | 446f): RENOVASI AKUSTIK CONCERT HALL MODERN & CTA
// ============================================================================
const Scene5RenovasiAkustikDanCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sydneyNightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#020617" />
            <stop offset="55%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#31102f" />
          </linearGradient>
        </defs>

        {/* Majestic Twilight Sky Over Sydney Harbour */}
        <rect x="0" y="0" width="1080" height="1300" fill="url(#sydneyNightSky)" />
        <rect x="0" y="1280" width="1080" height="420" fill="#082f49" />
        {/* Golden Reflections on Sydney Harbour Water */}
        <ellipse cx="320" cy="1420" rx="120" ry="20" fill="#facc15" opacity="0.3" />
        <ellipse cx="740" cy="1430" rx="135" ry="22" fill="#38bdf8" opacity="0.3" />

        {/* SYDNEY OPERA HOUSE WITH ACOUSTIC CUTAWAY OF CONCERT HALL */}
        <SydneyOperaHouseStructure mode="acoustic_cutaway" sparklePhase={frame * 0.12} />

        {/* Acoustic Renovation Callout Badge */}
        <g transform={`translate(65, 455) scale(${cardPop})`}>
          <rect x="0" y="0" width="440" height="115" rx="18" fill="#1e1b4b" stroke="#ec4899" strokeWidth="4.5" />
          <text x="220" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#f472b6">
            🎼 RENOVASI AKUSTIK CONCERT HALL
          </text>
          <text x="220" y="74" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#ffffff">
            18 Panel Pemantul Suara &quot;Kelopak Bunga&quot;
          </text>
          <text x="220" y="98" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="700" fill="#fef08a">
            Suara Orkestra Jernih ke 2.679 Kursi Penonton
          </text>
        </g>

        {/* Compact Foreground Harbour Plaza (Y: 1700 to 1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />
        <rect x="0" y="1676" width="1080" height="24" fill="#94a3b8" stroke="#0f172a" strokeWidth="4" />

        {/* Top Closing & CTA Card Rendered in Foreground Layer (Y=168..405) */}
        <g transform={`translate(55, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="970"
            height="225"
            rx="24"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#facc15"
            strokeWidth="5"
          />
          <text x="485" y="50" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="23" fontWeight="900" fill="#fef08a">
            🏛️ WARISAN DUNIA UNESCO • DARI KRISIS MENJADI IKON ABADI
          </text>
          <text x="485" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="800" fill="#ffffff">
            1957 Sayembara Utzon → 1961 Solusi Bola 75,2m → 1973 Diresmikan Ratu Elizabeth II
          </text>
          <text x="485" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="800" fill="#4ade80">
            → 2022 Pembaruan Akustik Modern Ruang Konser Utama
          </text>
          <text x="485" y="194" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#38bdf8">
            💬 Keajaiban Arsitektur Dunia Mana Lagi yang Wajib Dibedah Architales?
          </text>
        </g>
      </svg>

      {/* Crowd of Visitors, Musicians & Engineers on Foreground Plaza (scale 0.15 - 0.17) */}
      {[
        { x: 105, scale: 0.15, accessory: "headband" as const, prop: "none" as const, flipX: true, pose: "proud" as const },
        { x: 235, scale: 0.16, accessory: "none" as const, prop: "violin" as const, flipX: true, pose: "hold_weapon" as const },
        { x: 375, scale: 0.17, accessory: "hard_hat" as const, prop: "none" as const, flipX: true, pose: "point_forward" as const },
        { x: 525, scale: 0.16, accessory: "none" as const, prop: "none" as const, flipX: false, pose: "proud" as const },
        { x: 675, scale: 0.17, accessory: "hard_hat" as const, prop: "none" as const, flipX: false, pose: "point_forward" as const },
        { x: 825, scale: 0.15, accessory: "none" as const, prop: "none" as const, flipX: false, pose: "proud" as const },
        { x: 945, scale: 0.15, accessory: "headband" as const, prop: "none" as const, flipX: false, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`s5-p-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman
            scale={p.scale}
            flipX={p.flipX}
            pose={p.pose}
            accessory={p.accessory}
            prop={p.prop}
            face="confident"
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: SYDNEY OPERA HOUSE EXPLAINER (TIMEFORGE STYLE)
// ============================================================================
export const SydneyOperaHouseExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#020617" }}>
      <Audio src={staticFile("audio/sydney_opera_house_narasi.mp3")} />

      <CoverBadge
        label="KEAJAIBAN ARSITEKTUR DUNIA"
        title="SYDNEY OPERA HOUSE AUSTRALIA"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark />

      <Series>
        <Series.Sequence durationInFrames={515}>
          <Scene1HookDanSayembara1957 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={385}>
          <Scene2KrisisKonstruksiEmpatTahun />
        </Series.Sequence>
        <Series.Sequence durationInFrames={490}>
          <Scene3SphericalSolution1961 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={335}>
          <Scene4SatuJutaUbinKeramikSwedia />
        </Series.Sequence>
        <Series.Sequence durationInFrames={446}>
          <Scene5RenovasiAkustikDanCTA />
        </Series.Sequence>
      </Series>

      <KineticSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
