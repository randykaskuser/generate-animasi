# Style Library Preview

A standalone Remotion project for inspecting all initial visual presets and two representative compositions.

## Requirements

- Node.js 20.19+, 22.13+ or 24+
- npm

## Run

```bash
npm install
npm run studio
npm test
npm run render:overview
npm run render:demos
```

## Compositions

- `StyleLibraryOverview`: all ten preset specimens.
- `StorytellingDemo`: three storytelling beats using faceless, watercolor and night-cinematic visual language.
- `TechnicalDemo`: architectural cutaway with separate explanatory annotations.
- `KitShowcase` (1080x1920): bundled fonts, the three muted cinema moods and the transition pack (whip, iris, match-zoom, light leak). `npm run render:kit` renders it.

`npm install` runs `npm run kit`, which copies the kit code into `src/kit/` and the font files into `public/fonts/` with `scripts/sync-motion-kit.mjs`. Both folders are git-ignored: edit the kit in `motion-kit/`, then run `npm run kit` again.

This is a visual specimen project, not a production template. SVG preview assets are mirrored from `style-library/previews/` into `public/previews/` for Remotion's static asset serving. No Three.js dependency is installed.
