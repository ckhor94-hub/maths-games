# GAME-MEMORY — LLL Algebra

> For any AI working on this game for Calvin Khor (GitHub `ckhor94-hub`).
> Last updated: 2026-12-09 (AWST). Repo: `ckhor94-hub/maths-games/lll-algebra`, branch `main`.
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

Step-by-step algebra: students solve an equation/expression by picking the
right move at each step. The full original has 13 built-in topics plus Daily
Challenge, Mixed Review, Endless, Tricky spots, achievements, stars, hints
(−2 pts), "Show me" replay after 2 wrong taps, formula sheets, settings and
Chalky. Original: https://ckhor94-hub.github.io/maths-games/lll-algebra/

## Original vs prototype

- Original (repo root) is the working game. Never edit working original files
  for a topic/tracking change. Language exception (Calvin, 2026-12-09): the
  original itself was converted to English-only — Japanese removed from
  original and prototype (commit `c73f167`), no language selector anywhere,
  stored language (`lll_lang`) forced to `en`. Keep it that way; proofread
  English for Year 7/8.
- Prototype (`prototype/`, https://ckhor94-hub.github.io/maths-games/lll-algebra/prototype/)
  is a loader: it fetches the original `../index.html`, runs the original
  engine with all features, and merges a custom topic from
  `prototype/topics/<slug>.json` as its own topic after the 13 built-ins.
  Anchored string patches assert exactly once; if the original changes shape
  the loader shows a visible error instead of a half-patched game.
- Do NOT enable the repo's Cloudflare deploy workflow (it needs secrets).

## Student links, topics, difficulties

- One link, no menus/choices for students:
  `https://ckhor94-hub.github.io/maths-games/lll-algebra/prototype/?topic=<slug>&difficulty=general|extension`
  plus optional `&session=<code>` only for live tracking.
- `general` serves the 12 general levels; `extension` the 6 extension levels (15+ minute
  activity); a single-band link is only that band's 6 levels, so warn Calvin
  it is shorter.
- Example: https://ckhor94-hub.github.io/maths-games/lll-algebra/prototype/?topic=linear-equations&difficulty=general
- Custom topics (samples, awaiting Calvin's approval — status
  `sample-awaiting-teacher-approval`): `linear-equations` and
  `expanding-brackets`, each 18 levels, 12 general / 6 extension after relabelling. Each has
  5 formula-sheet entries injected by the loader; add entries for any new slug.

## Question (level) schema — summary

Full schema and validation steps are in the merged how-to-change-topic section below.
Topic file `prototype/topics/<slug>.json` (lowercase kebab-case slug matching
the file name) holds metadata plus `levels`. Each level is the engine's native
pick-the-right-move format: `id` (`custom-<slug>-<difficulty>-<NN>`),
`difficulty`, `type: "custom"`, `equation`, `answer`, `basePoints`, `steps`
(each with `action`/`value`/`target`/`result`), `hints` (one per step) and
`explanation` (shown only after solving). Only algebra-shaped topics fit;
generic multiple-choice does not. Wrong taps retry the same step with no
answer leak. Independently recompute every level before showing Calvin.

## Typed answers and maths rendering

- No typed answers: this engine is move-choice only, so the project's
  typed-question rule does not apply here.
- No KaTeX (do not add it). Maths uses the engine's native notation: stacked
  fractions `{top}/{bottom}` (numerator above denominator), powers `x^3`/`x²`,
  subscripts `x_1`, roots `√16`. Never put LaTeX (`\frac`) in topic files —
  it would show raw.

## Live tracking and teacher board

- With `&session=<code>`, `prototype/session-tracker-v4.js` asks the student's
  name once (nicknames/first names only) and reports levels solved, correct/
  answered moves, accuracy and a per-topic breakdown with per-topic peaks
  (totals accumulate across topics and never go backwards). No session =
  nothing sent, game unchanged. State comes from the student browser and can
  be faked — fun only, not grades.
- Teacher board: https://ckhor94-hub.github.io/maths-games/lll-algebra/prototype/board/?session=<code>
  (ranked live table, polls every 3s).
- Firebase rules tightened 2026-12-10 (no expiry). See master PROJECT-MEMORY.md and repo-root `firebase-rules.json`. Tracker records must keep `name` (max 40 chars) and `updatedAt`, session code max 40 chars, or writes get 401. Never reproduce Firebase credential/config values
  in chat or docs.

## Calvin's rules that bite here

- Calvin approves questions before pushing; keep samples labelled
  `sample-awaiting-teacher-approval` until he approves.
- Cache-busting: GitHub Pages caches ~10 minutes. On any JS change rename the
  asset (currently `app-proto-v3.js`, `levels-proto-v2.js`,
  `session-tracker-v4.js`) and bump `?v=`; never reuse a JS filename for
  changed code. If Calvin sees the old version, hard-refresh or add `&v=<new>`.
- Verify live before reporting: Pages URLs return 200, student link opens
  straight into the custom set, wrong tap retries without leaking, hint and
  explanation work, home still lists the 13 built-ins plus the custom card,
  a built-in topic still plays, board shows the session. Label anything not
  verified honestly.
- Browser "dangerous site" false positives on `ckhor94-hub.github.io` are
  intermittent and known; they are not caused by this game.

## Status / issues (2026-12-09)

- Live and full-feature; 2026-12-09 fixes (English-only original, Home
  buttons, boot overlay, bubble overflow, custom formula sheets, tracker-v4
  aggregate) passed live-browser re-test.
- Sample topics `linear-equations` / `expanding-brackets` awaiting Calvin's
  approval.
- Known fragility: the loader patches the original by exact string anchors;
  a future original update changing those lines makes the prototype show its
  error banner until anchors are updated (original unaffected).

## Pointers

- Detailed instructions: merged into this file below (former
  `prototype/HOW-TO-CHANGE-TOPIC.md` is now a redirect stub to here).
- Master project memory: see the single-line pointer at the top of this file.
- Teacher page: https://ckhor94-hub.github.io/maths-games/
- Original game: https://ckhor94-hub.github.io/maths-games/lll-algebra/
- This file live: https://ckhor94-hub.github.io/maths-games/lll-algebra/GAME-MEMORY.md

---

# How to change topic — full instructions (merged 2026-12-09)

> Merged verbatim 2026-12-09 from `prototype/HOW-TO-CHANGE-TOPIC.md` into
> this root `GAME-MEMORY.md` per Calvin, preserving all detail (schema, slug
> rules, validation, push scope, verification, return link). The old path
> `prototype/HOW-TO-CHANGE-TOPIC.md` is now a thin redirect stub to this
> file. Where the merged text below refers to "this file" / the how-to file,
> it now means this merged section of `GAME-MEMORY.md`; update this file
> (not the stub) and the master file in the same push as any change.

# LLL Algebra topic prototype — instructions for AI agents

Reader: an AI agent (Muse / ChatGPT / Claude) asked by Calvin to add or change a topic. Calvin does not edit files himself. Read the master `PROJECT-MEMORY.md` in `ckhor94-hub/maths-games` (root) first and follow Calvin's rules there.

## What this is

- Repo: `ckhor94-hub/maths-games/lll-algebra` (MIT, see `../LICENSE`), branch `main`. Original plays at https://ckhor94-hub.github.io/maths-games/lll-algebra/ — step-by-step "pick the right move" equation solving, 13 built-in topics.
- Prototype lives in `prototype/` at repo root, served at https://ckhor94-hub.github.io/maths-games/lll-algebra/prototype/
- Architecture (full-feature; original English-only since 2026-12-09):
  - `prototype/index.html` is a thin shell. `prototype/app-proto-v3.js` fetches the ORIGINAL `../index.html`, adopts its markup, rewrites `core/` paths to `../core/`, loads `../core/theme.js` + `../core/i18n.js`, then runs the original inline engine module with imports rewritten to `../` — except `levels.js`, swapped for `prototype/levels-proto-v2.js`.
  - `levels-proto-v2.js` imports the original levels from `../levels.js`, fetches `prototype/topics/<slug>.json`, and re-exports merged `LEVELS` / `LEVELS_BY_TOPIC_AND_DIFFICULTY` / `ACHIEVEMENTS` / `TIER_TIPS` plus `CUSTOM_TOPIC` / `CUSTOM_LINK`. The custom set becomes its own topic `custom-<slug>` appended after the 13 built-ins, with its own home card, level select, tutorial and achievements.
  - Small anchored string patches in `app-proto-v3.js` register the custom label/sample/card/tutorial, use prototype-only localStorage keys (`lll_algebra_proto_<slug>_progress` etc., so original progress is never touched), force English (original is English-only, no selector), add custom-topic formula-sheet entries, and route student links straight into the custom set. Every patch anchor is asserted exactly once; if the original file changes shape the loader shows a visible error instead of a half-patched game. If you change a patch, rename the asset (`app-proto-v4.js`, `levels-proto-v3.js`, `session-tracker-v5.js`) and bump the `?v=` in `prototype/index.html` / the import URL in `app-proto-v3.js` — never reuse a JS filename for changed code (GitHub Pages caches ~10 minutes).
  - Everything original keeps working: all 13 topics, Daily Challenge, Mixed Review, Endless, Tricky spots, achievements, stars, hints (−2 pts), "Show me" replay after 2 wrong taps, formula sheets, settings (sound/theme/reset), Chalky. Custom levels can appear in Daily/Review/Endless/Tricky like built-ins. Formula sheet: `app-proto-v3.js` injects entries for `linear-equations` and `expanding-brackets` into `TOPIC_FORMULAS`, so custom levels get the 📐 button like built-ins with formulas. Add entries there for any new custom slug.
- Student link skips menus and the intro: `?topic=<slug>&difficulty=general|extension` (+ `&session=<code>` only for tracking). A link starts at that band's first level and ends at its last custom level (no ramping into the other band). No `?topic=` = normal home screen with the custom card (default topic `linear-equations`). Unknown/broken slug = original game plus a visible "topic could not be loaded" banner.
- NEVER edit working original files (root `index.html`, `levels.js`, `choices.js`, etc.) for a topic change. Language exception (Calvin 2026-12-09): the original itself is now English-only — Japanese strings removed from `strings.js`/`levels.js`/`formulas.js`, `core/i18n.js` defaults to English and never builds a selector, Settings/top-bar language controls removed, stored `lll_lang` forced to `en`. Do NOT enable the repo's Cloudflare deploy workflow (needs secrets). Topic changes touch only `prototype/topics/<slug>.json` (plus teacher manifest, below).

## Add a topic

1. Slug: lowercase kebab-case, e.g. `linear-equations`, `quadratics-year9`. File: `prototype/topics/<slug>.json`. Only algebra-shaped topics fit (equations, brackets, quadratics, inequalities, expressions…); generic multiple-choice does not — levels are step-by-step move choices in the engine's own format.
2. Schema:
   ```json
   {
     "slug": "linear-equations",
     "title": "Linear Equations",
     "description": "Solve for x, one move at a time",
     "sample": "2x + 5 = 17",
     "tutorialBody": "One or two sentences Chalky says in the topic tutorial.",
     "tutorialTips": ["tip 1", "tip 2", "tip 3"],
     "yearLevel": 8,
     "subject": "Mathematics",
     "strand": "Number and Algebra",
     "games": ["lll-algebra"],
     "difficultyBands": ["general", "extension"],
     "difficultyMode": "pick-one-band",
     "estimatedMinutes": 18,
     "status": "sample-awaiting-teacher-approval",
     "levels": [ /* level objects, below */ ]
   }
   ```
3. Level object (engine format, as in `../levels.js`):
   ```json
   {
     "id": "custom-linear-equations-easy-01",
     "difficulty": "easy",
     "type": "custom",
     "equation": "2x + 5 = 17",
     "answer": 6,
     "basePoints": 10,
     "steps": [
       { "action": "subtract", "value": 5, "target": "both-sides", "result": "2x = 12" },
       { "action": "divide", "value": 2, "target": "both-sides", "result": "x = 6" }
     ],
     "hints": ["Undo the + 5 first.", "Then divide both sides by 2."],
     "explanation": "Shown only after the level is solved."
   }
   ```
   - `id`: `custom-<slug>-<difficulty>-<NN>`, unique. The session tracker counts solved levels by the `custom-<slug>-` prefix — keep it.
   - `answer`: number for equations (final step `result` must be `"x = <answer>"`), or the simplified expression string for expression levels (final `result` equals it).
   - `hints`: one per step, same length as `steps`. Hints cost points in-game; they may name the move (that is the original game's hint behaviour) but explanations show only after solving. Wrong taps retry the same step with no answer leak (engine behaviour).
   - Step actions the engine supports (see the vocabulary comment at the top of `../levels.js`): `add`, `subtract`, `multiply`, `divide`, `add_x`, `subtract_x` (numeric `value`; distractors generated, optional `traps: [3 numbers]`), and authored-choice actions `expand`, `simplify`, `factor`, `roots`, etc. (string `value` = correct choice, `wrong` = exactly 3 unique wrong choices that are real student mistakes, optional `wrongKinds`, `target`: `"left"`, `"right"` or `"expression"`, optional `collect: "x"|"number"` for simplify prompts).
   - add/subtract/add_x/subtract_x values are always positive; only multiply/divide may be negative.
   - Maths notation is the engine's own (no KaTeX in this game — do not add it; it would break the pixel font/typewriter): stacked fractions `{x}/{2}` (drawn numerator above denominator), powers `x^3` / `x²`, subscripts `x_1`, roots `√16`. Plain `x/2` stays inline — use `{x}/{2}` when a stacked fraction is wanted. Never put LaTeX (`\frac`) in topic files; it would show raw.
4. Counts: about 12 general + 12 extension levels for new topics, enough steps for a 15+ minute activity.
5. Validate before showing Calvin (all must pass): JSON parses; slug matches file name; general/extension bands (about 12 + 12 for new topics); unique ids; hints length = steps length; every `wrong` has 3 unique options, none equal to `value`; independently recompute every level — substitute `answer` into `equation` (or evaluate expression levels at several x values) and check each step's `result` follows from the previous line. The two sample topics were checked this way with a script.
6. Show questions to Calvin and get approval before pushing. Keep `"status": "sample-awaiting-teacher-approval"` until he approves.
7. Push only `prototype/topics/<slug>.json` (plus teacher manifest) via the GitHub snapshot-push procedure. Verify live (allow Pages deploy lag): topic JSON returns 200; student link opens straight into custom Easy 1 (title/sample match the topic, not a fallback), wrong tap retries without leaking, hint works, solving shows the explanation and Next level, home screen still lists all 13 built-ins plus the custom card, a built-in topic still plays. If stale, hard-refresh or add `&v=<new>`.
8. Update teacher index: in `ckhor94-hub/maths-games`, root `manifest.json`, add LLL Algebra custom rows, studentUrlTemplate `https://ckhor94-hub.github.io/maths-games/lll-algebra/prototype/?topic={topic}&difficulty={difficulty}`. Follow that repo's `HOW-TO-UPDATE-TEACHER-INDEX.md`. Also update the master `PROJECT-MEMORY.md` in the same push whenever a game/topic/tracking status changes.
9. Return student link: `https://ckhor94-hub.github.io/maths-games/lll-algebra/prototype/?topic=<slug>&difficulty=general`

## Existing topics (samples awaiting Calvin's approval)

- `linear-equations` — 18 levels (12 general / 6 extension), 40 steps: one/two-step, stacked-fraction coefficients, x on both sides, negatives, brackets, clearing fractions.
- `expanding-brackets` — 18 levels (12 general / 6 extension), 59 steps: single brackets, negative outside, brackets both sides, double brackets, expand-and-simplify expressions, fractional coefficient.

## Live session tracking (added 9 Dec 2026)

- Student link may carry `&session=<code>` (teacher page session box adds it automatically). With a session, `prototype/session-tracker-v4.js` asks the student's name once, then writes levels solved (total custom-topic levels cleared in the save — baseline subtraction was removed 2026-12-09 because it reported 0 when clearing a level already in the save on replay/rejoin; solve events via the complete overlay are also counted, and sends are delayed after a correct move so the engine's save is read), correct moves, answered moves and topic to Firebase Realtime Database (maths-quiz-game project) under `game-sessions/lll-algebra/<code>/<studentId>` via REST, heartbeat every 30s. No session = nothing sent, game unchanged. Totals accumulate across topics (v4): each topic keeps its own persisted entry (`lll_algebra_session_topics_<session>`), legacy v3 per-topic/difficulty counts are recovered, peaks never go backwards, and the payload carries a per-topic `topics` breakdown the board renders. Switching topic or reloading must never wipe another topic's numbers.
- Teacher board: https://ckhor94-hub.github.io/maths-games/lll-algebra/prototype/board/?session=<code> — ranked live table (total levels solved, correct/answered moves, accuracy, per-topic breakdown with plain topic names, last active), polls every 3s.
- Tracker reads the prototype save (`lll_algebra_proto_<slug>_progress`, `levelProgress` keys with the `custom-<slug>-` prefix) and counts taps on `#choicesGrid .choice-btn` (`data-correct="1"` = correct move). If save keys, level id prefix or choice-button markup change, update the tracker (new cache-busted filename + script tag in `prototype/index.html`).
- Names go to Firebase: nicknames/first names safer. State comes from the student browser and can be faked — fun only, not grades. Firebase rules tightened 2026-12-10 (no expiry). See master PROJECT-MEMORY.md and repo-root `firebase-rules.json`. Do not reproduce Firebase apiKey/config values in chat or docs; read them from the quiz game's committed `config.js` if needed (the tracker needs only the database URL, like the other games' trackers).

## Honest limits

- English only everywhere: original and prototype have no language selector; a stored Japanese choice is forced back to English.
- No KaTeX: fractions use the engine's native stacked-fraction rendering (`{top}/{bottom}`), which matches the game's look.
- No typed answers: this engine is pick-the-right-move only, so the framework's typed-question rule does not apply here.
- The loader patches the original inline module by exact string anchors; a future original update that changes those lines will make the prototype show its error banner until `app-proto-v3.js` anchors are updated (original game unaffected).

## Clipping audit (2026-12-09, `app-proto-v2.js?v=2`)

Checked dialogue/Chalky, hints, Show-me, question/move options and feedback against the original `core/brand.css`: overlays (level-complete explanation, tier tip, formula, settings, achievements) already cap at `calc(100dvh - 40px)` and scroll; intro/tutorial overlay scrolls as a page; the equation auto-shrinks to its card (`100cqi / (--eq-len + 0.5)`, `white-space:pre`); choice buttons wrap and grow (no fixed height); hint text and the replay banner wrap. The gaps were custom-topic content longer than the built-ins: `.nowrap` math runs inside choices/hints/bubble could not break, grid/flex items kept `min-width:auto` so a long move option could widen the page, and Chalky's bubble had no height cap. `app-proto-v2.js` therefore injects a small prototype-only `<style>` after adopting the original head: `min-width:0` + `overflow-wrap:anywhere` on choices/bubble/hint/feedback containers, `.nowrap` runs allowed to wrap inside those containers only, bubble capped at `40dvh` with scroll, equation `overflow-x:auto` as a safety net, and wrap guards on topic cards, play label and the achievement toast. Normal-length content renders exactly as the original. (Superseded in part by the 2026-12-09 fix-all below: bubble overflow-x and English-only are now in the original too.)

## Audit fix-all (2026-12-09, `app-proto-v3.js?v=3`, `levels-proto-v2.js?v=2`, `session-tracker-v4.js?v=4`)

- Chalky hint/feedback bubble: `overflow-x:hidden` + wrap in `core/brand.css` and the prototype clip CSS — no horizontal scrollbar.
- Blank white transition: prototype boot overlay (inline-styled, covers the markup swap until the game routes its first screen, 10s safety removal) plus an inline page-background style in the original head before `brand.css` loads.
- Logo is a Home button (`#brandHomeBtn`); topic-tutorial and intro overlays have their own Home button (top-left), and a fading overlay no longer blocks clicks (`pointer-events:none` while `.hiding`, hide timers cleared on reopen).
- Tracker/board aggregate across topics with per-topic breakdown (see tracking above); levels solved/accuracy preserved from v3.
- Formula sheet entries added for both custom topics (injected by the loader; native `{top}/{bottom}` stacked fractions, no KaTeX).
- Original converted to English-only (see language exception above); English sentences proofread for Year 7/8 (e.g. "denominator" taught in place of "the number on the bottom"). Attribution/licence unchanged. Gameplay/mechanics unchanged beyond language and the fixes above.
- Stacked fractions checked in code: equation/choices via `appendWithPowers`, hints/explanations/formula sheet via `setMathText`, Chalky typewriter now types whole `eqUnits` so `{top}/{bottom}` never shows as raw markup.
- Old asset files (`app-proto-v1/v2.js`, `levels-proto-v1.js`, `session-tracker-v1/v2/v3.js`) remain in the repo but are no longer loaded; hard-refresh if a cached prototype page shows the loader error banner after this change.

## General / Extension levels (10 Dec 2026)

- Only two difficulty levels now: `difficulty=general|extension`. A link serves only that band, in file order. Legacy links still work: `auto`/`easy`/`medium`/invalid → general, `hard` → extension.
- Existing sample topics were relabelled (easy+medium → general, hard → extension), so counts are uneven (mostly 12 general / 6 extension). New topics: about **12 General and 12 Extension** questions/levels/puzzles per topic, `difficultyBands:["general","extension"]`, `difficultyMode:"pick-one-band"`, `strand` one of Number and Algebra / Measurement and Geometry / Statistics and Probability.
- loaders are `prototype/app-proto-v4.js?v=4` + `prototype/levels-proto-v3.js?v=3` (General/Extension tiers added alongside the original easy/medium/hard tiers; originals untouched). Teacher page is topic-first cards with Preview (answers shown); manifest entries carry `topicGroup`, `strand`, `questionCounts`, `topicFile` — see root HOW-TO-UPDATE-TEACHER-INDEX.md.
