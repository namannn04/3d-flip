# 3d-flip

> 40-panel 3-D flip-board typographic effect built with Remotion.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Remotion](https://img.shields.io/badge/Remotion-4.0-blue?style=flat)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black)

## Overview

Forty rectangular panels are arranged in a grid. On each of the four impact beats a wave of `rotateY` flips sweeps through them, revealing a new word at 250 px: **WE BUILD → WE LEARN → CONNECT → & GROW → logo**. Each wave has a different propagation pattern — left-to-right, centre-out, diagonal, and random — giving each message a distinct feel.

**Output:** `1920 × 1080 · 60 fps · 8 s · stereo WAV audio`

## Effect breakdown

| Beat | Wave pattern | Message |
|------|-------------|---------|
| 3    | Left → right | WE BUILD |
| 6    | Centre out   | WE LEARN |
| 9    | Diagonal     | CONNECT  |
| 12   | Random burst | & GROW   |
| 15   | Full sweep   | Logo lock-up |

## Tech stack

- **[Remotion](https://remotion.dev)** v4 — frame-accurate React video
- **React 19** + **TypeScript**
- CSS `perspective` + `rotateY` per panel — no WebGL
- Staggered delay per panel from wave-propagation distance
- Beat-synced timing via `useBeat` context
- Synthesised audio (`scripts/music.ts`) — no external samples

## Getting started

```bash
npm install
npm run studio
```

## Render

```bash
bash scripts/render-all.sh
# output → out/3d-flip.mp4
```

## Project structure

```
src/
  effects/Flip3D.tsx   # 40 panels + 4 wave propagation modes
  lib/                 # beat context, motion easings
  timeline.ts
scripts/
  music.ts
  render-all.sh
```

## License

MIT
