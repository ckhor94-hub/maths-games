# Algebrawl: development and future editions

This is a reference for Calvin and a coding assistant (Claude or ChatGPT/Codex) on macOS or Windows. The repository and its current contents are the authority when this document becomes outdated. Repository paths below are relative to the repository root. Calvin's master instructions are `Claude Cloud folder/AGENTS.md` in Calvin's OneDrive. This document was checked against the repository on 8 December 2026; it has not been tested on Windows.

## Identity and ownership

- Owner: GitHub account `ckhor94-hub`.
- Source: https://github.com/ckhor94-hub/maths-games/tree/main/algebrawl-quadratics
- Live game: https://ckhor94-hub.github.io/maths-games/algebrawl-quadratics/
- Original: https://github.com/russellmagdaong/algebrawl. The original README names Russell Magdaong, Lana Denise Huertas, Judea Anne Tablate and Jasmine Loucyl Liao as creators, and Russell as web-port author. The upstream README states MIT; individual artwork provenance is not independently verified. The original README is retained as `UPSTREAM-README.md`.
- The public edition excludes the original bundled font files and raw third-party asset packs; system fonts replace the former. Some visible original artwork remains and its individual licences remain unresolved. Before reuse or publication in another edition, inspect rights and remove or replace assets whose use is not established. The README's general MIT statement is not proof that all third-party assets have the same licence.

## What exists

The web app uses React, TypeScript, Vite and KaTeX. Questions and checking run locally in the browser, with no AI API, student account or server-side database. Players choose one of four displayed answers; the selected index is compared with the generated correct index. It is not a typed algebra parser. Player name defaults to `Hero`; progress is stored in browser localStorage on that site and device. No central teacher dashboard exists.

Gauss expands products of linear expressions. Newton factorises monic quadratics with no numerical common factor. Fibonacci factorises fully after extracting a numerical or algebraic common factor; non-monic quadratics are allowed only when there is a common factor. This reflects Calvin's 8 December 2026 correction. Australian spelling and WA SCSA conventions are used; non-monic factorisation is extension content. Difficulty advances with correct answers within a battle. Boss health starts at 100; the current default attack is 20, so a normal win requires five correct answers. Mistakes cost hearts. Topics are currently tied to the three boss IDs; the engine is not yet a general plug-in system.

## Source map

- `web/src/game/quadratics.ts`: `generateQuadratic(id, index)` builds questions from integer factors; `QuadraticQuestion` holds instruction, KaTeX prompt, four KaTeX options and the correct option index. It has topic-specific branches, progression and distractors. Its Fibonacci branch at index 4 or higher creates a common algebraic factor.
- `web/src/components/FightEnemy.tsx`: calls the generator, renders KaTeX and choices, checks the selected index, manages battle health and displays topic intro text. It retries immediately repeated prompts up to 20 times; this is not a guarantee against all duplicate questions.
- `web/src/game/enemies/`: character attributes, asset paths and dialogue. Original per-boss question methods remain in these files but the current battle screen uses `generateQuadratic`, not those methods. A new topic may require changing the battle screen's generator import and intro as well as generator code.
- `web/src/App.tsx` and `web/src/game/storage.ts`: screens, progression and local saves. `web/src/components/RetroScreen.tsx` and `web/src/index.css` contain frame and layout styling.
- `web/tests/quadratics.test.mjs`: generates 1,000 samples per boss and compares displayed options and prompts at five integer values; it checks one equivalent option, numerical HCF conditions and Newton's monic coefficient. It samples; it does not prove complete factorisation for all possible inputs, accessibility or full gameplay correctness.
- `.github/workflows/deploy.yml`: GitHub Actions workflow for tests, build and deployment. `web/vite.config.ts` sets a relative base for repository-hosted Pages. Paths to public images are relative to the site.

## Development and testing

Node 24 and npm are used by the current GitHub workflow. In the `web` directory, the workflow runs `npm ci --ignore-scripts`, `node tests/quadratics.test.mjs`, and `npm run build`. It builds `web/dist` and publishes that output. Installation and execution of downloaded software remain subject to Calvin's master instructions. The steps and workflow were exercised for the current hosted version; a fresh local Windows setup has not been tested.

For a new edition, mathematical requirements should specify examples, exclusions, accepted answer forms and difficulty; create generated questions from valid constructions and independently test correctness, distractor uniqueness and requested forms. The existing test is specific to quadratics, not a sufficient test for trigonometry or simultaneous equations. Check correct and incorrect answers, health, wins, losses, saves, audio, KaTeX, keyboard use, missing assets and console errors. Check desktop, tablet and phone layouts at normal zoom. Current battle choices use a compact two-column layout; very constrained screens and new longer formulas need fresh checks.

The current rules permit only multiple choice. If typed answers are introduced, implement and test mathematical equivalence and required form explicitly. If the shape of the requested topic differs from quadratic expressions, separate the topic definition and validator as needed instead of assuming the current quadratic-specific structure is reusable unchanged.

## Hosting and recovery

GitHub Pages is enabled with source **GitHub Actions**. The workflow runs on pushes to `main` and on manual dispatch, runs the tests and build, then deploys the artifact. Each site update may take time to propagate; a browser refresh may be needed. GitHub's deployment and run status are at https://github.com/ckhor94-hub/maths-games/algebrawl-quadratics/actions and Pages settings at https://github.com/ckhor94-hub/maths-games/algebrawl-quadratics/settings/pages. A green run and a working public-site check are separate evidence.

For a separate edition, a separate repository and Pages site preserve the current game. Re-check repository ownership, visibility, asset rights, relative base paths, build configuration and the selected Pages source. The existing workflow can be a starting point, but new tests and actual published paths must be checked. GitHub Pages limits and pricing can change; current official reference: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits. No paid service is needed for the current public GitHub Pages setup.

To recover, inspect the repository commit history, identify a known-good commit and revert the unwanted commit(s) or prepare a reviewed restoration commit. Then check the new Actions run and the live site. Reverting public changes is itself a repository change; avoid force-pushing or deleting history. A local folder called `release` made during the original build is a snapshot, not necessarily a Git checkout or the latest version; obtain the current repository before making changes.

## GitHub access by AI tool

- Codex only: the Codex GitHub connector was observed with access to all repositories on this account. Its configuration is at https://github.com/settings/installations/190356095.
- Claude only: the official GitHub plugin from the Anthropic plugin directory, added on claude.ai on 9 December 2026. Writing needs the GitHub App "Claude Github MCP Connector" installed on this account; on 9 December 2026 it was installed for selected repositories, including this one. Its configuration is under https://github.com/settings/installations.

For either tool, check current access rather than assuming it. Authentication belongs in Calvin's Edge under the master instructions. Do not put credentials or student data in documentation, commits or prompts.
