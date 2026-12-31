# GAME-MEMORY — Math Rush

> For any AI assistant (Muse, Claude, ChatGPT, Codex, etc.) working on Calvin Khor's
> Maths Games Project. **Read this file first**, then the detailed MD and master below.
> Last updated: 2026-12-09.

## Read first / update rule

- This file is the single source of truth for this game: game summary plus the full
  how-to-change-topic instructions merged in below (2026-12-09). The old
  `prototype/real/HOW-TO-CHANGE-TOPIC.md` is now only a redirect stub to this file.
- Master project memory: https://ckhor94-hub.github.io/maths-games/PROJECT-MEMORY.md
- Teacher page: https://ckhor94-hub.github.io/maths-games/
  (teacher index lives in `ckhor94-hub/maths-games` root; see its
  `HOW-TO-UPDATE-TEACHER-INDEX.md` for the manifest.)
- **When you change this game, a topic, a link, tracking or status, update this file
  and the master PROJECT-MEMORY.md in the same push.** Keep all pointers current.
  If this file and the master disagree, trust this file for game mechanics and fix
  the master.

## What this game is

- Fast arithmetic runner/quiz. Repo `ckhor94-hub/maths-games/math-rush`, branch `main`.
- Original game: https://ckhor94-hub.github.io/maths-games/math-rush/ (everything outside
  `prototype/`). As of 2026-12-09 the original — including the `outputs/` site pages —
  is English-only: no language selector, aria labels in English, language dictionaries
  pruned (commit `8ea7a1c`). English-only with no selector is the standing rule for
  originals; otherwise do not change original gameplay/mechanics for topic work.
- Custom-topic prototype: `prototype/real/` — a patched copy of the real game with
  menus hidden, so students go straight into the topic in their link. Topic files:
  `prototype/real/topics/<slug>.json`.

## Student links and topics

- Link format (one link, topic + difficulty baked in, no menus/topic picker):
  `https://ckhor94-hub.github.io/maths-games/math-rush/prototype/real/?game=math-rush&topic=<slug>&difficulty=general|extension`
  plus optional `&session=<code>` for live tracking (below).
  Example: https://ckhor94-hub.github.io/maths-games/math-rush/prototype/real/?game=math-rush&topic=percentages-year7&difficulty=general
- `difficulty=general|extension` serves only that band, in file order.
- Current topics (sample sets, awaiting Calvin's approval — do not present as final):
  `percentages-year7` (21 questions), `fractions-year7` (12-question sample).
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
  Calvin. Explanation appears only after answering — never hint beforehand.
- Typed questions (where supported): `type:"typed"`, plain-text `acceptedAnswers`,
  optional numeric `tolerance`. A wrong typed answer retries the same question with no
  answer leak; explanation shows after a correct answer.
- No KaTeX in Math Rush: fractions in prompts/options/explanations render stacked via
  CSS (`.frac`); topic JSON keeps plain `1/4` / `1 3/4` text. Never show raw LaTeX.

## Live session tracking / teacher board

- **2026-12-11:** Updated the [site privacy statement](https://ckhor94-hub.github.io/maths-games/math-rush/privacy/) to describe the rules introduced on 10 December, including the remaining limits of access by class code or trainer PIN.

- With `&session=<code>` in the student link (the teacher page's session-code box adds
  it automatically), the tracker (`prototype/real/session-tracker-v2.js`) asks the
  student's name once and writes live progress to Firebase Realtime Database. No
  session code = nothing sent, game unchanged. Nicknames/first names only; board data
  is fun/motivation, never grades, and can be faked from the student browser.
- Teacher board: https://ckhor94-hub.github.io/maths-games/math-rush/prototype/real/board/?session=<code>
  — score (correct), answered, best streak and topic, with peaks kept so replaying or
  switching topic never lowers totals.
- Firebase rules tightened 2026-12-10 (no expiry). See master PROJECT-MEMORY.md and repo-root `firebase-rules.json`. Tracker records must keep `name` (max 40 chars) and `updatedAt`, session code max 40 chars, or writes get 401. Never copy Firebase apiKey/config values into docs or chat.

## Cache, verification, known issues

- GitHub Pages caches ~10 minutes. On any JS change, cache-bust: new JS filename
  and/or bumped `?v=`. If Calvin sees an old version, hard-refresh or add `&v=<new>`.
- Verify live before reporting done: student link and topic JSON return HTTP 200, intro
  title matches the topic (a wrong slug silently falls back to Percentages — check the
  title), first question matches the topic, wrong typed answer retries without leaking,
  explanation after a correct answer, teacher page row copy/play works, and the
  original game still loads.
- Status 2026-12-09: topic-swappable prototype + tracking live; sample topics awaiting
  Calvin's approval. Edge/Chrome may intermittently show a false-positive
  "dangerous site" warning for `ckhor94-hub.github.io`; this is a known browser
  false positive, not a problem with the game.

---

## How to change topic (full instructions, merged 2026-12-09)

## HOW TO CHANGE TOPIC — instructions for AI agents

Reader: Muse / ChatGPT / Claude with GitHub access. Human owner: Calvin Khor, maths teacher. Follow exactly. Do not improvise outside this file.

### System

- Repo: `ckhor94-hub/maths-games/math-rush`, branch `main`.
- Game page: `prototype/real/index.html` — copy of real Math Rush, patched. DO NOT edit it to change topics.
- Working original game: everything outside `prototype/`. NEVER modify, move, or delete it.
- Topic files: `prototype/real/topics/<slug>.json`. Adding/changing a topic = adding/changing ONE file there. Nothing else.
- Page loads `topics/<slug>.json` from `?topic=<slug>`. Default `percentages-year7`. If fetch fails, embedded percentages fallback loads — so a wrong slug silently shows percentages. Always verify the live topic title after pushing.
- Slug sanitisation in page: lowercase `[a-z0-9][a-z0-9-]{0,63}` only; anything else falls back to `percentages-year7`.

### Student link format

```
https://ckhor94-hub.github.io/maths-games/math-rush/prototype/real/?game=math-rush&topic=<slug>&difficulty=<general|extension>
```

- `difficulty=general`: only the General band, in file order. Default if omitted/invalid (legacy auto/easy/medium also map here).
- `difficulty=general|extension`: only that band (legacy auto/easy/medium → general, hard → extension).
- Students get this link only. No menus, no topic picker. Never add one.

### Topic file schema

File name: `<slug>.json`, slug = lowercase kebab-case, topic + year, e.g. `percentages-year7`, `linear-equations-year8`. Slug in file must match file name.

```json
{
  "slug": "percentages-year7",
  "title": "Percentages",
  "yearLevel": 7,
  "subject": "Mathematics",
  "strand": "Number and Algebra",
  "games": ["math-rush"],
  "difficultyBands": ["general", "extension"],
  "difficultyMode": "pick-one-band",
  "estimatedMinutes": 18,
  "status": "sample-awaiting-teacher-approval",
  "questions": [
    {
      "id": "pct-01",
      "difficulty": "easy",
      "type": "multiple-choice",
      "prompt": "What is 50% of 80?",
      "options": ["40", "30", "50", "160"],
      "correctIndex": 0,
      "explanation": "50% is one half. Half of 80 is 40.",
      "commonMistakes": {
        "30": "halved 60 instead",
        "50": "used the percent number",
        "160": "doubled instead of halving"
      },
      "estimatedSeconds": 45
    }
  ]
}
```

Rules:
- `options`: exactly 4 strings, all unique. Units inside option strings where needed (`"1 3/4 m"`).
- `correctIndex`: 0-based index into `options`. Vary its position across questions; never always 0.
- `difficulty`: `easy` | `medium` | `hard` only.
- `explanation`: 1–2 sentences, shown AFTER answering. Never put explanation/hint anywhere visible before answering.
- `commonMistakes`: key = each wrong option string exactly, value = the student error that produces it. Every distractor must be a real common mistake, not random. If you cannot name the mistake, replace the distractor.
- `estimatedSeconds`: honest solving time, 30–90.
- `status`: `sample-awaiting-teacher-approval` until Calvin approves, then `approved`.

### Question counts

- Target activity length: 15+ minutes on laptops, no saved progress.
- `auto` link: 18–24 questions total, roughly equal bands (e.g. 7/7/7 = 21).
- Single-band link must still fill time: make each band about 12 questions so a single-band link fills the time.
- Sum of `estimatedSeconds` ≈ `estimatedMinutes` × 60. Check arithmetic.

### Procedure to add a topic

1. Get from Calvin: topic, year level, difficulty/link type, any must-include subtopics. Topics are his decision; do not invent curriculum order.
2. Generate questions per schema. Australian curriculum style, Australian English, metric units, $ AUD where money.
3. Validate before showing Calvin:
   - JSON parses.
   - Every question: 4 unique options, valid `correctIndex`, valid difficulty, non-empty prompt/explanation.
   - Independently recompute every answer. Do not trust generation. Check `options[correctIndex]` is correct AND no other option is also correct (watch equivalent fractions/decimals, unsimplified forms).
   - Band counts and total time as above.
4. Show Calvin the questions (or summary + sample if he asks) and get explicit approval. Do not push unapproved questions as `approved`; sample files must keep sample status.
5. Commit ONLY `prototype/real/topics/<slug>.json` to `ckhor94-hub/maths-games/math-rush` main. Never touch working game files, `prototype/real/index.html`, or other topics in the same commit unless Calvin asked.
6. Verify live (allow ~1 min Pages deploy, retry):
   - `GET https://ckhor94-hub.github.io/maths-games/math-rush/prototype/real/topics/<slug>.json` → 200, correct slug/title.
   - Open student link, confirm intro title = new topic (not Percentages fallback), Start works, first question is from new topic, no hint before answering, explanation after answering.
   - Confirm original game still loads: `https://ckhor94-hub.github.io/maths-games/math-rush/`
7. Update teacher index: add/update this topic's entry in `ckhor94-hub/maths-games` root `manifest.json` (and embedded fallback in its root `index.html`) per its `HOW-TO-UPDATE-TEACHER-INDEX.md`, push those files only, verify teacher page shows the new row.
8. Return to Calvin: teacher link https://ckhor94-hub.github.io/maths-games/ plus student link(s) for each difficulty he wants, question count, estimated minutes. Nothing else needed from him.

### Cache note

GitHub Pages/browsers may cache ~10 minutes. If live page shows old topic/text, hard-reload or add `&v=<number>` to the link for testing. Do not rename files to bust cache.

### Existing topics

- `percentages-year7` — sample, 21 questions (7/7/7). Also embedded in page as fallback; if you change this topic, update the embedded copy too or fallback will differ.
- `fractions-year7` — sample, 12 questions (4/4/4), exists to prove topic switching. Shorter than 15 min; replace/extend before classroom use.

### Never

- Never edit working original game files to change topics.
- Never add student-facing menus, topic pickers, accounts, or saved progress.
- Never show hints/explanations before answering.
- Never push questions Calvin has not approved as final; label samples as samples.
- Never guess a slug in a link; slug must match an existing file in `prototype/real/topics/`.

### Live session tracking (added 9 Dec 2026)
- Student link may carry `&session=<code>` (teacher page session box adds it automatically). With a session, `prototype/real/session-tracker-v1.js` asks the student's name once, then writes live score (correct), answered and best streak to Firebase Realtime Database (maths-quiz-game project) under `game-sessions/math-rush/<code>/<studentId>` via REST. No session = nothing sent, game unchanged.
- Teacher board: https://ckhor94-hub.github.io/maths-games/math-rush/prototype/real/board/?session=<code> — ranked live table (score, answered, best streak, topic, last active), polls every 3s.
- Tracker reads HUD `#score`/`#solved`/`#streak` and keeps peaks, so replaying never lowers board numbers. If HUD ids change, update the tracker (new cache-busted filename, e.g. `session-tracker-v2.js`, and the script tag in `prototype/real/index.html`).
- Names go to Firebase: nicknames/first names safer. State comes from the student browser and can be faked — fun only, not grades. Firebase rules tightened 2026-12-10 (no expiry). See master PROJECT-MEMORY.md and repo-root `firebase-rules.json`.

### Clipping audit (9 Dec 2026)

- Custom prompts longer than 28 chars now render with `.word-problem` sizing (18–24px) instead of the 40–66px display size, so long word prompts no longer push options/feedback below the fold. Prototype CSS block at end of `<style>` in `prototype/real/index.html` adds `overflow-wrap:anywhere` to problem/help/options/feedback/reward, larger readable explanation text (15px), `padding-bottom:170px` on the game screen so the fixed voxel companion (bottom-right, z-index 5) cannot cover stats/options, and a smaller companion on short screens. No KaTeX in Math Rush — fractions are plain text.
- Explanation display time now scales with length: `min(6000, max(1600 correct / 2600 wrong, length × 45ms))` (was fixed 1.6s/2.6s, too short to read long explanations).
- Keep prompts/options/explanations wrapping-friendly; do not add fixed heights or `overflow:hidden` to `.problem`, `.problem-help`, `.choice-answer` or `.feedback`. Index is a single file (no renamed asset); hard-refresh / `&v=` if Pages cache serves the old copy.

### Audit fixes (9 Dec 2026)

- Fractions in prompts, options, hints, explanations and feedback render stacked via `mathHTML()` + `.frac` CSS in `prototype/real/index.html` (no KaTeX in Math Rush; never raw LaTeX). Plain `1/4` / `1 3/4` in topic JSON is correct — do not change topic files for display. Choice buttons keep the plain value in `dataset.value` for answer matching; typed answers stay plain.
- HUD now has a real `#streak` stat (it was missing, so the tracker always read streak 0 and board Best streak stayed 0). Tracker is `session-tracker-v2.js?v=2`: badge/board update on HUD mutation (250ms poll fallback), best streak is the peak, and switching topic in the same session banks the previous topic's score/answered into a base offset so totals accumulate instead of resetting. Replaying the same topic keeps peaks.
- Board shows plain topic names (`Percentages Year 7`, `Fractions Year 7`; other slugs are title-cased with `Year N`).
- Intro/settings summary now name the actual difficulty (Easy/Medium/Hard or Mixed difficulty), question count and estimated minutes from `estimatedSeconds`, plus the real streak-bonus goal — easy and hard cards no longer look identical.
- English only: language selector removed from the prototype page, `currentLanguage` stays `'en'`.
- Language exception (Calvin, 9 Dec 2026): originals-untouched is overridden FOR LANGUAGE ONLY; no gameplay/mechanics changed, attribution kept.
- English-only completed 9 Dec 2026 (later pass): ALL student-reachable pages are English-only with no language selector and saved non-English preferences ignored — original game (`outputs/math-rush.html`, incl. aria-labels/titles/placeholders), prototype (`prototype/real/index.html`), and surrounding `outputs/` pages (home, learn, workspace, profile, multiplication, derivatives, math-map, runner, settings) plus their JS. Non-English dictionaries (ru/fr/es/de) were REMOVED from the game/prototype files, not just hidden; remaining `currentLanguage === 'ru'` branches contain English duplicates and are unreachable (`currentLanguage` is forced `'en'`). Typed-answer aliases in other languages and Russian-layout keyboard keys (as unicode escapes) remain for answer/key handling only — not displayed. Local JS is cache-busted with `?v=20261209en` on referencing pages; hard-refresh / `&v=` if Pages cache serves an old copy. `npm test` passes (45 tests) after updating language assertions to English-only.

## General / Extension levels (10 Dec 2026)

- Only two difficulty levels now: `difficulty=general|extension`. A link serves only that band, in file order. Legacy links still work: `auto`/`easy`/`medium`/invalid → general, `hard` → extension.
- Existing sample topics were relabelled (easy+medium → general, hard → extension), so counts are uneven (mostly 12 general / 6 extension). New topics: about **12 General and 12 Extension** questions/levels/puzzles per topic, `difficultyBands:["general","extension"]`, `difficultyMode:"pick-one-band"`, `strand` one of Number and Algebra / Measurement and Geometry / Statistics and Probability.
- app-proto loader is inline in `prototype/real/index.html` (no renamed asset). Teacher page is topic-first cards with Preview (answers shown); manifest entries carry `topicGroup`, `strand`, `questionCounts`, `topicFile` — see root HOW-TO-UPDATE-TEACHER-INDEX.md.

## Year 7 General course check (1 Jan 2027)

Year 7 Percentages covers conversions and percentages of quantities, with a matching embedded fallback. Year 7 Fractions has one correct choice per item and follows the T2 W6 multiplication lesson.
