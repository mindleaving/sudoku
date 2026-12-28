import type { SudokuCell, SudokuGame } from '../../types/frontendTypes';
import type { Difficulty } from '../../types/frontendEnums';
import { EmptyValue, GridSize } from './SudokuConstants';
import { AllCellIndices, getColumn, getRow, Peers, replaceAt } from './GridHelpers';
import { generatePuzzle } from './SudokuGenerator';

export const createGame = (difficulty: Difficulty): SudokuGame => {
    const { givens, solution } = generatePuzzle(difficulty);
    const cells = givens.map(value => ({ value, isGiven: value !== EmptyValue, pencilMarks: [] }));
    return { difficulty, solution, cells };
};

export const isGameStarted = (game: SudokuGame) =>
    game.cells.some(cell => !cell.isGiven && (cell.value !== EmptyValue || cell.pencilMarks.length > 0));

export const isGameSolved = (game: SudokuGame) =>
    game.cells.every((cell, index) => cell.value === game.solution[index]);

export const resetGame = (game: SudokuGame): SudokuGame => ({
    ...game,
    cells: game.cells.map(cell => cell.isGiven ? cell : { ...cell, value: EmptyValue, pencilMarks: [] }),
});

const updateCell = (
    game: SudokuGame,
    index: number,
    update: (cell: SudokuCell) => SudokuCell,
): SudokuGame => {
    const cell = game.cells[index];
    if (cell.isGiven || isGameSolved(game)) {
        return game;
    }
    const updatedCell = update(cell);
    const isUnchanged = updatedCell.value === cell.value
        && updatedCell.pencilMarks.length === cell.pencilMarks.length;
    if (isUnchanged) {
        return game;
    }
    return { ...game, cells: replaceAt(game.cells, index, updatedCell) };
};

const removePencilMark = (cell: SudokuCell, digit: number): SudokuCell => {
    if (!cell.pencilMarks.includes(digit)) {
        return cell;
    }
    return { ...cell, pencilMarks: cell.pencilMarks.filter(pencilMark => pencilMark !== digit) };
};

export const enterValue = (game: SudokuGame, index: number, value: number): SudokuGame => {
    const nextGame = updateCell(game, index, cell => ({ ...cell, value, pencilMarks: [] }));
    if (nextGame === game) {
        return game;
    }
    const cells = nextGame.cells.map((cell, cellIndex) =>
        Peers[index].includes(cellIndex) ? removePencilMark(cell, value) : cell);
    return { ...nextGame, cells };
};

export const clearCell = (game: SudokuGame, index: number) =>
    updateCell(game, index, cell => ({ ...cell, value: EmptyValue, pencilMarks: [] }));

export const togglePencilMark = (game: SudokuGame, index: number, digit: number) =>
    updateCell(game, index, cell => {
        if (cell.value !== EmptyValue) {
            return cell;
        }
        const pencilMarks = cell.pencilMarks.includes(digit)
            ? cell.pencilMarks.filter(pencilMark => pencilMark !== digit)
            : [...cell.pencilMarks, digit];
        return { ...cell, pencilMarks };
    });

export const isDigitCompleted = (cells: SudokuCell[], digit: number) =>
    cells.filter(cell => cell.value === digit).length >= GridSize;

export const getChangedCellIndex = (game: SudokuGame, otherGame: SudokuGame) => {
    const changedIndices = AllCellIndices.filter(index => game.cells[index] !== otherGame.cells[index]);
    const changedValueIndices = changedIndices.filter(index => game.cells[index].value !== otherGame.cells[index].value);
    const relevantIndices = changedValueIndices.length > 0 ? changedValueIndices : changedIndices;
    return relevantIndices.length === 1 ? relevantIndices[0] : null;
};

const clampToGrid = (position: number) => Math.min(Math.max(position, 0), GridSize - 1);

export const moveSelection = (index: number, key: string) => {
    const row = getRow(index);
    const column = getColumn(index);
    switch (key) {
        case 'ArrowUp':
            return clampToGrid(row - 1) * GridSize + column;
        case 'ArrowDown':
            return clampToGrid(row + 1) * GridSize + column;
        case 'ArrowLeft':
            return row * GridSize + clampToGrid(column - 1);
        case 'ArrowRight':
            return row * GridSize + clampToGrid(column + 1);
        default:
            return index;
    }
};

export const getDigitFromKeyboardEvent = (event: KeyboardEvent) => {
    const match = /^([1-9])$/.exec(event.key) ?? /^Digit([1-9])$/.exec(event.code);
    return match ? Number(match[1]) : null;
};
