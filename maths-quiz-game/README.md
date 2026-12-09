# Maths Quiz Game (Live Quiz & Poll)

Calvin's classroom edition of [Quiz_and_Poll_app](https://github.com/SrinivasaDP/Quiz_and_Poll_app) by SrinivasaDP (MIT licence), for running live maths quizzes on the board.

- **Play / host:** https://ckhor94-hub.github.io/maths-games/maths-quiz-game/
- **Source:** https://github.com/ckhor94-hub/maths-games/tree/main/maths-quiz-game
- **Editing:** everything is in `index.html`; Firebase settings are in `config.js`. There is no build step. Pushes to `main` update the GitHub Pages site.
- **Language:** the student and host interface is English only (no language selector). Quiz settings use a two-column layout (one column on phones) so dropdown labels such as "Right / wrong (flat points)" and "After every question" show in full.
- **For AI assistants (Claude or ChatGPT/Codex, on Windows or Mac):** follow Calvin's master instructions (`Claude Cloud folder/AGENTS.md` in Calvin's OneDrive). Never put student data or passwords in this repo.

The rest of this file is the original app guide, updated for this copy.

---

A free, self-hosted tool for running live quizzes and polls in trainings, workshops, and classrooms — think Kahoot/Slido, but a single HTML file you own and control.

No login required for participants. No backend server to maintain. Just a static file and a free Firebase project for real-time sync.

## Features

**Quizzes**
- Multiple choice and fill-in-the-blank questions
- Two scoring modes: right/wrong (flat points) or speed-based (faster correct answers score more)
- Show the leaderboard after every question, or hold it until the end
- Configurable per-question timer (10–90 seconds)
- Live countdown ring; answers auto-lock when time runs out
- Top-3 podium treatment (🏆🥈🥉) with confetti on the final results screen

**Polls**
- Single-question audience checks with 2–6 answer options
- One vote per participant
- Results shown as a bar chart or a numerical summary (counts + percentages)

**Both**
- Real-time sync via Firebase — host and participants see updates instantly, no page refresh
- A personal quiz/poll library, synced across devices via a private "trainer PIN" (no account required)
- Duplicate any saved quiz/poll to create a variant without rebuilding it
- Export/import your library as a JSON file for backup or sharing with a co-trainer
- Light and dark themes
- Works on phones, tablets, and laptops — participants just need a browser

## Screenshots
<img width="1697" height="762" alt="image" src="https://github.com/user-attachments/assets/0261ef63-f580-4a5b-8e61-14c2555ecf2b" />
<img width="1527" height="657" alt="image" src="https://github.com/user-attachments/assets/94aef098-78c5-4ab7-a9d4-46b24f5d6222" />
<img width="577" height="837" alt="image" src="https://github.com/user-attachments/assets/1c574237-9d7b-4b72-a37c-d2affac81ea5" />
<img width="652" height="477" alt="image" src="https://github.com/user-attachments/assets/1d3ef266-c0de-4203-ab68-b708eea18a5b" />



## Quick start

### 1. Create a free Firebase project

1. Go to [console.firebase.google.com](https://console.firebase.google.com) and create a new project (Google Analytics not required).
2. Go to **Build → Realtime Database → Create Database**. Choose any region. Start in **test mode**, then add Security Rules before real use (see Security model below).
3. On the project Overview page, click the **`</>`** icon to register a web app. Skip Firebase Hosting if offered.
4. Choose the **Config** option (not npm) to get your `firebaseConfig` object.

### 2. Configure this app

1. Copy `config.example.js` and rename the copy to `config.js`.
2. Paste your Firebase config values into `config.js`, replacing the placeholders.
3. **In this repo, `config.js` is committed on purpose**, because the GitHub Pages site needs it. Firebase web config values are designed to be public: they identify the project but don't grant access. Protection comes from Firebase Security Rules, not from hiding this file. If you fork this for your own project, keep your `config.js` out of Git (`.gitignore` lists it, but that only works for files never committed; use `git rm --cached config.js` if it already is).

### 3. Run it

Since this is a static site, any static host works:

- **Locally**: just open `index.html` in a browser. If your browser blocks local scripts, run a local server from this folder with Python, which is already set up on both machines: `python3 -m http.server` (Mac) or `py -m http.server` (Windows), then open http://localhost:8000.
- **GitHub Pages** (free, easiest for sharing a public link):
  1. Push this repo to your own GitHub account.
  2. Go to **Settings → Pages**, set the source to your main branch.
  3. GitHub gives you a public URL like `https://yourusername.github.io/repo-name/`.
- **Netlify Drop**: drag the folder onto [app.netlify.com/drop](https://app.netlify.com/drop) for an instant public link. (If your site ends up behind a password/login screen you didn't set, check Netlify's site settings — some plans now default new sites to private.)

## How to use it

**As a host:** open the app → "Host a quiz" or "Run a poll" → the first time, you'll set a private **trainer PIN**. Use the same PIN on any device to see your saved library. Build your questions/poll, click Launch, and share the resulting 4-digit code plus the app's URL with your participants.

**As a participant:** open the same URL → "Join" → enter the code and your name. No account or PIN needed.

## Architecture notes

- Single self-contained `index.html` — no build step, no framework, no npm install required to run it.
- Firebase Realtime Database handles all live sync (quiz/poll state, participants, answers/votes) via `on('value', ...)` listeners — no polling.
- The quiz/poll library is stored in Firebase under `trainers/{yourPin}/...`, so it follows you across devices once you know your PIN.
- All UI is rendered with plain JavaScript template strings (no React/Vue) for simplicity in a single file.

## Security model — please read

This app is built for **low-stakes internal use** (a training room, a classroom, a team workshop), not as a hardened public platform:

- The **trainer PIN is a shared secret, not a real login**. Anyone who learns your PIN can view and edit your saved quizzes/polls. Don't reuse a sensitive password as your PIN, and don't publish your PIN anywhere public.
- Firebase's **test mode** rules allow anyone with your database URL to read and write to it, not just this app — and in this repo the database URL is public in `config.js`. Test mode also expires after 30 days. Replace it with [Firebase Security Rules](https://firebase.google.com/docs/database/security) that restrict reads/writes before using this with a class.
- "One vote per participant" and "no re-answering a locked question" are enforced by the app's own UI, not by server-side rules — a technically determined participant could work around this by inspecting the database directly. This is an acceptable trade-off for a friendly workshop audience, not for a competitive/adversarial setting.
- Don't enter student surnames or other personal data as participant names.

## License

MIT — see [LICENSE](LICENSE). Free to use, modify, and redistribute.

## Credits

Original app: [Quiz_and_Poll_app](https://github.com/SrinivasaDP/Quiz_and_Poll_app) by SrinivasaDP, MIT licence. Built collaboratively with Claude (Anthropic). Classroom edition by Calvin.
