# Lecture 11 AI assessment — QA results

- PASS: 30 MCQs, four choices each, answer key matches the supplied DOCX, identical source JSON and JS bank, original world slot counts, source SHA-256, reference assets and JS syntax.
- PASS: Chromium browser regression (17 checks): all 30 unique MCQ submissions, two diagrams and both calculation tables, five terminal completion gates, original wrong-answer penalty, teacher key, final completion gate, and no JS errors. Local assets were inlined because HTTP loopback navigation was blocked in this environment. Test-only hooks bypass combat and platform navigation; this is not a full playthrough.
- PASS: core data structures, tile cache and fixed-step physics tests.
- PASS: retained Python client/worker protocol (19 assertions), native grader (22 assertions), bundled Pyodide (5 checks), and synthetic offline installer (7 assertions). These use legacy fixtures only, not the live AI quiz.
- Verified: core.js, Python IDE/client/worker/grader, bundled vendor files and launcher batch/setup scripts are byte-identical to original archive. Game.js changes are limited to assessment content, reference rendering, quiz labels, and version/report metadata. Existing mechanics were not redesigned.
- Not tested: real HTTP/HTTPS service-worker delivery, GitHub Pages deployment, Windows launcher, and manual combat/mobile playthrough. Cache version and asset list were updated to avoid stale question-bank delivery.
- The existing client-side architecture exposes answer keys to inspection. This is not a secure exam platform.

## Original Christmas GIF restoration

- Verified original GIF89a format, 1280 x 960, 200 decodable frames, 50 ms per frame, 10-second infinite loop, and byte-for-byte identity with the supplied ZIP asset.
- Updated image URL and service-worker cache revision; no gameplay or question changes. Live browser playback and cache migration not retested in this revision.

## Christmas background — all five worlds (v4)

- PASS: Chromium with inline local assets and test-only world selection: start by team name, all five worlds rendered over the native original GIF, transparent canvas sky, and visible animation while the game simulation was paused. No JavaScript errors.
- PASS: core and smoke tests, all 30 MCQs and answer key unchanged; original GIF byte-for-byte preserved. Legacy class/campus art removed; no live references remain in HTML/CSS/game/SW.
- HTTP navigation was blocked by the browser environment; service-worker cache migration and full manual combat/traversal were not exercised.

## Winter combat v5
- `node tests/core_test.cjs` and `node tests/smoke_test.cjs`: passed.
- `python tests/browser_ide_test.py`: 17 checks passed, including all 30 questions and scoring.
- `python tests/winter_combat_test.py`: 23 checks passed, including enemy spawn counts in all worlds, aimed snowball, telegraphed golem damage, actual movement speed and ride duration/cooldown, boss profiles and defeat transitions.
- Browser tests use local assets inlined and test-only hooks for deterministic combat and level selection. Live HTTP/service worker deployment, touch hardware, full manual traversal and difficulty balance were not tested.
- Original Christmas GIF and questions.js verified unchanged against supplied archive.

## v6 Christmas music
12 Chromium playback/control checks passed with inlined assets and 4 cached byte-range unit checks passed. Live HTTP navigation was blocked by the environment, so actual service-worker deployment and physical-device audio loudness were not verified. Core engine tests passed.
