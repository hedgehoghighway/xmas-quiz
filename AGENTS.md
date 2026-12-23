# Christmas Quiz instructions for AI agents

These instructions apply throughout the repository. Read README.md for the
quizmaster workflow and check `git status --short` before editing. Preserve
unrelated changes, including untracked question files.

## Every response

Always state the current branch and Git state in every response, including
progress updates. Check `git status --short --branch --untracked-files=all`
before responding. Report upstream divergence when available and whether
the working tree is clean. For a dirty tree, summarize staged, unstaged
and untracked changes. If Git status is unavailable, say so.

## Editing the quiz

- Keep the quiz playable offline from a single HTML file in Edge and Chrome.
  Embed assets locally and avoid network dependencies.
- Edit layout, styles and game logic in `source/quiz.html`. Preserve the
  `{{QUIZ_DATA}}` placeholder. Never hand-edit the generated `Quiz2026.html`.
- Follow `source/rounds.json` for round order and question file paths.
  Use the existing UTF-8 JSON formats in `source/questions/`. Check scoring
  limits, option letters and image keys against `build.js`.
- Keep team defaults in `source/teams.json`, embedded images in
  `source/images.json` and alternate editions in `source/extras.json`.
- Verify new factual answers and flag ambiguous marking criteria. Keep
  `HOST-2026.md` in sync with prompts, answers, scoring and round order.
  Keep host-only prompts and notes off the audience screen. The generated
  file contains answers, so treat it as quizmaster material.

## Checking changes

1. After changing quiz sources or the builder, run `node build.js` from the
   repository root. It validates the data and overwrites `Quiz2026.html`.
   Include the rebuilt file with the source changes. Documentation-only
   edits need no rebuild.
2. For gameplay changes, open the rebuilt file offline with `#test` for
   rehearsal. Check the affected controls, keyboard navigation, scoring
   and resume after refresh. Use a separate browser profile when testing
   the main edition to protect the host's saved games.
3. For round changes, use Jump to round in the main edition. Check the
   introduction, question and answer order, and score limit. In-room rounds
   should go straight from instructions to scoring. Check that the final
   tie-break runs only for teams tied for first.
4. Report what changed, which checks passed and anything left untested.
   Flag changes that could make existing saved games unavailable.
