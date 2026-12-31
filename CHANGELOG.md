# Changelog — Maths Games

Newest first. Update this file in the same push as any game, link, topic or
status change: date, what changed, and the commit SHA if known.

## 2027-01-01 — HPL rational-number operations and direct publishing — Codex

- Added 54 Extension questions for Year 8 HPL Real Numbers Lessons 3–4. The teacher index shows Term 1 Week 2 for Extension and Week 5 for General.
- Calvin directed game drafts to go straight to live. MG-01 records the checked-draft policy in PROJECT-MEMORY.md. Topic, index and game guides refer to it.
- Previous staging rule:
  > - **Beta tests (Calvin, 10 Dec 2026; updated 11 Dec 2026):** all unfinished or
  >   experimental work goes in the `beta-tests/` folder in this repo first (live check at
  >   https://ckhor94-hub.github.io/maths-games/beta-tests/), never straight onto a live
  >   path. **Before trying a beta test, first copy the current `main` version of the
  >   files being tested into `beta-tests/`** (update `beta-tests/` from `main` first), so
  >   the test is built on the current live code, never a stale copy. Then make the
  >   experimental changes in `beta-tests/`. Calvin checks it there. Once approved, move
  >   the files to their real place, update the pointers and this file, and **delete the
  >   files in `beta-tests/`** in the same push. Only `beta-tests/README.md` stays. Do not
  >   leave old beta copies behind. No long-lived branches (the old `redesign` branch was
  >   deleted 11 Dec 2026 — test in `beta-tests/` instead): use a short-lived branch only
  >   if needed, and delete it after merging.

## 2027-01-01 — Year 7 General matched to the 7MAT course — Codex

- Audited all 34 listed sets across Algebrawl, Math Rush, Playgrounds and Broken Calculators against the 2027 draft outline and available lesson materials.
- Added General-only signed multiplication and division (T1 W6) and quadrilateral perimeter and area (T3 W2), each with 54 questions.
- Added eight General rotation questions, removed the early use of index notation in General algebra, and rebuilt the out-of-scope percentage questions in all three games.
- Corrected equivalent multiple-choice answers in Math Rush and Playgrounds Fractions. Added General teaching weeks to the 36 Year 7 cards.

## 2026-12-31 — Three old Year 8 sample sets deleted, live — Claude

- On Calvin's word: LLL Algebra `linear-equations` and `expanding-brackets`, and
  Broken Calculators `percentages-indices`, with their teacher page entries.
- The original games and Broken Calculators `fractions` are unchanged. Old links to
  the deleted sets open the original games. To go back: `a801690`.

## 2026-12-31 — Year 8 General matched to the 8MAT course, live — Claude

- Calvin approved the beta below: 15 changed General sets, the new Calculating with
  Rational Numbers topic and the week-by-week teacher page list are live.
- Year 8 topic files set to `approved`.
- Deleted on Calvin's word: the old unlisted Algebrawl `linear-equations.json` sample
  (live and `web/public`) and the beta copies. To go back: `13a1ff1`.

## 2026-12-31 — Year 8 General matched to the 8MAT course, beta only — Claude

- Beta refreshed from live, then General changed in 15 Year 8 topics. No Extension
  question and nothing live changed. Waiting for Calvin.
- Year 9 methods removed from General: unknowns on both sides, interest over
  several years, draws with and without replacement, congruence tests.
- Gaps filled: drawn column graphs, perimeter, shorter sides with Pythagoras,
  inequality signs with index form and percentages, tree diagrams, "at least" and
  both kinds of "or", checking by substitution. Recurring decimals to fractions
  removed from General.
- New General topic: Calculating with Rational Numbers (54 questions, Term 1 Week 5).
- 17 General rewordings from the 15 Dec beta copies kept.
- Beta teacher page: week-by-week Year 8 General list, with a reason for each block
  that has no topic.
- `TOPIC-STATUS.md`: IDs Y8-02 and Y8-10 now match the plan.
- 163 questions solved again without the keys, all matched. KaTeX 0 errors.

## 2026-12-31 — Year 8 Extension moved to the HPL course, live — Claude

- Calvin: HPL is the Extension level, including its Year 9 content, and checked
  sets go straight to live for this job.
- Reworked Extension sets: Multiplying and Dividing Integers, Rational and
  Irrational Numbers, Index Laws, Statistics from Displays, Simplifying
  Algebraic Expressions, Expanding and Factorising, Ratios Rates and Proportion,
  Payments Interest and Fees, Complementary Events, Two-Event Probability,
  Two-Event Experiments, Two-Way Tables and Venn Diagrams.
- Linear Relationships, Linear Equations and Simple Quadratic Equations
  Extension: 24 wording fixes brought over from the 15 Dec beta copies.
- New Extension-only topics, 54 questions each: Surface Area of Prisms and
  Cylinders, Volume of Cylinders, Enlargement and Similar Figures.
- General: only wording changed. No ÷ in Year 8 explanations, and "Express … in
  expanded/factorised form" in Expanding and Factorising. Some line breaks moved.
- Teacher page: shows the General or HPL teaching week for the chosen level, and
  locks the level on Extension-only topics.
- Data collection and Misleading graphs skipped as a poor fit.
- Keys computed by script, KaTeX check 0 errors, layout checked at 700px and
  1280px. Staging copies removed.

## 2026-12-31 — Algebrawl: layout check page and first Extension staging set — Claude

- New testing page `algebrawl-quadratics/testing/layout-check.html`: lays out
  every question of a topic in the battle panel at 700px or 1280px and lists
  any that scroll or wrap. Not linked from the teacher page.
- `beta-tests/extension-check/` holds rewritten Extension sets only while
  their layout is checked. They are removed when the sets go live.

## 2026-12-16 — Year 8 stage 6 beta test results written — Muse

## 2026-12-16 — Year 8 stage 5 beta test results written — Muse

## 2026-12-16 — Year 8 stages 4 to 6 topics promoted live — Muse

- Calvin approved promotion after beta tests and recheck. 13 topics
  live: Area of Quadrilaterals, Circles, Pythagoras' Theorem, Volume
  and Capacity of Prisms, Two-Event Probability, Complementary
  Events, Statistics from Displays, Two-Way Tables and Venn
  Diagrams, Payments Interest and Fees, Quadrilaterals and Angle
  Reasoning, Congruence and Transformations, International Time
  Zones, Two-Event Experiments.

## 2026-12-16 — Algebrawl beta: fixes from Muse's Y8 stage 5 and 6 tests — Claude

- Stage 5: Statistics from Displays stem-and-leaf questions shortened so
  the options clear the Lives and Submit row at 700px (outliers 59 → 48
  and 60 → 50, one empty stem, shorter wording; keys recalculated:
  sdis8-e-newton-04, -05, sdis8-e-fib-03, -04, -05). comp8-g-newton-01
  line breaks fixed. Only these questions changed in stage 5.
- Stage 6: Two-Event Experiments table headings shortened ("2 red",
  "2 blue", "2 green") so the table fits at 700px; tz8-e-fib-07 last
  sentence shortened; con8-e-newton-03 reworded so no coordinate splits.
- `rewrap-questions.py`: keeps a coordinate such as (3, 1) on one line,
  and a line that carries on an unfinished sentence is treated as prose,
  not a data line. Congruence, Time Zones and Two-Event Experiments were
  rewrapped with it (9 more Congruence coordinate lines and
  tex8-g-newton-17 tidied).
- Muse's scores recorded in `TOPIC-STATUS.md`. Nothing live.

## 2026-12-16 — Algebrawl beta: Year 8 stage 6 topics — Claude

- 5 new beta topics, 108 questions each, none live: Payments, interest and
  fees (Y8-11), Quadrilaterals and angle reasoning (Y8-15), Congruence and
  transformations (Y8-16), International time zones (Y8-19), Two-event
  experiments (Y8-22). Added to the beta teacher manifest and its embedded
  copy.
- Every key blind-solved: all 540 matched. About 30 wording fixes from the
  file check (clearer trial counts, "a year" on interest rates, inclusive
  quadrilateral definitions, x answers without a degree sign). KaTeX check
  1980 strings, 0 errors; no ÷.
- `rewrap-questions.py`: a line continuing a wrapped sentence no longer
  starts a new sentence partway along.
- Muse handover for the clipping check:
  `algebrawl-quadratics/testing/HANDOVER-Y8-STAGE6-BETA-TEST.md`.

## 2026-12-15 — Algebrawl beta: Year 8 stage 5 statistics topics — Claude

- 4 new beta topics, 108 questions each, none live: Two-event probability
  (Y8-20), Complementary events (Y8-21), Statistics from displays (Y8-23),
  Two-way tables and Venn diagrams (Y8-24). Added to the beta teacher
  manifest and its embedded copy under Statistics and Probability.
- Every key blind-solved. Fixed 4 wrong keys, a two-way table whose totals
  didn't add up, and a question with two right options; about 70 wording
  fixes (fair spinners, one raffle ticket drawn, "what fraction of" in
  place of "given" wording, data given as tables not "a column graph").
  KaTeX check 1584 strings, 0 errors; no ÷.
- Stage 4 beta: Muse's 3 line-break flags reworded (aq8-e-fib-17,
  cir8-g-newton-09, vol8-e-fib-15) and ÷ removed from stage 4 explanations.
- `rewrap-questions.py`: a sentence of 50 characters or less is no longer
  split across lines when it could start on its own line.
- Muse handover for the clipping and line-break check:
  `algebrawl-quadratics/testing/HANDOVER-Y8-STAGE5-BETA-TEST.md`.

## 2026-12-15 — Year 8 stage 4 beta test results written — Muse

## 2026-12-15 — Algebrawl beta: wording fixes for 10 live Year 8 topics — Claude

- Calvin asked for every flag from the wording check (no browser) on the
  stage 2 and 3 topics (Y8-01 to Y8-10) to be fixed in beta. 66 questions
  reworded in the beta copies only; the live files are unchanged until
  Calvin approves.
- Main changes: Linear relationships Extension no longer needs unknowns on
  both sides (meeting points given or tested from options; club question
  now asks for the cost, answer 104). Quadratics say "right-angled
  triangle" and ask for an improper fraction where the answer is not whole.
  Integers temperature question asks how many degrees it fell. Ratios and
  percentages explanations name each option. Other items are clearer
  setups and fairer options.
- The ÷ sign is gone from all 10 topics' explanations (151 strings), now
  written with / or in words. Answers otherwise unchanged; KaTeX check
  3960 strings, 0 errors.
- Typed answers: the game reads "1 1/2" as 11/2, so mixed numbers would
  need a game code change; the questions ask for improper fractions instead.

## 2026-12-15 — Algebrawl beta: 6 Year 8 measurement questions reworded — Claude

- Wording fixes from the blind solve, asked for by Calvin: aq8-g-newton-11,
  aq8-e-fib-17, cir8-g-newton-09, pyt8-e-fib-06, pyt8-e-fib-10,
  pyt8-e-fib-15. Answers unchanged. Muse handover now asks for these 6 to
  be checked. Beta only.

## 2026-12-15 — Handover: Year 8 stage 4 beta test — Claude

- `algebrawl-quadratics/testing/HANDOVER-Y8-STAGE4-BETA-TEST.md` for Muse
  to browser-test the four measurement topics in beta. Answer keys already
  blind-solved (all 432 correct). Test only; nothing live.

## 2026-12-15 — Algebrawl beta: Year 8 stage 4 (measurement) — Claude

- Four new beta topics, 108 questions each (54 general, 54 extension,
  18 per boss): Area of Quadrilaterals, Circles, Pythagoras' Theorem,
  Volume and Capacity of Prisms. Added to the beta teacher page under
  Measurement and Geometry. Line breaks set with `rewrap-questions.py`;
  every question renders in KaTeX. Nothing live.

## 2026-12-15 — Boss board ranks by who got there first — Muse

- Tracker now records when each boss was first defeated. The teacher
  board ranks by bosses defeated, ties broken by who reached that
  count first, with a "Got there" column showing when. Also: feedback
  timer no longer cleared early by rapid answers, answering locks
  when lives run out or the boss falls, and the defeat screen gains
  a Choose Boss button that keeps defeated progress.

## 2026-12-15 — Mathematician reaction faces, feedback 3.5s — Muse

- Default Algebrawl bosses now laugh on incorrect answers and look
  sad on correct answers, matching the teacher bosses. Feedback
  messages stay on screen 3.5 seconds (was 3).

## 2026-12-15 — Teacher bosses as a link option, v29 — Muse

- Algebrawl student links now accept `&bosses=teachers`: Mr Khor,
  Mr Ameron and Principal Morgan replace the mathematicians, with
  laughing faces on wrong answers and sad faces on correct answers.
  Default links are unchanged. The teacher index Algebrawl cards gain
  a "Copy link: teacher bosses" button. Also fixed Retry Boss (it did
  not reset the fight) and added a 3.5 second pause before the defeat
  screen so feedback can be read, in both bundles.

## 2026-12-15 — Teacher bosses beta — Muse

- Beta only: Algebrawl bosses replaced with pixel-art teacher portraits
  at Calvin's direction: Mr Khor (left), Mr Ameron (middle) and
  Principal Morgan (right), with new intro text and five correct and
  five incorrect feedback lines per boss, drafted with Calvin. On a
  wrong answer the boss portrait swaps to a laughing version while the
  feedback shows. Live game unchanged.

## 2026-12-15 — Linear Equations merged under one topic — Muse

- The Algebrawl Year 8 Linear Equations entry now shares the
  `linear-equations` topic group with LLL Algebra, so both games appear
  under one Linear Equations topic on the teacher page.

## 2026-12-15 — Old Linear Equations placeholder removed — Muse

- Removed the old Algebrawl Linear Equations placeholder (12 General /
  6 Extension, sample awaiting approval) from the live teacher page and
  `manifest.json`, now that the approved Year 8 topic
  `linear-equations-year8` (54/54) is live. The separate LLL Algebra
  Linear Equations entry is untouched.

## 2026-12-15 — Year 8 Algebrawl topics promoted live — Muse

- Calvin promoted the 10 Year 8 Algebrawl topics from beta to live:
  index laws, simplifying expressions, expanding and factorising,
  linear equations, quadratic equations, rational and irrational
  numbers, multiplying and dividing integers, ratios and rates,
  percentage change, and linear relationships. Topic files copied to
  the live prototype and `web/public` mirror; entries added to the live
  teacher page and `manifest.json` as approved; `TOPIC-STATUS.md` rows
  marked live. Beta copies kept.

## 2026-12-15 — Re-wrap degree-symbol width fix — Muse

- `rewrap-questions.py` counted degree symbols as long words, so lines
  with temperatures wrapped early. Fixed the width estimate and re-ran
  it: 83 Year 7 questions (live, mirror and beta copies) and 10 Year 8
  beta questions changed. Wording, options and answers unchanged.

## 2026-12-15 — Re-wrap script saved; Year 8 beta line breaks — Muse

- The question line-break re-wrap is now saved at
  `algebrawl-quadratics/testing/rewrap-questions.py`, with a repo
  `AGENTS.md` rule to run it whenever Algebrawl topics or questions are
  added or edited.
- Applied to the 10 Year 8 beta topics (672 of 1,080 questions changed,
  one left untouched where its visible text would have changed).
  Wording, options and correct answers unchanged. Beta only; Year 8 is
  not live yet.

## 2026-12-15 — Year 7 Algebrawl line breaks re-wrapped — Muse

- All 28 Year 7 topics: question prose re-wrapped by script so sentences
  start on a new line when they would wrap, no lone word is left on the
  last line, and numbers stay with their units. Wording, options and
  correct answers unchanged; only line breaks moved. Applied to the live
  topics, the `web/public` mirror and a beta copy in
  `beta-tests/algebrawl-quadratics/prototype/topics/`.
- Checked in beta first: all 28 topics, Fibonacci General and Extension
  at 1280px and 700px (2,016 renders), no clipping and no lone-word
  lines. See `algebrawl-quadratics/testing/Y7-CLIPPING-RESULTS.md`.
- Repo `AGENTS.md`: changelog entries are signed by their author, and
  rules live in one place only.

## 2026-12-15 — Algebrawl v24 (shuffled answer options) — Muse

- Multiple-choice answer options are now shuffled on every load in all
  Algebrawls, with the correct answer remapped to its new position.
  Topic questions (production prototype, `web/public` mirror and the
  Year 8 beta copy) previously showed options in topic-file order.
  The original game's generated quadratics already shuffled their
  options (`web/src/game/quadratics.ts`); its asset was renamed only
  to keep the version in step, with no behaviour change.
- Typed questions are untouched. Topic files and `correctIndex`
  values are unchanged; shuffling happens in the game code at load.
- Assets: prototype and beta `index-ByfJ-02P-shuffle24.js?v=24`,
  original `index-BHSIyAze-shuffle24.js?v=24`.

## 2026-12-15 — Algebrawl beta: Year 8 stages 2 and 3

- Beta only, nothing live. 10 Year 8 topics, 108 questions each (54
  General + 54 Extension, 18 per boss), in
  `beta-tests/algebrawl-quadratics/prototype/topics/`, listed on the beta
  teacher page `beta-tests/teacher/` (55 entries).
- Stage 2 (algebra): `index-laws-year8`, `simplifying-expressions-year8`,
  `expanding-factorising-year8`, `linear-equations-year8`,
  `quadratic-equations-year8`.
- Stage 3 (number): `rational-irrational-numbers-year8`,
  `multiplying-dividing-integers-year8`, `ratios-rates-year8`,
  `percentage-change-year8`, `linear-relationships-year8`.
- Checks: every key blind-solved (stage 3: 539/540, one key fixed); cloud
  browser test at 1280 and 700 wide; every question and option renders in
  KaTeX. Scores in `TOPIC-STATUS.md`.
- Layout: Calvin's two formatting rules applied (division as a fraction;
  a sentence that would start partway along a line and wrap goes on a new
  line). Numbers kept with their words; degree sign rendered properly;
  thousands written with a thin space (10 000).
- Game code unchanged; only topic files and the beta teacher list.

## 2026-12-14 — Year 8 plan, stage 1 (syllabus check)

- `TOPIC-PLAN-Y8-CHECK.md` added: Year 8 algebra checked against SCSA
  Year 7 and Year 9. No 2027 Year 8 course outline was available.
- `TOPIC-PLAN-Y7-Y8.md`: Y8-05, Y8-07, Y8-08 and Y8-09 rows narrowed to
  Year 8 content (numerical index bases only, numerical common factor only,
  no brackets or unknowns on both sides, x² = k with k > 0 only).

## 2026-12-14 — Algebrawl v23

- ABOUT THE GAME replaced with Calvin's approved funny story (escaped
  mathematicians, divided by zero, multiplying rabbits) in all
  Algebrawls: production prototype, original, `web/public` mirror and
  source. Original credits kept below the story.
- Prototype home screen: button column regained its bottom margin
  (`mb-6`, matching source/original), so ABOUT THE GAME no longer
  overlaps the `v1.0.0 (Web Edition)` footer in portrait.
- Assets: prototype `index-ByfJ-02P-about23.js?v=23`, original
  `index-BHSIyAze-about23.js?v=23`.

## 2026-12-14 — Algebrawl v22

- PLAY on the home screen now skips the SELECT MODE menu and starts a new
  game directly (intro, then enemy selection) in all Algebrawls:
  production prototype, original, `web/public` mirror and source.
- SELECT MODE / PlayMenu code kept in place dormant, in case menu options
  are wanted later. Enemy-select back button now reads BACK TO MAIN MENU
  and returns home instead of re-opening SELECT MODE.
- Assets: prototype `index-ByfJ-02P-skipmenu22.js?v=22`, original
  `index-BHSIyAze-skipmenu22.js?v=22`.

## 2026-12-14 — Changelog

- This `CHANGELOG.md` created; dated change history moved here from
  `PROJECT-MEMORY.md` and `algebrawl-quadratics/GAME-MEMORY.md`, which now
  keep current rules/status and point here. Commit: `d72298d`

## 2026-12-14 — Algebrawl v21

- Boss 3 renamed Fibonacci → Leonardo Fibonacci in all Algebrawls:
  production prototype, original, `web/public` mirror and source, plus the
  teacher Preview heading, teacher board and session-tracker display name.
  Boss id/key `fibonacci`, topic files and tracker keys unchanged.
- Enemy-select cards aligned at phone and desktop widths: the boss-name
  area now reserves two-line height, so cards line up regardless of how
  names wrap.
- Assets: prototype `index-ByfJ-02P-leonardo21.js?v=21`, original
  `index-BHSIyAze-leonardo21.js?v=21`.
- Commit: `c0e433e`

## 2026-12-14 — Algebrawl v20

- CONTINUE GAME button removed from production prototype and original.
  SELECT MODE now shows only START NEW GAME and BACK TO MAIN MENU.
  Checked in beta first; beta copy deleted on promotion. Saves are still
  written, with no Continue entry point.
- Commits: `d1ac101` (promotion), beta deletions to `21473ba`

## 2026-12-13/14 — Algebrawl v19

- All 28 approved Year 7 topics promoted to production (General and
  Extension, 18 questions per boss per difficulty).
- Layout and save fixes: fraction/question layout, topic-and-difficulty
  scoped saves.
- Boss dialogue in all Algebrawls, including the original: 5 correct and
  5 incorrect lines per boss, random with no immediate repeat. Feedback is
  the verdict plus one boss line, with no worked solution.
- Commit: `5def6c6`

## 2026-12-11 — Teacher index and testing rules

- Teacher index redesign merged to `main` and live (topic-first page,
  General/Extension switch, Preview with answers, session-code bar);
  `redesign` branch deleted. Test redesigns in `beta-tests/` instead:
  copy current `main` there first.
- Live/browser testing delegated to a `live-tester` subagent
  (Claude Code and Codex configs in repo).

## 2026-12-10 — Firebase and levels

- Firebase rules tightened, no test-mode expiry; per-path rules, tracker
  records need `name` and `updatedAt`. Copy in `firebase-rules.json`.
- Two difficulty levels everywhere: General and Extension. Legacy
  `auto`/`easy`/`medium` map to General, `hard` to Extension.

## 2026-12-09 — Consolidation and audit fixes

- All games consolidated into this one repo, one folder per game, teacher
  page and master memory at the root; old per-game repos and SineRider
  deleted/removed. English-only originals, no language selectors.
- Audit fix-all across games (clipping, KaTeX fractions, trackers, board
  wording), then live browser re-test passed all games. Key commits:
  Math Rush `e808bf6`, `050dc43`, `8ea7a1c`; Playgrounds `45912d5`,
  `452b846`, `e5f4e93`, `1ba97d8`; Algebrawl `7782075`, `7e7fb41`;
  Álgebra 3D `7498789`, `0e68de8`, `9e997a8`; Maths Quiz `d9ae90e`;
  Broken Calculators `1a4b251`; LLL Algebra `c73f167`.
- Clipping audit: dialogue/question/options overflow guards in all
  prototypes; teacher page and boards wrap long names/session codes.
- Board empty-state wording fixed on all five boards (no `&session=` in
  facing text). Math Rush prototype cover path fixed.
- Algebrawl: start menu restored, Next Boss progression
  Gauss → Newton → Leonardo Fibonacci, dialogue bubble widened/capped,
  logo sizing and `x²` explanation fixes, tracker boss-peak merge.
- Broken Calculators original pinned to working p5 0.6 build in
  `broken-calculators/original/` (prototype keeps p5 2.4 + shim; do not mix).
