import React from "react";
import { CoverBadge, type CoverBadgeProps } from "./CoverBadge";

export interface SeriesBadgeProps extends Omit<CoverBadgeProps, "label"> {
  /** Series name, shown in capitals. */
  series: string;
  /** Stage number in the series, not the release order, so the label stays right when videos come out of order. */
  stage: number;
  total: number;
  /** Full badge text. Defaults to "SERIES · TAHAP n/total"; a cliffhanger series passes its own, such as "SERIES MAJAPAHIT · BAGIAN 2 DARI 7". */
  label?: string;
}

/** CoverBadge with a series label. Copy CoverBadge.tsx next to this file. */
export const SeriesBadge: React.FC<SeriesBadgeProps> = ({ series, stage, total, label, ...rest }) => (
  <CoverBadge label={label ?? `${series} · TAHAP ${stage}/${total}`} {...rest} />
);
