# Project visuals — `public/projects/`

Optional cinematic visuals for the projects carousel. Files are loaded as
`/projects/<slug>.jpg`. If a file is missing (or fails to load) the carousel
falls back to a gradient + ember glow, so this directory can ship empty.

## Generate with WSL `agy` (nano-banana)

Global style for every prompt: cinematic dark, ember orange `#ff4400`,
film grain, 16:9, photoreal, no people, no text.

```bash
agy generate --model nano-banana --prompt "<prompt>" --out public/projects/<slug>.jpg
```

## Prompts

### `apertureid.jpg`
```text
cinematic dark identity gateway, orange ember glow #ff4400, keyhole circuit, SCIM flow lines, photoreal, film grain, 16:9, no people, no text
```

### `truestate.jpg`
```text
dark reconciliation dashboard, drifting nodes merging, orange audit chain glow #ff4400, photoreal, film grain, 16:9, no people, no text
```

### `green-grid-ai.jpg`
```text
night Bangalore grid 500m cells, charging glow dots, monsoon clouds, orange telemetry #ff4400, photoreal, film grain, 16:9, no people, no text
```

### `ai-solar-panel.jpg`
```text
close-up solar cell EL, orange defect heatmap mask #ff4400 with grid overlay, dark lab, photoreal, film grain, 16:9, no people, no text
```

### `brute-force.jpg`
```text
dark hackathon arena leaderboard, realtime bars, orange neon #ff4400, photoreal, film grain, 16:9, no people, no text
```

## Examples

```bash
agy generate --model nano-banana --prompt "cinematic dark identity gateway, orange ember glow #ff4400, keyhole circuit, SCIM flow lines, photoreal, film grain, 16:9, no people, no text" --out public/projects/apertureid.jpg
agy generate --model nano-banana --prompt "dark reconciliation dashboard, drifting nodes merging, orange audit chain glow #ff4400, photoreal, film grain, 16:9, no people, no text" --out public/projects/truestate.jpg
agy generate --model nano-banana --prompt "night Bangalore grid 500m cells, charging glow dots, monsoon clouds, orange telemetry #ff4400, photoreal, film grain, 16:9, no people, no text" --out public/projects/green-grid-ai.jpg
agy generate --model nano-banana --prompt "close-up solar cell EL, orange defect heatmap mask #ff4400 with grid overlay, dark lab, photoreal, film grain, 16:9, no people, no text" --out public/projects/ai-solar-panel.jpg
agy generate --model nano-banana --prompt "dark hackathon arena leaderboard, realtime bars, orange neon #ff4400, photoreal, film grain, 16:9, no people, no text" --out public/projects/brute-force.jpg
```

> Note: the `ProjectsCarousel` component hides the `<img>` on error and keeps
> the gradient fallback visible, so missing files are safe.
