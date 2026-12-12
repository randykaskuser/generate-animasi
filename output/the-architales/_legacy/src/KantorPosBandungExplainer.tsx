import React from "react";
import {
  AbsoluteFill,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  LivingBackdrop,
  SceneSfxCue,
  Stickman,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
} from "./components/timeforge";
import subtitlesData from "../content/kantor-pos-bandung/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const KantorPosBandungExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 419;
  const S2_START = 419;
  const S2_DUR = 274;
  const S3_START = 693;
  const S3_DUR = 272;
  const S4_START = 965;
  const S4_DUR = 284;
  const S5_START = 1249;
  const S5_DUR = DURATION_IN_FRAMES - S5_START;

  return (
    <TimeForgeSceneShell
      narrationFile="audio/kantor_pos_bandung_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="BANDUNG • CAGAR BUDAYA"
      badgeTitle="KANTOR POS BESAR BANDUNG (1931)"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 25} sfx="construction" />
          <SceneSfxCue from={S4_START + 25} sfx="stamp" />
        </>
      }
    >
      {/* Scene 1: Pembukaan & Sejarah (1928–1931, J. van Gendt, Nieuwe Bouwen) */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1KantorPosOverview />
      </Sequence>

      {/* Scene 2: Struktur Beton Bertulang & Ruang Sortir Luas */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2SortingHall />
      </Sequence>

      {/* Scene 3: Deretan Jendela Tinggi Berjeruji Baja */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3TallWindows />
      </Sequence>

      {/* Scene 4: Menara Jam Sudut & Cagar Budaya Asia Afrika */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4ClockTower />
      </Sequence>

      {/* Scene 5: Penutup & Ikon Kota Bandung */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <Scene5BandungHeritage />
      </Sequence>
    </TimeForgeSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* Komponen Fasad Kantor Pos Besar Bandung (Nieuwe Bouwen + Menara Jam)       */
/* -------------------------------------------------------------------------- */
const KantorPosSvg: React.FC = () => {
  return (
    <g>
      {/* Badan Gedung Utama Putih-Krem */}
      <rect x={160} y={1280} width={620} height={420} fill="#f8fafc" stroke="#475569" strokeWidth={4} />
      {/* Atap Limasan Tropis */}
      <polygon points="130,1280 810,1280 730,1140 210,1140" fill="#b45309" stroke="#78350f" strokeWidth={4} />

      {/* Deretan Jendela Tinggi Berjeruji Baja */}
      {[210, 310, 410, 510, 610].map((x, idx) => (
        <g key={idx}>
          <rect x={x} y={1340} width={64} height={220} fill="#bae6fd" stroke="#334155" strokeWidth={4} />
          <line x1={x + 32} y1={1340} x2={x + 32} y2={1560} stroke="#334155" strokeWidth={2} />
        </g>
      ))}

      {/* Menara Jam Sudut Ikonik */}
      <rect x={780} y={980} width={140} height={720} fill="#e2e8f0" stroke="#475569" strokeWidth={4} />
      <polygon points="770,980 930,980 850,860" fill="#b45309" stroke="#78350f" strokeWidth={4} />
      <circle cx={850} cy={1090} r={44} fill="#ffffff" stroke="#1e293b" strokeWidth={5} />
      <line x1={850} y1={1090} x2={850} y2={1062} stroke="#1e293b" strokeWidth={4} />
      <line x1={850} y1={1090} x2={872} y2={1090} stroke="#dc2626" strokeWidth={4} />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Pembukaan & Sejarah (1928–1931, J. van Gendt)                     */
/* -------------------------------------------------------------------------- */
const Scene1KantorPosOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const reveal = spring({ frame: frame - 8, fps, config: { damping: 16 } });

  return (
    <AbsoluteFill>
      <LivingBackdrop preset="outdoor_day" />
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <g opacity={reveal}>
          <KantorPosSvg />
        </g>
      </svg>

      <div style={{ position: "absolute", left: 80, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="BANDUNG • 1928–1931"
        title="Kantor Pos Besar Bandung"
        chips={[
          { label: "ARSITEK", value: "J. van Gendt", color: "#facc15" },
          { label: "GAYA", value: "Nieuwe Bouwen + Tropis" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 2: Struktur Beton Bertulang & Ruang Sortir Luas                      */
/* -------------------------------------------------------------------------- */
const Scene2SortingHall: React.FC = () => {
  return (
    <AbsoluteFill>
      <LivingBackdrop preset="indoor_room" />
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Balok Beton Bertulang Bentang Lebar */}
        <rect x={120} y={820} width={840} height={60} rx={8} fill="#64748b" stroke="#334155" strokeWidth={4} />
        <text x={540} y={860} textAnchor="middle" fill="#f8fafc" fontSize={28} fontWeight="bold">
          BETON BERTULANG BENTANG LEBAR
        </text>
      </svg>

      <div style={{ position: "absolute", left: 500, top: 1275 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="STRUKTUR MODERN"
        title="Ruang Sortir Luas Tanpa Sekat"
        chips={[
          { label: "KONSTRUKSI", value: "Beton Bertulang", color: "#38bdf8" },
          { label: "FUNGSI", value: "Efisiensi Sortir Surat" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 3: Deretan Jendela Tinggi Berjeruji Baja                             */
/* -------------------------------------------------------------------------- */
const Scene3TallWindows: React.FC = () => {
  return (
    <AbsoluteFill>
      <LivingBackdrop preset="outdoor_day" />
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <KantorPosSvg />
        {/* Sinar Matahari Masuk Jendela */}
        <polygon points="240,1340 480,1340 620,1700 180,1700" fill="#fde047" opacity={0.22} />
      </svg>

      <TimeForgeTopInfoCard
        category="ARSITEKTUR TROPIS"
        title="Jendela Tinggi Berjeruji Baja"
        chips={[
          { label: "PENCAHAYAAN", value: "Alami Maksimal", color: "#fde047" },
          { label: "SUHU", value: "Sejuk Tanpa Panas" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 4: Menara Jam Sudut & Cagar Budaya Asia Afrika                       */
/* -------------------------------------------------------------------------- */
const Scene4ClockTower: React.FC = () => {
  return (
    <AbsoluteFill>
      <LivingBackdrop preset="outdoor_day" />
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <KantorPosSvg />
      </svg>

      <TimeForgeTopInfoCard
        category="KAWASAN ASIA AFRIKA"
        title="Menara Jam Sudut Ikonik"
        chips={[
          { label: "PERAN", value: "Penanda Waktu Kota", color: "#facc15" },
          { label: "STATUS", value: "Cagar Budaya Bandung" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 5: Penutup & Ikon Kota Bandung                                       */
/* -------------------------------------------------------------------------- */
const Scene5BandungHeritage: React.FC = () => {
  return (
    <AbsoluteFill>
      <LivingBackdrop preset="outdoor_sunset" />
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <KantorPosSvg />
      </svg>

      <TimeForgeTopInfoCard
        category="GEDUNG POS INDONESIA"
        title="Saksi Sejarah Komunikasi"
        chips={[
          { label: "LOKASI", value: "Asia Afrika, Bandung" },
          { label: "WARISAN", value: "Arsitektur 1931", color: "#facc15" },
        ]}
      />
    </AbsoluteFill>
  );
};
