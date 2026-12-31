# GAME-MEMORY — Álgebra 3D (Calvin Khor's Maths Games Project)

> **For AI assistants (Muse, Claude, ChatGPT, Codex, etc.). Read this file first
> before working on this game** — the full rebuild instructions from
> `prototype/HOW-TO-REBUILD.md` are merged into this file below (2026-12-09);
> that prototype file is now only a redirect stub back here. Then read the
> master project memory linked at the bottom. **Update this file and the
> master PROJECT-MEMORY.md in the same push** whenever you change this game,
> its link, tracking, topics or status. Keep it short, factual, dated.
>
> Last updated: 2026-12-09 (AWST). Repo: `ckhor94-hub/maths-games/algebra-3d`, branch `main`.

## What this game is

Álgebra 3D is a visual equation solver plus gamified Learn levels: students
type an equation and watch it solved step by step in a 3D scene (balance, box,
graph, surface). Built with Astro / Preact / Three.js, maths rendered with
KaTeX. GPL-3.0 — keep the licence files and the footer credit/external links
(Created by Luis Mendoza; Open source (GPL-3.0) on GitHub) intact.

## Original vs prototype

- **Original source** lives at the repo root (`src/`, `public/`, `README.md`,
  `CLAUDE.md`). Per Calvin's 2026-12-09 language exception, the original text
  was changed to English-only with no language selector; mechanics unchanged.
  The original root Pages URL may 404 — it is **not** the student link.
- **Prototype** is the playable student build in `prototype/`, served at base
  `/algebra-3d/prototype/`. It is a built bundle patched directly (source
  rebuild not run for the English-only change); Google Tag Manager / gtag
  analytics were stripped and must stay stripped (school use), safety-checked.

## Student link

https://ckhor94-hub.github.io/maths-games/algebra-3d/prototype/

Plain link, opens in English. No topic/difficulty/session parameters apply.

## Topics / customisation limits

- **No custom topics.** This is a visual equation solver / levels game; topic
  swapping does not apply. There is no topic schema to add questions to.
- Follow [MG-01](../PROJECT-MEMORY.md#calvins-rules-apply-to-every-game) for publication.
  Do not add or change Learn levels/questions without his explicit approval.
- Keep every original feature (solver, Learn levels, scenes, sounds,
  accessibility text) and the original attribution.

## Tracking

**None.** No session tracking and no teacher board for this game. A
`&session=<code>` appended by the teacher page is ignored here; nothing is
sent anywhere. Do not claim tracking exists.

## Language

English only, in both the original and the prototype, with **no language
selector**. Any `?lang=...` parameter is stripped/ignored and English is
shown regardless (including old `?lang=en` / `?lang=es` links). Student-facing
English is proofread/localised for Australian Year 7/8 (maths, favourites,
gradient, factorising). Do not re-add a selector or a Spanish default.
English-only commits: `7498789`, `0e68de8`, `9e997a8`.

## Cache-busting / rebuild notes

- The prototype bundle in `prototype/_astro/` was patched directly; a source
  rebuild has **not** been run. `prototype/index.html` strips any `lang`
  parameter and cache-busts the app bundle (`?v=english1`) — bump that version
  if the bundle is patched again.
- General rule: cache-bust changed JS (rename file and/or bump `?v=`).
  GitHub Pages caches for ~10 minutes; tell Calvin to hard-refresh if he sees
  an old version.
- Before any rebuild, read the merged rebuild instructions at the bottom of
  this file in full and get Calvin's explicit approval before running build
  code from this repo. A
  fresh build needs the English-only changes re-applied and the analytics
  kept stripped (details in that file).
- Needs WebGL; the JS bundle is ~1.1 MB, so first load is slower than the
  other games. Warn Calvin/students if load time matters.

## Status / known issues (2026-12-09)

- Live and verified 2026-12-09: plain student link opens in English, no
  selector, analytics absent, credit kept.
- Residual: some 3D scene labels can clip at the canvas edges; fixing that
  needs a source rebuild (see rebuild notes above).
- Browser false-positive warnings ("Dangerous site" / SmartScreen) for
  `ckhor94-hub.github.io` appear intermittently; only Calvin can report them
  as site owner. Do not report/send anything without his yes.
- **Verify live before reporting:** student URL returns 200, page actually
  plays (solver and a Learn level), English shown with no selector. Never
  report done from a push alone.

## Pointers — read these too

- Detailed rebuild instructions: merged into this file below;
  `prototype/HOW-TO-REBUILD.md` is now a thin redirect stub to `../GAME-MEMORY.md`.
- Master project memory: https://ckhor94-hub.github.io/maths-games/PROJECT-MEMORY.md
- Teacher page: https://ckhor94-hub.github.io/maths-games/
- Root `AGENTS.md` / `CLAUDE.md` in this repo are thin pointers back here.

---

## Merged rebuild instructions (full former `prototype/HOW-TO-REBUILD.md`, merged 2026-12-09)

# Algebra 3D prototype — AI rebuild instructions

Playable build of the upstream Astro/Preact/Three.js app, served from `prototype/` so original source files stay untouched.

Student link (English only): https://ckhor94-hub.github.io/maths-games/algebra-3d/prototype/

English is the only language in this prototype (since 9 Dec 2026): the plain link opens in English, there is no language selector, and any `?lang=...` parameter is stripped/ignored (English is shown regardless, including for old `?lang=en` and `?lang=es` links). Do not re-add a language selector or a Spanish default.

How it was done: the built bundle in `prototype/_astro/` was patched directly (no rebuild) — default/load language forced to English, the translation helper always returns the English string, the language-switch component renders nothing, Spanish UI strings in the bundle were replaced with their English counterparts, and student-facing English was proofread/localised for Australian Year 7/8 (maths, favourites, gradient, factorising, Year 3–8 age labels). `index.html` also strips any `lang` parameter and cache-busts the app bundle (`?v=english1`); bump that version if the bundle is patched again.

## Rebuild

1. Get Calvin's explicit approval before running build code from this repo.
2. Copy source to a scratch dir, `npm ci`, then:
   `npx astro build --base /algebra-3d/prototype/ --site https://ckhor94-hub.github.io`
3. Stage UTF-8 output only into `prototype/`: index.html, manifest.webmanifest, `_astro/*.js`, `_astro/*.css`.
   Snapshot push cannot carry binaries, so:
   - Embed KaTeX woff2 fonts as data URIs in the CSS (drop woff/ttf src entries).
   - Embed logo-120.webp and favicon.png as data URIs.
   - Omit og-image/apple-touch-icon/manifest icons.
   - Strip Google Tag Manager / gtag analytics from index.html (school use), and keep it stripped.
4. After any rebuild, re-apply the English-only changes above (a fresh build defaults to Spanish with a language selector) and re-proofread the English strings.
5. Keep LICENSE (GPL-3.0) and LICENSE-KaTeX.txt in prototype/, and keep the footer credit/external links (Created by Luis Mendoza; Open source (GPL-3.0) on GitHub).
6. Push prototype/ only, verify live 200 for page and every _astro asset, update teacher manifest in `ckhor94-hub/maths-games` root `manifest.json`.
7. No custom topics and no tracking: this is a visual equation solver / levels game, topic swapping does not apply.

## Exception recorded 9 Dec 2026

Calvin corrected the usual originals-untouched rule for language only: the original source text in this repo was also changed to English (src/, public/manifest.webmanifest, README.md), with no language selector in the original or the prototype. A rebuild from source now produces English by default; the plain student link needs no `?lang=en`. The original source contains no analytics; keep the student build free of Google Tag Manager / gtag.
