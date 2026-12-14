# Changelog — Maths Games

Newest first. Update this file in the same push as any game, link, topic or
status change: date, what changed, and the commit SHA if known.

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

## Earlier (summary)

Summary only, from `PROJECT-MEMORY.md`:

- 2026-12-09: all games consolidated into this one repo, one folder per
  game, teacher page at the root; SineRider removed.
- 2026-12-10: Firebase rules tightened (no test-mode expiry).
- Beta rule: copy current `main` into `beta-tests/` before beta testing;
  screenshot changed pages at about 1280px and 700px before pushing.
