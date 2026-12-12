/** The resolved theme values the series components read. A project's getTheme(light) result can be passed as is. */
export interface SeriesTheme {
  sky: string;
  horizon: string;
  panel: string;
  text: string;
  textSoft: string;
  accent: string;
  accentSoft: string;
  fontDisplay: string;
  fontBody: string;
  sizeBody: number;
  panelPadding: number;
  panelRadius: number;
  safeTop: number;
  safeSide: number;
}
