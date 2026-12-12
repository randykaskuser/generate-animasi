# Renderer Capabilities

Renderer IDs describe implementation capabilities, not visual styles. Remotion owns timeline timing and final composition rendering.

| ID | Intended use |
|---|---|
| `svg` | Vector paths, shapes, diagrams, labels and scalable 2D illustration. |
| `html-css` | Interface panels, typography, layout and product interaction simulation. |
| `canvas` | Procedural 2D effects, particles and texture-heavy raster drawing. |
| `threejs` | Spatial 3D geometry, camera movement, materials and lighting. |

SVG and HTML/CSS are the initial implementation targets. Canvas and Three.js are optional adapters; listing a capability does not imply that a runtime adapter or dependency is bundled. Never install or import Three.js merely because a preset catalog lists it as a possible capability.
