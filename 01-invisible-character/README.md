# 01: The invisible character

A tiny shoe shop where customers can leave a review. It has two problems:

1. A review that contains the NUL character (`\u0000`) passes the checks, but PostgreSQL can't store it. The server answers 500.
2. The API sends a Content Security Policy that was made for web pages, so it allows more than an API needs.

I found the same two problems in a team project with a security scanner, OWASP ZAP. This shop is made up and contains no code from that project.

## See the crash

Run these from the main folder. Start the shop:

```
npm run 01:before
```

In a second terminal, send a review with the hidden character:

```
node 01-invisible-character/send-review.js
```

You should see:

```
Normal review:          201 Thanks for your review!
Review with \u0000:     500 Internal server error
```

The first terminal shows the reason:

```
Server log: 22021 invalid byte sequence for encoding "UTF8": 0x00
```

## See the fix

Stop the shop with Ctrl+C, then start the fixed one and send the reviews again:

```
npm run 01:after
```

```
Normal review:          201 Thanks for your review!
Review with \u0000:     400 Text contains a character that is not allowed
```

## Run the tests

The same five tests run against both versions.

| Command | Result |
| --- | --- |
| `npm run 01:test:before` | 2 pass, 3 fail |
| `npm run 01:test:after` | 5 pass |

## Where to look

- `before/app.js`: the shop with both problems
- `after/reject-nul.js`: the check for the NUL character
- `after/app.js`: where the check and the stricter policy are added
