# Scene Archetypes

Scene archetypes define the information composition of a scene. They are independent of visual style presets and renderer implementations.

## Compatibility

Compatibility is many-to-many and declared by each preset's `compatibleArchetypes` field in `preset.json`. A scene may only select an archetype listed by its selected preset. The archetype's `rendererCapabilities` are the minimum renderer capabilities needed to implement that composition.

## Catalog

- `establishing-shot` — Establish the environment, context and spatial relationships before detail.
- `close-up-detail` — Direct attention to a specific component, gesture, interface control or data point.
- `cutaway` — Reveal internal structure by removing or sectioning an outer surface.
- `exploded-view` — Separate an assembly into ordered components while preserving assembly relationships.
- `process-flow` — Explain a sequence or causal process through connected steps.
- `timeline` — Explain events, milestones or state changes over time.
- `comparison` — Compare two or more alternatives, states or outcomes.
- `split-screen` — Show multiple synchronized perspectives or states in parallel.
- `data-reveal` — Reveal a metric, chart or evidence sequence in controlled stages.
- `ui-walkthrough` — Demonstrate a product interface through ordered interaction states.
- `kinetic-interlude` — Use typography and motion to emphasize a key phrase, number or transition.

## Authoring rules

- Keep composition rules about information hierarchy and spatial staging, not fixed pixel layouts.
- Use required inputs to describe the minimum data a scene needs.
- Optional inputs may refine composition but must not become hidden requirements.
- Renderer capabilities describe technical needs, not style identity.
- Add new archetypes only when the information structure is genuinely distinct.
