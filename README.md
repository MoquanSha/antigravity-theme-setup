# antigravity-theme-setup

Ultra-lightweight performance-optimized theme & quota/telemetry setup for **Google Antigravity** on macOS (Apple Silicon / Retina).

## Highlights

- **Static, Bubble-Free Native Themes (`gemini-chan-theme/`)**
  - Based on [OrangeOrcaDraws/gemini-chan-theme](https://github.com/OrangeOrcaDraws/gemini-chan-theme) (Helium / Carbon / Neon).
  - Defaults to pure-static, bubble-free SVGs (`0 Hz` steady-state repaint) while keeping original `(Animated)` presets available in `Settings > Appearance`.
  - Pruned ~7 MB of unused runtime assets (`previews/*.png` and unreferenced `home-*.webp`).
- **Event-Driven Quota & Telemetry Daemon (`codex-theme/`)**
  - Replaced 2.5s polling loop (34,560 wakeups/day) with `fs.watch` event listeners and safe `<= 60s` keepalive (`0.00 IdleW/s` at rest).
  - Added 30s idle eviction for `usage-analytics` memory cache and `?immutable=1` read-only SQLite opening for historical DBs (peak memory `207 MB -> 37.6 MB`).
  - Added config-aware runtime bundle pruning.
- **Top-Left Model-Aware On-Demand GPU Orbital Badge (`codex-theme/user/`)**
  - Anchored at the top-left of the chat canvas (out of text flow).
  - **0% idle power**: `animation: none` at rest; spins smoothly on a pure GPU compositor layer only while AI is executing or on pointer hover, and auto-pauses on window blur/hide.
  - **Model-aware**: automatically switches between `01 H · HYDROGEN`, `02 He · HELIUM`, `06 C · CARBON`, and `10 Ne · NEON` based on the active conversation model, with Light/Dark surface-adaptive palettes.

## Measured Impact (Apple M5 / macOS / Retina)

| Metric | Before | After |
|---|---:|---:|
| Antigravity GPU Process CPU (idle P50) | 24.7% | **5.4%** (floor 3.1%) |
| Apple M5 Hardware GPU Util (idle P50) | 48.5% | **11.0%** |
| Main Renderer Physical Footprint | 927.7 MB | **506.0 MB** |
| Daemon Physical Footprint (Peak) | 206.9 MB | **37.6 MB** |
| Daemon Idle Wakeups | 0.2/s (34,560/day) | **0.00/s** |

## Directory Mapping

- `gemini-chan-theme/` → `~/.gemini/config/plugins/gemini-chan-theme/`
- `codex-theme/` → `~/.gemini/antigravity/codex-theme/`
