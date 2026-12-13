# Topic status tracker

Owner: **Claude, the overseer.** Builders (Muse, Sonnet, others) update their own rows when they finish a stage, in the same push as the work. Claude checks the rows at each audit and corrects them if needed.

- Full topic list and topic IDs: `TOPIC-PLAN-Y7-Y8.md`
- One row per **topic + game**. Add a row when a build starts. Never delete a row; mark it `dropped` with a note.
- Dates are AWST (Perth), `YYYY-MM-DD`.

## Stages

| Stage | Meaning |
| --- | --- |
| `placeholder` | Old sample set from before the SCSA plan. Not checked against the curriculum. To be rebuilt or replaced. |
| `planned` | Handover written, builder not started. |
| `building` | Builder is writing questions or code. |
| `in-beta` | Pushed to `beta-tests/`, waiting for Claude's test. |
| `fixes-needed` | Claude tested it; fixes listed in Notes. |
| `tested` | Claude's checks passed; waiting for Calvin. |
| `approved` | Calvin approved; ready to move live. |
| `live` | Moved out of `beta-tests/` to the live game; teacher page updated. |
| `dropped` | Not going ahead (reason in Notes). |

## Status

| Topic ID | Topic | Year | Game | General | Extension | Stage | Location | Builder | Claude score | Updated | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Y7-10 | Algebraic expressions and substitution | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` | Muse | 9/10 | 2026-12-11 | Re-test passed on laptop: both levels, own boss sets, answers checked, Preview OK. Phone (390 px): 5 long questions scroll sideways (g-fib-06, e-newton-11, e-fib-05, e-fib-14, e-fib-18); Calvin: students use laptops, so the phone issue is skipped. Waiting for Calvin to review the beta and approve. |
| Y7-02 | Percentages | 7 | Algebrawl | 12 | 6 | placeholder | live: `algebrawl-quadratics/prototype/topics/percentages.json` | – | – | 2026-12-11 | Old format (no bosses). Rebuild to the 18-per-boss format. |
| Y8-08 | Linear equations | 8 | Algebrawl | 12 | 6 | placeholder | live: `algebrawl-quadratics/prototype/topics/linear-equations.json` | – | – | 2026-12-11 | Old format. Rebuild to the 18-per-boss format. |
| – | Quadratics (Year 9) | 9 | Algebrawl | 12 | 6 | placeholder | live: `algebrawl-quadratics/prototype/topics/quadratics.json` | – | – | 2026-12-11 | Outside the Year 7–8 plan. Leave as is unless Calvin asks. |
| Y8-07 | Expanding brackets | 8 | LLL Algebra | 12 | 6 | placeholder | live: `lll-algebra/prototype/topics/expanding-brackets.json` | – | – | 2026-12-11 | |
| Y8-08 | Linear equations | 8 | LLL Algebra | 12 | 6 | placeholder | live: `lll-algebra/prototype/topics/linear-equations.json` | – | – | 2026-12-11 | |
| Y7-02 | Percentages | 7 | Math Rush | 14 | 7 | placeholder | live: `math-rush/prototype/real/topics/percentages-year7.json` | – | – | 2026-12-11 | |
| Y7-03 | Fractions | 7 | Math Rush | 8 | 4 | placeholder | live: `math-rush/prototype/real/topics/fractions-year7.json` | – | – | 2026-12-11 | May map to Y7-01 or Y7-03; decide when rebuilt. |
| Y8-04 / Y8-05 | Percentages and indices | 8 | Broken Calculators | 12 | 6 | placeholder | live: `broken-calculators/prototype/topics/percentages-indices.json` | – | – | 2026-12-11 | Mixes two plan topics. |
| Y7-03 | Fractions | 7 | Broken Calculators | 12 | 6 | placeholder | live: `broken-calculators/prototype/topics/fractions.json` | – | – | 2026-12-11 | |
| Y7-02 | Percentages | 7 | Playgrounds | 12 | 6 | placeholder | live: `playgrounds/prototype/topics/percentages.json` | – | – | 2026-12-11 | |
| Y7-03 | Fractions | 7 | Playgrounds | 12 | 6 | placeholder | live: `playgrounds/prototype/topics/fractions.json` | – | – | 2026-12-11 | |
| Y7-11 | Solving simple linear equations | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`linear-equations-year7`) | Claude | 8/10 | 2026-12-12 | Per-boss format (3 bosses × 18 per level), checked against the 2027 Year 7 course outline and SCSA. SCSA code not found. Cloud browser test 12 Dec: all steps pass; fixes for minus spacing, option fraction size and long questions re-checked. Awaiting Calvin's approval. |
| Y7-05 | Adding and subtracting integers | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`adding-subtracting-integers-year7`) | Claude | 8/10 | 2026-12-12 | Per-boss format (3 bosses × 18 per level), checked against the 2027 Year 7 course outline and SCSA. SCSA code not found. Cloud browser test 12 Dec: all steps pass; fixes for minus spacing, option fraction size and long questions re-checked. Awaiting Calvin's approval. |
| Y7-02 | Fractions, decimals and percentages | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`fractions-decimals-percentages-year7`) | Claude | 8/10 | 2026-12-12 | Per-boss format (3 bosses × 18 per level), checked against the 2027 Year 7 course outline and SCSA. SCSA code not found. Cloud browser test 12 Dec: all steps pass; fixes for minus spacing, option fraction size and long questions re-checked. Awaiting Calvin's approval. |
| Y7-01 | Comparing and ordering numbers | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`comparing-ordering-numbers-year7`) | Claude | 8.5/10 | 2026-12-12 | Per-boss format (3 bosses × 18 per level), checked against the 2027 Year 7 course outline and SCSA. SCSA code not found. Cloud browser test 12 Dec: all steps pass; long answer options shortened after the test. Awaiting Calvin's approval. |
| Y7-27 | Adding and subtracting fractions | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`adding-subtracting-fractions-year7`) | Claude | 8.5/10 | 2026-12-12 | Per-boss format (3 bosses × 18 per level), checked against the 2027 Year 7 course outline and SCSA. SCSA code not found. Cloud browser test 12 Dec: all steps pass; long answer options shortened after the test. Awaiting Calvin's approval. |
| Y7-03 | Multiplying and dividing fractions | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`multiplying-dividing-fractions-year7`) | Claude | 8/10 | 2026-12-12 | Per-boss format (3 bosses × 18 per level), checked against the 2027 Year 7 course outline and SCSA. SCSA code not found. Cloud browser test 12 Dec: all steps pass; long answer options shortened after the test. Awaiting Calvin's approval. |
| Y7-04 | Decimals, rounding and estimation | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`decimals-rounding-estimation-year7`) | Claude | 9/10 | 2026-12-12 | Per-boss format (3 bosses × 18 per level), checked against the 2027 Year 7 course outline and SCSA. SCSA code not found. Cloud browser test 12 Dec: all steps pass. Awaiting Calvin's approval. |
| Y7-28 | Order of operations and mental strategies | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`order-of-operations-year7`) | Claude | 9/10 | 2026-12-12 | Per-boss format (3 bosses × 18 per level), checked against the 2027 Year 7 course outline and SCSA. SCSA code not found. Cloud browser test 12 Dec: all steps pass. Awaiting Calvin's approval. |
| Y7-06 | Ratios | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`ratios-year7`) | Claude | 8/10 | 2026-12-12 | Per-boss format (3 bosses × 18 per level), checked against the 2027 Year 7 course outline and SCSA. SCSA code not found. Cloud browser test 12 Dec: all steps pass. Awaiting Calvin's approval.; 4-line questions now shrink slightly on small screens. |
| Y7-07 | Index notation and powers of 10 | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`index-notation-year7`) | Claude | 9/10 | 2026-12-12 | Per-boss format (3 bosses × 18 per level), checked against the 2027 Year 7 course outline and SCSA. SCSA code not found. Cloud browser test 12 Dec: all steps pass. Awaiting Calvin's approval. |
| Y7-08 | Prime factorisation | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`prime-factorisation-year7`) | Claude | 9/10 | 2026-12-12 | Per-boss format (3 bosses × 18 per level), checked against the 2027 Year 7 course outline and SCSA. SCSA code not found. Cloud browser test 12 Dec: all steps pass. Awaiting Calvin's approval. |
| Y7-09 | Squares, cubes and roots | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`squares-cubes-roots-year7`) | Claude | 9/10 | 2026-12-12 | Per-boss format (3 bosses × 18 per level), checked against the 2027 Year 7 course outline and SCSA. SCSA code not found. Cloud browser test 12 Dec: all steps pass. Awaiting Calvin's approval. |
| Y7-12 | Growing patterns and tables of values | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`growing-patterns-year7`) | Claude | 8/10 | 2026-12-12 | Per-boss format, checked against the 2027 Year 7 course outline and SCSA. Cloud browser test 12 Dec 8/10 (table sizing); loader now fits tables; re-check 13 Dec: tables match question size. Awaiting Calvin's approval. |
| Y7-13 | Transaction statements | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`transaction-statements-year7`) | Claude | 8/10 | 2026-12-12 | Per-boss format, checked against the 2027 Year 7 course outline and SCSA. Cloud test 12 Dec 7/10 (wide tables); fixed (no .00, loader fits tables, phantom scrollbar hidden); re-check 13 Dec PASS. Awaiting Calvin's approval. |
| Y7-14 | Perimeter and area | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`perimeter-area-year7`) | Claude | 9/10 | 2026-12-12 | Per-boss format, checked against the 2027 Year 7 course outline and SCSA. Cloud browser test 12 Dec: all steps pass. Awaiting Calvin's approval. |
| Y7-20 | Volume of rectangular prisms | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`volume-prisms-year7`) | Claude | 9/10 | 2026-12-12 | Batch 6. Layers, V = l × w × h, decimals, missing dimension, composite prisms. No capacity or unit conversion (Y8). Cloud browser test 13 Dec: all steps pass. Awaiting Calvin's approval. |
| Y7-19 | Views of prisms | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`views-of-prisms-year7`) | Claude | 8/10 | 2026-12-12 | Batch 6. Stack maps, front/side views, fewest/most cubes. Cloud test 13 Dec 8/10; tall grid questions shortened and loader shrinks them; re-check 13 Dec: one question with grid answers still tight at 700px, loader v=15 now counts grid answers. Awaiting Calvin's approval. |
| Y7-15 | Geometry language and notation | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`geometry-language-year7`) | Claude | 9/10 | 2026-12-12 | Batch 6. Points, lines, rays, angle naming and types, ∥ and ⊥, polygon names and vertex order. Cloud browser test 13 Dec: all steps pass. Awaiting Calvin's approval. |
| Y7-17 | Triangles | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`triangles-year7`) | Claude | 9/10 | 2026-12-12 | Batch 7. Angle sum 180°, classify by sides and angles. Extension: isosceles base angles, exterior angle, multi-step. Cloud browser test 13 Dec: all steps pass. Awaiting Calvin's approval. |
| Y7-16 | Angles and parallel lines | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`angles-parallel-lines-year7`) | Claude | 9/10 | 2026-12-12 | Batch 7. Corresponding, alternate, co-interior with reasons; chains; are the lines parallel? (Extension). Cloud browser test 13 Dec: all steps pass. Awaiting Calvin's approval. |
| Y7-18 | Transformations on the Cartesian plane | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`transformations-year7`) | Claude | 8.5/10 | 2026-12-12 | Batch 7. Translations, reflections in the axes; Extension rotations about the origin, combined, reverse. Cloud browser test 13 Dec: all steps pass. Awaiting Calvin's approval. |
| Y7-22 | Single-stage probability | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`single-stage-probability-year7`) | Claude | 9/10 | 2026-12-12 | Batch 8. Chance words, sample spaces, P(event), complements, expected frequency. Single-stage only. Cloud browser test 13 Dec: all steps pass. Awaiting Calvin's approval. |
| Y7-23 | Chance experiments and relative frequency | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`relative-frequency-year7`) | Claude | 8/10 | 2026-12-12 | Batch 8. Relative frequency from tables, experimental vs theoretical. Cloud test 13 Dec 7/10; loader v=16 re-fits; re-check: one table question still shows a few-pixel scrollbar at 700px, Lives/Submit visible. Awaiting Calvin's approval. |
| Y7-24 | Mean, median, mode and range | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`mean-median-mode-range-year7`) | Claude | 9/10 | 2026-12-12 | Batch 8. Missing value from mean, effect of a change, best measure. Extension has 4 mean-from-frequency-table questions (Y8-23 lists this, check). Cloud browser test 13 Dec: all steps pass. Awaiting Calvin's approval. |
| Y7-25 | Data displays and Venn diagrams | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`data-displays-venn-year7`) | Claude | 9/10 | 2026-12-12 | Batch 9. Stem-and-leaf (with key), dot plots and column graphs as small tables, shape and outliers, Venn diagrams with relative frequency. Mean from stem-and-leaf left out (Y8-23). Cloud browser test 13 Dec: all steps pass. Awaiting Calvin's approval. |
| Y7-26 | Averages in the media | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`averages-in-media-year7`) | Claude | 9/10 | 2026-12-12 | Batch 9. Claims with small datasets: which average, fair or misleading, outliers, small samples. Cloud browser test 13 Dec: all steps pass. Awaiting Calvin's approval. |
| Y7-21 | Time zones in Australia | 7 | Algebrawl | 54 / 54 | 54 / 54 | tested | `beta-tests/algebrawl-quadratics/` (`time-zones-year7`) | Claude | 9/10 | 2026-12-12 | Batch 9. 12/24-hour time, AWST/ACST/AEST, daylight saving stated, flights within Australia, call windows. Cloud browser test 13 Dec: all steps pass. Awaiting Calvin's approval. |

## Coverage summary

Update this section whenever a row reaches `live`.

- Year 7: 0 of 28 topics live in the SCSA format.
- Year 8: 0 of 26 topics live in the SCSA format.

## Audit log

Newest first. One line per Claude audit: date, topic and game, score, result.

- 2026-12-11: Y7-10 Algebrawl (beta) re-test, 9/10. Muse fixed all items in FIXES-Y7-10.md; play-through passes at both levels; 5 long questions overflow on a phone.
- 2026-12-11: Y7-10 Algebrawl (beta), 7/10. Game and teacher page pass in play-through (both levels, 3 bosses, own sets, shuffled, no 404s). Question wording and 4 Year 8 questions need fixing.
- 2026-12-11: Tracker created. No SCSA-format topics built yet.
