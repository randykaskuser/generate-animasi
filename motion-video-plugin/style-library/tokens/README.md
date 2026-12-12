# Semantic Tokens

Tokens are semantic names, not renderer-specific style declarations. Presets, projects, and scenes may override values without changing component code.

## Resolution precedence

Highest priority wins:

1. Scene overrides
2. Project overrides
3. Preset tokens
4. Library defaults in `../default-tokens.json`

## Token groups

- `color.*`: background, surface, text, accent, character, environment, data and semantic states.
- `type.*`: font families and type sizes for display, heading, body, caption and monospace.
- `stroke.*`, `space.*`, `geometry.*`: line weight, spacing and shape geometry.
- `motion.*`: frame durations, easing and transitions.
- `lighting.*`, `texture.*`: optional renderer/style-specific treatment.

The required cross-style core is maintained in `required-tokens.json`. Character-, data-, lighting- and texture-specific tokens remain optional and are required only by presets that declare them.

Unknown override keys are rejected to catch misspellings and token drift. Add a new semantic token to the library defaults or the selected preset before overriding it.
