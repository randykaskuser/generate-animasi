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
  CoverBadge,
  KineticSubtitle,
  KineticWord,
  SpeedLines,
  Stickman,
  Watermark,
} from "./components/timeforge";
import kineticSubtitlesData from "../content/burj-khalifa/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 1834; // 61.13s @ 30 FPS

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// KOMPONEN ARSITEKTUR REAL-LIFE: BURJ KHALIFA (27 TERAS SPIRAL & PUNCAK SPIRE)
// ============================================================================
const RealLifeBurjKhalifaTower: React.FC<{
  sunsetMode?: boolean;
  showElevationMarkers?: boolean;
}> = ({ sunsetMode = false, showElevationMarkers = true }) => {
  const frame = useCurrentFrame();
  const beaconPulse = 0.4 + Math.abs(Math.sin(frame * 0.25)) * 0.6;
  const sunGlintY = 220 + ((frame * 6) % 780);

  // 18 segmen undakan teras asimetris (representasi 27 spiral setbacks Burj Khalifa)
  const tiers = [
    { y: 185, h: 42, leftX: 534, rightX: 546, wing: "C" },
    { y: 227, h: 45, leftX: 530, rightX: 552, wing: "A" },
    { y: 272, h: 48, leftX: 523, rightX: 556, wing: "B" },
    { y: 320, h: 52, leftX: 518, rightX: 565, wing: "C" },
    { y: 372, h: 55, leftX: 509, rightX: 571, wing: "A" },
    { y: 427, h: 58, leftX: 502, rightX: 582, wing: "B" },
    { y: 485, h: 62, leftX: 491, rightX: 590, wing: "C" },
    { y: 547, h: 66, leftX: 482, rightX: 602, wing: "A" },
    { y: 613, h: 70, leftX: 468, rightX: 612, wing: "B" },
    { y: 683, h: 74, leftX: 456, rightX: 626, wing: "C" },
    { y: 757, h: 78, leftX: 440, rightX: 638, wing: "A" },
    { y: 835, h: 82, leftX: 425, rightX: 654, wing: "B" },
    { y: 917, h: 86, leftX: 406, rightX: 668, wing: "C" },
    { y: 1003, h: 90, leftX: 388, rightX: 686, wing: "A" },
    { y: 1093, h: 95, leftX: 365, rightX: 704, wing: "B" },
  ];

  return (
    <svg viewBox="0 0 1080 1240" width="100%" height="100%">
      <defs>
        <linearGradient id="burjGlassLeft" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={sunsetMode ? "#f59e0b" : "#bae6fd"} />
          <stop offset="45%" stopColor={sunsetMode ? "#cbd5e1" : "#e2e8f0"} />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
        <linearGradient id="burjGlassCenter" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="50%" stopColor={sunsetMode ? "#fef3c7" : "#e0f2fe"} />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <linearGradient id="burjGlassRight" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="60%" stopColor="#334155" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id="skylineSil" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={sunsetMode ? "#431407" : "#1e293b"} stopOpacity="0.85" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* ================================================================== */}
      {/* CAKRAWALA DOWNTOWN DUBAI DI LATAR BELAKANG                         */}
      {/* ================================================================== */}
      <g opacity="0.78">
        {/* Gedung-gedung Sheikh Zayed Road & Downtown Dubai */}
        <rect x="45" y="760" width="85" height="430" fill="url(#skylineSil)" stroke="#475569" strokeWidth="1.5" />
        <polygon points="45,760 87,705 130,760" fill="url(#skylineSil)" />
        <rect x="145" y="680" width="95" height="510" fill="url(#skylineSil)" stroke="#475569" strokeWidth="1.5" />
        {/* Address Downtown Hotel Silhouette */}
        <path d="M 255 1190 L 255 640 Q 295 570 335 640 L 335 1190 Z" fill="url(#skylineSil)" stroke="#64748b" strokeWidth="1.5" />
        {/* Gedung Sisi Kanan */}
        <rect x="745" y="660" width="105" height="530" fill="url(#skylineSil)" stroke="#475569" strokeWidth="1.5" />
        <polygon points="745,660 797,595 850,660" fill="url(#skylineSil)" />
        <rect x="865" y="740" width="90" height="450" fill="url(#skylineSil)" stroke="#475569" strokeWidth="1.5" />
        <rect x="968" y="810" width="75" height="380" fill="url(#skylineSil)" stroke="#475569" strokeWidth="1.5" />
      </g>

      {/* ================================================================== */}
      {/* JARUM TELESKOPIK PUNCAK BURJ KHALIFA (SPIRE 244 METER)             */}
      {/* ================================================================== */}
      <line x1="540" y1="22" x2="540" y2="185" stroke="#f8fafc" strokeWidth="4.5" />
      <line x1="540" y1="80" x2="540" y2="185" stroke="#cbd5e1" strokeWidth="8" />
      <line x1="540" y1="130" x2="540" y2="185" stroke="#94a3b8" strokeWidth="13" />
      {/* Lampu Strobo Navigasi Penerbangan di Puncak 828m */}
      <circle cx="540" cy="22" r="14" fill="#ef4444" opacity={beaconPulse * 0.45} />
      <circle cx="540" cy="22" r="6" fill="#fef2f2" stroke="#ef4444" strokeWidth="3" />

      {/* ================================================================== */}
      {/* 27 UNDAKAN TERAS SPIRAL (BUNDLED TUBE Y-SHAPE SETBACKS)            */}
      {/* ================================================================== */}
      {tiers.map((t, idx) => {
        const totalW = t.rightX - t.leftX;
        const leftWingW = totalW * 0.34;
        const centerCoreW = totalW * 0.32;
        const rightWingW = totalW * 0.34;
        const cx1 = t.leftX + leftWingW;
        const cx2 = cx1 + centerCoreW;

        return (
          <g key={`tier-${idx}`}>
            {/* Sayap Kiri */}
            <rect
              x={t.leftX}
              y={t.y}
              width={leftWingW}
              height={t.h + 2}
              fill="url(#burjGlassLeft)"
              stroke="#475569"
              strokeWidth="1.2"
            />
            {/* Inti Tengah (Central Hexagonal Core & Nose) */}
            <rect
              x={cx1}
              y={t.y - 4}
              width={centerCoreW}
              height={t.h + 6}
              fill="url(#burjGlassCenter)"
              stroke="#64748b"
              strokeWidth="1.5"
            />
            {/* Sayap Kanan */}
            <rect
              x={cx2}
              y={t.y}
              width={rightWingW}
              height={t.h + 2}
              fill="url(#burjGlassRight)"
              stroke="#1e293b"
              strokeWidth="1.2"
            />

            {/* Sirip Vertikal Stainless Steel (Mullions) */}
            {Array.from({ length: Math.max(3, Math.floor(totalW / 22)) }).map((_, m) => {
              const mx = t.leftX + 8 + m * 22;
              if (mx >= t.rightX - 4) return null;
              return (
                <line
                  key={`mullion-${idx}-${m}`}
                  x1={mx}
                  y1={t.y}
                  x2={mx}
                  y2={t.y + t.h}
                  stroke="#f8fafc"
                  strokeWidth="1"
                  opacity="0.45"
                />
              );
            })}

            {/* Garis Lantai Horizontal & Lantai Mekanikal Perak */}
            {Array.from({ length: Math.floor(t.h / 11) }).map((_, f) => (
              <line
                key={`fl-${idx}-${f}`}
                x1={t.leftX}
                y1={t.y + f * 11}
                x2={t.rightX}
                y2={t.y + f * 11}
                stroke="#0f172a"
                strokeWidth="1.2"
                opacity="0.45"
              />
            ))}

            {/* Teras Setback Berkilau di Puncak Setiap Undakan */}
            <line
              x1={t.leftX - 2}
              y1={t.y}
              x2={t.rightX + 2}
              y2={t.y}
              stroke="#38bdf8"
              strokeWidth="3"
            />
          </g>
        );
      })}

      {/* Podium Dasar Tiga Cabang (Base Podium Burj Khalifa) */}
      <path
        d="M 310 1188 L 355 1140 L 725 1140 L 770 1188 Z"
        fill="url(#burjGlassCenter)"
        stroke="#475569"
        strokeWidth="2.5"
      />

      {/* Kilauan Cahaya Matahari Bergerak di Fasad Kaca */}
      <ellipse
        cx="535"
        cy={sunGlintY}
        rx="55"
        ry="18"
        fill="#ffffff"
        opacity="0.35"
      />

      {/* ================================================================== */}
      {/* PENANDA KETINGGIAN REKOR DUNIA 828 METER                           */}
      {/* ================================================================== */}
      {showElevationMarkers && (
        <g>
          {/* Garis Ukur Vertikal Kiri */}
          <line x1="215" y1="22" x2="215" y2="1185" stroke="#facc15" strokeWidth="2.5" strokeDasharray="10 6" />
          <line x1="195" y1="22" x2="525" y2="22" stroke="#facc15" strokeWidth="2" strokeDasharray="6 6" />
          <rect x="75" y="10" width="250" height="48" rx="8" fill="#0f172a" stroke="#facc15" strokeWidth="2.5" />
          <text x="200" y="32" fill="#facc15" fontSize="16" fontWeight="900" textAnchor="middle">
            PUNCAK: 828 METER
          </text>
          <text x="200" y="49" fill="#e2e8f0" fontSize="11" fontWeight="700" textAnchor="middle">
            163 Lantai • 500.000 Ton
          </text>
        </g>
      )}
    </svg>
  );
};

// ============================================================================
// 1. SCENE 1: HOOK — BURJ KHALIFA 828M DI ATAS PASIR LEMBUT DUBAI (0 - 250f)
// ============================================================================
const Scene1HookDubaiSkyline: React.FC = () => {
  const frame = useCurrentFrame();

  const fountainJet = Math.sin(frame * 0.3) * 18;
  // Mobil SUV putih melaju MAJU dari kanan ke kiri (x: 1120 -> -150)
  const carX = interpolate(frame, [0, 250], [1080, -180], { extrapolateRight: "clamp" });
  const wheelRot = -((frame * 14) % 360);

  // 12 Pengunjung, Turis & Insinyur dengan skala proporsional (0.12 - 0.145)
  const backPromenadeCrowd = [
    { x: 110, scale: 0.12, accessory: "none" as const, flipX: false },
    { x: 230, scale: 0.125, accessory: "hard_hat" as const, flipX: false },
    { x: 350, scale: 0.12, accessory: "headband" as const, flipX: true },
    { x: 640, scale: 0.12, accessory: "none" as const, flipX: false },
    { x: 770, scale: 0.125, accessory: "hard_hat" as const, flipX: true },
    { x: 910, scale: 0.12, accessory: "none" as const, flipX: true },
  ];

  const frontPromenadeCrowd = [
    { x: 70, scale: 0.145, pose: "point_forward" as const, accessory: "hard_hat" as const, flipX: false },
    { x: 195, scale: 0.14, pose: "shocked" as const, accessory: "none" as const, flipX: false },
    { x: 315, scale: 0.145, pose: "proud" as const, accessory: "headband" as const, flipX: false },
    { x: 705, scale: 0.14, pose: "point_forward" as const, accessory: "none" as const, flipX: true },
    { x: 835, scale: 0.145, pose: "proud" as const, accessory: "hard_hat" as const, flipX: true },
    { x: 960, scale: 0.14, pose: "shocked" as const, accessory: "none" as const, flipX: true },
  ];

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0c192c" }}>
      {/* Langit Cerah Gurun Dubai dengan Awan Tipis di Ketinggian */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #071936 0%, #0284c7 42%, #7dd3fc 70%, #fde68a 100%)",
        }}
      />
      <SpeedLines intensity={0.25} />

      {/* Awan Ketinggian Menembus Menara */}
      <div
        style={{
          position: "absolute",
          top: 340,
          left: 60 + Math.sin(frame * 0.03) * 25,
          width: 960,
          height: 90,
          borderRadius: "9999px",
          background: "radial-gradient(circle, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 75%)",
          zIndex: 12,
          pointerEvents: "none",
        }}
      />

      {/* ================================================================ */}
      {/* GEDUNG BURJ KHALIFA & SKYLINE DOWNTOWN DUBAI (y: 95..1240)       */}
      {/* ================================================================ */}
      <div
        style={{
          position: "absolute",
          top: 85,
          left: 0,
          width: "100%",
          height: 1120,
          zIndex: 8,
        }}
      >
        <RealLifeBurjKhalifaTower showElevationMarkers={true} />
      </div>

      {/* ================================================================ */}
      {/* DANAU BURJ KHALIFA (THE DUBAI FOUNTAIN) & BOULEVARD (y: 1150+)   */}
      {/* ================================================================ */}
      <div style={{ position: "absolute", top: 1140, left: 0, width: "100%", height: 780, zIndex: 18 }}>
        <svg viewBox="0 0 1080 780" width="100%" height="100%">
          {/* Danau Air Mancur The Dubai Fountain (Biru Toska) */}
          <rect x="0" y="0" width="1080" height="155" fill="#0369a1" stroke="#38bdf8" strokeWidth="3" />
          <rect x="0" y="15" width="1080" height="125" fill="#0284c7" opacity="0.7" />

          {/* Semburan Air Mancur Menari (The Dubai Fountain Jets) */}
          {Array.from({ length: 15 }).map((_, j) => {
            const jx = 90 + j * 64;
            const jh = 55 + Math.sin(frame * 0.3 + j * 0.7) * 28 + fountainJet * 0.5;
            return (
              <g key={`jet-${j}`}>
                <path
                  d={`M ${jx - 10} 95 Q ${jx} ${95 - jh * 1.6} ${jx + 10} 95`}
                  fill="none"
                  stroke="#e0f2fe"
                  strokeWidth="4.5"
                  opacity="0.88"
                />
                <circle cx={jx} cy={95 - jh * 0.85} r="5" fill="#ffffff" opacity="0.85" />
              </g>
            );
          })}

          {/* Pohon Palem Kurma Khas Dubai di Tepi Promenade */}
          {[85, 250, 830, 995].map((px, idx) => (
            <g key={`palm-${idx}`} transform={`translate(${px}, 135)`}>
              {/* Batang Palem Beruas */}
              <path d="M -5 0 Q -2 -45 0 -85 L 7 -85 Q 5 -45 5 0 Z" fill="#78350f" stroke="#451a03" strokeWidth="1.5" />
              {/* Pelepah Daun Palem */}
              <path d="M 3 -85 Q -35 -105 -52 -72" fill="none" stroke="#15803d" strokeWidth="7" strokeLinecap="round" />
              <path d="M 3 -85 Q -28 -118 -40 -100" fill="none" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
              <path d="M 3 -85 Q 35 -105 52 -72" fill="none" stroke="#15803d" strokeWidth="7" strokeLinecap="round" />
              <path d="M 3 -85 Q 28 -118 40 -100" fill="none" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
              <path d="M 3 -85 Q 0 -122 12 -112" fill="none" stroke="#22c55e" strokeWidth="5" strokeLinecap="round" />
            </g>
          ))}

          {/* Promenade Plaza & Pagar Tepi Danau */}
          <rect x="0" y="140" width="1080" height="190" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="3" />
          {Array.from({ length: 28 }).map((_, r) => (
            <line key={`rail-${r}`} x1={r * 40} y1="122" x2={r * 40} y2="142" stroke="#334155" strokeWidth="3" />
          ))}
          <line x1="0" y1="122" x2="1080" y2="122" stroke="#0f172a" strokeWidth="4" />

          {/* Trotoar Kanstin & Jalan Aspal Boulevard */}
          <rect x="0" y="330" width="1080" height="16" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
          {Array.from({ length: 18 }).map((_, k) => (
            <rect key={`curb-${k}`} x={k * 60} y="330" width="30" height="16" fill="#0f172a" />
          ))}
          <rect x="0" y="346" width="1080" height="135" fill="#1e293b" />
          <line x1="0" y1="414" x2="1080" y2="414" stroke="#facc15" strokeWidth="4" strokeDasharray="28 18" />

          {/* Mobil SUV Putih Dubai Melaju Maju ke Kiri */}
          <g transform={`translate(${carX}, 365)`}>
            {/* Sorot Lampu Depan Menghadap Kiri */}
            <polygon points="0,38 -95,18 -95,58" fill="#fef08a" opacity="0.35" />
            {/* Bodi SUV Menghadap Kiri */}
            <path
              d="M 5 35 L 35 30 L 65 8 L 155 8 L 175 32 L 185 52 L 5 52 Z"
              fill="#f8fafc"
              stroke="#0f172a"
              strokeWidth="3"
            />
            {/* Kaca Jendela */}
            <polygon points="42,30 68,13 108,13 108,30" fill="#0284c7" />
            <polygon points="114,13 150,13 165,30 114,30" fill="#0284c7" />
            {/* Lampu Depan (Kiri) & Lampu Rem (Kanan) */}
            <rect x="3" y="36" width="8" height="10" rx="2" fill="#fef08a" />
            <rect x="178" y="35" width="7" height="10" rx="2" fill="#ef4444" />
            {/* Roda Depan & Belakang Berputar Maju (Counter-Clockwise) */}
            <g transform={`translate(45, 52) rotate(${wheelRot})`}>
              <circle cx="0" cy="0" r="16" fill="#0f172a" stroke="#94a3b8" strokeWidth="3" />
              <line x1="-12" y1="0" x2="12" y2="0" stroke="#cbd5e1" strokeWidth="2.5" />
              <line x1="0" y1="-12" x2="0" y2="12" stroke="#cbd5e1" strokeWidth="2.5" />
            </g>
            <g transform={`translate(145, 52) rotate(${wheelRot})`}>
              <circle cx="0" cy="0" r="16" fill="#0f172a" stroke="#94a3b8" strokeWidth="3" />
              <line x1="-12" y1="0" x2="12" y2="0" stroke="#cbd5e1" strokeWidth="2.5" />
              <line x1="0" y1="-12" x2="0" y2="12" stroke="#cbd5e1" strokeWidth="2.5" />
            </g>
          </g>

          {/* ============================================================== */}
          {/* POTONGAN BAWAH TANAH GURUN PASIR LEMBEK (y: 481..780)          */}
          {/* ============================================================== */}
          <rect x="0" y="481" width="1080" height="300" fill="#d97706" stroke="#f59e0b" strokeWidth="4" />
          <path d="M 0 540 Q 270 520 540 545 T 1080 535 L 1080 780 L 0 780 Z" fill="#b45309" />
          <path d="M 0 620 Q 320 645 640 615 T 1080 630 L 1080 780 L 0 780 Z" fill="#92400e" />

          {/* Banner Peringatan Geologi Pasir Lembek */}
          <rect x="130" y="510" width="820" height="84" rx="14" fill="#450a0a" stroke="#ef4444" strokeWidth="3.5" />
          <text x="540" y="544" fill="#fca5a5" fontSize="21" fontWeight="900" textAnchor="middle">
            ⚠️ PARADOKS GEOLOGI DUBAI: TANAH GURUN PASIR LEMBEK!
          </text>
          <text x="540" y="575" fill="#fef2f2" fontSize="16" fontWeight="700" textAnchor="middle">
            Beban 500.000 Ton Berdiri Tanpa Menyentuh Batuan Dasar Keras (Bedrock)
          </text>
        </svg>

        {/* Kerumunan Baris Belakang di Promenade (6 Orang, Scale 0.12) */}
        {backPromenadeCrowd.map((c, idx) => (
          <div
            key={`bprom-${idx}`}
            style={{
              position: "absolute",
              top: 52,
              left: c.x,
              zIndex: 22,
              opacity: 0.9,
            }}
          >
            <Stickman
              pose={idx % 2 === 0 ? "point_forward" : "proud"}
              face="shocked"
              accessory={c.accessory}
              scale={c.scale}
              flipX={c.flipX}
            />
          </div>
        ))}

        {/* Kerumunan Baris Depan di Promenade (6 Orang, Scale 0.145) */}
        {frontPromenadeCrowd.map((c, idx) => (
          <div
            key={`fprom-${idx}`}
            style={{
              position: "absolute",
              top: 90,
              left: c.x,
              zIndex: 26,
            }}
          >
            <Stickman
              pose={c.pose}
              face="shocked"
              accessory={c.accessory}
              scale={c.scale}
              flipX={c.flipX}
            />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. SCENE 2: REKAYASA FONDASI 192 TIANG PANCANG GESEK 50 METER (250 - 715f)
// ============================================================================
const Scene2FondasiFrictionPiles: React.FC = () => {
  const frame = useCurrentFrame();

  const drillSpin = (frame * 15) % 360;
  const frictionShift = (frame * 3.5) % 40;
  const pileReveal = interpolate(frame, [10, 85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 10 Pekerja Konstruksi & Insinyur Geoteknik di Area Proyek 2004 (Scale 0.135 - 0.155)
  const siteWorkers = [
    { x: 65, y: 425, scale: 0.14, pose: "point_forward" as const, flipX: false },
    { x: 165, y: 432, scale: 0.135, pose: "proud" as const, flipX: false },
    { x: 265, y: 428, scale: 0.145, pose: "lunge_action" as const, flipX: false },
    { x: 375, y: 425, scale: 0.15, pose: "point_forward" as const, flipX: false },
    { x: 475, y: 430, scale: 0.14, pose: "proud" as const, flipX: false },
    { x: 585, y: 430, scale: 0.14, pose: "lunge_action" as const, flipX: true },
    { x: 685, y: 425, scale: 0.15, pose: "point_forward" as const, flipX: true },
    { x: 785, y: 432, scale: 0.135, pose: "proud" as const, flipX: true },
    { x: 875, y: 428, scale: 0.145, pose: "proud" as const, flipX: true },
    { x: 960, y: 425, scale: 0.14, pose: "point_forward" as const, flipX: true },
  ];

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#1c1917" }}>
      {/* Langit Proyek Konstruksi Dubai 2004 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: 640,
          background: "linear-gradient(180deg, #0f172a 0%, #1e3a8a 45%, #f59e0b 100%)",
        }}
      />

      {/* Header Badge Geoteknik */}
      <div style={{ position: "absolute", top: 100, left: "50%", transform: "translateX(-50%)", zIndex: 40 }}>
        <div
          style={{
            backgroundColor: "#451a03",
            border: "2.5px solid #facc15",
            borderRadius: "9999px",
            padding: "8px 26px",
            color: "#fef08a",
            fontWeight: 900,
            fontSize: "16px",
            letterSpacing: "1px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.6)",
          }}
        >
          🏗️ GEOTEKNIK DUBAI 2004: 192 TIANG PANCANG GESEK (FRICTION PILES)
        </div>
      </div>

      {/* ================================================================ */}
      {/* PERMUKAAN PROYEK & POTONGAN GEOLOGI 50 METER (FULL-CANVAS SVG)   */}
      {/* ================================================================ */}
      <div style={{ position: "absolute", inset: 0, zIndex: 10 }}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <defs>
            <linearGradient id="sandLayer1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <linearGradient id="sandLayer2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#b45309" />
              <stop offset="50%" stopColor="#92400e" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>
            <linearGradient id="sandLayer3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#78350f" />
              <stop offset="100%" stopColor="#451a03" />
            </linearGradient>
            <linearGradient id="concretePileGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="50%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
          </defs>

          {/* Siluet Dasar Struktur Inti Burj Khalifa yang Sedang Dibangun (2004) */}
          <g opacity="0.9">
            <rect x="340" y="210" width="400" height="410" fill="rgba(30, 41, 59, 0.75)" stroke="#94a3b8" strokeWidth="3" strokeDasharray="10 6" />
            <rect x="430" y="160" width="220" height="460" fill="rgba(51, 65, 85, 0.85)" stroke="#cbd5e1" strokeWidth="3" />
            {/* Panah Beban Raksasa 500.000 Ton Menekan ke Bawah */}
            <rect x="370" y="235" width="340" height="62" rx="10" fill="#7f1d1d" stroke="#ef4444" strokeWidth="3" />
            <text x="540" y="263" fill="#ffffff" fontSize="19" fontWeight="900" textAnchor="middle">
              BEBAN GEDUNG: 500.000 TON
            </text>
            <text x="540" y="284" fill="#fca5a5" fontSize="13" fontWeight="700" textAnchor="middle">
              Setengah Juta Ton Menekan Pasir Gurun!
            </text>
            {[420, 540, 660].map((ax, i) => (
              <g key={`load-${i}`}>
                <line x1={ax} y1="305" x2={ax} y2="395" stroke="#ef4444" strokeWidth="8" />
                <polygon points={`${ax - 16},385 ${ax + 16},385 ${ax},415`} fill="#ef4444" />
              </g>
            ))}
          </g>

          {/* 2 Mesin Bor Fondasi (Bauer Rotary Drilling Rig) di Kiri & Kanan */}
          {[140, 910].map((rx, idx) => (
            <g key={`rig-${idx}`} transform={`translate(${rx}, 320)`}>
              {/* Menara Mast Drilling Rig */}
              <rect x="-12" y="-130" width="24" height="310" fill="#facc15" stroke="#713f12" strokeWidth="2.5" />
              {/* Mata Bor Berputar (Auger) */}
              <line
                x1="0"
                y1="-90"
                x2="0"
                y2="290"
                stroke="#e2e8f0"
                strokeWidth="7"
                strokeDasharray="14 8"
                strokeDashoffset={drillSpin * 0.2}
              />
              {/* Kabin & Roda Crawler */}
              <rect x="-48" y="225" width="96" height="55" rx="6" fill="#eab308" stroke="#713f12" strokeWidth="2.5" />
              <rect x="-35" y="233" width="42" height="28" fill="#0284c7" />
              <rect x="-58" y="280" width="116" height="24" rx="12" fill="#1e293b" stroke="#64748b" strokeWidth="2.5" />
            </g>
          ))}

          {/* ============================================================== */}
          {/* LAPISAN TANAH PASIR & BATU GAMPING LUNAK (y: 620..1860)        */}
          {/* ============================================================== */}
          {/* Lapisan 1: Pasir Gurun Lepas & Endapan Laut (0m - 15m) */}
          <rect x="0" y="620" width="1080" height="240" fill="url(#sandLayer1)" stroke="#fde047" strokeWidth="3" />
          {/* Lapisan 2: Pasir Gamping Lunak / Weak Calcarenite (15m - 35m) */}
          <rect x="0" y="860" width="1080" height="320" fill="url(#sandLayer2)" />
          {/* Lapisan 3: Calcarenite Siltstone Berpori (35m - 55m) */}
          <rect x="0" y="1180" width="1080" height="680" fill="url(#sandLayer3)" />

          {/* Tekstur Butiran Pasir & Batuan Kapur Lunak */}
          {Array.from({ length: 48 }).map((_, s) => {
            const sx = 45 + ((s * 137) % 990);
            const sy = 690 + ((s * 97) % 720);
            return <circle key={`grain-${s}`} cx={sx} cy={sy} r={3 + (s % 4)} fill="#fde68a" opacity="0.28" />;
          })}

          {/* ============================================================== */}
          {/* PELAT RAKIT BETON (CONCRETE RAFT MAT TEBAL 3,7 METER)          */}
          {/* ============================================================== */}
          <g transform="translate(150, 615)">
            <polygon
              points="0,0 780,0 750,82 30,82"
              fill="#64748b"
              stroke="#f8fafc"
              strokeWidth="3.5"
            />
            {/* Anyaman Tulangan Baja (Rebar) di Dalam Raft Mat */}
            <line x1="25" y1="25" x2="755" y2="25" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="16 8" />
            <line x1="35" y1="55" x2="745" y2="55" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="16 8" />
            <rect x="175" y="14" width="430" height="54" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
            <text x="390" y="38" fill="#38bdf8" fontSize="16" fontWeight="900" textAnchor="middle">
              PELAT RAKIT BETON (RAFT MAT) TEBAL 3,7 METER
            </text>
            <text x="390" y="58" fill="#e2e8f0" fontSize="12" fontWeight="700" textAnchor="middle">
              Volume 12.500 m³ Beton Berkekuatan Tinggi C60 + Jaring Titanium Anti-Karat
            </text>
          </g>

          {/* ============================================================== */}
          {/* 192 TIANG PANCANG BETON (Ø 1,5 METER × KEDALAMAN 50 METER)     */}
          {/* ============================================================== */}
          {Array.from({ length: 16 }).map((_, p) => {
            const px = 190 + p * 46;
            // Panjang tiang mengikuti bentuk beban (tengah lebih rapat/panjang)
            const fullLen = p >= 4 && p <= 11 ? 660 : 590;
            const curLen = fullLen * pileReveal;

            return (
              <g key={`pile-${p}`}>
                {/* Batang Tiang Pancang Beton Bertulang Ø 1,5m */}
                <rect
                  x={px - 11}
                  y="697"
                  width="22"
                  height={curLen}
                  rx="4"
                  fill="url(#concretePileGrad)"
                  stroke="#1e293b"
                  strokeWidth="2"
                />
                {/* Tulangan Baja Vertikal di Dalam Tiang */}
                <line
                  x1={px - 5}
                  y1="702"
                  x2={px - 5}
                  y2={697 + curLen - 8}
                  stroke="#334155"
                  strokeWidth="1.5"
                  strokeDasharray="10 6"
                />
                <line
                  x1={px + 5}
                  y1="702"
                  x2={px + 5}
                  y2={697 + curLen - 8}
                  stroke="#334155"
                  strokeWidth="1.5"
                  strokeDasharray="10 6"
                />

                {/* VEKTOR GAYA GESEK KULIT TIANG (SKIN FRICTION ARROWS KE ATAS) */}
                {pileReveal > 0.6 &&
                  [0, 1, 2, 3, 4].map((a) => {
                    const ay = 780 + a * 110 - frictionShift;
                    if (ay > 695 + curLen) return null;
                    return (
                      <g key={`fric-${p}-${a}`}>
                        {/* Panah Gesek Kiri & Kanan Dinding Tiang */}
                        <path
                          d={`M ${px - 20} ${ay + 18} L ${px - 14} ${ay} L ${px - 8} ${ay + 12}`}
                          fill="none"
                          stroke="#34d399"
                          strokeWidth="3"
                        />
                        <path
                          d={`M ${px + 20} ${ay + 18} L ${px + 14} ${ay} L ${px + 8} ${ay + 12}`}
                          fill="none"
                          stroke="#34d399"
                          strokeWidth="3"
                        />
                      </g>
                    );
                  })}
              </g>
            );
          })}

          {/* ============================================================== */}
          {/* SKALA KEDALAMAN 0m s.d. -50 METER & CALLOUT SKIN FRICTION      */}
          {/* ============================================================== */}
          <g transform="translate(30, 697)">
            <line x1="55" y1="0" x2="55" y2="660" stroke="#facc15" strokeWidth="3" />
            {[
              { y: 0, label: "0 m" },
              { y: 165, label: "-12 m" },
              { y: 330, label: "-25 m" },
              { y: 495, label: "-38 m" },
              { y: 660, label: "-50 m" },
            ].map((m, idx) => (
              <g key={`depth-${idx}`} transform={`translate(0, ${m.y})`}>
                <line x1="40" y1="0" x2="75" y2="0" stroke="#facc15" strokeWidth="3" />
                <rect x="0" y="-15" width="95" height="30" rx="6" fill="#0f172a" stroke="#facc15" strokeWidth="2" />
                <text x="47" y="5" fill="#fde047" fontSize="14" fontWeight="900" textAnchor="middle">
                  {m.label}
                </text>
              </g>
            ))}
          </g>

          {/* Box Penjelasan Gaya Gesekan Kulit Tiang (Skin Friction) */}
          <g transform="translate(140, 1400)">
            <rect x="0" y="0" width="800" height="125" rx="14" fill="rgba(6, 78, 59, 0.94)" stroke="#34d399" strokeWidth="3.5" />
            <text x="400" y="36" fill="#6ee7b7" fontSize="20" fontWeight="900" textAnchor="middle">
              ⚡ RAHASIA GEOTEKNIK: 192 TIANG PANCANG GESEK (Ø 1,5m × 50m)
            </text>
            <text x="400" y="66" fill="#ecfdf5" fontSize="15" fontWeight="700" textAnchor="middle">
              Ujung tiang TIDAK bertumpu pada batu keras, melainkan mengandalkan GAYA GESEKAN
            </text>
            <text x="400" y="92" fill="#a7f3d0" fontSize="15" fontWeight="800" textAnchor="middle">
              (Skin Friction ↑) antara dinding beton kasar & jutaan butir pasir padat!
            </text>
          </g>
        </svg>

        {/* 10 Pekerja Konstruksi & Insinyur Geoteknik di Permukaan Proyek */}
        {siteWorkers.map((w, idx) => (
          <div
            key={`worker-${idx}`}
            style={{
              position: "absolute",
              top: w.y,
              left: w.x,
              zIndex: 25,
            }}
          >
            <Stickman
              pose={w.pose}
              face="determined"
              accessory="hard_hat"
              scale={w.scale}
              flipX={w.flipX}
            />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 3. SCENE 3: DESAIN HURUF "Y" & 27 TERAS SPIRAL PEMECAH ANGIN (715 - 1170f)
// ============================================================================
const Scene3AerodinamikaHurufY: React.FC = () => {
  const frame = useCurrentFrame();

  const windFlow = (frame * 12) % 240;
  const vortexSpin = frame * 8;
  const squareSway = Math.sin(frame * 0.35) * 24;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#061326" }}>
      {/* Latar Terowongan Angin & Cetak Biru Aerodinamika SOM */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 42%, #0c2d57 0%, #071936 65%, #030b17 100%)",
        }}
      />

      {/* Grid Blueprint Teknis */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.2 }}>
        {Array.from({ length: 24 }).map((_, i) => (
          <line key={`vg-${i}`} x1={i * 45} y1={0} x2={i * 45} y2={1920} stroke="#38bdf8" strokeWidth="1" />
        ))}
        {Array.from({ length: 42 }).map((_, i) => (
          <line key={`hg-${i}`} x1={0} y1={i * 45} x2={1080} y2={i * 45} stroke="#38bdf8" strokeWidth="1" />
        ))}
      </svg>

      {/* Header Aerodinamika */}
      <div style={{ position: "absolute", top: 100, left: "50%", transform: "translateX(-50%)", zIndex: 40 }}>
        <div
          style={{
            backgroundColor: "#0c4a6e",
            border: "2.5px solid #38bdf8",
            borderRadius: "9999px",
            padding: "8px 26px",
            color: "#e0f2fe",
            fontWeight: 900,
            fontSize: "16px",
            letterSpacing: "1px",
            boxShadow: "0 4px 16px rgba(56,189,248,0.35)",
          }}
        >
          🌪️ REKAYASA AERODINAMIKA: DENAH HURUF &quot;Y&quot; &amp; 27 TERAS SPIRAL
        </div>
      </div>

      {/* ================================================================ */}
      {/* SIMULASI TEROWONGAN ANGIN & DENAH BUTTRESSED CORE HURUF "Y"      */}
      {/* ================================================================ */}
      <div style={{ position: "absolute", top: 175, left: "50%", transform: "translateX(-50%)", width: 1020, height: 1050 }}>
        <svg viewBox="0 0 1020 1050" width="100%" height="100%">
          {/* ============================================================== */}
          {/* PANEL KIRI: DENAH HURUF "Y" (BUTTRESSED CORE 3 SAYAP)          */}
          {/* ============================================================== */}
          <rect x="15" y="15" width="485" height="620" rx="16" fill="rgba(7, 25, 54, 0.9)" stroke="#38bdf8" strokeWidth="3" />
          <text x="257" y="52" fill="#38bdf8" fontSize="18" fontWeight="900" textAnchor="middle">
            DENAH &quot;HURUF Y&quot; (BUTTRESSED CORE)
          </text>
          <text x="257" y="75" fill="#bae6fd" fontSize="13" fontWeight="700" textAnchor="middle">
            Terinspirasi Bunga Gurun Hymenocallis (3 Sayap Penopang)
          </text>

          {/* Diagram Denah Y-Shape 3 Sayap (0°, 120°, 240°) */}
          <g transform="translate(257, 295)">
            {/* Lingkaran Radar Aerodinamika */}
            <circle cx="0" cy="0" r="175" fill="none" stroke="#0284c7" strokeWidth="2" strokeDasharray="10 8" />
            <circle cx="0" cy="0" r="125" fill="none" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="6 6" />

            {/* 3 Sayap Huruf Y (Wing A, Wing B, Wing C) */}
            {[0, 120, 240].map((deg, idx) => (
              <g key={`wing-${idx}`} transform={`rotate(${deg})`}>
                {/* Koridor Sayap Bertingkat (Setback Tiers) */}
                <rect x="-34" y="-155" width="68" height="125" rx="18" fill="#0369a1" stroke="#38bdf8" strokeWidth="3" />
                <rect x="-26" y="-130" width="52" height="95" rx="14" fill="#0284c7" stroke="#7dd3fc" strokeWidth="2" />
                <rect x="-18" y="-95" width="36" height="65" rx="10" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="2" />
                {/* Panah Saling Menopang (Buttressing Force) */}
                <line x1="0" y1="-145" x2="0" y2="-45" stroke="#fde047" strokeWidth="3.5" strokeDasharray="6 4" />
              </g>
            ))}

            {/* Inti Heksagonal Tengah (Central Hexagonal Core) */}
            <polygon
              points="0,-45 39,-22 39,22 0,45 -39,22 -39,-22"
              fill="#facc15"
              stroke="#ffffff"
              strokeWidth="3.5"
            />
            <text x="0" y="-3" fill="#0f172a" fontSize="12" fontWeight="900" textAnchor="middle">
              INTI
            </text>
            <text x="0" y="12" fill="#0f172a" fontSize="10" fontWeight="900" textAnchor="middle">
              HEKSAGONAL
            </text>

            {/* Label 3 Sayap */}
            <text x="0" y="-165" fill="#fde047" fontSize="14" fontWeight="900" textAnchor="middle">
              SAYAP A
            </text>
            <text x="148" y="95" fill="#fde047" fontSize="14" fontWeight="900" textAnchor="middle">
              SAYAP B
            </text>
            <text x="-148" y="95" fill="#fde047" fontSize="14" fontWeight="900" textAnchor="middle">
              SAYAP C
            </text>
          </g>

          <rect x="35" y="505" width="445" height="110" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="257" y="535" fill="#fde047" fontSize="15" fontWeight="900" textAnchor="middle">
            PRINSIP TRIPOD RAKSASA (ANTI-PUNTIR):
          </text>
          <text x="257" y="562" fill="#e2e8f0" fontSize="13" fontWeight="700" textAnchor="middle">
            Ketika Sayap A ditekan angin badai, Sayap B &amp; C
          </text>
          <text x="257" y="585" fill="#7dd3fc" fontSize="13" fontWeight="700" textAnchor="middle">
            menopang dari belakang lewat Inti Heksagonal!
          </text>

          {/* ============================================================== */}
          {/* PANEL KANAN: 27 TERAS SPIRAL VS PUSARAN ANGIN 200 KM/JAM       */}
          {/* ============================================================== */}
          <rect x="520" y="15" width="485" height="620" rx="16" fill="rgba(7, 25, 54, 0.9)" stroke="#34d399" strokeWidth="3" />
          <text x="762" y="52" fill="#34d399" fontSize="18" fontWeight="900" textAnchor="middle">
            27 TERAS SPIRAL: &quot;MENGACAUKAN ANGIN&quot;
          </text>
          <text x="762" y="75" fill="#a7f3d0" fontSize="13" fontWeight="700" textAnchor="middle">
            Lebar Menara Berubah di Tiap Tingkat = Vortex Gagal Terbentuk!
          </text>

          {/* Perbandingan Kiri (Gedung Kotak Biasa Goyah) vs Kanan (Burj Khalifa Stabil) */}
          {/* 1. Gedung Kotak Biasa (Goyah & Vortex Besar) */}
          <g transform="translate(625, 465)">
            <g transform={`rotate(${squareSway * 0.25})`}>
              <rect x="-32" y="-260" width="64" height="260" fill="#475569" stroke="#ef4444" strokeWidth="3" />
              {/* Pusaran Vortex Raksasa Menghantam Gedung Kotak */}
              <g transform={`translate(58, -150) rotate(${vortexSpin})`}>
                <circle cx="0" cy="0" r="26" fill="none" stroke="#ef4444" strokeWidth="3.5" strokeDasharray="16 8" />
                <circle cx="0" cy="0" r="12" fill="none" stroke="#fca5a5" strokeWidth="2.5" strokeDasharray="8 6" />
              </g>
            </g>
            <text x="0" y="26" fill="#f87171" fontSize="13" fontWeight="900" textAnchor="middle">
              ❌ MENARA BIASA
            </text>
            <text x="0" y="44" fill="#fca5a5" fontSize="11" fontWeight="700" textAnchor="middle">
              Vortex Mengguncang
            </text>
          </g>

          {/* 2. Menara Burj Khalifa (27 Teras Spiral Memecah Angin) */}
          <g transform="translate(855, 465)">
            {/* Undakan Spiral */}
            {[
              { y: -45, w: 92 },
              { y: -90, w: 78 },
              { y: -135, w: 64 },
              { y: -180, w: 50 },
              { y: -225, w: 38 },
              { y: -270, w: 26 },
              { y: -315, w: 14 },
            ].map((st, sIdx) => (
              <rect
                key={`sp-${sIdx}`}
                x={-st.w / 2 + (sIdx % 2 === 0 ? -4 : 4)}
                y={st.y}
                width={st.w}
                height="46"
                fill="#0284c7"
                stroke="#38bdf8"
                strokeWidth="2"
              />
            ))}
            <line x1="0" y1="-315" x2="0" y2="-365" stroke="#f8fafc" strokeWidth="4" />

            {/* Aliran Angin Datang & Terpecah Menjadi Aliran Halus */}
            {[-290, -235, -180, -125, -70].map((wy, wIdx) => {
              const offset = (windFlow + wIdx * 35) % 180;
              return (
                <g key={`wstream-${wIdx}`}>
                  <path
                    d={`M -115 ${wy} L ${-45 + offset * 0.4} ${wy - 12} Q 25 ${wy - 28} 85 ${wy + 10}`}
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="3"
                    strokeDasharray="14 8"
                  />
                </g>
              );
            })}

            {/* Panah Spiral Naik */}
            <path
              d="M -48 -35 Q 55 -75 -40 -135 Q 48 -195 -32 -255 Q 35 -300 0 -345"
              fill="none"
              stroke="#fde047"
              strokeWidth="3.5"
              strokeDasharray="8 5"
            />

            <text x="0" y="26" fill="#34d399" fontSize="13" fontWeight="900" textAnchor="middle">
              ✅ BURJ KHALIFA
            </text>
            <text x="0" y="44" fill="#a7f3d0" fontSize="11" fontWeight="700" textAnchor="middle">
              Pusaran Angin Pecah!
            </text>
          </g>

          <rect x="540" y="535" width="445" height="80" rx="12" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
          <text x="762" y="566" fill="#6ee7b7" fontSize="15" fontWeight="900" textAnchor="middle">
            &quot;CONFUSING THE WIND&quot; (MEMBINGUNGKAN ANGIN)
          </text>
          <text x="762" y="592" fill="#ecfdf5" fontSize="13" fontWeight="700" textAnchor="middle">
            27 Teras Spiral Memecah Badai Gurun 200 km/jam dari Segala Arah
          </text>
        </svg>
      </div>

      {/* ================================================================ */}
      {/* MEJA KONSOL UJI TEROWONGAN ANGIN: ADRIAN SMITH & BILL BAKER      */}
      {/* ================================================================ */}
      <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: 540, zIndex: 25 }}>
        {/* Meja Konsol Telemetri Terowongan Angin */}
        <div
          style={{
            position: "absolute",
            bottom: 35,
            left: "50%",
            transform: "translateX(-50%)",
            width: 480,
            height: 210,
          }}
        >
          <svg viewBox="0 0 480 210" width="100%" height="100%">
            <polygon points="35,45 445,45 470,95 10,95" fill="#1e293b" stroke="#38bdf8" strokeWidth="3" />
            <rect x="55" y="95" width="370" height="80" rx="10" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
            <text x="240" y="128" fill="#fde047" fontSize="16" fontWeight="900" textAnchor="middle">
              UJI TEROWONGAN ANGIN (40+ TES)
            </text>
            <text x="240" y="152" fill="#bae6fd" fontSize="13" fontWeight="700" textAnchor="middle">
              Gaya Dorong Angin Berkurang 24% Berkat Spiral Y-Shape
            </text>
          </svg>
        </div>

        {/* Arsitek Adrian Smith (Kiri Meja, Scale 0.175) */}
        <div style={{ position: "absolute", bottom: 40, left: 85, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Stickman pose="point_forward" face="confident" accessory="hard_hat" scale={0.175} />
          <div style={{ marginTop: "-6px", backgroundColor: "#0c4a6e", border: "2px solid #38bdf8", padding: "4px 12px", borderRadius: 6, fontSize: "13px", fontWeight: 900, color: "#e0f2fe" }}>
            ADRIAN SMITH (ARSITEK)
          </div>
        </div>

        {/* Insinyur Struktur Bill Baker SOM (Kanan Meja, Scale 0.175) */}
        <div style={{ position: "absolute", bottom: 40, right: 85, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Stickman pose="proud" face="confident" accessory="hard_hat" scale={0.175} flipX={true} />
          <div style={{ marginTop: "-6px", backgroundColor: "#064e3b", border: "2px solid #34d399", padding: "4px 12px", borderRadius: 6, fontSize: "13px", fontWeight: 900, color: "#a7f3d0" }}>
            BILL BAKER (INSINYUR STRUKTUR)
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 4. SCENE 4: PEMELIHARAAN 24.000 PANEL KACA & GONDOLA MEKANIS (1170 - 1505f)
// ============================================================================
const Scene4Pemeliharaan24000Kaca: React.FC = () => {
  const frame = useCurrentFrame();

  // Pergerakan Gondola Mekanis Turun Perlahan Menyusuri Fasad Kaca
  const gondola1Y = interpolate(frame, [0, 335], [420, 620], { extrapolateRight: "clamp" });
  const gondola2Y = interpolate(frame, [0, 335], [810, 990], { extrapolateRight: "clamp" });
  const squeegeeWave = Math.sin(frame * 0.45) * 14;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0284c7" }}>
      {/* Latar Ketinggian 600 Meter di Atas Cakrawala Dubai & Teluk Persia */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #0369a1 0%, #38bdf8 48%, #fef08a 82%, #f59e0b 100%)",
        }}
      />

      {/* Pemandangan Miniatur Kota Dubai & Pulau Palm Jumeirah Jauh di Bawah */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 1080 1920">
        {/* Laut Teluk Persia di Kejauhan Kanan */}
        <path d="M 650 1180 L 1080 1120 L 1080 1550 L 650 1550 Z" fill="#0284c7" opacity="0.65" />
        {/* Siluet Pulau Palm Jumeirah Dilihat dari Ketinggian 600m */}
        <g transform="translate(880, 1290) scale(0.9)" opacity="0.65">
          <circle cx="0" cy="0" r="85" fill="none" stroke="#fde68a" strokeWidth="8" strokeDasharray="160 40" />
          <rect x="-8" y="-10" width="16" height="90" fill="#fde68a" />
          {[-55, -35, -15, 15, 35, 55].map((py, i) => (
            <path key={`frond-${i}`} d={`M 0 ${py * 0.7} Q -45 ${py - 15} -68 ${py + 5}`} fill="none" stroke="#fde68a" strokeWidth="5" />
          ))}
          {[-55, -35, -15, 15, 35, 55].map((py, i) => (
            <path key={`frondr-${i}`} d={`M 0 ${py * 0.7} Q 45 ${py - 15} 68 ${py + 5}`} fill="none" stroke="#fde68a" strokeWidth="5" />
          ))}
        </g>

        {/* Miniatur Gedung Pencakar Langit Lain yang Terlihat Kecil di Bawah */}
        {[720, 790, 860, 940, 1010].map((bx, idx) => (
          <rect
            key={`mini-b-${idx}`}
            x={bx}
            y={1460 + (idx % 3) * 45}
            width="48"
            height={380}
            fill="#1e293b"
            stroke="#64748b"
            strokeWidth="2"
            opacity="0.75"
          />
        ))}

        {/* ================================================================ */}
        {/* CLOSE-UP FASAD CURTAIN WALL 24.000 PANEL KACA BURJ KHALIFA       */}
        {/* ================================================================ */}
        <g>
          {/* Dinding Fasad Melengkung Kiri-Tengah (x: 0..760) */}
          <rect x="0" y="0" width="750" height="1920" fill="#1e293b" stroke="#e2e8f0" strokeWidth="6" />

          {/* Grid 24.000 Panel Kaca Berkilau (Sudah Dibersihkan vs Berdebu Gurun) */}
          {Array.from({ length: 16 }).map((_, row) =>
            Array.from({ length: 7 }).map((__, col) => {
              const px = 20 + col * 102;
              const py = 140 + row * 108;
              // Panel di atas gondola sudah bersih berkilau (biru-putih), di bawah masih berdebu pasir
              const isClean =
                (col <= 3 && py < gondola1Y + 40) ||
                (col > 3 && py < gondola2Y + 40);

              return (
                <g key={`glass-${row}-${col}`}>
                  <rect
                    x={px}
                    y={py}
                    width="96"
                    height="102"
                    fill={isClean ? "#38bdf8" : "#94a3b8"}
                    stroke="#e2e8f0"
                    strokeWidth="2.5"
                    opacity={isClean ? 0.92 : 0.65}
                  />
                  {/* Pantulan Cahaya Perak Low-E Glass */}
                  {isClean ? (
                    <polygon
                      points={`${px + 8},${py + 8} ${px + 55},${py + 8} ${px + 20},${py + 92} ${px + 8},${py + 92}`}
                      fill="#e0f2fe"
                      opacity="0.55"
                    />
                  ) : (
                    /* Lapisan Debu Pasir Gurun Sebelum Dibersihkan */
                    <rect
                      x={px + 4}
                      y={py + 4}
                      width="88"
                      height="94"
                      fill="#d97706"
                      opacity="0.28"
                    />
                  )}
                </g>
              );
            })
          )}

          {/* Sirip Tabung Vertikal Stainless Steel Khas Burj Khalifa */}
          {Array.from({ length: 8 }).map((_, f) => (
            <rect
              key={`fin-${f}`}
              x={14 + f * 102}
              y="0"
              width="8"
              height="1920"
              fill="#f8fafc"
              stroke="#64748b"
              strokeWidth="1"
            />
          ))}

          {/* Rel Lantai Mekanikal & Boom Crane BMU di Atas (y: 165) */}
          <rect x="0" y="150" width="765" height="46" fill="#334155" stroke="#facc15" strokeWidth="3" />
          <text x="380" y="179" fill="#facc15" fontSize="16" fontWeight="900" textAnchor="middle">
            GARASI REL BMU (BUILDING MAINTENANCE UNIT) — 18 UNIT GONDOLA TETAP
          </text>

          {/* Lengan Teleskopik BMU 1 & Kabel Baja */}
          <rect x="140" y="182" width="190" height="18" rx="4" fill="#eab308" stroke="#713f12" strokeWidth="2" />
          <line x1="165" y1="200" x2="165" y2={gondola1Y} stroke="#f8fafc" strokeWidth="3.5" />
          <line x1="305" y1="200" x2="305" y2={gondola1Y} stroke="#f8fafc" strokeWidth="3.5" />

          {/* Lengan Teleskopik BMU 2 & Kabel Baja */}
          <rect x="460" y="182" width="190" height="18" rx="4" fill="#eab308" stroke="#713f12" strokeWidth="2" />
          <line x1="485" y1="200" x2="485" y2={gondola2Y} stroke="#f8fafc" strokeWidth="3.5" />
          <line x1="625" y1="200" x2="625" y2={gondola2Y} stroke="#f8fafc" strokeWidth="3.5" />

          {/* Busa Sabun & Semprotan Air Pembersih Kaca di Sekitar Gondola */}
          <ellipse cx={235 + squeegeeWave} cy={gondola1Y + 45} rx="75" ry="22" fill="#ffffff" opacity="0.65" />
          <ellipse cx={555 - squeegeeWave} cy={gondola2Y + 45} rx="75" ry="22" fill="#ffffff" opacity="0.65" />
        </g>

        {/* Panel HUD Statistik 24.000 Panel Kaca di Sisi Kanan */}
        <g transform="translate(770, 260)">
          <rect x="0" y="0" width="290" height="440" rx="16" fill="rgba(15, 23, 42, 0.94)" stroke="#38bdf8" strokeWidth="3.5" />
          <text x="145" y="42" fill="#fde047" fontSize="18" fontWeight="900" textAnchor="middle">
            FAKTA FASAD KACA
          </text>
          <line x1="20" y1="58" x2="270" y2="58" stroke="#334155" strokeWidth="2" />

          <text x="145" y="102" fill="#38bdf8" fontSize="34" fontWeight="900" textAnchor="middle">
            24.000
          </text>
          <text x="145" y="128" fill="#e2e8f0" fontSize="14" fontWeight="800" textAnchor="middle">
            PANEL KACA PEMANTUL PANAS
          </text>

          <text x="145" y="195" fill="#34d399" fontSize="30" fontWeight="900" textAnchor="middle">
            120.000 m²
          </text>
          <text x="145" y="220" fill="#e2e8f0" fontSize="13" fontWeight="700" textAnchor="middle">
            Setara 17 Lapangan Bola!
          </text>

          <text x="145" y="288" fill="#f97316" fontSize="30" fontWeight="900" textAnchor="middle">
            3 BULAN
          </text>
          <text x="145" y="314" fill="#e2e8f0" fontWeight="700" fontSize="13" textAnchor="middle">
            Waktu Bersih Puncak ke Bawah
          </text>

          <rect x="20" y="345" width="250" height="72" rx="10" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
          <text x="145" y="374" fill="#a7f3d0" fontSize="13" fontWeight="900" textAnchor="middle">
            BEGITU SELESAI DI BAWAH,
          </text>
          <text x="145" y="396" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle">
            LANGSUNG MULAI LAGI DARI ATAS!
          </text>
        </g>
      </svg>

      {/* ================================================================ */}
      {/* UNIT GONDOLA 1 + 3 PETUGAS PEMBERSIH KACA (Scale 0.145)          */}
      {/* ================================================================ */}
      <div
        style={{
          position: "absolute",
          top: gondola1Y - 125,
          left: 115,
          width: 240,
          height: 240,
          zIndex: 30,
        }}
      >
        {/* 3 Petugas di Dalam Keranjang Gondola 1 */}
        <div style={{ position: "absolute", top: 0, left: -10 }}>
          <Stickman pose="lunge_action" face="determined" accessory="hard_hat" scale={0.145} />
        </div>
        <div style={{ position: "absolute", top: 4, left: 48 }}>
          <Stickman pose="point_forward" face="confident" accessory="hard_hat" scale={0.145} flipX={true} />
        </div>
        <div style={{ position: "absolute", top: 0, left: 105 }}>
          <Stickman pose="lunge_action" face="determined" accessory="hard_hat" scale={0.145} flipX={true} />
        </div>
        {/* Keranjang Gondola Baja BMU 1 */}
        <div
          style={{
            position: "absolute",
            bottom: 12,
            left: 20,
            width: 200,
            height: 64,
            backgroundColor: "rgba(234, 179, 8, 0.92)",
            border: "3px solid #0f172a",
            borderRadius: "8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
          }}
        >
          <span style={{ fontSize: "13px", fontWeight: 900, color: "#0f172a" }}>GONDOLA BMU #01</span>
          <span style={{ fontSize: "10px", fontWeight: 800, color: "#451a03" }}>KETINGGIAN 620 METER</span>
        </div>
      </div>

      {/* ================================================================ */}
      {/* UNIT GONDOLA 2 + 3 PETUGAS PEMBERSIH KACA (Scale 0.145)          */}
      {/* ================================================================ */}
      <div
        style={{
          position: "absolute",
          top: gondola2Y - 125,
          left: 435,
          width: 240,
          height: 240,
          zIndex: 30,
        }}
      >
        {/* 3 Petugas di Dalam Keranjang Gondola 2 */}
        <div style={{ position: "absolute", top: 0, left: -10 }}>
          <Stickman pose="point_forward" face="determined" accessory="hard_hat" scale={0.145} />
        </div>
        <div style={{ position: "absolute", top: 4, left: 48 }}>
          <Stickman pose="lunge_action" face="confident" accessory="hard_hat" scale={0.145} />
        </div>
        <div style={{ position: "absolute", top: 0, left: 105 }}>
          <Stickman pose="lunge_action" face="determined" accessory="hard_hat" scale={0.145} flipX={true} />
        </div>
        {/* Keranjang Gondola Baja BMU 2 */}
        <div
          style={{
            position: "absolute",
            bottom: 12,
            left: 20,
            width: 200,
            height: 64,
            backgroundColor: "rgba(234, 179, 8, 0.92)",
            border: "3px solid #0f172a",
            borderRadius: "8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
          }}
        >
          <span style={{ fontSize: "13px", fontWeight: 900, color: "#0f172a" }}>GONDOLA BMU #02</span>
          <span style={{ fontSize: "10px", fontWeight: 800, color: "#451a03" }}>KETINGGIAN 480 METER</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 5. SCENE 5: PENUTUP / GOLDEN HOUR DUBAI & CTA ARCHITALES (1505 - 1834f)
// ============================================================================
const Scene5SunsetKesimpulanCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const zoomOut = interpolate(frame, [0, 329], [1.05, 0.96], { extrapolateRight: "clamp" });

  // 8 Pengunjung & Insinyur di Plaza Senja Dubai (Scale 0.13)
  const sunsetPlazaCrowd = [80, 195, 310, 425, 650, 765, 880, 975];

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#1a0b1e" }}>
      {/* Langit Golden Hour Gurun Dubai */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #0f172a 0%, #4c1d95 30%, #c2410c 60%, #f59e0b 82%, #0f172a 100%)",
        }}
      />
      <SpeedLines intensity={0.22} />

      {/* Matahari Senja Gurun Raksasa */}
      <div
        style={{
          position: "absolute",
          top: 420,
          left: "50%",
          transform: "translateX(-50%)",
          width: 580,
          height: 580,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(253,224,71,0.5) 0%, rgba(249,115,22,0.2) 55%, rgba(0,0,0,0) 75%)",
        }}
      />

      {/* Burj Khalifa dalam Mode Golden Hour */}
      <div
        style={{
          position: "absolute",
          top: 90,
          left: 0,
          width: "100%",
          height: 1120,
          transform: `scale(${zoomOut})`,
          transformOrigin: "center bottom",
          zIndex: 10,
        }}
      >
        <RealLifeBurjKhalifaTower sunsetMode={true} showElevationMarkers={false} />
      </div>

      {/* Ringkasan 3 Rahasia Rekayasa Burj Khalifa */}
      <div
        style={{
          position: "absolute",
          top: 115,
          left: "50%",
          transform: "translateX(-50%)",
          width: 960,
          zIndex: 35,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            border: "3px solid #facc15",
            borderRadius: 16,
            padding: "12px 26px",
            textAlign: "center",
            boxShadow: "0 10px 25px rgba(0,0,0,0.65)",
          }}
        >
          <div style={{ fontSize: "23px", fontWeight: 900, color: "#fef08a" }}>
            🏜️ MAHAKARYA 828 METER DI ATAS PASIR GURUN
          </div>
          <div style={{ fontSize: "14px", fontWeight: 700, color: "#e2e8f0", marginTop: 4 }}>
            192 Tiang Pancang Gesek 50m • Denah Huruf Y (27 Teras Spiral) • 24.000 Panel Kaca
          </div>
        </div>
      </div>

      {/* Danau Air Mancur Malam & CTA Architales di Bawah */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: 680,
          background: "linear-gradient(180deg, rgba(15,23,42,0) 0%, #090d16 38%, #030712 100%)",
          zIndex: 25,
        }}
      >
        {/* Deretan Pengunjung Proporsional di Tepi Plaza (Scale 0.13) */}
        {sunsetPlazaCrowd.map((px, idx) => (
          <div
            key={`scrowd-${idx}`}
            style={{
              position: "absolute",
              top: 40,
              left: px,
              zIndex: 28,
            }}
          >
            <Stickman
              pose={idx % 2 === 0 ? "point_forward" : "proud"}
              face="confident"
              accessory={idx % 3 === 0 ? "hard_hat" : "none"}
              scale={0.13}
              flipX={idx >= 4}
            />
          </div>
        ))}

        {/* Box CTA Pertanyaan Penonton */}
        <div
          style={{
            position: "absolute",
            bottom: 85,
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "rgba(15, 23, 42, 0.95)",
            border: "3px solid #38bdf8",
            borderRadius: 18,
            padding: "16px 32px",
            width: 880,
            textAlign: "center",
            boxShadow: "0 12px 30px rgba(0,0,0,0.8)",
            zIndex: 35,
          }}
        >
          <div style={{ fontSize: "20px", fontWeight: 900, color: "#38bdf8", marginBottom: 6 }}>
            💬 PENCAKAR LANGIT MANA LAGI YANG WAJIB DIBEDAH ARCHITALES?
          </div>
          <div style={{ fontSize: "15px", fontWeight: 700, color: "#f8fafc" }}>
            Tulis di kolom komentar &amp; ikuti terus bedah rekayasa arsitektur dunia!
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ROOT COMPOSITION: BURJ KHALIFA EXPLAINER
// ============================================================================
export const BurjKhalifaExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#071936" }}>
      {/* Audio Voiceover Bariton */}
      <Audio src={staticFile("audio/burj_khalifa_narasi.mp3")} volume={1} />

      {/* CoverBadge Detik 0 untuk IG Grid Safe Zone */}
      <CoverBadge
        label="REKAYASA DUNIA"
        title="828M DI ATAS PASIR?!"
        titleUntil={45}
        dockAt={60}
      />

      {/* Watermark Channel */}
      <Watermark preset="architales" />

      {/* 5 Adegan Full-Canvas Living Animation dengan Skala Proporsional */}
      <Series>
        <Series.Sequence durationInFrames={250}>
          <Scene1HookDubaiSkyline />
        </Series.Sequence>
        <Series.Sequence durationInFrames={465}>
          <Scene2FondasiFrictionPiles />
        </Series.Sequence>
        <Series.Sequence durationInFrames={455}>
          <Scene3AerodinamikaHurufY />
        </Series.Sequence>
        <Series.Sequence durationInFrames={335}>
          <Scene4Pemeliharaan24000Kaca />
        </Series.Sequence>
        <Series.Sequence durationInFrames={329}>
          <Scene5SunsetKesimpulanCTA />
        </Series.Sequence>
      </Series>

      {/* Subtitle Kata-per-Kata Punchy */}
      <KineticSubtitle words={SUBTITLE_WORDS} top="60%" fontSize={50} />
    </AbsoluteFill>
  );
};
