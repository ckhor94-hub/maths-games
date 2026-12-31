# Year 7 and Year 8 topic plan (SCSA)

Full list of the Year 7 and Year 8 topics to build for Calvin's maths games, at **General** and **Extension** level.
Progress is tracked in `TOPIC-STATUS.md`. Update that file, not this one, when work is done.

Source: SCSA revised Western Australian Curriculum: Mathematics, Years 7–10 scope and sequence
(https://k10outline.scsa.wa.edu.au/home/teaching/curriculum-browser/mathematics-familiarisation-documents/Scope_and_Sequence_7-10_Mathematics_For-familiarisation-in-2025.PDF).
Topics group one or more content descriptions. **The SCSA code column is left blank on purpose.** The builder fills in each code from the SCSA curriculum browser when it builds the topic, and writes "code not found" rather than guessing.

## Rules for every topic

- **General** = the year-level content description at routine, familiar level.
- **Extension, Year 7** = the **same year's** content, harder: multi-step, unfamiliar contexts, reverse questions, reasoning. **Never** content SCSA places in a later year.
- **Extension, Year 8** = the Year 8 HPL/GATE course, including its Year 9 content marked (9), at HPL difficulty. Gauss is the warm-up; Newton and Fibonacci are at HPL main-practice level (Calvin, 31 Dec 2026; replaces the same-year rule for Year 8). It stays the Extension level of the normal game: no separate HPL game, link or student label.
- **General, Year 8** = the Year 8 General course. No Year 9 content.
- Before writing questions, read the Year 7 and Year 8 columns side by side and exclude anything from a later year (Year 8 Extension: exclude only what the HPL outline teaches after that topic's HPL week).
- Algebrawl: 3 bosses (Gauss → Newton → Fibonacci), difficulty rising across the bosses, **18 questions per boss per level** (108 per topic). Each question carries a `boss` field. Other games keep their own counts (about 12 General + 12 Extension), per `HOW-TO-UPDATE-TEACHER-INDEX.md`.
- New work goes into `beta-tests/` first. Claude (the overseer) tests it there, and Calvin approves before it moves live. Exception: for the Year 8 HPL job of 31 Dec 2026 Calvin chose "Straight to live" for checked sets. The rule still holds for other work.
- Game fit: **High** suits a quick-fire quiz well. **Medium** works with some care (diagrams described in words, or multiple-choice only). **Low** is mainly investigation or discussion, so build it last or skip it.

## Year 7

| ID | Topic | Strand | Content covered | General focus | Extension focus | Fit | SCSA code |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Y7-01 | Comparing and ordering numbers | Number and Algebra | Equivalent fractions; locate, order and compare fractions, decimals, percentages and integers on a number line | Equivalent fractions; order a short list; < > = | Unrelated denominators; mixed forms (fractions, decimals, %, negatives); justify without calculating | High | |
| Y7-02 | Fractions, decimals and percentages | Number and Algebra | Convert between fractions, decimals and percentages | Common conversions (½, ¼, 0.3, 75%) | Less familiar values; percentage of a quantity in context; choose the efficient form | High | |
| Y7-03 | Multiplying and dividing fractions | Number and Algebra | Interpret, then multiply and divide positive fractions | Fraction × whole number; simple fraction × fraction | Mixed numbers; division; multi-step with brackets | High | |
| Y7-04 | Decimals, rounding and estimation | Number and Algebra | Multiply and divide positive decimals; round to decimal places; estimate to check | Decimal × and ÷ by whole numbers and powers of 10; rounding | Decimal × decimal; ÷ by a decimal less than 1; estimate first, reasonableness | High | |
| Y7-05 | Adding and subtracting integers | Number and Algebra | Add and subtract integers | Two-term sums and differences; number line | Strings of operations; subtracting negatives; temperature and money contexts | High | |
| Y7-06 | Ratios | Number and Algebra | Use ratios and fractions to compare quantities; equivalent ratios | Simplify ratios; part-to-part vs part-to-whole | Ratios with different units; ratio ↔ fraction; contexts | High | |
| Y7-07 | Index notation and powers of 10 | Number and Algebra | Expanded form, evaluate and compare numbers in index notation, including powers of 10 | Base and index; evaluate small powers; powers of 10 | Compare powers; "how many times greater"; a × 10ⁿ in context | High | |
| Y7-08 | Prime factorisation | Number and Algebra | Express natural numbers as products of prime factors, using index notation | Primes and composites; factor trees for small numbers | Index form of prime factorisations; HCF and LCM from factorisations | High | |
| Y7-09 | Squares, cubes and roots | Number and Algebra | Square and cube numbers, square and cube roots | Perfect squares and cubes; √ and ∛ of perfect values | Estimate roots between whole numbers; reverse and context questions | High | |
| Y7-10 | Algebraic expressions and substitution | Number and Algebra | Variables as letters; create simple expressions; evaluate by substitution | Words → expressions; conventions; substitute one value | Two variables; brackets and powers; fractions and decimals; reverse questions | High (Algebrawl) | |
| Y7-11 | Solving simple linear equations | Number and Algebra | Solve linear equations with up to two operations; check by substitution | One-step and two-step equations, whole-number answers | Fraction and negative answers; equations from word problems; verify solutions | High (Algebrawl) | |
| Y7-12 | Growing patterns and tables of values | Number and Algebra | Linear and non-linear growing patterns; table of values; first-quadrant graph; unknown values | Continue patterns; complete a table; find the rule | Non-linear patterns; find a far term; match rule ↔ table ↔ graph | High | |
| Y7-13 | Transaction statements | Number and Algebra | Features of transactional statements; verify transactions; why keep records | Read balances, debits and credits | Find and explain errors; multi-step balance reconciliation | Medium | |
| Y7-14 | Perimeter and area | Measurement and Geometry | Perimeter and area of squares, rectangles, triangles and composite rectangles; area unit conversions | Formulas with whole-number sides | Composite shapes; missing side from area; mixed units (mm², cm², m²) | High | |
| Y7-15 | Geometry language and notation | Measurement and Geometry | Language, notation and conventions for points, lines, angles and polygons | Name angles and lines; angle types | Notation for equal and parallel sides; naming polygons correctly | Medium | |
| Y7-16 | Angles and parallel lines | Measurement and Geometry | Corresponding, alternate and co-interior angles; find unknown angles | One-step unknown angle with a reason | Multi-step angle chains; choose the correct reason | Medium | |
| Y7-17 | Triangles | Measurement and Geometry | Angle sum of a triangle; classify triangles by sides and angles | Angle sum; classify | Isosceles and exterior angle problems; multi-step | High | |
| Y7-18 | Transformations on the Cartesian plane | Measurement and Geometry | Plot coordinates; image after translation, reflection in the axes, rotation about the origin | Plot points; single translations and reflections | Rotations; combined transformations; reverse (find the original point) | High | |
| Y7-19 | Views of prisms | Measurement and Geometry | Build and draw rectangular and composite prisms from different views | Match the view (multiple choice) | Count cubes from views; composite shapes | Low | |
| Y7-20 | Volume of rectangular prisms | Measurement and Geometry | Layers of cubic units; V = l × w × h; units | Volume from whole-number dimensions | Decimals; missing dimension; composite prisms | High | |
| Y7-21 | Time zones in Australia | Measurement and Geometry | 12- and 24-hour time; local time across Australian time zones, including daylight saving | Convert 12 ↔ 24 hour; simple zone differences | Daylight saving; call-window problems | Medium | |
| Y7-22 | Single-stage probability | Statistics and Probability | Sample spaces for single-stage experiments; assign probabilities; predict frequencies | Probability of one event (dice, coins, spinners) | Expected frequency; complements; compare events | High | |
| Y7-23 | Chance experiments and relative frequency | Statistics and Probability | Repeated experiments and simulations; variation; compare with theoretical probability | Relative frequency from a table | Compare experimental and theoretical; effect of number of trials | Medium | |
| Y7-24 | Mean, median, mode and range | Statistics and Probability | Calculate measures and justify which best reflects the data | Calculate each measure for a small dataset | Missing value from a given mean; choose the best measure; effect of a change | High | |
| Y7-25 | Data displays and Venn diagrams | Statistics and Probability | Stem-and-leaf plots, dot plots, column graphs; represent data in Venn diagrams with relative frequencies | Read values from a display | Compare displays; relative frequencies from Venn diagrams | Medium | |
| Y7-26 | Averages in the media | Statistics and Probability | Critically analyse statistical statements about mean, median and mode | Which average was used? | Is the claim misleading, and why? (multiple choice) | Low | |
| Y7-27 | Adding and subtracting fractions | Number and Algebra | Add and subtract positive fractions with related and unrelated denominators | Related denominators; simplify answers | Unrelated denominators; mixed numbers; contexts and missing values | High | |
| Y7-28 | Order of operations and mental strategies | Number and Algebra | Associative, commutative and distributive laws, partitioning, inverse operations, order of operations, equality and inequality, for the four operations on whole numbers, positive fractions and decimals, and adding and subtracting integers | Order of operations with whole numbers; choose a strategy | Brackets with fractions and decimals; true/false number sentences; reasoning about strategies | High | |

**Added 12 Dec 2026 (Calvin: align with the 2027 Year 7 course outline and SCSA):** Y7-27 and Y7-28 come from the school's 2027 Year 7 Mathematics General course outline (draft), which teaches both at year level and which no earlier row covered. The outline also lists some content beyond Year 7 (for example multiplying and dividing negative integers, and areas of parallelograms, trapeziums, rhombuses and kites); those stay out of the Year 7 topics.

## Year 8

| ID | Topic | Strand | Content covered | General focus | Extension focus | Fit | SCSA code |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Y8-01 | Rational and irrational numbers | Number and Algebra | Rational and irrational numbers; terminating, recurring and rounded decimals; order on a number line | Classify numbers; recurring notation | Order mixed forms (roots, π, index form); justify without calculating | High | |
| Y8-02 | Multiplying and dividing integers | Number and Algebra | Multiply and divide integers; order of operations; (−5)² vs −5² | Sign rules; two-term products and quotients | Multi-step with brackets and powers; unknown-factor questions | High | |
| Y8-03 | Ratios, rates and proportion | Number and Algebra | Proportional reasoning; unknowns in equivalent ratios; rates; best buys; distance–time graphs | Find unknowns in equivalent ratios; unit rates | Best buy across different units; ratio sharing; reading distance–time graphs | High | |
| Y8-04 | Percentage increase and decrease | Number and Algebra | Percentage increases and decreases, using fractions and decimals (multipliers) | Increase or decrease by a common percentage | Multipliers above 100%; reverse percentages; successive changes | High | |
| Y8-05 | Index laws | Number and Algebra | Index laws for numbers with positive-integer and zero indices (numerical bases only in General). Extension adds the HPL Year 9 content | Multiply and divide same base; power of a power; zero index | Variable bases, zero index, negative base-10 indices, scientific notation | High (Algebrawl) | |
| Y8-06 | Simplifying algebraic expressions | Number and Algebra | Create and simplify expressions with the four operations; like terms | Collect like terms; simplify × and ÷ | Mixed operations with negatives; write and simplify from context | High (Algebrawl) | |
| Y8-07 | Expanding and factorising | Number and Algebra | Distributive law: expand and factorise with a common numerical factor (no pronumeral factor: Year 9). Extension adds binomial products | Expand a(b + c) with a number a; factor out a number | Expand and simplify two bracket terms with numerical factors and negatives; factorise fully by the HCF | High (Algebrawl) | |
| Y8-08 | Linear equations | Number and Algebra | Solve linear equations with up to three operations, negative coefficients or like terms; verify (brackets and unknowns on both sides are Year 9) | Two- and three-step equations | Like terms on one side; negative coefficients; fraction forms; word problems; verify | High (Algebrawl) | |
| Y8-09 | Simple quadratic equations | Number and Algebra | Solve x² = k and explain two solutions when k > 0 (k = 0, k < 0 and ax² = k are Year 9) | Solve x² = k for perfect squares | Non-perfect squares (±√k); x² ± c = d; area and Pythagoras contexts (positive root only) | High (Algebrawl) | |
| Y8-10 | Linear relationships and graphs | Number and Algebra | y = mx + c; table ↔ equation ↔ graph; compare lines (steepness, parallel, intersecting) | Complete a table; read m and c | Equation from a table or two points; compare and describe several lines | High | |
| Y8-11 | Payments, interest and fees | Number and Algebra | Advantages and disadvantages of payment methods; interest and fees | Calculate a fee or simple interest charge | Compare payment options; percentage of the price lost to fees | Medium | |
| Y8-12 | Area of quadrilaterals | Measurement and Geometry | Area of parallelograms, trapeziums, rhombuses and kites | Apply the formula | Missing dimension; composite shapes; unit conversion | High | |
| Y8-13 | Circles | Measurement and Geometry | Radius, diameter and circumference; area of a circle | C = πd and A = πr² | Reverse (radius from area or circumference); semicircles and composite shapes | High | |
| Y8-14 | Pythagoras' theorem | Measurement and Geometry | Use Pythagoras' theorem to find an unknown side of a right-angled triangle | Find the hypotenuse | Find a shorter side; diagonals; context problems; is it right-angled? | High | |
| Y8-15 | Quadrilaterals and angle reasoning | Measurement and Geometry | Properties and angle sum of quadrilaterals; extend to polygons; parallel-line reasoning | Angle sum; name a quadrilateral from its properties | Multi-step with reasons; interior angle sum of polygons | Medium | |
| Y8-16 | Congruence and transformations | Measurement and Geometry | Corresponding sides and angles of congruent figures; transformations mapping one figure to another | Match corresponding parts | Identify the combination of transformations | Medium | |
| Y8-17 | Cross-sections of solids | Measurement and Geometry | Cross-sections of solids; identify prisms | Name the cross-section (multiple choice) | Prism or not, and why | Low (no topic: students need to draw them) | |
| Y8-18 | Volume and capacity of prisms | Measurement and Geometry | V = area of cross-section × length; capacity; unit conversions (mm³, cm³, m³, mL, L, kL) | Volume of simple prisms | Triangular and trapezoidal prisms; missing dimension; capacity conversions | High | |
| Y8-19 | International time zones | Measurement and Geometry | National and international time zones; duration of events across zones | Time in another city | Flight durations across zones and days | Medium | |
| Y8-20 | Two-event probability | Statistics and Probability | Sample spaces (lists, tree diagrams, tables) for two events; "and", "not", "at least", "or" | Two-dice and two-coin tables; simple events | "At least", inclusive vs exclusive "or" | High | |
| Y8-21 | Complementary events | Statistics and Probability | Complementary events sum to 1 | P(not A) | Use complements for "at most" and "at least" problems | High | |
| Y8-22 | Two-event experiments | Statistics and Probability | Repeated experiments and simulations for two events; with and without replacement | Estimate probability from results | Compare with and without replacement; variation | Medium | |
| Y8-23 | Statistics from displays | Statistics and Probability | Mean, median, mode and range from stem-and-leaf plots, column graphs and frequency tables; outliers | Read and calculate from a display | Mean from a frequency table; effect of outliers | High | |
| Y8-24 | Two-way tables and Venn diagrams | Statistics and Probability | Two-way tables and Venn diagrams; mutually exclusive events; estimate probabilities | Read and complete a table | Convert between Venn and two-way table; probabilities from them | High | |
| Y8-25 | Data collection and sampling | Statistics and Probability | Census, survey, experiment, observation; random samples and chance variation | Census or sample? Name the method | Bias, sample size and reliability (multiple choice) | Low (skipped 31 Dec 2026: Calvin wants only topics that suit Algebrawl) | |
| Y8-26 | Misleading graphs | Statistics and Probability | Identify misleading features in media displays; validity and reliability | Spot the misleading feature | Explain the effect of the misleading feature (multiple choice) | Low (skipped 31 Dec 2026: needs drawn graphs) | |
| Y8-27 | Surface area of prisms and cylinders | Measurement and Geometry | HPL Term 3 Weeks 6 and 7 (Year 9 content) | None (Extension only) | Prisms, cylinders, open solids, reverse and composite problems | High | |
| Y8-28 | Volume of cylinders | Measurement and Geometry | HPL Term 3 Week 9 (Year 9 content) | None (Extension only) | V = πr²h, capacity, reverse, hollow and composite solids | High | |
| Y8-29 | Enlargement and similar figures | Measurement and Geometry | HPL Term 4 Weeks 4 and 5 (Year 9 content) | None (Extension only) | Scale factor, matching sides, maps, plans, shadows | High | |
| Y8-30 | Calculating with rational numbers | Number and Algebra | Four operations with rational numbers, including negatives and index form; rounding and estimation (General Term 1 Week 5) | One-step fractions and decimals, two-step and negatives, then contexts and reasonableness | None (General only) | High | |

**Checked 14 Dec 2026 (stage 1 of the Year 8 plan):** Y8-05 to Y8-09 were checked against SCSA Year 7 and Year 9; see `TOPIC-PLAN-Y8-CHECK.md` for what sits where and notes for the later stages. No 2027 Year 8 course outline was available.

**Year 8 General blocks with no topic (31 Dec 2026):** data collection and misleading graphs (Y8-25, Y8-26), modelling, cross-sections (Y8-17), and surface area and cylinders at General level (beyond year level; Extension topics exist for HPL). Geometric language and the other blue review weeks point to the matching Year 7 topics. The beta teacher page lists every General week with its topic or the reason there is none (`generalCourse` in the manifest).

**Not in Year 8 General (SCSA Year 9):** congruence tests (SSS, SAS, ASA, RHS), draws with or without replacement, interest over more than one year, unknowns on both sides. Angle sums of other polygons are Year 8.

## Year 8 teaching weeks (2027 draft outlines)

Use Extension in the HPL week, not the General week. The teacher page shows these from `manifest.json` (`taught`, `taughtNote`).

| Topic | General | Extension (HPL) | Note |
| --- | --- | --- | --- |
| Multiplying and Dividing Integers | Term 1 Week 2 | Term 1 Week 1 | – |
| Calculating with Rational Numbers (beta) | Term 1 Week 5 | – | General only. |
| Rational and Irrational Numbers | Term 1 Weeks 3 and 4 | Term 1 Week 5 | Gauss also suits Week 2. |
| Index Laws | Term 2 Week 1 | Term 1 Week 4 | Gauss also suits Week 3. |
| Statistics from Displays | Term 1 Weeks 8 and 9 | Term 1 Week 9 | – |
| Simplifying Algebraic Expressions | Term 2 Weeks 2 and 3 | Term 2 Week 1 | – |
| Expanding and Factorising | Term 2 Week 4 | Term 2 Week 3 | Gauss also suits Week 2. |
| Percentage Increase and Decrease | Term 2 Week 7 | Term 2 Week 4 | – |
| Ratios, Rates and Proportion | Term 2 Weeks 8 and 9 | Term 2 Week 5 | – |
| Payments, Interest and Fees | Term 2 Week 7 | Term 2 Week 9 | In Week 8, simple interest is one week ahead. |
| Linear Relationships and Graphs | Term 3 Weeks 2 and 3 | Term 3 Week 1 | – |
| Linear Equations | Term 3 Week 4 | Term 3 Week 2 | – |
| Simple Quadratic Equations | Term 3 Week 6 | Term 3 Week 2 | – |
| Pythagoras' Theorem | Term 3 Weeks 6 and 7 | Term 3 Week 3 | – |
| Area of Quadrilaterals | Term 3 Weeks 7 and 8 | Term 3 Week 5 | – |
| Circles | Term 3 Week 9 | Term 3 Week 5 | – |
| Surface Area of Prisms and Cylinders | – | Term 3 Week 7 | Gauss (prisms) also suits Week 6. |
| Volume and Capacity of Prisms | Term 4 Weeks 1 and 2 | Term 3 Week 8 | – |
| Volume of Cylinders | – | Term 3 Week 9 | – |
| Quadrilaterals and Angle Reasoning | Term 4 Week 4 | Term 4 Week 2 | – |
| Congruence and Transformations | Term 4 Week 5 | Term 4 Week 3 | – |
| Enlargement and Similar Figures | – | Term 4 Week 5 | Gauss also suits Week 4. |
| Complementary Events | Term 4 Week 7 | Term 4 Week 7 | – |
| Two-Event Probability | Term 4 Week 7 | Term 4 Week 7 | – |
| Two-Event Experiments | Term 4 Week 8 | Term 4 Week 8 | – |
| Two-Way Tables and Venn Diagrams | Term 4 Week 9 | Term 4 Week 9 | – |
| International Time Zones | Term 4 Week 10 | Term 4 Week 10 | – |

## Suggested build order

1. **Algebrawl test topic:** Y7-10 Algebraic expressions (in progress; see `TOPIC-STATUS.md`).
2. **Year 7 Number and Algebra, High fit:** Y7-11, Y7-05, Y7-02, Y7-07, Y7-09, Y7-08, Y7-03, Y7-04, Y7-06, Y7-01, Y7-12.
3. **Year 8 algebra for Algebrawl:** Y8-05, Y8-06, Y8-07, Y8-08, Y8-09.
4. **Remaining High-fit topics** in both years.
5. **Medium-fit topics.** Low-fit topics only if Calvin asks.
