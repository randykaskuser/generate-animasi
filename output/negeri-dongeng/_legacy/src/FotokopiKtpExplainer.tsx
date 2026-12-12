import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Series,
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
  WordCue,
} from "./components/dedaun";
import subtitlesData from "../content/fotokopi-ktp/subtitles.json";

export const DURATION_IN_FRAMES = 2011; // 65.83s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// SCENE 1 (0 - 332f | 332f): REKAM BIOMETRIK & KARTU IDENTITAS DIGITAL TERPADU
// ============================================================================
const Scene1RekamBiometrikKtpDigital: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const revealSlogan = interpolate(frame, [52, 76], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const scanBeam = (frame * 5) % 85;
  const recordedOk = frame >= 185;

  return (
    <AbsoluteFill style={{ backgroundColor: "#e0f2fe", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Clean Bright Biometric Service Center Interior */}
        <rect x="0" y="0" width="1080" height="1310" fill="#e0f2fe" />
        <rect x="0" y="1310" width="1080" height="210" fill="#bae6fd" stroke="#0369a1" strokeWidth="5" />
        <rect x="0" y="1520" width="1080" height="400" fill="#94a3b8" stroke="#334155" strokeWidth="6" />

        {/* Wall Campaign Banner Revealed After CoverBadge */}
        <g opacity={revealSlogan} transform="translate(135, 760)">
          <rect x="0" y="0" width="810" height="118" rx="16" fill="#0f172a" stroke="#38bdf8" strokeWidth="5" />
          <text x="405" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#38bdf8">
            👁️ PEREKAMAN BIOMETRIK &amp; KARTU IDENTITAS DIGITAL
          </text>
          <text x="405" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#4ade80">
            {recordedOk ? "✓ SIDIK JARI & IRIS MATA TEREKAM TERPADU SEUMUR HIDUP!" : "Sidik Jari + Iris Mata Direkam Serba Modern..."}
          </text>
        </g>

        {/* Iris Biometric Camera Tripod Standing On Floor */}
        <g transform="translate(365, 1185)">
          <rect x="-26" y="0" width="52" height="36" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="3.5" />
          <circle cx="0" cy="18" r="10" fill="#38bdf8" />
          <line x1="0" y1="36" x2="-22" y2="295" stroke="#475569" strokeWidth="6" />
          <line x1="0" y1="36" x2="22" y2="295" stroke="#475569" strokeWidth="6" />
        </g>

        <DedaunTopInfoCard
          title="🪪 REKAM DATA BIOMETRIK • IDENTITAS DIGITAL SEUMUR HIDUP"
          line1="Sejak awal warga patuh merekam sidik jari hingga iris mata ke sistem,"
          line2="diyakinkan bahwa data kependudukan kini tersimpan serba terpadu."
          strokeColor="#0284c7"
          titleColor="#0369a1"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      {/* Cooperative Citizen Extending Hand For Fingerprint Scan (feet at 1545) */}
      <div style={{ position: "absolute", left: 115, top: 1105 }}>
        <DedaunCharacter role="perantau" action="proud" facing="right" scale={0.65} hideProps />
      </div>

      {/* Registration Officer Operating Biometric Scanner Behind Counter (top = 1075 behind tableY = 1435) */}
      <div style={{ position: "absolute", left: 655, top: 1075 }}>
        <DedaunCharacter role="sarjana" action="proud" facing="left" scale={0.72} />
      </div>

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <DedaunForegroundDesk x={455} width={520} tableY={1435} bodyFill="#0369a1" panelFill="#0c4a6e" trimFill="#0284c7">
          {/* Glowing Blue Fingerprint Pad + Monitor On Countertop */}
          <rect x="55" y="-20" width="95" height="20" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <line x1="65" y1={-16 + (scanBeam % 12)} x2="140" y2={-16 + (scanBeam % 12)} stroke="#4ade80" strokeWidth="4" />
          <rect x="335" y="-65" width="98" height="65" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="3.5" />
          <text x="260" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fef08a">
            💻 LOKET PEREKAMAN BIOMETRIK
          </text>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (332 - 704f | 372f): TIBA DI LOKET — DIMINTA FOTOKOPI BERLAPIS-LAPIS
// ============================================================================
const Scene2LoketPelayananMintaFotokopiBerlapis: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const demandPop = spring({ frame: Math.max(0, frame - 140), fps, config: { damping: 12 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Realistic Government Service Hall Interior */}
        <rect x="0" y="0" width="1080" height="1310" fill="#fef3c7" />
        <rect x="0" y="1310" width="1080" height="210" fill="#fde68a" stroke="#78350f" strokeWidth="5" />
        <rect x="0" y="1520" width="1080" height="400" fill="#cbd5e1" stroke="#334155" strokeWidth="6" />

        {/* Wall Service Counter Number & Checklist Signboard */}
        <g transform="translate(565, 625)">
          <rect x="0" y="0" width="430" height="175" rx="14" fill="#1e293b" stroke="#dc2626" strokeWidth="5" />
          <text x="215" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fde047">
            🏛️ LOKET PELAYANAN 01
          </text>
          <text x="215" y="96" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#fecaca">
            Syarat Wajib: Fotokopi KTP Berlapis!
          </text>
          <text x="215" y="138" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#ffffff">
            (Kartu Asli Tetap Harus Difotokopi)
          </text>
        </g>

        {/* Officer Classic Paper Demand Speech Bubble */}
        <g transform={`translate(455, 915) scale(${demandPop})`}>
          <rect x="-285" y="-50" width="570" height="100" rx="28" fill="#ffffff" stroke="#dc2626" strokeWidth="5" />
          <polygon points="155,50 195,94 215,50" fill="#ffffff" stroke="#dc2626" strokeWidth="4" />
          <text x="0" y="-8" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#dc2626">
            🗣️ PETUGAS LOKET:
          </text>
          <text x="0" y="24" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#1e293b">
            {"\"Bawa fotokopi KTP berlapis dulu, Pak/Bu!\""}
          </text>
        </g>

        <DedaunTopInfoCard
          title="📄 SAMPAI DI LOKET • DIMINTA FOTOKOPI BERLAPIS-LAPIS"
          line1="Meskipun kartu identitas asli dan digital sudah ditunjukkan di loket,"
          line2="petugas tetap meminta syarat klasik berupa lampiran fotokopi kertas berlapis."
          strokeColor="#dc2626"
          titleColor="#b91c1c"
          line2Color="#dc2626"
          popScale={cardPop}
        />
      </svg>

      {/* Citizen Holding Valid E-ID Shocked At Paper Demand */}
      <div style={{ position: "absolute", left: 125, top: 1105 }}>
        <DedaunCharacter role="perantau" action="shocked" facing="right" scale={0.65} hideProps />
      </div>

      {/* Desk Clerk Behind Service Counter (top = 1075 behind tableY = 1435) */}
      <div style={{ position: "absolute", left: 665, top: 1075 }}>
        <DedaunCharacter role="tuan_rumah" action="idle" facing="left" scale={0.72} />
      </div>

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <DedaunForegroundDesk x={465} width={515} tableY={1435} bodyFill="#78350f" panelFill="#451a03" trimFill="#b45309">
          {/* Paper Stack Demand Checklist & Rubber Stamp */}
          <rect x="65" y="-34" width="125" height="34" rx="3" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
          <rect x="68" y="-54" width="118" height="20" rx="3" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
          <text x="257" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fde047">
            📋 SYARAT FOTOKOPI KERTAS
          </text>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (704 - 1002f | 298f): MENYEBERANG KE WARUNG FOTOKOPI & PENGANTAR
// ============================================================================
const Scene3MenyeberangKeWarungFotokopiDanPengantar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const crossWalkX = interpolate(frame, [0, 298], [95, 365]);
  const busX = interpolate(frame, [0, 298], [-340, 1140]);
  const wheelRot = frame * 14;

  return (
    <AbsoluteFill style={{ backgroundColor: "#e0f2fe", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="crossStreetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#crossStreetSky)" />

        {/* Left: Office Portal / Right: Across-The-Street Roadside Photocopy Shop */}
        <g transform="translate(35, 860)">
          <rect x="0" y="0" width="265" height="620" fill="#e2e8f0" stroke="#1e293b" strokeWidth="5" />
          <rect x="0" y="0" width="265" height="58" fill="#0369a1" stroke="#0f172a" strokeWidth="4" />
          <text x="132" y="36" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#ffffff">
            KANTOR LAYANAN
          </text>
        </g>

        <g transform="translate(655, 845)">
          <rect x="0" y="65" width="380" height="570" fill="#fffbeb" stroke="#78350f" strokeWidth="5" />
          <rect x="-15" y="0" width="410" height="84" rx="10" fill="#facc15" stroke="#0f172a" strokeWidth="5" />
          <text x="190" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#0f172a">
            🖨️ WARUNG FOTOKOPI &amp; PRINT
          </text>
          <text x="190" y="66" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#dc2626">
            SEBERANG JALAN • CETAK SENDIRI!
          </text>
        </g>

        {/* Crosswalk & Street Road */}
        <rect x="0" y="1480" width="1080" height="80" fill="#cbd5e1" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        {[260, 380, 500, 620].map((zx) => (
          <rect key={`zb-${zx}`} x={zx} y="1590" width="62" height="220" fill="#f8fafc" opacity="0.85" />
        ))}

        {/* Direction Arrow To Pengantar Berjenjang */}
        <text x="485" y="755" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#991b1b" stroke="#ffffff" strokeWidth="6" paintOrder="stroke">
          🏃 SEBERANGI JALAN UNTUK CETAK &amp; SURAT PENGANTAR BERJENJANG
        </text>

        <DedaunTopInfoCard
          title="🏃 LARI KE FOTOKOPI SEBERANG & URUS PENGANTAR"
          line1="Warga terpaksa keluar kantor menyeberang jalan untuk mencetak berkas sendiri,"
          line2="lalu mengurus surat pengantar berjenjang agar checklist meja terpenuhi."
          strokeColor="#f59e0b"
          titleColor="#b45309"
          line2Color="#dc2626"
          popScale={cardPop}
        />
      </svg>

      {/* Citizen Hustling Across Street To Photocopy Storefront */}
      <div style={{ position: "absolute", left: crossWalkX, top: 1105 }}>
        <DedaunCharacter role="perantau" action="shocked" facing="right" scale={0.65} hideProps />
      </div>

      {/* Another Resident Waiting Outside Shop Holding Folder */}
      <div style={{ position: "absolute", left: 745, top: 1105 }}>
        <DedaunCharacter role="istri_pekerja" action="idle" facing="left" scale={0.65} />
      </div>

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <DedaunForwardBus x={busX} y={1485} wheelRot={wheelRot} bodyFill="#f59e0b" bannerText="JALAN RAYA DEPAN KANTOR" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1002 - 1315f | 313f): WARUNG FOTOKOPI RAMAI KARENA DATA TAK TERHUBUNG
// ============================================================================
const Scene4WarungFotokopiRamaiSistemTerpisah: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const scanGlowX = 145 + Math.abs(Math.sin(frame * 0.25)) * 135;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Photocopy Shop Interior With Posters & Machine */}
        <rect x="0" y="0" width="1080" height="1310" fill="#fef3c7" />
        <rect x="0" y="1310" width="1080" height="210" fill="#fcd34d" stroke="#78350f" strokeWidth="5" />
        <rect x="0" y="1520" width="1080" height="400" fill="#cbd5e1" stroke="#334155" strokeWidth="6" />

        {/* Wall Notice Showing Disconnected Agencies ("BELUM SALING TERHUBUNG") */}
        <g transform="translate(155, 625)">
          <rect x="0" y="0" width="770" height="145" rx="14" fill="#0f172a" stroke="#ef4444" strokeWidth="5" />
          <text x="385" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fde047">
            🔌 SISTEM ANTARINSTANSI MASIH TERPISAH SENDIRI:
          </text>
          <text x="385" y="102" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fca5a5">
            [ INSTANSI A ]  ✗  [ INSTANSI B ]  ✗  [ INSTANSI C ]
          </text>
        </g>

        <DedaunTopInfoCard
          title="🖨️ FOTOKOPI RAMAI • SISTEM ANTARINSTANSI TAK TERHUBUNG"
          line1="Warung fotokopi depan kantor selalu ramai tak pernah sepi pengunjung"
          line2="karena pangkalan data antarinstansi masih berjalan sendiri dan belum terhubung."
          strokeColor="#b45309"
          titleColor="#92400e"
          line2Color="#dc2626"
          popScale={cardPop}
        />
      </svg>

      {/* Tired Residents Queuing At Photocopy Counter (feet at 1545) */}
      <div style={{ position: "absolute", left: 665, top: 1105 }}>
        <DedaunCharacter role="pekerja_harian" action="shocked" facing="left" scale={0.64} />
      </div>
      <div style={{ position: "absolute", left: 845, top: 1105 }}>
        <DedaunCharacter role="perantau" action="idle" facing="left" scale={0.64} hideProps />
      </div>

      {/* Busy Photocopy Shop Owner Behind Machine Counter (top = 1075 behind tableY = 1435) */}
      <div style={{ position: "absolute", left: 215, top: 1075 }}>
        <DedaunCharacter role="pedagang_martabak" action="laugh" facing="right" scale={0.72} />
      </div>

      {/* FOREGROUND PHOTOCOPY COUNTER + RUNNING PHOTOCOPY MACHINE */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <DedaunForegroundDesk x={95} width={520} tableY={1435} bodyFill="#475569" panelFill="#334155" trimFill="#64748b">
          {/* Humming Grey Commercial Photocopier With Sweeping Green Scan Light */}
          <rect x="85" y="-110" width="235" height="110" rx="8" fill="#cbd5e1" stroke="#0f172a" strokeWidth="4.5" />
          <rect x="95" y="-128" width="215" height="18" rx="4" fill="#1e293b" stroke="#0f172a" strokeWidth="3.5" />
          <line x1={scanGlowX} y1="-112" x2={scanGlowX} y2="-10" stroke="#4ade80" strokeWidth="6" opacity="0.85" />
          <rect x="355" y="-42" width="120" height="42" rx="4" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
          <text x="260" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fef08a">
            🖨️ CETAK &amp; GANDAKAN KERTAS
          </text>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1315 - 1604f | 289f): MAP KERTAS MENUMPUK DI ERA SERBA APLIKASI
// ============================================================================
const Scene5MapKertasMenumpukDiEraAplikasi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Archive Office Room With Sky-High Paper Stacks */}
        <rect x="0" y="0" width="1080" height="1310" fill="#e2e8f0" />
        <rect x="0" y="1310" width="1080" height="210" fill="#cbd5e1" stroke="#334155" strokeWidth="5" />
        <rect x="0" y="1520" width="1080" height="400" fill="#64748b" stroke="#1e293b" strokeWidth="6" />

        {/* Back Archive Wooden Shelves Crammed With Tied Paper Bundles */}
        <g transform="translate(80, 615)">
          <rect x="0" y="0" width="920" height="695" fill="#94a3b8" stroke="#334155" strokeWidth="6" />
          {[185, 395, 600].map((sy) => (
            <rect key={`ash-${sy}`} x="15" y={sy} width="890" height="20" fill="#475569" />
          ))}
          {[65, 225, 425, 615, 765].map((bx, i) => (
            <rect key={`bnd-${i}`} x={bx} y="65" width="95" height="120" rx="6" fill={i % 2 === 0 ? "#fef08a" : "#ffffff"} stroke="#1e293b" strokeWidth="4" />
          ))}
          <text x="460" y="310" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#7f1d1d">
            📂 GUDANG MAP FOTOKOPIAN KTP WARGA
          </text>
        </g>

        <DedaunTopInfoCard
          title="📂 ERA APLIKASI • MAP KERTAS TETAP MENUMPUK TINGGI"
          line1="Di era serba aplikasi dan layar sentuh, map kertas fotokopian tetap menumpuk,"
          line2="seolah transformasi digital baru sebatas kartu canggih di dalam dompet."
          strokeColor="#475569"
          titleColor="#1e293b"
          line2Color="#dc2626"
          popScale={cardPop}
        />
      </svg>

      {/* Overwhelmed Archive Officer Nearly Buried Behind Paper Counter (top = 1075 behind tableY = 1435) */}
      <div style={{ position: "absolute", left: 410, top: 1075 }}>
        <DedaunCharacter role="sarjana" action="shocked" facing="left" scale={0.72} />
      </div>

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <DedaunForegroundDesk x={215} width={650} tableY={1435} bodyFill="#334155" panelFill="#1e293b" trimFill="#475569">
          {/* Towering Unsorted Stacks Of Paper On Desk */}
          <rect x="65" y="-110" width="145" height="110" rx="4" fill="#ffffff" stroke="#0f172a" strokeWidth="4" />
          <rect x="440" y="-95" width="145" height="95" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="4" />
          <text x="325" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fca5a5">
            📚 ARSIP FOTOKOPIAN MENUMPUK
          </text>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1604 - 2011f | 407f): PENUTUP — DIGITALISASI SEJATI TERHUBUNG NYATA
// ============================================================================
const Scene6PenutupSatuIdentitasTerhubungNyata: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const dataFlow = (frame * 5) % 80;
  const busX = interpolate(frame, [0, 407], [-360, 1140]);
  const wheelRot = frame * 12;

  return (
    <AbsoluteFill style={{ backgroundColor: "#dcfce7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="connectedCleanSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1480" fill="url(#connectedCleanSky)" />

        {/* Clean Modern Connected Agencies Buildings Linked By Emerald Fiber Beam */}
        {[125, 450, 775].map((bx, i) => (
          <g key={`ag-${i}`} transform={`translate(${bx}, 685)`}>
            <rect x="0" y="0" width="180" height="240" rx="12" fill="#ffffff" stroke="#15803d" strokeWidth="5" />
            <text x="90" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#15803d">
              INSTANSI {String.fromCharCode(65 + i)}
            </text>
          </g>
        ))}
        <line
          x1="305"
          y1="805"
          x2="775"
          y2="805"
          stroke="#16a34a"
          strokeWidth="10"
          strokeDasharray="18 12"
          strokeDashoffset={-dataFlow}
        />

        <text x="540" y="1020" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#14532d" stroke="#ffffff" strokeWidth="6" paintOrder="stroke">
          🔗 SISTEM ANTARKANTOR TERHUBUNG: CUKUP SATU IDENTITAS ✓
        </text>

        <rect x="0" y="1480" width="1080" height="80" fill="#cbd5e1" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1740" x2="1080" y2="1740" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" />

        <DedaunTopInfoCard
          title="🔗 DIGITALISASI SEJATI • MEMUTUS RANTAI KERTAS"
          line1="Digitalisasi hadir bukan untuk membebani warga mencetak ulang datanya sendiri,"
          line2="tetapi menghubungkan data antarinstansi dengan cukup satu kartu identitas."
          line3="Tanpa map berlapis & tanpa antre lagi di warung fotokopi seberang! ✨"
          strokeColor="#16a34a"
          titleColor="#15803d"
          line2Color="#15803d"
          line3Color="#b45309"
          popScale={cardPop}
        />
      </svg>

      {/* Happy Citizen Showing Single Clean ID Effortlessly (feet at 1545) */}
      <div style={{ position: "absolute", left: 225, top: 1105 }}>
        <DedaunCharacter role="perantau" action="proud" facing="right" scale={0.65} hideProps />
      </div>

      {/* Smiling Clerk Behind Clutter-Free Digital Desk (top = 1075 behind tableY = 1435) */}
      <div style={{ position: "absolute", left: 615, top: 1075 }}>
        <DedaunCharacter role="tuan_rumah" action="laugh" facing="left" scale={0.72} />
      </div>

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <DedaunForegroundDesk x={465} width={485} tableY={1435} bodyFill="#15803d" panelFill="#14532d" trimFill="#22c55e">
          <rect x="145" y="-14" width="125" height="14" rx="4" fill="#0f172a" stroke="#4ade80" strokeWidth="3" />
          <text x="242" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fef08a">
            ✓ BEBAS KERTAS &amp; FOTOKOPI
          </text>
        </DedaunForegroundDesk>
        <DedaunForwardBus x={busX} y={1485} wheelRot={wheelRot} bodyFill="#16a34a" bannerText="LAYANAN DIGITAL TERPADU ✓" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: FOTOKOPI KTP ERA DIGITAL (LOCKED DEDAUN SHELL + BGM + SFX)
// ============================================================================
export const FotokopiKtpExplainer: React.FC = () => {
  return (
    <DedaunSceneShell
      narrationFile="audio/fotokopi_ktp_narasi.mp3"
      subtitleWords={SUBTITLE_WORDS}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="SENTILAN BIROKRASI"
      badgeTitle="ERA DIGITAL, KOK FOTOKOPI?"
      sfxLayer={
        <>
          <SceneSfxCue from={185} durationInFrames={30} sfx="stamp" volume={0.38} />
          <SceneSfxCue from={472} durationInFrames={30} sfx="stamp" volume={0.44} />
          <VehicleSfxCue from={760} durationInFrames={84} kind="car_pass" volume={0.38} />
          <VehicleSfxCue from={835} durationInFrames={45} kind="horn" volume={0.32} />
          <SceneSfxCue from={1075} durationInFrames={66} sfx="construction" volume={0.28} />
          <SceneSfxCue from={1695} durationInFrames={30} sfx="stamp" volume={0.38} />
          <VehicleSfxCue from={1765} durationInFrames={84} kind="car_pass" volume={0.35} />
        </>
      }
    >
      <Series>
        <Series.Sequence durationInFrames={332}>
          <Scene1RekamBiometrikKtpDigital />
        </Series.Sequence>
        <Series.Sequence durationInFrames={372}>
          <Scene2LoketPelayananMintaFotokopiBerlapis />
        </Series.Sequence>
        <Series.Sequence durationInFrames={298}>
          <Scene3MenyeberangKeWarungFotokopiDanPengantar />
        </Series.Sequence>
        <Series.Sequence durationInFrames={313}>
          <Scene4WarungFotokopiRamaiSistemTerpisah />
        </Series.Sequence>
        <Series.Sequence durationInFrames={289}>
          <Scene5MapKertasMenumpukDiEraAplikasi />
        </Series.Sequence>
        <Series.Sequence durationInFrames={407}>
          <Scene6PenutupSatuIdentitasTerhubungNyata />
        </Series.Sequence>
      </Series>
    </DedaunSceneShell>
  );
};
