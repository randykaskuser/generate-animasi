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
  LivingBackdrop,
  SceneSfxCue,
  Stickman,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
} from "./components/timeforge";
import subtitlesData from "../content/chichen-itza/subtitles.json";

export const DURATION_IN_FRAMES = 1320;

const ElCastilloPyramid: React.FC<{
  equinoxProgress?: number;
  highlightSteps?: boolean;
  acousticWave?: number;
}> = ({ equinoxProgress = 0, highlightSteps = false, acousticWave = 0 }) => {
  // 9 stepped limestone tiers from Y=1600 up to Y=840
  const tiers = Array.from({ length: 9 }, (_, i) => {
    const w = 780 - i * 62;
    const h = 76;
    const x = 540 - w / 2;
    const y = 1600 - (i + 1) * h;
    return { x, y, w, h, i };
  });

  // 7 illuminated triangles along the left balustrade during equinox
  const serpentTriangles = Array.from({ length: 7 }, (_, i) => {
    const t = i / 6;
    const bx = 468 - t * 145;
    const by = 920 + t * 650;
    const visible = equinoxProgress > i * 0.12 ? Math.min(1, (equinoxProgress - i * 0.12) * 3) : 0;
    return { bx, by, visible, i };
  });

  return (
    <g>
      {/* Distant Yucatán jungle canopy silhouettes */}
      <path
        d="M0 1700 Q90 1560 180 1640 Q270 1520 360 1630 Q720 1540 820 1640 Q940 1510 1080 1630 L1080 1710 L0 1710 Z"
        fill="#2E5A36"
        opacity={0.85}
      />
      <path
        d="M0 1710 Q70 1600 150 1670 Q240 1580 310 1680 L310 1710 Z"
        fill="#1F4226"
      />
      <path
        d="M760 1710 Q850 1590 940 1665 Q1010 1575 1080 1660 L1080 1710 Z"
        fill="#1F4226"
      />

      {/* Pyramid 9 stepped tiers */}
      {tiers.map(({ x, y, w, h, i }) => (
        <g key={i}>
          <rect
            x={x}
            y={y}
            width={w}
            height={h}
            rx={3}
            fill={i % 2 === 0 ? "#D6CBB8" : "#C9BCA6"}
            stroke="#8D7F68"
            strokeWidth={2.5}
          />
          {/* Recessed Maya talud-tablero shadow band */}
          <rect
            x={x + 8}
            y={y + 12}
            width={w - 16}
            height={h - 24}
            fill="none"
            stroke="#A5967E"
            strokeWidth={2}
            opacity={0.7}
          />
          {/* Sunlit right side */}
          <polygon
            points={`${x + w - 28},${y} ${x + w},${y} ${x + w},${y + h} ${x + w - 18},${y + h}`}
            fill="#EAE1D0"
            opacity={0.55}
          />
        </g>
      ))}

      {/* Top Temple of Kukulcán */}
      <rect
        x={448}
        y={828}
        width={184}
        height={88}
        rx={4}
        fill="#DED3C0"
        stroke="#7A6D57"
        strokeWidth={3}
      />
      {/* Temple frieze & doorway */}
      <rect x={442} y={822} width={196} height={18} rx={2} fill="#B8AA92" stroke="#7A6D57" strokeWidth={2.5} />
      <rect x={512} y={856} width={56} height={60} rx={2} fill="#3B3328" />
      <rect x={472} y={862} width={22} height={46} rx={2} fill="#4D4335" />
      <rect x={586} y={862} width={22} height={46} rx={2} fill="#4D4335" />

      {/* Central monumental staircase (91 steps) */}
      <polygon
        points="468,916 612,916 700,1700 380,1700"
        fill={highlightSteps ? "#F3D37A" : "#CFC3AE"}
        stroke="#7A6D57"
        strokeWidth={3}
      />
      {/* Step lines */}
      {Array.from({ length: 28 }, (_, s) => {
        const t = s / 27;
        const y = 924 + t * 770;
        const halfW = 72 + t * 88;
        return (
          <line
            key={s}
            x1={540 - halfW}
            y1={y}
            x2={540 + halfW}
            y2={y}
            stroke={highlightSteps ? "#B45309" : "#8D7F68"}
            strokeWidth={highlightSteps ? 2.5 : 1.6}
            opacity={0.85}
          />
        );
      })}

      {/* Left & Right Balustrades */}
      <polygon points="452,916 472,916 384,1700 356,1700" fill="#B9AC96" stroke="#6E624E" strokeWidth={2.5} />
      <polygon points="608,916 628,916 724,1700 696,1700" fill="#B9AC96" stroke="#6E624E" strokeWidth={2.5} />

      {/* Equinox Kukulcán Serpent Shadow-Light Triangles */}
      {equinoxProgress > 0 &&
        serpentTriangles.map(({ bx, by, visible, i }) => (
          <polygon
            key={i}
            points={`${bx},${by} ${bx + 26},${by + 42} ${bx - 10},${by + 74}`}
            fill="#FDE047"
            opacity={visible * 0.92}
            stroke="#F59E0B"
            strokeWidth={1.5}
          />
        ))}

      {/* Carved Stone Serpent Heads at Staircase Base */}
      <g transform="translate(342, 1658)">
        <rect x={0} y={8} width={46} height={36} rx={8} fill="#A89B84" stroke="#5C5241" strokeWidth={2.5} />
        <circle cx={14} cy={22} r={4} fill="#3B3328" />
        <path d="M4 34 L24 34 L28 42 L8 42 Z" fill="#D6CBB8" />
      </g>
      <g transform="translate(692, 1658)">
        <rect x={0} y={8} width={46} height={36} rx={8} fill="#A89B84" stroke="#5C5241" strokeWidth={2.5} />
        <circle cx={32} cy={22} r={4} fill="#3B3328" />
        <path d="M18 34 L42 34 L38 42 L18 42 Z" fill="#D6CBB8" />
      </g>

      {/* Acoustic Soundwaves & Quetzal Echo */}
      {acousticWave > 0 && (
        <g>
          {[1, 2, 3, 4].map((ring) => {
            const r = ((acousticWave * 280 + ring * 65) % 320) + 25;
            const op = Math.max(0, 1 - r / 340);
            return (
              <circle
                key={ring}
                cx={540}
                cy={1630 - r * 1.15}
                r={r * 0.65}
                fill="none"
                stroke={ring % 2 === 0 ? "#10B981" : "#F59E0B"}
                strokeWidth={4}
                strokeDasharray="10 8"
                opacity={op * 0.85}
              />
            );
          })}
          {/* Stylized Emerald Quetzal Bird Silhouette */}
          <g transform={`translate(540, ${1180 - Math.sin(acousticWave * Math.PI * 2) * 18})`}>
            <ellipse cx={0} cy={0} rx={26} ry={14} fill="#059669" />
            <circle cx={22} cy={-6} r={10} fill="#10B981" />
            <polygon points="31,-6 42,-2 31,2" fill="#F59E0B" />
            <path d="M-20,2 Q-65,30 -90,65 Q-55,35 -14,8 Z" fill="#047857" />
            <path d="M-4,-8 Q-25,-34 -42,-24 Q-20,-10 -8,0 Z" fill="#34D399" />
          </g>
        </g>
      )}
    </g>
  );
};

export const ChichenItzaExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const S1_START = 0;
  const S1_DUR = 309;
  const S2_START = 309;
  const S2_DUR = 348;
  const S3_START = 657;
  const S3_DUR = 321;
  const S4_START = 978;
  const S4_DUR = DURATION_IN_FRAMES - S4_START;

  return (
    <TimeForgeSceneShell
      narrationFile="audio/chichen_itza_narasi.mp3"
      subtitleWords={subtitlesData}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="MEKSIKO • PERADABAN MAYA"
      badgeTitle="CHICHEN ITZA — EL CASTILLO"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 30} sfx="construction" />
          <SceneSfxCue from={S4_START + 150} sfx="stamp" />
        </>
      }
    >
      {/* SCENE 1: El Castillo 30m in Yucatán Jungle */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_day" />
          <svg viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
            <ElCastilloPyramid />
            {/* Limestone plaza ground */}
            <rect x={0} y={1700} width={1080} height={220} fill="#C8BEA8" />
            <line x1={0} y1={1700} x2={1080} y2={1700} stroke="#8D7F68" strokeWidth={4} />
          </svg>
          <div style={{ position: "absolute", left: 160, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <div style={{ position: "absolute", left: 820, top: 1455 }}>
            <Stickman scale={0.15} />
          </div>
          <TimeForgeTopInfoCard
            category="MEKSIKO • ABAD 9–12 M"
            title="Piramida El Castillo"
            chips={[
              { label: "TINGGI", value: "30 Meter", color: "#facc15" },
              { label: "LOKASI", value: "Yucatán, Meksiko" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 2: 365-Day Solar Calendar (4 x 91 + 1 = 365) */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_day" />
          <svg viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
            <ElCastilloPyramid highlightSteps />
            <rect x={0} y={1700} width={1080} height={220} fill="#C8BEA8" />
            <line x1={0} y1={1700} x2={1080} y2={1700} stroke="#8D7F68" strokeWidth={4} />
            {/* Formula Callout Pill */}
            <g transform="translate(270, 560)">
              <rect x={0} y={0} width={540} height={82} rx={41} fill="#1E293B" opacity={0.92} stroke="#F59E0B" strokeWidth={3} />
              <text
                x={270}
                y={52}
                textAnchor="middle"
                fill="#FDE047"
                fontSize={34}
                fontWeight="bold"
                fontFamily="sans-serif"
              >
                4 × 91 Tangga + 1 Puncak = 365 Hari
              </text>
            </g>
          </svg>
          <div style={{ position: "absolute", left: 190, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <div style={{ position: "absolute", left: 780, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <TimeForgeTopInfoCard
            category="KALENDER MATAHARI"
            title="365 Hari dalam Batu"
            chips={[
              { label: "TANGGA", value: "4 × 91 = 364", color: "#facc15" },
              { label: "PUNCAK", value: "+1 Pelataran = 365" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 3: Equinox Shadow of Kukulcán */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_sunset" />
          <svg viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
            {(() => {
              const localF = Math.max(0, frame - S3_START);
              const eqProg = interpolate(localF, [20, 260], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return <ElCastilloPyramid equinoxProgress={eqProg} />;
            })()}
            <rect x={0} y={1700} width={1080} height={220} fill="#9C8E78" />
            <line x1={0} y1={1700} x2={1080} y2={1700} stroke="#6E624E" strokeWidth={4} />
          </svg>
          <div style={{ position: "absolute", left: 180, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <TimeForgeTopInfoCard
            category="REKAYASA ASTRONOMI"
            title="Ular Berbulu Kukulcán"
            chips={[
              { label: "MOMEN", value: "Ekuinoks", color: "#facc15" },
              { label: "ILUSI", value: "Bayangan Merayap" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 4: Acoustic Quetzal Chirp */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_day" />
          <svg viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
            {(() => {
              const localF = Math.max(0, frame - S4_START);
              const wave = spring({
                frame: Math.max(0, localF - 35),
                fps,
                config: { damping: 14, stiffness: 40 },
              });
              return <ElCastilloPyramid acousticWave={wave} />;
            })()}
            <rect x={0} y={1700} width={1080} height={220} fill="#C8BEA8" />
            <line x1={0} y1={1700} x2={1080} y2={1700} stroke="#8D7F68" strokeWidth={4} />
          </svg>
          <div style={{ position: "absolute", left: 480, top: 1455 }}>
            <Stickman scale={0.17} />
          </div>
          <div style={{ position: "absolute", left: 200, top: 1455 }}>
            <Stickman scale={0.15} />
          </div>
          <div style={{ position: "absolute", left: 780, top: 1455 }}>
            <Stickman scale={0.15} />
          </div>
          <TimeForgeTopInfoCard
            category="AKUSTIK STRUKTUR"
            title="Gema Kicauan Quetzal"
            chips={[
              { label: "SUMBER", value: "Tepuk Tangan", color: "#34d399" },
              { label: "PANTULAN", value: "Kicauan Quetzal" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>
    </TimeForgeSceneShell>
  );
};
