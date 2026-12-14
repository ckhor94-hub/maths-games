# Year 7 Algebrawl clipping and line-break check — results

Muse, 15 Dec 2026. Handover: `HANDOVER-Y7-CLIPPING-CHECK.md`. Test only; no topic files, game code, teacher pages or `TOPIC-STATUS.md` were changed by this check.

## Headline

**No clipping found.** In 2,074 question renders, nothing was cut off or hidden: no horizontal scrolling in any question or option, no vertical scrolling needed to see the question and options, no option button overflow, no page-level horizontal overflow, and Lives and Submit Answer were inside the viewport every time.

The only problems are line-break ones: 18 questions leave a lone word on the last line, 2 split a number or expression from its noun, and 2 break the line-break rule in a way that is not in Claude's scan list. All 22 are listed below. Each one showed the same way at both widths.

## How it was checked

- Automated headless Chromium at 1280 x 800 and 700 x 800, playing the Leonardo Fibonacci boss in all 28 Year 7 topics, General and Extension, reading every one of the 18 questions per boss per level at both widths (28 x 2 x 2 x 18 = 2,016 renders). That covers every Fibonacci question in the handover's longest-questions table.
- The 29 longest questions that belong to Gauss or Newton were then loaded and checked the same way at both widths (58 renders), so all 112 longest questions in the handover table were checked in the game.
- For each question the check measured the rendered panel: question and option scroll size against visible size, option button overflow, page horizontal overflow, and the positions of Lives and Submit Answer. It also recorded the rendered line breaks, which is how the lone-word and split cases below were found.
- The game was served from a local copy of the exact live commit (`60df117`, Algebrawl v24, shuffled answer options), because the test browser could not reach GitHub Pages through the proxy. A separate live spot-check on the real site (Adding and Subtracting Fractions, General, Fibonacci) showed the same layout with no clipping and shuffled options. In the test browser only, attack and lives were patched in flight so all 18 questions could be answered in one fight, and the longest Gauss/Newton questions were loaded from a filtered topic file so they definitely appeared. Nothing live was changed by the test.
- Answer options were shuffled in every render (v24). Across the 1,344 multiple-choice Fibonacci renders the correct answer landed in positions 1-4 about evenly (313 / 343 / 328 / 360), and every question was answered correctly by choosing the known correct option, so the shuffle remapping is working.
- Already-known items from the handover were not re-reported: at 700px the speech bubble covers the boss and the About the game button is cut off, and one Relative Frequency table question shows a narrow scrollbar at 700px. The table question did not need scrolling in this check's measurements.

## Problems

One line per problem question. Every problem below appeared at both 1280px and 700px.

adding-subtracting-integers-year7 | int7-e-fib-02 | 1280 and 700 | lone word on last line: 'negative?'
algebraic-expressions-year7 | alg7-e-newton-11 | 1280 and 700 | lone word on last line: 'minutes?' (longest-question check)
averages-in-media-year7 | avm7-e-fib-12 | 1280 and 700 | number split from its noun: 'mean height of 3' / 'students each day'
averages-in-media-year7 | avm7-g-fib-04 | 1280 and 700 | line-break rule, not in scan: 'time 6 h. Survey B asked 100 people:' then wraps to 'mean 4 h. Which is more reliable?'
data-displays-venn-year7 | dsp7-g-fib-02 | 1280 and 700 | lone word on last line: 'only.'
data-displays-venn-year7 | dsp7-g-fib-16 | 1280 and 700 | lone word on last line: 'maths?'
fractions-decimals-percentages-year7 | fdp7-e-fib-17 | 1280 and 700 | lone word on last line: 'decimal.'
geometry-language-year7 | geo7-e-fib-18 | 1280 and 700 | lone word on last line: 'supplementary?'
growing-patterns-year7 | pat7-e-fib-02 | 1280 and 700 | expression split from its noun: 'seats 4n + 2' / 'people. How many tables are needed'
prime-factorisation-year7 | pfa7-e-fib-02 | 1280 and 700 | lone word on last line: 'square?'
relative-frequency-year7 | rfq7-g-fib-08 | 1280 and 700 | lone word on last line: 'only.'
relative-frequency-year7 | rfq7-g-fib-14 | 1280 and 700 | lone word on last line: 'only.'
relative-frequency-year7 | rfq7-g-fib-17 | 1280 and 700 | lone word on last line: 'only.'
single-stage-probability-year7 | prb7-e-fib-11 | 1280 and 700 | lone word on last line: 'number.'
single-stage-probability-year7 | prb7-g-fib-14 | 1280 and 700 | lone word on last line: 'only.'
time-zones-year7 | tmz7-e-fib-17 | 1280 and 700 | lone word on last line: 'July?'
transaction-statements-year7 | txn7-g-fib-14 | 1280 and 700 | line-break rule, not in scan: 'Opening balance: $60. Closing balance:' then wraps to '$60. Which must be true?'
transformations-year7 | trf7-e-fib-03 | 1280 and 700 | lone word on last line: 'origin.'
transformations-year7 | trf7-e-fib-12 | 1280 and 700 | lone word on last line: 'origin.'
transformations-year7 | trf7-g-fib-07 | 1280 and 700 | lone word on last line: 'vertices.'
transformations-year7 | trf7-g-fib-10 | 1280 and 700 | lone word on last line: 'coordinates?'
triangles-year7 | tri7-g-fib-15 | 1280 and 700 | lone word on last line: 'triangle?'

## Count per topic

- `adding-subtracting-fractions-year7`: none
- `adding-subtracting-integers-year7`: 1
- `algebraic-expressions-year7`: 1
- `angles-parallel-lines-year7`: none
- `averages-in-media-year7`: 2
- `comparing-ordering-numbers-year7`: none
- `data-displays-venn-year7`: 2
- `decimals-rounding-estimation-year7`: none
- `fractions-decimals-percentages-year7`: 1
- `geometry-language-year7`: 1
- `growing-patterns-year7`: 1
- `index-notation-year7`: none
- `linear-equations-year7`: none
- `mean-median-mode-range-year7`: none
- `multiplying-dividing-fractions-year7`: none
- `order-of-operations-year7`: none
- `perimeter-area-year7`: none
- `prime-factorisation-year7`: 1
- `ratios-year7`: none
- `relative-frequency-year7`: 3
- `single-stage-probability-year7`: 2
- `squares-cubes-roots-year7`: none
- `time-zones-year7`: 1
- `transaction-statements-year7`: 1
- `transformations-year7`: 4
- `triangles-year7`: 1
- `views-of-prisms-year7`: none
- `volume-prisms-year7`: none

Total: 22 problem questions across 14 topics; 14 topics clean.

## Line-break scan spot-check

Five questions from `Y7-LINE-BREAK-SCAN.md` were opened in the game and screenshot-checked at both widths: `afr7-g-fib-04`, `int7-g-fib-17`, `alg7-g-fib-18`, `apl7-g-fib-07` and `avm7-g-fib-02`. All five render the way the scan says: a sentence starts partway along a line and wraps (for example `afr7-g-fib-04`: 'by noon. What fraction sold between' / '10 am and noon? Give the simplest form.'). None of the five clipped at either width.

Two further line-break cases were seen that are not in the scan list; they are in the problems list above (`avm7-g-fib-04`, `txn7-g-fib-14`).
