import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {
  LivingBackdrop,
  SceneSfxCue,
  Stickman,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
} from "./components/timeforge";
import subtitlesData from "../content/falkirk-wheel/subtitles.json";

export const DURATION_IN_FRAMES = 1585;

const FalkirkWheelSvg: React.FC<{
  rotationDeg?: number;
  showArchimedes?: boolean;
}> = ({ rotationDeg = 0, showArchimedes = false }) => {
  const cx = 540;
  const cy = 1180;
  const armLen = 210;

  return (
    <g>
      {/* Upper Aqueduct (Union Canal, +24m) */}
      <rect x={680} y={945} width={400} height={44} fill="#94A3B8" stroke="#475569" strokeWidth={3} />
      <rect x={680} y={935} width={400} height={14} fill="#38BDF8" opacity={0.85} />
      {/* Aqueduct piers */}
      <rect x={760} y={989} width={28} height={711} fill="#64748B" />
      <rect x={940} y={989} width={28} height={711} fill="#64748B" />

      {/* Lower Canal Basin (Forth & Clyde Canal) */}
      <rect x={0} y={1440} width={1080} height={260} fill="#0284C7" opacity={0.85} />
      <rect x={0} y={1700} width={1080} height={220} fill="#334155" />
      <line x1={0} y1={1700} x2={1080} y2={1700} stroke="#94A3B8" strokeWidth={4} />

      {/* Central Concrete Support Pedestal */}
      <rect x={510} y={1180} width={60} height={520} fill="#64748B" stroke="#334155" strokeWidth={3} />

      {/* Rotating 35m Steel Wheel (Celtic-spear inspired arms) */}
      <g transform={`translate(${cx}, ${cy}) rotate(${rotationDeg})`}>
        {/* Outer Ring */}
        <circle cx={0} cy={0} r={armLen} fill="none" stroke="#E2E8F0" strokeWidth={12} opacity={0.45} />
        {/* Two opposing Celtic-spear arms */}
        <path
          d={`M -48 0 L -24 -${armLen} L 24 -${armLen} L 48 0 L 24 ${armLen} L -24 ${armLen} Z`}
          fill="#CBD5E1"
          stroke="#334155"
          strokeWidth={4}
        />
        {/* Central Axle Hub */}
        <circle cx={0} cy={0} r={34} fill="#475569" stroke="#1E293B" strokeWidth={4} />

        {/* Top Gondola Caisson (counter-rotated to stay level) */}
        <g transform={`translate(0, -${armLen}) rotate(${-rotationDeg})`}>
          <rect x={-95} y={-24} width={190} height={48} rx={10} fill="#1E293B" stroke="#F8FAFC" strokeWidth={3} />
          <rect x={-85} y={-14} width={170} height={26} fill="#38BDF8" opacity={0.9} />
          {/* Canal boat inside top gondola */}
          <polygon points="-45,-14 45,-14 35,-28 -35,-28" fill="#DC2626" />
          <rect x={-18} y={-36} width={28} height={10} fill="#F8FAFC" />
        </g>

        {/* Bottom Gondola Caisson (counter-rotated to stay level) */}
        <g transform={`translate(0, ${armLen}) rotate(${-rotationDeg})`}>
          <rect x={-95} y={-24} width={190} height={48} rx={10} fill="#1E293B" stroke="#F8FAFC" strokeWidth={3} />
          <rect x={-85} y={-14} width={170} height={26} fill="#38BDF8" opacity={0.9} />
        </g>
      </g>

      {/* Archimedes Balance Indicator */}
      {showArchimedes && (
        <g transform="translate(540, 660)">
          <rect x={-230} y={-44} width={460} height={88} rx={44} fill="#0F172A" opacity={0.92} stroke="#FACC15" strokeWidth={3} />
          <text
            x={0}
            y={10}
            textAnchor="middle"
            fill="#FDE047"
            fontSize={28}
            fontWeight="bold"
            fontFamily="sans-serif"
          >
            Berat Gondola Atas = Bawah (Archimedes)
          </text>
        </g>
      )}
    </g>
  );
};

export const FalkirkWheelExplainer: React.FC = () => {
  const frame = useCurrentFrame();

  const S1_START = 0;
  const S1_DUR = 428;
  const S2_START = 428;
  const S2_DUR = 276;
  const S3_START = 704;
  const S3_DUR = 467;
  const S4_START = 1171;
  const S4_DUR = DURATION_IN_FRAMES - S4_START;

  return (
    <TimeForgeSceneShell
      narrationFile="audio/falkirk_wheel_narasi.mp3"
      subtitleWords={subtitlesData}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="SKOTLANDIA • FALKIRK"
      badgeTitle="FALKIRK WHEEL (2002)"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 30} sfx="construction" />
          <SceneSfxCue from={S4_START + 30} sfx="stamp" />
        </>
      }
    >
      {/* SCENE 1: Rotating Boat Lift (24m) */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_day" />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            {(() => {
              const rot = interpolate(frame, [20, 380], [0, 90], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return <FalkirkWheelSvg rotationDeg={rot} />;
            })()}
          </svg>
          <div style={{ position: "absolute", left: 160, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <TimeForgeTopInfoCard
            category="SKOTLANDIA • 2002"
            title="Lift Kapal Berputar Pertama"
            chips={[
              { label: "TINGGI", value: "24 Meter", color: "#38bdf8" },
              { label: "KANAL", value: "Forth & Clyde – Union" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 2: Replacing 11 Traditional Locks */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_sunset" />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            <FalkirkWheelSvg rotationDeg={90} />
            <g transform="translate(540, 660)">
              <rect x={-210} y={-44} width={420} height={88} rx={44} fill="#1E293B" opacity={0.92} stroke="#F87171" strokeWidth={3} />
              <text
                x={0}
                y={10}
                textAnchor="middle"
                fill="#FCA5A5"
                fontSize={28}
                fontWeight="bold"
                fontFamily="sans-serif"
              >
                Gantikan 11 Pintu Air (Seharian)
              </text>
            </g>
          </svg>
          <div style={{ position: "absolute", left: 160, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <TimeForgeTopInfoCard
            category="EFISIENSI WAKTU"
            title="Dari Seharian Jadi 5 Menit"
            chips={[
              { label: "LAMA", value: "11 Pintu Air", color: "#f87171" },
              { label: "BARU", value: "1 Putaran Roda" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 3: Archimedes Principle */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_day" />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            <FalkirkWheelSvg rotationDeg={90} showArchimedes />
          </svg>
          <div style={{ position: "absolute", left: 160, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <div style={{ position: "absolute", left: 820, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <TimeForgeTopInfoCard
            category="MEKANIKA FLUIDA"
            title="Hukum Archimedes Sempurna"
            chips={[
              { label: "PRINSIP", value: "Berat Selalu Sama", color: "#facc15" },
              { label: "EFEK", value: "Seimbang Sempurna" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 4: 35m Wheel & 8 Toasters Power */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_day" />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            {(() => {
              const localF = Math.max(0, frame - S4_START);
              const rot = interpolate(localF, [0, S4_DUR], [90, 270], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return <FalkirkWheelSvg rotationDeg={rot} />;
            })()}
          </svg>
          <div style={{ position: "absolute", left: 160, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <TimeForgeTopInfoCard
            category="REKAYASA ENERGI"
            title="Roda 35 Meter, Daya 8 Pemanggang"
            chips={[
              { label: "DIAMETER", value: "35 Meter (180°)", color: "#34d399" },
              { label: "DAYA", value: "Setara 8 Toaster" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>
    </TimeForgeSceneShell>
  );
};
