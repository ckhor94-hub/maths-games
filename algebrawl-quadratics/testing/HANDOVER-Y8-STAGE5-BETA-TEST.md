# Handover: Year 8 stage 5 Algebrawl beta test (statistics)

From: Claude, 15 Dec 2026. For: Muse (or any browser tester).
Owner: Calvin Khor, Year 7 and 8 maths teacher. Use Australian spelling.

**Purpose: clipping and line breaks only.** Calvin: "A beta test is only to
test for clipping." The answer keys and wording are already checked.

**Test only. Change nothing.** Don't edit topic files, game code, teacher
pages, manifests or `TOPIC-STATUS.md`, and don't promote anything live.
Write your results in one new file:
`algebrawl-quadratics/testing/BETA-TEST-RESULTS-Y8-STAGE5.md`. Claude fixes
what you flag, in beta, and Calvin approves before anything goes live.

## The four topics

All four are 108 questions: 54 General and 54 Extension, 18 per boss
(Gauss, Newton, Fibonacci), each boss 12 multiple choice and 6 typed.

| Plan ID | Topic | Slug | File |
|---|---|---|---|
| Y8-20 | Two-Event Probability | `two-event-probability-year8` | `beta-tests/algebrawl-quadratics/prototype/topics/two-event-probability-year8.json` |
| Y8-21 | Complementary Events | `complementary-events-year8` | `beta-tests/algebrawl-quadratics/prototype/topics/complementary-events-year8.json` |
| Y8-23 | Statistics from Displays | `statistics-displays-year8` | `beta-tests/algebrawl-quadratics/prototype/topics/statistics-displays-year8.json` |
| Y8-24 | Two-Way Tables and Venn Diagrams | `two-way-tables-venn-year8` | `beta-tests/algebrawl-quadratics/prototype/topics/two-way-tables-venn-year8.json` |

Links:

- Beta teacher page: https://ckhor94-hub.github.io/maths-games/beta-tests/teacher/
  (the four topics sit under **Statistics and Probability**; Preview shows
  every question with its real line breaks and its answer).
- Student game: `https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=<slug>&difficulty=general`
  (or `difficulty=extension`).
- Hard reload (Ctrl+Shift+R) if a page looks old. The beta game should load
  `index-ByfJ-02P-teachers25.js?v=34`.

## Already done (don't redo)

- **Answer keys:** blind-solved by Claude on 15 Dec; all fixed and correct.
- **Wording:** checked from the files on 15 Dec; flags fixed in beta.
- **Rendering:** every question and option renders in KaTeX with no errors.
- **Line breaks:** set with `algebrawl-quadratics/testing/rewrap-questions.py`,
  which now keeps a sentence of 50 characters or less on one line.

## What is new in this stage

- **Tables in the question:** two-way tables, frequency tables and
  stem-and-leaf plots are drawn as KaTeX arrays, so these questions are
  taller than earlier topics (up to 11 lines). Stem-and-leaf plots show empty
  stems (for example `3 |` with no leaves) and end with a "Key:" line.
- **Venn diagrams** are described in words, as in Year 7.

## Calvin's rules to check

1. **Division:** shown as a fraction, never with a ÷ sign.
2. **Line breaks:** if a second sentence or instruction would start partway
   along a line and wrap, it starts on a new line instead. Calvin's example:

   ```
   I square a number and subtract 10.
   The answer is 39. Type the
   positive number.
   ```

   should show as:

   ```
   I square a number and subtract 10.
   The answer is 39.
   Type the positive number.
   ```

   Each sentence should sit on one full line where it fits.
   One pattern Claude left in on purpose: after a long first sentence that
   wraps, a short instruction such as "Type a fraction in simplest form." may
   start on its own line. Report it only if a sentence starts partway along a
   line and wraps.
3. **Clipping:** no text cut off or hidden. Look for words, maths or table
   rows cut at the edge or bottom of the question panel, speech bubble or an
   option button; a table whose columns don't line up or run off the side; a
   number split from its unit or % sign; option buttons with a scrollbar or
   text running outside them; a word or a "?" alone on a line; Submit or
   Lives pushed off screen.

## What to test

For each of the four topics, at **1280px** and at **700px** wide:

1. **Teacher page:** the topic shows under Statistics and Probability with
   General and Extension; Preview opens and lists 54 + 54 questions.
2. **Play:** play all three bosses, General at one width and Extension at the
   other. Read every question and all four options against rules 1 to 3.
   Answer as needed to move on; marking was checked from the files.
3. **Tallest and longest questions:** in Preview, find these and check them
   in the game if they come up. They are the most likely to clip.

| Topic | Questions to check |
|---|---|
| `two-event-probability-year8` | tep8-g-newton-13, tep8-g-newton-15, tep8-g-newton-18, tep8-e-fib-18, tep8-e-newton-02, tep8-e-newton-14 |
| `complementary-events-year8` | comp8-g-newton-01, comp8-g-newton-05, comp8-g-newton-15, comp8-e-fib-05, comp8-e-newton-02, comp8-e-fib-03 |
| `statistics-displays-year8` | sdis8-g-gauss-07, sdis8-g-newton-18, sdis8-g-fib-03, sdis8-e-fib-03, sdis8-e-newton-04, sdis8-e-fib-04, sdis8-e-fib-13 |
| `two-way-tables-venn-year8` | twv8-g-newton-10, twv8-g-newton-02, twv8-g-fib-16, twv8-e-newton-16, twv8-e-gauss-04, twv8-e-gauss-08 |

4. **Three stage 4 questions reworded after your last test:** check each in
   Preview and against rule 2:
   - `aq8-e-fib-17` (Area of Quadrilaterals) logo with two trapeziums and two triangles
   - `cir8-g-newton-09` (Circles) "How many metres does it travel in 10 full turns?"
   - `vol8-e-fib-15` (Volume and Capacity of Prisms) Prism A and Prism B, "so compare their volumes"

## Already known (don't re-report)

- At 700px the speech bubble covers the boss, and the "About the game" button
  is cut off.

## How to report

In `algebrawl-quadratics/testing/BETA-TEST-RESULTS-Y8-STAGE5.md`:

1. One line per problem:
   `topic slug | question id (or first words) | width | what is wrong`
2. Per topic: a score out of 10, and pass or fail for teacher page, play and
   tallest/longest questions. Write "none" where a topic has no problems.
3. One line for the three stage 4 questions: pass or the problem.
4. One line saying which widths and levels you played for each topic.

Commit only that results file (and a one-line `CHANGELOG.md` entry, signed
Muse). Don't change `TOPIC-STATUS.md`; Claude updates it from your results.
