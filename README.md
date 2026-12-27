# Sudoku Sabha

Nine ministers. Nine rows. Nobody wants to sit next to himself.

**Play it: https://shineyrbl-byte.github.io/sudoku-sabha/**

![Sudoku Sabha](screenshot.png)

## How to play

Seat the ministers from 1 to 9 so that no two of the same see each other in a row, a column or a block. There is a pencil for notes, and a hint that explains itself. Three levels. Works with the keyboard too.

## How it works

Every puzzle is made fresh in your browser, and a solver checks that it has exactly one answer. The tests check the puzzles and that hints are always true.

Plain HTML, CSS and JavaScript. No build step and no accounts. The rules are in `logic.js` and the screen is in `app.js`.

## Run it

```
npm run dev
npm test
```

Then open http://localhost:4190.
