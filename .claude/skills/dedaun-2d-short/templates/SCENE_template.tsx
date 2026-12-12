/**
 * LOCKED MASTER TEMPLATE — GAYA DEDAUN (NEGERI DONGENG)
 * Copy scaffold ini setiap membuat video Dedaun baru agar BGM, SFX, CoverBadge,
 * Watermark ("Negeri Dongeng"), Z-order meja (Natural Occlusion), & Anti-PowerPoint
 * Full-Canvas Living Scene selalu seragam dan tidak berubah-ubah.
 */
import React from "react";
import {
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
} from "../../../src/components/dedaun";
import subtitlesData from "../../../content/<slug>/subtitles.json";

export const DURATION_IN_FRAMES = 1950; // Ganti dengan durationFrames dari subtitles.json
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// Contoh Adegan Dunia Nyata Penuh (Full-Canvas Living Scene + Natural Occlusion + Kendaraan Maju)
const Scene1ContohHidup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14 },
  });
  const busX = interpolate(frame, [0, 360], [-360, 1140]);
  const wheelRot = frame * 13;

  return (
    <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden", backgroundColor: "#fef3c7" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* 1. Latar dunia nyata penuh (langit, bangunan/pohon, trotoar Y=1480, jalan Y=1560) */}
        <rect x="0" y="0" width="1080" height="1480" fill="#fde68a" />
        <rect x="0" y="1480" width="1080" height="80" fill="#cbd5e1" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1560" width="1080" height="360" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1740" x2="1080" y2="1740" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" />

        {/* 2. DedaunTopInfoCard WAJIB di akhir SVG latar agar tidak tertindih objek */}
        <DedaunTopInfoCard
          title="🌅 JUDUL ADEGAN KONTEKSTUAL"
          line1="Baris informasi ringkas pertama di kartu atas"
          line2="Baris informasi kedua yang menegaskan inti situasi adegan."
          popScale={cardPop}
        />
      </svg>

      {/* 3. Karakter berdiri di trotoar (top=1105 -> kaki di 1545) */}
      <div style={{ position: "absolute", left: 715, top: 1105 }}>
        <DedaunCharacter role="perantau" action="proud" facing="left" scale={0.65} hideProps />
      </div>

      {/* 4. Karakter di belakang meja/lapak (top=1075, scale=0.72 agar pinggang-kaki tertutup tableY=1435) */}
      <div style={{ position: "absolute", left: 235, top: 1075 }}>
        <DedaunCharacter role="ibu_warung" action="laugh" facing="right" scale={0.72} hideProps />
      </div>

      {/* 5. Layer Depan: Meja/Lapak Penutup Kaki + Kendaraan Melaju Maju */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <DedaunForegroundDesk x={115} width={485} tableY={1435}>
          <text x="242" y="130" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fef08a">
            WARUNG / MEJA KERJA
          </text>
        </DedaunForegroundDesk>
        <DedaunForwardBus x={busX} y={1485} wheelRot={wheelRot} bannerText="BUS KOTA MAJU ✓" />
      </svg>
    </div>
  );
};

export const TemplateDedaunExplainer: React.FC = () => {
  return (
    <DedaunSceneShell
      narrationFile="audio/<slug>_narasi.mp3"
      subtitleWords={SUBTITLE_WORDS}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="KATEGORI VIDEO"
      badgeTitle="JUDUL HOOK SINGKAT!"
      sfxLayer={
        <>
          {/* Sinkronkan SFX kendaraan saat melintas & SFX stempel/hujan sesuai aksi */}
          <VehicleSfxCue from={110} durationInFrames={84} kind="car_pass" volume={0.36} />
          <SceneSfxCue from={220} durationInFrames={30} sfx="stamp" volume={0.42} />
        </>
      }
    >
      <Series>
        <Series.Sequence durationInFrames={DURATION_IN_FRAMES}>
          <Scene1ContohHidup />
        </Series.Sequence>
      </Series>
    </DedaunSceneShell>
  );
};
