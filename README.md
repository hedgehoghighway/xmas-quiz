# The Christmas Quiz 2026

Open Quiz2026.html in Edge or Chrome offline. Choose Teams before starting to add, remove or rename teams. Save teams applies changes for this session. During play you can rename teams without changing scores. Cancel or Escape discards edits. Press F for full screen or S for scores.

Space activates the primary action. An unlimited stopwatch starts automatically for each question. Space advances. Use ← Back or Left Arrow to revisit the previous screen. Revisiting a question resets its clock. Scores pauses timing until closed. After Pens down, advance through the answers individually, enter whole points for each team and show standings. Edit scores corrects the current round before proceeding. After refresh, choose Resume last quiz below Set up teams. Restart returns to the welcome screen and keeps the current game. Start quiz creates a separate game. Earlier quizzes lists previous games.

The five most recently used games are saved in local browser storage for this round configuration. Use the same file path, browser and profile in a normal window. Avoid playing in multiple tabs. Clearing browser data, moving the file or changing the rounds can make saves unavailable. A warning appears if storage fails. Valid scores save as you type. The timer resumes from saved elapsed time, excluding time away. Team setup becomes part of a save when you start the quiz.

## Configure a quiz

Edit the JSON inside the script with id="quiz-data" near the top of Quiz2026.html in a text editor. Save as UTF-8. Keep at least two team names, one round and one question per on-screen round. The rounds array sets play order. Each round requires a title and questions. Optional maxPoints overrides the default of one point per question. Text and picture questions need question and answer strings. All four formats accept an optional note during review.

Example round

```json
{
  "title": "Christmas music",
  "maxPoints": 2,
  "questions": [
    {"question":"Which duo released Last Christmas, and in what year?", "answer":"Wham! in 1984", "note":"One point for each part."}
  ]
}
```

## Picture questions

Add one or two entries to a question's images array. Each entry has an asset key and descriptive alt text. The top-level images object maps each key to an embedded image data URL (for example a base64 JPEG). This keeps the quiz offline. For paired images, optional correctImage ("A" or "B") highlights the corresponding letter only during answer review. Omit it for open-ended comparisons. See the classic Flags of the World round for both formats.

## Multiple choice

Use two, three or four options instead of an answer string. Set correctOption to the corresponding uppercase letter. Teams write down their choice. The screen highlights the correct option when reviewing answers. Scores are entered at the end of the round.

~~~json
{
  "question": "Which colour is in the middle of the Irish flag?",
  "options": ["Green", "White", "Orange"],
  "correctOption": "B"
}
~~~
Open Quiz2026.html with #test appended to the file URL for the four-question Christmas Crackers rehearsal. Its saves are separate from regular games.


## Nine-round show

Start quiz opens the lineup. Space starts the first question. Later rounds have title screens. An empty questions array, an instructions string and a positive maxPoints value create an in-room round. Run the activity yourself and choose Enter scores when ready. The sample caps are 20 for Mastermind including rebounds and 10 for Pictures. Provide your own specialist questions and photos.

The last round can use tieBreak set to true with an empty questions array and maxPoints of 1. It runs only for a first-place tie. Award one point to exactly one tied team. Going back from the tie-breaker introduction clears its point to recheck the tie.

Append #classic to the file URL to access the previous four-round quiz and its saves. The nine-round game and #test rehearsal have separate histories.

The opening sample questions use [FIFA’s host announcement](https://inside.fifa.com/tournaments/mens/worldcup/canadamexicousa2026/media-releases/canada-mexico-and-usa-selected-as-hosts-of-the-2026-fifa-world-cuptm) and [TASS coverage of Milano Cortina](https://tass.gov.uk/ten-tass-supported-athletes-selected-for-milano-cortina2026-winter-olympics/).

## 2026 edition

Use Quiz2026.html on the 2026 branch. Open HOST-2026.md privately or print it before play. The host sheet includes all 90 prompts, answers, marking notes and selected references. Rounds 3, 7 and 9 store ten hostQuestions each alongside an empty questions array, so the public screen stays on the instructions until score entry. Mastermind is a mixed-subject sample. The picture round includes photo briefs and spoken alternatives, without edited photos. Tie-breakers are reserves, used one at a time.

Use #prototype to reopen the previous nine-round sample and its local saves.
