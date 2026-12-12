import type { Caption } from "@remotion/captions";

export interface NarrationWord {
  text: string;
  start: number;
  end: number;
}

export interface CaptionReplacement {
  words: string[];
  text: string;
}

export interface CaptionOptions {
  maxWordsPerGroup: number;
  mergeWordsUpToChars: number;
  replacements?: CaptionReplacement[];
}

export interface CaptionPage {
  text: string;
  startMs: number;
  endMs: number;
}

const clean = (text: string) => text.replace(/[.,:?!"'“”]/g, "").trim();
const endsSentence = (text: string) => /[.,:?!]["'”]?$/.test(text.trim());

/** Converts `narration-words.json` (seconds) into Remotion's `Caption` format. */
export const wordsToCaptions = (words: NarrationWord[]): Caption[] =>
  words.map((word, index) => ({
    text: index === 0 ? word.text : ` ${word.text}`,
    startMs: Math.round(word.start * 1000),
    endMs: Math.round(word.end * 1000),
    timestampMs: Math.round(((word.start + word.end) / 2) * 1000),
    confidence: null,
  }));

/** Groups captions into pages of 1–2 words, so each spoken word appears exactly once. */
export const buildCaptionPages = (captions: Caption[], options: CaptionOptions): CaptionPage[] => {
  const { maxWordsPerGroup, mergeWordsUpToChars, replacements = [] } = options;
  const findReplacement = (index: number) =>
    replacements.find((item) =>
      item.words.every((word, offset) => clean(captions[index + offset]?.text ?? "").toLowerCase() === word)
    );

  const pages: CaptionPage[] = [];
  let index = 0;
  while (index < captions.length) {
    const first = captions[index];
    const replacement = findReplacement(index);
    if (replacement) {
      pages.push({
        text: replacement.text,
        startMs: first.startMs,
        endMs: captions[index + replacement.words.length - 1].endMs,
      });
      index += replacement.words.length;
      continue;
    }
    const next = captions[index + 1];
    const merge =
      maxWordsPerGroup > 1 &&
      next !== undefined &&
      !findReplacement(index + 1) &&
      clean(first.text).length <= mergeWordsUpToChars &&
      !endsSentence(first.text);
    pages.push({
      text: merge ? `${clean(first.text)} ${clean(next.text)}` : clean(first.text),
      startMs: first.startMs,
      endMs: merge ? next.endMs : first.endMs,
    });
    index += merge ? 2 : 1;
  }
  return pages;
};

/** Returns the page to show at a time, or null during a pause longer than the hold. */
export const findActivePage = (pages: CaptionPage[], timeMs: number, holdAfterWordMs: number): CaptionPage | null => {
  const active = [...pages].reverse().find((page) => page.startMs <= timeMs);
  return active && timeMs <= active.endMs + holdAfterWordMs ? active : null;
};
