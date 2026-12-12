import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  DedaunCharacter,
  DedaunForegroundDesk,
  DedaunForwardBus,
  DedaunSceneShell,
  DedaunTopInfoCard,
  SceneSfxCue,
  VehicleSfxCue,
} from "./components/dedaun";
import type { WordCue } from "./components/dedaun/DedaunSubtitle";
import subtitleData from "../content/kursi-tunggu-puskesmas/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries locked directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 365; // 0..365
const SCENE_2_START = 365;
const SCENE_2_DUR = 339; // 365..704
const SCENE_3_START = 704;
const SCENE_3_DUR = 344; // 704..1048
const SCENE_4_START = 1048;
const SCENE_4_DUR = 324; // 1048..1372
const SCENE_5_START = 1372;
const SCENE_5_DUR = 350; // 1372..1722
const SCENE_6_START = 1722;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1722..2063

// ----------------------------------------------------------------------------
// SHARED PUSKESMAS WAITING ROOM INTERIOR BACKDROP + ROW OF BLUE CLINIC CHAIRS
// ----------------------------------------------------------------------------
const WaitingRoomInteriorBackdrop: React.FC<{
  queueNumber: string;
  queueColor?: string;
  showRowChairs?: boolean;
}> = ({ queueNumber, queueColor = "#facc15", showRowChairs = true }) => (
  <g>
    {/* Bright Mint-Cream Clinic Wall & Tiled Ceramic Floor (Y = 1480..1920) */}
    <rect x="0" y="0" width="1080" height="1480" fill="#ecfdf5" />
    <rect x="0" y="1385" width="1080" height="95" fill="#d1fae5" stroke="#059669" strokeWidth="3" />
    <rect x="0" y="1480" width="1080" height="440" fill="#cbd5e1" />
    {Array.from({ length: 10 }).map((_, idx) => (
      <line key={`tf-${idx}`} x1={idx * 120} y1="1480" x2={idx * 120} y2="1920" stroke="#94a3b8" strokeWidth="2.5" />
    ))}

    {/* Clinic Examination Door (Poli Umum) & Digital Queue LED Screen */}
    <rect x="815" y="965" width="195" height="515" fill="#92400e" stroke="#451a03" strokeWidth="5" />
    <rect x="850" y="1005" width="125" height="52" rx="6" fill="#0f172a" stroke="#10b981" strokeWidth="3" />
    <text x="912" y="1038" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#6ee7b7">
      POLI UMUM
    </text>

    {/* Wall Digital Queue Display Box (compact <= 340px wide) */}
    <rect x="365" y="615" width="350" height="135" rx="14" fill="#0f172a" stroke="#10b981" strokeWidth="4" />
    <text x="540" y="662" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#94a3b8">
      NOMOR ANTREAN DIPANGGIL
    </text>
    <text x="540" y="718" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="34" fontWeight="900" fill={queueColor}>
      {queueNumber}
    </text>

    {/* Clinic Health Poster on Left Wall */}
    <rect x="75" y="615" width="235" height="175" rx="10" fill="#ffffff" stroke="#059669" strokeWidth="3.5" />
    <rect x="172" y="645" width="40" height="14" rx="3" fill="#ef4444" />
    <rect x="185" y="632" width="14" height="40" rx="3" fill="#ef4444" />
    <text x="192" y="715" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#065f46">
      PUSKESMAS RAMAH LANSIA
    </text>
    <text x="192" y="748" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#475569">
      Budayakan Antre &amp; Sapa
    </text>

    {/* Connected Row of Royal-Blue Steel Puskesmas Waiting Chairs */}
    {showRowChairs && (
      <g transform="translate(85, 1215)">
        {/* Horizontal Steel Beam & Chrome Legs */}
        <rect x="0" y="210" width="760" height="16" rx="4" fill="#475569" />
        {[40, 380, 720].map((lx, idx) => (
          <rect key={idx} x={lx} y="226" width="18" height="48" fill="#64748b" />
        ))}
        {/* 3 Connected Blue Ergonomic Waiting Seats */}
        {[35, 315, 595].map((cx, idx) => (
          <g key={`ch-${idx}`} transform={`translate(${cx}, 0)`}>
            <rect x="0" y="0" width="150" height="150" rx="18" fill="#0284c7" stroke="#0c4a6e" strokeWidth="4" />
            <rect x="-8" y="155" width="166" height="48" rx="10" fill="#0369a1" stroke="#0c4a6e" strokeWidth="4" />
          </g>
        ))}
      </g>
    )}
  </g>
);

// ----------------------------------------------------------------------------
// EXTERIOR PUSKESMAS KELURAHAN BACKDROP (SCENE 1 & SCENE 6)
// ----------------------------------------------------------------------------
const PuskesmasExteriorBackdrop: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="pkSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#bae6fd" />
        <stop offset="60%" stopColor="#fef9c3" />
        <stop offset="100%" stopColor="#fde68a" />
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="1080" height="1420" fill="url(#pkSky)" />
    <circle cx="885" cy="520" r="82" fill="rgba(254, 240, 138, 0.42)" />
    <circle cx="885" cy="520" r="48" fill="#fef08a" />

    {/* Shady Mango Tree Beside Clinic */}
    <rect x="115" y="1115" width="34" height="275" fill="#78350f" stroke="#451a03" strokeWidth="3.5" />
    <circle cx="132" cy="1045" r="88" fill="#15803d" stroke="#14532d" strokeWidth="4" />
    <circle cx="80" cy="1075" r="62" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
    <circle cx="188" cy="1075" r="62" fill="#22c55e" stroke="#14532d" strokeWidth="3" />

    {/* Main Puskesmas Kelurahan Building */}
    <rect x="225" y="1025" width="690" height="365" fill="#f8fafc" stroke="#059669" strokeWidth="4.5" />
    <polygon points="195,1025 570,895 945,1025" fill="#059669" stroke="#065f46" strokeWidth="4.5" />
    {/* Health Emblem Cross on Gable */}
    <circle cx="570" cy="968" r="32" fill="#ffffff" stroke="#065f46" strokeWidth="3" />
    <rect x="554" y="962" width="32" height="12" rx="2" fill="#ef4444" />
    <rect x="564" y="952" width="12" height="32" rx="2" fill="#ef4444" />

    <rect x="335" y="1045" width="470" height="52" rx="8" fill="#065f46" stroke="#a7f3d0" strokeWidth="2.5" />
    <text x="570" y="1078" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#ffffff">
      PUSKESMAS KELURAHAN MELATI
    </text>

    {/* Glass Clinic Doors & Accessible Veranda */}
    <rect x="495" y="1145" width="150" height="245" fill="#bae6fd" stroke="#059669" strokeWidth="4" />
    <line x1="570" y1="1145" x2="570" y2="1390" stroke="#059669" strokeWidth="4" />

    {/* Paved Clinic Sidewalk & Morning Street */}
    <rect x="0" y="1385" width="1080" height="65" fill="#e2e8f0" stroke="#64748b" strokeWidth="3" />
    <rect x="0" y="1445" width="1080" height="24" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
    {Array.from({ length: 9 }).map((_, idx) => (
      <rect key={idx} x={idx * 120} y="1445" width="60" height="24" fill="#0f172a" />
    ))}
    <rect x="0" y="1469" width="1080" height="451" fill="#334155" />
    <line x1="0" y1="1595" x2="1080" y2="1595" stroke="#fef08a" strokeWidth="5" strokeDasharray="34 26" opacity="0.65" />
  </g>
);

// ----------------------------------------------------------------------------
// SCENE 1: PAGI CERAH DI DEPAN PUSKESMAS KELURAHAN
// ----------------------------------------------------------------------------
const Scene1ClinicMorningArrival: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed pop-in so CoverBadge at frames 0..57 remains clean sky
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const busX = interpolate(frame, [20, 310], [-360, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [20, 310], [0, 920], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <PuskesmasExteriorBackdrop />
      </svg>

      {/* Citizens of All Ages Arriving Holding Queue Numbers */}
      <div style={{ position: "absolute", left: 165, top: 1075 }}>
        <DedaunCharacter role="nenek" scale={0.68} facing="right" action="walk" />
      </div>
      <div style={{ position: "absolute", left: 425, top: 1075 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.68} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 695, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="left" action="idle" hideProps />
      </div>

      {/* Forward Puskesmas Community Vehicle & Delayed Z-Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForwardBus
          x={busX}
          y={1495}
          wheelRot={wheelRot}
          bodyFill="#15803d"
          bannerText="PUSKESMAS RAMAH WARGA"
        />

        <g opacity={interpolate(frame, [56, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <DedaunTopInfoCard
            title="PAGI DI PUSKESMAS KELURAHAN"
            line1="Ruang tunggu sudah ramai oleh ibu, lansia & pekerja"
            line2="Semua sabar memegang kertas nomor giliran pemeriksaan"
            line3="Pukul 07.30 WIB • Fasilitas Kesehatan Lingkungan"
            bgColor="rgba(236, 253, 245, 0.96)"
            strokeColor="#059669"
            titleColor="#065f46"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: KURSI TUNGGU ANTREAN — RASA CEMAS MENUNGGU PANGGILAN
// ----------------------------------------------------------------------------
const Scene2AnxiousWaitingRow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <WaitingRoomInteriorBackdrop queueNumber="A-12" queueColor="#facc15" showRowChairs />
      </svg>

      {/* Residents Seated/Waiting Along Clinic Bench Row Feeling Tense */}
      <div style={{ position: "absolute", left: 105, top: 1085 }}>
        <DedaunCharacter role="nenek" scale={0.68} facing="right" action="idle" />
      </div>
      <div style={{ position: "absolute", left: 390, top: 1085 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.68} facing="right" action="shocked" hideProps />
      </div>
      <div style={{ position: "absolute", left: 665, top: 1085 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="left" action="shocked" hideProps />
      </div>

      {/* Paper Queue Slips Held by Citizens + Z-Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {[
          { x: 165, num: "A-14" },
          { x: 455, num: "A-15" },
          { x: 725, num: "A-16" },
        ].map((slip) => (
          <g key={slip.num} transform={`translate(${slip.x}, 1015)`}>
            <rect x="-36" y="-18" width="72" height="36" rx="8" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
            <text x="0" y="5" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#0369a1">
              {slip.num}
            </text>
          </g>
        ))}

        <DedaunTopInfoCard
          title="RASA CEMAS MENUNGGU GILIRAN"
          line1="Menunggu masuk ruang periksa kerap menghadirkan cemas"
          line2="Sesekali warga menoleh memperhatikan layar panggilan antrean"
          line3="Ruang Poli Umum • Antre dengan Hati Berdebar"
          bgColor="rgba(236, 253, 245, 0.96)"
          strokeColor="#059669"
          titleColor="#065f46"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: SAPAAN RAMAH DI KURSI SEBELAH — MENCAIRKAN KESUNYIAN
// ----------------------------------------------------------------------------
const Scene3WarmGreetingRow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const chatPop = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <WaitingRoomInteriorBackdrop queueNumber="A-13" queueColor="#38bdf8" showRowChairs />
      </svg>

      {/* Neighbors Leaning Toward Each Other Smiling Warmly */}
      <div style={{ position: "absolute", left: 105, top: 1085 }}>
        <DedaunCharacter role="nenek" scale={0.68} facing="right" action="laugh" />
      </div>
      <div style={{ position: "absolute", left: 390, top: 1085 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.68} facing="left" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 665, top: 1085 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      {/* Friendly Neighbor Chat Bubbles + Z-Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform={`translate(285, 1020) scale(${chatPop})`}>
          <rect x="-155" y="-26" width="310" height="48" rx="18" fill="#ffffff" stroke="#059669" strokeWidth="3" />
          <text x="0" y="4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#065f46">
            “Ibu antrean nomor berapa?”
          </text>
        </g>
        <g transform={`translate(690, 1020) scale(${chatPop})`}>
          <rect x="-155" y="-26" width="310" height="48" rx="18" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#78350f">
            “Tetap semangat sehat ya, Nek!”
          </text>
        </g>

        <DedaunTopInfoCard
          title="SAPAAN RAMAH MENCAIRKAN SUNYI"
          line1="Warga duduk bersebelahan mulai saling menyapa dengan hangat"
          line2="Dari tanya nomor antrean, obrolan mengalir bagai saudara"
          line3="Kebersamaan Lokal • Saling Menguatkan"
          bgColor="rgba(236, 253, 245, 0.96)"
          strokeColor="#059669"
          titleColor="#065f46"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: BERBAGI CERITA & SALING MENGINGATKAN JADWAL MINUM OBAT
// ----------------------------------------------------------------------------
const Scene4MedicineReminderCounter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <WaitingRoomInteriorBackdrop queueNumber="LOKET OBAT" queueColor="#4ade80" showRowChairs={false} />
      </svg>

      {/* Left Side: Kind Mother Neighbor Reminding Grandma of Medicine Schedule */}
      <div style={{ position: "absolute", left: 65, top: 1085 }}>
        <DedaunCharacter role="nenek" scale={0.68} facing="right" action="laugh" />
      </div>
      <div style={{ position: "absolute", left: 265, top: 1085 }}>
        <DedaunCharacter role="ibu_warung" scale={0.68} facing="left" action="proud" hideProps />
      </div>

      {/* Right Side: Clinic Pharmacy Officer Behind Foreground Counter (tableY=1435, top=1045) */}
      <div style={{ position: "absolute", left: 665, top: 1045 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.72} facing="left" action="proud" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={535}
          width={495}
          tableY={1435}
          bodyFill="#059669"
          panelFill="#047857"
          trimFill="#34d399"
        >
          {/* Medicine Pouches & Clean Drinking Bottle */}
          <rect x="65" y="-44" width="115" height="44" rx="6" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
          <text x="122" y="-16" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#065f46">
            OBAT 3×1 HARI
          </text>
          <rect x="215" y="-56" width="34" height="56" rx="6" fill="#38bdf8" stroke="#0f172a" strokeWidth="3" />

          <rect x="95" y="74" width="305" height="82" rx="10" fill="#ecfdf5" stroke="#065f46" strokeWidth="3.5" />
          <text x="247" y="112" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#065f46">
            APOTEK PUSKESMAS
          </text>
          <text x="247" y="140" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#059669">
            DIMINUM SESUDAH MAKAN
          </text>
        </DedaunForegroundDesk>

        {/* Warm Reminder Speech Callout */}
        <g transform="translate(260, 1020)">
          <rect x="-175" y="-26" width="350" height="48" rx="18" fill="#fef08a" stroke="#ca8a04" strokeWidth="3" />
          <text x="0" y="4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#78350f">
            💊 “Jangan lupa minum obat setelah makan, Nek!”
          </text>
        </g>

        <DedaunTopInfoCard
          title="BERBAGI CERITA & JADWAL OBAT"
          line1="Saling bertukar pengalaman sembuh & keluhan kesehatan ringan"
          line2="Dengan tulus mengingatkan lansia jadwal minum obat harian"
          line3="Peduli Sesama • Kehangatan di Ruang Tunggu"
          bgColor="rgba(236, 253, 245, 0.96)"
          strokeColor="#059669"
          titleColor="#065f46"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: BEL PANGGILAN BERBUNYI (A-14 ✓) — MENDAHULUKAN LANSIA
// ----------------------------------------------------------------------------
const Scene5QueueCallPriorityElderly: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const nenekWalk = interpolate(frame, [20, 290], [315, 620], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <WaitingRoomInteriorBackdrop queueNumber="A-14 ✓" queueColor="#4ade80" showRowChairs />
      </svg>

      {/* Polite Neighbors Yielding Way for Elderly Lady */}
      <div style={{ position: "absolute", left: 105, top: 1085 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: nenekWalk, top: 1085 }}>
        <DedaunCharacter role="nenek" scale={0.68} facing="right" action="walk" />
      </div>
      <div style={{ position: "absolute", left: 715, top: 1085 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      {/* Z-TOP Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <g transform="translate(345, 1020)">
          <rect x="-155" y="-24" width="310" height="44" rx="16" fill="#dcfce7" stroke="#15803d" strokeWidth="3" />
          <text x="0" y="3" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#14532d">
            “Silakan duluan masuk, Nenek!”
          </text>
        </g>

        <DedaunTopInfoCard
          title="BEL BERBUNYI: SALING MENDAHULUKAN"
          line1="Ketika panggilan loket berbunyi, warga tetap mendahulukan lansia"
          line2="Menepuk bahu penuh semangat membuat cemas jadi ketenangan"
          line3="Nomor A-14 Dipanggil • Empati Masyarakat"
          bgColor="rgba(236, 253, 245, 0.96)"
          strokeColor="#059669"
          titleColor="#065f46"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: TAMAN PAGI PUSKESMAS — OBAT PERTAMA ADALAH KEHANGATAN WARGA
// ----------------------------------------------------------------------------
const Scene6FirstMedicineEmpathy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const busX = interpolate(frame, [25, 290], [-360, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [25, 290], [0, 920], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heartFloat = interpolate(frame % 120, [0, 120], [0, -75]);
  const heartOp = interpolate(frame % 120, [0, 25, 95, 120], [0, 1, 1, 0]);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <PuskesmasExteriorBackdrop />
      </svg>

      {/* Residents Leaving Smiling Together Outside Clinic */}
      <div style={{ position: "absolute", left: 145, top: 1075 }}>
        <DedaunCharacter role="nenek" scale={0.68} facing="right" action="laugh" />
      </div>
      <div style={{ position: "absolute", left: 375, top: 1075 }}>
        <DedaunCharacter role="istri_pekerja" scale={0.68} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 615, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="left" action="laugh" hideProps />
      </div>

      {/* Forward Health Bus, Floating Empathy Heart & Z-Top Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForwardBus
          x={busX}
          y={1495}
          wheelRot={wheelRot}
          bodyFill="#15803d"
          bannerText="SEHAT & SALING MENGUATKAN"
        />

        <g transform={`translate(540, ${1025 + heartFloat})`} opacity={heartOp}>
          <path
            d="M 0 12 C -14 -4 -30 8 -18 24 L 0 42 L 18 24 C 30 8 14 -4 0 12 Z"
            fill="#ef4444"
            stroke="#fffbeb"
            strokeWidth="2.5"
          />
        </g>

        <DedaunTopInfoCard
          title="OBAT PERTAMA YANG MENENANGKAN"
          line1="Obat terbaik tak hanya datang dari resep di atas kertas semata"
          line2="Sapaan tulus antarwarga membuat kita tak berjuang sendirian"
          line3="Kehangatan Lokal & Empati • Negeri Dongeng"
          bgColor="rgba(236, 253, 245, 0.96)"
          strokeColor="#059669"
          titleColor="#065f46"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN COMPOSITION
// ----------------------------------------------------------------------------
export const KursiTungguPuskesmasExplainer: React.FC = () => {
  const sfxLayer = (
    <>
      <VehicleSfxCue from={35} kind="car_pass" durationInFrames={95} volume={0.38} />
      <SceneSfxCue from={395} sfx="stamp" durationInFrames={55} volume={0.48} />
      <SceneSfxCue from={1085} sfx="stamp" durationInFrames={55} volume={0.45} />
      <SceneSfxCue from={1405} sfx="stamp" durationInFrames={60} volume={0.54} />
      <VehicleSfxCue from={1760} kind="car_pass" durationInFrames={95} volume={0.38} />
    </>
  );

  return (
    <DedaunSceneShell
      narrationFile="audio/puskesmas_narasi.mp3"
      subtitleWords={subtitleData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="KEHANGATAN LOKAL & EMPATI"
      badgeTitle="KURSI TUNGGU PUSKESMAS"
      bgmVolume={0.14}
      sfxLayer={sfxLayer}
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1ClinicMorningArrival />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2AnxiousWaitingRow />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3WarmGreetingRow />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4MedicineReminderCounter />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5QueueCallPriorityElderly />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6FirstMedicineEmpathy />
      </Sequence>
    </DedaunSceneShell>
  );
};
