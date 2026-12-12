import React from "react";
import {
  AbsoluteFill,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  SceneSfxCue,
  SeismicFaultWave,
  Stickman,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
  computeSeismicSimulation,
} from "./components/timeforge";
import subtitlesData from "../content/masjid-raya-sumbar/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const MasjidRayaSumbarExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 482;
  const S2_START = 482;
  const S2_DUR = 371;
  const S3_START = 853;
  const S3_DUR = 307;
  const S4_START = 1160;
  const S4_DUR = 262;
  const S5_START = 1422;
  const S5_DUR = DURATION_IN_FRAMES - S5_START;

  return (
    <TimeForgeSceneShell
      narrationFile="audio/masjid_raya_sumbar_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="PADANG • SUMATERA BARAT"
      badgeTitle="MASJID RAYA SUMATERA BARAT (2014)"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 30} sfx="earthquake" />
          <SceneSfxCue from={S3_START + 30} sfx="construction" />
          <SceneSfxCue from={S5_START + 20} sfx="stamp" />
        </>
      }
    >
      {/* Scene 1: Pembukaan & Sejarah (2007–2014, Rizal Muslimin, Atap Gonjong) */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1MasjidOverview />
      </Sequence>

      {/* Scene 2: 631 Tiang Pancang 21m — Tahan Gempa 10 SR */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2SeismicPiles />
      </Sequence>

      {/* Scene 3: Struktur Rangka Baja Lengkung Tanpa Tiang Tengah */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3SteelTrussSpan />
      </Sequence>

      {/* Scene 4: Pelestarian Ornamen Ukiran Minangkabau */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4MinangCarvings />
      </Sequence>

      {/* Scene 5: Penutup & Kebanggaan Ranah Minang */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <Scene5PadangLandmark />
      </Sequence>
    </TimeForgeSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* Komponen Atap Gonjong Empat Sudut Masjid Raya Sumatera Barat               */
/* -------------------------------------------------------------------------- */
const MasjidSumbarSvg: React.FC<{ offsetX?: number }> = ({ offsetX = 0 }) => {
  return (
    <g transform={`translate(${offsetX}, 0)`}>
      {/* Badan Masjid Putih Krem dengan Ukiran Fasad */}
      <rect
        x={220}
        y={1320}
        width={640}
        height={380}
        fill="#f8fafc"
        stroke="#475569"
        strokeWidth={4}
      />
      {/* Pintu Lengkungan Utama */}
      <path
        d="M 460 1700 L 460 1480 Q 540 1390 620 1480 L 620 1700 Z"
        fill="#1e293b"
      />

      {/* Atap Gonjong Melengkung Khas Rumah Gadang & Kain Hajar Aswad */}
      <path
        d="M 140 1120 Q 540 1280 940 1120 L 880 1320 L 200 1320 Z"
        fill="#b45309"
        stroke="#78350f"
        strokeWidth={5}
      />
      {/* Puncak Gonjong Kiri & Kanan */}
      <polygon points="140,1120 200,1320 260,1260" fill="#9a3412" />
      <polygon points="940,1120 880,1320 820,1260" fill="#9a3412" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Pembukaan & Sejarah (2007–2014, Rizal Muslimin, Atap Gonjong)     */
/* -------------------------------------------------------------------------- */
const Scene1MasjidOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const reveal = spring({ frame: frame - 8, fps, config: { damping: 16 } });

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0b162c 0%, #1e3a8a 60%, #334155 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <g opacity={reveal}>
          <MasjidSumbarSvg />
        </g>
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <div style={{ position: "absolute", left: 110, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="PADANG • SUMATERA BARAT"
        title="Masjid Raya Sumbar (2007–2014)"
        chips={[
          { label: "ARSITEK", value: "Rizal Muslimin", color: "#facc15" },
          { label: "DESAIN", value: "Atap Gonjong Tanpa Kubah" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 2: 631 Tiang Pancang 21m — Tahan Gempa 10 SR                         */
/* -------------------------------------------------------------------------- */
const Scene2SeismicPiles: React.FC = () => {
  const frame = useCurrentFrame();
  const sim = computeSeismicSimulation(frame, 30, 260);

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #1a1025 0%, #2a183b 60%, #1c2541 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <SeismicFaultWave
          y={1560}
          frame={frame}
          active={sim.active}
          dustExpand={sim.dustExpand}
        />

        <MasjidSumbarSvg offsetX={sim.quakeX} />

        {/* 631 Tiang Pancang Sedalam 21m di Bawah Tanah */}
        <rect x={0} y={1700} width={1080} height={220} fill="#292524" />
        {[260, 360, 460, 540, 620, 720, 820].map((x, idx) => (
          <rect
            key={idx}
            x={x - 10}
            y={1700}
            width={20}
            height={190}
            fill="#94a3b8"
          />
        ))}
      </svg>

      <TimeForgeTopInfoCard
        category="REKAYASA ANTI-GEMPA"
        title="631 Tiang Pancang Sedalam 21M"
        chips={[
          { label: "KETAHANAN", value: "Hingga 10 SR", color: "#22c55e" },
          { label: "FONDASI", value: "Lapisan Tanah Keras" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 3: Struktur Rangka Baja Lengkung Tanpa Tiang Tengah                  */
/* -------------------------------------------------------------------------- */
const Scene3SteelTrussSpan: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0f172a 0%, #1e293b 60%, #334155 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Rangka Baja Lengkung Bentang Lebar Tanpa Tiang Tengah */}
        <path
          d="M 140 1320 Q 540 880 940 1320"
          fill="none"
          stroke="#38bdf8"
          strokeWidth={18}
        />
        <path
          d="M 180 1320 Q 540 940 900 1320"
          fill="none"
          stroke="#94a3b8"
          strokeWidth={10}
        />
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <div style={{ position: "absolute", left: 510, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="STRUKTUR BENTANG LEBAR"
        title="Rangka Baja Lengkung Raksasa"
        chips={[
          { label: "RUANG SALAT", value: "Tanpa Tiang Tengah", color: "#38bdf8" },
          { label: "SIFAT", value: "Kokoh & Fleksibel" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 4: Pelestarian Ornamen Ukiran Minangkabau                            */
/* -------------------------------------------------------------------------- */
const Scene4MinangCarvings: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #1c1917 0%, #44403c 60%, #292524 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <MasjidSumbarSvg />
        {/* Ornamen Ukiran Khas Minang di Fasad */}
        <rect
          x={260}
          y={1360}
          width={560}
          height={60}
          rx={8}
          fill="none"
          stroke="#facc15"
          strokeWidth={6}
          strokeDasharray="16 10"
        />
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="KEARIFAN LOKAL"
        title="Pelestarian Ukiran Minangkabau"
        chips={[
          { label: "FASAD", value: "Ornamen Khas Minang", color: "#facc15" },
          { label: "HARMONI", value: "Budaya & Teknik Modern" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 5: Penutup & Kebanggaan Ranah Minang                                 */
/* -------------------------------------------------------------------------- */
const Scene5PadangLandmark: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #1a1b3a 0%, #4c1d95 45%, #c2410c 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <MasjidSumbarSvg />
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="IKON RANAH MINANG"
        title="Syekh Ahmad Khatib Al-Minangkabawi"
        chips={[
          { label: "LOKASI", value: "Padang, Sumatera Barat" },
          { label: "STATUS", value: "Simbol Ketangguhan", color: "#facc15" },
        ]}
      />
    </AbsoluteFill>
  );
};
