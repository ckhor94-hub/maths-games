# PROJECT-MEMORY — Maths Games (master memory for AI)

> **For AI assistants (Muse, Claude, ChatGPT, Codex, etc.), not for Calvin to read day-to-day.**
> This is the master memory for Calvin Khor's maths-games project. It lives with the code on
> GitHub so context survives chat compaction, new chats, side chats and voice calls.
>
> **How to use this file**
> 1. Read this file first for the whole project.
> 2. Before working on any single game, follow its **pointer** in
>    [Pointers — per-game memory files](#pointers--per-game-memory-files-read-before-working-on-that-game)
>    and read that game's MD file. Do not work on a game from this master file alone.
> 3. **MANDATORY: update this file in the same push whenever you change a game, a
>    link, session tracking, the teacher board, a topic, or any project status**
>    (new topic/game, tracking change, Pages enabled, Firebase rules tightened,
>    SmartScreen cleared, etc.). Keep it short, factual and dated. **Keep the
>    pointers to each game's MD file current, and update that game's per-game MD
>    in the same push too.** Do not finish a change without updating this file.
> 4. If this file and a per-game MD disagree, trust the per-game MD for that game's
>    mechanics and fix this file.
> 5. **Per-game MD = `GAME-MEMORY.md` at that game's repo root** (Calvin
>    2026-12-09): summary of how the game works MERGED with the full
>    how-to-change-topic (Álgebra 3D: how-to-rebuild; Quiz: README/import)
>    in one file. Any AI editing a game reads that game's root
>    `GAME-MEMORY.md` first, and updates it + this master in the same push.
>    Old prototype HOW-TO files are redirect stubs — do not edit them.
>    Root `AGENTS.md`/`CLAUDE.md` in each repo are thin pointers to it.
> 6. **Repo layout (consolidated 2026-12-09):** ONE repo, `ckhor94-hub/maths-games`.
>    Root = this file + teacher page (`index.html`, `manifest.json`). Each game
>    lives in its own folder: `math-rush/`, `playgrounds/`, `algebrawl-quadratics/`,
>    `lll-algebra/`, `broken-calculators/`, `algebra-3d/`, `maths-quiz-game/`, served
>    at `https://ckhor94-hub.github.io/maths-games/<game>/`. Each folder has its
>    own `GAME-MEMORY.md`. The old per-game repos (and sinerider) were deleted by Calvin on 2026-12-09.
>    GitHub Pages serves branch `main`, root, with `.nojekyll`; there is no build
>    step, so built games are committed as built output. Algebrawl: source in
>    `algebrawl-quadratics/web/`; the served site is the built output at the folder
>    root (rebuild: `cd web && npm ci && npm run build`, then copy `web/dist/*` over
>    the folder root). Algebra 3D: served from `algebra-3d/prototype/` (prebuilt,
>    base `/maths-games/algebra-3d/prototype/`).
>
> Last updated: 2026-12-09 (AWST). All games consolidated into this repo 2026-12-09. Earlier: relocation done 2026-12-09: master +
> teacher page moved to `ckhor94-hub/maths-games`; audit fix-all, English-only
> originals and last minors (Playgrounds 25/100, Math Rush labels/pages)
> completed and live re-tested 2026-12-09; SineRider removed from teacher
> page + master (repo deletion still Calvin's GitHub-settings click). Teacher page:
> https://ckhor94-hub.github.io/maths-games/
> This file live: https://ckhor94-hub.github.io/maths-games/PROJECT-MEMORY.md
> Repo path: `ckhor94-hub/maths-games` → `PROJECT-MEMORY.md` (root)

---

## Project goal

- **2026-12-11:** Updated the [site privacy statement](https://ckhor94-hub.github.io/maths-games/math-rush/privacy/) to describe the rules introduced on 10 December, including the remaining limits of access by class code or trainer PIN.

Single-player maths games on Calvin's GitHub Pages (`ckhor94-hub.github.io`) for his
high-school maths classes (Shenton College, mainly Year 7/8, laptops, 15+ minute
activities, no saved progress required).

- Calvin is in control. Students get **one link** with game + topic + difficulty
  (+ optional session code) baked in. No menus or choices for students.
- Built-in/original topics stay untouched as the base. Extra custom topics are
  AI-generated, **Calvin approves the questions**, then AI adds them to GitHub and
  returns the student link.
- Teacher index page lists topics by strand with game cards (**Copy link** and **Preview**)
  buttons, plus a session-code box and Teacher board buttons (see below).

GitHub account: `ckhor94-hub`. Sign-in is via Google ("Continue with Google" with his
Gmail account); there is no separate GitHub password. Binary assets (GIF/PNG/JPEG) must be pushed with git, not the UTF-8-only GitHub MCP file tools.

## Calvin's rules (apply to every game)

- **Topic plan and status (Calvin, 11 Dec 2026):** `TOPIC-PLAN-Y7-Y8.md` lists every
  Year 7 and Year 8 SCSA topic to build at General and Extension level (IDs Y7-01…,
  Y8-01…). `TOPIC-STATUS.md` tracks each topic + game through the stages placeholder →
  planned → building → in-beta → tested → approved → live; Claude is the overseer and
  owns it. Builders update their row in the same push as the work. Algebrawl topics use
  3 bosses × 18 questions per level, difficulty rising Gauss → Newton → Fibonacci.
- **Beta tests (Calvin, 10 Dec 2026; updated 11 Dec 2026):** all unfinished or
  experimental work goes in the `beta-tests/` folder in this repo first (live check at
  https://ckhor94-hub.github.io/maths-games/beta-tests/), never straight onto a live
  path. **Before trying a beta test, first copy the current `main` version of the
  files being tested into `beta-tests/`** (update `beta-tests/` from `main` first), so
  the test is built on the current live code, never a stale copy. Then make the
  experimental changes in `beta-tests/`. Calvin checks it there. Once approved, move
  the files to their real place, update the pointers and this file, and **delete the
  files in `beta-tests/`** in the same push. Only `beta-tests/README.md` stays. Do not
  leave old beta copies behind. No long-lived branches (the old `redesign` branch was
  deleted 11 Dec 2026 — test in `beta-tests/` instead): use a short-lived branch only
  if needed, and delete it after merging.
- **UI screenshot check (Calvin, 11 Dec 2026):** before pushing any UI change,
  screenshot every changed page at ~1280px wide and ~700px wide, inspect the
  screenshots yourself, and fix any overflow, overlap, misalignment or cut-off
  text. Do not report a UI change done without having looked at it rendered.

1. **Originals untouched — LANGUAGE EXCEPTION (Calvin 2026-12-09):** original
   games' text must be English-only, no language selector, sentences proofread
   for Year 7/8; language/selector edits to originals are required, mechanics
   unchanged, attribution kept. All other custom work goes in a mirrored
   `prototype/` folder
   (Algebrawl: `web/public/prototype/`, served at `/algebrawl-quadratics/prototype/`).
   Never edit working original game files for topic/tracking changes. Only move
   prototype work into the real game after Calvin tests and approves it.
2. **Student link baked in:** `?topic=<slug>&difficulty=general|extension`
   (+ `&session=<code>` only when tracking a class session). Link skips menus and
   goes straight to the topic. Difficulty is either picked by Calvin in the link
   or `auto` (ramps easy → medium → hard).
3. **Calvin approves questions before pushing.** Sample topics are labelled
   `sample-awaiting-teacher-approval` until he approves them. Question files can
   hold more than ~18 questions; current samples are ~18 (12 multiple-choice +
   6 typed) unless the per-game MD says otherwise. There is currently **no**
   large approved question bank with random fresh batches — each topic file is a
   fixed set; question order and multiple-choice option order are shuffled.
4. **Typed answers supported** alongside multiple-choice in the same topic file:
   `type: "typed"`, `acceptedAnswers`, optional numeric `tolerance`. Normalise
   trimming, case, spaces, `$`, commas, `%`, leading `x=` assignment, unicode minus.
   Wrong typed answer = retry same question, input cleared, **no answer leak**.
   Explanation only **after** a correct answer; never hint the answer beforehand.
5. **KaTeX stacked fractions** where the renderer supports it: numerator directly
   above denominator with a horizontal bar (e.g. `\(\frac{1}{4}\)`), not `1/4` and
   never raw LaTeX visible to students. Follow each game's MD for its exact
   delimiter/escaping rules. Browser-check a fraction question (and a
   percentage/money question) before delivering. Typed `acceptedAnswers` stay plain.
6. **Cache-bust asset filenames on every JS change** (rename the file and bump the
   `?v=` query). GitHub Pages caches for ~10 minutes; stale cached JS/index has
   repeatedly hidden new features. Tell Calvin to hard-refresh or add `&v=<new>`
   if he sees the old version.
7. **Keep every original feature.** Do not drop scenes, sliders, tabs, progress,
   sounds or mechanics when adding custom topics/tracking. If a prototype cannot
   keep a feature, say so honestly in the report and in this file.
8. **Wrong multiple-choice options should be real student mistakes**, answers must
   be checked, and topics need enough questions for a 15+ minute activity.
9. **MD files are written for AI to read, not Calvin.** Keep them explicit:
   schema, slug rules, validation steps, push scope, verification, return link.
10. **Verify live before reporting:** Pages URL returns 200, first question matches
    the topic, typed wrong answer retries without leaking, correct answer shows
    explanation, teacher page row copy/play works. Label anything not playable
    honestly; never invent fake links.

## Teacher page + session code box

- Teacher index: https://ckhor94-hub.github.io/maths-games/
  (repo `ckhor94-hub/maths-games`, root `index.html`, manifest-driven:
  root `manifest.json` with embedded fallback).
- **Session code box** at the top of the teacher page: Calvin types a code
  (e.g. `7B2`); it persists on that page (localStorage). Every Copy link /
  copied student link then automatically gets `&session=<code>` appended, and
  custom-topic rows for Algebrawl, Math Rush, Playgrounds, LLL Algebra and
  Broken Calculators show a **Teacher board** button with the code already in the board URL.
- Blank code = normal student links, **no tracking, nothing sent**.
- Default/original rows have no board (originals contain no tracker). Links to
  games without prototypes still get `&session=` appended by the teacher page,
  but those games ignore it.
- Update the teacher manifest whenever a topic/game is added. Pointer:
  [HOW-TO-UPDATE-TEACHER-INDEX.md](#pointers--per-game-memory-files-read-before-working-on-that-game).

## Session live tracking (teacher boards)

Purpose: Calvin puts a board link on the class screen and watches progress live
while students play the matching student link with the same session code.
Student enters a name once (first name or nickname — names go to Firebase, so
nicknames/first names are safer; check school policy). No `?session=` = nothing sent.
State comes from the student browser, so it can be faked — fun/motivation only,
never grades. Boards poll every ~3 seconds; trackers heartbeat every ~30 seconds
for "last active".

| Game | Student tracking | Teacher board (add `?session=<code>`) |
|---|---|---|
| Algebrawl | Bosses defeated: Gauss / Newton / Fibonacci ticks + fighting now. No score/gold ranking (Calvin: score doesn't fit this game). | https://ckhor94-hub.github.io/maths-games/algebrawl-quadratics/prototype/board/?session=7B2 |
| Math Rush | Score (correct), answered, best streak, topic. Peaks kept so replaying never lowers board numbers. | https://ckhor94-hub.github.io/maths-games/math-rush/prototype/real/board/?session=7B2 |
| Playgrounds | XP, missions done, badges, topic — **this session only** (baseline subtracted at session start, pre-session progress not credited). | https://ckhor94-hub.github.io/maths-games/playgrounds/prototype/board/?session=7B2 |
| LLL Algebra | Levels solved (total custom cleared; v4 tracker, per-topic totals+breakdown), correct/answered accuracy, topic. | https://ckhor94-hub.github.io/maths-games/lll-algebra/prototype/board/?session=7B2 |
| Broken Calculators | Puzzles solved (3-star), solutions found, attempts, current puzzle, topic. | https://ckhor94-hub.github.io/maths-games/broken-calculators/prototype/board/?session=7B2 |

- Backend: Calvin's existing Firebase Realtime Database project from the maths
  quiz game (`maths-quiz-game-2fc9f`, Singapore `asia-southeast1`), written via
  REST by a separate `session-tracker-v1.js` in each prototype; game bundles,
  look and mechanics untouched.
- Paths: `algebrawl-sessions/<code>/<studentId>`,
  `game-sessions/math-rush/<code>/<studentId>`,
  `game-sessions/playgrounds/<code>/<studentId>`,
  `game-sessions/lll-algebra/<code>/<studentId>`,
  `game-sessions/broken-calculators/<code>/<studentId>`.
  Do not reproduce Firebase apiKey/config values in chat or docs; read them from
  the quiz game's committed `config.js` if needed.
- Verified live 2026-12-09: Algebrawl TestAlpha defeated Gauss and the board tick
  appeared; Math Rush TestBeta scored 1 and the board row appeared. Synthetic
  test sessions were cleaned up.

- **2026-12-09 board failure, then restored:** Firebase rules returned
  `401 Permission denied` for every session/quiz path that morning; Calvin
  restored the rules in the Firebase console later on 2026-12-09 and boards
  read/write again (verified). LLL/Broken Calculators trackers still surface
  a 401 in the student badge/board if rules break again. Rules were
  tightened on 2026-12-10 (below); nicknames only.
- **2026-12-09 LLL tracker fix:** levels solved stayed 0 after clearing a
  custom level (correct moves updated) because the tracker subtracted a
  session baseline — clearing a level already in the save (replay/rejoin)
  netted 0 — and it sent before the engine saved. `session-tracker-v3.js`
  reports total custom levels cleared (plus complete-overlay solve events)
  and re-sends after a correct move. See LLL MD.
- **2026-12-09 Broken Calculators Play fix:** p5 v2 removed
  `Element.touchStarted()`, which all original scenes use; setup threw and
  Play/puzzle start did nothing. Prototype `index.html` now polyfills
  `touchStarted` after loading p5 (originals untouched), cache-busted
  `app-proto2.js` / `session-tracker-v2.js`. See that game's MD.
- **Firebase rules tightened 2026-12-10 (no expiry now).** Live rules are in the
  Firebase console (source of truth); copy in repo-root `firebase-rules.json`.
  Root and list reads are denied; each path is open only at its own code
  (`quiz/<4 digits>`, `trainers/<pin>`, `algebrawl-sessions/<code>`,
  `game-sessions/<game>/<code>`). Tracker records need `name` (max 40 chars) and
  `updatedAt`; session code max 40 chars, studentId 2-40. Quiz joins, answers and
  poll votes are write-once; answer points must be <= `settings.basePoints`.
  **A new game or new database path needs a matching rule (console and
  `firebase-rules.json`), or its writes get `401 Permission denied`.** Deleting a
  whole session code, or quiz participants/responses, over REST is blocked: clean
  up in the Firebase console. Tested 2026-12-10: 50/50 live REST checks, every
  saved record replayed OK, real data unchanged. Rollback: republish the old
  test-mode rules in the console (they would expire 7 January 2027). Still open:
  Google API key restriction (HTTP referrer `ckhor94-hub.github.io/*`) and the
  Analytics/measurement ID check. Optional next step: Anonymous Auth + App Check
  (stops anyone with a quiz code overwriting a live quiz).

## Games — status and links

Games were forked by Calvin on 2026-12-08 and consolidated into this repo (one folder per game) on 2026-12-09.
Sample topics everywhere are awaiting Calvin's approval.

### Math Rush — DONE, topic-swappable + tracking

- Real Math Rush look (patched copy of the real game, English, menus hidden),
  not a style replica. Original: https://ckhor94-hub.github.io/maths-games/math-rush/
- Prototype: `ckhor94-hub/maths-games/math-rush` → `prototype/real/`
- **English-only complete 2026-12-09 (8ea7a1c):** original game, prototype
  and ALL surrounding `outputs/` pages (home/learn/workspace/multiplication/
  profile/derivatives/math-map/runner/settings) translated, aria-labels
  English, selectors removed, ru/fr/es/de dictionaries pruned, saved/`?language=`
  non-English ignored, JS cache-bust `?v=20261209en`, tests 45/45.
- Topics: `percentages-year7` (21 questions), `fractions-year7` (12-question sample)
- Student link example:
  https://ckhor94-hub.github.io/maths-games/math-rush/prototype/real/?game=math-rush&topic=percentages-year7&difficulty=general
- Board: https://ckhor94-hub.github.io/maths-games/math-rush/prototype/real/board/?session=7B2
- Pointer: Math Rush root `GAME-MEMORY.md` (see Pointers table)

### Algebrawl Quadratics — DONE, topic-swappable + typed + boss board

- Real Algebrawl look/boss fight/hearts/HP/sounds unchanged; student link
  shows start menu (Play → enemy selection), topic/difficulty baked in.
  Defeating a boss advances Gauss → Newton → Fibonacci via Next Boss;
  defeat retries same boss; all defeated = champion screen.
  (Fixed 2026-12-09: previously skipped menu and victory reload reset to Gauss;
  asset `index-ByfJ-02P-boss3.js?v=3`, hard refresh if cached.)
- Boss dialogue/response bubble capped/scrollable and layered above question
  panel so long explanations do not clip (2026-12-09).
- Prototype: `ckhor94-hub/maths-games/algebrawl-quadratics` → `web/public/prototype/`,
  served at `/algebrawl-quadratics/prototype/`. Original:
  https://ckhor94-hub.github.io/maths-games/algebrawl-quadratics/
- Topics (18 each, 6 per difficulty band): `quadratics`, `linear-equations`,
  `percentages` (mixed 12 MC + 6 typed). KaTeX renders properly.
- Student link example:
  https://ckhor94-hub.github.io/maths-games/algebrawl-quadratics/prototype/?topic=percentages&difficulty=general
  (hard refresh / `&v=3` if cached old build)
- Board: https://ckhor94-hub.github.io/maths-games/algebrawl-quadratics/prototype/board/?session=7B2
- Pointer: Algebrawl root `GAME-MEMORY.md` (see Pointers table)

### Playgrounds (Math) — DONE, full-feature + topic-swappable + tracking

- Full original game retained: built-in chapters 1–5, interactive scenes/sliders,
  Quick-fire tab, Field guide tab, XP/badges/ranks, saved progress. Custom topic
  is appended as an extra chapter (e.g. Chapter 6) and opens first from the
  student link; everything else stays accessible. Custom missions reuse the
  matching built-in chapter's live scene (not bespoke scenes). Custom progress
  is per topic+difficulty link, separate from the original track save.
  Host track default Arithmetic; `&track=algebra|geometry|trigonometry` switches.
- Prototype: `ckhor94-hub/maths-games/playgrounds` → `prototype/` (`app-proto8.js?v=8`,
  1ba97d8, 2026-12-09: KaTeX `fitKatex` shrink-to-fit, fractions never clip
  digits; header XP/rank/bar sync immediately from progress save).
  Original maths: https://ckhor94-hub.github.io/maths-games/playgrounds/math/
- Topics: `percentages`, `fractions` (18 each, 12 MC + 6 typed), KaTeX stacked
  fractions verified live, no raw LaTeX.
- Student link example:
  https://ckhor94-hub.github.io/maths-games/playgrounds/prototype/?topic=percentages&difficulty=general
- Board: https://ckhor94-hub.github.io/maths-games/playgrounds/prototype/board/?session=7B2
- Pointer: Playgrounds root `GAME-MEMORY.md` (see Pointers table)

### Álgebra 3D — LIVE, Pages enabled, English verified (2026-12-09)

- Astro/Preact/Three.js/KaTeX visual equation solver + levels, GPL-3.0.
  Built with Calvin's approval into `ckhor94-hub/maths-games/algebra-3d` → `prototype/`
  (base `/algebra-3d/prototype/`), Google Analytics stripped, safety-checked
  2026-12-08: safe for school laptops in prototype form (no tracking, no network
  calls beyond footer links to author site/GitHub, localStorage only, no eval).
- GitHub Pages enabled by Calvin; live and English-verified 2026-12-09.
- Student link (English-only since 2026-12-09, no selector, `?lang=` ignored/stripped):
  https://ckhor94-hub.github.io/maths-games/algebra-3d/prototype/
- Limits: no custom-topic swapping, no session tracking, needs WebGL,
  ~1.1 MB JS so first load is slower on school laptops.
- Teacher manifest lists it as playable.
- Pointer: Álgebra 3D root `GAME-MEMORY.md` (see Pointers table).

### LLL Algebra — DONE, topic-swappable + tracking (2026-12-09)

- Full original retained (13 topics, Daily, Mixed Review, Endless, Tricky spots,
  stars, hints, Show-me, formula sheets, settings, Chalky): prototype loader
  fetches original `../index.html`, merges `topics/<slug>.json` as custom topic.
  Original: https://ckhor94-hub.github.io/maths-games/lll-algebra/ — do not enable its
  Cloudflare deploy workflow (needs secrets).
- Prototype: `ckhor94-hub/maths-games/lll-algebra` → `prototype/` (audit fix-all commit
  c73f167, 2026-12-09: `app-proto-v3.js?v=3`, `levels-proto-v2.js?v=2`,
  `session-tracker-v4.js?v=4` per-topic totals+breakdown, boot overlay,
  logo/Home fixes, Chalky no h-scroll, custom formula-sheet entries).
  **Original + prototype English-only since 2026-12-09:** Japanese removed,
  EN/JA selector removed, stored `lll_lang` forced `en`, zero Japanese
  characters in repo text; mechanics unchanged.
- Topics (18 levels each, relabelled 12 general / 6 extension on 10 Dec 2026; new topics aim for about 12 + 12; sample-awaiting-teacher-approval):
  `linear-equations`, `expanding-brackets`. Native step-by-step pick-right-move
  format, native stacked fractions `{top}/{bottom}` (no KaTeX — would break
  pixel font), no typed answers (engine is move-choice only), English only.
- Student link: https://ckhor94-hub.github.io/maths-games/lll-algebra/prototype/?topic=linear-equations&difficulty=general
- Board: https://ckhor94-hub.github.io/maths-games/lll-algebra/prototype/board/?session=7B2
  (levels solved, accuracy). Live 200s verified; gameplay browser test pending parent/Calvin.
- Pointer: LLL Algebra root `GAME-MEMORY.md` (see Pointers table)

### Broken Calculators — DONE, topic-swappable + tracking (2026-12-09)

- Full original retained (hub, tutorial, 36 levels, scientific calculator,
  warm-up, Challenge Packs): prototype mirrors original with `<base href="../">`,
  original engine loads untouched; `?topic=` skips hub to custom pack.
  Original: https://ckhor94-hub.github.io/maths-games/broken-calculators/ (branch `main`).
- Prototype: `ckhor94-hub/maths-games/broken-calculators` → `prototype/` (audit fix-all
  commit 1a4b251, 2026-12-09: `app-proto4.js?v=4`,
  `session-tracker-v3.js?v=3`; readable display + echo line, vh keypad fits
  short screens, Back builds pack grid, progress persisted per
  topic+difficulty, attempts counted on pointerdown, board per-topic
  totals+breakdown). **Original checked 2026-12-09: already English-only,
  no language selector**, no original files touched.
- Packs (18 puzzles each, relabelled 12 general / 6 extension on 10 Dec 2026; new packs aim for about 12 + 12; sample-awaiting-teacher-approval):
  `fractions`, `percentages-indices`. Target + broken/extra keys, original
  3-different-solutions rule; MC does not fit. KaTeX stacked-fraction prompts.
  Single-band links have only 6 puzzles; `auto` is the 15+ min classroom link.
- Student link: https://ckhor94-hub.github.io/maths-games/broken-calculators/prototype/?topic=fractions&difficulty=general
- Board: https://ckhor94-hub.github.io/maths-games/broken-calculators/prototype/board/?session=7B2
  (puzzles solved, solutions, attempts). Live 200s verified; session click-through pending parent/Calvin.
- Pointer: Broken Calculators root `GAME-MEMORY.md` (see Pointers table)

SineRider removed at Calvin's request 2026-12-09 (off teacher page + this master); its repo was deleted 2026-12-09.

### Maths Quiz Game — LIVE (separate Kahoot-style game)

- Live: https://ckhor94-hub.github.io/maths-games/maths-quiz-game/
  Repo `ckhor94-hub/maths-games/maths-quiz-game` + Firebase Realtime Database (same Firebase
  project as session tracking). Host on board, students join by code, timer,
  reveal, leaderboard/podium, saved quiz library under trainer PIN.
- Bulk import: Host a quiz → trainer PIN → Import quizzes, upload one `.json`
  (whole quiz or several). `mcq`: 2–4 options, 0-based `correctIndex`;
  `fib`: `acceptedAnswers`. AI can generate the file; Calvin need not type questions.
- Host answered-count/leaderboard delay bug fixed and verified live 2026-12-08.
- Firebase rules tightened 2026-12-10 (see session tracking section); API key / Analytics checks still open.
  Client-side scoring means correct answers are readable by participants —
  friendly classroom use only, nicknames only.

## Pointers — per-game memory files (read before working on that game)

Each game keeps its own AI-facing memory/instructions MD. **Follow the pointer and
read that file before changing that game.** When you add a game or MD, add its
pointer here. When status changes, update both files.

| Game / area | Repo path | Live URL |
|---|---|---|
| **This master file** | `ckhor94-hub/maths-games` → `PROJECT-MEMORY.md` (root) | https://ckhor94-hub.github.io/maths-games/PROJECT-MEMORY.md |
| Teacher index (manifest, session box, board buttons) | `ckhor94-hub/maths-games` → `HOW-TO-UPDATE-TEACHER-INDEX.md` (root) | https://ckhor94-hub.github.io/maths-games/HOW-TO-UPDATE-TEACHER-INDEX.md |
| Math Rush | `ckhor94-hub/maths-games/math-rush` → `GAME-MEMORY.md` (root; old `prototype/real/HOW-TO-CHANGE-TOPIC.md` is a redirect stub) | https://ckhor94-hub.github.io/maths-games/math-rush/GAME-MEMORY.md |
| Algebrawl | `ckhor94-hub/maths-games/algebrawl-quadratics` → `GAME-MEMORY.md` (root; old `web/public/prototype/HOW-TO-CHANGE-TOPIC.md` is a redirect stub; root file may not be served by Pages — read in repo) | https://github.com/ckhor94-hub/maths-games/blob/main/algebrawl-quadratics/GAME-MEMORY.md |
| Playgrounds | `ckhor94-hub/maths-games/playgrounds` → `GAME-MEMORY.md` (root; old `prototype/HOW-TO-CHANGE-TOPIC.md` is a redirect stub) | https://ckhor94-hub.github.io/maths-games/playgrounds/GAME-MEMORY.md |
| Álgebra 3D | `ckhor94-hub/maths-games/algebra-3d` → `GAME-MEMORY.md` (root; old `prototype/HOW-TO-REBUILD.md` is a redirect stub; root may not be served — read in repo) | https://github.com/ckhor94-hub/maths-games/blob/main/algebra-3d/GAME-MEMORY.md |
| LLL Algebra | `ckhor94-hub/maths-games/lll-algebra` → `GAME-MEMORY.md` (root; old `prototype/HOW-TO-CHANGE-TOPIC.md` is a redirect stub) | https://ckhor94-hub.github.io/maths-games/lll-algebra/GAME-MEMORY.md |
| Broken Calculators | `ckhor94-hub/maths-games/broken-calculators` → `GAME-MEMORY.md` (root; old `prototype/HOW-TO-CHANGE-TOPIC.md` is a redirect stub) | https://ckhor94-hub.github.io/maths-games/broken-calculators/GAME-MEMORY.md |
| Maths Quiz Game | `ckhor94-hub/maths-games/maths-quiz-game` → `GAME-MEMORY.md` (root, merged README/import detail; README.md intact) | https://ckhor94-hub.github.io/maths-games/maths-quiz-game/GAME-MEMORY.md |

Teacher page itself: https://ckhor94-hub.github.io/maths-games/
(manifest: root `manifest.json` in `ckhor94-hub/maths-games`).

## Known issues / next steps

1. **Álgebra 3D live** — Pages enabled, English link verified 2026-12-09.
2. **Browser false-positive warnings still intermittent** — Chrome Safe
   Browsing "Dangerous site" warning still appears intermittently on
   Calvin's device Chrome (2026-12-09) for `ckhor94-hub.github.io`, same
   false-positive family as Edge SmartScreen below; some loads pass clean.
   **Edge SmartScreen false positive** — `ckhor94-hub.github.io` was flagged
   "reported as unsafe / phishing" in Edge (screenshot 2026-12-08). All games and
   the teacher page sit under that host, so school Edge may block them. Only
   Calvin can report it, from the Edge block page as site owner:
   open teacher page in Edge → More information → "Report that this site doesn't
   contain threats" → tick site owner → paste: "I am the owner of
   ckhor94-hub.github.io. It hosts maths games I made for my school students —
   no login, no payment, no personal information collected. The phishing warning
   is a false positive. Please re-review and remove it." AI cannot submit this.
   Email draft with these steps was prepared 2026-12-08 and was still unsent;
   do not send/report without Calvin's yes.
3. **Firebase rules tightened 2026-12-10** (done, no expiry). Still to check: API key
   restrictions + Analytics.
4. **LLL Algebra and Broken Calculators prototypes** done 2026-12-09 (see above); gameplay/session browser tests pending parent/Calvin.
5. **Sample topics awaiting Calvin approval:** Math Rush percentages/fractions,
   Algebrawl quadratics/linear-equations/percentages, Playgrounds
   percentages/fractions, LLL linear-equations/expanding-brackets,
   Broken Calculators fractions/percentages-indices.
6. **Ideas discussed, not built:** larger approved question banks with random
   fresh batches per load; cross-game gold/XP persistence (localStorage shared
   profile on same `github.io` origin, name of student's choice, per-laptop only)
   — session boards above are the current live-tracking implementation.
7. Justin Wiryadinata was sent a Messenger handover on 2026-12-08 to paste into
   his Muse for the same GitHub setup (reference example = teacher page).
   A Gmail handover to Calvin himself (without the Justin line) was sent
   2026-12-08, subject "Handover — maths games setup (9 December 2026)" —
   this PROJECT-MEMORY.md supersedes it; keep this file current instead.
8. **Board empty-state wording (2026-12-09):** teacher boards say "No students
   yet. Share the student link for session <code> and they will appear here."
   — plain wording, never "&session=" in student/teacher-facing text (Calvin
   request, screenshot of Algebrawl Boss Board session 10apps). Applied to all
   five boards: Algebrawl, Math Rush, Playgrounds, LLL Algebra, Broken
   Calculators.
9. **All-apps check (2026-12-09):** Math Rush prototype `runner-cover.jpg`
   returned 404 because the copied prototype kept the original relative path;
   fixed prototype-only by pointing cover (and runner link) to
   `../../outputs/runner-cover.jpg` / `../../outputs/runner.html` (original
   asset in `outputs/`, verified 200).
10. **Clipping audit (2026-12-09, Calvin: "make sure nothing clips"):** all
    prototypes audited for dialogue/feedback/question/options overflow, fixed
    heights, narrow bubbles, z-index covering; fixes prototype-only,
    cache-busted, per-game MDs updated. Math Rush: long prompts use word-problem
    sizing, explanation display time scales with length, wrap guards, companion
    no longer covers options (commit 3a07c6a). Playgrounds: custom panel/KaTeX
    wrap+scroll guards, explanation scrolls into view, `app-proto5.js?v=5`
    (4a6df14). Algebrawl: question panel/modal/tutorial/about/champion caps +
    internal scroll, KaTeX/options overflow-x auto, `clip4.js?v=4` (a506c85);
    boss bubble fix from earlier that day verified intact. LLL: nowrap math
    wraps in choices/hints/Chalky bubble, bubble capped/scrollable,
    `app-proto-v2.js?v=2` (cda5e0f). Broken Calculators: topbar target no longer
    ellipsis-clipped, keypad rows cap on short screens, display auto-shrinks,
    banner/tutorial/hub scroll guards, `app-proto3.js?v=3` (b5fc146); residual
    p5 canvas title may clip under ~430px height (original drawing). Álgebra 3D:
    CSS override caps help/legend, wraps examples/choices (253ea66); residual
    3D scene labels at canvas edges need source rebuild. Teacher page + all five
    boards: long names/session codes wrap, responsive table sizing, horizontal
    scroll safety net. Verification was live 200s + fix-present + syntax checks;
    visual browser pass with long text still worthwhile.

11. **Audit fix-all + English-only (2026-12-09, Calvin: "Fix all that" then
    "the originals need their languages changed to english"):** Fixed/pushed:
    Math Rush stacked fractions (CSS .frac), streak HUD/tracker-v2, plain board
    topic names, intro metadata, topic-switch banking, teacher plain wording,
    original+prototype English-only/no selector (e808bf6, 050dc43; surrounding
    outputs/ pages translated later same day, see item 12). Playgrounds board
    per-topic accumulation + breakdown, footer lag, pill bottom-right,
    Quick-fire wording, app-proto6/tracker-v2 (45912d5, 452b846); original
    already English. Algebrawl logo size, x² explanations, tracker-v2 boss
    peak merge, proofreading original+prototype (7782075, 7e7fb41); original
    already English. Álgebra 3D English-only prototype bundle + original
    source, selector removed, plain link English, GA absent, credit kept
    (7498789, 0e68de8, 9e997a8). Maths Quiz settings dropdowns two-column,
    already English (d9ae90e).
    **Broken Calculators + LLL Algebra then fixed** after Calvin approved
    2026-12-09 14:54 AWST ('proceed ... anyway' despite execution-risk flag):
    Broken Calculators 1a4b251 (see its section; original already
    English-only/no selector). LLL Algebra c73f167 (see its section;
    original Japanese removed, English-only/no selector in original +
    prototype, custom formula sheets, tracker-v4 aggregation).
    Verification was HTTP 200/grep/syntax/harness, then **live browser
    re-test PASSED all games 2026-12-09** (Broken Calculators, LLL, Math
    Rush, Playgrounds, Algebrawl, teacher page, Álgebra 3D English-only,
    Maths Quiz; TestAudit/AUDIT9).

12. **Last minors (2026-12-09, Calvin approved 16:04 AWST):** Playgrounds
    fraction clipping fixed (root cause KaTeX overflow scroll box; now
    overflow visible + `fitKatex` shrink, app-proto7.js?v=7, e5f4e93;
    first push approval denied 16:07, Calvin said 'Try again', retry
    approved) and header XP syncs immediately. Math Rush aria labels +
    all surrounding outputs/ pages English-only, dictionaries pruned,
    0 Cyrillic live grep, tests 45/45 (8ea7a1c). Parent browser re-test
    of these two minors still worthwhile; Pages cache ~10 min.

13. **Playgrounds pct-03 correction (2026-12-09):** live re-test still
    showed Percentages mission 3 first option as 25/10 with app-proto7
    live — root cause was neither device cache nor clipping: topic JSON
    literally contained `\frac{25}{10}`. Corrected to `\frac{25}{100}`
    (unsimplified-form trap; correct answer 1/4), MC-option KaTeX
    hardened (option padding, fitKatex rect measurement, fit after
    mount), loader app-proto8.js?v=8, commit 1ba97d8, live verified
    (index serves proto8, topic JSON serves 25/100). Lesson: check the
    topic JSON literal before blaming rendering/cache for a missing digit.

14. **Post-move test and fixes (2026-12-09, Calvin: "fix all"):**
    - Broken Calculators original was broken (Play did nothing, layout shifted): upstream
      `andrew-snape/broken-calculators` upgraded p5 0.6 to 2.4 "not runtime-tested". The
      original now runs the last working p5 0.6 build from `broken-calculators/original/`
      (root `index.html` points there); the prototype still uses p5 2.4 in `libraries/` plus
      its touchStarted shim. Do not mix the two.
    - Math Rush prototype: fraction questions render inline, bigger answer fractions; home.js
      no longer calls /api/me on github.io; outside links in `outputs/` pages removed
      (MIT credit text kept; see LICENSE and THIRD_PARTY_NOTICES.md).
    - Playgrounds: removed the upstream "Open a feature request" / GitHub links; prototype is
      now `app-proto9.js?v=9` (answer-option fractions display-size, fitKatex measures the
      option box, scene wording says it is a general explorer, not the question).
    - Algebrawl percentages: the `latex` field is what the game shows, so it now carries the
      full wording (e.g. the jacket question) in both topic JSON copies.
    - Manifest: Algebra 3D link no longer has `?lang=en`.
    - NOT fixed: Firebase rules at that time (tightened later, 2026-12-10, see item 3);
      Algebra 3D explainer card overlaps the 3D scene on small screens (needs a source rebuild).
    - Checked, not a bug: Algebrawl boss order is Gauss, Newton, Fibonacci; choosing an enemy
      on the select screen can start with another boss.

## Year 7 Algebrawl topics build (12 Dec 2026)

- 13 Dec 2026 (beta only): layout v18 replaces the timed KaTeX shrink-and-hide
  fitter. Prose wraps at the current width, compound maths stays intact and
  can scroll within its box if too wide, and tall question/option content
  scrolls above the separate Lives and Submit controls. Feedback has its
  own space beside the boss. The beta saves and resumes each topic and
  difficulty independently. See the Algebrawl game memory and
  `beta-tests/algebrawl-quadratics/BETA-TEST-RESULTS-Y7.md`.

- Calvin (12 Dec 2026): build Algebrawl topic files for every Year 7 topic, in batches of 3, all in the cloud (nothing on his PC);
  test and fix each topic in the cloud browser before the next batch; merge each batch's beta files into `main` so he can play
  them; align every topic with SCSA Year 7 and the school's 2027 Year 7 Mathematics General course outline (draft). General =
  at-year-level content; Extension = same topic deeper, still Year 7 only. Moving anything live still needs Calvin's approval.
- Two topics were added to `TOPIC-PLAN-Y7-Y8.md` from the outline: Y7-27 Adding and subtracting fractions, Y7-28 Order of operations
  and mental strategies (28 Year 7 topics now).
- Files: `beta-tests/algebrawl-quadratics/prototype/topics/<slug>.json` (slugs end `-year7`), one entry each in
  `beta-tests/teacher/manifest.json`. Same format as Y7-10: 108 questions, 18 per boss per level, 12 multiple-choice + 6 typed.
  Progress per topic is in `TOPIC-STATUS.md`.
- Beta links: there is no `beta-tests/` index page (that URL 404s). Use the beta teacher page
  https://ckhor94-hub.github.io/maths-games/beta-tests/teacher/ or a student link
  `https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=<slug>&difficulty=general|extension`.
- Batch progress: batch 1 (linear-equations-year7, adding-subtracting-integers-year7, fractions-decimals-percentages-year7) tested 8/10 in the cloud browser, fixes re-checked, awaiting approval. Batch 2 (comparing-ordering-numbers-year7, adding-subtracting-fractions-year7, multiplying-dividing-fractions-year7) tested 8 to 8.5/10 in the cloud browser; long answer options (over 30 characters) shortened in batches 1 and 2. Batch 3 (decimals-rounding-estimation-year7, order-of-operations-year7, ratios-year7) tested 8 to 9/10. Batch 4 (index-notation-year7, prime-factorisation-year7, squares-cubes-roots-year7) tested 9/10. Batch 5 (growing-patterns-year7, transaction-statements-year7, perimeter-area-year7) tested 8 to 9/10 after table fixes. Batch 6 (volume-prisms-year7 9, geometry-language-year7 9, views-of-prisms-year7 8) tested. Batch 7 (triangles-year7 9, angles-parallel-lines-year7 9, transformations-year7 8.5) tested 13 Dec. Batch 8 tested 13 Dec: single-stage-probability-year7 9, mean-median-mode-range-year7 9, relative-frequency-year7 7 (tall tables scrolled at 700px after a question change; loader v=16 re-fits to the panel after render, re-check pending). Batch 9 (data-displays-venn-year7 9, averages-in-media-year7 9, time-zones-year7 9) tested 13 Dec; relative-frequency re-check 8 (one table question shows a few-pixel scrollbar at 700px). All 27 new Year 7 topics are in beta and tested; none live. The historical audit used perboss8 v=16. Waiting on Calvin's approval to move topics and boss lines live. Browser beta-test handover for Muse (13 Dec): `beta-tests/algebrawl-quadratics/HANDOVER-Y7-BETA-TEST.md`; results go in `BETA-TEST-RESULTS-Y7.md` beside it.
- Boss lines (Calvin, 12 Dec 2026): in every Algebrawl version, the answer feedback shows "Correct!" or "Incorrect." and then the boss's line only (no worked solution). Each boss has 5 correct and 5 wrong lines tied to that mathematician, picked at random (never the same line twice in a row). In beta: `beta-tests/algebrawl-quadratics/prototype/` (loader `index-ByfJ-02P-layout18.js`) and a beta copy of the original game at `beta-tests/algebrawl-quadratics/original/` (`index-BHSIyAze-lines1.js`). Lines are listed in `algebrawl-quadratics/GAME-MEMORY.md`; sent to Calvin 12 Dec for his OK before testing and moving live. Live original, live prototype (`gen6`) and `web/src` source are unchanged until Calvin approves.

## Teacher index redesign (10 Dec 2026)

- Merged into `main` and live 10 Dec 2026 (checked: teacher page, Preview, student links for all three Fractions games, General and Extension). The `redesign` branch was merged and deleted 11 Dec 2026; test redesigns in `beta-tests/` instead (copy current `main` there first — see Beta tests rule above).

- Teacher page rebuilt topic-first: Year chips, search, topics grouped by strand, General/Extension switch (hidden for Original games), one card per game (Copy link, Preview, Board icon only with a session code), session code in a compact top bar with "?" help. Remembers year/topic/level in localStorage (`teacher_*`), `#<topicGroup>` hash bookmarks a topic.
- Only two difficulty levels everywhere: `general` and `extension`. Loaders map legacy `auto`/`easy`/`medium`/invalid → general and `hard` → extension, and serve only the chosen band in file order. Existing sample topics relabelled easy+medium → general, hard → extension (mostly 12/6); new topics should be about 12 General + 12 Extension. Originals outside `prototype/` untouched.
- New `preview.html?entry=<game>:<topic>&difficulty=<general|extension>` lists the selected level's questions with answers always shown (fix 11 Dec 2026: Preview links now pass the teacher page's selected level, so Extension preview no longer opens on General; no `difficulty` parameter shows both bands, General then Extension, and the preview page has General / Extension / All questions links) (MC/typed, LLL levels and Broken Calculators puzzles adapters, KaTeX). Manifest entries now carry `topicGroup`, `strand`, `questionCounts`, `topicFile`; originals use `topicGroup:"original"`.
- Cache-busted loaders: Playgrounds `app-proto10.js`, Broken Calculators `app-proto5.js`, LLL `app-proto-v4.js` + `levels-proto-v3.js`, Algebrawl `index-ByfJ-02P-gen6.js`; Math Rush loader is inline. Old loader versions left in place.

## Live testing subagents (11 Dec 2026)

- Live/browser testing is delegated to a `live-tester` subagent with its own
  Playwright browser tools, so the main session keeps its own model and cache.
  - Claude Code: `.claude/agents/live-tester.md` — Sonnet, effort medium.
    Rule in `CLAUDE.md`.
  - Codex: `.codex/agents/live-tester.toml` — gpt-6.1-terra, reasoning effort
    medium. Rule in `AGENTS.md`.
- Both apply on the PC and in cloud sessions (e.g. from the phone), since both
  read this repo.
- To force it: in Claude Code mention `@agent-live-tester`; in Codex ask it to
  use the live-tester subagent.
