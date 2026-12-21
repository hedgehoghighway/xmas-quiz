# The Christmas Quiz 2026

Open Quiz2026.html in Edge or Chrome offline. Choose Teams before starting to add, remove or rename teams. Save teams applies changes for this session. During play you can rename teams without changing scores. Cancel or Escape discards edits. Press F for full screen or S for scores.

Space activates the primary action. An unlimited stopwatch starts automatically for each question. Space advances. Use ← Back or Left Arrow to revisit the previous screen. Revisiting a question resets its clock. Scores pauses timing until closed. After Pens down, advance through the answers individually, enter whole points for each team and show standings. Edit scores corrects the current round before proceeding. After refresh, choose Resume last quiz below Set up teams. Restart returns to the welcome screen and keeps the current game. Start quiz creates a separate game. Earlier quizzes lists previous games.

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

Use Quiz2026.html on the 2026 branch. Open HOST-2026.md privately or print it before play. The host sheet includes all 90 prompts, answers, marking notes and selected references. Rounds 3, 7 and 9 store ten hostQuestions each alongside an empty questions array, so the public screen stays on the instructions until score entry. Mastermind is a mixed-subject sample. The picture round includes photo briefs and spoken alternatives, without edited photos. Tie-breakers are reserves, used one at a time.

Use #prototype to reopen the previous nine-round sample and its local saves.
