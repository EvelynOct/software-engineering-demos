# 04: One job per class

An email class that sends and logs has two jobs. This folder splits it into a sender and a logger that wraps it (the Decorator pattern).

Run these from the main folder, after `npm install`.

| Command | What you see |
| --- | --- |
| `npm run 04` | one failed email gives two log lines with the address before, and one line without it after |
| `npm run 04:test` | 3 tests pass |
