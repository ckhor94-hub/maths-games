# Maths Quiz Game — game memory

Last updated: 2026-12-09. For any AI assistant (Muse, Claude, ChatGPT, Codex) working on this repo for Calvin Khor.

**Read this file first.** It merges the game summary with the relevant
detail from this repo's `README.md` (features, import format, architecture,
security model); the README itself stays intact as the full upstream app
guide.

Master memory (all Calvin's maths games): https://ckhor94-hub.github.io/maths-games/PROJECT-MEMORY.md
Teacher page (links, session codes, boards): https://ckhor94-hub.github.io/maths-games/

**Update rule:** whenever you change this game, a link, tracking or import
behaviour, update this file, the README if affected, and the master
PROJECT-MEMORY.md in the same push (or same work session if they are in
different repos). Keep pointers current.

## What this game is

Kahoot-style live classroom quiz. The teacher hosts on the board, students join
with a code, questions run against a timer, answers are revealed, and a
leaderboard/podium shows results. Saved quizzes live in a personal library
synced across devices by a private trainer PIN (no student accounts).

Live: https://ckhor94-hub.github.io/maths-games/maths-quiz-game/

## Original vs prototype

There is **no prototype/original split** for this game — the live site above is
the game Calvin uses. Everything is in `index.html` (single file, no build
step); Firebase settings are in `config.js`. Pushes to `main` update GitHub
Pages. Upstream: Quiz_and_Poll_app by SrinivasaDP (MIT licence); see README.

## Host / student flow

- Host: open the live link → "Host a quiz" → trainer PIN unlocks the saved
  library → build or pick a quiz → Launch → share the join code + URL.
- Students: open the same URL → "Join" → enter the code and a name
  (nicknames/first names only — never full student data in this repo or in
  Firebase).

## Adding questions: bulk import

Do not make Calvin type questions in manually. Generate an import file and let
him upload it:

**Host a quiz → trainer PIN → Import quizzes → upload one `.json` file**
containing a whole quiz or several quizzes at once.

Question schema essentials (see README / existing exported library JSON for
the exact envelope):

- Multiple choice: type `mcq`, 2–4 options, `correctIndex` is **0-based**.
- Fill-in-the-blank: type `fib`, with `acceptedAnswers` listing acceptable
  answers.
- MC distractors must be real common student mistakes, unique, and not
  mathematically equivalent to the correct option. Recompute every answer
  independently and validate the JSON before handing it over.
- **Calvin approves questions before use.** Show him the set first; the AI
  generates the file, Calvin imports it.

## Firebase, scoring and privacy

- Live sync uses Firebase Realtime Database — the same Firebase project that
  powers the session boards for Calvin's other maths games.
- `config.js` holds the Firebase web config the Pages site needs. **Never copy
  config values (apiKey etc.) into docs, memory files or chat** — refer to the
  file by name only. Protection comes from Firebase Security Rules.
- Scoring is client-side and answers are readable from the student browser, so
  results can be faked — friendly classroom use only, not grades.
- Firebase rules tightened 2026-12-10 (no expiry). See master PROJECT-MEMORY.md and repo-root `firebase-rules.json`. Quiz paths: `trainers/<pin>`, `quiz/<4-digit code>` (needs `phase` + `settings`), `participants`, `responses`, `pollSessions`, `pollParticipants`, `pollVotes`. Joins, answers and votes are write-once; points <= `settings.basePoints`. A new database path needs a new rule or it gets 401.

## Rules that apply across Calvin's maths games

- **English only, no language selector** in the host or student interface.
  Australian spelling (e.g. "maths").
- **Cache-busting:** if JS changes, bump a `?v=` version where assets are
  referenced so browsers do not serve a cached old build. GitHub Pages can
  take ~10 minutes to update after a push to `main`.
- Edge/Chrome may intermittently show false-positive "dangerous site"
  warnings for the GitHub Pages site; that is a known false positive, not a
  compromise.

## Verify live after any push

1. Wait for Pages to update; check https://ckhor94-hub.github.io/maths-games/maths-quiz-game/
   returns HTTP 200 and loads the new version (hard refresh if cached).
2. Host a throwaway quiz, join it as a student in a second tab/device, answer,
   and confirm timer, reveal, leaderboard and podium all work.
3. If import changed, import a small test `.json` (one `mcq`, one `fib`) and
   confirm it appears in the library and plays correctly.
4. Check quiz settings dropdown labels show in full (fixed 2026-12-09 — do not
   regress the two-column settings layout).

## Status and known issues (2026-12-09)

- Settings dropdown labels fixed to show in full on 2026-12-09.
- Client-side scoring / readable answers: known limitation, friendly use only.

## Merged README detail (features, architecture, security)

Merged from `README.md` on 2026-12-09 so this file is self-contained; README
remains the full guide.

### Features

- Quizzes: multiple-choice and fill-in-the-blank questions; two scoring modes
  (right/wrong flat points, or speed-based); leaderboard after every question
  or held to the end; configurable per-question timer (10–90 seconds) with
  live countdown ring and auto-lock; top-3 podium with confetti.
- Polls: single-question checks with 2–6 options, one vote per participant,
  results as bar chart or counts/percentages.
- Personal quiz/poll library synced across devices via the trainer PIN;
  duplicate a saved quiz/poll to make a variant; export/import the library as
  a JSON file for backup or sharing. Light/dark themes; works on phones,
  tablets and laptops with just a browser.
- Quiz settings use a two-column layout (one column on phones) so dropdown
  labels such as "Right / wrong (flat points)" and "After every question"
  show in full (fixed 2026-12-09).

### Import format detail

- Bulk import (Host a quiz → trainer PIN → Import quizzes) takes one `.json`
  file with a whole quiz or several quizzes; the same JSON shape is what
  library export produces, so exporting an existing quiz is the safest way to
  get an exact template for a generated file.
- `mcq` questions: 2–4 options, `correctIndex` 0-based. `fib` questions:
  `acceptedAnswers` lists acceptable answers. Validate the JSON and recompute
  every answer before Calvin imports it; he approves the questions first.

### Architecture

- Single self-contained `index.html`, no build step, no framework, plain
  JavaScript template strings. Firebase Realtime Database handles all live
  sync (quiz/poll state, participants, answers/votes) via `on('value', ...)`
  listeners — no polling. The library is stored in Firebase under the trainer
  PIN, so it follows Calvin across devices.
- Pushes to `main` update the GitHub Pages site; there is no build to run.

### Security model (from README)

- Low-stakes classroom use, not a hardened public platform. The trainer PIN
  is a shared secret, not a real login: anyone who learns it can view/edit
  saved quizzes. Never publish the PIN or reuse a sensitive password as it.
- Firebase rules were tightened 2026-12-10 (see above). Anyone with a quiz code can
  still overwrite that live quiz, and answers are readable in the browser.
- "One vote per participant" / no re-answering are enforced by the app UI, not
  server-side rules; a determined participant could bypass them. Friendly
  audience only.
- Never enter student surnames or other personal data as participant names,
  and never put student data or passwords in this repo.
