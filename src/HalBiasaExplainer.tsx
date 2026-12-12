import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  Series,
  staticFile,
  useCurrentFrame,
  interpolate,
} from "remotion";
import {
  DedaunCharacter,
  DedaunSubtitle,
  Watermark,
  WordCue,
} from "./components/dedaun";
import { CoverBadge } from "./components/timeforge/CoverBadge";
import subtitlesData from "../content/hal-biasa/subtitles.json";

export const DURATION_IN_FRAMES = 1980; // 66.0s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// KOMPONEN ATMOSFER DEDAUN: DEBU EMAS & DAUN BERGUGURAN LEMBUT
// ============================================================================
const DedaunAtmosphere: React.FC<{
  leafCount?: number;
  mood?: "warm_home" | "kitchen_steam" | "sunset" | "night_cold" | "nostalgia";
}> = ({ leafCount = 8, mood = "warm_home" }) => {
  const frame = useCurrentFrame();

  const particleColor =
    mood === "night_cold"
      ? "rgba(148, 163, 184, "
      : mood === "sunset"
      ? "rgba(249, 115, 22, "
      : mood === "nostalgia"
      ? "rgba(245, 158, 11, "
      : "rgba(251, 191, 36, ";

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
      {/* Pendar Partikel Cahaya Halus */}
      {Array.from({ length: 16 }).map((_, i) => {
        const posX = (i * 75 + Math.sin(frame * 0.03 + i * 1.5) * 45) % 1080;
        const posY = (120 + i * 105 + Math.cos(frame * 0.035 + i) * 40) % 1800;
        const pulse = (Math.sin(frame * 0.08 + i * 2) + 1) * 0.35 + 0.15;

        return (
          <div
            key={`dust-${i}`}
            style={{
              position: "absolute",
              top: posY,
              left: posX,
              width: 5,
              height: 5,
              borderRadius: "50%",
              backgroundColor: `${particleColor}${pulse})`,
              boxShadow: `0 0 12px ${particleColor}0.85)`,
            }}
          />
        );
      })}

      {/* Daun-daun Berguguran Melayang Lambat */}
      {Array.from({ length: leafCount }).map((_, i) => {
        const fallSpeed = 0.9 + (i % 3) * 0.3;
        const leafY = (frame * fallSpeed + i * 220) % 2100;
        const leafX = 60 + i * 115 + Math.sin(frame * 0.025 + i) * 50;
        const leafRotate = (frame * 1.1 + i * 45) % 360;
        const leafFill = i % 2 === 0 ? "#f59e0b" : "#d97706";

        return (
          <svg
            key={`leaf-${i}`}
            viewBox="0 0 24 24"
            width={24 + (i % 3) * 6}
            height={24 + (i % 3) * 6}
            style={{
              position: "absolute",
              top: leafY,
              left: leafX,
              transform: `rotate(${leafRotate}deg)`,
              opacity: 0.5,
            }}
          >
            <path
              d="M17 8C8 10 5 16 5 21C10 21 16 18 18 9C19 4 17 8 17 8Z"
              fill={leafFill}
              stroke="#78350f"
              strokeWidth="0.8"
            />
          </svg>
        );
      })}
    </div>
  );
};

// ============================================================================
// 1. SCENE 1: RUANG TAMU MASA LALU (FULL IMMERSIVE LIVING ROOM)
// ============================================================================
const Scene1RefleksiAwal: React.FC = () => {
  const frame = useCurrentFrame();
  const pendulumAngle = Math.sin(frame * 0.1) * 14;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Dinding Ruang Tamu Penuh Layar */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #fef3c7 0%, #fde68a 55%, #d97706 100%)",
        }}
      />

      {/* Lantai Kayu Papan Tradisional di Bagian Bawah */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "28%",
          backgroundColor: "#78350f",
          borderTop: "8px solid #451a03",
        }}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={`floor-${i}`}
            style={{
              position: "absolute",
              left: `${i * 8.5}%`,
              top: 0,
              bottom: 0,
              width: 2,
              backgroundColor: "#451a03",
              opacity: 0.7,
            }}
          />
        ))}
      </div>

      {/* Jendela Rumah Kampung dengan Sinar Mentari Pagi Tembus */}
      <div style={{ position: "absolute", top: 220, left: 80, width: 360, height: 480 }}>
        <svg viewBox="0 0 360 480" width="100%" height="100%">
          <defs>
            <linearGradient id="godRays" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
              <stop offset="60%" stopColor="#fef08a" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="360" height="480" rx="16" fill="#bae6fd" stroke="#78350f" strokeWidth="14" />
          <line x1="180" y1="0" x2="180" y2="480" stroke="#78350f" strokeWidth="10" />
          <line x1="0" y1="240" x2="360" y2="240" stroke="#78350f" strokeWidth="10" />
          <polygon points="0,0 360,0 680,680 -200,680" fill="url(#godRays)" />
        </svg>
      </div>

      {/* Jam Dinding Pendulum Kuno di Kanan Atas */}
      <div style={{ position: "absolute", top: 240, right: 120, width: 120, height: 260 }}>
        <svg viewBox="0 0 120 260" width="100%" height="100%">
          <rect x="10" y="0" width="100" height="240" rx="16" fill="#78350f" stroke="#451a03" strokeWidth="6" />
          <circle cx="60" cy="70" r="42" fill="#ffffff" stroke="#451a03" strokeWidth="4" />
          <line x1="60" y1="70" x2="60" y2="45" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
          <line x1="60" y1="70" x2="80" y2="70" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
          <g transform={`translate(60, 120) rotate(${pendulumAngle})`}>
            <line x1="0" y1="0" x2="0" y2="90" stroke="#f59e0b" strokeWidth="5" />
            <circle cx="0" cy="90" r="16" fill="#facc15" stroke="#b45309" strokeWidth="3" />
          </g>
        </svg>
      </div>

      {/* Bingkai Foto Keluarga di Dinding */}
      <div style={{ position: "absolute", top: 540, right: 100, width: 220, height: 180 }}>
        <svg viewBox="0 0 220 180" width="100%" height="100%">
          <rect x="0" y="0" width="220" height="180" rx="12" fill="#fef3c7" stroke="#78350f" strokeWidth="8" />
          <circle cx="70" cy="75" r="24" fill="#0f172a" />
          <circle cx="150" cy="75" r="24" fill="#0f172a" />
          <circle cx="110" cy="110" r="18" fill="#0f172a" />
          <text x="110" y="155" fill="#78350f" fontSize="15" fontWeight="900" textAnchor="middle">
            RUMAH MASA KECIL 🏡
          </text>
        </svg>
      </div>

      {/* Meja Kopi & Cangkir Teh Hangat */}
      <div style={{ position: "absolute", bottom: "24%", left: "55%", width: 280, height: 140 }}>
        <svg viewBox="0 0 280 140" width="100%" height="100%">
          <rect x="20" y="40" width="240" height="30" rx="6" fill="#92400e" stroke="#451a03" strokeWidth="4" />
          <line x1="50" y1="70" x2="40" y2="140" stroke="#78350f" strokeWidth="10" strokeLinecap="round" />
          <line x1="230" y1="70" x2="240" y2="140" stroke="#78350f" strokeWidth="10" strokeLinecap="round" />
          <rect x="120" y="15" width="40" height="26" rx="4" fill="#ffffff" stroke="#78350f" strokeWidth="3" />
          <path d="M 160 20 Q 174 28 160 36" stroke="#78350f" strokeWidth="3" fill="none" />
          <path
            d={`M 135 10 Q 130 ${-10 + Math.sin(frame * 0.2) * 5} 140 -25`}
            stroke="#ffffff"
            strokeWidth="3"
            fill="none"
            opacity="0.8"
          />
        </svg>
      </div>

      {/* Karakter Perantau Berdiri di Dekat Jendela Merenung */}
      <div style={{ position: "absolute", bottom: "27%", left: "18%", zIndex: 15 }}>
        <DedaunCharacter role="perantau" facing="right" scale={1.25} action="idle" hideProps={true} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. SCENE 2: DAPUR SUBUH IBU (IBU MEMASAK LANGSUNG DI DEPAN KOMPOR & WAJAN)
// ============================================================================
const Scene2DapurSubuh: React.FC = () => {
  const frame = useCurrentFrame();

  const steamOffset = (frame * 5) % 110;
  const fireFlicker = (Math.sin(frame * 0.5) + 1) * 3;
  const spatulaAngle = Math.sin(frame * 0.35) * 16;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Dinding Dapur Hangat Penuh Layar */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #fed7aa 0%, #ea580c 55%, #7c2d12 100%)",
        }}
      />

      {/* Jendela Dapur Subuh Menatap Langit Fajar Dingin */}
      <div style={{ position: "absolute", top: 180, left: 70, width: 260, height: 260 }}>
        <svg viewBox="0 0 260 260" width="100%" height="100%">
          <rect x="0" y="0" width="260" height="260" rx="14" fill="#0f172a" stroke="#78350f" strokeWidth="10" />
          {/* Gradien Langit Subuh Biru-Jingga */}
          <rect x="10" y="10" width="240" height="240" rx="8" fill="url(#dawnSky)" />
          <defs>
            <linearGradient id="dawnSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#030712" />
              <stop offset="65%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
          <line x1="130" y1="10" x2="130" y2="250" stroke="#78350f" strokeWidth="6" />
          <line x1="10" y1="130" x2="250" y2="130" stroke="#78350f" strokeWidth="6" />
        </svg>
      </div>

      {/* Jam Dinding Pukul 05:00 Subuh di Tengah Atas */}
      <div style={{ position: "absolute", top: 190, left: 370, width: 140, height: 140 }}>
        <svg viewBox="0 0 140 140" width="100%" height="100%">
          <circle cx="70" cy="70" r="50" fill="#ffffff" stroke="#78350f" strokeWidth="6" />
          <line x1="70" y1="70" x2="70" y2="38" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="70" y1="70" x2="48" y2="88" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
          <text x="70" y="132" fill="#fde047" fontSize="18" fontWeight="900" textAnchor="middle" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.6))">
            05:00 SUBUH
          </text>
        </svg>
      </div>

      {/* Rak Piring & Bumbu Dapur Kayu Memanjang di Kanan Atas */}
      <div style={{ position: "absolute", top: 190, right: 60, width: 460, height: 160 }}>
        <svg viewBox="0 0 460 160" width="100%" height="100%">
          <rect x="0" y="90" width="460" height="18" fill="#78350f" rx="4" />
          <ellipse cx="60" cy="65" rx="30" ry="36" fill="#f8fafc" stroke="#94a3b8" strokeWidth="3" />
          <ellipse cx="85" cy="65" rx="30" ry="36" fill="#f8fafc" stroke="#94a3b8" strokeWidth="3" />
          <ellipse cx="110" cy="65" rx="30" ry="36" fill="#f8fafc" stroke="#94a3b8" strokeWidth="3" />
          <rect x="180" y="30" width="34" height="60" rx="6" fill="#fef08a" stroke="#78350f" strokeWidth="3" />
          <rect x="230" y="15" width="38" height="75" rx="6" fill="#7f1d1d" stroke="#78350f" strokeWidth="3" />
          <rect x="285" y="40" width="42" height="50" rx="6" fill="#ffffff" stroke="#78350f" strokeWidth="3" />
          <rect x="345" y="25" width="40" height="65" rx="8" fill="#86efac" stroke="#78350f" strokeWidth="3" />
        </svg>
      </div>

      {/* Karakter Ibu Berdiri Langsung di Belakang Meja Dapur */}
      <div style={{ position: "absolute", top: 540, left: 190, zIndex: 12 }}>
        <DedaunCharacter role="ibu_warung" facing="right" scale={1.45} action="idle" hideProps={true} />
      </div>

      {/* Meja Dapur Besar & Kompor Memasak (Menutupi Tubuh Bawah Ibu Secara Alami) */}
      <div style={{ position: "absolute", top: 660, left: 0, right: 0, bottom: 0, zIndex: 20 }}>
        <svg viewBox="0 0 1080 860" width="100%" height="100%">
          <defs>
            <linearGradient id="kitchenCounterFull" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="12%" stopColor="#334155" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>

            <linearGradient id="woodCabinetFull" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#78350f" />
              <stop offset="100%" stopColor="#451a03" />
            </linearGradient>

            <linearGradient id="wokBlackFull" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="50%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
          </defs>

          {/* Bagian Atas Meja Dapur (Top Table) */}
          <rect x="0" y="80" width="1080" height="85" fill="url(#kitchenCounterFull)" stroke="#0f172a" strokeWidth="6" />
          <line x1="0" y1="120" x2="1080" y2="120" stroke="#64748b" strokeWidth="3" />

          {/* Lemari Bawah Meja Dapur Kayu Tradisional */}
          <rect x="0" y="165" width="1080" height="520" fill="url(#woodCabinetFull)" stroke="#451a03" strokeWidth="5" />
          {Array.from({ length: 4 }).map((_, i) => (
            <g key={`cab-${i}`} transform={`translate(${40 + i * 255}, 185)`}>
              <rect x="0" y="0" width="240" height="470" rx="8" fill="#92400e" stroke="#451a03" strokeWidth="4" />
              <circle cx="215" cy="235" r="10" fill="#facc15" stroke="#78350f" strokeWidth="3" />
            </g>
          ))}

          {/* Lantai Dapur */}
          <rect x="0" y="685" width="1080" height="175" fill="#451a03" />

          {/* ============================================================== */}
          {/* KOMPOR GAS 2 TUNGKU & WAJAN BESAR DI DEPAN TANGAN IBU          */}
          {/* ============================================================== */}
          <g transform="translate(430, 45)">
            {/* Dudukan Kompor */}
            <rect x="0" y="0" width="580" height="55" rx="10" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />

            {/* Api Biru Tungku Kiri (Di Bawah Wajan) */}
            <ellipse cx="150" cy="-6" rx="75" ry={15 + fireFlicker} fill="#38bdf8" opacity="0.9" />
            <ellipse cx="150" cy="-10" rx="45" ry={8 + fireFlicker} fill="#fef08a" />

            {/* Wajan Besi Cekung Besar */}
            <path d="M 20 -15 Q 150 95 280 -15" fill="url(#wokBlackFull)" stroke="#0f172a" strokeWidth="7" />
            <line x1="0" y1="-18" x2="20" y2="-15" stroke="#78350f" strokeWidth="8" strokeLinecap="round" />
            <line x1="280" y1="-15" x2="300" y2="-18" stroke="#78350f" strokeWidth="8" strokeLinecap="round" />

            {/* Nasi Goreng Kuning Berasap di Wajan */}
            <ellipse cx="150" cy="24" rx="100" ry="28" fill="#facc15" stroke="#b45309" strokeWidth="3" />

            {/* Sutil Kayu Mengaduk Secara Aktif */}
            <g transform={`translate(150, 22) rotate(${spatulaAngle})`}>
              <line x1="0" y1="0" x2="-80" y2="-110" stroke="#92400e" strokeWidth="9" strokeLinecap="round" />
              <polygon points="-14,6 14,6 10,-26 -10,-26" fill="#78350f" />
            </g>

            {/* Uap Panas Mengepul Tebal ke Atas */}
            <g opacity="0.9">
              <path
                d={`M 130 -30 Q 105 ${-90 - steamOffset} 140 ${-160 - steamOffset} Q 175 ${-230 - steamOffset} 135 ${-300 - steamOffset}`}
                stroke="#ffffff"
                strokeWidth="8"
                fill="none"
                strokeDasharray="30 16"
              />
              <path
                d={`M 175 -25 Q 200 ${-80 - steamOffset} 165 ${-150 - steamOffset} Q 135 ${-220 - steamOffset} 175 ${-290 - steamOffset}`}
                stroke="#ffffff"
                strokeWidth="7"
                fill="none"
                strokeDasharray="25 14"
              />
            </g>

            {/* Teks Onomatope Suara Wajan SREKKK */}
            <text x="300" y="-40" fill="#fde047" fontSize="26" fontWeight="900" fontStyle="italic" filter="drop-shadow(0 3px 6px rgba(0,0,0,0.8))">
              SREKKK... SREKKK!
            </text>

            {/* Teko Ceret Air Bersiul di Tungku Kanan */}
            <g transform="translate(450, -35)">
              <path d="M -40 35 L 40 35 L 30 -30 L -30 -30 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="4" />
              <path d="M -30 -30 Q 0 -55 30 -30" stroke="#475569" strokeWidth="6" fill="none" />
              <path d="M 28 -15 L 55 -45" stroke="#475569" strokeWidth="6" />
              <ellipse cx="62" cy="-55" rx="14" ry="7" fill="#ffffff" opacity="0.85" />
            </g>
          </g>

          {/* Talenan & Bumbu Dapur di Sisi Kiri Meja */}
          <g transform="translate(60, 60)">
            <rect x="0" y="0" width="130" height="24" rx="4" fill="#d97706" stroke="#92400e" strokeWidth="3" />
            <ellipse cx="40" cy="8" rx="8" ry="6" fill="#ef4444" />
            <ellipse cx="65" cy="8" rx="7" ry="5" fill="#f43f5e" />
            <ellipse cx="90" cy="8" rx="9" ry="6" fill="#ef4444" />
          </g>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 3. SCENE 3: BAPAK PULANG KERJA NAIK MOTOR BEBEK (FULL STREET & KLAKSON SFX)
// ============================================================================
const Scene3BapakMotor: React.FC = () => {
  const frame = useCurrentFrame();

  // Motor melaju masuk maju dari kanan ke depan pagar rumah di kiri
  const bikeX = interpolate(frame, [0, 80], [1150, 240], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const motorVibe = Math.sin(frame * 0.6) * 3;
  // Roda berputar maju ke arah kiri (counter-clockwise)
  const wheelRotate = -(frame * 14) % 360;

  // Efek klakson berulang ("TIN... TIN!")
  const hornWave = (frame * 4) % 100;
  const showHorn = frame >= 60;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* SFX Klakson Motor Bebek Berbunyi Nyata & Jelas via Remotion Sequence */}
      <Sequence from={60}>
        <Audio src={staticFile("audio/klakson_motor.wav")} volume={2.0} />
      </Sequence>

      {/* Langit Senja Jingga Keemasan Penuh Layar */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #ea580c 0%, #f59e0b 45%, #fed7aa 100%)",
        }}
      />

      {/* Rumah Kampung & Teras Lampu Menyala Hangat di Kiri */}
      <div style={{ position: "absolute", top: 260, left: 0, width: 680, height: 600 }}>
        <svg viewBox="0 0 680 600" width="100%" height="100%">
          {/* Atap Genteng Kampung Terakota */}
          <polygon points="0,220 280,70 560,220" fill="#9a3412" stroke="#7c2d12" strokeWidth="6" />
          <rect x="40" y="220" width="480" height="280" fill="#fef3c7" stroke="#78350f" strokeWidth="6" />

          {/* Lampu Teras Kuning Menyala Terang */}
          <circle cx="280" cy="270" r="30" fill="#fef08a" opacity="0.85" filter="drop-shadow(0 0 25px #facc15)" />
          <polygon points="250,230 310,230 295,210 265,210" fill="#78350f" />

          {/* Pintu Depan Terbuka */}
          <rect x="230" y="320" width="100" height="180" rx="6" fill="#78350f" stroke="#451a03" strokeWidth="4" />
          <rect x="240" y="330" width="80" height="170" fill="#fef08a" opacity="0.8" />

          {/* Tanaman Hijau di Pot Depan Teras */}
          <circle cx="90" cy="480" r="40" fill="#15803d" />
          <circle cx="140" cy="470" r="35" fill="#16a34a" />
          <rect x="70" y="500" width="40" height="40" rx="4" fill="#b45309" />
          <rect x="120" y="495" width="40" height="45" rx="4" fill="#b45309" />
        </svg>
      </div>

      {/* Pagar Kayu Halaman yang Terbuka Lebar Menyambut Kedatangan */}
      <div style={{ position: "absolute", top: 620, left: 40, width: 440, height: 260 }}>
        <svg viewBox="0 0 440 260" width="100%" height="100%">
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`f-${i}`} x1={i * 65 + 20} y1="0" x2={i * 65 + 20} y2="240" stroke="#78350f" strokeWidth="12" strokeLinecap="round" />
          ))}
          <line x1="0" y1="60" x2="420" y2="60" stroke="#451a03" strokeWidth="9" />
          <line x1="0" y1="180" x2="420" y2="180" stroke="#451a03" strokeWidth="9" />
        </svg>
      </div>

      {/* Jalanan Aspal Depan Rumah */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "44%",
          backgroundColor: "#334155",
          borderTop: "10px solid #1e293b",
        }}
      >
        <div style={{ position: "absolute", top: 120, left: 0, right: 0, height: 8, borderTop: "8px dashed #cbd5e1" }} />
      </div>

      {/* ================================================================ */}
      {/* BAPAK MENGENDARAI MOTOR BEBEK MENGHADAP KIRI (MAJU KE RUMAH)    */}
      {/* ================================================================ */}
      <div
        style={{
          position: "absolute",
          bottom: "16%",
          left: bikeX,
          zIndex: 25,
          transform: `translateY(${motorVibe}px) scale(1.4)`,
          transformOrigin: "bottom center",
        }}
      >
        <svg viewBox="0 0 640 480" width="640" height="480">
          <defs>
            <radialGradient id="headlightFullBeamLeft" cx="100%" cy="50%" r="100%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#fef08a" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Roda Depan (Kiri) & Belakang (Kanan) Berputar Maju Counter-Clockwise */}
          <g transform={`translate(210, 360) rotate(${wheelRotate})`}>
            <circle cx="0" cy="0" r="58" fill="#1e293b" stroke="#0f172a" strokeWidth="9" />
            <circle cx="0" cy="0" r="34" fill="#94a3b8" />
            <line x1="-54" y1="0" x2="54" y2="0" stroke="#ffffff" strokeWidth="3" />
            <line x1="0" y1="-54" x2="0" y2="54" stroke="#ffffff" strokeWidth="3" />
          </g>

          <g transform={`translate(530, 360) rotate(${wheelRotate})`}>
            <circle cx="0" cy="0" r="58" fill="#1e293b" stroke="#0f172a" strokeWidth="9" />
            <circle cx="0" cy="0" r="34" fill="#94a3b8" />
            <line x1="-54" y1="0" x2="54" y2="0" stroke="#ffffff" strokeWidth="3" />
            <line x1="0" y1="-54" x2="0" y2="54" stroke="#ffffff" strokeWidth="3" />
          </g>

          {/* Rangka Motor Bebek Merah Klasik (Menghadap Kiri) */}
          <path d="M 530 360 L 440 295 L 340 295 L 260 220 L 210 360 Z" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="7" />
          <rect x="320" y="265" width="140" height="38" rx="8" fill="#0f172a" />

          {/* Knalpot Mengarah ke Belakang (Kanan) dengan Asap Tipis */}
          <line x1="470" y1="365" x2="605" y2="375" stroke="#64748b" strokeWidth="12" strokeLinecap="round" />
          <ellipse cx="625" cy="375" rx="16" ry="8" fill="#cbd5e1" opacity="0.6" />
          <ellipse cx="655" cy="370" rx="20" ry="10" fill="#cbd5e1" opacity="0.4" />

          {/* Stang & Lampu Depan Menghadap ke Depan Kiri Menembus Rumah */}
          <line x1="260" y1="220" x2="240" y2="180" stroke="#475569" strokeWidth="10" />
          <circle cx="200" cy="235" r="22" fill="#fef08a" stroke="#d97706" strokeWidth="4" />
          {/* Sorotan Lampu Depan ke Arah Kiri */}
          <polygon points="185,235 0,190 0,310" fill="url(#headlightFullBeamLeft)" />

          {/* ============================================================== */}
          {/* SOSOK BAPAK DI ATAS JOK MOTOR MENGHADAP KIRI                   */}
          {/* ============================================================== */}
          <g transform="translate(400, 100)">
            {/* Tubuh / Jaket Cokelat Bapak */}
            <rect x="-45" y="70" width="95" height="115" rx="16" fill="#78350f" stroke="#451a03" strokeWidth="4" />
            {/* Lengan Memegang Stang ke Depan Kiri */}
            <line x1="-20" y1="90" x2="-160" y2="115" stroke="#78350f" strokeWidth="18" strokeLinecap="round" />

            {/* Kepala & Helm Bapak Menghadap Kiri */}
            <circle cx="0" cy="22" r="44" fill="#fef08a" stroke="#ca8a04" strokeWidth="6" />
            <rect x="-38" y="22" width="76" height="26" rx="4" fill="#0f172a" />
            <text x="0" y="58" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle">
              BAPAK
            </text>
          </g>

          {/* Kantong Kresek Gorengan Hangat di Stang Depan Kiri */}
          <g transform="translate(265, 235)">
            <path d="M 0 0 C -24 16 -24 58 0 74 C 24 58 24 16 0 0 Z" fill="#ef4444" stroke="#b91c1c" strokeWidth="3" />
            <text x="0" y="46" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle">
              GORENGAN
            </text>
          </g>

          {/* Gelombang Bunyi Klakson "TIN... TIN!" Mengarah ke Kiri */}
          {showHorn && (
            <g transform="translate(190, 195)">
              <circle cx="0" cy="0" r={30 + hornWave * 1.1} fill="none" stroke="#facc15" strokeWidth="5" opacity={Math.max(0, 1 - hornWave / 100)} />
              <circle cx="0" cy="0" r={65 + hornWave * 1.1} fill="none" stroke="#f59e0b" strokeWidth="4" opacity={Math.max(0, 1 - hornWave / 100)} />
              <text x="-35" y="-35" fill="#fde047" fontSize="36" fontWeight="900" fontStyle="italic" textAnchor="end" filter="drop-shadow(0 4px 10px rgba(0,0,0,0.9))">
                TIN... TIN!
              </text>
            </g>
          )}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 4. SCENE 4: MEJA MAKAN KELUARGA (IBU & ANAK SEATED MAKAN & NGOBROL BERSAMA)
// ============================================================================
const Scene4MejaMakan: React.FC = () => {
  const frame = useCurrentFrame();
  const phoneGlow = (Math.sin(frame * 0.15) + 1) * 0.3 + 0.7;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Dinding Ruang Makan Kayu Hangat Penuh Layar */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #451a03 0%, #78350f 50%, #1c0d02 100%)",
        }}
      />

      {/* Tudung Lampu Gantung Kuning Besar di Atas Meja */}
      <div style={{ position: "absolute", top: 160, left: "50%", transform: "translateX(-50%)", width: 560, height: 750 }}>
        <svg viewBox="0 0 560 750" width="100%" height="100%">
          <defs>
            <radialGradient id="diningLightCone" cx="50%" cy="0%" r="100%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
              <stop offset="55%" stopColor="#fef08a" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <line x1="280" y1="0" x2="280" y2="90" stroke="#0f172a" strokeWidth="7" />
          <polygon points="210,150 350,150 310,90 250,90" fill="#f59e0b" stroke="#78350f" strokeWidth="5" />
          <circle cx="280" cy="155" r="16" fill="#fef08a" />
          <polygon points="210,150 350,150 560,750 0,750" fill="url(#diningLightCone)" />
        </svg>
      </div>

      {/* Balon Kata Obrolan Lembut Ibu */}
      <div style={{ position: "absolute", top: 380, left: 140, zIndex: 35 }}>
        <svg viewBox="0 0 420 110" width="420" height="110">
          <rect x="0" y="0" width="420" height="85" rx="20" fill="#fef3c7" stroke="#f59e0b" strokeWidth="4" />
          <path d="M 80 85 L 100 108 L 120 85 Z" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3" />
          <text x="210" y="38" fill="#78350f" fontSize="19" fontWeight="900" textAnchor="middle">
            "Hari ini lancar, le?"
          </text>
          <text x="210" y="66" fill="#92400e" fontSize="15" fontWeight="700" textAnchor="middle">
            Ayo makan selagi masih hangat...
          </text>
        </svg>
      </div>

      {/* ================================================================ */}
      {/* SEATED CHARACTERS: IBU & ANAK DUDUK DI KURSI MAKAN               */}
      {/* ================================================================ */}
      <div style={{ position: "absolute", top: 480, left: 0, right: 0, height: 600, zIndex: 12 }}>
        <svg viewBox="0 0 1080 600" width="100%" height="100%">
          {/* 1. KURSI & SOSOK IBU DUDUK DI SISI KIRI */}
          <g transform="translate(220, 40)">
            {/* Sandaran Kursi Kayu Jati */}
            <rect x="-90" y="0" width="22" height="340" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="4" />
            <line x1="-90" y1="80" x2="-20" y2="80" stroke="#78350f" strokeWidth="8" />
            <line x1="-90" y1="180" x2="-20" y2="180" stroke="#78350f" strokeWidth="8" />

            {/* Sanggul & Kepala Ibu */}
            <circle cx="-50" cy="80" r="30" fill="#475569" />
            <circle cx="0" cy="70" r="65" fill="#475569" />
            <circle cx="10" cy="80" r="58" fill="#f5d0b5" />
            {/* Mata Tersenyum Lembut */}
            <path d="M 20 70 Q 30 60 40 70" stroke="#3d3534" strokeWidth="4" fill="none" />
            <path d="M 50 70 Q 60 60 70 70" stroke="#3d3534" strokeWidth="4" fill="none" />
            <ellipse cx="28" cy="90" rx="10" ry="7" fill="rgba(239, 68, 68, 0.4)" />
            <ellipse cx="60" cy="90" rx="10" ry="7" fill="rgba(239, 68, 68, 0.4)" />
            <path d="M 35 105 Q 45 120 55 105" fill="#b91c1c" stroke="#3d3534" strokeWidth="3" />

            {/* Badan Seated: Baju Pink & Celemek Hijau */}
            <rect x="-40" y="145" width="110" height="150" rx="16" fill="#fca5a5" />
            <rect x="-20" y="160" width="80" height="130" rx="8" fill="#84cc16" stroke="#65a30d" strokeWidth="3" />

            {/* Lengan Ibu Menyodorkan Makanan ke Meja */}
            <path d="M 50 170 Q 90 200 130 220" stroke="#fca5a5" strokeWidth="26" strokeLinecap="round" fill="none" />
            <circle cx="135" cy="225" r="14" fill="#f5d0b5" />
          </g>

          {/* 2. KURSI & SOSOK ANAK DUDUK DI SISI KANAN MENATAP IBU */}
          <g transform="translate(860, 40)">
            {/* Sandaran Kursi Kayu Jati */}
            <rect x="70" y="0" width="22" height="340" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="4" />
            <line x1="0" y1="80" x2="70" y2="80" stroke="#78350f" strokeWidth="8" />
            <line x1="0" y1="180" x2="70" y2="180" stroke="#78350f" strokeWidth="8" />

            {/* Rambut Pemuda & Kepala Anak */}
            <circle cx="0" cy="65" r="66" fill="#1e293b" />
            <circle cx="-10" cy="78" r="58" fill="#f5d0b5" />
            {/* Mata Anak Terharu / Mendengarkan Ibu */}
            <path d="M -40 70 Q -30 62 -20 70" stroke="#334155" strokeWidth="4" fill="none" />
            <path d="M -10 70 Q 0 62 10 70" stroke="#334155" strokeWidth="4" fill="none" />
            <ellipse cx="-30" cy="88" rx="8" ry="5" fill="rgba(244, 114, 182, 0.35)" />
            <ellipse cx="0" cy="88" rx="8" ry="5" fill="rgba(244, 114, 182, 0.35)" />
            <path d="M -25 105 Q -15 112 -5 105" stroke="#881337" strokeWidth="3" fill="none" />

            {/* Badan Seated: Jaket Abu-Abu Kemeja Perantau */}
            <rect x="-65" y="145" width="115" height="150" rx="16" fill="#475569" />
            <polygon points="-15,145 5,145 -5,175" fill="#cbd5e1" />

            {/* Lengan Anak Bertumpu di Atas Meja */}
            <path d="M -50 170 Q -90 200 -125 220" stroke="#475569" strokeWidth="26" strokeLinecap="round" fill="none" />
            <circle cx="-130" cy="225" r="14" fill="#f5d0b5" />
          </g>
        </svg>
      </div>

      {/* ================================================================ */}
      {/* MEJA MAKAN BESAR SOLID DENGAN HIDANGAN HANGAT LENGKAP            */}
      {/* ================================================================ */}
      <div style={{ position: "absolute", top: 720, left: 0, right: 0, bottom: 0, zIndex: 20 }}>
        <svg viewBox="0 0 1080 780" width="100%" height="100%">
          <defs>
            <linearGradient id="diningTableWood" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#92400e" />
              <stop offset="35%" stopColor="#78350f" />
              <stop offset="100%" stopColor="#451a03" />
            </linearGradient>
          </defs>

          {/* Daun Meja Makan Kayu Tebal Melintang Penuh */}
          <rect x="40" y="50" width="1000" height="90" rx="18" fill="url(#diningTableWood)" stroke="#451a03" strokeWidth="6" />
          <line x1="40" y1="90" x2="1040" y2="90" stroke="#b45309" strokeWidth="3" />

          {/* Kaki Meja Makan Kayu Masif */}
          <rect x="120" y="140" width="70" height="540" fill="#78350f" stroke="#451a03" strokeWidth="5" />
          <rect x="890" y="140" width="70" height="540" fill="#78350f" stroke="#451a03" strokeWidth="5" />

          {/* ============================================================== */}
          {/* HIDANGAN MAKAN MALAM KELUARGA DI ATAS MEJA                     */}
          {/* ============================================================== */}
          {/* 1. Mangkuk Nasi Hangat Putih Besar di Tengah */}
          <g transform="translate(540, 25)">
            <path d="M -75 0 C -75 60 75 60 75 0 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="5" />
            <ellipse cx="0" cy="0" rx="72" ry="24" fill="#f8fafc" />
            {/* Uap Nasi Panas Mengepul */}
            <path d="M -20 -15 Q -35 -45 -15 -75 Q 5 -105 -10 -135" stroke="#ffffff" strokeWidth="4" fill="none" opacity="0.85" />
            <path d="M 20 -10 Q 5 -40 25 -70 Q 45 -100 20 -130" stroke="#ffffff" strokeWidth="4" fill="none" opacity="0.8" />
          </g>

          {/* 2. Piring Lauk Tempe Tahu Goreng di Sisi Kiri */}
          <g transform="translate(360, 40)">
            <ellipse cx="0" cy="0" rx="65" ry="22" fill="#ffffff" stroke="#cbd5e1" strokeWidth="4" />
            <rect x="-35" y="-12" width="34" height="18" rx="4" fill="#d97706" stroke="#b45309" strokeWidth="2" />
            <rect x="8" y="-12" width="34" height="18" rx="4" fill="#b45309" stroke="#78350f" strokeWidth="2" />
          </g>

          {/* 3. Mangkuk Sup Sayur Asem Hangat */}
          <g transform="translate(710, 38)">
            <ellipse cx="0" cy="0" rx="60" ry="22" fill="#ffffff" stroke="#cbd5e1" strokeWidth="4" />
            <ellipse cx="0" cy="2" rx="48" ry="14" fill="#ea580c" opacity="0.8" />
            <circle cx="-15" cy="2" r="6" fill="#84cc16" />
            <circle cx="15" cy="2" r="5" fill="#facc15" />
          </g>

          {/* 4. Gelas Teh Manis Hangat Ibu */}
          <g transform="translate(240, 20)">
            <rect x="0" y="0" width="38" height="42" rx="6" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
            <rect x="4" y="8" width="30" height="30" rx="3" fill="#d97706" opacity="0.85" />
          </g>

          {/* 5. Ponsel Anak di Sisi Kanan Tergeletak di Meja */}
          <g transform="translate(860, 32)">
            <rect x="0" y="0" width="45" height="75" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
            <rect x="5" y="6" width="35" height="63" rx="4" fill="#0284c7" opacity={phoneGlow} />
          </g>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 5. SCENE 5: KAMAR KOS PERANTAUAN HENING (FULL APARTMENT NIGHT)
// ============================================================================
const Scene5KamarKos: React.FC = () => {
  const frame = useCurrentFrame();
  const moonGlow = (Math.sin(frame * 0.08) + 1) * 0.2 + 0.8;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Dinding Kamar Kos Malam Hari Kelam Penuh Layar */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #090d16 0%, #1e293b 55%, #020617 100%)",
        }}
      />

      {/* Jendela Kamar Kos Memperlihatkan Gedung-Gedung Metropolis Dingin */}
      <div style={{ position: "absolute", top: 200, right: 80, width: 440, height: 560 }}>
        <svg viewBox="0 0 440 560" width="100%" height="100%">
          <rect x="0" y="0" width="440" height="560" rx="16" fill="#020617" stroke="#475569" strokeWidth="8" />

          {/* Siluet Gedung Pencakar Langit Asing */}
          <rect x="40" y="240" width="90" height="320" fill="#090d16" />
          <rect x="150" y="140" width="120" height="420" fill="#0f172a" />
          <rect x="290" y="200" width="110" height="360" fill="#090d16" />

          {/* Lampu Jendela Gedung Kecil Berkelip */}
          {Array.from({ length: 24 }).map((_, i) => (
            <rect
              key={`city-win-${i}`}
              x={165 + (i % 4) * 26}
              y={170 + Math.floor(i / 4) * 45}
              width="12"
              height="16"
              fill="#fef08a"
              opacity="0.7"
            />
          ))}

          {/* Bulan Sabit Dingin di Langit Kota */}
          <path d="M 360 80 A 30 30 0 0 0 340 110 A 26 26 0 1 1 360 80 Z" fill="#e2e8f0" opacity={moonGlow} />

          {/* Bingkai Jendela Salib */}
          <line x1="220" y1="0" x2="220" y2="560" stroke="#334155" strokeWidth="6" />
          <line x1="0" y1="280" x2="440" y2="280" stroke="#334155" strokeWidth="6" />
        </svg>
      </div>

      {/* Jam Digital Merah 01:15 AM (Hening Tanpa Suara) */}
      <div style={{ position: "absolute", top: 240, left: 80, width: 280, height: 110 }}>
        <svg viewBox="0 0 280 110" width="100%" height="100%">
          <rect x="0" y="0" width="280" height="75" rx="14" fill="#090d16" stroke="#ef4444" strokeWidth="3.5" />
          <text x="140" y="50" fill="#ef4444" fontSize="34" fontWeight="900" textAnchor="middle" letterSpacing="4">
            01:15 AM
          </text>
          <text x="140" y="100" fill="#94a3b8" fontSize="16" fontWeight="800" textAnchor="middle">
            (Hening Tanpa Suara)
          </text>
        </svg>
      </div>

      {/* Kasur Kos Sendirian di Bawah Jendela */}
      <div style={{ position: "absolute", bottom: "24%", left: "50%", transform: "translateX(-50%)", width: 700, height: 260 }}>
        <svg viewBox="0 0 700 260" width="100%" height="100%">
          <rect x="0" y="100" width="700" height="140" rx="12" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
          <rect x="15" y="60" width="670" height="60" rx="8" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="3" />
          <rect x="40" y="35" width="120" height="40" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
          <rect x="220" y="50" width="450" height="68" rx="8" fill="#3b82f6" opacity="0.8" />
        </svg>
      </div>

      {/* Karakter Perantau Duduk di Ranjang Kos Merenung Sendirian */}
      <div style={{ position: "absolute", bottom: "28%", left: "22%", zIndex: 15 }}>
        <DedaunCharacter role="perantau" facing="right" scale={1.3} action="idle" hideProps={true} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 6. SCENE 6: GEMA KENANGAN YANG DIRINDUKAN (MEMORIES ECHO)
// ============================================================================
const Scene6GemaKenangan: React.FC = () => {
  const frame = useCurrentFrame();

  const echoPulse1 = (Math.sin(frame * 0.1) + 1) * 0.25 + 0.65;
  const echoPulse2 = (Math.sin(frame * 0.1 + 2) + 1) * 0.25 + 0.65;
  const echoPulse3 = (Math.sin(frame * 0.1 + 4) + 1) * 0.25 + 0.65;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Latar Belakang Gelap Kontemplatif Penuh Layar */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #0c0702 0%, #291202 55%, #0f172a 100%)",
        }}
      />

      {/* Tiga Gelembung Memori Keemasan Besar Berputar di Udara */}
      <div style={{ position: "absolute", inset: 0 }}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <defs>
            <radialGradient id="goldBubble" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fde047" stopOpacity="0.5" />
              <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* 1. Memori Riuh Dapur Ibu */}
          <g transform="translate(320, 500)" opacity={echoPulse1}>
            <circle cx="0" cy="0" r="150" fill="url(#goldBubble)" stroke="#facc15" strokeWidth="3" strokeDasharray="8 6" />
            <path d="M -50 0 Q 0 50 50 0" fill="none" stroke="#fde047" strokeWidth="6" />
            <line x1="-60" y1="-5" x2="-50" y2="0" stroke="#fde047" strokeWidth="6" />
            <line x1="50" y1="0" x2="60" y2="-5" stroke="#fde047" strokeWidth="6" />
            <path d="M 0 -15 Q -12 -35 0 -60" stroke="#fef08a" strokeWidth="5" fill="none" />
            <text x="0" y="80" fill="#fde047" fontSize="20" fontWeight="900" textAnchor="middle">
              🍳 RIUH DAPUR SUBUH
            </text>
          </g>

          {/* 2. Memori Klakson Motor Bapak */}
          <g transform="translate(800, 620)" opacity={echoPulse2}>
            <circle cx="0" cy="0" r="150" fill="url(#goldBubble)" stroke="#facc15" strokeWidth="3" strokeDasharray="8 6" />
            <circle cx="-35" cy="20" r="24" fill="none" stroke="#fde047" strokeWidth="5" />
            <circle cx="35" cy="20" r="24" fill="none" stroke="#fde047" strokeWidth="5" />
            <path d="M -35 20 L 0 -10 L 35 20" stroke="#fde047" strokeWidth="5" fill="none" />
            <text x="0" y="-30" fill="#fef08a" fontSize="22" fontWeight="900" textAnchor="middle">
              "TIN... TIN!"
            </text>
            <text x="0" y="80" fill="#fde047" fontSize="20" fontWeight="900" textAnchor="middle">
              🛵 KLAKSON BAPAK
            </text>
          </g>

          {/* 3. Memori Obrolan Meja Makan */}
          <g transform="translate(540, 920)" opacity={echoPulse3}>
            <circle cx="0" cy="0" r="160" fill="url(#goldBubble)" stroke="#facc15" strokeWidth="3" strokeDasharray="8 6" />
            <path d="M -45 -10 C -45 30 45 30 45 -10 Z" fill="none" stroke="#fde047" strokeWidth="5" />
            <text x="0" y="-25" fill="#fef08a" fontSize="18" fontWeight="800" textAnchor="middle">
              "Sudah makan belum?"
            </text>
            <text x="0" y="80" fill="#fde047" fontSize="20" fontWeight="900" textAnchor="middle">
              🍲 MAKAN MALAM KELUARGA
            </text>
          </g>
        </svg>
      </div>

      {/* Karakter Perantau Menatap Kenangan yang Mengelilinginya */}
      <div style={{ position: "absolute", bottom: "24%", left: "50%", transform: "translateX(-50%)", zIndex: 15 }}>
        <DedaunCharacter role="perantau" facing="right" scale={1.3} action="idle" hideProps={true} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 7. SCENE 7: PANGGILAN RUMAH (PHONE CALL SCREEN)
// ============================================================================
const Scene7PanggilanRumah: React.FC = () => {
  const frame = useCurrentFrame();
  const callRingPulse = (Math.sin(frame * 0.3) + 1) * 12 + 50;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Latar Belakang Kamar Malam Penuh Layar */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #1e1b4b 0%, #312e81 55%, #090d16 100%)",
        }}
      />

      {/* Bingkai Foto Masa Kecil di Kiri */}
      <div style={{ position: "absolute", top: 380, left: 90, width: 340, height: 460 }}>
        <svg viewBox="0 0 340 460" width="100%" height="100%">
          <rect x="0" y="0" width="340" height="460" rx="20" fill="#78350f" stroke="#f59e0b" strokeWidth="8" />
          <rect x="25" y="25" width="290" height="360" rx="10" fill="#fef3c7" />
          <circle cx="90" cy="180" r="30" fill="#0f172a" />
          <circle cx="210" cy="180" r="28" fill="#0f172a" />
          <circle cx="150" cy="240" r="20" fill="#0f172a" />
          <text x="150" y="425" fill="#fde047" fontSize="18" fontWeight="900" textAnchor="middle">
            RUMAH MASA KECIL 🏡
          </text>
        </svg>
      </div>

      {/* Smartphone Berdering Menampilkan Panggilan Masuk di Kanan */}
      <div style={{ position: "absolute", top: 320, right: 90, width: 440, height: 680 }}>
        <svg viewBox="0 0 440 680" width="100%" height="100%">
          <rect x="0" y="0" width="440" height="680" rx="36" fill="#020617" stroke="#475569" strokeWidth="8" />
          <rect x="15" y="15" width="410" height="650" rx="26" fill="#0f172a" />

          {/* Notch Speaker */}
          <rect x="170" y="25" width="100" height="8" rx="4" fill="#334155" />

          {/* Avatar Ibu & Bapak */}
          <g transform="translate(220, 200)">
            <circle cx="0" cy="0" r="65" fill="#f59e0b" stroke="#fde047" strokeWidth="4" />
            <text x="0" y="20" fill="#090d16" fontSize="56" fontWeight="900" textAnchor="middle">
              🏡
            </text>
          </g>

          <text x="220" y="320" fill="#ffffff" fontSize="30" fontWeight="900" textAnchor="middle">
            IBU & BAPAK
          </text>
          <text x="220" y="360" fill="#94a3b8" fontSize="18" fontWeight="700" textAnchor="middle">
            Panggilan Suara Masuk...
          </text>

          {/* Tombol Terima Panggilan (Hijau Bergetar) */}
          <g transform="translate(220, 520)">
            <circle cx="0" cy="0" r={callRingPulse} fill="#22c55e" opacity="0.3" />
            <circle cx="0" cy="0" r="48" fill="#22c55e" stroke="#ffffff" strokeWidth="4" />
            <path
              d="M -16 -10 C -18 -5 -18 5 -8 15 C 2 25 12 25 18 22 L 12 12 L 5 15 C 0 10 -5 5 -2 0 L 0 -8 Z"
              fill="#ffffff"
            />
          </g>
        </svg>
      </div>

      {/* Karakter Perantau Berdiri di Bawah Menatap Telepon */}
      <div style={{ position: "absolute", bottom: "24%", left: "14%", zIndex: 15 }}>
        <DedaunCharacter role="perantau" facing="right" scale={1.25} action="idle" hideProps={true} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 8. SCENE 8: PELUKAN KEPULANGAN DI AMBANG PINTU RUMAH (ENDING IMMERSIVE)
// ============================================================================
const Scene8PelukanKepulangan: React.FC = () => {
  const frame = useCurrentFrame();
  const heartFloat = (frame * 1.5) % 90;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Latar Belakang Teras Rumah Senja Penuh Layar */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #78350f 0%, #9a3412 55%, #451a03 100%)",
        }}
      />

      {/* Pintu Rumah Kayu Besar Terbuka Lebar Menyambut */}
      <div style={{ position: "absolute", top: 220, left: "50%", transform: "translateX(-50%)", width: 720, height: 760 }}>
        <svg viewBox="0 0 720 760" width="100%" height="100%">
          {/* Kusen Pintu Jati */}
          <rect x="0" y="0" width="720" height="760" rx="16" fill="#451a03" stroke="#78350f" strokeWidth="12" />
          {/* Cahaya Emas Menyala dari Dalam Rumah */}
          <rect x="35" y="35" width="650" height="725" fill="#fef08a" opacity="0.9" />

          {/* Daun Pintu Kayu Terbuka ke Kanan dan Kiri */}
          <polygon points="35,35 150,90 150,760 35,760" fill="#78350f" stroke="#451a03" strokeWidth="5" />
          <polygon points="685,35 570,90 570,760 685,760" fill="#78350f" stroke="#451a03" strokeWidth="5" />

          {/* Lentera Minyak Tergantung di Atas Kusen */}
          <g transform="translate(360, 60)">
            <line x1="0" y1="0" x2="0" y2="50" stroke="#0f172a" strokeWidth="5" />
            <circle cx="0" cy="70" r="24" fill="#f59e0b" stroke="#78350f" strokeWidth="3" />
            <circle cx="0" cy="70" r="14" fill="#fef08a" />
          </g>

          {/* Siluet Pelukan Hangat Keluarga di Ambang Pintu (Besar & Penuh Kasih) */}
          <g transform="translate(360, 500) scale(1.35)">
            {/* Hati Emas Melayang Penuh Kehangatan */}
            <path
              d="M 0 -14 C -10 -28 -28 -24 -28 -10 C -28 8 0 24 0 24 C 0 24 28 8 28 -10 C 28 -24 10 -28 0 -14 Z"
              fill="#ef4444"
              transform={`translate(0, ${-70 - heartFloat}) scale(1.5)`}
              opacity={Math.max(0, 1 - heartFloat / 90)}
              filter="drop-shadow(0 3px 10px rgba(239,68,68,0.8))"
            />

            {/* Ibu (Kiri) Merengkuh */}
            <circle cx="-50" cy="-30" r="28" fill="#451a03" />
            <path d="M -80 70 C -80 -10 -20 -10 -20 70 Z" fill="#451a03" />

            {/* Anak (Tengah) Menunduk Memeluk Erat */}
            <circle cx="0" cy="-40" r="26" fill="#1e1b4b" />
            <path d="M -30 70 C -30 -15 30 -15 30 70 Z" fill="#1e1b4b" />
            <path d="M -25 15 Q -55 5 -55 30 Q -55 50 -20 40" stroke="#1e1b4b" strokeWidth="16" strokeLinecap="round" fill="none" />

            {/* Bapak (Kanan) Merangkul Hangat */}
            <circle cx="50" cy="-48" r="30" fill="#451a03" />
            <path d="M 20 70 C 20 -20 85 -20 85 70 Z" fill="#451a03" />
            <path d="M 45 10 Q 0 -15 -35 10" stroke="#451a03" strokeWidth="16" strokeLinecap="round" fill="none" />
          </g>
        </svg>
      </div>

      {/* Banner Pesan Hangat Penutup */}
      <div style={{ position: "absolute", bottom: "24%", left: "50%", transform: "translateX(-50%)", width: 880, zIndex: 30 }}>
        <div
          style={{
            backgroundColor: "#090d16",
            border: "3px solid #f59e0b",
            borderRadius: "22px",
            padding: "22px 28px",
            textAlign: "center",
            boxShadow: "0 8px 26px rgba(0,0,0,0.75)",
          }}
        >
          <div style={{ fontSize: "26px", fontWeight: 900, color: "#fde047", fontFamily: "Poppins, sans-serif" }}>
            PELUK & DENGARKANLAH MEREKA HARI INI
          </div>
          <div style={{ fontSize: "17px", color: "#fef3c7", fontWeight: 700, marginTop: "8px" }}>
            Sebelum Suara-Suara Hangat Itu Kelak Hanya Menjadi Kenangan di Masa Tua
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// KOMPOSISI UTAMA GAYA DEDAUN: HAL-HAL BIASA (1980 FRAMES / 66.0 DETIK)
// ============================================================================
export const HalBiasaExplainer: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0d1117",
        fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      }}
    >
      {/* 1. Audio Narasi Puitis Voiceover ArdiNeural (65.47 detik) */}
      <Audio src={staticFile("audio/hal_biasa_narasi.mp3")} volume={1.0} />

      {/* 2. Urutan 8 Adegan Reflektif Menghanyutkan (Full-Canvas Immersive) */}
      <Series>
        {/* ================================================================== */}
        {/* SCENE 1: REFLEKSI AWAL (0 - 210 frames / 7.0s)                      */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={210}>
          <AbsoluteFill>
            <DedaunAtmosphere mood="warm_home" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 26px",
                backgroundColor: "#78350f",
                border: "2px solid #f59e0b",
                borderRadius: "9999px",
                color: "#fef3c7",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(245,158,11,0.4)",
                zIndex: 40,
              }}
            >
              🍂 REFLEKSI KEHIDUPAN
            </div>

            <Scene1RefleksiAwal />
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 2: DAPUR SUBUH IBU (210 - 420 frames / 7.0s)                  */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={210}>
          <AbsoluteFill>
            <DedaunAtmosphere mood="warm_home" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 26px",
                backgroundColor: "#9a3412",
                border: "2px solid #fdba74",
                borderRadius: "9999px",
                color: "#ffedd5",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(234,88,12,0.4)",
                zIndex: 40,
              }}
            >
              🍳 RIUHNYA PAGI HARI
            </div>

            <Scene2DapurSubuh />
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 3: KLAKSON MOTOR BAPAK SORE HARI (420 - 670 frames / 8.3s)   */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={250}>
          <AbsoluteFill>
            <DedaunAtmosphere mood="sunset" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 26px",
                backgroundColor: "#7c2d12",
                border: "2px solid #f59e0b",
                borderRadius: "9999px",
                color: "#fef3c7",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(245,158,11,0.4)",
                zIndex: 40,
              }}
            >
              🛵 PULANG KERJA SORE
            </div>

            <Scene3BapakMotor />
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 4: MEJA MAKAN & OBROLAN RINGAN (670 - 955 frames / 9.5s)     */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={285}>
          <AbsoluteFill>
            <DedaunAtmosphere mood="warm_home" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 26px",
                backgroundColor: "#78350f",
                border: "2px solid #f59e0b",
                borderRadius: "9999px",
                color: "#fef3c7",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(245,158,11,0.4)",
                zIndex: 40,
              }}
            >
              🍲 MEJA MAKAN KELUARGA
            </div>

            <Scene4MejaMakan />
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 5: KAMAR KOS PERANTAUAN HENING (955 - 1220 frames / 8.8s)    */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={265}>
          <AbsoluteFill>
            <DedaunAtmosphere mood="night_cold" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 26px",
                backgroundColor: "#0f172a",
                border: "2px solid #38bdf8",
                borderRadius: "9999px",
                color: "#7dd3fc",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(56,189,248,0.4)",
                zIndex: 40,
              }}
            >
              🏢 KOTA PERANTAUAN
            </div>

            <Scene5KamarKos />
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 6: GEMA KENANGAN YANG DIRINDUKAN (1220 - 1490 frames / 9.0s) */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={270}>
          <AbsoluteFill>
            <DedaunAtmosphere mood="nostalgia" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 26px",
                backgroundColor: "#78350f",
                border: "2px solid #f59e0b",
                borderRadius: "9999px",
                color: "#fef3c7",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(245,158,11,0.4)",
                zIndex: 40,
              }}
            >
              💭 RINDU YANG MENDALAM
            </div>

            <Scene6GemaKenangan />
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 7: PANGGILAN RUMAH & MAKNA SEJATI (1490 - 1760 frames / 9.0s)*/}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={270}>
          <AbsoluteFill>
            <DedaunAtmosphere mood="nostalgia" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 26px",
                backgroundColor: "#1e1b4b",
                border: "2px solid #22c55e",
                borderRadius: "9999px",
                color: "#86efac",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(34,197,94,0.4)",
                zIndex: 40,
              }}
            >
              📞 KEMEWAHAN SEJATI
            </div>

            <Scene7PanggilanRumah />
          </AbsoluteFill>
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 8: PELUKAN SELAGI SEMPAT (1760 - 1980 frames / 7.3s)          */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={220}>
          <AbsoluteFill>
            <DedaunAtmosphere mood="warm_home" />

            {/* Pill Kategori */}
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "8px 26px",
                backgroundColor: "#78350f",
                border: "2px solid #f59e0b",
                borderRadius: "9999px",
                color: "#fef3c7",
                fontWeight: 900,
                fontSize: "17px",
                boxShadow: "0 4px 15px rgba(245,158,11,0.4)",
                zIndex: 40,
              }}
            >
              🏡 PELUKLAH MEREKA HARI INI
            </div>

            <Scene8PelukanKepulangan />
          </AbsoluteFill>
        </Series.Sequence>
      </Series>

      {/* 3. Subtitle Kinetic Dedaun Berjalan Dinamis di Atas Area Bawah */}
      <DedaunSubtitle words={SUBTITLE_WORDS} top="88%" fontSize={46} />

      {/* 4. Watermark Preset Negeri Dongeng (Dedaun) Pojok Kanan Atas */}
      <Watermark preset="negeri_dongeng" />

      {/* 5. CoverBadge Pembuka Video Dedaun Detik 0 (IG Safe Zone Thumbnail) */}
      <CoverBadge
        label="REFLEKSI KEHIDUPAN 🍂"
        title="HAL BIASA YANG BARU BERHARGA SETELAH HILANG"
        accentColor="#f59e0b"
        panelColor="#090d16"
        hideAt={65}
      />
    </AbsoluteFill>
  );
};
