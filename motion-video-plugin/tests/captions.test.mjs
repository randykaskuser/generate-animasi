import test from "node:test";
import assert from "node:assert/strict";
import { buildCaptionPages, findActivePage, wordsToCaptions } from "../motion-kit/captions.ts";

const options = { maxWordsPerGroup: 2, mergeWordsUpToChars: 3 };
const narration = (...texts) => wordsToCaptions(texts.map((text, index) => ({ text, start: index, end: index + 0.5 })));

test("converts narration words to Remotion Caption fields in milliseconds", () => {
  const [first, second] = wordsToCaptions([
    { text: "Dia", start: 0, end: 0.163 },
    { text: "turun", start: 0.2, end: 0.4 },
  ]);
  assert.deepEqual(first, { text: "Dia", startMs: 0, endMs: 163, timestampMs: 82, confidence: null });
  assert.equal(second.text, " turun");
});

test("merges a short word with the next and strips punctuation", () => {
  const pages = buildCaptionPages(narration("ke", "dalam", "sumur,"), options);
  assert.deepEqual(pages.map((page) => page.text), ["ke dalam", "sumur"]);
  assert.equal(pages[0].endMs, 1500);
});

test("does not merge across a sentence end", () => {
  const pages = buildCaptionPages(narration("itu.", "Dia"), options);
  assert.deepEqual(pages.map((page) => page.text), ["itu", "Dia"]);
});

test("strips a colon and does not merge across it", () => {
  const pages = buildCaptionPages(narration("ini:", "amal", "menjawab:"), options);
  assert.deepEqual(pages.map((page) => page.text), ["ini", "amal", "menjawab"]);
});

test("keeps every word on one page when grouping is off", () => {
  const pages = buildCaptionPages(narration("ke", "dalam"), { ...options, maxWordsPerGroup: 1 });
  assert.deepEqual(pages.map((page) => page.text), ["ke", "dalam"]);
});

test("applies replacements and keeps their full timing", () => {
  const replacements = [{ words: ["dua", "gelas"], text: "2 gelas" }];
  const pages = buildCaptionPages(narration("minum", "dua", "gelas,"), { ...options, replacements });
  assert.deepEqual(pages.map((page) => page.text), ["minum", "2 gelas"]);
  assert.deepEqual([pages[1].startMs, pages[1].endMs], [1000, 2500]);
});

test("does not merge a short word into the start of a replacement", () => {
  const replacements = [{ words: ["dua", "gelas"], text: "2 gelas" }];
  const pages = buildCaptionPages(narration("itu", "dua", "gelas"), { ...options, replacements });
  assert.deepEqual(pages.map((page) => page.text), ["itu", "2 gelas"]);
});

test("shows a page during its hold and hides it in a longer pause", () => {
  const pages = [{ text: "air", startMs: 1000, endMs: 1500 }];
  assert.equal(findActivePage(pages, 900, 350), null);
  assert.equal(findActivePage(pages, 1800, 350).text, "air");
  assert.equal(findActivePage(pages, 1900, 350), null);
});
