# 09: From table to cards

The same list of suppliers in three designs for a phone: a wide table, simple cards and compact cards.

Run these from the main folder, after `npm install`.

| Command | What you see |
| --- | --- |
| `npm run 09` | writes three pages to `09-table-to-cards/pages/` |

Open the pages in a browser and set the window to 360 × 640 in the developer tools.

## Tap test with a heat map

`tap-test/index.html` lets real people try the design on a phone. It also runs [online](https://evelynoct.github.io/software-engineering-demos/09-table-to-cards/tap-test/).

- **Free use:** one minute, one open situation, no instructions. The heat map shows which features people press most, and which ones nobody touches.
- **Small tasks:** three short tasks with each card design. Every second person starts with the other design. This shows if people understand the page.

**Results** shows the heat maps, the number of taps for each feature, how many people used it, and for the tasks also the seconds, the wrong taps and how easy it felt (1 to 7).

Everything stays in that browser. Nothing is sent anywhere, and nobody types a name. Use the same phone for everyone.

Add `?example` to the address to see the results with made-up taps.

## After the test

Six people used the test page. All of them used the status filter (33 taps), and nobody used the search. `after-test/index.html` is the new version: the filter comes first, it is bigger and shows numbers, and the search is a small button. You can [open it online](https://evelynoct.github.io/software-engineering-demos/09-table-to-cards/after-test/).
