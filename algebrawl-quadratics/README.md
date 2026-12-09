# Algebrawl: Quadratics Edition

A browser-based adaptation of [Algebrawl](https://github.com/russellmagdaong/algebrawl) for practising expansion and factorisation. Original game by Russell Magdaong, Lana Denise Huertas, Judea Anne Tablate and Jasmine Loucyl Liao; web port by Russell Magdaong. The upstream README describes the project as MIT licensed. See UPSTREAM-README.md for the original credits and statement.

The game uses no student account, API or server-side storage. Progress is saved in browser local storage. Each boss has a different topic: Gauss expands binomial products, Newton factorises monic quadratics, and Fibonacci extracts a common factor before factorising fully. Questions use randomly generated integer factors and multiple-choice answers.

## Development

The application is in `web/`. With Node 24 and npm, run `npm ci --ignore-scripts`, `node tests/quadratics.test.mjs`, and `npm run build` from that directory. Question generation and answer options live in `web/src/game/quadratics.ts`; the battle screen uses that module in `web/src/components/FightEnemy.tsx`. Adjust topic assignments, difficulty or question generation there. The tests check 1,000 samples per boss and verify answer equivalence, option uniqueness, and common-factor requirements. They do not replace classroom review or full visual testing. See DEVELOPMENT.md for the full guide.

GitHub Actions builds on changes to main and deploys to GitHub Pages after Pages is set to use GitHub Actions. To restore a previous version, select a prior commit in GitHub and revert the unwanted changes, then let the deployment run.

## Assets

The upstream repository included third-party font files and raw asset packs with unclear or restrictive redistribution terms; they are excluded from this copy, and system fonts are used. The original game's visual files retained here are distributed under the upstream repository's stated MIT licence, but their individual provenance has not been independently verified. Obtain clarification from the original author if needed.
