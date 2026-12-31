# 02: Tests that miss

A shoe shop checks its discounts: every discount in a sale must be between 1 and 50 percent. The code is right, and the first three tests give it 100% coverage. But those tests would not notice several mistakes in the same code.

[Stryker](https://stryker-mutator.io) shows this. It makes small changes to the code, one at a time, and runs the tests again. If the tests still pass, they missed the change.

## Run it

Run these from the main folder, after `npm install`.

| Command | Result |
| --- | --- |
| `npm run 02:coverage:before` | 3 tests pass, 100% coverage |
| `npm run 02:stryker:before` | score 75%: 12 of 16 changes noticed, 4 missed |
| `npm run 02:coverage:after` | 6 tests pass, 100% coverage |
| `npm run 02:stryker:after` | score 100%: 16 of 16 changes noticed |

Stryker also saves a report you can open in a browser: `02-tests-that-miss/reports/before.html` and `after.html`.

## Where to look

- `sale.js`: the code. It is the same before and after.
- `before.test.js`: three tests with 100% coverage
- `after.test.js`: the same three tests, plus the three that were missing

## A second example: the missing path

A search text is built from three optional filters. Two tests give 100% branch coverage, but one combination is wrong. The files are in `missing-path/`.

| Command | Result |
| --- | --- |
| `npm run 02:path:coverage` | 2 tests pass, 100% branch coverage |
| `npm run 02:path:before` | 1 of 7 tests fails and shows the bug |
| `npm run 02:path:after` | 7 tests pass |
