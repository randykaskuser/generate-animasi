import React from "react";
import { Easing, interpolate, spring } from "remotion";
import { curveAt } from "./keyCurve";

// Shared pieces for a one-track 2D look (originally the Amal Harian format in the source repo). Copy this file and cinema/keyCurve.ts (the camera
// curve) to src/components/ and pass
// colours from the theme.

/**
 * Safe area for TikTok and Instagram Reels on 1080x1920.
 * Top 240: account name and Following/For You tabs. Bottom 480: caption, sound and progress bar.
 * Right 150: like, comment and share buttons. Left 80: margin. All text must stay inside it.
 */
export const SAFE = { top: 240, bottom: 480, left: 80, right: 150, width: 1080, height: 1920 } as const;
/** Caption centre: 70% of the height, as in paradox-reveal-formula.md. Its bottom edge stays above 1920 - SAFE.bottom. */
export const CAPTION_CENTER_Y = 1344;

export interface AmalColors {
  gold: string;
  teal: string;
  ink: string;
  panel: string;
  cream: string;
  creamSoft: string;
}

/** 0 to 1 with a small overshoot, starting at frame `at`. */
export const popIn = (frame: number, at: number, fps: number) =>
  spring({ frame: frame - at, fps, config: { damping: 11, stiffness: 170, mass: 0.7 } });

/** 1 to 0 over `len` frames from `from`. */
export const fadeOutAt = (frame: number, from: number, len = 8) =>
  interpolate(frame, [from, from + len], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/** Big number for the hook ("2", "4", "×3"). Show it from frame 0. */
export const BigNumber: React.FC<{ value: string; frame: number; fps: number; at?: number; size?: number; c: AmalColors; font: string }> = ({ value, frame, fps, at = 0, size = 300, c, font }) => {
  const p = popIn(frame, at, fps);
  if (frame < at) return null;
  return (
    <span style={{ display: "inline-block", transform: `scale(${0.4 + 0.6 * p})`, fontFamily: font, fontWeight: 900, fontSize: size, lineHeight: 1, color: c.gold, WebkitTextStroke: `${Math.round(size / 19)}px ${c.ink}`, paintOrder: "stroke fill", textShadow: `0 ${Math.round(size / 21)}px 0 ${c.ink}` }}>
      {value}
    </span>
  );
};

/** Hook lines block: centred in the safe columns, starting at the safe top. */
export const HookBlock: React.FC<{ top?: number; opacity?: number; children: React.ReactNode }> = ({ top = SAFE.top + 10, opacity = 1, children }) => (
  <div style={{ position: "absolute", top, left: SAFE.left, right: SAFE.right, opacity }}>{children}</div>
);

/**
 * One hook line that pops in on its spoken word. `bar` puts it in a dark panel with a gold border:
 * use it once per hook, for the result ("BERAT di timbangan").
 */
export const HookLine: React.FC<{ at: number; frame: number; fps: number; size: number; c: AmalColors; font: string; color?: string; bar?: boolean; children: React.ReactNode }> = ({ at, frame, fps, size, c, font, color, bar, children }) => {
  if (frame < at) return <div style={{ height: size * 1.15 }} />;
  const p = popIn(frame, at, fps);
  return (
    <div style={{ transform: `scale(${0.6 + 0.4 * p}) translateY(${(1 - p) * 30}px)`, opacity: Math.min(1, p * 1.4), display: "flex", justifyContent: "center" }}>
      <span
        style={{
          display: "inline-block", textAlign: "center", maxWidth: "100%",
          fontFamily: font, fontWeight: 900, fontSize: size, lineHeight: 1.1, color: color ?? c.cream,
          background: bar ? c.panel : "transparent", padding: bar ? "6px 30px 12px" : 0, borderRadius: 22,
          border: bar ? `5px solid ${c.gold}` : "none",
          textShadow: bar ? "none" : `0 6px 0 ${c.ink}`, WebkitTextStroke: bar ? 0 : `${Math.round(size / 8)}px ${c.ink}`, paintOrder: "stroke fill",
        }}
      >
        {children}
      </span>
    </div>
  );
};

/** Source chip: "HR. Bukhari 6406 · Muslim 2694". Pops in on the narrator's "riwayat". */
export const SourceChip: React.FC<{ at: number; frame: number; fps: number; top: number; c: AmalColors; font: string; children: React.ReactNode }> = ({ at, frame, fps, top, c, font, children }) => {
  if (frame < at) return null;
  return (
    <div style={{ position: "absolute", top, left: SAFE.left, right: SAFE.right, textAlign: "center", transform: `scale(${popIn(frame, at, fps)})` }}>
      <span style={{ fontFamily: font, fontWeight: 900, fontSize: 46, color: c.ink, background: c.gold, borderRadius: 18, padding: "10px 30px", border: `5px solid ${c.ink}` }}>{children}</span>
    </div>
  );
};

export interface ArabicWord {
  /** Arabic with harakat, exactly as on the source card. */
  t: string;
  /** Frame the narrator starts this word. Arabic is not in narration-words.json (Indonesian STT), so time it by ear. */
  at: number;
}

/**
 * One Arabic line per card. Each word lights up gold when read; latin stays under it; the meaning slides in
 * when the narrator says it. `dim` while another card is being read.
 */
export const ArabicReadCard: React.FC<{
  n: number; words: ArabicWord[]; latin: string; meaning: string; meaningAt: number; appearAt: number;
  frame: number; fps: number; top: number; dim?: boolean; c: AmalColors; font: string; arabicFont: string; arabicSize?: number;
}> = ({ n, words, latin, meaning, meaningAt, appearAt, frame, fps, top, dim = false, c, font, arabicFont, arabicSize = 84 }) => {
  if (frame < appearAt) return null;
  const p = popIn(frame, appearAt, fps);
  const m = interpolate(frame, [meaningAt, meaningAt + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: SAFE.left, right: SAFE.right, top, transform: `translateX(${(1 - p) * -120}px)`, opacity: Math.min(1, p * 1.3) * (dim ? 0.55 : 1) }}>
      <div style={{ position: "relative", background: c.panel, borderRadius: 34, border: `6px solid ${dim ? c.creamSoft : c.gold}`, padding: "26px 40px 30px 120px", boxShadow: `0 14px 0 ${c.ink}` }}>
        <div style={{ position: "absolute", left: 26, top: 30, width: 70, height: 70, borderRadius: 35, background: c.gold, border: `5px solid ${c.ink}`, fontFamily: font, fontWeight: 900, fontSize: 44, textAlign: "center", lineHeight: "62px", color: c.ink }}>{n}</div>
        <div dir="rtl" style={{ fontFamily: arabicFont, fontWeight: 700, fontSize: arabicSize, lineHeight: 1.5, textAlign: "center" }}>
          {words.map((w, i) => {
            const lit = frame >= w.at;
            const k = spring({ frame: frame - w.at, fps, config: { damping: 12 } });
            return (
              <span key={i} style={{ color: lit ? c.gold : c.creamSoft, opacity: lit ? 1 : 0.45, display: "inline-block", transform: `scale(${lit ? 1 + 0.12 * (1 - k) : 1})`, margin: "0 10px" }}>{w.t}</span>
            );
          })}
        </div>
        <div style={{ fontFamily: font, fontWeight: 900, fontSize: 40, color: c.cream, textAlign: "center", marginTop: 4 }}>{latin}</div>
        <div style={{ fontFamily: font, fontWeight: 900, fontSize: 38, color: c.teal, textAlign: "center", marginTop: 8, opacity: m, transform: `translateY(${(1 - m) * 16}px)` }}>{meaning}</div>
      </div>
    </div>
  );
};

export interface Phrase {
  /** Seconds. */
  start: number;
  end: number;
  text: string;
}

/**
 * Captions as short phrases near the bottom (one clause each, about 2 to 6 words), not one word at a time.
 * Leave out the time an ArabicReadCard is being read: the card is the caption then.
 */
export const PhraseCaptions: React.FC<{ phrases: Phrase[]; frame: number; fps: number; centerY?: number; size?: number; c: AmalColors; font: string }> = ({ phrases, frame, fps, centerY = CAPTION_CENTER_Y, size = 58, c, font }) => {
  const t = frame / fps;
  const p = phrases.find((x) => t >= x.start && t < x.end + 0.25);
  if (!p) return null;
  const k = interpolate(frame, [p.start * fps, p.start * fps + 4], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    // Centred on centerY inside the safe columns; two lines at most, so the bottom edge stays above the TikTok/IG caption area.
    <div style={{ position: "absolute", left: SAFE.left, right: SAFE.right, top: centerY, textAlign: "center", transform: `translateY(-50%) scale(${k})` }}>
      <span style={{ fontFamily: font, fontWeight: 900, fontSize: size, color: c.cream, WebkitTextStroke: `${Math.round(size / 6.5)}px ${c.ink}`, paintOrder: "stroke fill", lineHeight: 1.15 }}>{p.text}</span>
    </div>
  );
};

/** Dusk sky: dark top for contrast, warm glow low, a soft halo behind the hook, twinkling stars, two hills. */
export const DuskSky: React.FC<{ frame: number; top: string; mid: string; low: string; hill: string; hillFront: string; c: AmalColors; haloY?: number }> = ({ frame, top, mid, low, hill, hillFront, c, haloY = 760 }) => {
  const glow = 0.85 + 0.15 * Math.sin(frame / 20);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <defs>
        <linearGradient id="amal-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="0.62" stopColor={mid} />
          <stop offset="1" stopColor={low} />
        </linearGradient>
        <radialGradient id="amal-halo">
          <stop offset="0" stopColor={c.gold} stopOpacity={0.45 * glow} />
          <stop offset="1" stopColor={c.gold} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#amal-sky)" />
      <circle cx={540} cy={haloY} r={620} fill="url(#amal-halo)" />
      {Array.from({ length: 26 }, (_, i) => (
        <circle key={i} cx={(i * 397) % 1080} cy={120 + ((i * 263) % 900)} r={2 + (i % 3)} fill={c.cream} opacity={0.25 + 0.35 * Math.abs(Math.sin(frame / 25 + i))} />
      ))}
      <path d="M0 1560 Q 270 1470 540 1520 T 1080 1500 V1920 H0Z" fill={hill} />
      <path d="M0 1650 Q 300 1590 600 1630 T 1080 1610 V1920 H0Z" fill={hillFront} />
    </svg>
  );
};

/**
 * Groups narration-words.json into phrases: break at , . ? ! ; after `maxWords` words, or before a phrase
 * passes `maxChars` (34 keeps a phrase to two lines at 58 px inside the safe area).
 */
export const wordsToPhrases = (words: { text: string; start: number; end: number }[], maxWords = 7, maxChars = 34): Phrase[] => {
  const out: Phrase[] = [];
  let cur: { text: string; start: number; end: number }[] = [];
  const flush = () => {
    if (!cur.length) return;
    out.push({ start: cur[0].start, end: cur[cur.length - 1].end, text: cur.map((w) => w.text).join(" ").replace(/[,.;]$/, "") });
    cur = [];
  };
  for (const w of words) {
    if (cur.length && [...cur, w].map((x) => x.text).join(" ").length > maxChars) flush();
    cur.push(w);
    if (/[,.?!;]$/.test(w.text) || cur.length >= maxWords) flush();
  }
  flush();
  return out;
};

// ======================================================================================================
// Analogi: one world, one camera, light as emotion (format analogi-amal, approved 26 Nov 2026).
//
// ======================================================================================================

export const SAFE_W = SAFE.width - SAFE.left - SAFE.right; // 850
const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
// Same glide as cinema/Cinema.tsx: peaks at 1.5x its average speed (the old 0.65/0.35 curve peaked at 2.9x).
const glide = Easing.bezier(0.33, 0, 0.67, 1);

export interface CamKey {
  /** Seconds. */
  t: number;
  /** World point shown at the frame centre. */
  cx: number;
  cy: number;
  /** Zoom: 1 = one world px per screen px. */
  z: number;
  /**
   * Easing for the move that ends at this key. Default "glide". Use "linear" for a slow creep that must never
   * stop; a function works too. Two glides in a row that keep going the same way pass the key between them
   * without stopping; add a hold key (same values a little later) where the camera must rest.
   */
  ease?: "glide" | "linear" | ((x: number) => number);
}

/** Camera between keys. Zoom moves in log space, so a 4x pull-out feels as steady as a 1.2x push. */
export const cameraAt = (keys: CamKey[], sec: number) => {
  if (sec <= keys[0].t) return keys[0];
  const last = keys[keys.length - 1];
  if (sec >= last.t) return last;
  const fns: Record<string, (x: number) => number> = { glide, linear: (x) => x };
  const eases = keys.map((key, i) => {
    if (typeof key.ease !== "function") return key.ease;
    fns[`own${i}`] = key.ease;
    return `own${i}`;
  });
  const ats = keys.map((key) => key.t);
  const at = (value: (key: CamKey) => number) => curveAt(ats, keys.map(value), eases, sec, fns);
  return { t: sec, cx: at((key) => key.cx), cy: at((key) => key.cy), z: Math.exp(at((key) => Math.log(key.z))) };
};

/** Holds the world drawing and applies the camera. Draw the world bigger than any framing you use. */
export const Camera: React.FC<{ cx: number; cy: number; z: number; blur?: number; children: React.ReactNode }> = ({ cx, cy, z, blur = 0, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${540 - cx * z}px, ${960 - cy * z}px) scale(${z})`, filter: blur > 0.2 ? `blur(${blur}px)` : undefined }}>
    {children}
  </div>
);

/** World point to screen point, for labels and sparkles drawn over the camera. */
export const toScreen = (x: number, y: number, cam: { cx: number; cy: number; z: number }) => [540 + (x - cam.cx) * cam.z, 960 + (y - cam.cy) * cam.z] as const;

/** Dark edges. About 0.6 at night, 0.4 in daylight. */
export const Vignette: React.FC<{ strength: number }> = ({ strength }) => (
  <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 75% 60% at 50% 48%, transparent 45%, rgba(12,8,18,${strength}) 100%)` }} />
);

export interface HeadWord {
  w: string;
  gold?: boolean;
}

/**
 * Two-line headline at the safe top: 2-5 words, cream with the key words gold. Words pop in 4 frames apart
 * from `at` (frames); fades out over 12 frames from `out`. Only on key statements, never with a card.
 */
export const Headline: React.FC<{ lines: HeadWord[][]; at: number; out: number; frame: number; fps: number; c: AmalColors; font: string; size?: number }> = ({ lines, at, out, frame, fps, c, font, size = 86 }) => {
  if (frame < at || frame > out + 12) return null;
  const fade = interpolate(frame, [out, out + 12], [1, 0], clampX);
  let idx = 0;
  return (
    <div style={{ position: "absolute", top: SAFE.top + 20, left: SAFE.left, width: SAFE_W, textAlign: "center", opacity: fade }}>
      {lines.map((line, li) => (
        <div key={li} style={{ lineHeight: 1.12 }}>
          {line.map((hw) => {
            const i = idx++;
            const p = spring({ frame: frame - at - i * 4, fps, config: { damping: 14, stiffness: 170 } });
            return (
              <span key={i} style={{ display: "inline-block", margin: "0 12px", fontFamily: font, fontWeight: 900, fontSize: size, letterSpacing: 1, color: hw.gold ? c.gold : c.cream, textShadow: "0 6px 14px rgba(10,6,18,0.55)", opacity: Math.min(1, p * 1.3), transform: `translateY(${(1 - p) * 14}px) scale(${0.8 + 0.2 * p})` }}>
                {hw.w}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export interface TimedWord {
  text: string;
  start: number;
  end: number;
}
export interface CaptionPage {
  words: TimedWord[];
  start: number;
  end: number;
}

/** Caption pages of 1-`max` words, breaking after , . ? ! Leave Arabic words out (the reading card shows them). */
export const toPages = (words: TimedWord[], max = 4): CaptionPage[] => {
  const pages: CaptionPage[] = [];
  let cur: TimedWord[] = [];
  const flush = () => {
    if (cur.length) pages.push({ words: cur, start: cur[0].start, end: cur[cur.length - 1].end });
    cur = [];
  };
  for (const w of words) {
    cur.push(w);
    if (/[,.?!]$/.test(w.text) || cur.length >= max) flush();
  }
  flush();
  return pages;
};

export const isArabicWord = (s: string) => /[؀-ۿ]/.test(s);
const captionKey = (s: string) => s.toLowerCase().replace(/[^a-zÀ-ɏ-]/g, "");

/**
 * Dark pill near the bottom of the safe area (top 1300). Spoken words cream, upcoming dim, keywords gold once
 * spoken. `hidden(t)` hides it while a card is up: the card is the caption then.
 */
export const PillCaptions: React.FC<{ pages: CaptionPage[]; frame: number; fps: number; keywords: string[]; c: AmalColors; font: string; hidden?: (sec: number) => boolean; top?: number; size?: number }> = ({ pages, frame, fps, keywords, c, font, hidden, top = 1300, size = 46 }) => {
  const t = frame / fps;
  if (hidden?.(t)) return null;
  const page = pages.find((p, i) => t >= p.start - 0.05 && t < Math.min(p.end + 0.35, pages[i + 1]?.start ?? Infinity));
  if (!page) return null;
  const kin = interpolate(frame, [page.start * fps - 2, page.start * fps + 3], [0, 1], clampX);
  return (
    <div style={{ position: "absolute", left: SAFE.left, width: SAFE_W, top, display: "flex", justifyContent: "center", opacity: kin }}>
      <div style={{ background: "rgba(16,11,26,0.84)", borderRadius: 18, padding: "10px 26px 12px", fontFamily: font, fontWeight: 900, fontSize: size, lineHeight: 1.15, textAlign: "center", maxWidth: SAFE_W }}>
        {page.words.map((w, i) => {
          const said = t >= w.start;
          const key = keywords.includes(captionKey(w.text));
          const color = key ? (said ? c.gold : "rgba(242,193,78,0.42)") : said ? c.cream : "rgba(251,245,233,0.42)";
          return (
            <span key={i} style={{ color }}>
              {w.text}
              {i < page.words.length - 1 ? " " : ""}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** See-through dalil card inside the safe area: tracked label, content, source line. Scene keeps moving behind it. */
export const GlassCard: React.FC<{ top: number; opacity: number; label: string; source: string; c: AmalColors; labelFont: string; fill?: string; children: React.ReactNode }> = ({ top, opacity, label, source, c, labelFont, fill = "rgba(28,22,44,0.86)", children }) => (
  <div style={{ position: "absolute", left: SAFE.left, width: SAFE_W, top, opacity, transform: `translateY(${(1 - opacity) * 16}px)` }}>
    <div style={{ background: fill, border: "3px solid rgba(242,193,78,0.72)", borderRadius: 30, padding: "26px 34px 24px", boxShadow: "0 20px 60px rgba(8,4,16,0.45)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "center", fontFamily: labelFont, fontWeight: 600, fontSize: 24, letterSpacing: 5, color: c.gold }}>
        <div style={{ width: 50, height: 2, background: c.gold, opacity: 0.7 }} />
        {label}
        <div style={{ width: 50, height: 2, background: c.gold, opacity: 0.7 }} />
      </div>
      {children}
      <div style={{ marginTop: 16, textAlign: "center", fontFamily: labelFont, fontWeight: 600, fontSize: 24, letterSpacing: 2, color: c.gold, opacity: 0.9 }}>{source}</div>
    </div>
  </div>
);

/** One Arabic line on a GlassCard: dim before `from`, bright while read, softer after `activeUntil` (seconds). */
export const ArabicLine: React.FC<{ text: string; from: number; t: number; c: AmalColors; arabicFont: string; size?: number; activeUntil?: number }> = ({ text, from, t, c, arabicFont, size = 52, activeUntil = Infinity }) => (
  <div dir="rtl" style={{ fontFamily: arabicFont, fontWeight: 700, fontSize: size, lineHeight: 1.65, textAlign: "center", color: c.gold, opacity: t < from ? 0.3 : t < activeUntil ? 1 : 0.6 }}>
    {text}
  </div>
);

/** Translation line that fades in when the narrator says it (`from`, seconds). */
export const TransLine: React.FC<{ text: string; from: number; t: number; c: AmalColors; font: string; size?: number }> = ({ text, from, t, c, font, size = 36 }) => (
  <div style={{ fontFamily: font, fontWeight: 900, fontSize: size, lineHeight: 1.3, textAlign: "center", color: c.cream, opacity: interpolate(t, [from - 0.05, from + 0.25], [0, 1], clampX) }}>{text}</div>
);

/** Four-point star that pops and fades over ~0.8 s. Render inside an <svg>. `at` in frames. */
export const Sparkle: React.FC<{ x: number; y: number; at: number; frame: number; fps: number; c: AmalColors; size?: number }> = ({ x, y, at, frame, fps, c, size = 120 }) => {
  const f = frame - at;
  if (f < 0 || f > fps * 0.8) return null;
  const s = interpolate(f, [0, 6, fps * 0.8], [0, 1.15, 0], { ...clampX, easing: Easing.out(Easing.cubic) });
  const r = size / 2;
  const id = `spark-${Math.round(at)}-${Math.round(x)}`;
  const d = `M0 ${-r} Q ${r * 0.12} ${-r * 0.12} ${r} 0 Q ${r * 0.12} ${r * 0.12} 0 ${r} Q ${-r * 0.12} ${r * 0.12} ${-r} 0 Q ${-r * 0.12} ${-r * 0.12} 0 ${-r}Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${f * 1.5})`}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={c.cream} stopOpacity={0.9} />
          <stop offset="1" stopColor={c.cream} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle r={r * 0.9} fill={`url(#${id})`} />
      <path d={d} fill={c.gold} />
    </g>
  );
};

/** Slow warm dust over the whole frame, so no frame is ever still. */
export const Dust: React.FC<{ frame: number; opacity: number; color?: string }> = ({ frame, opacity, color = "#FFE6B8" }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", opacity }}>
    {Array.from({ length: 34 }, (_, i) => {
      const x = ((i * 293 + frame * (0.25 + (i % 4) * 0.12)) % 1160) - 40;
      const y = ((((i * 571) % 1920) - ((frame * (0.2 + (i % 3) * 0.1)) % 1920)) + 1920) % 1920;
      return <circle key={i} cx={x} cy={y} r={1.6 + (i % 3)} fill={color} opacity={0.2 + 0.25 * Math.abs(Math.sin(frame / 28 + i))} />;
    })}
  </svg>
);

/** Colour along stops [[p, "#rrggbb"], ...] for p in 0..1: time of day, mood grade per beat. */
export const gradeColor = (stops: [number, string][], p: number) => {
  const mix = (a: string, b: string, q: number) => {
    const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
    const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
    const k = Math.max(0, Math.min(1, q));
    return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * k)).join(",")})`;
  };
  for (let i = 0; i < stops.length - 1; i++) {
    if (p <= stops[i + 1][0]) return mix(stops[i][1], stops[i + 1][1], (p - stops[i][0]) / (stops[i + 1][0] - stops[i][0]));
  }
  return mix(stops[stops.length - 1][1], stops[stops.length - 1][1], 0);
};
