# Math Rush — feasibility

Upstream: kamilch1k/math-rush (MIT), fork ckhor94-hub/maths-games/math-rush.
Inspected read-only via GitHub connector file listing, 8 Dec 2026.

## What I saw
- Root index.html (435 B) redirecting into outputs/, main app
  outputs/math-rush.html (449 KB), plus learn.html, multiplication.html,
  runner.html, workspace/profile pages, worker/ (backend), tests/.
- README (from earlier search): 40+ modes, fractions/percents/equations/
  algebra/geometry, knowledge map, static self-host on GitHub Pages,
  account features need Cloudflare, guest practice works static.

## Custom question file?
- Plausible but unverified: modes appear generator-driven inside one
  large HTML file, so a topic file would need a loader that feeds
  questions into a mode, or a prototype/ page reusing its styling.
- Loader needed later (in prototype/ only): read ?topic=, load topic
  JSON, present questions in Math Rush style, difficulty pick/ramp.

## Deep-link to built-in topic?
- Unknown: separate pages exist (learn, multiplication, runner), so
  page-level deep links are likely; mode-level URL parameters unverified.

## Verdict
Good candidate for generic topic files via a prototype loader page.

## Local prototype built 8 Dec 2026
- `games/math-rush/index.html` — standalone timed-rush page loading the
  percentages-year7 topic (embedded fallback copy), params
  ?game=math-rush&topic=percentages-year7&difficulty=general|extension (legacy auto/easy/medium/hard still accepted),
  per-question timer from estimatedSeconds, score + speed/streak bonuses,
  immediate feedback with explanation, end screen, explicit white/dark
  colours, Start/Play works in-page (no navigation).
- HONEST LABEL: this is a Math Rush-STYLE reimplementation, not upstream
  Math Rush code. Upstream app is one 449 KB outputs/math-rush.html
  monolith (root index.html redirects there, Russian UI, generator-driven
  modes, plus cloud-progress/worker backend). It cannot be cleanly loaded
  locally with custom questions without copying that file.
- Real integration later, in mirrored prototype/ folder only, would require:
  copy outputs/math-rush.html (+ assets it needs) into prototype/, patch its
  question generator to read ?topic= and load topics/<slug>.json, keep MIT
  licence/attribution, verify guest mode works without Cloudflare backend,
  translate/localise UI strings students see. Working game files untouched.
- Validation: JS syntax checked, queue logic headless-tested
  (auto=21 ramp easy→hard, each band=7), topic JSON answers/options checked.
