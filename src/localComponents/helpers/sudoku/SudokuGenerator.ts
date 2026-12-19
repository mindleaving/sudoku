import type { DifficultySettings, SudokuPuzzle } from '../../types/frontendTypes';
import { Difficulty } from '../../types/frontendEnums';
import { CellCount, EmptyValue } from './SudokuConstants';
import { AllCellIndices, replaceAt } from './GridHelpers';
import { findSolutions, hasUniqueSolution, isSolvableWithSingles } from './SudokuSolver';

const SettingsByDifficulty: Record<Difficulty, DifficultySettings> = {
    [Difficulty.Easy]: { targetGivenCount: 42, isSolvableWithSingles: true },
    [Difficulty.Medium]: { targetGivenCount: 33, isSolvableWithSingles: true },
    [Difficulty.Hard]: { targetGivenCount: 30, isSolvableWithSingles: false },
    [Difficulty.Expert]: { targetGivenCount: 25, isSolvableWithSingles: false },
};

const shuffle = <T>(items: T[]) => {
    const shuffledItems = [...items];
    for (let index = shuffledItems.length - 1; index > 0; index--) {
        const otherIndex = Math.floor(Math.random() * (index + 1));
        [shuffledItems[index], shuffledItems[otherIndex]] = [shuffledItems[otherIndex], shuffledItems[index]];
    }
    return shuffledItems;
};

const createSolution = () => {
    const emptyGrid = Array<number>(CellCount).fill(EmptyValue);
    return findSolutions(emptyGrid, 1, shuffle)[0];
};

const removeGivens = (solution: number[], settings: DifficultySettings) => {
    const isValidPuzzle = settings.isSolvableWithSingles ? isSolvableWithSingles : hasUniqueSolution;
    let givens = solution;
    let givenCount = CellCount;
    for (const index of shuffle(AllCellIndices)) {
        if (givenCount === settings.targetGivenCount) {
            break;
        }
        const reducedGivens = replaceAt(givens, index, EmptyValue);
        if (isValidPuzzle(reducedGivens)) {
            givens = reducedGivens;
            givenCount--;
        }
    }
    return givens;
};

export const generatePuzzle = (difficulty: Difficulty): SudokuPuzzle => {
    const settings = SettingsByDifficulty[difficulty];
    while (true) {
        const solution = createSolution();
        const givens = removeGivens(solution, settings);
        if (isSolvableWithSingles(givens) === settings.isSolvableWithSingles) {
            return { givens, solution };
        }
    }
};
