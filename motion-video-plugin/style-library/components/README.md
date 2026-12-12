# Composable Asset Contracts

Assets are reusable inputs to scenes. Their metadata declares purpose, source format, semantic token dependencies and renderer compatibility.

## Categories

- `character`: character silhouettes, rigs, poses and accessories.
- `environment`: buildings, rooms, landscape and spatial props.
- `technical`: system nodes, connectors, hardware and engineering elements.
- `ui`: reusable interface panels and controls.
- `data`: chart primitives and data marks.
- `effect`: particles, textures, lighting overlays and transitions.

## Contract

Every asset must have a stable kebab-case ID, category, source format, purpose, token dependencies and supported renderer IDs. Optional rig metadata declares named pivots. An asset must not be selected for a renderer absent from its `supportedRenderers` list.

The initial catalog contains representative metadata contracts only. An entry is not a finished production artwork until an actual source asset and visual specimen exist.
