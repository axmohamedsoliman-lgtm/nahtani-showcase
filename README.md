# Nahtani — Real-Time 2D Vector Rigging & Physics Showcase

A minimal interactive browser showcase powered by the **Nahtani Rust/WASM + WebGL2 Runtime** (`NahtaniPlayer`), demonstrating procedural vector character authoring, Verlet noodle physics (ears & tail), flexible limbs, and keyframed `.nahta` animation playback.

## Live Demo
- **`Mochi`** (`mochi.naht`) — Lightweight 53-bone character rig with Verlet noodle ears and tail.
- **`Mochi AI`** (`mochi-ai.naht`) — AI-authored replica built via `tools/authoring/` sharing the same bone hierarchy and `mochi.nahta` animations (`hi` wave + `idle` smooth loop).
- Click any bone on the canvas to drag and pose Mochi live with active physics; release to return to idle.

## Screenshots

### Live Showcase (`NahtaniPlayer` + WASM)
| Wave "Hi!" | Living Idle | Skeleton View |
|---|---|---|
| ![Wave Hi](screenshots/showcase_hi.png) | ![Idle Loop](screenshots/showcase_idle.png) | ![Skeleton](screenshots/showcase_skeleton.png) |

### Nahtani Studio (Hub, Character Creator, Motion Lab)
| Hub | Character Creator | Motion Lab |
|---|---|---|
| ![Hub](screenshots/editor_hub.png) | ![Character Creator](screenshots/editor_character_creator.png) | ![Motion Lab](screenshots/editor_motion_lab.png) |

## Contents
- `index.html` — Minimal interactive WebGL2 + WASM stage (`Mochi`, `Mochi AI`, `Wave "Hi!"`, `Idle Loop`, `Show Skeleton`)
- `mochi.naht` — Original Mochi character binary
- `mochi-ai.json` & `mochi-ai.naht` — AI-replicated Mochi recipe and compiled binary
- `mochi-animations.json` & `mochi.nahta` — Keyframed `hi` and `idle` animation clips
- `generate-mochi.mjs` — Reproducible build script using `tools/authoring/`
- `runtime/` — Self-contained `NahtaniPlayer.js` + `nahtani_runtime_bg.wasm` bundle
- `screenshots/` — Captured showcase and studio screenshots
