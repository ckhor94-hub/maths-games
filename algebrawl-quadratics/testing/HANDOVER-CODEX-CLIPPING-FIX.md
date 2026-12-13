# Handover for Codex — fix Algebrawl question/option clipping (shared layout, not per-question)

Repo: `ckhor94-hub/maths-games`, branch `main`. Date: 2026-12-13 (AWST).
Beta area: `beta-tests/algebrawl-quadratics/` — live at
https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=<slug>&difficulty=general|extension

Read first: `PROJECT-MEMORY.md` (repo root), then `algebrawl-quadratics/GAME-MEMORY.md`,
then `beta-tests/algebrawl-quadratics/HANDOVER-Y7-BETA-TEST.md` and
`beta-tests/algebrawl-quadratics/BETA-TEST-RESULTS-Y7.md` (batch 1 results).

## The problem

Calvin can see questions clipping, and answer options clipping too. Batch 1 browser
beta test (7 topics, General + Extension, all 3 bosses) confirmed it:

- Clipping is at the **right edge** of the question/options panel. It was observed at
  a 443px-wide browser viewport; 1280px and 700px were **not** verified in that run
  (the browser window was fixed-width), so you must verify those widths yourself.
- **Options clipping, specific instances:**
  - Algebraic Expressions, Extension, Newton Q2 — options clipped so badly they are
    indistinguishable from each other.
  - Linear Equations, Extension, Gauss Q2 — options clipped.
  - Adding/Subtracting Integers, General, Newton Q4 — options clipped.
  - Comparing/Ordering Numbers, Extension, Gauss Q4, Fibonacci Q2 and Q3 — options clipped.
- **Worst cases:**
  - Adding/Subtracting Fractions, Extension, Fibonacci Q1 — part of the question is
    hidden (the "eats 1/4" part is cut off), so the question cannot be answered as shown.
  - Algebraic Expressions, Extension, Gauss — 5 of 5 questions clipped.
- These are the instances found in batch 1 only (7 of 28 topics). **Find all of them**:
  audit every Year 7 topic, both levels, all 3 bosses, for question and option clipping.
  Do not assume the list above is complete.

## What to fix — shared layout, so future questions don't clip

Fix this in the **shared question/options layout CSS** (and shared rendering code if
needed), not by shortening individual questions. All topics use the same panel; a
per-question edit leaves the next long question clipping again. Calvin's explicit
requirement: the fix must prevent upcoming/future clipping errors, including questions
not yet written.

Likely causes to check (verify in the actual code, don't assume): fixed-height or
fixed-width panel, `overflow: hidden`, `white-space: nowrap`, KaTeX maths rendered as
one unbreakable box that cannot wrap to the next line, option buttons with fixed size
or no text wrapping, no `min-width: 0` on flex/grid children.

The fix should make long content safe by design, e.g.:

- Question text wraps to the next line; the panel grows or scrolls vertically instead
  of cutting text off. Nothing is ever hidden behind an edge.
- Long KaTeX expressions scale down, wrap, or scroll horizontally *within* their own
  box — never clipped invisibly, never pushing options off-screen.
- Answer options wrap their text (including maths), grow in height as needed, and stay
  fully readable and distinguishable at every width.
- Tables/fractions in questions stay fully visible.
- Submit button and Lives stay visible; boss/dialogue bubble does not cover the
  question or options.
- Works on resize mid-question too (re-fit, don't only fit on first render).

## Also fix: save-progress leak

Batch 1 found saved progress leaks across topic/difficulty (shared save between
General/Extension, and across topics). Progress for one topic+difficulty must not
carry into another. Fix the save key/scoping in the shared code.

## What not to break

- Feedback rules (verified working in batch 1 — keep them exactly): correct answer
  shows "Correct!" plus a random boss line, no worked solution; wrong answer shows
  "Incorrect." plus a random boss line, no answer given away, life lost, retry allowed.
  Each boss (Gauss, Newton, Fibonacci) has 5 correct lines and 5 wrong lines (original
  line kept as one of the 5), picked at random, never the same line twice in a row.
- Maths content: batch 1 checked 165 answers, no wrong answer keys found. Do not edit
  topic question files to work around clipping — fix the layout. (If you find a genuine
  maths error, flag it in your report instead of silently changing questions; Calvin
  approves questions.)
- Typed-answer acceptance variants (`x = 5`, `$12`, trailing full stop, etc.).
- Beta only: do not move anything live, do not edit live game paths. Work in
  `beta-tests/` per the project beta rule (copy current `main` files into `beta-tests/`
  first if you need a fresh copy — never test on a stale copy). No long-lived branches.
- Cache-bust asset filenames on every JS/CSS change (rename file + bump `?v=`), per
  PROJECT-MEMORY rule 6.

## Verification you must do before reporting done

Screenshot rule (Calvin, 2026-12-11): screenshot every changed page at **~1280px wide
and ~700px wide**, inspect the screenshots yourself, fix any overflow/overlap/cut-off.
Do not report done without looking at it rendered.

Specifically verify, at both 1280px and 700px:

1. Every clipping instance listed above now shows the full question and all options.
2. A sweep of all 28 Year 7 topics × General/Extension × 3 bosses (a few questions per
   boss minimum, including the longest questions/options you can find in the topic
   files) — no question or option clipping anywhere.
3. A deliberately long synthetic question + long options (worst case) still displays
   fully — this is the future-proofing test.
4. Feedback still follows the rules above; typed variants still accepted.
5. Save progress no longer leaks across topic/difficulty.
6. Verify live on GitHub Pages after push (hard-refresh / cache-bust), not just locally.

## Report back

- Root cause in the shared layout (what exactly clipped and why it didn't wrap).
- Files changed, commit SHA, live beta link(s) with cache-bust.
- Screenshots at 1280px and 700px of the worst previous cases (Adding Fractions
  Extension Fibonacci Q1; Algebraic Expressions Extension Gauss and Newton Q2).
- Full list of any remaining clipping you could not fix, with topic/level/boss/question.
- Update `PROJECT-MEMORY.md` and `algebrawl-quadratics/GAME-MEMORY.md` in the same push
  (mandatory project rule), and note the fix in `BETA-TEST-RESULTS-Y7.md` if appropriate.
