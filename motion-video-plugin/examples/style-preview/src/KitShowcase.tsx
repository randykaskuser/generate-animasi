import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import defaults from "../../../style-library/default-tokens.json";
import { CineScene, FilmGrain, MOODS } from "./kit/cinema/Cinema";
import type { MoodId } from "./kit/cinema/Cinema";
import { bundledFamilies, loadTokenFonts } from "./kit/fonts/Fonts";
import { seriesFrames, specOverlapFrames, specTransition, transitionFrames } from "./kit/transitions/Transitions";
import type { SpecTransition } from "./kit/transitions/Transitions";

// The showcase reads the library defaults and adds the two families the channels use on top of them.
const tokens: Record<string, string | number> = {
  ...defaults.tokens,
  "type.family.display": "Nunito, system-ui, sans-serif",
  "type.family.arabic": "Noto Naskh Arabic, serif",
};
loadTokenFonts(tokens);

const color = (key: string) => String(tokens[key]);
const family = (key: string) => String(tokens[key]);
const safe = { top: Number(tokens["space.safe.top"]), bottom: Number(tokens["space.safe.bottom"]), side: Number(tokens["space.safe.side"]) + 30 };

export const SCENE_FRAMES = 75;
const overlap = transitionFrames(tokens);
// Written the way production-spec.json writes `scene.transition`, then built by the kit.
const specCuts: SpecTransition[] = [
  { type: "whip", direction: "left" },
  { type: "iris", origin: [0.5, 0.42] },
  { type: "match-zoom", origin: [0.5, 0.5] },
  { type: "light-leak", seed: 3 },
];
const cuts = specCuts.map((cut) => specTransition(cut, tokens));
export const SHOWCASE_FRAMES = seriesFrames(new Array(5).fill(SCENE_FRAMES), [specOverlapFrames(specCuts, tokens)]);

/** Frames worth a still: one per scene at rest, one in the middle of each cut. */
export const STILLS = (() => {
  const step = SCENE_FRAMES - overlap;
  return {
    fonts: 40,
    // The whip curve is fastest at the start, so its blur peaks two frames in.
    whip: step + 2,
    moods: step + 45,
    iris: step * 2 - 1 + Math.round(overlap / 2),
    matchZoom: step * 3 - 1 + Math.round(overlap / 2),
    lightLeak: step * 3 + SCENE_FRAMES,
  };
})();

const Frame: React.FC<{ eyebrow: string; background: string; children: React.ReactNode }> = ({ eyebrow, background, children }) => (
  <AbsoluteFill style={{ background, color: color("color.text.primary"), fontFamily: family("type.family.body") }}>
    <div style={{ position: "absolute", top: safe.top, left: safe.side, right: safe.side, bottom: safe.bottom, display: "flex", flexDirection: "column" }}>
      <div style={{ fontFamily: family("type.family.mono"), fontSize: 26, letterSpacing: 5, color: color("color.accent.primary") }}>{eyebrow}</div>
      {children}
    </div>
  </AbsoluteFill>
);

const weights = [300, 500, 700, 900];

const FontScene: React.FC = () => (
  <Frame eyebrow="MOTION KIT / BUNDLED FONTS" background={color("color.background.primary")}>
    <div style={{ fontFamily: family("type.family.display"), fontWeight: 900, fontSize: 104, lineHeight: 1.02, marginTop: 26 }}>Huruf yang sama di semua mesin</div>
    <div style={{ display: "flex", gap: 26, marginTop: 34, fontFamily: family("type.family.display"), fontSize: 46 }}>
      {weights.map((weight) => (
        <span key={weight} style={{ fontWeight: weight }}>Nunito {weight}</span>
      ))}
    </div>
    <div style={{ marginTop: 46, fontSize: 50, fontWeight: 700 }}>Inter untuk teks isi</div>
    <div style={{ fontSize: 34, color: color("color.text.secondary"), marginTop: 10, lineHeight: 1.35 }}>
      Transliterasi tetap utuh: Ṣaḥīḥ al-Bukhārī, ʿĀʾishah, Ḥudhayfah.
    </div>
    <div dir="rtl" style={{ fontFamily: family("type.family.arabic"), fontSize: 96, lineHeight: 1.7, marginTop: 40, color: color("color.accent.secondary") }}>
      إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ
    </div>
    <div style={{ fontFamily: family("type.family.mono"), fontSize: 32, marginTop: 30, color: color("color.text.secondary") }}>
      frames = Math.ceil(seconds * fps)
    </div>
    <div style={{ marginTop: "auto", fontSize: 26, color: color("color.text.secondary") }}>{bundledFamilies().join("  ·  ")}</div>
  </Frame>
);

/** One small landscape, graded by a mood. Colours are neutral on purpose so the grade is what you see. */
const MoodStrip: React.FC<{ mood: MoodId; note: string }> = ({ mood, note }) => (
  <div style={{ position: "relative", flex: 1, borderRadius: Number(tokens["space.panel.radius"]), overflow: "hidden" }}>
    <CineScene keys={[{ at: 0, cx: 540, cy: 960, zoom: 1 }]} lighting={{ mood }}>
      <AbsoluteFill style={{ background: "linear-gradient(#56606C 0%, #8B8F92 58%, #4A473F 58%, #2F2D28 100%)" }}>
        <div style={{ position: "absolute", left: "8%", bottom: "42%", width: "26%", height: "34%", background: "#8C7E69" }} />
        <div style={{ position: "absolute", left: "5%", bottom: "74%", width: "32%", height: "10%", background: "#6B3F31" }} />
        <div style={{ position: "absolute", left: "12%", bottom: "52%", width: "8%", height: "14%", background: "#F2B354" }} />
        <div style={{ position: "absolute", left: "23%", bottom: "42%", width: "7%", height: "18%", background: "#2A211C" }} />
        <div style={{ position: "absolute", left: "58%", bottom: "42%", width: "3%", height: "40%", background: "#3A2D22" }} />
        <div style={{ position: "absolute", left: "47%", bottom: "66%", width: "25%", height: "26%", borderRadius: "50%", background: "#3F5A3C" }} />
        <div style={{ position: "absolute", right: "9%", top: "12%", width: 74, height: 74, borderRadius: "50%", background: "#E9E5D6" }} />
      </AbsoluteFill>
    </CineScene>
    <div style={{ position: "absolute", left: 28, bottom: 22, fontFamily: family("type.family.display"), color: color("color.text.primary") }}>
      <div style={{ fontSize: 54, fontWeight: 900 }}>{mood}</div>
      <div style={{ fontSize: 26, fontFamily: family("type.family.mono") }}>
        {note} · sat {MOODS[mood].saturate} · vignette {MOODS[mood].vignette}
      </div>
    </div>
  </div>
);

const MoodScene: React.FC = () => (
  <Frame eyebrow="CINEMA / THREE MUTED MOODS" background={color("color.background.secondary")}>
    <div style={{ display: "flex", flexDirection: "column", gap: 22, flex: 1, marginTop: 26 }}>
      <MoodStrip mood="malam" note="cold moonlit night" />
      <MoodStrip mood="subuh" note="first light, grey-blue" />
      <MoodStrip mood="senja" note="dusty late afternoon" />
    </div>
  </Frame>
);

/** One cut from the spec, as the TransitionSeries child it needs. */
const cutElement = (index: number) => {
  const cut = cuts[index];
  if (!cut) return null;
  return cut.kind === "transition" ? (
    <TransitionSeries.Transition presentation={cut.presentation} timing={cut.timing} />
  ) : (
    <TransitionSeries.Overlay durationInFrames={cut.frames}>{cut.element}</TransitionSeries.Overlay>
  );
};

const Card: React.FC<{ eyebrow: string; title: string; body: string; background: string; dot: string }> = ({ eyebrow, title, body, background, dot }) => {
  const frame = useCurrentFrame();
  const rise = interpolate(frame, [0, Number(tokens["motion.duration.normalFrames"])], [30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Frame eyebrow={eyebrow} background={background}>
      {/* The dot sits at the frame centre in both cards, so match-zoom has an object to push through. */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 240, height: 240, borderRadius: "50%", background: dot }} />
      </AbsoluteFill>
      <div style={{ fontFamily: family("type.family.display"), fontWeight: 900, fontSize: 110, lineHeight: 1.04, marginTop: 26, translate: `0 ${rise}px` }}>{title}</div>
      <div style={{ marginTop: "auto", fontSize: 36, lineHeight: 1.35, color: color("color.text.primary") }}>{body}</div>
    </Frame>
  );
};

export const KitShowcase: React.FC = () => (
  <AbsoluteFill style={{ background: color("color.background.primary") }}>
    <TransitionSeries>
      <TransitionSeries.Sequence name="Fonts" durationInFrames={SCENE_FRAMES}>
        <FontScene />
      </TransitionSeries.Sequence>
      {cutElement(0)}
      <TransitionSeries.Sequence name="Moods" durationInFrames={SCENE_FRAMES}>
        <MoodScene />
      </TransitionSeries.Sequence>
      {cutElement(1)}
      <TransitionSeries.Sequence name="Iris" durationInFrames={SCENE_FRAMES}>
        <Card eyebrow="TRANSITION / IRIS" title="Buka dari satu titik" body="Untuk reveal: adegan baru terbuka dari benda yang sedang dibicarakan." background="#12324A" dot={color("color.data.series.1")} />
      </TransitionSeries.Sequence>
      {cutElement(2)}
      <TransitionSeries.Sequence name="Match zoom" durationInFrames={SCENE_FRAMES}>
        <Card eyebrow="TRANSITION / MATCH ZOOM" title="Tembus lewat benda" body="Kamera masuk ke benda yang sama di dua adegan." background="#3A1F4A" dot={color("color.data.series.4")} />
      </TransitionSeries.Sequence>
      {cutElement(3)}
      <TransitionSeries.Sequence name="Light leak" durationInFrames={SCENE_FRAMES}>
        <Card eyebrow="OVERLAY / LIGHT LEAK" title="Cahaya lewat di potongan" body="Tidak memendekkan timeline: aman untuk durasi yang dihitung dari audio." background="#1F3A2C" dot={color("color.data.series.3")} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <FilmGrain amount={0.04} />
  </AbsoluteFill>
);
