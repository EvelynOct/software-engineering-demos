# 07: From switch to Strategy

A shop checks events such as "shipped" and "returned". `before.ts` uses a switch. `after.ts` uses one rule per event type (the Strategy pattern). Both files got a new event type, "refunded".

Run these from the main folder, after `npm install`.

| Command | What you see |
| --- | --- |
| `npm run 07:test` | 17 tests pass: the old events behave the same in both versions |
| `npm run 07:complexity` | cognitive complexity: 13 before, at most 2 per function after |
| `npm run 07:forgotten` | with the new event forgotten, the switch compiles and the Strategy version does not |
