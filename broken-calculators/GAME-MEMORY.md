# GAME-MEMORY — Broken Calculators

> For any AI working on this game for Calvin Khor (GitHub `ckhor94-hub`).
> Last updated: 2026-12-09 (AWST). Repo: `ckhor94-hub/maths-games/broken-calculators`, branch `main`.
> Master project memory (read first): https://ckhor94-hub.github.io/maths-games/PROJECT-MEMORY.md
>
> Read first: the master file (single-line pointer above; it stays in
> `math-rush` interim until Calvin creates a top-level repo), then this file.
> This file merges the game summary with the FULL former
> `prototype/HOW-TO-CHANGE-TOPIC.md` (merged 2026-12-09 per Calvin: "how to
> change topic should be put inside each game's MD"); that old path is now a
> thin redirect stub. Do not work from the summary alone — the merged
> how-to-change-topic section below has the schema, slug rules, validation,
> push scope, verification and return link.
>
> **Update rule:** whenever you change this game, a topic, a link, tracking,
> the teacher board or its status, update this file and the master
> `PROJECT-MEMORY.md` in the same push. Keep entries short, factual and
> dated. Teacher page: https://ckhor94-hub.github.io/maths-games/

## What this game is

Calculator puzzles: make a target number on a calculator where some keys are
broken (disabled) and extra keys may be added. Each puzzle needs 3 different
expressions using only working keys to earn 3 stars and advance; duplicate
expressions do not count. The full original has a home hub, tutorial, 36
levels, a scientific calculator, teacher warm-up and built-in Challenge
Packs. Original: https://ckhor94-hub.github.io/maths-games/broken-calculators/

## Original vs prototype

- Original (repo root) is the working game and is already English-only
  (checked 2026-12-09: all text English, no language selector). Keep it
  English-only with no selector; proofread for Year 7/8. Never edit working
  original files for a topic/tracking change.
- Prototype (`prototype/`,
  https://ckhor94-hub.github.io/maths-games/broken-calculators/prototype/) mirrors the
  original `index.html` with `<base href="../">`, so the original engine loads
  untouched and every original feature works; without `?topic=` it is the
  original game. `prototype/app-proto4.js` fetches
  `prototype/topics/<slug>.json` and drives the original calculator scene for
  custom puzzle packs. Progress persists per topic+difficulty.
- Do not remove the p5 `touchStarted` polyfill in `prototype/index.html`:
  the bundled p5 v2 removed `Element.touchStarted()`, which every original
  scene uses; without the polyfill Play/puzzle start breaks.

## Student links, topics, difficulties

- One link, no menus/choices for students; it skips the hub straight to
  puzzle 1 of the pack:
  `https://ckhor94-hub.github.io/maths-games/broken-calculators/prototype/?topic=<slug>&difficulty=general|extension`
  plus optional `&session=<code>` only for live tracking.
- `general` = the 12 general puzzles; `extension` = the 6 extension puzzles; a
  single-band link is only that band's 6 puzzles, so warn Calvin it is
  shorter than 15 minutes.
- Example: https://ckhor94-hub.github.io/maths-games/broken-calculators/prototype/?topic=fractions&difficulty=general
- Custom packs (samples, awaiting Calvin's approval — status
  `sample-awaiting-teacher-approval`): `fractions`, 18 puzzles, 12 general /
  6 extension after relabelling. `percentages-indices` was deleted 31 Dec 2026 on
  Calvin's word; an old link to it opens the original game's home screen.

## Puzzle schema — summary

Full schema and validation steps are in the merged how-to-change-topic section below.
Multiple-choice and typed answers do not fit this game; custom topics are
puzzle packs in `prototype/topics/<slug>.json` (lowercase kebab-case slug
matching the file name). Each puzzle: `id`, `difficulty`, `target` (number),
`brokenKeys`, `extraKeys` (only `. ( ) ± ^ √` may be added), `prompt`,
`solutions` (exactly 3 distinct verified expressions using only allowed keys,
written as plain keystrokes like `3/4`, `5^2`, `√(81)`; never shown to
students) and `note`. Solutions are checked by the original
`eval(expr) == target`, so each must equal the target exactly in JS floating
point (prefer dyadic decimals; there is no `%` key — percentages are made as
decimals). Validate every puzzle in node before showing Calvin.

## Maths rendering

- KaTeX is bundled in `prototype/katex/` (no CDN) and renders pack
  descriptions and puzzle prompts in the banner above the calculator, with
  stacked fractions. Put maths in `\(...\)` delimiters, e.g.
  `\(\frac{3}{4}\)`, `\(35\%\)`, `\(3^2\)`; escape backslashes in JSON.
  Raw LaTeX must never be visible to students — if it is, that is a bug.
- The calculator itself (keys, display, target) is the original UI and stays
  plain numbers, so fraction/percentage prompts also reveal the decimal target.

## Live tracking and teacher board

- With `&session=<code>`, `prototype/session-tracker-v3.js` asks the student's
  name once (nicknames/first names only) and reports puzzles solved, solutions
  found (stars), attempts, current puzzle and topic, with per-topic peaks and
  a per-topic breakdown. No session = nothing sent, game unchanged. State
  comes from the student browser and can be faked — fun only, not grades.
- Teacher board: https://ckhor94-hub.github.io/maths-games/broken-calculators/prototype/board/?session=<code>
  (ranked live table, polls every 3s).
- Firebase rules tightened 2026-12-10 (no expiry). See master PROJECT-MEMORY.md and repo-root `firebase-rules.json`. Tracker records must keep `name` (max 40 chars) and `updatedAt`, session code max 40 chars, or writes get 401. Never reproduce Firebase credential/config values
  in chat or docs.

## Calvin's rules that bite here

- Calvin approves puzzles before pushing as final; keep samples labelled
  `sample-awaiting-teacher-approval` until he approves.
- Cache-busting: GitHub Pages caches ~10 minutes. On any JS change rename the
  asset (currently `app-proto4.js`, `session-tracker-v3.js`) and bump `?v=`;
  never reuse a JS filename for changed code. If Calvin sees the old version,
  hard-refresh or add `&v=<new>`.
- Verify live before reporting: prototype page, topic JSON and board return
  200; student link opens straight on puzzle 1; prompt shows stacked
  fractions with no raw LaTeX; a verified solution earns a star, a
  wrong/duplicate earns none; 3 solutions advance; Back shows the pack grid;
  "Original game" reaches the hub and original levels still play. Label
  anything not verified honestly.
- Browser "dangerous site" false positives on `ckhor94-hub.github.io` are
  intermittent and known; they are not caused by this game.

## Status / issues (2026-12-09)

- Live and full-feature; 2026-12-09 fixes (commit `1a4b251`: readable display
  + expression echo, keypad fits short screens, Back to pack grid, persisted
  progress, attempts counted on pointerdown, target wrap, per-topic board
  peaks) passed live-browser re-test.
- Sample pack `fractions` awaiting Calvin's approval.

## Pointers

- Detailed instructions: merged into this file below (former
  `prototype/HOW-TO-CHANGE-TOPIC.md` is now a redirect stub to here).
- Master project memory: see the single-line pointer at the top of this file.
- Teacher page: https://ckhor94-hub.github.io/maths-games/
- Original game: https://ckhor94-hub.github.io/maths-games/broken-calculators/
- This file live: https://ckhor94-hub.github.io/maths-games/broken-calculators/GAME-MEMORY.md

---

# How to change topic — full instructions (merged 2026-12-09)

> Merged verbatim 2026-12-09 from `prototype/HOW-TO-CHANGE-TOPIC.md` into
> this root `GAME-MEMORY.md` per Calvin, preserving all detail (schema, slug
> rules, validation, push scope, verification, return link). The old path
> `prototype/HOW-TO-CHANGE-TOPIC.md` is now a thin redirect stub to this
> file. Where the merged text below refers to "this file" / the how-to file,
> it now means this merged section of `GAME-MEMORY.md`; update this file
> (not the stub) and the master file in the same push as any change.

# Broken Calculators topic prototype — instructions for AI agents

Reader: an AI agent (Muse / ChatGPT / Claude) asked by Calvin to add or change a topic/pack. Calvin does not edit files himself. Read the master `PROJECT-MEMORY.md` first (in `ckhor94-hub/maths-games` → `PROJECT-MEMORY.md` (root)), then this file.

## What this is

- Repo: `ckhor94-hub/maths-games/broken-calculators`, branch **`main`** (was `master` in the old repo), MIT. Live original: https://ckhor94-hub.github.io/maths-games/broken-calculators/
- Prototype lives in `prototype/` at repo root, served at https://ckhor94-hub.github.io/maths-games/broken-calculators/prototype/
- FULL-FEATURE prototype (built 9 Dec 2026): `prototype/index.html` mirrors the original `index.html` but with `<base href="../">`, so the ORIGINAL engine loads untouched from `../` — `libraries/p5.js`, every `scene*.js`, `game.js`, `css/style.css`, fonts in `assets/`. Nothing is reimplemented or dropped: home hub, tutorial, 36 levels, scientific calculator, teacher warm-up, and the built-in Challenge Packs (fractions/decimals, negatives/BODMAS, indices/roots) all work. Without `?topic=` the prototype page is the original game.
- Multiple-choice does not fit this game. Custom topics are **puzzle packs**: target number + broken keys + extra keys, played on the original calculator scene. Each puzzle needs **3 different expressions** using only working keys (the original 3-star rule) to advance.
- Student link skips the hub straight to puzzle 1 of the pack: `?topic=<slug>&difficulty=general|extension` (+ `&session=<code>` only for live tracking). A link contains only that band's puzzles (samples: 12 general / 6 extension, so an extension link is shorter — say so). Back from a puzzle goes to the pack grid, which has an "Original game" button back to the untouched hub.
- How it hooks in: `prototype/app-proto4.js` fetches `prototype/topics/<slug>.json` and drives the original `calcScreen` exactly like the built-in `startChallengeLevel()` in `game.js` (`brokenKeys`, `target`, `extraKeys`, `levelLabel`, `storageKey`, `backTarget`, `onComplete`, then `makeCalcButtons()` + `makeBrokenKeys()`). Progress persists per topic+difficulty in localStorage `proto_bc_progress_<slug>_<difficulty>` (peak stars, solved ids, found expressions, attempts, position; legacy `proto_bc_<slug>_<difficulty>_<puzzleId>` solved keys still honoured), so reload resumes the first unsolved puzzle with stars/attempts intact. A prompt banner (KaTeX) is inserted above the calculator display; it hides outside custom puzzles.
- NEVER edit working original files (root `*.js`, `index.html`, `css/`, `assets/`, `libraries/`) for a topic change. Topic changes touch only `prototype/topics/<slug>.json` (plus teacher manifest/master memory, per master file — unless Calvin/the task says not to). Engine changes touch only `prototype/index.html` / a NEW cache-busted `prototype/app-protoN.js`, and must keep every original feature above.
- Honest limits: the calculator target is always shown as a plain decimal/integer (original topbar), so fraction/percentage prompts also reveal the decimal target; solutions are checked by the original `eval(expr) == target`, so every verified solution must equal the target **exactly** in JS floating point (prefer dyadic decimals like 0.125, 2.75; test `1/25 === 0.04` style cases in node); duplicate expressions don't count toward the 3 stars (original rule); there is no `%` key, so percentages are made as decimals.

## Add a topic (puzzle pack)

1. Slug: lowercase kebab-case, e.g. `fractions`, `percentages-indices`, `negatives-year8`. File: `prototype/topics/<slug>.json`. Slug in file must match file name.
2. Schema: `{slug,title,yearLevel,subject,strand,games:["broken-calculators"],difficultyBands:["general","extension"],difficultyMode:"pick-one-band",estimatedMinutes,status,description,howItWorks,puzzles:[...]}`.
3. Puzzle: `{id,difficulty:"general|extension",target:number,brokenKeys:[keys],extraKeys:[keys],prompt,solutions:[3 strings],note}`.
   - Base keys always present: digits `0`–`9`, `+ - * /`, plus `CE` and `=` (never breakable). `extraKeys` may add any of `. ( ) ± ^ √` (the original `EXTRA_KEY_DEFS`); anything else is ignored by the engine. `brokenKeys` lists keys (base or extra) that are disabled for that puzzle.
   - `solutions`: exactly 3 **verified** expressions, distinct, using only allowed keys (base + extra − broken). Write them with canonical keys: `*` and `/` (not × ÷), `^` for power, `√(81)` for square root. They are proof the puzzle is solvable 3 ways — they are never shown to students.
   - `prompt`: what to make, e.g. `"Make \\(\\frac{3}{4}\\). Find 3 different ways."` (see KaTeX rules below). `note`: one line on the maths idea (AI/teacher facing, not shown in game).
4. About 12 general + 12 extension puzzles for new topics. Difficulty should come from the maths (fraction/percentage/index idea) and the broken keys, not just bigger numbers.
5. Validate before showing Calvin (all must pass):
   - JSON parses; ids unique; bands balanced; every `brokenKeys`/`extraKeys` entry is a real key.
   - For every puzzle: 3 distinct solutions, every character an allowed key, and in node `eval(solution.replace(/√/g,'Math.sqrt').replace(/\^/g,'**')) === target` exactly (no tolerance — the game uses `==`).
   - Render-check every prompt formula with KaTeX `renderToString(..., {throwOnError:true})`.
6. Show puzzles to Calvin and get approval before pushing as final. Set `status` to `sample-awaiting-teacher-approval` until he approves.
7. Push only `prototype/` files (snapshot push, UTF-8 only). Verify live (allow Pages deploy lag): prototype page, topic JSON and board return 200; student link opens straight on puzzle 1 of the pack (not the hub, not another pack); banner shows the prompt with stacked fractions and no raw LaTeX; a verified solution earns a star, a wrong/duplicate expression shakes and earns none; 3 solutions show the congrats overlay and advance; Back shows the pack grid; "Original game" reaches the hub and an original level + a built-in Challenge Pack level still play; original URL still loads.
8. Cache: GitHub Pages caches ~10 minutes. If JS changes, rename the asset (`app-proto3.js`, `session-tracker-v3.js`) and bump the `?v=` in `prototype/index.html`; never reuse a JS filename for changed code. Tell Calvin to hard-refresh or add `&v=<new>` if he sees the old version.
9. Update teacher index + master memory per the master file's pointers (manifest row: studentUrlTemplate `https://ckhor94-hub.github.io/maths-games/broken-calculators/prototype/?topic={topic}&difficulty={difficulty}`, board `https://ckhor94-hub.github.io/maths-games/broken-calculators/prototype/board/?session=<code>`), unless the task explicitly says not to.
10. Return student link: `https://ckhor94-hub.github.io/maths-games/broken-calculators/prototype/?topic=<slug>&difficulty=general`

## Rendering rule — KaTeX LaTeX in \(...\) delimiters

- KaTeX is bundled in `prototype/katex/` (JS + CSS with embedded fonts, MIT licence alongside). No CDN. It renders the pack description and puzzle prompts in the banner/pack screen. The calculator itself (keys, display, target) is the original p5/DOM UI and stays plain numbers.
- Put maths inside inline delimiters `\(...\)`: fractions `\(\frac{1}{4}\)` (stacked: numerator above denominator), mixed numbers `\(1\frac{1}{2}\)`, percentages `\(35\%\)`, indices `\(3^2\)`, surds `\(\sqrt{2}\)`.
- In JSON, backslashes must be escaped: write `"\\(\\frac{1}{4}\\)"` in the file so the parsed string is `\(\frac{1}{4}\)`.
- `solutions` stay PLAIN calculator keystrokes students could press: `"3/4"`, `"5^2"`, `"√(81)"`. Never put LaTeX in solutions.
- Fallback: if KaTeX fails, the loader shows readable plain maths (`1/4`, `35%`). Raw LaTeX (`\frac{1}{4}`) must NEVER be visible to students — if you see it, that is a bug; do not ship.
- Validation: every `\(` has a matching `\)`, braces balanced, no solution contains a backslash, render-check all formulas, browser-check at least one fraction prompt (stacked) and one percentage/index prompt.

## Live session tracking (added 9 Dec 2026)

- Student link may carry `&session=<code>` (teacher page session box adds it automatically). Only then does `prototype/session-tracker-v3.js` ask the student's name (once per session code) and write live metrics to Firebase Realtime Database (maths-quiz-game project) under `game-sessions/broken-calculators/<code>/<studentId>` via REST. No session = no name prompt, nothing sent, game unchanged.
- Metrics: `puzzlesSolved` (puzzles completed with 3 stars this visit), `solutionsFound` (total stars), `attempts` (presses of the `=` key on custom puzzles), `currentPuzzle`/`totalPuzzles`, `topic`, `difficulty`. The loader exposes them as `window.__bcProtoState`; if that shape changes, update the tracker (new cache-busted filename + script tag).
- Teacher board: https://ckhor94-hub.github.io/maths-games/broken-calculators/prototype/board/?session=<code> — ranked live table (puzzles solved, solutions, attempts, on puzzle, topic, last active), polls every 3s.
- Names go to Firebase: nicknames/first names safer. State comes from the student browser and can be faked — fun only, not grades. Firebase rules tightened 2026-12-10 (no expiry). See master PROJECT-MEMORY.md and repo-root `firebase-rules.json`. Do not reproduce Firebase apiKey/config values in chat or docs; REST needs only the database URL already in the tracker/board.

## Existing packs (samples, awaiting Calvin's approval)

- `fractions` — 18 puzzles (12 general / 6 extension), extra keys `. ( )`. Student link: https://ckhor94-hub.github.io/maths-games/broken-calculators/prototype/?topic=fractions&difficulty=general

## Fix 2026-12-09 — Play button / puzzle start (p5 v2 touchStarted)

- Root cause: the bundled `libraries/p5.js` is p5 v2, which removed
  `p5.Element.prototype.touchStarted()`. Every original scene uses it
  (home Play, Back, level tiles, calculator back). The first call threw,
  sketch setup halted, Play had no handler and the calculator layout never
  finished — puzzle would not start.
- Fix (prototype only, originals untouched): `prototype/index.html` installs
  a `touchStarted` polyfill (pointerdown, duplicate-suppressed) immediately
  after loading p5.js and before any scene script. Do not remove it unless
  the original scenes stop using `touchStarted` or p5 restores it.
- Cache-busted to `app-proto2.js?v=2` / `session-tracker-v2.js?v=2`.

## Fix 2026-12-09 — audit fix-all (`app-proto4.js?v=4`, `session-tracker-v3.js?v=3`)

- Display readable: prototype CSS gives the display a solid black panel with
  border (was white-on-transparent over a large empty flex gap) and compact
  height; `app-proto4.js` adds a high-contrast echo line above the display
  showing the expression being typed and, after `=`, its result
  (`3÷4 = 0.75 ✓ star 1 of 3` / `… — not the target, try again`).
- Keypad fits short screens: the grid flexes to exactly the remaining
  `100dvh` with `grid-auto-rows:minmax(0,1fr)` rows, so the bottom extra-key
  row (`. ( ) ^ √`) never clips at 1920×1000 or shorter; no scrolling.
- Back from a custom puzzle: intercepted on `pointerdown` (capture) and calls
  `showPackScreen(false)`; the original `back()` only un-hid the empty
  `#protoPackScreen` div (blank white page). A 500ms safety net also builds
  the grid if anything un-hides it empty. Original-level Back is unchanged.
- Persistence: see progress key above; pack grid shows ★/☆ per puzzle.
  Tracker/board per-topic peaks + breakdown: see tracking section above.
- Attempts counted on `pointerdown`, not `click` (3rd correct press opens
  congrats/advances and its click was lost — undercount by one).
- Target wrap: topbar label is now short (`Puzzle 2/18 · Target: 0.25`, pack
  title stays in the banner) and the topbar is `nowrap`, so the
  percentages-indices target no longer wraps under the header.
- English: the ORIGINAL game was checked 2026-12-09 and is already
  English-only (`<html lang="en">`, all scenes/tutorial/challenge-pack text
  English, no language selector anywhere), proofread for Year 7/8 — no
  original-file language edits were needed; MIT attribution/licence kept.
  Prototype is likewise English with no selector. Do not regress the p5
  `touchStarted` polyfill in `prototype/index.html`.

## 2026-12-09 update: original vs prototype engines
The original (root `index.html`) runs p5 0.6 from `original/` (upstream's p5 2.4 upgrade was untested and broke
it). The prototype (`prototype/index.html`, `<base href="../">`) loads p5 2.4 from `libraries/` and the root
`scene*.js` files plus its touchStarted shim, and sets `p5.disableFriendlyErrors`. Keep the two separate.

## General / Extension levels (10 Dec 2026)

- Only two difficulty levels now: `difficulty=general|extension`. A link serves only that band, in file order. Legacy links still work: `auto`/`easy`/`medium`/invalid → general, `hard` → extension.
- Existing sample topics were relabelled (easy+medium → general, hard → extension), so counts are uneven (mostly 12 general / 6 extension). New topics: about **12 General and 12 Extension** questions/levels/puzzles per topic, `difficultyBands:["general","extension"]`, `difficultyMode:"pick-one-band"`, `strand` one of Number and Algebra / Measurement and Geometry / Statistics and Probability.
- loader is `prototype/app-proto5.js?v=5`. Teacher page is topic-first cards with Preview (answers shown); manifest entries carry `topicGroup`, `strand`, `questionCounts`, `topicFile` — see root HOW-TO-UPDATE-TEACHER-INDEX.md.

## Year 7 General course check (1 Jan 2027)

The Year 7 Fractions pack is listed for equivalent-fraction work in Term 2. All 54 example expressions produce their targets using the available keys.
