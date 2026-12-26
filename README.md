# Nahtani — Real-Time 2D Vector Rigging & Physics Showcase

A live interactive browser showcase powered by the **Nahtani Rust/WASM + WebGL2 Runtime** (`NahtaniPlayer`), demonstrating procedural anime character authoring, Verlet hair noodle physics, soft-body FFD chest/hip gizmos, and keyframed `.nahta` animation playback.

## Live Demo Behavior
- Loads **`sora.naht`** (`131` bones, `15` static Verlet hair noodle bones, `4` closed-loop polyfills, `2` soft-body FFD physical gizmos) and **`sora.nahta`** (`hi` wave + `idle` smooth loop).
- Automatically plays the **"Hi!" wave** animation on load and transitions smoothly into a **living idle loop** with active hair noodle physics and soft-body secondary motion.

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
- `index.html` — Interactive WebGL2 + WASM runtime stage (`Wave "Hi!"`, `Idle Loop`, `Show Skeleton`)
- `sora.json` & `sora.naht` — Procedural anime character recipe and compiled binary
- `sora-animations.json` & `sora.nahta` — Keyframed `hi` and `idle` animation clips
- `generate-sora.mjs` — Reproducible build script using `tools/authoring/`
- `runtime/` — Self-contained `NahtaniPlayer.js` + `nahtani_runtime_bg.wasm` bundle
- `screenshots/` — Captured showcase and studio screenshots
