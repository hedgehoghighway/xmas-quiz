# The Christmas Quiz 2026

## Serve the 11-round quiz on your laptop

Use **`Quiz2026.html` in the top-level folder of the `2026` branch**. The file is ready to play. It contains the answers, so keep it on the quizmaster’s computer.

1. **Open the project folder.** In Windows File Explorer, open the cloned `xmas-quiz` folder containing both `Quiz2026.html` and `build.js`. Click the address bar, type `powershell` and press Enter. On macOS or Linux, open a terminal in that folder.

2. **Get the latest quiz.** With internet access, run these commands one at a time. If any command fails, stop and check the error before continuing.

   ```sh
   git fetch origin
   git switch 2026
   git pull --ff-only origin 2026
   git status --short --branch
   ```

   The first line of the status should read `## 2026...origin/2026`. The default `main` branch has an older quiz.

3. **Start the server.** You need [Node.js](https://nodejs.org/) with npm. The first run downloads the server, so do this before you go offline. Run only the command for your system.

   **Windows PowerShell**

   ```powershell
   npx.cmd --yes http-server@14.1.1 . -a 127.0.0.1 -p 8080 -c-1
   ```

   **macOS or Linux**

   ```sh
   npx --yes http-server@14.1.1 . -a 127.0.0.1 -p 8080 -c-1
   ```

   Keep the terminal open. Wait for **Available on**. The server runs only on this computer and disables caching.

4. **Open [http://127.0.0.1:8080/Quiz2026.html](http://127.0.0.1:8080/Quiz2026.html)** in Edge or Chrome on the same laptop. Include the filename. The address ending in `8080/` alone shows a folder listing.

5. **Check the welcome screen.** It should say **11 rounds** and show **Jump to round** and **Jump to answers**. Open the round menu and check that **Kids’ Dance Competition** is first. You can close the menu without starting a game.

6. **Stop the server** after the quiz by pressing **Ctrl+C** in the terminal.

### If you see the wrong quiz

- **Missing dance round or jump menus?** Close old quiz tabs. Check the branch in step 2 and reopen the exact link in step 4 with no `#` suffix. `Quiz2026-prototype.html` is an older quiz, `Build.html` is the builder and `source/quiz.html` is a template.
- **Page not found?** Stop the server and repeat step 1. The dot in the command serves the folder where you ran it.
- **Port already in use?** Change `8080` to `8081` in both the command and the browser address.

### Play offline without a server

Double-click `Quiz2026.html` to open it in Edge or Chrome. This works without Node.js or internet access. To resume a game, use the same browser profile and address you started with. Opening the file directly, changing the port or switching between `localhost` and `127.0.0.1` gives you separate saved games.

## Host the quiz

Choose Teams before starting to add, remove or rename teams. Save teams applies changes for this session. During play you can rename teams without changing scores. Cancel or Escape discards edits. Press F for full screen or S for scores.

Use **Jump to round** to open any round at its introduction. **Jump to answers** opens the selected round’s answer introduction with all answers hidden. Only rounds with on-screen answers appear in this menu. From the welcome screen either jump starts a new game. During play it keeps your scores and resets the question timer.

Space activates the primary action. An unlimited stopwatch starts automatically for each question. Right Arrow or Space advances one step. Use ← Back or Left Arrow to revisit the previous screen. Revisiting a question resets its clock. Scores pauses timing until closed. After Pens down, open the answer introduction and choose **Show first question**. Advance once to reveal the answer and again to show the next question. The stopwatch stays off during review. After the last reveal, enter whole points for each team and show standings. Edit scores corrects the current round before proceeding. After refresh, choose Resume last quiz below Set up teams. Restart returns to the welcome screen and keeps the current game. Start quiz creates a separate game. Earlier quizzes lists previous games.

The five most recently used games are saved in local browser storage for this round configuration. Use the same file path, browser and profile in a normal window. Avoid playing in multiple tabs. Clearing browser data, moving the file or changing the rounds can make saves unavailable. A warning appears if storage fails. Valid scores save as you type. The timer resumes from saved elapsed time, excluding time away. Team setup becomes part of a save when you start the quiz.

## Edit the quiz

1. Edit the UTF-8 files under `source` with a text editor. Use double quotes and no trailing commas.
2. Double-click `Build.html` in Edge or Chrome. Choose the entire `source` folder, including its questions subfolder. No files are sent online.
3. Click **Download quiz** and open the new HTML file. Replace the old Quiz2026.html if you want to keep its path. Only the generated HTML needs to travel to the work laptop.

Changes to JSON take effect after rebuilding. If Node is installed, `node build.js` validates the files and rebuilds Quiz2026.html in place. Commit the edited source and rebuilt quiz together. Do not edit the generated HTML. In-room answers are also included in the file, so keep it with the quizmaster.

| File | What to edit |
| --- | --- |
| [teams.json](source/teams.json) | At least two team names, or objects like `{"name":"Team A","players":"Alex, Sam"}` |
| [rounds.json](source/rounds.json) | Order, titles, instructions, point limits and paths to the question lists |
| [questions](source/questions/) | One JSON array per round, in play order |
| [images.json](source/images.json) | Image keys and embedded image data URLs |
| [extras.json](source/extras.json) | Alternative editions such as #classic and #test |
| [quiz.html](source/quiz.html) | Layout, styles and game logic only |

For a new round, add an entry like `{"title":"Christmas music","file":"questions/music.json"}` in rounds.json and create the matching file with a list like this.

```json
[
  {"question":"Which duo released Last Christmas?", "answer":"Wham!", "note":"Released in 1984."},
  {"question":"Which colour is in the middle of the Irish flag?", "options":["Green","White","Orange"], "correctOption":"B"}
]
```

Use two to four options with an uppercase answer letter. For picture questions, add an images array with one or two entries like `{"asset":"green","alt":"Red disc on a green background"}`. Use a matching images.json key. An optional correctImage of A or B highlights one picture on review. See the classic round in extras.json for examples.

Each screen question is worth one point by default. Override the round total with maxPoints. With inRoom set to true, a round shows instructions then goes to manual scoring. Its question list is for the host and may be empty. Use a positive maxPoints. A final in-room round with tieBreak true and maxPoints 1 runs only for teams tied for first.

Start quiz opens the lineup. Append #test to the file URL for the rehearsal or #classic for the four-round sample. These have separate saves.

The opening sample questions use [FIFA’s host announcement](https://inside.fifa.com/tournaments/mens/worldcup/canadamexicousa2026/media-releases/canada-mexico-and-usa-selected-as-hosts-of-the-2026-fifa-world-cuptm) and [TASS coverage of Milano Cortina](https://tass.gov.uk/ten-tass-supported-athletes-selected-for-milano-cortina2026-winter-olympics/).

## 2026 edition

Use Quiz2026.html on the 2026 branch. Open HOST-2026.md privately or print it before play. The host sheet includes all 79 prompts, answers, marking notes and selected references. Rounds 1, 4 and 6 are five-point activities. For GeoGuesser, prepare a mystery photo and matching maps as described in the host sheet. Start the three-minute countdown when everyone can see the photo. Enter 5 for the closest team and 0 for the others. Round 11 keeps its ten tie-break questions private. Round 9 has seven embedded photos. In each image entry, size gives the original width and height in pixels. Optional cover and crop rectangles use percentages in left, top, width, height order. Answers show the full photo. Tie-breakers are reserves, used one at a time.

Use #prototype to reopen the previous nine-round sample and its local saves.
