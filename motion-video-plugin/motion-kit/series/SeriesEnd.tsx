import React from "react";
import type { SeriesTheme } from "./SeriesTheme";

const outline = (theme: SeriesTheme, width: number): React.CSSProperties => ({ WebkitTextStroke: `${width}px ${theme.panel}`, paintOrder: "stroke fill" });

/** Small card over the recap shot, for example "Sebelumnya". */
export const RecapTag: React.FC<{ theme: SeriesTheme; opacity: number; text?: string }> = ({ theme, opacity, text = "Sebelumnya" }) => (
  <div
    style={{
      position: "absolute",
      top: theme.safeTop + 60,
      left: 180,
      right: 180,
      opacity,
      translate: `0 ${(1 - opacity) * 24}px`,
      background: theme.panel,
      color: theme.text,
      borderRadius: theme.panelRadius,
      padding: theme.panelPadding,
      textAlign: "center",
      fontFamily: theme.fontDisplay,
      fontWeight: 900,
      fontSize: 44,
      border: `2px solid ${theme.accentSoft}`,
    }}
  >
    {text}
  </div>
);

const Choice: React.FC<{ theme: SeriesTheme; label: string; opacity: number; border: string }> = ({ theme, label, opacity, border }) => (
  <div
    style={{
      flex: 1,
      opacity,
      scale: `${0.94 + opacity * 0.06}`,
      background: theme.panel,
      color: theme.text,
      border: `4px solid ${border}`,
      borderRadius: theme.panelRadius,
      padding: "30px 12px",
      textAlign: "center",
      fontFamily: theme.fontDisplay,
      fontWeight: 900,
      fontSize: 50,
    }}
  >
    {label}
  </div>
);

/** The dilemma: a question and two choice cards. Each opacity runs 0 to 1, driven by the scene. */
export const Choices: React.FC<{
  theme: SeriesTheme;
  labels: [string, string];
  title: number;
  first: number;
  second: number;
  question?: string;
  top?: number;
}> = ({ theme, labels, title, first, second, question = "Kamu pilih yang mana?", top = 900 }) => (
  <div style={{ position: "absolute", left: theme.safeSide, right: theme.safeSide, top }}>
    <div style={{ opacity: title, textAlign: "center", color: theme.text, fontFamily: theme.fontDisplay, fontWeight: 900, fontSize: 54, marginBottom: 26, ...outline(theme, 8) }}>
      {question}
    </div>
    <div style={{ display: "flex", gap: 24 }}>
      <Choice theme={theme} label={labels[0]} opacity={first} border={theme.accent} />
      <Choice theme={theme} label={labels[1]} opacity={second} border={theme.accentSoft} />
    </div>
  </div>
);

/** "LANJUT · Episode N · title". The title must match the series bible. Not used in the last episode. */
export const NextCard: React.FC<{ theme: SeriesTheme; opacity: number; episode: string; title: string; label?: string; top?: number }> = ({
  theme,
  opacity,
  episode,
  title,
  label = "LANJUT",
  top = 640,
}) => (
  <div style={{ position: "absolute", left: theme.safeSide, right: theme.safeSide, top, opacity, translate: `0 ${(1 - opacity) * 30}px`, textAlign: "center", color: theme.text }}>
    <div style={{ fontFamily: theme.fontBody, fontWeight: 600, fontSize: 34, color: theme.accent, letterSpacing: 4 }}>{label}</div>
    <div style={{ fontFamily: theme.fontDisplay, fontWeight: 900, fontSize: 96, lineHeight: 1.1, ...outline(theme, 10) }}>{episode}</div>
    <div style={{ fontFamily: theme.fontDisplay, fontWeight: 900, fontSize: 52, color: theme.textSoft, marginTop: 6, ...outline(theme, 7) }}>{title}</div>
  </div>
);
