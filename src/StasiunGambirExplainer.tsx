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
import kineticSubtitlesData from "../content/stasiun-gambir/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 1909; // 63.63s @ 30 FPS

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// KOMPONEN ORNAMEN GIGI BALANG BETAWI (SEGITIGA PUCUK REBUNG HIJAU-KUNING)
// ============================================================================
const GigiBalangTrim: React.FC<{
  x: number;
  y: number;
  width: number;
  count?: number;
}> = ({ x, y, width, count = 24 }) => {
  const step = width / count;
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Pita Lisplang Atas Kuning Emas */}
      <rect x="0" y="0" width={width} height="8" fill="#facc15" stroke="#14532d" strokeWidth="1.5" />
      {/* Deretan Segitiga & Bulatan Khas Gigi Balang Betawi */}
      {Array.from({ length: count }).map((_, i) => {
        const sx = i * step;
        return (
          <g key={`gb-${i}`}>
            <polygon
              points={`${sx},8 ${sx + step},8 ${sx + step / 2},26`}
              fill="#facc15"
              stroke="#14532d"
              strokeWidth="1.5"
            />
            <circle cx={sx + step / 2} cy="13" r="2.5" fill="#15803d" />
          </g>
        );
      })}
    </g>
  );
};

// ============================================================================
// 1. SCENE 1: HOOK — KERETA MELINTAS DI ATAS GEDUNG JOGLO & MONAS (0 - 230f)
// ============================================================================
const Scene1HookGambirMonas: React.FC = () => {
  const frame = useCurrentFrame();

  // Kereta Api Eksekutif Argo Bromo Anggrek melaju MAJU ke KANAN di Lantai 3 (x: -450 -> 420)
  const trainX = interpolate(frame, [0, 230], [-420, 380], { extrapolateRight: "clamp" });
  const trainWheelRot = (frame * 16) % 360;

  // Taksi Biru Jakarta melaju MAJU ke KIRI di jalan bawah (x: 1120 -> -220)
  const taxiX = interpolate(frame, [0, 230], [1120, -220], { extrapolateRight: "clamp" });
  const taxiWheelRot = -((frame * 14) % 360);

  // 12 Penumpang & Petugas dengan Skala Proporsional (0.12 - 0.145)
  const backPassengers = [
    { x: 240, scale: 0.12, accessory: "none" as const, flipX: false },
    { x: 380, scale: 0.125, accessory: "hard_hat" as const, flipX: false },
    { x: 520, scale: 0.12, accessory: "none" as const, flipX: true },
    { x: 680, scale: 0.12, accessory: "headband" as const, flipX: false },
    { x: 820, scale: 0.125, accessory: "none" as const, flipX: true },
    { x: 940, scale: 0.12, accessory: "hard_hat" as const, flipX: true },
  ];

  const frontPassengers = [
    { x: 185, scale: 0.145, pose: "point_forward" as const, accessory: "hard_hat" as const, flipX: false },
    { x: 330, scale: 0.14, pose: "shocked" as const, accessory: "none" as const, flipX: false },
    { x: 475, scale: 0.145, pose: "proud" as const, accessory: "none" as const, flipX: false },
    { x: 635, scale: 0.14, pose: "point_forward" as const, accessory: "headband" as const, flipX: true },
    { x: 785, scale: 0.145, pose: "shocked" as const, accessory: "none" as const, flipX: true },
    { x: 915, scale: 0.14, pose: "proud" as const, accessory: "hard_hat" as const, flipX: true },
  ];

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0c192c" }}>
      {/* Langit Cerah Jakarta Pusat */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #071936 0%, #0284c7 48%, #bae6fd 78%, #fef08a 100%)",
        }}
      />
      <SpeedLines intensity={0.25} />

      {/* ================================================================ */}
      {/* FULL-CANVAS REAL-LIFE: MONAS & STASIUN GAMBIR JOGLO BETAWI       */}
      {/* ================================================================ */}
      <div style={{ position: "absolute", inset: 0, zIndex: 10 }}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <defs>
            <linearGradient id="jogloRoofGreen" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#065f46" />
              <stop offset="55%" stopColor="#047857" />
              <stop offset="100%" stopColor="#064e3b" />
            </linearGradient>
            <linearGradient id="monasMarble" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="50%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>

          {/* ============================================================== */}
          {/* MONUMEN NASIONAL (MONAS) DI SISI KIRI BELAKANG STASIUN GAMBIR  */}
          {/* ============================================================== */}
          <g transform="translate(115, 210)">
            {/* Pendar Cahaya Lidah Api Emas Monas */}
            <circle cx="0" cy="18" r="32" fill="#facc15" opacity="0.45" />
            {/* Lidah Api Emas Murni */}
            <path
              d="M 0 -12 C 16 8 18 24 0 38 C -18 24 -16 8 0 -12 Z"
              fill="#facc15"
              stroke="#ca8a04"
              strokeWidth="2"
            />
            {/* Pelataran Puncak Monas */}
            <rect x="-24" y="38" width="48" height="10" rx="2" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
            <polygon points="-16,48 16,48 12,62 -12,62" fill="#94a3b8" />
            {/* Tugu Obelisk Marmer Putih */}
            <polygon points="-13,62 13,62 24,490 -24,490" fill="url(#monasMarble)" stroke="#64748b" strokeWidth="2" />
            {/* Cawan Monas */}
            <polygon points="-85,490 85,490 52,555 -52,555" fill="url(#monasMarble)" stroke="#64748b" strokeWidth="2.5" />
            <rect x="-68" y="555" width="136" height="45" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
          </g>

          {/* ============================================================== */}
          {/* GEDUNG UTAMA STASIUN GAMBIR (3 LANTAI + ATAP JOGLO BETAWI)     */}
          {/* ============================================================== */}
          <g transform="translate(180, 320)">
            {/* 1. ATAP JOGLO BETAWI PUNCAK TENGAH & SAYAP KIRI-KANAN */}
            {/* Atap Joglo Utama (Tengah) */}
            <polygon
              points="180,145 310,25 510,25 640,145"
              fill="url(#jogloRoofGreen)"
              stroke="#facc15"
              strokeWidth="4"
            />
            {/* Atap Limasan Sayap Kiri & Kanan */}
            <polygon
              points="-40,195 140,110 820,110 880,195"
              fill="url(#jogloRoofGreen)"
              stroke="#facc15"
              strokeWidth="3.5"
            />
            {/* Ornamen Ukiran Gigi Balang Betawi Hijau-Kuning di Tepi Atap */}
            <GigiBalangTrim x={-35} y={195} width={910} count={32} />

            {/* Papan Nama Ikonik STASIUN GAMBIR */}
            <rect x="265" y="135" width="290" height="44" rx="8" fill="#064e3b" stroke="#facc15" strokeWidth="3.5" />
            <text x="410" y="164" fill="#fef08a" fontSize="22" fontWeight="900" textAnchor="middle" letterSpacing="2">
              STASIUN GAMBIR
            </text>

            {/* ============================================================ */}
            {/* 2. LANTAI 3: PERON JALUR LAYANG (TEMPAT KERETA MELINTAS!)    */}
            {/* ============================================================ */}
            <rect x="-20" y="222" width="880" height="150" fill="#0f172a" stroke="#10b981" strokeWidth="3" />
            {/* Tiang-Tiang Peron Hijau-Kuning di Lantai 3 */}
            {Array.from({ length: 9 }).map((_, c) => (
              <rect key={`p3-${c}`} x={15 + c * 102} y="222" width="14" height="150" fill="#047857" stroke="#facc15" strokeWidth="1.5" />
            ))}

            {/* KERETA API EKSEKUTIF ARGO BROMO ANGGREK MELAJU MAJU KE KANAN DI LANTAI 3 */}
            <g transform={`translate(${trainX}, 248)`}>
              {/* Gerbong Eksekutif Stainless Steel (Belakang Lokomotif) */}
              <rect x="-340" y="8" width="320" height="86" rx="8" fill="#e2e8f0" stroke="#334155" strokeWidth="3" />
              <rect x="-340" y="42" width="320" height="18" fill="#0284c7" />
              <rect x="-340" y="60" width="320" height="8" fill="#f97316" />
              {Array.from({ length: 6 }).map((_, w) => (
                <rect key={`cw-${w}`} x={-320 + w * 50} y="18" width="36" height="20" rx="4" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.5" />
              ))}

              {/* Lokomotif CC 206 Menghadap Kanan (Maju ke Kanan) */}
              <path
                d="M -10 4 L 195 4 L 235 42 L 245 94 L -10 94 Z"
                fill="#f8fafc"
                stroke="#1e293b"
                strokeWidth="3.5"
              />
              {/* Garis Livery Biru & Oranye Khas KAI */}
              <polygon points="-10,48 236,48 242,68 -10,68" fill="#0284c7" />
              <polygon points="-10,68 242,68 244,78 -10,78" fill="#f97316" />
              {/* Kaca Kabin Masinis Menghadap Kanan */}
              <polygon points="165,12 192,12 222,40 165,40" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
              {/* Sorot Lampu Utama Lokomotif Menghadap Kanan */}
              <polygon points="240,58 380,25 380,92" fill="#fef08a" opacity="0.45" />
              <circle cx="238" cy="58" r="7" fill="#fef08a" />

              {/* Roda Baja Kereta Berputar Maju (Clockwise) */}
              {[-290, -230, -90, -30, 35, 95, 165, 210].map((wx, idx) => (
                <g key={`tw-${idx}`} transform={`translate(${wx}, 96) rotate(${trainWheelRot})`}>
                  <circle cx="0" cy="0" r="13" fill="#1e293b" stroke="#94a3b8" strokeWidth="3" />
                  <line x1="-10" y1="0" x2="10" y2="0" stroke="#cbd5e1" strokeWidth="2" />
                </g>
              ))}
            </g>

            {/* Balkon & Balustrade Beton Peron Layang Lantai 3 */}
            <rect x="-35" y="355" width="910" height="34" fill="#065f46" stroke="#facc15" strokeWidth="3" />
            <text x="410" y="378" fill="#fef08a" fontSize="15" fontWeight="900" textAnchor="middle">
              ⬆️ LANTAI 3: PERON JALUR LAYANG (KERETA MELAJU DI ATAS GEDUNG!)
            </text>

            {/* ============================================================ */}
            {/* 3. LANTAI 2: RUANG TUNGGU PENUMPANG & JENDELA KACA HIJAU     */}
            {/* ============================================================ */}
            <rect x="0" y="389" width="840" height="195" fill="#f8fafc" stroke="#047857" strokeWidth="4" />
            {Array.from({ length: 7 }).map((_, w) => (
              <g key={`f2w-${w}`} transform={`translate(${28 + w * 114}, 412)`}>
                <rect x="0" y="0" width="88" height="135" rx="8" fill="#064e3b" stroke="#047857" strokeWidth="4" />
                <line x1="44" y1="0" x2="44" y2="135" stroke="#facc15" strokeWidth="2.5" />
                <line x1="0" y1="68" x2="88" y2="68" stroke="#facc15" strokeWidth="2.5" />
              </g>
            ))}
            <GigiBalangTrim x={-10} y={584} width={860} count={28} />

            {/* ============================================================ */}
            {/* 4. LANTAI 1: LOBI TIKET, DROP-OFF KANOPI & PILAR BETON       */}
            {/* ============================================================ */}
            <rect x="0" y="610" width="840" height="235" fill="#e2e8f0" stroke="#047857" strokeWidth="4" />
            {/* Deretan Pilar Beton Hijau-Kuning Khas Lantai Dasar Gambir */}
            {Array.from({ length: 8 }).map((_, p) => (
              <g key={`pil-${p}`} transform={`translate(${20 + p * 110}, 610)`}>
                <rect x="0" y="0" width="28" height="235" fill="#047857" stroke="#064e3b" strokeWidth="2" />
                <rect x="-4" y="0" width="36" height="18" fill="#facc15" />
                <rect x="-4" y="215" width="36" height="20" fill="#facc15" />
              </g>
            ))}
            {/* Pintu Masuk Lobi Utama */}
            <rect x="290" y="645" width="260" height="200" fill="#0f172a" stroke="#facc15" strokeWidth="4" />
            <text x="420" y="675" fill="#34d399" fontSize="15" fontWeight="900" textAnchor="middle">
              LOBI KEBERANGKATAN (LT. 1)
            </text>
          </g>

          {/* ============================================================== */}
          {/* PELATARAN DROP-OFF, TROTOAR KANSTIN & JALAN RAYA (y: 1165+)    */}
          {/* ============================================================== */}
          <rect x="0" y="1165" width="1080" height="175" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />
          {/* Trotoar Kanstin Belang Hitam-Putih */}
          {Array.from({ length: 18 }).map((_, k) => (
            <rect
              key={`curb-${k}`}
              x={k * 60}
              y="1322"
              width="30"
              height="18"
              fill={k % 2 === 0 ? "#f8fafc" : "#0f172a"}
            />
          ))}

          {/* Jalan Aspal Medan Merdeka Timur */}
          <rect x="0" y="1340" width="1080" height="580" fill="#1e293b" />
          <line x1="0" y1="1450" x2="1080" y2="1450" stroke="#facc15" strokeWidth="5" strokeDasharray="32 20" />

          {/* Mobil Taksi Biru Melaju Maju ke Kiri */}
          <g transform={`translate(${taxiX}, 1360)`}>
            <polygon points="0,42 -110,18 -110,68" fill="#fef08a" opacity="0.35" />
            <path
              d="M 8 38 L 45 32 L 85 10 L 185 10 L 215 34 L 235 40 L 235 64 L 8 64 Z"
              fill="#0284c7"
              stroke="#0f172a"
              strokeWidth="3"
            />
            {/* Mahkota Lampu "TAKSI" di Atap */}
            <rect x="115" y="-2" width="42" height="12" rx="4" fill="#facc15" stroke="#0f172a" strokeWidth="1.5" />
            <polygon points="52,32 88,15 135,15 135,32" fill="#bae6fd" />
            <polygon points="142,15 180,15 205,32 142,32" fill="#bae6fd" />
            <g transform={`translate(52, 64) rotate(${taxiWheelRot})`}>
              <circle cx="0" cy="0" r="18" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
              <line x1="-12" y1="0" x2="12" y2="0" stroke="#cbd5e1" strokeWidth="2.5" />
            </g>
            <g transform={`translate(188, 64) rotate(${taxiWheelRot})`}>
              <circle cx="0" cy="0" r="18" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
              <line x1="-12" y1="0" x2="12" y2="0" stroke="#cbd5e1" strokeWidth="2.5" />
            </g>
          </g>
        </svg>

        {/* Kerumunan Penumpang Baris Belakang (6 Orang, Scale 0.12) */}
        {backPassengers.map((p, idx) => (
          <div
            key={`bp-${idx}`}
            style={{
              position: "absolute",
              top: 1005,
              left: p.x,
              zIndex: 22,
              opacity: 0.9,
            }}
          >
            <Stickman
              pose={idx % 2 === 0 ? "point_forward" : "proud"}
              face="shocked"
              accessory={p.accessory}
              scale={p.scale}
              flipX={p.flipX}
            />
          </div>
        ))}

        {/* Kerumunan Penumpang Baris Depan (6 Orang, Scale 0.145) */}
        {frontPassengers.map((p, idx) => (
          <div
            key={`fp-${idx}`}
            style={{
              position: "absolute",
              top: 1055,
              left: p.x,
              zIndex: 26,
            }}
          >
            <Stickman
              pose={p.pose}
              face="shocked"
              accessory={p.accessory}
              scale={p.scale}
              flipX={p.flipX}
            />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. SCENE 2: SEJARAH 1884 — HALTE KONINGSPLEIN NEOKLASIK (230 - 675f)
// ============================================================================
const Scene2SejarahKoningsplein1884: React.FC = () => {
  const frame = useCurrentFrame();

  // Lokomotif Uap Hindia Belanda 1884 melaju MAJU dari Kiri ke Kanan di ATAS TANAH
  const steamLocoX = interpolate(frame, [0, 445], [-380, 560], { extrapolateRight: "clamp" });
  const locoWheelRot = (frame * 14) % 360;

  // 10 Penumpang & Petugas Era Kolonial 1884 di Peron Tanah (Scale 0.13 - 0.15)
  const colonialCrowd = [
    { x: 75, y: 940, scale: 0.135, accessory: "colonial_hat" as const, flipX: false },
    { x: 185, y: 945, scale: 0.13, accessory: "none" as const, flipX: false },
    { x: 295, y: 940, scale: 0.14, accessory: "turban" as const, flipX: false },
    { x: 420, y: 942, scale: 0.135, accessory: "colonial_hat" as const, flipX: false },
    { x: 545, y: 945, scale: 0.13, accessory: "headband" as const, flipX: true },
    { x: 665, y: 940, scale: 0.14, accessory: "colonial_hat" as const, flipX: true },
    { x: 780, y: 945, scale: 0.135, accessory: "none" as const, flipX: true },
    { x: 895, y: 940, scale: 0.14, accessory: "turban" as const, flipX: true },
  ];

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#291d12" }}>
      {/* Langit Sepia Klasik Batavia 1884 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #451a03 0%, #b45309 42%, #fde68a 75%, #291d12 100%)",
        }}
      />

      {/* Header Arsip Sejarah 1884 */}
      <div style={{ position: "absolute", top: 100, left: "50%", transform: "translateX(-50%)", zIndex: 40 }}>
        <div
          style={{
            backgroundColor: "#451a03",
            border: "2.5px solid #facc15",
            borderRadius: "9999px",
            padding: "8px 26px",
            color: "#fef3c7",
            fontWeight: 900,
            fontSize: "16px",
            letterSpacing: "1px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.6)",
          }}
        >
          🏛️ ARSIP BATAVIA 1884: HALTE KONINGSPLEIN (ARSITEKTUR NEOKLASIK)
        </div>
      </div>

      {/* ================================================================ */}
      {/* FULL-CANVAS BATAVIA 1884: BANGUNAN NEOKLASIK & REL DI ATAS TANAH */}
      {/* ================================================================ */}
      <div style={{ position: "absolute", inset: 0, zIndex: 10 }}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          {/* ============================================================== */}
          {/* GEDUNG HALTE KONINGSPLEIN / WELTEVREDEN (GAYA NEOKLASIK PUTIH) */}
          {/* ============================================================== */}
          <g transform="translate(80, 390)">
            {/* Atap Genteng Terakota & Pedimen Segitiga Neoklasik */}
            <polygon points="-20,190 120,75 800,75 940,190" fill="#9a3412" stroke="#451a03" strokeWidth="4" />
            {/* Pedimen Tengah Klasik Eropa dengan Jam Stasiun Kuno */}
            <polygon points="270,190 460,15 650,190" fill="#fef3c7" stroke="#78350f" strokeWidth="5" />
            <polygon points="300,180 460,38 620,180" fill="#fde68a" stroke="#92400e" strokeWidth="3" />
            {/* Jam Bulat Klasik Stasiun */}
            <circle cx="460" cy="115" r="36" fill="#ffffff" stroke="#451a03" strokeWidth="5" />
            <line x1="460" y1="115" x2="460" y2="90" stroke="#0f172a" strokeWidth="4" />
            <line x1="460" y1="115" x2="480" y2="115" stroke="#0f172a" strokeWidth="3" />

            {/* Papan Nama "HALTE KONINGSPLEIN — 1884" */}
            <rect x="245" y="192" width="430" height="44" rx="6" fill="#271409" stroke="#facc15" strokeWidth="3" />
            <text x="460" y="220" fill="#fef08a" fontSize="20" fontWeight="900" textAnchor="middle" letterSpacing="2">
              HALTE KONINGSPLEIN (1884)
            </text>

            {/* Dinding Utama Putih Kapur & Barisan Jendela Lengkung Neoklasik */}
            <rect x="0" y="236" width="920" height="460" fill="#fef3c7" stroke="#78350f" strokeWidth="5" />

            {/* Kolom-kolom Doric Putih & Jendela Lengkung Tinggi (Arch Windows) */}
            {Array.from({ length: 7 }).map((_, c) => {
              const cx = 42 + c * 124;
              return (
                <g key={`arch-${c}`}>
                  {/* Kolom Pilar Neoklasik */}
                  <rect x={cx - 22} y="245" width="22" height="445" fill="#f8fafc" stroke="#92400e" strokeWidth="2" />
                  <rect x={cx - 26} y="245" width="30" height="16" fill="#d97706" />
                  <rect x={cx - 26} y="675" width="30" height="16" fill="#d97706" />

                  {/* Jendela / Pintu Lengkung Klasik */}
                  <path
                    d={`M ${cx + 12} 680 L ${cx + 12} 365 A 38 38 0 0 1 ${cx + 88} 365 L ${cx + 88} 680 Z`}
                    fill="#451a03"
                    stroke="#92400e"
                    strokeWidth="4"
                  />
                  {/* Kisi-kisi Jendela Krepyak Belanda */}
                  <line x1={cx + 50} y1="327" x2={cx + 50} y2="680" stroke="#fde68a" strokeWidth="2.5" />
                  <line x1={cx + 12} y1="450" x2={cx + 88} y2="450" stroke="#fde68a" strokeWidth="2.5" />
                  <line x1={cx + 12} y1="550" x2={cx + 88} y2="550" stroke="#fde68a" strokeWidth="2.5" />
                </g>
              );
            })}
          </g>

          {/* ============================================================== */}
          {/* PERON TANAH & REL KERETA SEBIDANG (MENEMPEL DI ATAS TANAH!)    */}
          {/* ============================================================== */}
          <rect x="0" y="1086" width="1080" height="95" fill="#d6d3d1" stroke="#57534e" strokeWidth="4" />

          {/* Bantalan Kayu & Rel Besi Menempel Langsung di Tanah Batavia */}
          <rect x="0" y="1181" width="1080" height="210" fill="#44403c" />
          {Array.from({ length: 32 }).map((_, s) => (
            <rect key={`tie-${s}`} x={s * 35} y="1225" width="16" height="65" fill="#451a03" />
          ))}
          <line x1="0" y1="1238" x2="1080" y2="1238" stroke="#cbd5e1" strokeWidth="6" />
          <line x1="0" y1="1276" x2="1080" y2="1276" stroke="#cbd5e1" strokeWidth="6" />

          {/* ============================================================== */}
          {/* LOKOMOTIF UAP HINDIA BELANDA 1884 MELAJU MAJU KE KANAN         */}
          {/* ============================================================== */}
          <g transform={`translate(${steamLocoX}, 1055)`}>
            {/* Kepulan Asap Putih Cerobong Uap */}
            <circle cx="265" cy="-45" r="28" fill="#f8fafc" opacity="0.65" />
            <circle cx="220" cy="-70" r="38" fill="#e2e8f0" opacity="0.5" />
            <circle cx="165" cy="-95" r="46" fill="#cbd5e1" opacity="0.35" />

            {/* Gerbong Kayu Klasik Staatsspoorwegen (Di Belakang Lokomotif) */}
            <rect x="-295" y="45" width="265" height="125" rx="6" fill="#78350f" stroke="#fde047" strokeWidth="3" />
            <rect x="-305" y="38" width="285" height="14" rx="4" fill="#451a03" />
            {Array.from({ length: 5 }).map((_, w) => (
              <rect key={`vw-${w}`} x={-275 + w * 50} y="65" width="34" height="45" rx="4" fill="#fef08a" stroke="#451a03" strokeWidth="2" />
            ))}

            {/* Kabin Masinis & Ketel Uap Hitam Lokomotif (Menghadap Kanan) */}
            <rect x="0" y="35" width="110" height="135" rx="6" fill="#1c1917" stroke="#facc15" strokeWidth="3" />
            <rect x="22" y="55" width="65" height="48" rx="4" fill="#fef08a" />
            {/* Tangki Ketel Silinder Hitam */}
            <rect x="110" y="68" width="185" height="102" rx="12" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
            {/* Cerobong Uap di Depan (Kanan) */}
            <polygon points="245,68 285,68 295,8 235,8" fill="#1c1917" stroke="#facc15" strokeWidth="3" />
            {/* Cowcatcher (Penghalau Rintangan) Menghadap Kanan */}
            <polygon points="295,125 340,185 295,185" fill="#dc2626" stroke="#facc15" strokeWidth="2.5" />
            {/* Lampu Depan Lokomotif */}
            <polygon points="305,95 430,65 430,125" fill="#fef08a" opacity="0.4" />
            <circle cx="300" cy="95" r="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="3" />

            {/* Roda Besi Lokomotif Berputar Maju (Clockwise) */}
            {[-245, -80, 45, 135, 225, 280].map((wx, idx) => (
              <g key={`sw-${idx}`} transform={`translate(${wx}, 188) rotate(${locoWheelRot})`}>
                <circle cx="0" cy="0" r={idx >= 2 ? 26 : 18} fill="#7f1d1d" stroke="#facc15" strokeWidth="4" />
                <line x1="-18" y1="0" x2="18" y2="0" stroke="#fde047" strokeWidth="3" />
                <line x1="0" y1="-18" x2="0" y2="18" stroke="#fde047" strokeWidth="3" />
              </g>
            ))}
          </g>

          {/* Keterangan Sejarah Rel di Atas Tanah */}
          <g transform="translate(140, 1425)">
            <rect x="0" y="0" width="800" height="110" rx="14" fill="rgba(41, 29, 18, 0.95)" stroke="#facc15" strokeWidth="3.5" />
            <text x="400" y="42" fill="#fde047" fontSize="20" fontWeight="900" textAnchor="middle">
              🚂 ERA 1884–1980an: REL MASIH MENEMPEL DI ATAS TANAH
            </text>
            <text x="400" y="75" fill="#fef3c7" fontSize="15" fontWeight="700" textAnchor="middle">
              Kereta Api Membelah Langsung Jalan Raya Batavia (Pemicu Kemacetan Panjang)
            </text>
          </g>
        </svg>

        {/* Kerumunan Penumpang Era Kolonial 1884 di Peron (Scale 0.13 - 0.14) */}
        {colonialCrowd.map((c, idx) => (
          <div
            key={`col-${idx}`}
            style={{
              position: "absolute",
              top: c.y,
              left: c.x,
              zIndex: 18,
            }}
          >
            <Stickman
              pose={idx % 2 === 0 ? "proud" : "point_forward"}
              face="confident"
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
// 3. SCENE 3: RENOVASI 1992 — JALUR LAYANG PERTAMA & JOGLO BETAWI (675 - 1210f)
// ============================================================================
const Scene3RenovasiLayangJoglo1992: React.FC = () => {
  const frame = useCurrentFrame();

  // Animasi Pengangkatan Dek Jalur Kereta ke Atas Tiang Beton Raksasa
  const elevateY = interpolate(frame, [15, 130], [210, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Mobil-mobil di Jalan Bawah Melaju Maju Lancar Tanpa Palang Kereta!
  const car1X = interpolate(frame, [0, 535], [1100, -250]);
  const car2X = interpolate(frame, [0, 535], [-200, 1150]);
  const wheelRotLeft = -((frame * 14) % 360);
  const wheelRotRight = (frame * 14) % 360;

  // 10 Pekerja Konstruksi & Insinyur Proyek Jalur Layang 1992 (Scale 0.135 - 0.15)
  const engineers1992 = [
    { x: 60, y: 1030, scale: 0.14, pose: "point_forward" as const, flipX: false },
    { x: 170, y: 1035, scale: 0.135, pose: "lunge_action" as const, flipX: false },
    { x: 280, y: 1030, scale: 0.145, pose: "proud" as const, flipX: false },
    { x: 410, y: 1035, scale: 0.14, pose: "point_forward" as const, flipX: false },
    { x: 630, y: 1035, scale: 0.14, pose: "point_forward" as const, flipX: true },
    { x: 750, y: 1030, scale: 0.145, pose: "lunge_action" as const, flipX: true },
    { x: 865, y: 1035, scale: 0.135, pose: "proud" as const, flipX: true },
    { x: 965, y: 1030, scale: 0.14, pose: "point_forward" as const, flipX: true },
  ];

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#071936" }}>
      {/* Latar Rekayasa Konstruksi 1992 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #06152d 0%, #0f2942 55%, #1e293b 100%)",
        }}
      />

      {/* Header Revolusi 1992 */}
      <div style={{ position: "absolute", top: 100, left: "50%", transform: "translateX(-50%)", zIndex: 40 }}>
        <div
          style={{
            backgroundColor: "#064e3b",
            border: "2.5px solid #facc15",
            borderRadius: "9999px",
            padding: "8px 26px",
            color: "#fef08a",
            fontWeight: 900,
            fontSize: "16px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.6)",
          }}
        >
          🏗️ REVOLUSI 1992: STASIUN JALUR LAYANG PERTAMA &amp; JOGLO BETAWI
        </div>
      </div>

      {/* ================================================================ */}
      {/* FULL-CANVAS REKAYASA PENGANGKATAN JALUR LAYANG & DETAIL JOGLO    */}
      {/* ================================================================ */}
      <div style={{ position: "absolute", inset: 0, zIndex: 10 }}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          {/* ============================================================== */}
          {/* PANEL ATAS: DETAIL ARSITEKTUR ATAP JOGLO & GIGI BALANG BETAWI  */}
          {/* ============================================================== */}
          <g transform="translate(60, 175)">
            <rect x="0" y="0" width="960" height="310" rx="16" fill="rgba(6, 78, 59, 0.9)" stroke="#facc15" strokeWidth="3.5" />
            <text x="480" y="38" fill="#fde047" fontSize="19" fontWeight="900" textAnchor="middle">
              IDENTITAS BUDAYA LOKAL: ATAP JOGLO &amp; UKIRAN GIGI BALANG BETAWI
            </text>

            {/* Ilustrasi Anatomi Atap Joglo Betawi (Kiri) */}
            <g transform="translate(55, 65)">
              <polygon points="80,140 165,30 295,30 380,140" fill="#047857" stroke="#facc15" strokeWidth="4" />
              <polygon points="15,185 110,115 350,115 445,185" fill="#065f46" stroke="#facc15" strokeWidth="3.5" />
              <GigiBalangTrim x={20} y={185} width={420} count={16} />
              <text x="230" y="228" fill="#a7f3d0" fontSize="14" fontWeight="900" textAnchor="middle">
                Atap Joglo Limasan Bertingkat
              </text>
            </g>

            {/* Zoom-In Anatomi Ukiran Gigi Balang Betawi (Kanan) */}
            <g transform="translate(545, 65)">
              <rect x="0" y="15" width="365" height="175" rx="12" fill="#022c22" stroke="#34d399" strokeWidth="2.5" />
              <text x="182" y="45" fill="#fde047" fontSize="15" fontWeight="900" textAnchor="middle">
                ZOOM-IN: ORNAMEN GIGI BALANG
              </text>
              {/* 7 Segitiga Besar Pucuk Rebung Gigi Balang */}
              {Array.from({ length: 7 }).map((_, g) => {
                const gx = 28 + g * 44;
                return (
                  <g key={`zoom-gb-${g}`}>
                    <rect x={gx} y="62" width="44" height="14" fill="#facc15" stroke="#064e3b" strokeWidth="2" />
                    <polygon points={`${gx},76 ${gx + 44},76 ${gx + 22},132`} fill="#facc15" stroke="#14532d" strokeWidth="2.5" />
                    <circle cx={gx + 22} cy="92" r="6" fill="#047857" />
                  </g>
                );
              })}
              <text x="182" y="158" fill="#ecfdf5" fontSize="12" fontWeight="700" textAnchor="middle">
                Simbol Kejujuran &amp; Ketangguhan Budaya Betawi
              </text>
            </g>
          </g>

          {/* ============================================================== */}
          {/* SIMULASI KONSTRUKSI VIADUK JALUR LAYANG (ELEVATED TRACK 1992)  */}
          {/* ============================================================== */}
          {/* 4 Tiang Pancang / Pilar Viaduk Beton Bertulang Raksasa */}
          {[160, 410, 670, 920].map((px, idx) => (
            <g key={`pier-${idx}`} transform={`translate(${px}, 690)`}>
              {/* Kepala Pilar (Pier Head) */}
              <polygon points="-75,0 75,0 45,55 -45,55" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="3" />
              {/* Batang Kolom Beton Raksasa */}
              <rect x="-36" y="55" width="72" height="515" fill="#64748b" stroke="#cbd5e1" strokeWidth="3" />
              {/* Pondasi Tapak Pile Cap */}
              <rect x="-65" y="550" width="130" height="30" rx="4" fill="#475569" stroke="#94a3b8" strokeWidth="2" />
              {/* Panah Angkat ke Atas */}
              <path d="M 0 380 L 0 140" stroke="#34d399" strokeWidth="5" strokeDasharray="12 8" />
              <polygon points="-14,150 14,150 0,120" fill="#34d399" />
            </g>
          ))}

          {/* Dek Box Girder Beton & Rel Kereta yang Diangkat ke Atas (`elevateY`) */}
          <g transform={`translate(0, ${595 + elevateY})`}>
            {/* Balok Box Girder Beton Prategang */}
            <rect x="30" y="45" width="1020" height="52" fill="#cbd5e1" stroke="#0f172a" strokeWidth="3.5" />
            <rect x="30" y="30" width="1020" height="16" fill="#047857" stroke="#facc15" strokeWidth="2" />
            <text x="540" y="78" fill="#0f172a" fontSize="18" fontWeight="900" textAnchor="middle">
              ⬆️ JALUR KERETA LAYANG (ELEVATED RAILWAY PERTAMA DI INDONESIA — 1992)
            </text>

            {/* Rangkaian Kereta KRL / Eksekutif di Atas Jalur Layang */}
            <g transform="translate(220, -48)">
              <rect x="0" y="0" width="640" height="76" rx="10" fill="#f8fafc" stroke="#1e293b" strokeWidth="3" />
              <rect x="0" y="38" width="640" height="16" fill="#10b981" />
              <rect x="0" y="54" width="640" height="8" fill="#facc15" />
              {Array.from({ length: 10 }).map((_, w) => (
                <rect key={`ew-${w}`} x={25 + w * 60} y="12" width="42" height="22" rx="4" fill="#0f172a" />
              ))}
            </g>
          </g>

          {/* ============================================================== */}
          {/* JALAN RAYA BAWAH YANG BEBAS MACET TANPA PALANG KERETA          */}
          {/* ============================================================== */}
          <rect x="0" y="1260" width="1080" height="320" fill="#1e293b" stroke="#94a3b8" strokeWidth="3" />
          <line x1="0" y1="1380" x2="1080" y2="1380" stroke="#facc15" strokeWidth="4" strokeDasharray="28 18" />

          {/* Mobil 1 Melaju Maju ke Kiri */}
          <g transform={`translate(${car1X}, 1285)`}>
            <path d="M 5 32 L 35 26 L 70 8 L 155 8 L 180 30 L 185 48 L 5 48 Z" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
            <g transform={`translate(45, 48) rotate(${wheelRotLeft})`}>
              <circle cx="0" cy="0" r="14" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
            </g>
            <g transform={`translate(145, 48) rotate(${wheelRotLeft})`}>
              <circle cx="0" cy="0" r="14" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
            </g>
          </g>

          {/* Mobil 2 Melaju Maju ke Kanan */}
          <g transform={`translate(${car2X}, 1405)`}>
            <path d="M 185 32 L 155 26 L 120 8 L 35 8 L 10 30 L 5 48 L 185 48 Z" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
            <g transform={`translate(45, 48) rotate(${wheelRotRight})`}>
              <circle cx="0" cy="0" r="14" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
            </g>
            <g transform={`translate(145, 48) rotate(${wheelRotRight})`}>
              <circle cx="0" cy="0" r="14" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
            </g>
          </g>

          {/* Badge Solusi Bebas Macet */}
          <rect x="190" y="1495" width="700" height="62" rx="12" fill="#064e3b" stroke="#34d399" strokeWidth="3" />
          <text x="540" y="1533" fill="#ecfdf5" fontSize="18" fontWeight="900" textAnchor="middle">
            ✅ KERETA DI ATAS, JALAN RAYA DI BAWAH BEBAS PERlintasan SEBIDANG!
          </text>
        </svg>

        {/* 8 Insinyur & Pekerja Proyek Jalur Layang 1992 (Scale 0.135 - 0.145) */}
        {engineers1992.map((e, idx) => (
          <div
            key={`eng92-${idx}`}
            style={{
              position: "absolute",
              top: e.y,
              left: e.x,
              zIndex: 25,
            }}
          >
            <Stickman
              pose={e.pose}
              face="determined"
              accessory="hard_hat"
              scale={e.scale}
              flipX={e.flipX}
            />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 4. SCENE 4: ANATOMI 3 LANTAI & FACE RECOGNITION MODERN (1210 - 1550f)
// ============================================================================
const Scene4AnatomiTigaLantaiModern: React.FC = () => {
  const frame = useCurrentFrame();

  const scanLaserY = 18 + ((frame * 3) % 52);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#061326" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #042f2e 0%, #0f172a 55%, #020617 100%)",
        }}
      />

      {/* Header Potongan 3 Lantai Modern */}
      <div style={{ position: "absolute", top: 100, left: "50%", transform: "translateX(-50%)", zIndex: 40 }}>
        <div
          style={{
            backgroundColor: "#065f46",
            border: "2.5px solid #34d399",
            borderRadius: "9999px",
            padding: "8px 26px",
            color: "#ecfdf5",
            fontWeight: 900,
            fontSize: "16px",
            boxShadow: "0 4px 16px rgba(16,185,129,0.4)",
          }}
        >
          🏢 BEDAH POTONGAN MELINTANG 3 LANTAI STASIUN GAMBIR MODERN
        </div>
      </div>

      {/* ================================================================ */}
      {/* ARCHITECTURAL CUTAWAY 3 LANTAI STASIUN GAMBIR                    */}
      {/* ================================================================ */}
      <div style={{ position: "absolute", top: 170, left: "50%", transform: "translateX(-50%)", width: 1020, height: 1420 }}>
        <svg viewBox="0 0 1020 1420" width="100%" height="100%">
          {/* Atap Joglo Betawi di Puncak */}
          <polygon points="160,115 330,15 690,15 860,115" fill="#047857" stroke="#facc15" strokeWidth="4" />
          <polygon points="20,165 180,95 840,95 1000,165" fill="#065f46" stroke="#facc15" strokeWidth="3.5" />
          <GigiBalangTrim x={25} y={165} width={970} count={32} />

          {/* ============================================================== */}
          {/* LANTAI 3 (ATAS): PERON JALUR LAYANG & KERETA EKSEKUTIF         */}
          {/* ============================================================== */}
          <g transform="translate(30, 195)">
            <rect x="0" y="0" width="960" height="310" rx="10" fill="#0f172a" stroke="#34d399" strokeWidth="3.5" />
            <rect x="18" y="16" width="380" height="38" rx="6" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
            <text x="208" y="41" fill="#6ee7b7" fontSize="16" fontWeight="900" textAnchor="middle">
              LANTAI 3: PERON JALUR LAYANG (JALUR 1–4)
            </text>

            {/* Kereta Eksekutif Stainless Steel Berhenti di Peron */}
            <g transform="translate(420, 75)">
              <rect x="0" y="0" width="510" height="175" rx="14" fill="#e2e8f0" stroke="#38bdf8" strokeWidth="3.5" />
              <rect x="0" y="85" width="510" height="28" fill="#0284c7" />
              <rect x="0" y="113" width="510" height="12" fill="#f97316" />
              {Array.from({ length: 5 }).map((_, w) => (
                <rect key={`pw-${w}`} x={30 + w * 92} y="25" width="68" height="44" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
              ))}
              {/* Pintu Otomatis Terbuka */}
              <rect x="415" y="20" width="65" height="145" rx="4" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
              <text x="220" y="152" fill="#0f172a" fontSize="15" fontWeight="900" textAnchor="middle">
                KA ARGO BROMO ANGGREK — EKSEKUTIF
              </text>
            </g>

            {/* Lantai Peron Berubin Kuning Guiding Block */}
            <rect x="0" y="265" width="960" height="45" fill="#334155" />
            <line x1="0" y1="272" x2="960" y2="272" stroke="#facc15" strokeWidth="6" strokeDasharray="24 8" />
          </g>

          {/* ============================================================== */}
          {/* LANTAI 2 (TENGAH): RUANG TUNGGU EKSEKUTIF & ESKALATOR          */}
          {/* ============================================================== */}
          <g transform="translate(30, 525)">
            <rect x="0" y="0" width="960" height="310" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="3.5" />
            <rect x="18" y="16" width="420" height="38" rx="6" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2" />
            <text x="228" y="41" fill="#7dd3fc" fontSize="16" fontWeight="900" textAnchor="middle">
              LANTAI 2: RUANG TUNGGU NYAMAN &amp; KULINER
            </text>

            {/* Deretan Kursi Tunggu Sofa Eksekutif */}
            {[80, 220, 360].map((sx, idx) => (
              <g key={`seat-${idx}`} transform={`translate(${sx}, 210)`}>
                <rect x="0" y="0" width="105" height="45" rx="8" fill="#0284c7" stroke="#bae6fd" strokeWidth="2" />
                <rect x="10" y="45" width="10" height="30" fill="#64748b" />
                <rect x="85" y="45" width="10" height="30" fill="#64748b" />
              </g>
            ))}

            {/* Tangga Eskalator Modern Menghubungkan Lantai 2 ke Peron Lantai 3 */}
            <g transform="translate(650, 35)">
              <polygon points="0,240 220,10 265,10 45,240" fill="#475569" stroke="#facc15" strokeWidth="3" />
              <line x1="15" y1="240" x2="235" y2="10" stroke="#38bdf8" strokeWidth="4" strokeDasharray="12 8" />
              <text x="155" y="185" fill="#fde047" fontSize="14" fontWeight="900">
                ESKALATOR KE PERON ⬆️
              </text>
            </g>

            <rect x="0" y="275" width="960" height="35" fill="#334155" />
          </g>

          {/* ============================================================== */}
          {/* LANTAI 1 (BAWAH): LOBI FACE RECOGNITION BOARDING GATE          */}
          {/* ============================================================== */}
          <g transform="translate(30, 855)">
            <rect x="0" y="0" width="960" height="335" rx="10" fill="#0f172a" stroke="#facc15" strokeWidth="3.5" />
            <rect x="18" y="16" width="490" height="38" rx="6" fill="#451a03" stroke="#facc15" strokeWidth="2" />
            <text x="263" y="41" fill="#fde047" fontSize="16" fontWeight="900" textAnchor="middle">
              LANTAI 1: PEMINDAI WAJAH OTOMATIS (FACE RECOGNITION)
            </text>

            {/* 3 Unit Mesin Gerbang Otomatis Face Recognition */}
            {[460, 620, 780].map((gx, idx) => (
              <g key={`gate-${idx}`} transform={`translate(${gx}, 95)`}>
                {/* Bodi Flap Barrier Gate */}
                <rect x="0" y="85" width="110" height="120" rx="10" fill="#334155" stroke="#94a3b8" strokeWidth="3" />
                {/* Tiang Layar Kamera Pemindai Wajah Biometrik */}
                <rect x="35" y="0" width="40" height="72" rx="6" fill="#020617" stroke="#34d399" strokeWidth="3" />
                {/* Garis Laser Pemindai Wajah */}
                <line x1="38" y1={scanLaserY} x2="72" y2={scanLaserY} stroke="#34d399" strokeWidth="3" />
                {/* Sinar Pemindai ke Arah Wajah Penumpang */}
                <polygon points="35,28 -45,5 -45,65" fill="#34d399" opacity="0.22" />
                <circle cx="55" cy="115" r="14" fill="#10b981" />
                <text x="55" y="120" fill="#ffffff" fontSize="14" fontWeight="900" textAnchor="middle">
                  ✓
                </text>
                <text x="55" y="158" fill="#6ee7b7" fontSize="12" fontWeight="900" textAnchor="middle">
                  1 DETIK LOLOS!
                </text>
              </g>
            ))}

            <rect x="0" y="300" width="960" height="35" fill="#334155" />
          </g>
        </svg>

        {/* Karakter Proporsional di Lantai 3 (Peron Layang, Scale 0.13) */}
        {[80, 195, 310].map((px, idx) => (
          <div key={`p-lt3-${idx}`} style={{ position: "absolute", top: 255, left: px, zIndex: 25 }}>
            <Stickman
              pose={idx === 2 ? "point_forward" : "proud"}
              face="confident"
              accessory={idx === 0 ? "hard_hat" : "none"}
              scale={0.13}
            />
          </div>
        ))}

        {/* Karakter Proporsional di Lantai 2 (Ruang Tunggu, Scale 0.13) */}
        {[115, 255, 395, 535].map((px, idx) => (
          <div key={`p-lt2-${idx}`} style={{ position: "absolute", top: 590, left: px, zIndex: 25 }}>
            <Stickman
              pose="proud"
              face="confident"
              accessory="none"
              scale={0.13}
              flipX={idx % 2 === 1}
            />
          </div>
        ))}

        {/* Karakter Proporsional di Lantai 1 (Antre Face Recognition Gate, Scale 0.14) */}
        {[120, 250, 380].map((px, idx) => (
          <div key={`p-lt1-${idx}`} style={{ position: "absolute", top: 930, left: px, zIndex: 25 }}>
            <Stickman
              pose={idx === 2 ? "point_forward" : "proud"}
              face="confident"
              accessory="none"
              scale={0.14}
            />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 5. SCENE 5: PENUTUP / SENJA GAMBIR & CTA ARCHITALES (1550 - 1909f)
// ============================================================================
const Scene5SunsetGambirCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const trainPassX = interpolate(frame, [0, 359], [-350, 480], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#1a0b1e" }}>
      {/* Langit Golden Hour Jakarta */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #0f172a 0%, #4c1d95 30%, #c2410c 62%, #f59e0b 84%, #090d16 100%)",
        }}
      />
      <SpeedLines intensity={0.22} />

      {/* Ringkasan Evolusi 3 Era Stasiun Gambir */}
      <div
        style={{
          position: "absolute",
          top: 110,
          left: "50%",
          transform: "translateX(-50%)",
          width: 960,
          zIndex: 35,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(6, 78, 59, 0.94)",
            border: "3px solid #facc15",
            borderRadius: 16,
            padding: "14px 26px",
            textAlign: "center",
            boxShadow: "0 10px 25px rgba(0,0,0,0.65)",
          }}
        >
          <div style={{ fontSize: "22px", fontWeight: 900, color: "#fef08a" }}>
            🚆 EVOLUSI 140+ TAHUN STASIUN GAMBIR JAKARTA
          </div>
          <div style={{ fontSize: "14px", fontWeight: 700, color: "#ecfdf5", marginTop: 4 }}>
            1884 Halte Koningsplein (Neoklasik) • 1992 Jalur Layang &amp; Joglo Betawi • Modern Face Gate
          </div>
        </div>
      </div>

      {/* Panorama Senja Stasiun Gambir & Monas */}
      <div style={{ position: "absolute", top: 220, left: 0, width: "100%", height: 1120, zIndex: 12 }}>
        <svg viewBox="0 0 1080 1120" width="100%" height="100%">
          {/* Siluet Monas Bersinar di Senja Hari */}
          <g transform="translate(135, 110)">
            <circle cx="0" cy="18" r="38" fill="#facc15" opacity="0.65" />
            <path d="M 0 -12 C 16 8 18 24 0 38 C -18 24 -16 8 0 -12 Z" fill="#fde047" />
            <polygon points="-12,48 12,48 22,430 -22,430" fill="#e2e8f0" />
            <polygon points="-75,430 75,430 48,490 -48,490" fill="#cbd5e1" />
          </g>

          {/* Gedung Stasiun Gambir dengan Lampu Malam Hijau-Emas */}
          <g transform="translate(210, 210)">
            <polygon points="150,120 280,15 480,15 610,120" fill="#065f46" stroke="#facc15" strokeWidth="4" />
            <polygon points="-30,175 120,95 760,95 820,175" fill="#047857" stroke="#facc15" strokeWidth="3.5" />
            <GigiBalangTrim x={-25} y={175} width={840} count={28} />

            {/* Peron Layang Lantai 3 dengan Kereta Malam Berlampu Terang */}
            <rect x="-10" y="202" width="800" height="125" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
            <g transform={`translate(${trainPassX}, 225)`}>
              <rect x="0" y="0" width="440" height="72" rx="10" fill="#f8fafc" stroke="#38bdf8" strokeWidth="3" />
              <rect x="0" y="38" width="440" height="14" fill="#0284c7" />
              {Array.from({ length: 7 }).map((_, w) => (
                <rect key={`nw-${w}`} x={20 + w * 58} y="12" width="40" height="20" rx="4" fill="#fef08a" />
              ))}
            </g>

            {/* Lantai 2 & Lantai 1 Bersinar Hangat */}
            <rect x="0" y="327" width="780" height="310" fill="#064e3b" stroke="#facc15" strokeWidth="4" />
            {Array.from({ length: 6 }).map((_, w) => (
              <rect
                key={`glow-w-${w}`}
                x={35 + w * 122}
                y="365"
                width="85"
                height="115"
                rx="8"
                fill="#fef08a"
                opacity="0.85"
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Plaza Bawah & Box CTA Architales */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: 620,
          background: "linear-gradient(180deg, rgba(15,23,42,0) 0%, #090d16 38%, #030712 100%)",
          zIndex: 25,
        }}
      >
        {[95, 225, 360, 680, 815, 945].map((px, idx) => (
          <div key={`end-p-${idx}`} style={{ position: "absolute", top: 20, left: px, zIndex: 28 }}>
            <Stickman
              pose={idx % 2 === 0 ? "point_forward" : "proud"}
              face="confident"
              accessory={idx % 3 === 0 ? "hard_hat" : "none"}
              scale={0.135}
              flipX={idx >= 3}
            />
          </div>
        ))}

        <div
          style={{
            position: "absolute",
            bottom: 85,
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "rgba(15, 23, 42, 0.95)",
            border: "3px solid #34d399",
            borderRadius: 18,
            padding: "16px 32px",
            width: 880,
            textAlign: "center",
            boxShadow: "0 12px 30px rgba(0,0,0,0.8)",
            zIndex: 35,
          }}
        >
          <div style={{ fontSize: "20px", fontWeight: 900, color: "#6ee7b7", marginBottom: 6 }}>
            💬 STASIUN ATAU GEDUNG BERSEJARAH MANA LAGI YANG WAJIB DIBEDAH?
          </div>
          <div style={{ fontSize: "15px", fontWeight: 700, color: "#f8fafc" }}>
            Tulis di kolom komentar &amp; ikuti terus bedah arsitektur ikonik di @TheArchitales!
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ROOT COMPOSITION: STASIUN GAMBIR EXPLAINER
// ============================================================================
export const StasiunGambirExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#071936" }}>
      {/* Audio Voiceover Bariton */}
      <Audio src={staticFile("audio/stasiun_gambir_narasi.mp3")} volume={1} />

      {/* CoverBadge Detik 0 untuk IG Grid Safe Zone */}
      <CoverBadge
        label="WARISAN JAKARTA"
        title="KERETA DI ATAS GEDUNG?!"
        titleUntil={45}
        dockAt={60}
      />

      {/* Watermark Channel */}
      <Watermark preset="architales" />

      {/* 5 Adegan Full-Canvas Living Animation dengan Skala Proporsional */}
      <Series>
        <Series.Sequence durationInFrames={230}>
          <Scene1HookGambirMonas />
        </Series.Sequence>
        <Series.Sequence durationInFrames={445}>
          <Scene2SejarahKoningsplein1884 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={535}>
          <Scene3RenovasiLayangJoglo1992 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={340}>
          <Scene4AnatomiTigaLantaiModern />
        </Series.Sequence>
        <Series.Sequence durationInFrames={359}>
          <Scene5SunsetGambirCTA />
        </Series.Sequence>
      </Series>

      {/* Subtitle Kata-per-Kata Punchy */}
      <KineticSubtitle words={SUBTITLE_WORDS} top="60%" fontSize={50} />
    </AbsoluteFill>
  );
};
