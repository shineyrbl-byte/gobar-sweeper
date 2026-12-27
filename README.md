# Gobar Sweeper

A beautiful green field. New white shoes. What could go wrong?

**Play it: https://shineyrbl-byte.github.io/gobar-sweeper/**

![Gobar Sweeper](screenshot.png)

## How to play

Walk across the field without stepping into anything. A number tells you how many squares around it are not clean. Hold a square, or press the right mouse button, to put a stick there. The cow gives hints. Three fields.

## How it works

The first step is always clean. A hint only says what follows for certain from the open numbers, and never guesses. The tests check that on sixty fields.

Plain HTML, CSS and JavaScript. No build step and no accounts. The rules are in `logic.js` and the screen is in `app.js`.

## Run it

```
npm run dev
npm test
```

Then open http://localhost:4190.
