# Handover: Year 8 stage 4 Algebrawl beta test (measurement)

From: Claude, 15 Dec 2026. For: Muse (or any browser tester).
Owner: Calvin Khor, Year 7 and 8 maths teacher. Use Australian spelling.

**Test only. Change nothing.** Don't edit topic files, game code, teacher
pages, manifests or `TOPIC-STATUS.md`, and don't promote anything live.
Write your results in one new file:
`algebrawl-quadratics/testing/BETA-TEST-RESULTS-Y8-STAGE4.md`. Claude fixes
what you flag, in beta, and Calvin approves before anything goes live.

## The four topics

All four are 108 questions: 54 General and 54 Extension, 18 per boss
(Gauss, Newton, Fibonacci), each boss 12 multiple choice and 6 typed.

| Plan ID | Topic | Slug | File |
|---|---|---|---|
| Y8-12 | Area of Quadrilaterals | `area-quadrilaterals-year8` | `beta-tests/algebrawl-quadratics/prototype/topics/area-quadrilaterals-year8.json` |
| Y8-13 | Circles | `circles-year8` | `beta-tests/algebrawl-quadratics/prototype/topics/circles-year8.json` |
| Y8-14 | Pythagoras' Theorem | `pythagoras-year8` | `beta-tests/algebrawl-quadratics/prototype/topics/pythagoras-year8.json` |
| Y8-18 | Volume and Capacity of Prisms | `volume-capacity-prisms-year8` | `beta-tests/algebrawl-quadratics/prototype/topics/volume-capacity-prisms-year8.json` |

Links:

- Beta teacher page: https://ckhor94-hub.github.io/maths-games/beta-tests/teacher/
  (the four topics sit under **Measurement and Geometry**; Preview shows every
  question with its real line breaks and its answer).
- Student game: `https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=<slug>&difficulty=general`
  (or `difficulty=extension`).
- Hard reload (Ctrl+Shift+R) if a page looks old. The beta game should load
  `index-ByfJ-02P-teachers25.js?v=34`.

## Already done (don't redo)

- **Answer keys:** Claude blind-solved all 432 questions on 15 Dec. Every key
  is correct. You don't need to blind-solve again.
- **Rendering:** every question and option renders in KaTeX with no errors.
- **Line breaks:** set with `algebrawl-quadratics/testing/rewrap-questions.py`.
- **Six reworded questions** (Calvin asked for these fixes on 15 Dec, after the
  blind solve). Please check each one in Preview and in the game if it comes
  up, against the rules below, and report any problem:
  - `aq8-g-newton-11` deck: now "its parallel sides are 6 m and 4 m, and they are 3 m apart"
  - `aq8-e-fib-17` now a logo made of two trapeziums and two triangles, in cm (answer 130)
  - `cir8-g-newton-09` bike wheel: now asks for the distance "in metres"
  - `pyt8-e-fib-06` now gives the second rectangle as 6 cm by 8 cm (answer 10 cm)
  - `pyt8-e-fib-10` kite perimeter: now ends "Round to 1 decimal place." (answer 67.2 cm)
  - `pyt8-e-fib-15` now says "Test each option. Which is the shorter side?" (answer 9 cm)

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

   Each sentence should sit on one full line where it fits; it should not
   wrap early over short lines.
3. **Clipping:** no text cut off or hidden. Look for words or maths cut at the
   edge of the question panel, speech bubble or an option button; a number
   split from its unit (for example "60" on one line and "cm³" on the next);
   option buttons with a scrollbar or text running outside them; a word or a
   "?" alone on a line; Submit or Lives pushed off screen.
4. **Option order:** the four options appear in a different order each time a
   topic is loaded (v24 shuffles them), and the right one is still marked
   correct.

## What to test

For each of the four topics, at **1280px** and at **700px** wide:

1. **Teacher page:** the topic shows under Measurement and Geometry with
   General and Extension; Preview opens and lists 54 + 54 questions.
2. **Play:** play all three bosses, General at one width and Extension at the
   other (Fibonacci has the longest word problems). Read every question and
   all four options against rules 1 to 3.
3. **Marking:** answer at least 5 questions right and 2 wrong per boss,
   including at least 2 typed answers. Check right answers are accepted and
   wrong ones rejected. Units are not typed: the answer is the number only.
   For rounded answers, check a whole-number answer like 22.0 is also accepted
   as 22.
4. **Shuffle (rule 4):** reload one topic twice and check the option order
   changes and marking still works.
5. **Longest questions:** in Preview, find these and check them in the game if
   they come up:

| Topic | Longest questions (General, then Extension) |
|---|---|
| `area-quadrilaterals-year8` | aq8-g-fib-04, aq8-g-fib-03, aq8-g-fib-18, aq8-e-fib-12, aq8-e-fib-01, aq8-e-fib-17 |
| `circles-year8` | cir8-g-fib-09, cir8-g-fib-06, cir8-g-newton-18, cir8-e-fib-16, cir8-e-newton-03, cir8-e-fib-06 |
| `pythagoras-year8` | pyt8-g-fib-04, pyt8-g-fib-16, pyt8-g-fib-06, pyt8-e-fib-10, pyt8-e-gauss-10, pyt8-e-gauss-06 |
| `volume-capacity-prisms-year8` | vol8-g-fib-18, vol8-g-fib-04, vol8-g-newton-03, vol8-e-fib-15, vol8-e-newton-03, vol8-e-newton-16 |

6. **Maths content:** note any question that is above Year 8 (SCSA), unclear,
   or where a typed answer could fairly be written another way and is marked
   wrong.

## Already known (don't re-report)

- At 700px the speech bubble covers the boss, and the "About the game" button
  is cut off.

## How to report

In `algebrawl-quadratics/testing/BETA-TEST-RESULTS-Y8-STAGE4.md`:

1. One line per problem:
   `topic slug | question id (or first words) | width | what is wrong`
2. Per topic: a score out of 10, and pass or fail for teacher page, play,
   marking, shuffle and longest questions. Write "none" where a topic has no
   problems.
3. One line saying which widths and levels you played for each topic.

Commit only that results file (and a one-line `CHANGELOG.md` entry, signed
Muse). Don't change `TOPIC-STATUS.md`; Claude updates it from your results.
