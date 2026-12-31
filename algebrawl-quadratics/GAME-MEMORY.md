# Algebrawl — game memory

Last updated: 2026-12-31 (AWST). For any AI assistant (Muse, Claude, ChatGPT, Codex) working on this repo for Calvin Khor.

**Read this file first.** It merges the game summary with the full former
`web/public/prototype/HOW-TO-CHANGE-TOPIC.md` guide (that file is now just a
redirect stub pointing here). Also see this repo's `README.md` /
`UPSTREAM-README.md` (upstream credits/licence).

Master memory (all Calvin's maths games): https://ckhor94-hub.github.io/maths-games/PROJECT-MEMORY.md
Teacher page (links, session codes, boards): https://ckhor94-hub.github.io/maths-games/
Change history: `CHANGELOG.md` in the repo root — read it for dated history, update it in the same push as any change.

**Update rule:** whenever you change this game, a topic, a link, tracking or a
board, update this file (including the merged topic guide below) and the master
PROJECT-MEMORY.md in the same push (or same work session if they are in
different repos). Keep pointers current. Also update repo-root `CHANGELOG.md` in the same push.

## What this game is

Boss-fight algebra game. Students answer maths questions to damage bosses in
order Gauss → Newton → Leonardo Fibonacci; hearts/HP, sounds and boss dialogue are part
of the game. Start menu first: Play starts a new game directly (intro,
then enemy selection), skipping SELECT MODE since v22; PlayMenu code is
kept dormant in case menu options are wanted later. Do not skip the start
menu itself, and do not reload/reset students back to Gauss on victory — defeating a
boss shows Next Boss and advances; defeat retries the same boss.

## Original vs prototype

- **Original game** (live): https://ckhor94-hub.github.io/maths-games/algebrawl-quadratics/
  Source in `web/` (React/TypeScript/Vite/KaTeX); GitHub Actions builds `web/`
  and Pages serves the committed built output.
- **Prototype** (Calvin's custom topics): files in `web/public/prototype/`,
  served at https://ckhor94-hub.github.io/maths-games/algebrawl-quadratics/prototype/
  It is a built copy of the game patched to load a topic file, keeping the
  look, hearts, boss HP, sounds and mechanics. Topic changes touch only
  `web/public/prototype/topics/<slug>.json` (plus the teacher manifest in the
  math-rush repo) — never edit working game files for a topic change.
- Note: because Pages serves built output, this root `GAME-MEMORY.md` may not
  be served at https://ckhor94-hub.github.io/maths-games/algebrawl-quadratics/GAME-MEMORY.md
  — it lives at the repo root so any AI opening the repo finds it. The stub at
  `web/public/prototype/HOW-TO-CHANGE-TOPIC.md` is live-served and redirects here.

## Student links and topics

Link format (topic and difficulty baked in; students get one link, no choices):

`https://ckhor94-hub.github.io/maths-games/algebrawl-quadratics/prototype/?topic=percentages&difficulty=general`

`difficulty` is `auto` (interleaves easy/medium/hard) or `easy|medium|hard`.
Optional `&session=<code>` enables live teacher tracking (below).

Topics so far (18 questions each, 12 general / 6 extension after relabelling, mixed
multiple-choice + typed): `quadratics`, `percentages`.
The `linear-equations` sample was deleted 31 Dec 2026; use `linear-equations-year7` or `-year8`.
Sample topics are awaiting Calvin's approval — do not treat them as approved
for class until he says so.

## Questions: schema, typed answers, KaTeX

Full schema is in the merged topic guide below. Essentials:

- Topic file: `{slug,title,yearLevel,subject,strand,games:["algebrawl-quadratics"],difficultyBands:["general","extension"],difficultyMode:"pick-one-band",estimatedMinutes,status,questions:[...]}`
  at `web/public/prototype/topics/<slug>.json` (slug = lowercase kebab-case).
- Multiple-choice: `{id,difficulty,type:"multiple-choice",instruction,prompt,latex,options:[4 strings],correctIndex,explanation,estimatedSeconds}`.
  `latex` and `options` are KaTeX strings with no `$` signs.
- Typed: `{id,difficulty,type:"typed",instruction:"Type your answer:",prompt,latex,acceptedAnswers:[...],tolerance,placeholder,explanation,estimatedSeconds}`
  (no `options`/`correctIndex`). Normalisation trims, lowercases, removes
  spaces/`$`/commas/`%`, strips a leading `x=`, and handles unicode minus, so
  keep `acceptedAnswers` short and only genuinely acceptable forms.
- Wrong answers (MC or typed) cost a life and retry the same question.
  Both verdicts include a boss line.
- MC distractors must be real common student mistakes, unique, and not
  mathematically equivalent to the correct option. Recompute every answer
  independently and validate the JSON before pushing.
- Explanations/prompts are plain text, not KaTeX: write `x²`, `−`, `×`, never
  `x^2` or raw LaTeX there. KaTeX fields (`latex`, `options`) keep LaTeX.
- **Fractions (Calvin, 14 Dec 2026):** write division as a fraction, not with the ÷ sign or a slash.
- **Line breaks (Calvin, 14 Dec 2026):** if a second sentence or instruction would start partway along a line and wrap, put it on a new line instead. For example, "Type the missing number" goes on its own line. Calvin's example: "I square a number and subtract 10. / The answer is 39. Type the / positive number." should show as "I square a number and subtract 10. / The answer is 39. / Type the positive number."
- Follow [MG-01](../PROJECT-MEMORY.md#calvins-rules-apply-to-every-game) for publication.

## Session tracking and teacher board

- Adding `&session=<code>` to the student link asks the student for a name
  (nicknames/first names only) and reports live progress via Firebase Realtime
  Database (same Firebase project as the maths quiz game) using
  `web/public/prototype/session-tracker-v2.js`. No session code = nothing sent.
- Teacher board: https://ckhor94-hub.github.io/maths-games/algebrawl-quadratics/prototype/board/?session=<code>
  Shows bosses defeated (Gauss/Newton/Fibonacci ticks), current boss/topic and
  last active. It tracks bosses defeated, **not score**. Boss ticks are peaks
  and must survive a topic switch in the same session.
- Tracking data comes from the student browser, so it can be faked — fun only,
  not grades. Never put Firebase config values or any secrets in this file or
  other docs.

## Rules that apply across Calvin's maths games

- **English only, no language selector** — in the original and the prototype.
  Australian spelling (e.g. "maths"); natural, complete sentences.
- **Cache-busting:** if prototype JS changes, rename the asset file (or bump
  `?v=`) and update `index.html`; reusing a filename lets browsers serve a
  cached old build. GitHub Pages can take ~10 minutes to update.
- Edge/Chrome may intermittently show false-positive "dangerous site"
  warnings for the GitHub Pages site; that is a known false positive, not a
  compromise.

## Verify live after any push

1. Wait for the GitHub Actions deploy; check the topic JSON and prototype page
   return HTTP 200.
2. Browser-test the student link: start menu shows, Play → intro → enemy
   selection (SELECT MODE skipped),
   intro names the topic, first question matches topic/difficulty, no
   solution or answer reveal in feedback. A wrong answer costs a life and
   retries the same question.
3. Check nothing clips at short laptop heights (boss dialogue bubble, question
   panel, logo, modals) — fixes for this landed 2026-12-09.
4. If tracking changed, test with a throwaway session code and confirm ticks
   appear on the teacher board.

## Status and known issues

- Current production: v24 (Leonardo Fibonacci, no Continue button,
  PLAY skips SELECT MODE, PlayMenu code dormant, funny About story
  with original credits kept below it, multiple-choice answer options
  shuffled on every load, Year 7 question line breaks re-wrapped
  15 Dec 2026, 10 Year 8 topics live).
  Dated change history is in repo-root `CHANGELOG.md`.
- Sample topics (quadratics, percentages) awaiting Calvin's
  approval.
- Firebase rules tightened 2026-12-10 (no expiry). See master PROJECT-MEMORY.md and repo-root `firebase-rules.json`. Tracker records must keep `name` (max 40 chars) and `updatedAt`, session code max 40 chars, or writes get 401.

---

# Merged topic guide (formerly `web/public/prototype/HOW-TO-CHANGE-TOPIC.md`)

The full text below was merged into this file on 2026-12-09 at Calvin's
request so each game's memory MD is self-contained. The old file is now a
thin redirect stub. Keep this section updated here, not in the stub.

# Algebrawl topic prototype — instructions for AI agents

Reader: an AI agent (Muse / ChatGPT / Claude) asked by Calvin to add or change a topic. Calvin does not edit files himself.

## What this is
- Repo: `ckhor94-hub/maths-games/algebrawl-quadratics`. Live original: https://ckhor94-hub.github.io/maths-games/algebrawl-quadratics/
- Pages serves the committed production files. Keep `web/public/prototype/` in sync so a rebuild preserves the prototype served at https://ckhor94-hub.github.io/maths-games/algebrawl-quadratics/prototype/
- Prototype is a built copy of the real game (React/TypeScript/Vite/KaTeX) with a minimal patch: `?topic=<slug>&difficulty=general|extension` loads the topic but still shows the start menu (Play starts a new game
  directly, skipping SELECT MODE); defeating a boss shows Next Boss and advances Gauss → Newton → Leonardo Fibonacci (defeat retries same boss), all defeated shows champion screen. Do NOT skip the start menu or reload on victory — that reset students to Gauss (fixed 2026-12-09, asset `index-ByfJ-02P-fix5.js?v=5`), loads `topics/<slug>.json`, keeps look, hearts, boss HP, sounds and mechanics. Feedback shows the verdict and a boss line. Wrong answers retry the same question.
- NEVER edit working game files (`web/src/`, workflow, root files) for a topic change. Topic changes touch only `web/public/prototype/topics/<slug>.json` (and teacher manifest, below).

## Add a topic
1. Slug: lowercase kebab-case, e.g. `linear-equations`, `indices-year9`. File: `web/public/prototype/topics/<slug>.json`.
2. Schema: `{slug,title,yearLevel,subject,strand,games:["algebrawl-quadratics"],difficultyBands:["general","extension"],difficultyMode:"pick-one-band",estimatedMinutes,status,questions:[...]}`.
3. Each question is either multiple-choice `{id,difficulty:"general|extension",type:"multiple-choice",instruction,prompt,latex,options:[4 KaTeX strings],correctIndex,explanation,estimatedSeconds}` or typed (see Typed-answer questions below). `latex` and `options` are KaTeX (no $ signs), e.g. `"latex":"3x+5=20"`, `"options":["x=5","x=3","x=15","x=-5"]`.
4. At least 15 questions, balanced bands (boss needs 5 correct to win; more questions = replay variety). Wrong options must be common student mistakes, unique, and not mathematically equivalent to the correct option. Recompute every answer independently; validate JSON, 4 unique options, valid correctIndex.
5. Follow [MG-01](../PROJECT-MEMORY.md#calvins-rules-apply-to-every-game) for publication.
6. Commit/push only the topic file (plus teacher manifest). Wait for GitHub Actions deploy, verify topic JSON and page return 200, browser-test: intro names the topic, FIGHT starts, first question matches topic/difficulty, feedback shows a verdict and a boss line.
7. Update teacher index: in `ckhor94-hub/maths-games`, root `manifest.json`, add entry game `algebrawl-quadratics`, topic slug, difficulties general/extension, studentUrlTemplate `https://ckhor94-hub.github.io/maths-games/algebrawl-quadratics/prototype/?topic={topic}&difficulty={difficulty}`. Follow that repo's HOW-TO-UPDATE-TEACHER-INDEX.md.
8. Return student link to Calvin: `https://ckhor94-hub.github.io/maths-games/algebrawl-quadratics/prototype/?topic=<slug>&difficulty=general`

## Typed-answer questions
Mixed topics are supported: `multiple-choice` and `typed` questions can be in the same topic file.
- Typed schema: `{id,difficulty:"general|extension",type:"typed",instruction:"Type your answer:",prompt,latex,acceptedAnswers:["25"],tolerance:0,placeholder:"Type your answer",explanation,estimatedSeconds}`. No `options`/`correctIndex`.
- `acceptedAnswers`: list every acceptable form as strings, e.g. `["60","$60"]`, `["1/4","0.25","25%"]` only if all are genuinely acceptable for the prompt. Keep it short; normalisation already trims, lowercases, removes spaces, `$`, commas and `%`, strips a leading variable assignment like `x=`, and treats unicode minus as `-`. So `" $1,200 "` matches `"1200"`, `"x = 5"` matches `"5"`, `"35%"` matches `"35"`.
- `tolerance` (optional, numeric): absolute tolerance for numeric answers, e.g. `0.01` for money/rounding. Omit or `0` for exact. Only applies when both student input and accepted answer are plain numbers after normalisation.
- Use typed when the answer is a single number/short expression students should produce, not recognise (percent of a number, solve for x, interest). Use multiple-choice when distractors teach common mistakes, or answer form is messy (fractions in simplest form, multiple solutions, units wording).
- Validation: recompute answer; check acceptedAnswers contains correct value and no wrong value; test normalisation variants (`$`, `%`, commas, `x=`); ensure prompt states required form/unit if ambiguous; wrong retries the same question with input cleared, no answer leak in feedback.
- Example: percentages topic mixes 12 multiple-choice + 6 typed (2 per band).

## Rebuilding the prototype itself (only if game code changes)
Copy `web/src` etc. to a scratch build, patch App/FightEnemy for topic loading, rewrite `./assets/` to `../assets/`, `npm ci --ignore-scripts && npm run build`, copy built `index.html` + `assets/index-*.js/css` into `web/public/prototype/`, rewrite KaTeX font urls in CSS to `../../assets/` (fonts/images are reused from the live game, not duplicated). Keep upstream MIT attribution (see repo README/UPSTREAM-README.md); artwork provenance is not independently verified.

## Queue order and caching
Questions are shuffled within the chosen difficulty band on every load, and each multiple-choice question's answer options are shuffled too (v24, 15 Dec 2026; the correct answer is remapped in code, topic files keep their `correctIndex`). The original game's generated quadratics already shuffled options in `web/src/game/quadratics.ts`. If the prototype JS changes, rename the asset file and update index.html — reusing the same asset filename lets browsers serve a cached old build that may not support newer topic features.

## Live boss tracking (session code) + teacher board
- Student link may add `&session=<code>` (letters/numbers/`-`/`_`, e.g. `7B2`): `.../prototype/?topic=percentages&difficulty=general&session=7B2`. No session = normal game, nothing sent.
- With a session, `web/public/prototype/session-tracker-v3.js` (loaded by prototype `index.html`, separate from the built game bundle — do not patch the minified bundle for this) asks the student for a name once (stored in localStorage per session), then writes live state via Firebase Realtime Database REST to Calvin's existing maths-quiz-game project under `algebrawl-sessions/<code>/<studentId>`: `{name,currentBoss,bossesDefeated:{gauss,newton,fibonacci},bossesByTopic,defeatedCount,topic,updatedAt}`. Boss defeats are detected from the victory modal/champion screen, Enemy HP 0, and the game's scoped save key (only saves written after the session started, so old defeats are not credited). Heartbeat every 30s for last-active.
- Teacher board: `web/public/prototype/board/index.html`, live at https://ckhor94-hub.github.io/maths-games/algebrawl-quadratics/prototype/board/?session=<code> — polls Firebase every 3s, big table ranked by bosses defeated: name, Boss 1 Gauss / Boss 2 Newton / Boss 3 Leonardo Fibonacci ticks, fighting now, last active.
- Teacher index (`ckhor94-hub/maths-games` root) has a session-code box: typed code is appended to every copied student link, Algebrawl rows gain a Teacher board button with the code, code persists in teacher-page localStorage.
- Caveats: names go to Firebase (nicknames/first names safer, check school policy); state is sent from the student browser so it can be faked — fun only, not grades; Firebase rules tightened 2026-12-10 (no expiry). See master PROJECT-MEMORY.md and repo-root `firebase-rules.json`. If tracker JS changes, rename the file (cache-bust) and update prototype `index.html`.

## Boss dialogue must not clip
The live original and prototype keep the boss response beside the portrait in the same row. The question panel is below that row. The bubble wraps and can scroll if the row is short. Tailwind CSS is prebuilt, so use inline styles or a linked stylesheet for new layout values. Browser-check a long boss line at laptop height.

Current layout guards (keep when patching bundles): question panel wrapper
`maxHeight:68%` with internal scroll so Submit Answer stays on-stage; long
KaTeX in formula/options scrolls horizontally (`overflowX:auto`,
`minWidth:0`); intro/victory/defeat/confirm modal cards `maxHeight:100%` +
scroll; tutorial text caps at `30dvh`; About cap `min(380px,58dvh)`;
champion card caps at `58dvh`; main-menu logo width-driven
(`min(620px,94vw)`, capped `42dvh`, `flexShrink:0` — never let its
container shrink it to a thumbnail); game-intro story box caps at `78%`
and scrolls. Enemy-select boss names reserve two-line height
(`minHeight:3em`) so cards align at any width.

## Layout and tracker rules (from the 2026-12-09 audit; history in `CHANGELOG.md`)

- Start-menu logo: sized by width as above; the clip4 container could flex-shrink to a tiny thumbnail.
- Explanations are plain text in the boss bubble (not KaTeX): write powers with Unicode superscripts
  (e.g. `x² + 6x + 9`), proper minus `−` and `×`, never caret notation (`x^2`) or raw LaTeX in
  `explanation`/`prompt`. KaTeX fields (`latex`, `options`) keep normal LaTeX (`x^2`). Typed
  `acceptedAnswers` are unchanged by explanation wording.
- Boss ticks are peaks and must survive a topic switch in the same session: tracker v2 merges
  (OR) local peaks, per-topic peak snapshots (`bossesByTopic`) and the record already on Firebase
  before every write (read-merge-write), so a switch or stale tab can only add ticks. The board
  likewise ORs `bossesDefeated` with every `bossesByTopic` snapshot and shows the current topic
  under the student's name. `bossesByTopic` is a peak snapshot per topic visited, not proof the
  boss was first beaten on that topic.
- Student-facing text is English only (Australian spelling, e.g. "maths"): no language selector in
  the prototype, and dialogue/tutorial/topic wording should be natural, complete sentences.

## General / Extension levels (10 Dec 2026)

- Only two difficulty levels now: `difficulty=general|extension`. A link serves only that band, in file order. Legacy links still work: `auto`/`easy`/`medium`/invalid → general, `hard` → extension.
- Existing sample topics were relabelled (easy+medium → general, hard → extension), so counts are uneven (mostly 12 general / 6 extension). New topics: about **12 General and 12 Extension** questions/levels/puzzles per topic, `difficultyBands:["general","extension"]`, `difficultyMode:"pick-one-band"`, `strand` one of Number and Algebra / Measurement and Geometry / Statistics and Probability.
- 13 Dec 2026: Calvin approved the 28 Year 7 topics. Production prototype
  asset is `prototype/assets/index-ByfJ-02P-shuffle24.js?v=24` (v24,
  15 Dec 2026), mirrored in
  `web/public/prototype/`. The teacher index and Preview link the approved
  files. Every Year 7 bank has 18 questions per boss and per difficulty.
- Feedback in both the original and the prototype is the verdict plus one
  randomly chosen boss line, with no repeat on consecutive answers and no
  solution. The original uses `assets/index-BHSIyAze-shuffle24.js?v=24`.
  Source equivalents live in `web/src/game/enemies/` and `FightEnemy.tsx`.
  - Gauss correct: Not bad, but I'll still win! / Lucky guess? I summed 1 to 100 faster as a boy! / Correct... but one point is just noise on my bell curve. / Fine work, but I measured the Earth itself! / I found Ceres hiding in the sky. I'll find your mistakes too!
  - Gauss wrong: As expected! You're no match for my equations! / Wrong! Even my elimination method can't save you now. / That answer sits way out on the tail of my bell curve! / Wrong! I drew a perfect 17-sided shape. Can you not do this? / Wrong! I never publish work with a mistake in it.
  - Newton correct: Ah, a clever mind! Well done! / You must be standing on the shoulders of giants. / Correct. Even my apple didn't fall that neatly! / Correct, but my first law says I keep on moving! / Impressive. That answer belongs in my Principia.
  - Newton wrong: Another mistake. Your defeat is only a matter of time. / For every answer, an equal and opposite mistake! / Wrong! Gravity is pulling your score back down. / I invented calculus, and you got that wrong? / Even my prism can't make that answer shine.
  - Fibonacci correct: You've solved the puzzle with finesse / Correct! Your skill grows like my rabbits: 1, 1, 2, 3, 5... / A golden answer, almost as fine as the golden ratio. / Well done. You add up as neatly as my sequence. / Correct! You'd have made a fine merchant in Pisa.
  - Fibonacci wrong: Feel the force of my wrath! / Wrong! Even the Leaning Tower stands straighter than that! / Wrong! That answer is far from golden. / Your answer is spiralling out of control! / 1, 1, 2, 3, 5, 8... and you still missed it!
- 13 Dec 2026: production prototype `index-ByfJ-02P-layout19.js?v=19` uses
  `maths-layout-v18.js` and `battle-layout-v18.css`. The renderer allows
  top-level KaTeX prose to wrap and preserves compound maths (fractions,
  tables and grids). Oversized maths can scroll within its question or
  option. The question and options scroll vertically as a group when needed,
  with Lives and Submit outside that scroll area and boss feedback above it.
  Layout recomputes via CSS on resize. The previous timed font shrinking and
  hidden horizontal overflow were removed.
- `topic-scope-v17.js` shares normalised topic/difficulty selection and a
  save key between the loader and `session-tracker-v3.js`.
  Custom topics keep the scoped `algebrawl_save_data:beta:<slug>:<difficulty>`
  keys used during beta. Old shared saves have no topic or level metadata. The
  default game still reads its existing save. Class-session board peaks retain their
  existing aggregation. See the Year 7 beta results for layout regression checks.
- 15 Dec 2026 beta: 10 Year 8 topics (Y8-01 to Y8-10) in
  `beta-tests/algebrawl-quadratics/prototype/topics/` with the same game
  code as production. KaTeX notes for topic files: escape `%` as `\%`,
  money as `\$` inside `\text{}`, degree sign as `\text{\textdegree}`
  (works in text and maths), recurring decimals with `\dot{}`, thousands
  as `10\,000`. Avoid `\div`; write division as `\dfrac`.
- 15 Dec 2026 beta: Year 8 stage 4 (Y8-12, 13, 14, 18, measurement) in the
  same beta topics folder, strand `Measurement and Geometry`. Units are
  written `5\text{ cm}^{2}`; rounded typed answers accept only the value
  that both the π key and 3.14 give.
- 15 Dec 2026 beta: Year 8 stage 5 (Y8-20, 21, 23, 24, statistics) in the
  same beta topics folder, strand `Statistics and Probability`. Tables are
  KaTeX arrays; stem-and-leaf plots show empty stems and a key line. The
  game draws no graphs, so data is given as a table, never "a column graph
  shows". Typed percentages: the checker strips %, so 55 and 55% both pass.
- `algebrawl-quadratics/testing/rewrap-questions.py` (15 Dec, Claude):
  splitting a sentence that fits on one line (50 characters or less) now
  costs extra, so such a sentence starts on a new line instead of wrapping.
  Only stage 5 files were rewrapped with it so far.
- 16 Dec 2026 beta: Year 8 stage 6 (Y8-11, 15, 16, 19, 22) in the same
  beta topics folder. Time-zone questions always state the UTC offsets;
  typed times accept 1430, 14:30, and 800 / 8:00 for 0800. Money options
  use `\$`, degree options `^{\circ}`.
- `rewrap-questions.py` (16 Dec, Claude): a line that continues a wrapped
  sentence now costs extra if a new sentence starts partway along it, so
  the new sentence starts its own line. Only stage 6 files rewrapped with it.
- 16 Dec (Claude, from Muse's stage 5/6 tests): rewrap keeps a coordinate
  like (3, 1) together, and a line carrying on an unfinished sentence is
  prose, not a data line. At 700px a 5-column table with long headings
  runs off the panel, and a question with a stem-and-leaf plot needs 7 or
  fewer line breaks so the options clear the Lives and Submit row.
- 15 Dec 2026 beta: reworded copies of the 10 live Year 8 stage 2–3
  topics sit in the beta topics folder (66 wording fixes, no ÷ in
  explanations). Live copies unchanged until Calvin approves. The game
  reads a typed mixed number "1 1/2" as 11/2, so ask for improper fractions.
- 31 Dec 2026: **Year 8 Extension = the Year 8 HPL course**, including its Year 9
  content (Calvin). It is still the ordinary Extension level: no separate HPL
  game or label. 15 Year 8 Extension sets reworked or fixed and 3
  Extension-only topics added (`surface-area-year8`, `volume-cylinders-year8`,
  `similar-figures-year8`; `difficultyBands` is `["extension"]`, so they have no
  General questions). Calvin chose "Straight to live" for this job. π answers
  are typed as the number in "□π"; sets use `\cap`, `\cup` and `A'`.
- 31 Dec 2026: `testing/layout-check.html?dir=<folder>&t=<slugs>&w=700|1280&band=extension|general`
  lays out every question in the battle panel and lists any that scroll or
  wrap. Add `&show=<id ending>` to see one. Not linked from the teacher page.
- 31 Dec 2026: column graphs and tree diagrams are drawn in KaTeX inside `latex`
  (`\rule` columns with `\raisebox` gridlines; nested arrays with `\nearrow` and
  `\searrow`). `prompt` describes the same display in words. A topic can be General
  only: `difficultyBands` is `["general"]`.
- 1 Jan 2027: Calculating with Rational Numbers (Y8-30) now has a 54-question Extension set for Year 8 HPL Real Numbers Lessons 3–4. Gauss warms up signed arithmetic. Newton adds mixed forms, estimation and order of operations. Fibonacci adds reverse problems, error checks and telescoping sums.
- Historical beta audit and handovers are in `algebrawl-quadratics/testing/`. The promoted beta copies were removed from `beta-tests/`.
- Current: boss 3 is Leonardo Fibonacci (id `fibonacci`); PLAY skips
  SELECT MODE and starts a new game directly (v22). PlayMenu/SELECT MODE
  code kept dormant; enemy-select back reads BACK TO MAIN MENU and goes
  home. No Continue button. About screen is Calvin's approved funny
  story with original credits below (v23). Multiple-choice answer
  options shuffle on every load in all Algebrawls (v24; the beta copy
  now uses the live v29 bundles with image paths changed).
  History in repo-root `CHANGELOG.md`.

## Year 7 General course check (1 Jan 2027)

Year 7 General follows the 2027 7MAT draft. Transformations includes single rotations about the origin. Algebraic Expressions uses repeated products before index notation is taught. The two General-only course topics are Multiplying and Dividing Integers and Perimeter and Area of Quadrilaterals. The legacy Percentages link now uses Year 7 questions.
