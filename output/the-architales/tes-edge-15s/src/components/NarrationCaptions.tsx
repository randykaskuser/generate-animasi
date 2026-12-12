import React, { useMemo } from "react";
import type { Caption } from "@remotion/captions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { buildCaptionPages, CaptionOptions, findActivePage } from "./captions";

export interface NarrationCaptionsProps extends CaptionOptions {
  captions: Caption[];
  centerY: number;
  sideMargin: number;
  fontFamily: string;
  fontSize: number;
  color: string;
  outlineColor: string;
  outlineWidth?: number;
  holdAfterWordMs?: number;
}

/** Burned-in captions for one narration track. Mount once at the composition root, above the scenes. */
export const NarrationCaptions: React.FC<NarrationCaptionsProps> = ({
  captions,
  maxWordsPerGroup,
  mergeWordsUpToChars,
  replacements,
  centerY,
  sideMargin,
  fontFamily,
  fontSize,
  color,
  outlineColor,
  outlineWidth = 9,
  holdAfterWordMs = 350,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pages = useMemo(
    () => buildCaptionPages(captions, { maxWordsPerGroup, mergeWordsUpToChars, replacements }),
    [captions, maxWordsPerGroup, mergeWordsUpToChars, replacements]
  );
  const active = findActivePage(pages, (frame / fps) * 1000, holdAfterWordMs);
  if (!active) {
    return null;
  }
  return (
    <div
      style={{
        position: "absolute",
        left: sideMargin,
        right: sideMargin,
        top: centerY,
        translate: "0 -50%",
        textAlign: "center",
        fontFamily,
        fontWeight: 900,
        fontSize,
        color,
        WebkitTextStroke: `${outlineWidth}px ${outlineColor}`,
        paintOrder: "stroke fill",
      }}
    >
      {active.text}
    </div>
  );
};
