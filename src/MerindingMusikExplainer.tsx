import React from "react";
import { Sequence } from "remotion";
import {
  DedaunCamera,
  DedaunCharacter,
  DedaunCorkboard,
  DedaunForegroundDesk,
  DedaunPinnedNote,
  DedaunSceneShell,
  DedaunStamp,
  LivingBackdrop,
  SceneSfxCue,
} from "./components/dedaun";
import subtitlesData from "../content/merinding-musik/subtitles.json";

export const DURATION_IN_FRAMES = 1320;

export const MerindingMusikExplainer: React.FC = () => {

  const S1_START = 0;
  const S1_DUR = 361;
  const S2_START = 361;
  const S2_DUR = 225;
  const S3_START = 586;
  const S3_DUR = 416;
  const S4_START = 1002;
  const S4_DUR = DURATION_IN_FRAMES - S4_START;

  return (
    <DedaunSceneShell
      narrationFile="audio/merinding_musik_narasi.mp3"
      subtitleWords={subtitlesData}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="NEUROSAINS • MUSIK"
      badgeTitle="KENAPA MERINDING SAAT MUSIK?"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 20} sfx="stamp" />
          <SceneSfxCue from={S4_START + 25} sfx="stamp" />
        </>
      }
    >
      {/* SCENE 1: Kamar Hangat + Mendengar Musik */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <DedaunCamera durationInFrames={S1_DUR} zoomStart={1.0} zoomEnd={1.07} panYStart={0} panYEnd={-18}>
          <LivingBackdrop preset="indoor_room" />
          <div style={{ position: "absolute", left: 360, top: 945 }}>
            <DedaunCharacter role="sarjana" scale={0.95} action="talk" />
          </div>
          <DedaunForegroundDesk x={120} width={840} tableY={1435} />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            {/* Speaker / Pemutar Musik di meja */}
            <rect x={250} y={1345} width={74} height={90} rx={10} fill="#1E293B" stroke="#475569" strokeWidth={3} />
            <circle cx={287} cy={1395} r={20} fill="#38BDF8" opacity={0.85} />
            {/* Not musik melayang */}
            <text x={350} y={1280} fill="#F59E0B" fontSize={44} fontWeight="bold">♪</text>
            <text x={410} y={1210} fill="#38BDF8" fontSize={52} fontWeight="bold">♫</text>
          </svg>
        </DedaunCamera>
      </Sequence>

      {/* SCENE 2: Getaran Halus & Bulu Kuduk Berdiri (Suasana Malam/Redup) */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <DedaunCamera durationInFrames={S2_DUR} zoomStart={1.03} zoomEnd={1.1} panXStart={-10} panXEnd={10}>
          <LivingBackdrop preset="indoor_night" />
          <div style={{ position: "absolute", left: 360, top: 945 }}>
            <DedaunCharacter role="sarjana" scale={0.95} action="shocked" />
          </div>
          <DedaunForegroundDesk x={120} width={840} tableY={1435} />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            {/* Gelombang chills di sekitar bahu & lengan */}
            {[1, 2, 3].map((r) => (
              <circle
                key={r}
                cx={540}
                cy={1150}
                r={70 + r * 42}
                fill="none"
                stroke="#38BDF8"
                strokeWidth={4}
                strokeDasharray="10 8"
                opacity={0.75}
              />
            ))}
          </svg>
        </DedaunCamera>
      </Sequence>

      {/* SCENE 3: Penjelasan Frisson, Dopamin & Piloerection (Corkboard Tanpa Karakter) */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <DedaunCamera durationInFrames={S3_DUR} zoomStart={1.0} zoomEnd={1.07}>
          <DedaunCorkboard>
            <DedaunPinnedNote
              x={150}
              y={470}
              w={350}
              h={280}
              rotate={-2}
              pinColor="#EF4444"
              title="FENOMENA"
              value="FRISSON"
              valueColor="#0284C7"
            />
            <DedaunPinnedNote
              x={560}
              y={480}
              w={370}
              h={280}
              rotate={2}
              pinColor="#0EA5E9"
              title="HORMON"
              value="DOPAMIN"
              valueColor="#D97706"
            />
            <DedaunPinnedNote
              x={230}
              y={810}
              w={620}
              h={280}
              rotate={-1}
              pinColor="#F59E0B"
              title="REFLEKS PURBA KULIT"
              value="PILOERECTION"
              valueColor="#0F172A"
            />
            <DedaunStamp x={740} y={1060} text="CHILLS!" color="#DC2626" rotate={-10} />
          </DedaunCorkboard>
        </DedaunCamera>
      </Sequence>

      {/* SCENE 4: Kepekaan Emosional Tinggi */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <DedaunCamera durationInFrames={S4_DUR} zoomStart={1.02} zoomEnd={1.08}>
          <LivingBackdrop preset="indoor_room" />
          <div style={{ position: "absolute", left: 360, top: 945 }}>
            <DedaunCharacter role="sarjana" scale={0.95} action="proud" />
          </div>
          <DedaunForegroundDesk x={120} width={840} tableY={1435} />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            <g transform="translate(540, 900)">
              <path
                d="M 0 35 C -45 -10, -80 35, 0 85 C 80 35, 45 -10, 0 35 Z"
                fill="#F43F5E"
                opacity={0.95}
              />
            </g>
          </svg>
        </DedaunCamera>
      </Sequence>
    </DedaunSceneShell>
  );
};
