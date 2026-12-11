# Fixes for Y7-10 Algebraic Expressions (Algebrawl beta)

From: Claude (overseer), audit on 2026-12-11. Score 7/10. Status: `fixes-needed` in `TOPIC-STATUS.md`.
For: Muse.

File to fix: `beta-tests/algebrawl-quadratics/prototype/topics/algebraic-expressions-year7.json`

**Change only this topic file and your row in `TOPIC-STATUS.md`.** The game code, beta teacher page and Preview all passed, so leave them as they are.

## What passed (don't change)

- **The per-boss loader works.** In a full play-through at both levels, each boss drew only its own questions, in shuffled order, through Next Boss to the champion screen.
- **Wrong answers retry without showing the answer.** There were no missing files and no errors.
- **Beta teacher page:** Copy link gives the beta links, Preview groups questions by boss (18 each), and other topics still preview.
- **Every one of the 108 answers is correct.** Counts, IDs and the schema are all correct.

## Fix 1: the game only shows `latex`, so put the whole question there

The game shows the `latex` field and never shows `prompt`. About 16 questions have a shortened `latex`, so students don't see the full question. Three of them can't be answered at all.

How to write `latex` (same style as `percentages.json`, e.g. `pct-07`):

- Write the full student-facing question, **including the question sentence**, the context, the units and every given value.
- KaTeX does not wrap long lines, so split them with `\\`. Keep each line to about 45 characters.
  Example: `\text{A taxi charges }\$4\text{ plus }\$2\text{ per km.}\\ \text{The fare is }4+2k\text{. Find the fare when }k=9\text{.}`
- Put variables and expressions in maths mode, outside `\text{}`, so they show in italics: `\text{when }n=8`, not `\text{when n = 8}`.
- Use `\$` for dollars inside `latex`.
- Keep `prompt` matching the same wording.

| ID | Problem | Fix |
| --- | --- | --- |
| alg7-e-fib-18 | **Can't be answered.** The options give the cost for 6 days, but the screen never mentions 6 days. | Include "What is the cost for 6 days?" |
| alg7-g-fib-06 | **Can't be answered.** The screen shows only "Together n + (n + 3), n = 8." The Sam and Mia story is missing. | Show the full story and the question. |
| alg7-g-fib-14 | **No question on screen**, and `prompt` gives the answer away ("so the cost is 20 + 5g"). | Ask "Which expression gives the cost for g gigabytes?" without stating the answer anywhere. |
| alg7-g-newton-06 | No question or units. | "Find the bag size in cm when l = 55, w = 40, d = 25." |
| alg7-g-newton-14 | No question. | Rectangle context and "Find the perimeter…" |
| alg7-g-fib-01 | Taxi context lost. | Full context and question. |
| alg7-g-fib-08 | Square garden and units lost. | Full context, ask for area in m². |
| alg7-g-fib-10 | "Rolls 6n + 5" has no meaning without the baker context. | Full context and question. |
| alg7-g-fib-18 | No question; the piece is unclear. | "Which expression gives the length of the trimmed piece?" |
| alg7-e-newton-06 | Plumber context and question lost. | Full context and question. |
| alg7-e-newton-11 | Tank draining context and question lost. | Full context and question. |
| alg7-e-newton-16 | Flour per loaf context and question lost. | Full context and question. |
| alg7-e-fib-08 | No question. | "Which expression gives the total number of chairs?" |
| alg7-e-fib-14 | No question. | "Which expression gives the seedlings left?" |
| alg7-e-fib-17 | No question. | "Which expression gives the tiles for side length n?" |
| alg7-g-gauss-02, -12, -17 | Terse ("Coefficient of n in 6n+2"), with the letter in plain text. | "What is the coefficient of n in 6n + 2?", with n in maths mode. |

Before pushing, check every other question too: does the `latex` alone give a student everything they need to answer?

## Fix 2: replace four Year 8 questions (Extension, Fibonacci)

These go beyond Year 7 content. Replace each with a new Year 7 reverse question: a linear equation with up to two operations, solved by testing values. Keep the same IDs, boss, level and question type.

| ID | Problem |
| --- | --- |
| alg7-e-fib-06 | n² + 3 = 28 is a quadratic equation (Year 8: x² = k). |
| alg7-e-fib-10 | 2n² = 50 is a quadratic equation. Also, n = −5 is a correct answer, but the typed answer only accepts 5. |
| alg7-e-fib-12 | (n + 3)² = 64 is a quadratic equation, and n = −11 is also a solution. |
| alg7-e-fib-15 | 5n − 4 = 3n + 10 has n on both sides, which needs collecting like terms (Year 8). |

## Fix 3: duplicate-mistake distractors (minor)

Two wrong options that are the same mistake leave only two real distractors.

| ID | Problem | Fix |
| --- | --- | --- |
| alg7-g-gauss-06 | `g+3` and `3+g` | Replace one, e.g. with `g^3` or `\frac{g}{3}`. |
| alg7-g-gauss-13 | `g+4` and `4+g` | Replace one with a different common mistake. |

Check the rest of the file for the same problem.

## Then

1. Rerun all your checks from the original plan (section 7). Also check that no `latex` line is longer than about 45 characters between `\\` breaks.
2. Send Calvin a before → after table for every changed question.
3. Push to `main`. Change only the topic file and your `TOPIC-STATUS.md` row (set Stage to `in-beta`).
4. Tell Calvin it's ready for Claude's re-test. Claude will re-check the wording, play both levels again and re-score.
5. Leave this file in place. Claude deletes it once the topic passes.
