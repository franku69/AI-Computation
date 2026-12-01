# BITBOUND — Lecture 11 AI Expedition

Same five-world group quiz, now using all 30 MCQs from the supplied CS111 Artificial Intelligence and Computation assessment. No programming tasks are required.

## Start

Extract the ZIP and double-click `START_GAME.bat` on Windows, or run `python launch_game.py` from the project folder. For a static host, deploy the contents of this folder. No build step or API key is needed. The existing bundled Python runtime, editor and worker remain available in the codebase but are not invoked by this question bank.

## Topic routes

| World | Shrines | Terminal |
|---|---|---|
| 1 — INTELLIGENCE FOUNDATIONS | Q1–Q4 | Q5, Q6, Q7 |
| 2 — PERCEPTION & REASONING | Q8–Q11 | Q12, Q13 |
| 3 — SEARCH & LEARNING | Q14–Q17 | Q18, Q19 |
| 4 — NEURAL & LANGUAGE NETWORKS | Q20–Q23 | Q24, Q25 |
| 5 — LLM & RESPONSIBLE AI | Q26–Q29 | Q30 |

All five guardians and all 30 questions are required. Four shrines per world; terminal slots retain their original counts of 3, 2, 2, 2, 1. Original question and option ordering is preserved. Q14 and Q19 use the supplied assessment's diagrams; Q21 and Q25 use the original values and formula.

## Rules

Team name only (no fixed member count), race timer, 30 class points, first two wrong submissions free, then minus one per wrong submission. Combat, equipment, guardians and portal progression are unchanged. Refreshing resets the campaign.

## Setup visual

The original `assets/Cozy_Christmas_1280x960_Smooth.gif` supplied by the user is embedded unchanged (200 frames, 10-second infinite loop). The browser plays it automatically on the setup screen.

## Teacher materials

`source/CS111_Lecture_11_30_Item_Assessment_Improved_Visuals_v2.docx` contains the instructor answer key. The in-game instructor panel (Ctrl+Shift+9) also shows the key. This is a client-side classroom game, not a secure exam. Do not distribute the instructor source as a student handout.

## Tests

Run `node tests/smoke_test.cjs`, `node tests/core_test.cjs`, and `python tests/browser_ide_test.py` (Playwright and Chromium required). Retained Python runtime tests use `tests/legacy_coding_fixture.json` only, not the live quiz. See QA_RESULTS.md.

### Christmas edition
The original 200-frame Christmas GIF plays in the setup and behind the gameplay canvas in all five worlds. Use a fresh browser port or hard refresh after replacing an earlier build.

## Winter combat update
Each world adds two snowmen (ranged snowballs) and two snow golems (five HP, telegraphed two-heart melee strikes) alongside the original mobs. Select Christmas Reindeer in setup and press R (or RIDE on touch) for 10 seconds of +60% running speed, followed by 20 seconds of active-play recovery. Ride ends on death or world transition. World 4 is Frost Werewolf; World 5 is Santa Claus. Boss HP, class points and quiz gates are unchanged.

### Christmas music (v6)
The supplied MP3 replaces the synthesized world and boss music. Playback starts after Begin Quiz, loops continuously across worlds, and is quieter during questions and menus. M toggles music, N toggles sound effects. Music pauses in hidden tabs and resumes from the same position. The original recording is unmodified; playback gain is reduced. Obtain the necessary music rights before publishing this build publicly.
