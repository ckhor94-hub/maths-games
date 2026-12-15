# Maths Games — read first

Master project memory: `PROJECT-MEMORY.md` in this repo root
(live: https://ckhor94-hub.github.io/maths-games/PROJECT-MEMORY.md).
Teacher page: https://ckhor94-hub.github.io/maths-games/
Change history: `CHANGELOG.md` in this repo root — read it for dated history, update it in the same push as any change.

Before working on any game, read PROJECT-MEMORY.md, then that game folder's
`GAME-MEMORY.md` via its pointers. Update master + game MD in the same push
as any change. Also update `CHANGELOG.md` in the same push (newest first: date, author — sign your entry, e.g. Muse or Claude — what changed, commit if known).

Rules live in one place only. Other files point to that place instead of
repeating the rule.

Question line breaks: run `algebrawl-quadratics/testing/rewrap-questions.py`
on the topics folder whenever Algebrawl topics or questions are added or
edited, so sentences start on a new line when they would wrap and no lone
word is left on the last line. Each sentence should sit on one full line
where it fits; do not wrap a sentence early or balance it over short lines.

Beta tests: before trying a beta test, first copy the current `main` version
of the files being tested into `beta-tests/` (update `beta-tests/` from `main`
first, never test on a stale copy), then make the experimental changes there.
No long-lived branches — the old `redesign` branch was deleted 11 Dec 2026.

UI changes: before pushing, screenshot every changed page at ~1280px wide and
~700px wide, inspect the screenshots yourself, and fix any overflow, overlap,
misalignment or cut-off text. Do not report a UI change done without having
looked at it rendered.

Topic building: the full Year 7 and Year 8 topic list (General and Extension) is
`TOPIC-PLAN-Y7-Y8.md`. Progress is tracked in `TOPIC-STATUS.md` (owned by Claude as
overseer). Update your row there in the same push as any topic work.

Live testing: always delegate live/browser testing to the `live-tester` subagent
(`.codex/agents/live-tester.toml`, runs on GPT-6.1 Terra at medium reasoning
effort). Never run browser tests in the main session.

## Handover formatting

When writing a handover for Calvin to copy into another chat or give to another AI,
put the entire handover in a single plain-text code block. Write all links as full,
plain-text URLs, not as Markdown hyperlinks, so they remain visible and can be
copied with the handover.
