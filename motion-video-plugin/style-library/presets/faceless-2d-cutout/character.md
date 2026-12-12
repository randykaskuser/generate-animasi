# Character Construction — Faceless 2D Cutout

## Required anatomy groups

A reusable character should expose named groups for:
- head
- torso
- left-upper-arm, left-lower-arm, left-hand
- right-upper-arm, right-lower-arm, right-hand
- left-upper-leg, left-lower-leg, left-foot
- right-upper-leg, right-lower-leg, right-foot
- optional clothing, headwear and held props

## Faceless invariant

The head surface is blank. Never add eyes, mouth, nose, brows, facial dots or expression marks. Convey emotion with pose, silhouette, distance, gesture and scene lighting.

## Rigging contract

- Define pivot coordinates explicitly in the character asset manifest.
- Use local coordinate systems for articulated limbs.
- Keep attachment points aligned to prevent visible gaps during rotation.
- Provide neutral, walk, sit, reach, point and distressed pose variants only when required by the script.
- Avoid anatomically impossible rotations; use constrained angle ranges.

## Reuse and variation

Use one base rig with configurable clothing, headwear, scale and palette tokens. Do not duplicate a full character component for each role. Use named variants or data-driven props.
