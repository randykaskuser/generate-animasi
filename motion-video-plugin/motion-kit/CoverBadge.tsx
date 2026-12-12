import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export interface CoverBadgeProps {
  /** Badge text, shown in capitals: the channel's `cover.badge` from channel-defaults.json, or a series label
   *  such as "SERIES MAJAPAHIT · BAGIAN 2 DARI 7". */
  label: string;
  /** Cover title, shown over the hook from frame 0. Omit to show only the badge. */
  title?: string;
  /** Frame at which the title starts to fade. */
  titleUntil?: number;
  /** Frame at which the badge moves to the corner. */
  dockAt?: number;
  centerY?: number;
  titleTop?: number;
  /** Title font size; lower it for long titles so the title stays on two lines. */
  titleSize?: number;
  dockX?: number;
  dockY?: number;
  fontFamily: string;
  accentColor: string;
  textColor: string;
  panelColor: string;
}

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.33, 0, 0.67, 1) } as const;
const BADGE_SIZE = 34;

/**
 * Badge and cover title from frame 0, on every video. Both are inside the centre 3:4 crop that
 * Instagram and TikTok profile grids show, so frame 30 works as the cover. The badge then docks top-left.
 * Mount once at the composition root, above the scenes and below the captions.
 */
export const CoverBadge: React.FC<CoverBadgeProps> = ({
  label: labelText,
  title,
  titleUntil = 54,
  dockAt = 72,
  centerY = 430,
  titleTop = 520,
  titleSize = 104,
  dockX = 60,
  dockY = 250,
  fontFamily,
  accentColor,
  textColor,
  panelColor,
}) => {
  const frame = useCurrentFrame();
  const label = labelText.toUpperCase();
  const width = label.length * BADGE_SIZE * 0.68 + 70;
  const dock = interpolate(frame, [dockAt, dockAt + 18], [0, 1], clamp);
  const scale = 1 - dock * 0.36;
  const x = interpolate(dock, [0, 1], [540 - width / 2, dockX]);
  const y = interpolate(dock, [0, 1], [centerY, dockY]);
  const titleOpacity = interpolate(frame, [titleUntil, titleUntil + 12], [1, 0], clamp);
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          width,
          height: BADGE_SIZE * 1.9,
          transformOrigin: "0 0",
          scale: `${scale}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: BADGE_SIZE,
          background: panelColor,
          border: `4px solid ${accentColor}`,
          opacity: 0.6 + (1 - dock) * 0.4,
          fontFamily,
          fontWeight: 900,
          fontSize: BADGE_SIZE,
          letterSpacing: 2,
          color: accentColor,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
      {title && titleOpacity > 0 ? (
        <div
          style={{
            position: "absolute",
            left: 60,
            right: 60,
            top: titleTop,
            textAlign: "center",
            opacity: titleOpacity,
            fontFamily,
            fontWeight: 900,
            fontSize: titleSize,
            lineHeight: 1.05,
            color: textColor,
            WebkitTextStroke: `14px ${panelColor}`,
            paintOrder: "stroke fill",
          }}
        >
          {title}
        </div>
      ) : null}
    </>
  );
};
