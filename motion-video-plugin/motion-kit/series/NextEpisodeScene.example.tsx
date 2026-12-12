import React from "react";
import { AbsoluteFill } from "remotion";
import { Layer } from "../components/Camera";
import { NextEpisodeCard } from "../components/NextEpisodeCard";
import stages from "../components/mudik-stages.json";
import { Sky } from "../art/Scenery";
import words from "../../public/audio/narration-words.json";
import spec from "../../.motion/production-spec.json";
import { getTheme } from "../theme";
import { scene } from "../world";

const S = scene("S08_Tahap");
const light = S.light;
const theme = getTheme(light);

// Closing scene for a stage series. The stage line (here "Kok bisa, nomor N. Berikutnya: …",
// last episode "Sepuluh dari sepuluh. …") is found by text, so the card stays on its words after a re-recording.
// Change the three test words to the series' own stage line.
const norm = (i: number) => (words[i]?.text ?? "").toLowerCase().replace(/[^a-z]/g, "");
const lastIndex = (test: (i: number) => boolean) => {
  for (let i = words.length - 1; i >= 0; i--) if (test(i)) return i;
  throw new Error("Closing words not found in narration-words.json");
};
const checkWord = spec.series.nextId
  ? lastIndex((i) => norm(i) === "kok" && norm(i + 1) === "bisa" && norm(i + 2) === "nomor")
  : lastIndex((i) => norm(i) === "sepuluh" && norm(i + 1) === "dari");
const nextWord = spec.series.nextId ? lastIndex((i) => norm(i) === "berikutnya") : undefined;

/** Closing card: finished episodes ticked, the next one glowing (shared design, see NextEpisodeCard). */
export const S08_Tahap: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" preserveAspectRatio="none">
        <Sky light={light} horizon={1920} id="s08-sky" />
      </svg>
    </AbsoluteFill>
    <Layer keys={S.keys}>
      <NextEpisodeCard
        stages={stages.stages}
        currentId={spec.series.currentId}
        nextId={spec.series.nextId}
        nextTitle={spec.series.nextTitle}
        startFrame={4}
        checkAt={S.at(checkWord)}
        nextAt={nextWord === undefined ? undefined : S.at(nextWord)}
        fontFamily={theme.fontDisplay}
        panelColor={theme.panel}
        accentColor={theme.accent}
        textColor={theme.text}
        mutedColor={theme.textSoft}
        groundColor={theme.ground}
        outlineColor={theme.outline}
      />
    </Layer>
  </AbsoluteFill>
);
