# Topic 5 Expedition — performance and execution notes

## Retained game behavior

The existing game keeps its 16×16-tile terrain chunk cache with a 12-surface limit, recycled canvases, fixed-step physics, spatial hashing, object pools, bounded projectile/loot arrays, off-screen culling, and throttled HUD updates. Physics targets 60 steps per second, with at most three catch-up steps per render. Standard, Low, and Eco modes target 60, 30, and 24 FPS; coarse-pointer and reduced-motion devices start with reduced effects.

World simulation pauses while menus are open. Hidden tabs stop rendering and held movement, while quiz time remains wall-clock based. These controls reduce unnecessary work but do not guarantee a frame rate on every device.

## Python worker

Pyodide 0.28.3 and the CodeMirror editor are bundled. The IDE starts one browser worker lazily when a coding question opens and reuses it until stopped or failed. Python runs off the game UI thread. The worker source embeds the same `python-grader.py` that the native tests exercise.

The grader limits student source to 100,000 characters and captured output to 16,000 characters. Python execution is limited to two million trace events and approximately eight seconds; the worker client also uses a 15-second execution watchdog and a 90-second startup deadline. STOP terminates the worker but keeps the student's editor source. These are safeguards for a classroom activity, not a security sandbox or guarantee against browser memory exhaustion.

The four task checkers use bounded examples: factorial checks eight input values; tuple operations check three tuple variants and slice/immutability requirements; set operations check four lists, resulting set state and printed results; dictionary operations check three starting dictionaries and required updates/lookups. Set display order is not compared.

## Verification scope

The game core tests verify reusable terrain-cache limits and fixed-step timing. The bundled Pyodide integration test executes all four PDF answer programs in the actual WebAssembly runtime under Node. The browser UI suite uses a separate test-only native Python adapter and requires Playwright plus Chromium; those dependencies are not installed in this workspace. See `QA_RESULTS.md` for current run results and limits.
