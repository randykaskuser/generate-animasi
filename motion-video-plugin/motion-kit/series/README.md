# Series and Painted Layers

Components for a `motion-series` episode and for the `painted-ai-layers` preset.

## Copy

Copy these files flat into the project's `src/components/`, next to `Camera.tsx`:

- `SeriesTheme.ts`
- `PaintedStage.tsx`: `World`, `Paint`, `Backdrop`, `Ripple`
- `PaintedEffects.tsx`: `Atmosphere`, `Rain`, `Flash`, `Glow`, `Embers`, `Shaker`, `pulse`
- `SeriesEnd.tsx`: `RecapTag`, `Choices`, `NextCard`
- `NextEpisodeCard.tsx`: closing card for a `stage` series (ticked episodes, glowing next episode, series-complete card). Mount it like `NextEpisodeScene.example.tsx`.

The series badge is `motion-kit/SeriesBadge.tsx`, a `CoverBadge` with a series label. Copy both `SeriesBadge.tsx` and `CoverBadge.tsx`.

## Theme

Every component takes `theme: SeriesTheme`. A project's `getTheme(light)` built from `.motion/style-tokens.json` already returns these fields, so pass it as is:

```tsx
const t = getTheme("gelap");
<Atmosphere theme={t} id="s3" fogY={1600} drift={frame} vignette={0.88} fog={0.2} />
```

## Painted scene

```tsx
const KEYS = sceneKeys("Scene04_Benteng"); // camera keys from .motion/production-spec.json

<AbsoluteFill>
  <Backdrop file="bg-benteng.jpg" keys={KEYS} depth={0.6} pad={1.3} />
  <World keys={KEYS} depth={1}>
    <div style={{ position: "absolute", left: 220, top: 760 }}>
      <Paint file="lay-prajurit.png" w={640} style={{ filter: "url(#hair)" }} />
    </div>
  </World>
  <Ripple id="hair" amount={6} />
  <Glow theme={t} x={300} y={820} r={160} />
  <Atmosphere theme={t} id="s4" />
</AbsoluteFill>
```

- `Backdrop` and `World` move with the scene's camera keys. A lower `depth` moves less and reads as farther away.
- Set `pad` high enough that the camera path never shows the plate's edge, and set `ratio` to the plate's height divided by its width.
- `Ripple` is a filter. Mount it once per scene and reference it with `filter: url(#id)`.

## Ending

```tsx
<Choices theme={t} labels={["Bertahan", "Menyerang"]} title={ease(frame, [50, 66], [0, 1])} first={ease(frame, [76, 90], [0, 1])} second={ease(frame, [142, 156], [0, 1])} />
<NextCard theme={t} episode="Episode 7" title="Meriam Cetbang" opacity={ease(frame, [66, 84], [0, 1])} />
```

The `NextCard` title must match the next row of the series bible. The last episode has no `NextCard`.
