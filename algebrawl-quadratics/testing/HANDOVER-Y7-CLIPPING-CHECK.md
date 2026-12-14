# Handover: Year 7 Algebrawl clipping and line-break check

From: Claude, 14 Dec 2026. For: Muse (or any browser tester).
Owner: Calvin Khor, Year 7 and 8 maths teacher. Use Australian spelling.

**Test only. Change nothing.** The 28 Year 7 topics are live. Don't edit topic files, game code, teacher pages or `TOPIC-STATUS.md`. Write your results in one new file: `algebrawl-quadratics/testing/Y7-CLIPPING-RESULTS.md`. Claude will then fix only the questions you flag, in beta, and Calvin approves before anything goes live.

## The two rules to check (Calvin, 14 Dec)

1. **Line breaks:** if a second sentence or instruction would start partway along a line and wrap, it should start on a new line instead. Calvin's example, as it showed in the game:

   ```
   I square a number and subtract 10.
   The answer is 39. Type the
   positive number.
   ```

   It should show as:

   ```
   I square a number and subtract 10.
   The answer is 39.
   Type the positive number.
   ```

2. **Clipping:** no text cut off or hidden. Look for: words or maths cut at the edge of the question panel, the speech bubble or an option button; an expression or a number split across two lines (for example a number on one line and its unit on the next); option buttons with a scrollbar or text running outside them; a word or a "?" left alone on a line; the Submit button or Lives pushed off screen.

## Already known from a file scan (don't list these one by one)

Claude scanned the question files. `algebrawl-quadratics/testing/Y7-LINE-BREAK-SCAN.md` lists 852 of the 3024 questions that break rule 1. For rule 1, just:

- check about 5 of the listed questions in different topics, and say whether the game shows them the way the scan says;
- flag any rule 1 problem you see that is **not** in the scan list.

## What to test

Links: live teacher page https://ckhor94-hub.github.io/maths-games/ (Preview shows every question with its real line breaks). Student game: `https://ckhor94-hub.github.io/maths-games/algebrawl-quadratics/prototype/?topic=<slug>&difficulty=general` (or `extension`). Hard reload (Ctrl+Shift+R) if a page looks old.

For each of the 28 topics, at **1280px** and at **700px** wide:

1. Play the Fibonacci boss (it has the longest word problems) at General at one width and at Extension at the other. Read every question and all four options. Flag any clipping (rule 2).
2. In Preview, find the longest questions listed below for that topic and check them in the game if they come up. Flag any clipping.

| Topic | Longest questions (General, then Extension) |
|---|---|
| `adding-subtracting-fractions-year7` | afr7-g-fib-04, afr7-g-fib-16, afr7-e-fib-13, afr7-e-fib-17 |
| `adding-subtracting-integers-year7` | int7-g-fib-01, int7-g-fib-17, int7-e-fib-04, int7-e-fib-01 |
| `algebraic-expressions-year7` | alg7-g-fib-18, alg7-g-fib-06, alg7-e-newton-16, alg7-e-newton-11 |
| `angles-parallel-lines-year7` | apl7-g-fib-07, apl7-g-newton-03, apl7-e-fib-12, apl7-e-fib-04 |
| `averages-in-media-year7` | avm7-g-fib-02, avm7-g-fib-08, avm7-e-fib-15, avm7-e-fib-01 |
| `comparing-ordering-numbers-year7` | cmp7-g-fib-01, cmp7-g-newton-18, cmp7-e-fib-01, cmp7-e-fib-06 |
| `data-displays-venn-year7` | dsp7-g-fib-17, dsp7-g-gauss-14, dsp7-e-fib-17, dsp7-e-newton-14 |
| `decimals-rounding-estimation-year7` | dec7-g-fib-16, dec7-g-fib-06, dec7-e-fib-15, dec7-e-fib-08 |
| `fractions-decimals-percentages-year7` | fdp7-g-fib-18, fdp7-g-fib-07, fdp7-e-fib-15, fdp7-e-newton-13 |
| `geometry-language-year7` | geo7-g-newton-05, geo7-g-fib-18, geo7-e-newton-17, geo7-e-fib-17 |
| `growing-patterns-year7` | pat7-g-gauss-16, pat7-g-newton-17, pat7-e-fib-18, pat7-e-fib-17 |
| `index-notation-year7` | idx7-g-fib-07, idx7-g-fib-01, idx7-e-fib-11, idx7-e-newton-07 |
| `linear-equations-year7` | eqn7-g-fib-11, eqn7-g-fib-18, eqn7-e-fib-18, eqn7-e-fib-05 |
| `mean-median-mode-range-year7` | mmm7-g-fib-03, mmm7-g-newton-15, mmm7-e-fib-12, mmm7-e-gauss-06 |
| `multiplying-dividing-fractions-year7` | mfr7-g-newton-15, mfr7-g-fib-12, mfr7-e-fib-09, mfr7-e-fib-13 |
| `order-of-operations-year7` | ord7-g-newton-07, ord7-g-fib-18, ord7-e-fib-15, ord7-e-fib-07 |
| `perimeter-area-year7` | per7-g-fib-11, per7-g-fib-05, per7-e-fib-15, per7-e-fib-02 |
| `prime-factorisation-year7` | pfa7-g-fib-03, pfa7-g-fib-02, pfa7-e-newton-12, pfa7-e-fib-09 |
| `ratios-year7` | rat7-g-newton-07, rat7-g-newton-01, rat7-e-fib-14, rat7-e-fib-08 |
| `relative-frequency-year7` | rfq7-g-newton-02, rfq7-g-gauss-14, rfq7-e-fib-02, rfq7-e-fib-08 |
| `single-stage-probability-year7` | prb7-g-fib-18, prb7-g-gauss-08, prb7-e-fib-05, prb7-e-newton-11 |
| `squares-cubes-roots-year7` | sqr7-g-fib-16, sqr7-g-fib-09, sqr7-e-fib-06, sqr7-e-fib-12 |
| `time-zones-year7` | tmz7-g-fib-06, tmz7-g-fib-12, tmz7-e-fib-01, tmz7-e-fib-11 |
| `transaction-statements-year7` | txn7-g-fib-18, txn7-g-gauss-12, txn7-e-fib-18, txn7-e-fib-04 |
| `transformations-year7` | trf7-g-fib-11, trf7-g-fib-02, trf7-e-newton-08, trf7-e-fib-08 |
| `triangles-year7` | tri7-g-fib-13, tri7-g-fib-17, tri7-e-fib-15, tri7-e-newton-12 |
| `views-of-prisms-year7` | vws7-g-fib-08, vws7-g-fib-01, vws7-e-fib-12, vws7-e-newton-12 |
| `volume-prisms-year7` | vol7-g-newton-17, vol7-g-fib-17, vol7-e-newton-02, vol7-e-fib-17 |

## Already known (don't re-report)

- At 700px the speech bubble covers the boss, and the "About the game" button is cut off.
- One Relative Frequency table question shows a scrollbar a few pixels wide at 700px.

## How to report

In `algebrawl-quadratics/testing/Y7-CLIPPING-RESULTS.md`, one line per problem:

`topic slug | question id (or the first words of the question) | width | what is wrong`

Then a count per topic, and a line saying which of the 5 scan questions you checked and whether they matched. If a topic has no problems, write "none" for it.
