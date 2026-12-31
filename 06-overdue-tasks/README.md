# 06: Overdue tasks

When a story is past its due date, every subtask that nobody started loses its assignee, so somebody else can take it. This is the logic of a Jira automation rule, written as a small script so you can try it without Jira.

Run these from the main folder, after `npm install`.

| Command | What you see |
| --- | --- |
| `npm run 06` | the board on the due date and one day later |
| `npm run 06:test` | 3 tests pass |
