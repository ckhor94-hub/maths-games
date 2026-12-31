# GAME-MEMORY — Playgrounds

> For any AI assistant (Muse, Claude, ChatGPT, Codex, etc.) working on Calvin Khor's
> Maths Games Project. **Read this file first**, then the detailed MD and master below.
> Last updated: 2026-12-09.

## Read first / update rule

- This file is the single source of truth for this game: game summary plus the full
  how-to-change-topic instructions merged in below (2026-12-09). The old
  `prototype/HOW-TO-CHANGE-TOPIC.md` is now only a redirect stub to this file.
- Master project memory: https://ckhor94-hub.github.io/maths-games/PROJECT-MEMORY.md
- Teacher page: https://ckhor94-hub.github.io/maths-games/
  (teacher index/manifest lives in `ckhor94-hub/maths-games` root;
  update it when topics change, per that repo's
  `HOW-TO-UPDATE-TEACHER-INDEX.md` there.)
- **When you change this game, a topic, a link, tracking or status, update this file
  and the master PROJECT-MEMORY.md in the same push.** Keep all pointers current.
  If this file and the master disagree, trust this file for game mechanics and fix
  the master.

## What this game is

- Full-feature maths playground: built-in chapters 1–5 with interactive scenes/sliders,
  Quick-fire tab, Field guide tab, XP/badges/ranks and saved progress. Repo
  `ckhor94-hub/maths-games/playgrounds`, branch `main`.
- Original game: https://ckhor94-hub.github.io/maths-games/playgrounds/math/ — already English-only
  with no human-language selector (checked 2026-12-09; no original file needed
  changing). The programming-language picker in the original (JavaScript/Python/…)
  is game mechanics, not a human-language selector — keep it.
- Custom-topic prototype: `prototype/` — loads the original engine/content and appends
  one custom chapter built from `prototype/topics/<slug>.json`; the custom chapter
  opens first from a student link, with built-in chapters/tabs still reachable. Keep
  every original feature when changing the prototype; topic changes touch only the
  topic JSON (plus the teacher manifest).

## Student links and topics

- Link format (one link, topic + difficulty baked in, no menus/topic picker):
  `https://ckhor94-hub.github.io/maths-games/playgrounds/prototype/?topic=<slug>&difficulty=general|extension`
  plus optional `&session=<code>` for live tracking (below).
  Example: https://ckhor94-hub.github.io/maths-games/playgrounds/prototype/?topic=percentages&difficulty=general
- `difficulty=general|extension` serves only that band, in file order.
- Current topics (sample sets, awaiting Calvin's approval — do not present as final):
  `percentages` and `fractions`, 18 questions each (12 multiple-choice + 6 typed).
- **Calvin approves questions before they are pushed as final.** Sample topics stay
  labelled `sample-awaiting-teacher-approval` in their JSON until he approves.

## Questions

- Schema is in the merged how-to-change-topic section below. In brief: topic JSON with
  `{slug,title,yearLevel,subject,strand,games,difficultyBands,difficultyMode,estimatedMinutes,status,questions[]}`;
  each question has `id`, `difficulty` (`general|extension`), `type`, `prompt`,
  `explanation`, `estimatedSeconds`. Multiple-choice questions have exactly 4 unique
  `options` and a 0-based `correctIndex`.
- Wrong multiple-choice options must be real student mistakes, never random, and never
  equivalent to the correct answer. Independently recompute every answer before showing
  Calvin. Explanation appears only after a correct answer — never hint beforehand.
- Typed questions: `type:"typed"`, plain-text `acceptedAnswers` (never LaTeX), optional
  numeric `tolerance`. A wrong typed answer retries the same mission with no answer
  leak; explanation shows after a correct answer.
- Maths renders with KaTeX: write maths in `\(...\)` delimiters (escape backslashes in
  JSON), e.g. `\(\frac{1}{4}\)` for a stacked fraction (numerator above denominator).
  Money stays plain text (`$60`); never use `$...$` delimiters. Raw LaTeX must never be
  visible to students — if it is, that is a bug; do not ship.

## Live session tracking / teacher board

- With `&session=<code>` in the student link (the teacher page's session-code box adds
  it automatically), the tracker (`prototype/session-tracker-v2.js`) asks the student's
  name once and writes live session progress to Firebase Realtime Database. No session
  code = nothing sent, game unchanged. Nicknames/first names only; board data is
  fun/motivation, never grades, and can be faked from the student browser.
- Teacher board: https://ckhor94-hub.github.io/maths-games/playgrounds/prototype/board/?session=<code>
  — session XP, missions done and badges, accumulated across every topic opened in the
  session (pre-session progress excluded), with a per-topic XP/missions breakdown.
- Firebase rules tightened 2026-12-10 (no expiry). See master PROJECT-MEMORY.md and repo-root `firebase-rules.json`. Tracker records must keep `name` (max 40 chars) and `updatedAt`, session code max 40 chars, or writes get 401. Never copy Firebase apiKey/config values into docs or chat.

## Cache, verification, known issues

- GitHub Pages caches ~10 minutes. On any JS change, cache-bust: new JS filename
  (next `app-protoN.js`) and/or bumped `?v=`; never reuse a JS filename for changed
  code. Current loader: `prototype/app-proto7.js?v=7` (2026-12-09, commit `e5f4e93`:
  KaTeX fractions fit without clipping, header XP syncs immediately). If Calvin sees an
  old version, hard-refresh or add `&v=<new>`.
- Verify live before reporting done: student link and topic JSON return HTTP 200,
  custom chapter opens first and names the topic, built-in chapters still listed, scene
  sliders move, first mission matches the topic, typed wrong answer retries without
  leaking, explanation after a correct answer, Quick-fire and Field guide tabs open,
  fractions render stacked with no raw LaTeX, teacher page row copy/play works.
- Status 2026-12-09: full-feature prototype + tracking live; sample topics awaiting
  Calvin's approval. Edge/Chrome may intermittently show a false-positive
  "dangerous site" warning for `ckhor94-hub.github.io`; this is a known browser
  false positive, not a problem with the game.

---

## How to change topic (full instructions, merged 2026-12-09)

## Playgrounds topic prototype — instructions for AI agents

Reader: an AI agent (Muse / ChatGPT / Claude) asked by Calvin to add or change a topic. Calvin does not edit files himself.

### What this is
- Repo: `ckhor94-hub/maths-games/playgrounds` (MIT, Shimon Cohen). Live original maths: https://ckhor94-hub.github.io/maths-games/playgrounds/math/
- Prototype lives in `prototype/` at repo root, served at https://ckhor94-hub.github.io/maths-games/playgrounds/prototype/
- FULL-FEATURE prototype (rebuilt 8 Dec 2026): `prototype/index.html` is the original track page and `prototype/app-proto7.js` loads the ORIGINAL engine and content untouched from `../math/` and `../shared/` (track.js, scene/, input/, vendor KaTeX/mathjs/three, shared progress/nav/tiers), then appends ONE custom chapter built from `topics/<slug>.json`. Nothing is reimplemented or dropped: built-in chapters of the host track, interactive scenes/sliders (custom missions reuse the matching built-in chapter's live scene), Quick-fire tab (custom questions join the pool once the custom chapter is finished), Field guide tab (custom card added), field notes, XP/badges/ranks, and saved progress (localStorage key `playgrounds-proto-<slug>-<difficulty>-v1`, plus the original Progress export/import control) all work. Header links reach the Math map and the other tracks (Arithmetic/Algebra/Geometry/Trigonometry) in the original game.
- Host track: `&track=arithmetic|algebra|geometry|trigonometry` (default arithmetic) chooses which built-in track the custom chapter is appended to.
- Student link skips straight to the custom chapter: `?topic=<slug>&difficulty=general|extension` (a link contains only that band's missions, with its own saved-progress key). Other chapters/tabs remain accessible from there. Wrong answers retry the same mission with no answer leak; explanation shows only after a correct answer. Maths renders with the original game's KaTeX (`../math/vendor/katex/`), fractions stacked numerator above denominator. (`prototype/katex/` from the earlier quest-look prototype is now unused; leave it.)
- NEVER edit working game files (`math/`, `shared/`, root files) for a topic change. Topic changes touch only `prototype/topics/<slug>.json` (and teacher manifest, below). Engine changes, if ever needed, touch only `prototype/index.html` / a NEW cache-busted `prototype/app-protoN.js`, and must keep every original feature above — verify scenes, quick-fire, guide, built-in chapters and saved progress still work before pushing.
- Honest limits: custom missions are MC/typed (the original has no MC kind; they mount through the original work panel), the custom scene is the matching built-in chapter's scene rather than a bespoke one, custom progress is per topic+difficulty link and separate from the original track's save, and only the host track's chapters are in-page (other tracks are one header click away in the original).

### Add a topic
1. Slug: lowercase kebab-case, e.g. `percentages`, `indices-year9`. File: `prototype/topics/<slug>.json`.
2. Schema: `{slug,title,yearLevel,subject,strand,games:["playgrounds"],difficultyBands:["general","extension"],difficultyMode:"pick-one-band",estimatedMinutes,status,questions:[...]}`.
3. Multiple-choice question: `{id,difficulty:"general|extension",type:"multiple-choice",prompt,options:[4 strings],correctIndex,explanation,estimatedSeconds}`. Wrong options must be common student mistakes, unique, not equivalent to correct.
4. Typed question: `{id,difficulty,type:"typed",prompt,acceptedAnswers:[strings],tolerance?:number,explanation,estimatedSeconds}`. Normalisation: trim, case-insensitive, spaces/`$`/commas/`%` removed, leading `x=` stripped, unicode minus handled; tolerance for numeric answers. List fraction forms explicitly (e.g. `"3/4"`); do not rely on equivalence the normaliser cannot see.
5. At least 15 questions, balanced bands, mixed MC/typed with typed placed early in each band. Recompute every answer independently; validate JSON, unique options, valid correctIndex, non-empty acceptedAnswers.
6. Show questions to Calvin and get approval before pushing. Set `status` to `sample-awaiting-teacher-approval` until he approves.
7. Push only the topic file (plus teacher manifest). Verify topic JSON and page return 200 (allow Pages deploy lag). Browser-test: custom chapter opens first and names the topic, built-in chapters still listed, scene sliders move, first mission matches topic, typed question accepts correct and retries wrong without leaking, explanation after correct, Quick-fire and Field guide tabs open, progress/XP saved after answering.
8. Cache: GitHub Pages serves `max-age=600`. If JS changes, rename the asset file (e.g. `app-proto3.js`) and update `index.html`; never reuse a JS filename for changed code.
9. Update teacher index: in `ckhor94-hub/maths-games`, root `manifest.json`, add Playgrounds custom rows, studentUrlTemplate `https://ckhor94-hub.github.io/maths-games/playgrounds/prototype/?topic={topic}&difficulty={difficulty}`. Follow that repo's HOW-TO-UPDATE-TEACHER-INDEX.md.
10. Return student link: `https://ckhor94-hub.github.io/maths-games/playgrounds/prototype/?topic=<slug>&difficulty=general`

### Rendering rule — KaTeX LaTeX in \(...\) delimiters (updated 8 Dec 2026)
- KaTeX is the original game's bundled copy in `../math/vendor/katex/` (JS + CSS + fonts). No CDN. It renders prompt, options, explanation and feedback. Plain text with no maths still works exactly as written.
- Put maths inside inline delimiters `\(...\)`: fractions `\(\frac{1}{4}\)` (stacked: numerator above denominator), percentages `\(35\%\)`, mixed numbers `\(1\frac{1}{2}\)`, indices `\(x^2\)`, surds `\(\sqrt{2}\)`, multiplication `\(\times\)`, division `\(\div\)`. An option that is only maths may also be written bare, e.g. `"\frac{1}{4}"` or `"35\%"`, and is rendered whole — but `\(...\)` is preferred everywhere for consistency.
- In JSON, backslashes must be escaped: write `"\\(\\frac{1}{4}\\)"` in the file so the parsed string is `\(\frac{1}{4}\)`.
- Money stays plain text: `$60`, `A $80 jacket`. Do NOT use `$...$` as maths delimiters (money makes them ambiguous); only `\(...\)`.
- Typed `acceptedAnswers` stay PLAIN text students can type: `"1/4"`, `"35"`, `"$60"`, `"x=5"`. Never put LaTeX or delimiters in acceptedAnswers.
- Fallback: if KaTeX fails to load or a formula does not parse, the app shows readable plain maths (`1/4`, `35%`) instead. Raw LaTeX (`\frac{1}{4}`, `35\%`) must NEVER be visible to students — if you see it on screen, that is a bug; do not ship.
- Validation before pushing (all must pass):
  1. JSON parses; every `\(` has a matching `\)`; braces inside each formula are balanced. Quick check: count of `\\(` equals count of `\\)` in the file, and no `acceptedAnswers` entry contains a backslash.
  2. Render-check every formula (e.g. KaTeX `renderToString` with `throwOnError:true` in node, or the browser) — zero parse errors.
  3. Browser/screenshot check at least one fraction question and one percentage/money question: fractions must appear stacked (numerator directly above denominator, like a textbook), percentages as `35%`, money as `$60`, with no `\`, `{`, `}` or stray delimiters visible anywhere (prompt, options, explanation).
  4. Cache: if `app-proto*.js` or `index.html` changes, rename the changed asset (next `app-protoN.js` / bump `?v=`) — GitHub Pages caches for 10 minutes and students must not get a stale mix.

### Live session tracking (added 9 Dec 2026)
- Student link may carry `&session=<code>` (teacher page session box adds it automatically). With a session, `prototype/session-tracker-v2.js` asks the student's name once, then writes live session XP, missions done and badges to Firebase Realtime Database (maths-quiz-game project) under `game-sessions/playgrounds/<code>/<studentId>` via REST. No session = nothing sent, game unchanged.
- Teacher board: https://ckhor94-hub.github.io/maths-games/playgrounds/prototype/board/?session=<code> — ranked live table (XP, missions done, badges, topic, last active), polls every 3s.
- Tracker reads the prototype progress save (`playgrounds-proto-<slug>-<difficulty>-v1`) and subtracts a baseline taken when the session first loads, so progress from before the session is not credited. If the save key/format changes, update the tracker (new cache-busted filename, e.g. `session-tracker-v3.js`, and the script tag in `prototype/index.html`).
- Names go to Firebase: nicknames/first names safer. State comes from the student browser and can be faked — fun only, not grades. Firebase rules tightened 2026-12-10 (no expiry). See master PROJECT-MEMORY.md and repo-root `firebase-rules.json`.

### Clipping audit (9 Dec 2026)

- Loader is now `prototype/app-proto6.js?v=6` (renamed from app-proto5 for cache-busting; old files remain in repo, unused). Explanation scrolls into view (`block:'nearest'`) after a correct answer so long explanations are not left below the fold; feedback message carries `.proto-msg`.
- Prototype `<style>` in `prototype/index.html`: `.proto-work`/`.qprompt`/`.opt`/`.proto-explain` get `min-width:0` + `overflow-wrap:anywhere` + line-height; KaTeX in work panel, mission goal/explain and feedback is `inline-block;max-width:100%;overflow-x:auto` so a long formula scrolls inside its panel instead of spilling/clipping (stacked fractions keep vertical padding); mission goal, feedback `.msg`, quick-fire `.task`/`.fb`/misses and guide cards wrap anywhere; chapter names wrap instead of `nowrap` overflowing the narrow mission column.
- Original layout already safe and untouched: mission column sticky + `overflow-y:auto` capped to viewport, chapters/notes capped scrollable, scene formula and `.mq-q`/`.gtex` `overflow-x:auto`, grid columns `minmax(0,1fr)`.
- Do not add fixed heights/`overflow:hidden` to custom prompt/option/explanation containers; keep KaTeX segments short enough to fit or rely on the in-panel horizontal scroll.

### Audit fixes (9 Dec 2026)

- Loader `prototype/app-proto6.js?v=6`, tracker `prototype/session-tracker-v2.js?v=2` (old app-proto5/tracker-v1 remain in repo, unused).
- Board topic-switch reset fixed: the tracker keeps a persisted per-topic+difficulty session entry (`playgrounds_session_topics_<session>`, each with its own pre-session baseline; legacy v1 `playgrounds_session_base_<session>_<slug>_<diff>` baselines are recovered by scanning localStorage), totals XP/missions/badges across ALL topics opened in the session, and sends a `topics` breakdown. Switching Percentages -> Fractions, switching back, or reloading never wipes the other topic; per-topic totals are monotonic. Board (`prototype/board/`) shows combined XP/missions/badges plus a per-topic XP/missions breakdown (current topic marked "(now)"); old rows without `topics` still render.
- Footer pill updates immediately on an answer (progress-save writes hooked, header XP observed with a follow-up after the engine's 200ms save debounce, 250ms safety poll) instead of lagging the header by up to a second.
- Session pill moved bottom-left -> bottom-right (safe-area aware, wraps within the viewport, page foot padded) so it no longer overlaps the mission dots.
- Quick-fire wording: a chapter's Quick-fire questions unlock when THAT chapter is finished — finishing any one chapter (including the teacher's custom chapter 6) is enough, more finished chapters add more questions. The original engine's locked message listed every unfinished chapter and read as "finish all chapters"; `app-proto6.js` rewrites that one message in place (prototype only, engine untouched) and the Quick-fire lede in `prototype/index.html` says the same.
- English only (Calvin, 9 Dec 2026 14:42: "the originals need their languages changed to english" — this OVERRIDES originals-untouched FOR LANGUAGE ONLY; mechanics/content otherwise stay untouched, and any future non-English text or human-language selector in the original must be changed to English / removed). Checked 9 Dec 2026, original vs prototype separately: ORIGINAL (`index.html`, `math/`, `shared/`, `programming/`, `trophy-room/`, vendor excluded) is already English — all 18 pages `lang="en"`, Settings offers only Theme/Story (no language selector), non-ASCII is maths symbols (× ÷ − √ π θ ∑), punctuation and emoji only; the one "Language" picker (ds-quest) chooses a programming language (JavaScript/Python/C++/Rust), which is game mechanics, so it stays. No original file needed changing. PROTOTYPE (index, app-proto6, tracker, board, topic JSONs) likewise already natural English, no selector.

### Fraction clipping + header XP minors (9 Dec 2026)

- Loader is now `prototype/app-proto7.js?v=7` (tracker unchanged, `session-tracker-v2.js?v=2`; old app-proto6 remains in repo, unused).
- Fraction option clipping fixed: a percentages option/explanation fraction (25 over 100) could lose its final digit. Root cause was the prototype `.katex` rule making each formula a scroll box (`overflow-x:auto`/`overflow-y:hidden`, no inline padding), cutting glyph overhang at the right edge. Now `.wrap .katex` in `prototype/index.html` is `display:inline-block;max-width:100%;overflow:visible;padding:.1em .16em`, option/prompt/explanation line-heights give stacked fractions vertical room, and all KaTeX containers (work options/prompt/explanation, mission goal/explain, feedback, Quick-fire `.task`/`.fb`/misses, Field guide `.card`/`.gtex`, scene `.mq-formula`, work `.mq-q`) wrap/shrink with `min-width:0`. `fitKatex()` in app-proto7 additionally shrinks any formula wider than its container (font-size scaled, 55% floor; long denominators 100/1000 and long formulae) on render (MutationObserver on work/mission/feedback/guide/fStage/scene/notes), on resize and after fonts load, instead of scrolling/clipping. Do not reintroduce an overflow scroll box on `.katex`.
- Header XP lag fixed: the engine adds XP in `complete()` but renders the header last, after scene/feedback/chapter/mission re-renders, so the header (e.g. "Bracket Breaker · 30 XP") could lag/stay stale while the session footer pill, reading the progress save, already showed the new XP. app-proto7 `syncHeaderXP()` syncs header text, rank (from `MQ.content.ranks`, same table as the engine) and XP bar from the SAME source of truth as the footer: the progress save (`window.PROGRESS.key`). Every write to that save syncs the header exactly in the same tick the footer updates (covers built-in missions too), and a custom-mission pass syncs optimistically in the same tick as the answer (mission 10 XP, +25 badge XP if it completes the chapter, 0 on replay; never lowers the header), with the save write confirming the exact total. Harness hooks `window.__protoFitScale` / `window.__protoSyncHeaderXP` exist for node tests; no student UI.
- Verified by node harness (fitScale incl. 100/1000 denominators and shrink-to-fit, header sync 30→40 XP rank/bar, CSS no-clipping guards) and `node --check`; live browser re-test still needed: percentages mission "Write 25% as a fraction" options + explanation fractions fully visible, and header XP matching footer pill immediately after a correct answer.

### pct-03 option correction (9 Dec 2026, app-proto8)

- Loader is now `prototype/app-proto8.js?v=8` (tracker unchanged; old app-proto7 remains in repo, unused).
- Live re-test still showed mission 3 ("Write 25% as a fraction in simplest form") first option reading 25/10 while explanation 25/100 and Field guide passed, with live index already serving app-proto7. Root cause was NOT device cache and NOT fitKatex clipping: `topics/percentages.json` pct-03 literally contained `\(\frac{25}{10}\)`. Corrected to `\(\frac{25}{100}\)` — the unsimplified-form trap (same pattern as fractions 18/24 options 9/12, 6/8); correct answer remains 1/4.
- Hardening so long denominators in MC options can never clip: `.opt` padding 12px 20px, `.opt .katex` padding .12em .3em in index.html; fitKatex in app-proto8 measures max(scrollWidth, getBoundingClientRect().width) (scrollWidth under-reports when max-width caps the box) and runs explicitly after every custom-mission mount as well as on mutation/resize/fonts.
- Lesson: when a fraction "clips" exactly one digit, check the topic JSON literal before blaming rendering/cache.

## 2026-12-09 update
Prototype loader is now `app-proto9.js?v=9`: answer-option fractions use displaystyle (readable size), fitKatex measures the
option box, custom-chapter text says the scene picture is a general explorer. Upstream GitHub/feature-request links removed
from `index.html` and `shared/nav.js`.

## General / Extension levels (10 Dec 2026)

- Only two difficulty levels now: `difficulty=general|extension`. A link serves only that band, in file order. Legacy links still work: `auto`/`easy`/`medium`/invalid → general, `hard` → extension.
- Existing sample topics were relabelled (easy+medium → general, hard → extension), so counts are uneven (mostly 12 general / 6 extension). New topics: about **12 General and 12 Extension** questions/levels/puzzles per topic, `difficultyBands:["general","extension"]`, `difficultyMode:"pick-one-band"`, `strand` one of Number and Algebra / Measurement and Geometry / Statistics and Probability.
- loader is `prototype/app-proto10.js?v=10`. Teacher page is topic-first cards with Preview (answers shown); manifest entries carry `topicGroup`, `strand`, `questionCounts`, `topicFile` — see root HOW-TO-UPDATE-TEACHER-INDEX.md.

## Year 7 General course check (1 Jan 2027)

Year 7 Percentages covers conversions and percentages of quantities. Year 7 Fractions has one correct choice per item, including multiplying and dividing fractions.
