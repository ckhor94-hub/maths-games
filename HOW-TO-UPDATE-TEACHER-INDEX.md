# HOW TO UPDATE TEACHER INDEX — instructions for AI agents

Reader: Muse / ChatGPT / Claude with GitHub access. Human owner: Calvin Khor, maths teacher. Follow exactly.

## System

- Repo: `ckhor94-hub/maths-games`, branch `main` (all games are folders in this repo).
- Teacher page: root `index.html` in `ckhor94-hub/maths-games`, live at https://ckhor94-hub.github.io/maths-games/
- Data: root `manifest.json` in `ckhor94-hub/maths-games`. The page renders games/topics from this file; embedded fallback copy inside `index.html` is only for fetch failure.
- Working original game: everything in a game's folder outside its `prototype/`. NEVER modify it.
- Calvin uses this page: find game + topic, tap Copy link, paste for students. Play demo opens the student link.

## Manifest schema

```json
{
  "version": 1,
  "updated": "YYYY-MM-DD",
  "teacherUrl": "https://ckhor94-hub.github.io/maths-games/",
  "entries": [
    {
      "game": "math-rush",
      "gameName": "Math Rush",
      "note": "Real Math Rush look, custom topic loaded from link",
      "topic": "percentages-year7",
      "title": "Percentages",
      "yearLevel": 7,
      "difficulties": ["auto", "easy", "medium", "hard"],
      "studentUrlTemplate": "https://ckhor94-hub.github.io/maths-games/math-rush/prototype/real/?game=math-rush&topic={topic}&difficulty={difficulty}",
      "status": "sample-awaiting-teacher-approval"
    }
  ]
}
```

Rules:
- One entry per game + topic. Same game may have many entries; page groups by `game`.
- `studentUrlTemplate` must contain `{topic}` and `{difficulty}` placeholders, or be `null` when not wired.
- Default/original game row: `topic` = `"default"`, `title` = `"Default / original"`, `yearLevel` = `null`, `difficulties` = `["default"]`, `studentUrlTemplate` = the game's verified Pages URL (no placeholders), `status` = `"default-original"`. Every working game keeps its default row even after custom topics are added.
- Not playable yet (Pages URL 404 / needs build): `topic`/`title`/`yearLevel`/`studentUrlTemplate` = `null`, `difficulties` = `[]`, `status` = `"not-playable-yet"`. Never invent a student link for it. Re-check its URL when adding topics; flip to a default row once it returns 200.
- `status`: `default-original` | `not-playable-yet` | `sample-awaiting-teacher-approval` | `approved`. Custom topic status matches the topic file's status.
- `difficulties`: subset of `["auto","easy","medium","hard"]` Calvin will actually use (default all four), or `["default"]` for a default/original row.
- Verify every default URL returns 200 before listing it as working. Current verified defaults (2026-12-08): lll-algebra, math-rush, broken-calculators, playgrounds/math/, maths-quiz-game, algebrawl-quadratics. algebra-3d returned 404 (needs build) — not playable yet.
- Update `updated` date on every change.

## Procedure: adding a topic or game

1. Add/verify the topic first per `prototype/real/HOW-TO-CHANGE-TOPIC.md` (Math Rush) or that game's own instructions. Get Calvin's approval of questions.
2. Edit root `manifest.json`: add/update the custom topic entry. Keep existing entries, including every game's default/original row, unless Calvin said remove.
3. Also update the embedded `FALLBACK_MANIFEST` in root `index.html` in `ckhor94-hub/maths-games` to match, so fallback never shows stale links.
4. Validate: JSON parses; every wired entry's template expands to a real URL; slug matches an existing topic file; no duplicate game+topic entries.
5. Push ONLY root `manifest.json` and (if fallback changed) root `index.html` to `ckhor94-hub/maths-games` main. Never touch working game files.
6. Verify live (allow ~1 min Pages deploy, retry; cache ~10 min, hard-reload or `?v=<n>`):
   - `GET https://ckhor94-hub.github.io/maths-games/` → 200, new topic row visible with Play demo + Copy link.
   - `GET https://ckhor94-hub.github.io/maths-games/manifest.json` → 200, new entry present.
   - Open the student link from the row; confirm correct topic title (not a fallback), Start works.
   - Confirm original game still loads: `https://ckhor94-hub.github.io/maths-games/math-rush/`
7. Return to Calvin: teacher link https://ckhor94-hub.github.io/maths-games/ and the direct student link(s).

## Never

- Never add fake/placeholder student links.
- Never remove entries without Calvin's say-so.
- Never edit working original game files to update this index.
- Never push unapproved questions as `approved`.

## Session code box + teacher boards
- Teacher page has a session-code input at the top. When a valid code (letters/numbers/`-`/`_`) is typed, every Play demo / Copy link student URL automatically gets `&session=<code>` appended (other games ignore it), custom-topic rows for Algebrawl, Math Rush, Playgrounds, LLL Algebra and Broken Calculators show a **Teacher board** button linking to that game's board with the code included (Algebrawl: https://ckhor94-hub.github.io/maths-games/algebrawl-quadratics/prototype/board/?session=<code>; Math Rush: https://ckhor94-hub.github.io/maths-games/math-rush/prototype/real/board/?session=<code>; Playgrounds: https://ckhor94-hub.github.io/maths-games/playgrounds/prototype/board/?session=<code>; LLL Algebra: https://ckhor94-hub.github.io/maths-games/lll-algebra/prototype/board/?session=<code>; Broken Calculators: https://ckhor94-hub.github.io/maths-games/broken-calculators/prototype/board/?session=<code>). Default/original rows have no board (no tracker), and the code persists in teacher-page localStorage (`teacher_session_code`). Blank code = normal links, no tracking, no board button.
- Do not remove this when updating the manifest/fallback. Board/tracker details: each game's HOW-TO-CHANGE-TOPIC.md (Live session tracking section). Firebase test-mode rules expire 7 January 2027.

## Plain teacher wording (9 Dec 2026)

- Status codes stay in the manifest, but the page renders them plainly: `sample-awaiting-teacher-approval` → "Sample — awaiting your approval", `default-original` → "Original topic", `approved` → "Approved". Never show raw status codes to Calvin.
- Default/original rows are titled "Original topic" in manifest + fallback (topic/status codes unchanged). Algebra 3D row keeps its `?lang=en` student link; note simply says "(English)".
