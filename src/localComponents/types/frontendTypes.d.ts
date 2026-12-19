import type { Difficulty } from './frontendEnums';

export interface SudokuPuzzle {
    givens: number[];
    solution: number[];
}

export interface SudokuCell {
    value: number;
    isGiven: boolean;
    pencilMarks: number[];
}

export interface SudokuGame {
    difficulty: Difficulty;
    solution: number[];
    cells: SudokuCell[];
}

export interface DifficultySettings {
    targetGivenCount: number;
    isSolvableWithSingles: boolean;
}

export interface CelebrationCycle {
    count: number;
    originIndex: number | null;
}

export interface PendingAction {
    title: string;
    text: string;
    confirmText: string;
    execute: () => void;
}

export interface GameTimer {
    accumulatedTime: number;
    startTime: number | null;
}

export interface FinishTime {
    difficulty: Difficulty;
    duration: number;
    finishedAt: string;
}
