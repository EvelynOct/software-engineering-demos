# 09: From table to cards

The same list of suppliers in three designs for a phone: a wide table, simple cards and compact cards.

Run these from the main folder, after `npm install`.

| Command | What you see |
| --- | --- |
| `npm run 09` | writes three pages to `09-table-to-cards/pages/` |

Open the pages in a browser and set the window to 360 × 640 in the developer tools.

## Tap test with a heat map

`tap-test/index.html` lets real people try both card designs on one phone. Open the file in a browser. Each person does three small tasks with each design, and every second person starts with the other design.

After that, **Results** shows for each design:

- a heat map of where people tapped
- what they tapped on, also the taps that did nothing
- how many people finished each task, the seconds, the wrong taps and how easy it felt (1 to 7)

Everything stays in that browser. Nothing is sent anywhere, and nobody types a name. Use the same phone for everyone.

Add `?example` to the address to see a heat map with made-up taps.
