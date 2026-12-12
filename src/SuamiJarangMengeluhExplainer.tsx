import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  DedaunCharacter,
  DedaunForegroundDesk,
  DedaunSceneShell,
  LivingBackdrop,
  SceneSfxCue,
} from "./components/dedaun";
import subtitlesData from "../content/suami-jarang-mengeluh/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const SuamiJarangMengeluhExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 452;
  const S2_START = 452;
  const S2_DUR = 470;
  const S3_START = 922;
  const S3_DUR = DURATION_IN_FRAMES - S3_START;

  return (
    <DedaunSceneShell
      narrationFile="audio/suami_jarang_mengeluh_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="PSIKOLOGI PASANGAN"
      badgeTitle="KENAPA SUAMI JARANG MENGELUH CAPEK?"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 20} sfx="stamp" />
          <SceneSfxCue from={S3_START + 20} sfx="stamp" />
        </>
      }
    >
      {/* Scene 1: Cerita — Tetap Berangkat Kerja & Menjawab "Nggak Apa-apa" */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1Story />
      </Sequence>

      {/* Scene 2: Penjelasan — Provider Instinct & Emotional Buffering */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2ProviderInstinct />
      </Sequence>

      {/* Scene 3: Penutup & Interaksi Hangat untuk Pasangan */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3Outro />
      </Sequence>
    </DedaunSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Cerita Sehari-hari di Rumah                                       */
/* -------------------------------------------------------------------------- */
const Scene1Story: React.FC = () => {
  return (
    <AbsoluteFill>
      <LivingBackdrop preset="indoor_room" />
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <text x={540} y={700} textAnchor="middle" fontSize={120}>
          💼
        </text>
      </svg>

      <div style={{ position: "absolute", left: 390, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.72} hideProps />
      </div>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <DedaunForegroundDesk x={100} width={880} tableY={1435} />
      </svg>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 2: Penjelasan — Provider Instinct & Emotional Buffering              */
/* -------------------------------------------------------------------------- */
const Scene2ProviderInstinct: React.FC = () => {
  return (
    <AbsoluteFill>
      <LivingBackdrop preset="outdoor_sunset" />
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <text x={540} y={700} textAnchor="middle" fontSize={120}>
          ⚓
        </text>
      </svg>

      <div style={{ position: "absolute", left: 390, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.72} hideProps />
      </div>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <DedaunForegroundDesk x={100} width={880} tableY={1435} />
      </svg>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 3: Penutup & Interaksi Hangat untuk Pasangan                         */
/* -------------------------------------------------------------------------- */
const Scene3Outro: React.FC = () => {
  return (
    <AbsoluteFill>
      <LivingBackdrop preset="indoor_room" />
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <text x={540} y={700} textAnchor="middle" fontSize={120}>
          🤍
        </text>
      </svg>

      <div style={{ position: "absolute", left: 390, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.72} hideProps />
      </div>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <DedaunForegroundDesk x={100} width={880} tableY={1435} />
      </svg>
    </AbsoluteFill>
  );
};
