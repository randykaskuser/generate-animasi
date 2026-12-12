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
import subtitlesData from "../content/itaipu-dam/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const ItaipuDamExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 525;
  const S2_START = 525;
  const S2_DUR = 332;
  const S3_START = 857;
  const S3_DUR = 363;
  const S4_START = 1220;
  const S4_DUR = 286;
  const S5_START = 1506;
  const S5_DUR = DURATION_IN_FRAMES - S5_START;

  return (
    <TimeForgeSceneShell
      narrationFile="audio/itaipu_dam_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="BRASIL • PARAGUAY"
      badgeTitle="BENDUNGAN ITAIPU (1971–1984)"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 30} sfx="construction" />
          <SceneSfxCue from={S5_START + 20} sfx="stamp" />
        </>
      }
    >
      {/* Scene 1: Pembukaan & Sejarah (1971–1984, 7,9 km, Tinggi 196m) */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1ItaipuOverview />
      </Sequence>

      {/* Scene 2: Saluran Pengelak 2 km Sedalam 90m Menembus Basalt */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2DiversionChannel />
      </Sequence>

      {/* Scene 3: 12,3 Juta m³ Beton Berongga (Hollow Gravity Dam) */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3HollowGravityDam />
      </Sequence>

      {/* Scene 4: 20 Turbin Raksasa Setara 2x Air Terjun Niagara */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4GiantTurbines />
      </Sequence>

      {/* Scene 5: Penutup & Ikon Energi Bersih Dunia */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <Scene5CleanEnergyLandmark />
      </Sequence>
    </TimeForgeSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* Komponen Bendungan Itaipu & Aliran Air Sungai Parana                       */
/* -------------------------------------------------------------------------- */
const ItaipuDamSvg: React.FC = () => {
  return (
    <g>
      {/* Waduk / Sungai Parana di Belakang Bendungan */}
      <rect x={0} y={1100} width={1080} height={140} fill="#0284c7" />

      {/* Dinding Bendungan Beton Raksasa 196m */}
      <polygon
        points="100,1160 980,1160 1040,1560 40,1560"
        fill="#94a3b8"
        stroke="#475569"
        strokeWidth={4}
      />

      {/* Penopang Buttress Vertikal */}
      {[180, 300, 420, 540, 660, 780, 900].map((x, idx) => (
        <rect
          key={idx}
          x={x - 16}
          y={1160}
          width={32}
          height={400}
          fill="#64748b"
        />
      ))}

      {/* Air Meluncur di Spillway */}
      <rect x={360} y={1160} width={360} height={400} fill="#38bdf8" opacity={0.75} />

      {/* Sungai di Bawah */}
      <rect x={0} y={1560} width={1080} height={140} fill="#0369a1" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Pembukaan & Sejarah (1971–1984, 7,9 km, Tinggi 196m)              */
/* -------------------------------------------------------------------------- */
const Scene1ItaipuOverview: React.FC = () => {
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
          <ItaipuDamSvg />
        </g>
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <div style={{ position: "absolute", left: 100, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="BRASIL • PARAGUAY"
        title="Bendungan Itaipu (1971–1984)"
        chips={[
          { label: "PANJANG", value: "7,9 KM", color: "#38bdf8" },
          { label: "TINGGI", value: "196 Meter", color: "#facc15" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 2: Saluran Pengelak 2 km Sedalam 90m Menembus Basalt                */
/* -------------------------------------------------------------------------- */
const Scene2DiversionChannel: React.FC = () => {
  const frame = useCurrentFrame();
  const flow = (frame * 14) % 240;

  return (
    <AbsoluteFill>
      <LivingBackdrop preset="outdoor_day" />
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Batuan Basalt Keras */}
        <rect x={140} y={820} width={800} height={460} rx={12} fill="#57534e" stroke="#a8a29e" strokeWidth={4} />
        {/* Saluran Pengelak 2 km x 90 m */}
        <path
          d="M 140 1050 Q 540 940 940 1050"
          fill="none"
          stroke="#0284c7"
          strokeWidth={64}
        />
        <path
          d="M 140 1050 Q 540 940 940 1050"
          fill="none"
          stroke="#38bdf8"
          strokeWidth={16}
          strokeDasharray="28 18"
          strokeDashoffset={-flow}
        />

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="REKAYASA SUNGAI"
        title="Saluran Pengelak Sungai Parana"
        chips={[
          { label: "PANJANG", value: "2 KM • Dalam 90 m", color: "#38bdf8" },
          { label: "BATUAN", value: "Menembus Basalt Keras" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 3: 12,3 Juta m³ Beton Berongga (Hollow Gravity Dam)                  */
/* -------------------------------------------------------------------------- */
const Scene3HollowGravityDam: React.FC = () => {
  return (
    <AbsoluteFill>
      <LivingBackdrop preset="outdoor_day" />
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Penampang Beton Berongga (Hollow Gravity Dam) */}
        <polygon
          points="420,800 540,800 760,1360 320,1360"
          fill="#94a3b8"
          stroke="#facc15"
          strokeWidth={5}
        />
        <polygon
          points="470,1040 530,1040 600,1360 400,1360"
          fill="#0f172a"
          stroke="#38bdf8"
          strokeWidth={4}
        />
        <text x={500} y={1260} textAnchor="middle" fill="#38bdf8" fontSize={26} fontWeight="bold">
          RONGGA
        </text>

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <div style={{ position: "absolute", left: 130, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="STRUKTUR HEMAT SEMEN"
        title="12,3 Juta m³ Beton Berongga"
        chips={[
          { label: "DESAIN", value: "Hollow Gravity Dam", color: "#facc15" },
          { label: "EFISIENSI", value: "Hemat Jutaan Ton Semen" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 4: 20 Turbin Raksasa Setara 2x Air Terjun Niagara                    */
/* -------------------------------------------------------------------------- */
const Scene4GiantTurbines: React.FC = () => {
  const frame = useCurrentFrame();
  const spin = (frame * 10) % 360;

  return (
    <AbsoluteFill>
      <LivingBackdrop preset="maritime_coast" />
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Turbin Raksasa Berputar */}
        <g transform={`translate(540, 1020) rotate(${spin})`}>
          <circle cx={0} cy={0} r={180} fill="#1e293b" stroke="#facc15" strokeWidth={10} />
          {[0, 45, 90, 135].map((deg, idx) => (
            <line
              key={idx}
              x1={-160}
              y1={0}
              x2={160}
              y2={0}
              stroke="#38bdf8"
              strokeWidth={18}
              transform={`rotate(${deg})`}
            />
          ))}
        </g>

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="PEMBANGKIT RAKSASA"
        title="20 Turbin Hidrolik Itaipu"
        chips={[
          { label: "DEBIT AIR", value: "2x Air Terjun Niagara", color: "#38bdf8" },
          { label: "ENERGI", value: "Terangi Jutaan Rumah" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 5: Penutup & Ikon Energi Bersih Dunia                                */
/* -------------------------------------------------------------------------- */
const Scene5CleanEnergyLandmark: React.FC = () => {
  return (
    <AbsoluteFill>
      <LivingBackdrop preset="outdoor_sunset" />
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <ItaipuDamSvg />
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="ENERGI BERSIH DUNIA"
        title="Keajaiban Teknik Sipil Modern"
        chips={[
          { label: "LOKASI", value: "Sungai Parana" },
          { label: "MILIK", value: "Brasil & Paraguay", color: "#facc15" },
        ]}
      />
    </AbsoluteFill>
  );
};
