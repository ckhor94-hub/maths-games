# Handover: Year 8 stage 6 Algebrawl beta test

From: Claude, 16 Dec 2026. For: Muse (or any browser tester).
Owner: Calvin Khor, Year 7 and 8 maths teacher. Use Australian spelling.

**Purpose: clipping and line breaks only.** Calvin: "A beta test is only to
test for clipping." The answer keys and wording are already checked.

**Test only. Change nothing.** Don't edit topic files, game code, teacher
pages, manifests or `TOPIC-STATUS.md`, and don't promote anything live.
Write your results in one new file:
`algebrawl-quadratics/testing/BETA-TEST-RESULTS-Y8-STAGE6.md`. Claude fixes
what you flag, in beta, and Calvin approves before anything goes live.

## The five topics

All five are 108 questions: 54 General and 54 Extension, 18 per boss
(Gauss, Newton, Fibonacci), each boss 12 multiple choice and 6 typed.

| Plan ID | Topic | Strand | Slug | File |
|---|---|---|---|---|
| Y8-11 | Payments, Interest and Fees | Number and Algebra | `payments-interest-fees-year8` | `beta-tests/algebrawl-quadratics/prototype/topics/payments-interest-fees-year8.json` |
| Y8-15 | Quadrilaterals and Angle Reasoning | Measurement and Geometry | `quadrilaterals-angles-year8` | `beta-tests/algebrawl-quadratics/prototype/topics/quadrilaterals-angles-year8.json` |
| Y8-16 | Congruence and Transformations | Measurement and Geometry | `congruence-transformations-year8` | `beta-tests/algebrawl-quadratics/prototype/topics/congruence-transformations-year8.json` |
| Y8-19 | International Time Zones | Measurement and Geometry | `international-time-zones-year8` | `beta-tests/algebrawl-quadratics/prototype/topics/international-time-zones-year8.json` |
| Y8-22 | Two-Event Experiments | Statistics and Probability | `two-event-experiments-year8` | `beta-tests/algebrawl-quadratics/prototype/topics/two-event-experiments-year8.json` |

Links:

- Beta teacher page: https://ckhor94-hub.github.io/maths-games/beta-tests/teacher/
  (each topic sits under its strand; Preview shows every question with its
  real line breaks and its answer).
- Student game: `https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=<slug>&difficulty=general`
  (or `difficulty=extension`).
- Hard reload (Ctrl+Shift+R) if a page looks old. The beta game should load
  `index-ByfJ-02P-teachers25.js?v=34`.

## Already done (don't redo)

- **Answer keys:** blind-solved by Claude on 16 Dec; all 540 correct.
- **Wording:** checked from the files on 16 Dec; flags fixed in beta.
- **Rendering:** every question and option renders in KaTeX with no errors.
- **Line breaks:** set with `algebrawl-quadratics/testing/rewrap-questions.py`.
  New this stage: a line that continues a wrapped sentence no longer starts
  a new sentence partway along, so each sentence should start its own line.

## What is new in this stage

- **Money options** show dollar signs (for example $1500) and % signs.
- **Degree options** show a raised degree sign. Answers for "What is x?"
  are plain numbers, with no degree sign.
- **Time zones:** times such as 14:30, "UTC+5:30" and day names (for
  example "04:00 Saturday") appear in options. Check that a time is never
  split from its day or its UTC offset.
- **Coordinates** such as (−3, 2) appear in congruence options.
- **Tables** (KaTeX arrays) appear in some Two-Event Experiments questions,
  as in stage 5.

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
3. **Clipping:** no text cut off or hidden. Look for words, maths or table
   rows cut at the edge or bottom of the question panel, speech bubble or an
   option button; a table whose columns don't line up or run off the side; a
   number split from its unit, % or $ sign; option buttons with a scrollbar
   or text running outside them; a word or a "?" alone on a line; Submit or
   Lives pushed off screen.

## What to test

For each of the five topics, at **1280px** and at **700px** wide:

1. **Teacher page:** the topic shows under its strand with General and
   Extension; Preview opens and lists 54 + 54 questions.
2. **Play:** play all three bosses, General at one width and Extension at the
   other. Read every question and all four options against rules 1 to 3.
   Answer as needed to move on; marking was checked from the files.
3. **Tallest and longest questions:** in Preview, find these and check them
   in the game if they come up. They are the most likely to clip.

| Topic | Questions to check |
|---|---|
| `payments-interest-fees-year8` | pay8-e-fib-17, pay8-g-fib-18, pay8-e-fib-03, pay8-e-newton-06, pay8-g-gauss-10, pay8-e-newton-16 |
| `quadrilaterals-angles-year8` | qa8-g-newton-15, qa8-g-newton-02, qa8-e-fib-08, qa8-e-newton-17, qa8-e-newton-13, qa8-e-newton-16 |
| `congruence-transformations-year8` | con8-e-fib-01, con8-e-fib-06, con8-e-fib-02, con8-e-fib-14, con8-e-newton-03 |
| `international-time-zones-year8` | tz8-e-fib-07, tz8-e-fib-15, tz8-e-fib-02, tz8-e-fib-08, tz8-e-newton-16, tz8-g-newton-12 |
| `two-event-experiments-year8` | tex8-e-newton-15, tex8-e-newton-14, tex8-e-gauss-13, tex8-e-gauss-12, tex8-e-newton-08, tex8-g-fib-14 |

## Already known (don't re-report)

- At 700px the speech bubble covers the boss, and the "About the game" button
  is cut off.

## How to report

In `algebrawl-quadratics/testing/BETA-TEST-RESULTS-Y8-STAGE6.md`:

1. One line per problem:
   `topic slug | question id (or first words) | width | what is wrong`
2. Per topic: a score out of 10, and pass or fail for teacher page, play and
   tallest/longest questions. Write "none" where a topic has no problems.
3. One line saying which widths and levels you played for each topic.

Commit only that results file (and a one-line `CHANGELOG.md` entry, signed
Muse). Don't change `TOPIC-STATUS.md`; Claude updates it from your results.
