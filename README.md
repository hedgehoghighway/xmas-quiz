# The Christmas Quiz 2026

Open Quiz2026.html in Edge or Chrome offline. Use Scores before starting to rename teams. Press F for full screen or S for scores.

Space activates the primary action. During a question it starts or pauses the timer. Click Next question to move on early. After Pens down, advance through the answers individually, enter whole points for each team and show standings. Edit scores corrects the current round before proceeding. Refreshing clears the game.

## Configure a quiz

Edit the JSON inside the script with id="quiz-data" near the top of Quiz2026.html in a text editor. Save as UTF-8. Keep at least two team names, one round and one question per round. Use positive whole seconds. The rounds array sets play order. Each round requires a title and questions. Optional seconds overrides the default timer and maxPoints overrides the default of one point per question. Each question needs question and answer strings, with optional note shown during review.

Example round

```json
{
  "title": "Christmas music",
  "seconds": 15,
  "maxPoints": 2,
  "questions": [
    {"question":"Which duo released Last Christmas, and in what year?", "answer":"Wham! in 1984", "note":"One point for each part."}
  ]
}
```
