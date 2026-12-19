# Sudoku

A web sudoku built with Vite, React and TypeScript.

```
npm install
npm run dev
```

## Controls

| Input | Action |
|---|---|
| Click / arrow keys | Select a cell |
| 1–9 | Enter a number |
| Ctrl + 1–9 | Toggle a pencil mark |
| Backspace / Delete | Clear the cell |
| Ctrl + Z | Undo the last change |
| Click in the small number grid | Highlight that number in the main grid |

Pausing the timer hides the numbers. Finish times are kept in the browser's localStorage, and the five best
times for the difficulty are shown after solving a sudoku.
