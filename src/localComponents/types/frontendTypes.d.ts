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

export interface PendingAction {
    title: string;
    text: string;
    confirmText: string;
    execute: () => void;
}

export interface FireworkSpark {
    angle: number;
    speed: number;
    lifetime: number;
    hue: number;
}

export interface Firework {
    launchTime: number;
    horizontalPosition: number;
    burstHeight: number;
    hue: number;
    sparks: FireworkSpark[];
}
