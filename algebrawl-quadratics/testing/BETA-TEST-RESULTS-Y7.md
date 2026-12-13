# Beta test results — Year 7 Algebrawl topics (batch 1 of 4)

Date: 2026-12-13 (AWST). Tester: Muse (browser beta test, per
`HANDOVER-Y7-BETA-TEST.md`). Calvin stopped testing after batch 1, so this file covers
**7 of 28 topics** only. Remaining 21 topics not yet tested.

Scope per topic: General + Extension, all 3 bosses (Gauss / Newton / Fibonacci), a few
questions per boss minimum, correct and wrong answers, maths accuracy checked
(≥6 answers per level).

## Scores (out of 10, General / Extension)

| Topic | General | Extension |
|---|---|---|
| Algebraic Expressions | 7 | 6 |
| Linear Equations | 7 | 7 |
| Adding/Subtracting Integers | 7 | 7 |
| Fractions, Decimals and Percentages | 8 | 7 |
| Comparing and Ordering Numbers | 7 | 6 |
| Adding/Subtracting Fractions | 7 | 7 |
| Multiplying/Dividing Fractions | 8 | 8 |

## What passed

- **Maths accuracy:** 165 answers checked, no wrong answer keys found.
- **Feedback rules:** correct answer shows "Correct!" plus a random boss line with no
  worked solution; wrong answer shows "Incorrect." plus a random boss line with no
  answer given away. Same line never showed twice in a row. (Each boss has 5 correct
  and 5 wrong lines, original line kept as one of the 5, picked at random.)

## What failed — clipping (main issue, for Codex to fix)

Question text and answer options clip at the right edge of the panel. Calvin spotted
this himself; the test confirmed it. Observed at a 443px-wide browser viewport;
**1280px and 700px were not verified** in this run (browser window was fixed-width) —
those widths still need checking.

Options clipping, specific instances:

- Algebraic Expressions, Extension, Newton Q2 — options indistinguishable.
- Linear Equations, Extension, Gauss Q2.
- Adding/Subtracting Integers, General, Newton Q4.
- Comparing and Ordering Numbers, Extension, Gauss Q4, Fibonacci Q2, Fibonacci Q3.

Worst cases:

- Adding/Subtracting Fractions, Extension, Fibonacci Q1 — part of the question hidden
  (the "eats 1/4" part cut off); unanswerable as shown.
- Algebraic Expressions, Extension, Gauss — 5 of 5 questions clipped.

Fix handover: `HANDOVER-CODEX-CLIPPING-FIX.md` (same folder). Fix must be in the
shared layout CSS so future long questions/options don't clip, not per-question edits.

## Other issue

- **Save-progress leak:** saved progress carries across topic and difficulty
  (General/Extension share progress). Included in the Codex handover.

## Verdict

Batch 1 topics: maths and feedback are sound; **not ready** until clipping is fixed in
the shared layout and re-verified at 1280px and 700px. Batches 2–4 (21 topics) not
tested yet — Calvin stopped at batch 1 on 2026-12-13.

## Shared layout and save fix — 13 Dec 2026 (AWST)

The batch 1 scores above are the pre-fix results. Beta layout v18 removes the
timed width and height shrinking, and targets the bundled KaTeX version’s
`katex-base` elements so prose wraps. Fractions and
tables keep their mathematical structure. Exceptionally wide maths can scroll
inside the question or option that contains it. The content area can scroll
vertically with Lives and Submit visible below it, and the boss response is
in a separate row above the panel. Resizing reflows the current question.

Beta Continue reads a save scoped to the topic slug and normalised General or
Extension level. Shared legacy saves lack the metadata needed to assign
them to a custom topic. The no-topic game retains its existing save.
The Year 7 question banks and answer keys were left untouched.

---

# Batch 2 (2026-12-13 AWST)

7 more topics tested: General + Extension, all 3 bosses, a few questions per boss minimum. 210 questions checked. Average score 8.4/10.

## Scores (out of 10, General / Extension)

| Topic | General | Extension |
|---|---|---|
| Decimals, Rounding and Estimation | 9 | 8 |
| Order of Operations | 9 | 9 |
| Ratios | 6 | 9 |
| Index Notation | 9 | 8 |
| Prime Factorisation | 9 | 8 |
| Squares, Cubes and Roots | 9 | 8 |
| Growing Patterns | 9 | 8 |

## Clipping

- No question or option clipping found in 210 questions at ~400px viewport width. (1280px and 700px still not verified — browser fixed-width.)
- Near miss: Order of Operations, Extension — denominators tight against the panel edge; watch at other widths.
- UI clipping (not questions): title screen / boss-select text clips. For Codex/Claude to fix with the shared-layout clipping fix.

## Major issue

- Ratios, General, Gauss: duplicate walkers/riders question with inverted answer key in one entry. Needs fixing before this topic goes live — Calvin to approve corrected question.

## Beyond Year 7 flags (for Calvin to decide)

- Index Notation, Extension: exponential content.
- Prime Factorisation: divisor-count content.
- Squares, Cubes and Roots: surd law content.
- Growing Patterns: n² content.

## Feedback

- Feedback rules pass: correct shows "Correct!" plus a random boss line, no worked solution; wrong shows "Incorrect." plus a random boss line, no answer given away; same line never twice in a row.

## Answer-key audit of batches 1–2 (13 Dec 2026, Calvin approved)

All 14 topic files checked question by question (1,512 questions): prompt, options/accepted answers, correctIndex and explanation. **No wrong answer keys, no duplicate prompts, no duplicate options, exactly one correct option per MC question.**

- Ratios "major issue" above is **not in the topic file**: the walkers/riders question (`rat7-g-gauss-06`, 12 walk, 9 ride) appears once, keyed 4:3, correct. The likely confusion is `rat7-g-fib-01` (class of 28, 12 girls, girls:boys) which uses the identical option set with the opposite correct answer 3:4. Both keys are correct for their own prompts. If it truly appeared twice in one Gauss fight with opposite marking, that is a game-pool/click issue, not a data error — retest in browser to confirm.
- Small fixes applied in the same push: LaTeX now includes the list in idx7-e-gauss-16, idx7-e-newton-13, idx7-e-fib-04 and fdp7-g-fib-09; missing units added to distractors in mfr7-e-newton-06 (cups) and mfr7-e-newton-10 (m); sqr7-g-fib-18 now says "small squares".
- Borderline, left for Calvin: eqn7-g-newton-03 / eqn7-e-gauss-15 "first step" distractors are also valid first steps (divide/multiply first); near-duplicate conversions in Algebraic Expressions General Gauss (3g asked three ways, n/4 twice); Growing Patterns Extension Gauss reuses triangular/square sequences; typed-answer variant leniency is inconsistent (some accept fraction+decimal, some only one form).
