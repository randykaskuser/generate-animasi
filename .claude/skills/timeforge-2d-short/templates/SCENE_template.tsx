/**
 * LOCKED MASTER TEMPLATE — GAYA TIMEFORGE (THE ARCHITALES)
 * Copy scaffold ini setiap membuat video TimeForge baru agar BGM, SFX, CoverBadge,
 * Watermark ("The Architales"), skala Stickman (0.12–0.22), simulasi fisika nyata
 * (gempa/runtuh menara keluar ala TajMahal), & Anti-PowerPoint selalu konsisten.
 */
import React from "react";
import {
  Series,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  computeSeismicSimulation,
  SceneSfxCue,
  SeismicFaultWave,
  SpeedLines,
  Stickman,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
  VehicleSfxCue,
  WordCue,
} from "../../../src/components/timeforge";
import kineticSubtitlesData from "../../../content/<slug>/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 1950; // Ganti dengan durationFrames dari subtitles.json

const SUBTITLE_WORDS: WordCue[] = kineticSubtitlesData;

// Contoh Adegan Arsitektur Full-Canvas + Simulasi Fisika Gempa & Menara Jatuh Keluar
const Scene1ContohSimulasiStruktur: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const seismic = computeSeismicSimulation(frame, 180, 380, 2.5, 58);

  return (
    <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden", backgroundColor: "#0f172a" }}>
      <SpeedLines intensity={seismic.active ? 0.24 : 0.12} />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x="0" y="0" width="1080" height="1700" fill={seismic.active ? "#1e1b4b" : "#0f172a"} />

        {/* Bangunan Utama + Menara Samping yang Miring Jatuh Menjauh Keluar Saat Gempa */}
        <g transform={`translate(${seismic.quakeX}, ${seismic.quakeY})`}>
          {/* Struktur Inti di Tengah (Tetap Selamat) */}
          <rect x="340" y="1020" width="400" height="680" fill="#f8fafc" stroke="#0f172a" strokeWidth="5" />
          <path d="M 410 1020 Q 540 810 670 1020 Z" fill="#e2e8f0" stroke="#0f172a" strokeWidth="5" />

          {/* Menara Kiri & Kanan Berputar Menjauh Keluar Dari Pusat */}
          <g transform={`translate(215, 1700) rotate(${-seismic.effectiveTiltDeg})`}>
            <rect x="-32" y="-540" width="64" height="540" fill="#f1f5f9" stroke="#0f172a" strokeWidth="4.5" />
          </g>
          <g transform={`translate(865, 1700) rotate(${seismic.effectiveTiltDeg})`}>
            <rect x="-32" y="-540" width="64" height="540" fill="#f1f5f9" stroke="#0f172a" strokeWidth="4.5" />
          </g>
        </g>

        {/* Gelombang Gempa & Kepulan Debu Tumbukan Menara */}
        <SeismicFaultWave
          y={1695}
          frame={frame}
          active={seismic.active}
          dustExpand={seismic.dustExpand}
          dustPositionsX={[85, 995]}
        />

        {/* Pijakan Bawah Ringkas (Y=1700..1920) */}
        <rect x="0" y="1700" width="1080" height="220" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        {/* TimeForgeTopInfoCard WAJIB di lapisan paling depan SVG */}
        <TimeForgeTopInfoCard
          category="ARSITEKTUR & REKAYASA"
          title="JUDUL MONUMEN / STRUKTUR"
          accentColor="#ef4444"
          chips={[
            { label: "TAHUN", value: "ABAD KE-19", color: "#fde047" },
            { label: "TEKNIK", value: "MIRING KELUAR", color: "#38bdf8" },
            { label: "DAMPAK", value: "STRUKTUR SELAMAT ✓", color: "#4ade80" },
          ]}
          popScale={cardPop}
        />
      </svg>

      {/* Karakter Stickman Proporsional (Scale 0.14–0.16, kaki di Y=1745) */}
      {[
        { x: 145, scale: 0.15, accessory: "hard_hat" as const, flipX: false, pose: "point_forward" as const },
        { x: 935, scale: 0.15, accessory: "turban" as const, flipX: true, pose: "proud" as const },
      ].map((p, idx) => (
        <div
          key={`tf-p-${idx}`}
          style={{
            position: "absolute",
            left: p.x - 500 * p.scale,
            top: 1745 - 1460 * p.scale,
          }}
        >
          <Stickman
            scale={p.scale}
            flipX={p.flipX}
            pose={p.pose}
            accessory={p.accessory}
            face={seismic.active ? "shocked" : "confident"}
          />
        </div>
      ))}
    </div>
  );
};

export const TemplateTimeForgeExplainer: React.FC = () => {
  return (
    <TimeForgeSceneShell
      narrationFile="audio/<slug>_narasi.mp3"
      subtitleWords={SUBTITLE_WORDS}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="KEAJAIBAN ARSITEKTUR"
      badgeTitle="JUDUL HOOK SINGKAT!"
      sfxLayer={
        <>
          {/* Sinkronkan SFX gempa, konstruksi, atau kendaraan melintas */}
          <SceneSfxCue from={180} durationInFrames={105} sfx="earthquake" volume={0.55} />
          <VehicleSfxCue from={60} durationInFrames={84} kind="car_pass" volume={0.34} />
        </>
      }
    >
      <Series>
        <Series.Sequence durationInFrames={DURATION_IN_FRAMES}>
          <Scene1ContohSimulasiStruktur />
        </Series.Sequence>
      </Series>
    </TimeForgeSceneShell>
  );
};
