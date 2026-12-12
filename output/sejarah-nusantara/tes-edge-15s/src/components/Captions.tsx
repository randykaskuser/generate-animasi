import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import words from "../../public/audio/narration-words.json";
import spec from "../../.motion/production-spec.json";
import { getTheme } from "../theme";

interface CaptionGroup {
  text: string;
  start: number;
  end: number;
}

const { maxWordsPerGroup, mergeWordsUpToChars, centerY, replacements } = spec.captions;

const clean = (word: string) => word.replace(/[.,?!"'“”]/g, "");
const endsSentence = (word: string) => /[.,?!]["']?$/.test(word);

const matchReplacement = (index: number) =>
  replacements.find((item) => item.words.every((word, offset) => clean(words[index + offset]?.text ?? "").toLowerCase() === word));

const buildGroups = (): CaptionGroup[] => {
  const groups: CaptionGroup[] = [];
  let index = 0;
  while (index < words.length) {
    const first = words[index];
    const replacement = matchReplacement(index);
    if (replacement) {
      groups.push({ text: replacement.text, start: first.start, end: words[index + replacement.words.length - 1].end });
      index += replacement.words.length;
      continue;
    }
    const next = words[index + 1];
    const merge =
      maxWordsPerGroup > 1 &&
      next !== undefined &&
      !matchReplacement(index + 1) &&
      clean(first.text).length <= mergeWordsUpToChars &&
      !endsSentence(first.text);
    const last = merge ? next : first;
    groups.push({
      text: merge ? `${clean(first.text)} ${clean(next.text)}` : clean(first.text),
      start: first.start,
      end: last.end,
    });
    index += merge ? 2 : 1;
  }
  return groups;
};

const GROUPS = buildGroups();
const HOLD_AFTER_WORD_SECONDS = 0.35;
const theme = getTheme("warm");

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seconds = frame / fps;
  const active = [...GROUPS].reverse().find((group) => group.start <= seconds);
  if (!active || seconds > active.end + HOLD_AFTER_WORD_SECONDS) {
    return null;
  }
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: centerY,
        translate: "0 -50%",
        textAlign: "center",
        fontFamily: theme.fontDisplay,
        fontWeight: 900,
        fontSize: theme.sizeCaption,
        color: theme.text,
        WebkitTextStroke: `10px ${theme.panel}`,
        paintOrder: "stroke fill",
      }}
    >
      {active.text}
    </div>
  );
};
