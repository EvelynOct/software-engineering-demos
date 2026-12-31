# 03: Test first

A shoe shop lets you return unworn shoes within 30 days. This folder shows the three steps of test-driven development on that rule, with the same five tests each time.

Run these from the main folder, after `npm install`.

| Command | What you see |
| --- | --- |
| `npm run 03:red` | 5 tests fail, because the code does not exist yet |
| `npm run 03:green` | 5 tests pass with the first simple code |
| `npm run 03:refactor` | 5 tests pass after cleaning up |
| `npm run 03:watch` | the tests run again each time you save a file |
| `npm run 03:gate` | the command fails on purpose: one line has no test |
