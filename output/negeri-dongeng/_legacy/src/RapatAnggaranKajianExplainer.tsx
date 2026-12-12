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
import subtitleData from "../content/rapat-anggaran-kajian/subtitles.json";

export const VIDEO_FPS = subtitleData.fps;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitleData.durationFrames;

// Scene boundaries aligned directly to narration pause midpoints (subtitles.json)
const SCENE_1_START = 0;
const SCENE_1_DUR = 347; // 0..347
const SCENE_2_START = 347;
const SCENE_2_DUR = 351; // 347..698
const SCENE_3_START = 698;
const SCENE_3_DUR = 326; // 698..1024
const SCENE_4_START = 1024;
const SCENE_4_DUR = 333; // 1024..1357
const SCENE_5_START = 1357;
const SCENE_5_DUR = 345; // 1357..1702
const SCENE_6_START = 1702;
const SCENE_6_DUR = DURATION_IN_FRAMES - SCENE_6_START; // 1702..2096

// ----------------------------------------------------------------------------
// SHARED OUTDOOR OFFICE BUILDING & DAMAGED STREET POTHOLE BACKDROP
// ----------------------------------------------------------------------------
const OfficeStreetAndPotholeBackdrop: React.FC<{
  morningSun?: boolean;
  showTrafficCone?: boolean;
}> = ({ morningSun = true, showTrafficCone = false }) => (
  <g>
    <defs>
      <linearGradient id="rbSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={morningSun ? "#38bdf8" : "#64748b"} />
        <stop offset="100%" stopColor={morningSun ? "#fef9c3" : "#cbd5e1"} />
      </linearGradient>
      <linearGradient id="rbGlass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#0284c7" />
        <stop offset="50%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#0369a1" />
      </linearGradient>
    </defs>

    {/* Sky */}
    <rect x="0" y="0" width="1080" height="1450" fill="url(#rbSky)" />
    {morningSun && (
      <g>
        <circle cx="885" cy="525" r="76" fill="rgba(254, 240, 138, 0.45)" />
        <circle cx="885" cy="525" r="44" fill="#fef08a" />
      </g>
    )}

    {/* Multistory Government / Corporate Glass Office Tower */}
    <g transform="translate(185, 635)">
      <rect x="0" y="0" width="710" height="780" fill="#e2e8f0" stroke="#475569" strokeWidth="5" />
      {/* Glass Curtain Floors */}
      {[55, 195, 335, 475].map((wy, r) => (
        <g key={`flr-${r}`}>
          <rect x="42" y={wy} width="626" height="105" rx="6" fill="url(#rbGlass)" stroke="#1e293b" strokeWidth="3" />
          {[165, 290, 415, 540].map((gx, c) => (
            <line key={`gl-${r}-${c}`} x1={gx} y1={wy} x2={gx} y2={wy + 105} stroke="#bae6fd" strokeWidth="3" opacity="0.55" />
          ))}
        </g>
      ))}

      {/* Grand Lobby Canopy & Sign */}
      <rect x="165" y="610" width="380" height="58" rx="8" fill="#1e293b" stroke="#facc15" strokeWidth="3" />
      <text x="355" y="646" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#facc15">
        GEDUNG KOORDINASI PUSAT
      </text>
      <rect x="240" y="668" width="230" height="112" fill="#0ea5e9" opacity="0.65" stroke="#1e293b" strokeWidth="4" />
    </g>

    {/* Ornamental Iron Perimeter Fence Separating Luxury Tower From Public Road */}
    <rect x="0" y="1335" width="1080" height="18" fill="#334155" />
    <rect x="0" y="1395" width="1080" height="28" fill="#64748b" />
    {Array.from({ length: 24 }, (_, i) => (
      <rect key={`fen-${i}`} x={i * 46 + 10} y="1315" width="8" height="90" fill="#1e293b" />
    ))}

    {/* Public Sidewalk & Black-White Curb */}
    <rect x="0" y="1420" width="1080" height="52" fill="#94a3b8" />
    <rect x="0" y="1472" width="1080" height="22" fill="#e2e8f0" />
    {Array.from({ length: 12 }, (_, i) => (
      <rect key={`curb-${i}`} x={i * 96} y="1472" width="48" height="22" fill="#1e293b" />
    ))}

    {/* Asphalt Street With Flooded Pothole & Clogged Drain Grate */}
    <rect x="0" y="1494" width="1080" height="426" fill="#334155" />
    {Array.from({ length: 9 }, (_, i) => (
      <rect key={`ln-${i}`} x={i * 145 + 15} y="1685" width="76" height="14" rx="4" fill="#f8fafc" opacity="0.78" />
    ))}

    {/* Untouched Flooded Road Pothole */}
    <g transform="translate(520, 1595)">
      <ellipse cx="0" cy="0" rx="135" ry="34" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
      <ellipse cx="4" cy="4" rx="110" ry="22" fill="#38bdf8" opacity="0.58" />
      <ellipse cx="-18" cy="2" rx="44" ry="8" fill="#e0f2fe" opacity="0.45" />
    </g>

    {/* Clogged Roadside Storm Drain Near Curb */}
    <g transform="translate(810, 1502)">
      <rect x="-55" y="0" width="110" height="30" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="3" />
      <circle cx="-18" cy="4" r="14" fill="#78350f" />
      <circle cx="14" cy="8" r="12" fill="#15803d" />
    </g>

    {showTrafficCone && (
      <g transform="translate(415, 1575)">
        <ellipse cx="0" cy="14" rx="28" ry="8" fill="rgba(15,23,42,0.5)" />
        <polygon points="-20,12 20,12 8,-52 -8,-52" fill="#f97316" stroke="#7c2d12" strokeWidth="2.5" />
        <polygon points="-13,-14 13,-14 10,-30 -10,-30" fill="#f8fafc" />
      </g>
    )}
  </g>
);

// ----------------------------------------------------------------------------
// SHARED LUXURY WOOD-PANELED AIR-CONDITIONED CONFERENCE ROOM INTERIOR
// ----------------------------------------------------------------------------
const LuxuryMeetingRoomBackdrop: React.FC<{
  acFrost?: boolean;
  clockHour?: number;
  eveningOutside?: boolean;
}> = ({ acFrost = true, clockHour = 9.0, eveningOutside = false }) => {
  const frame = useCurrentFrame();
  const minAngle = ((clockHour * 360) % 360) - 90;
  const hourAngle = ((clockHour * 30) % 360) - 90;
  const coldWave = (frame * 1.6) % 45;

  return (
    <g>
      <defs>
        <linearGradient id="mrWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id="mrSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={eveningOutside ? "#312e81" : "#38bdf8"} />
          <stop offset="100%" stopColor={eveningOutside ? "#ea580c" : "#bae6fd"} />
        </linearGradient>
      </defs>

      {/* Main Conference Wall & Warm Recessed Ceiling Cove Lighting */}
      <rect x="0" y="0" width="1080" height="1455" fill="url(#mrWall)" />
      <rect x="0" y="455" width="1080" height="22" fill="#facc15" opacity="0.45" />

      {/* Panoramic City Glass Window */}
      <g transform="translate(85, 585)">
        <rect x="0" y="0" width="910" height="445" rx="8" fill="url(#mrSky)" stroke="#0f172a" strokeWidth="10" />
        {[120, 290, 465, 620, 775].map((bx, i) => (
          <rect
            key={`skyb-${i}`}
            x={bx}
            y={200 + (i % 3) * 45}
            width="85"
            height={245 - (i % 3) * 45}
            fill={eveningOutside ? "#1e1b4b" : "#64748b"}
            opacity="0.72"
          />
        ))}
        {[300, 610].map((mx, i) => (
          <line key={`mul-${i}`} x1={mx} y1="0" x2={mx} y2="445" stroke="#0f172a" strokeWidth="8" />
        ))}
      </g>

      {/* Vertical Teak Wood Slats & Gold Emblem Plaque Between Windows */}
      <rect x="0" y="1030" width="1080" height="425" fill="#78350f" />
      {Array.from({ length: 24 }, (_, i) => (
        <rect key={`teak-${i}`} x={i * 46} y="1030" width="22" height="425" fill="#92400e" />
      ))}

      {/* Wall Split AC Unit Blowing 18°C Frost Streams */}
      <g transform="translate(115, 505)">
        <rect x="0" y="0" width="285" height="62" rx="10" fill="#f8fafc" stroke="#94a3b8" strokeWidth="3.5" />
        <rect x="22" y="42" width="240" height="12" rx="4" fill="#334155" />
        <rect x="208" y="14" width="58" height="22" rx="5" fill="#0f172a" />
        <text x="237" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#38bdf8">
          18°C
        </text>
        {acFrost && (
          <g opacity={1 - coldWave / 45}>
            {[65, 135, 205].map((fx, i) => (
              <path
                key={`air-${i}`}
                d={`M ${fx} ${66 + coldWave} Q ${fx - 12} ${86 + coldWave} ${fx + 6} ${105 + coldWave}`}
                fill="none"
                stroke="#bae6fd"
                strokeWidth="4"
                strokeLinecap="round"
              />
            ))}
          </g>
        )}
      </g>

      {/* Conference Wall Clock Showing Hour Progress */}
      <g transform="translate(915, 535)">
        <circle cx="0" cy="0" r="46" fill="#ffffff" stroke="#1e293b" strokeWidth="6" />
        <line
          x1="0"
          y1="0"
          x2={Math.cos((hourAngle * Math.PI) / 180) * 22}
          y2={Math.sin((hourAngle * Math.PI) / 180) * 22}
          stroke="#0f172a"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <line
          x1="0"
          y1="0"
          x2={Math.cos((minAngle * Math.PI) / 180) * 32}
          y2={Math.sin((minAngle * Math.PI) / 180) * 32}
          stroke="#dc2626"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="0" cy="0" r="5" fill="#1e293b" />
      </g>

      {/* Polished Granite Conference Floor */}
      <rect x="0" y="1455" width="1080" height="465" fill="#1e293b" />
    </g>
  );
};

// ----------------------------------------------------------------------------
// SCENE 1: GEDUNG BERTINGKAT MEGAH VS JALAN BERLUBANG DI LUAR PAGAR
// ----------------------------------------------------------------------------
const Scene1TowerVsStreet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Delayed pop-in until frame 58 so CoverBadge landing zone stays clean sky
  const infoPop = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const busX = interpolate(frame, [15, 320], [-360, 1180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [15, 320], [0, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <OfficeStreetAndPotholeBackdrop morningSun={true} />
      </svg>

      {/* Concerned Local Resident Gesturing Beside Damaged Road */}
      <div style={{ position: "absolute", left: 105, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="right" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForwardBus
          x={busX}
          y={1520}
          wheelRot={wheelRot}
          bodyFill="#0284c7"
          bannerText="ANGKUTAN WARGA"
        />

        {/* Delay Top Info Card Behind CoverBadge */}
        <g
          opacity={interpolate(frame, [56, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <DedaunTopInfoCard
            title="KONTRAS GEDUNG RAPAT & LAPANGAN"
            line1="Di dalam gedung mewah ruang rapat ber-AC disiapkan rapi"
            line2="Di luar pagar, keluhan jalan berlubang warga terus menanti"
            line3="Sentilan Realita Sosial & Birokrasi"
            popScale={infoPop}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: RUANGAN BER-AC 18°C & RAPAT KOORDINASI SEREMONIAL
// ----------------------------------------------------------------------------
const Scene2ColdACMeetingRoom: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <LuxuryMeetingRoomBackdrop acFrost={true} clockHour={9.2} />
      </svg>

      {/* Bureaucrats Seated Behind Executive Conference Table (Natural Occlusion: top=1045, scale=0.72) */}
      <div style={{ position: "absolute", left: 195, top: 1045 }}>
        <DedaunCharacter role="pejabat" scale={0.72} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 615, top: 1045 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.72} facing="left" action="laugh" hideProps />
      </div>

      {/* Executive Conference Table + Microphones + Mineral Bottles + Info Card */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={120}
          width={840}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#d97706"
        >
          {/* Conference Mics, Folders & Cold Water Bottles Relative to Desk (120, 1435) */}
          <g>
            {[185, 655].map((mx, i) => (
              <g key={`mic-${i}`} transform={`translate(${mx}, 0)`}>
                <rect x="-18" y="-12" width="36" height="12" rx="4" fill="#1e293b" />
                <path d="M 0 -12 Q 8 -48 22 -58" fill="none" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
                <circle cx="24" cy="-60" r="6" fill="#ef4444" />
              </g>
            ))}
            {[295, 510].map((fx, i) => (
              <g key={`fld-${i}`} transform={`translate(${fx}, 0)`}>
                <rect x="0" y="-12" width="115" height="12" rx="3" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
                <rect x="128" y="-44" width="22" height="44" rx="5" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
              </g>
            ))}
          </g>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="RUANG RAPAT DINGIN 18 DERAJAT"
          line1="Suasana sejuk di balik kaca gedung pencakar langit"
          line2="Kursi empuk dan mikrofon tertata serba seremonial"
          line3="Mengawali rapat koordinasi panjang hari ini"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: HIDANGAN PRASMANAN MELIMPAH & ANGGARAN RAPAT MENGALIR
// ----------------------------------------------------------------------------
const Scene3LavishBuffetBudget: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const steamY = (frame * 1.1) % 34;
  const costMillions = interpolate(frame, [20, 290], [12.5, 68.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <LuxuryMeetingRoomBackdrop acFrost={true} clockHour={12.0} />

        {/* Overhead Live Consumption Budget Meter Plaque */}
        <g transform="translate(310, 625)">
          <rect x="0" y="0" width="460" height="125" rx="16" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="3.5" />
          <text x="230" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fde047">
            RINCIAN ANGGARAN KONSUMSI &amp; GEDUNG
          </text>
          <text x="230" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="38" fontWeight="900" fill="#f87171">
            Rp {costMillions.toFixed(1)} Juta
          </text>
        </g>
      </svg>

      {/* Attendees Enjoying Buffet Behind Serving Table (Natural Occlusion: top=1045, scale=0.72) */}
      <div style={{ position: "absolute", left: 190, top: 1045 }}>
        <DedaunCharacter role="tuan_rumah" scale={0.72} facing="right" action="laugh" hideProps />
      </div>
      <div style={{ position: "absolute", left: 625, top: 1045 }}>
        <DedaunCharacter role="pejabat" scale={0.72} facing="left" action="laugh" hideProps />
      </div>

      {/* Lavish Buffet Banquet Desk */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={90}
          width={900}
          tableY={1435}
          bodyFill="#991b1b"
          panelFill="#7f1d1d"
          trimFill="#fef08a"
        >
          {/* Silver Chafing Dishes, Tiered Cake Stand & Receipt Ribbon Relative to Desk (90, 1435) */}
          <g>
            {[135, 365, 595].map((cx, idx) => (
              <g key={`dish-${idx}`} transform={`translate(${cx}, 0)`}>
                <rect x="0" y="-22" width="145" height="22" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="2.5" />
                <path d="M 6 -22 Q 72 -72 139 -22 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="2.5" />
                <circle cx="72" cy="-54" r="7" fill="#facc15" />
                <path
                  d={`M 72 ${-66 - steamY} Q 80 ${-80 - steamY} 70 ${-94 - steamY}`}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="3"
                  opacity={1 - steamY / 34}
                />
              </g>
            ))}
            {/* Tiered Pastries & Coffee Dispenser */}
            <rect x="785" y="-65" width="44" height="65" rx="6" fill="#94a3b8" stroke="#1e293b" strokeWidth="2.5" />
            <rect x="40" y="-42" width="62" height="42" rx="8" fill="#fef3c7" stroke="#92400e" strokeWidth="2.5" />
          </g>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="PRASMANAN MEWAH & ANGGARAN MENGALIR"
          line1="Dari kue pagi hingga santap siang tersaji melimpah"
          line2="Biaya rapat membengkak tanpa terasa setiap jam"
          line3="Sebelum satu pun aksi perbaikan dimulai"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: DISKUSI PANJANG BERJAM-JAM PENUH ISTILAH RUMIT
// ----------------------------------------------------------------------------
const Scene4JargonMarathon: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const clockHour = interpolate(frame, [0, 320], [10.0, 17.5], {
    extrapolateRight: "clamp",
  });
  const docCount = Math.min(8, Math.floor(interpolate(frame, [10, 290], [2, 8], { extrapolateRight: "clamp" })));

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <LuxuryMeetingRoomBackdrop
          acFrost={true}
          clockHour={clockHour}
          eveningOutside={clockHour >= 16}
        />

        {/* Swirling Over-Complicated Bureaucratic Jargon Bubbles */}
        <g transform="translate(275, 735)">
          <rect x="-185" y="-44" width="370" height="84" rx="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3.5" />
          <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#713f12">
            “SINERGI OPTIMALISASI ROADMAP
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#b45309">
            INTEGRASI ASESMEN LINTAS SEKTOR!”
          </text>
        </g>

        <g transform="translate(770, 845)">
          <rect x="-195" y="-44" width="390" height="84" rx="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3.5" />
          <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#0c4a6e">
            “HARMONISASI PARAMETER KAJIAN
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#0369a1">
            SECARA BERTAHAP &amp; HOLISTIK!”
          </text>
        </g>
      </svg>

      {/* Speakers Talking Endlessly Behind Piling Paperwork */}
      <div style={{ position: "absolute", left: 175, top: 1045 }}>
        <DedaunCharacter role="pejabat" scale={0.72} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 635, top: 1045 }}>
        <DedaunCharacter role="sarjana" scale={0.72} facing="left" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForegroundDesk
          x={110}
          width={860}
          tableY={1435}
          bodyFill="#78350f"
          panelFill="#451a03"
          trimFill="#f59e0b"
        >
          {/* Tall Stacks of Meeting Minutes Piling Up Relative to Desk (110, 1435) */}
          <g>
            {Array.from({ length: docCount }, (_, i) => (
              <rect
                key={`stk-${i}`}
                x={355 + (i % 2) * 8}
                y={-(i + 1) * 10}
                width="140"
                height="9"
                rx="2"
                fill="#f8fafc"
                stroke="#64748b"
                strokeWidth="2"
              />
            ))}
            <rect x="195" y="-48" width="12" height="48" fill="#1e293b" />
            <rect x="645" y="-48" width="12" height="48" fill="#1e293b" />
          </g>
        </DedaunForegroundDesk>

        <DedaunTopInfoCard
          title="DISKUSI BERJAM-JAM PENUH ISTILAH RUMIT"
          line1="Jarum jam terus berputar hingga menjelang petang"
          line2="Paparan panjang bertumpuk tanpa target aksi yang jelas"
          line3="Kertas notula makin tinggi di atas meja"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: RAPAT SELESAI DENGAN JAWABAN KLASIK "AKAN DIKAJI"
// ----------------------------------------------------------------------------
const Scene5ClassicStampResponse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const stampPop = spring({
    frame: Math.max(0, frame - 135),
    fps,
    config: { damping: 10, stiffness: 180 },
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <OfficeStreetAndPotholeBackdrop morningSun={false} />
      </svg>

      {/* Official Exiting Glass Lobby Holding Folder vs Questioning Reporters/Citizens */}
      <div style={{ position: "absolute", left: 225, top: 1075 }}>
        <DedaunCharacter role="pejabat" scale={0.68} facing="right" action="proud" hideProps />
      </div>
      <div style={{ position: "absolute", left: 610, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.66} facing="left" action="shocked" hideProps />
      </div>
      <div style={{ position: "absolute", left: 775, top: 1075 }}>
        <DedaunCharacter role="sarjana" scale={0.66} facing="left" action="idle" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        {/* Question Bubble From Field Reporters */}
        <g transform="translate(730, 995)">
          <rect x="-155" y="-32" width="310" height="54" rx="16" fill="#fef2f2" stroke="#dc2626" strokeWidth="3" />
          <text x="0" y="0" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#991b1b">
            “Jadi kapan solusinya, Pak?”
          </text>
        </g>

        {/* Official Classic Rubber Stamp Slam Over Document */}
        {frame >= 135 && (
          <g transform={`translate(355, 865) rotate(-7) scale(${stampPop})`}>
            <rect x="-255" y="-65" width="510" height="130" rx="16" fill="#fef9c3" stroke="#dc2626" strokeWidth="6" />
            <rect x="-243" y="-53" width="486" height="106" rx="10" fill="none" stroke="#dc2626" strokeWidth="2.5" strokeDasharray="8 6" />
            <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#7f1d1d">
              KESIMPULAN AKHIR RAPAT:
            </text>
            <text x="0" y="32" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="29" fontWeight="900" fill="#dc2626">
              “AKAN SEGERA DIKAJI”
            </text>
          </g>
        )}

        <DedaunTopInfoCard
          title="HASIL AKHIR: “MASIH TAHAP PENGKAJIAN”"
          line1="Usai rapat maraton seharian, awak media bertanya hasil"
          line2="Jawaban klasik yang keluar tetap menunggu kajian lanjutan"
          line3="Belum ada kepastian waktu penyelesaian di lapangan"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 6: KEESOKAN HARINYA — LUBANG JALAN & MASALAH WARGA TETAP MENGGANTUNG
// ----------------------------------------------------------------------------
const Scene6PotholeRemainsUntouched: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const infoPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const busX = interpolate(frame, [20, 350], [-360, 1180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelRot = interpolate(frame, [20, 350], [0, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <OfficeStreetAndPotholeBackdrop morningSun={false} showTrafficCone={true} />
      </svg>

      {/* Ordinary Citizens Still Dealing With the Exact Same Untouched Road Problem */}
      <div style={{ position: "absolute", left: 165, top: 1075 }}>
        <DedaunCharacter role="pekerja_harian" scale={0.68} facing="right" action="shocked" hideProps />
      </div>
      <div style={{ position: "absolute", left: 665, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" scale={0.68} facing="left" action="shocked" hideProps />
      </div>

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", pointerEvents: "none" }}>
        <DedaunForwardBus
          x={busX}
          y={1520}
          wheelRot={wheelRot}
          bodyFill="#0284c7"
          bannerText="JALUR WARGA"
        />

        {/* Pothole Callout Sign Above Flooded Hole */}
        <g transform="translate(520, 1345)">
          <rect x="-175" y="-32" width="350" height="54" rx="16" fill="#fef2f2" stroke="#dc2626" strokeWidth="3.5" />
          <text x="0" y="1" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#991b1b">
            MASIH RUSAK • MENUNGGU KAJIAN LAGI
          </text>
        </g>

        <DedaunTopInfoCard
          title="ANGGARAN HABIS, WARGA MASIH MENUNGGU"
          line1="Lubang jalan & saluran mampet dibiarkan tetap menggantung"
          line2="Rapat panjang berbiaya besar berlalu tanpa perubahan nyata"
          line3="Sentilan Negeri Dongeng • Utamakan Solusi Lapangan"
          popScale={infoPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPORTED COMPOSITION
// ----------------------------------------------------------------------------
export const RapatAnggaranKajianExplainer: React.FC = () => {
  const words = subtitleData.words as WordCue[];

  return (
    <DedaunSceneShell
      narrationFile="audio/rapat_anggaran_narasi.mp3"
      subtitleWords={words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="NEGERI DONGENG"
      badgeTitle="RAPAT PANJANG, SOLUSI DIKAJI"
      bgmVolume={0.14}
      sfxLayer={
        <>
          <VehicleSfxCue from={35} durationInFrames={120} kind="car_pass" volume={0.26} />
          <SceneSfxCue from={730} durationInFrames={55} sfx="stamp" volume={0.24} />
          <SceneSfxCue from={1490} durationInFrames={60} sfx="stamp" volume={0.34} />
          <VehicleSfxCue from={1765} durationInFrames={45} kind="horn" volume={0.28} />
          <VehicleSfxCue from={1815} durationInFrames={125} kind="car_pass" volume={0.25} />
        </>
      }
    >
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1TowerVsStreet />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2ColdACMeetingRoom />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3LavishBuffetBudget />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4JargonMarathon />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5ClassicStampResponse />
      </Sequence>
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6PotholeRemainsUntouched />
      </Sequence>
    </DedaunSceneShell>
  );
};
