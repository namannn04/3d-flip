#!/usr/bin/env bash
set -e
node scripts/music.ts "3d-flip"
npx remotion render src/index.ts "3d-flip" "out/3d-flip.mp4" --log=error
echo "Done → out/3d-flip.mp4"
