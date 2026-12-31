# 05: Beyond the linter

The small shop in `shop/` has no linter problems. Other tools still find something.

Run these from the main folder, after `npm install`.

| Command | What you see |
| --- | --- |
| `npm run 05:lint` | no problems |
| `npm run 05:cycles` | two files import each other (fails on purpose) |
| `npm run 05:unused` | two exports that nothing imports (fails on purpose) |
| `npm run 05:slow` | a linter rule that finds slow code without running it (fails on purpose) |
| `npm run 05:slow:time` | how much time that loop costs |
| `npm run 05:hotspots -- path/to/a/git/repo` | which files change the most, and which change together |

`hotspots.js` reads only the git history, so it works on any project with JavaScript or TypeScript.
