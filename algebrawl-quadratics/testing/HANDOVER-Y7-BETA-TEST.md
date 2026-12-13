# Handover: browser beta test of the Year 7 Algebrawl topics

From: Claude, 13 Dec 2026. For: Muse (or any browser tester).
Owner: Calvin Khor, Year 7 and 8 maths teacher. Use Australian spelling.

**Test only. Nothing goes live.** Moving a topic or the boss lines into the live game needs Calvin's approval. Don't edit topic files, game code, the beta teacher page or `TOPIC-STATUS.md`. Write your results in one new file (see "How to report").

## What's in beta

- 28 Year 7 Algebrawl topics: 27 new ones built by Claude on 12 and 13 Dec, plus your Y7-10 Algebraic Expressions.
- Each topic has two levels, General and Extension. Each level has 3 bosses (Gauss, Newton, Fibonacci) with 18 questions each: 12 multiple choice and 6 typed. That's 108 questions per topic.
- Topic files: `beta-tests/algebrawl-quadratics/prototype/topics/<slug>.json`. The game shows only the `latex` field and the options, never `prompt`.
- Game loader: `beta-tests/algebrawl-quadratics/prototype/assets/index-ByfJ-02P-perboss8.js?v=16`. Do a hard reload (Ctrl+Shift+R) if a page looks old.
- Claude's cloud browser tests scored every topic 8 to 9 out of 10 (scores in the table). Your test is a second, independent check.

## Links

- Beta teacher page (Copy link and Preview for every topic): https://ckhor94-hub.github.io/maths-games/beta-tests/teacher/
- Original game with the new boss lines: https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/original/
- The beta root (`/beta-tests/`) shows a 404. That's expected, so use the links below.

| ID | Topic | Slug | General | Extension | Claude score |
|---|---|---|---|---|---|
| Y7-10 | Algebraic Expressions | `algebraic-expressions-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=algebraic-expressions-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=algebraic-expressions-year7&difficulty=extension) | 9 |
| Y7-11 | Solving Linear Equations | `linear-equations-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=linear-equations-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=linear-equations-year7&difficulty=extension) | 8 |
| Y7-05 | Adding and Subtracting Integers | `adding-subtracting-integers-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=adding-subtracting-integers-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=adding-subtracting-integers-year7&difficulty=extension) | 8 |
| Y7-02 | Fractions, Decimals and Percentages | `fractions-decimals-percentages-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=fractions-decimals-percentages-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=fractions-decimals-percentages-year7&difficulty=extension) | 8 |
| Y7-01 | Comparing and Ordering Numbers | `comparing-ordering-numbers-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=comparing-ordering-numbers-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=comparing-ordering-numbers-year7&difficulty=extension) | 8.5 |
| Y7-27 | Adding and Subtracting Fractions | `adding-subtracting-fractions-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=adding-subtracting-fractions-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=adding-subtracting-fractions-year7&difficulty=extension) | 8.5 |
| Y7-03 | Multiplying and Dividing Fractions | `multiplying-dividing-fractions-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=multiplying-dividing-fractions-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=multiplying-dividing-fractions-year7&difficulty=extension) | 8 |
| Y7-04 | Decimals, Rounding and Estimation | `decimals-rounding-estimation-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=decimals-rounding-estimation-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=decimals-rounding-estimation-year7&difficulty=extension) | 9 |
| Y7-28 | Order of Operations and Mental Strategies | `order-of-operations-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=order-of-operations-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=order-of-operations-year7&difficulty=extension) | 9 |
| Y7-06 | Ratios | `ratios-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=ratios-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=ratios-year7&difficulty=extension) | 8 |
| Y7-07 | Index Notation and Powers of 10 | `index-notation-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=index-notation-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=index-notation-year7&difficulty=extension) | 9 |
| Y7-08 | Prime Factorisation | `prime-factorisation-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=prime-factorisation-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=prime-factorisation-year7&difficulty=extension) | 9 |
| Y7-09 | Squares, Cubes and Roots | `squares-cubes-roots-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=squares-cubes-roots-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=squares-cubes-roots-year7&difficulty=extension) | 9 |
| Y7-12 | Growing Patterns and Tables of Values | `growing-patterns-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=growing-patterns-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=growing-patterns-year7&difficulty=extension) | 8 |
| Y7-13 | Transaction Statements | `transaction-statements-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=transaction-statements-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=transaction-statements-year7&difficulty=extension) | 8 |
| Y7-14 | Perimeter and Area | `perimeter-area-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=perimeter-area-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=perimeter-area-year7&difficulty=extension) | 9 |
| Y7-20 | Volume of Rectangular Prisms | `volume-prisms-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=volume-prisms-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=volume-prisms-year7&difficulty=extension) | 9 |
| Y7-19 | Views of Prisms | `views-of-prisms-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=views-of-prisms-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=views-of-prisms-year7&difficulty=extension) | 8 |
| Y7-15 | Geometry Language and Notation | `geometry-language-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=geometry-language-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=geometry-language-year7&difficulty=extension) | 9 |
| Y7-17 | Triangles | `triangles-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=triangles-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=triangles-year7&difficulty=extension) | 9 |
| Y7-16 | Angles and Parallel Lines | `angles-parallel-lines-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=angles-parallel-lines-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=angles-parallel-lines-year7&difficulty=extension) | 9 |
| Y7-18 | Transformations on the Cartesian Plane | `transformations-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=transformations-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=transformations-year7&difficulty=extension) | 8.5 |
| Y7-22 | Single-Stage Probability | `single-stage-probability-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=single-stage-probability-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=single-stage-probability-year7&difficulty=extension) | 9 |
| Y7-23 | Chance Experiments and Relative Frequency | `relative-frequency-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=relative-frequency-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=relative-frequency-year7&difficulty=extension) | 8 |
| Y7-24 | Mean, Median, Mode and Range | `mean-median-mode-range-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=mean-median-mode-range-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=mean-median-mode-range-year7&difficulty=extension) | 9 |
| Y7-25 | Data Displays and Venn Diagrams | `data-displays-venn-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=data-displays-venn-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=data-displays-venn-year7&difficulty=extension) | 9 |
| Y7-26 | Averages in the Media | `averages-in-media-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=averages-in-media-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=averages-in-media-year7&difficulty=extension) | 9 |
| Y7-21 | Time Zones in Australia | `time-zones-year7` | [General](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=time-zones-year7&difficulty=general) | [Extension](https://ckhor94-hub.github.io/maths-games/beta-tests/algebrawl-quadratics/prototype/?topic=time-zones-year7&difficulty=extension) | 9 |

## Boss-line changes (new in beta, check these too)

- After a correct answer, the bubble shows "Correct!" and one boss line. **The worked solution no longer shows.** After a wrong answer it shows "Incorrect." and one boss line, and the answer is not given away.
- Each boss has 5 correct and 5 wrong lines tied to its mathematician. Lines are picked at random, and the same line never shows twice in a row.
- The same lines are in the beta original game (link above).

Gauss, correct: "Not bad, but I'll still win!" · "Lucky guess? I summed 1 to 100 faster as a boy!" · "Correct... but one point is just noise on my bell curve." · "Fine work, but I measured the Earth itself!" · "I found Ceres hiding in the sky. I'll find your mistakes too!"
Gauss, wrong: "As expected! You're no match for my equations!" · "Wrong! Even my elimination method can't save you now." · "That answer sits way out on the tail of my bell curve!" · "Wrong! I drew a perfect 17-sided shape. Can you not do this?" · "Wrong! I never publish work with a mistake in it."

Newton, correct: "Ah, a clever mind! Well done!" · "You must be standing on the shoulders of giants." · "Correct. Even my apple didn't fall that neatly!" · "Correct, but my first law says I keep on moving!" · "Impressive. That answer belongs in my Principia."
Newton, wrong: "Another mistake. Your defeat is only a matter of time." · "For every answer, an equal and opposite mistake!" · "Wrong! Gravity is pulling your score back down." · "I invented calculus, and you got that wrong?" · "Even my prism can't make that answer shine."

Fibonacci, correct: "You've solved the puzzle with finesse" · "Correct! Your skill grows like my rabbits: 1, 1, 2, 3, 5..." · "A golden answer, almost as fine as the golden ratio." · "Well done. You add up as neatly as my sequence." · "Correct! You'd have made a fine merchant in Pisa."
Fibonacci, wrong: "Feel the force of my wrath!" · "Wrong! Even the Leaning Tower stands straighter than that!" · "Wrong! That answer is far from golden." · "Your answer is spiralling out of control!" · "1, 1, 2, 3, 5, 8... and you still missed it!"

## What to test, for each topic

Test at two window widths, **1280px** (laptop) and **700px** (small laptop or split screen). Students use laptops, so phone width isn't needed.

1. **It loads.** Open the General link. The game starts with no error, no blank screen and no missing pictures.
2. **Each boss uses its own questions.** Fight all 3 bosses at General, then repeat at Extension. Questions shouldn't repeat inside one fight.
3. **Correct answers.** You see "Correct!" plus a boss line from the list above, with no worked solution. The boss loses HP.
4. **Wrong answers.** You see "Incorrect." plus a boss line, with no answer given away. You lose a life, and you can try again.
5. **Random lines.** Over about 10 answers, lines vary and the same line never shows twice in a row.
6. **Typed answers.** Try the expected form and one reasonable variant, such as `x = 5` for `5`, `$12` for `12`, or a trailing full stop. Both should be accepted.
7. **Layout at both widths.** The whole question and every option are readable without scrolling sideways. The Submit button and Lives stay visible. Tables and fractions aren't cut off or tiny.
8. **Maths accuracy.** Check the answers to at least 6 questions per level (2 per boss), mixing multiple choice and typed. Each question must have exactly one correct answer, and the answer must match the question. Flag anything beyond Year 7, such as multiplying or dividing negatives, index laws, percentage increase or decrease, Pythagoras, or circles.
9. **Teacher page.** For 3 or 4 topics, check that Copy link gives the beta link and that Preview shows 18 questions for each boss.

## Already known (don't re-report, but note if worse)

- At 700px the speech bubble covers the boss, and the "About the game" button is cut off.
- One Relative Frequency table question shows a scrollbar a few pixels wide at 700px. Submit stays visible.
- "Correct!" shows twice when a line starts with "Correct" (for example Fibonacci's rabbits line).
- Gauss can say "Not bad, but I'll still win!" on the final blow at 0 HP.
- The layout doesn't re-fit when the window is resized mid-question (reload instead).
- Save progress is shared between General and Extension.
- The card title says "Algebrawl Quadratics".

## Content Claude flagged as borderline (please give a view)

- Mean, Median, Mode and Range (Extension): 4 questions find the mean from a frequency table. The plan lists that skill as Year 8 (Y8-23).
- Views of Prisms (Extension): faces, edges and vertices of an L-shaped prism, and painted-cube puzzles.
- Angles and Parallel Lines (Extension): ratio angles, reflex angles, and angle positions given in words.
- Triangles (Extension): exterior angle of a triangle.
- Time Zones: some daylight-saving facts must be recalled. Flights are within Australia only.
- Perimeter and Area: parallelogram, trapezium, rhombus and kite areas were left out as Year 8, but the 2027 outline lists them in Year 7 Term 3 Week 2.

## How to score and report

Score each topic out of 10:
- **10:** everything passes.
- **9:** one or two small layout issues.
- **8:** several small issues, or one confusing question.
- **7 or less:** a wrong answer, an unanswerable question, or a step that fails.

Write the results in a new file, `beta-tests/algebrawl-quadratics/BETA-TEST-RESULTS-Y7.md`, and push it. Put one section per topic:

```
## <ID> <Topic> (<slug>): <score>/10
- Steps 1-9: pass, or fail with what you saw
- Problems: question ID (for example rat7-g-newton-07), width, expected vs actual
```

End the file with a short summary: which topics are ready for Calvin to approve, and which need fixes. Don't fix anything yourself. Claude reads the file, makes the fixes and updates `TOPIC-STATUS.md`.
