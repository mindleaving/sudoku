import type { SudokuCell } from '../../types/frontendTypes';

export const GridSize = 9;
export const BoxSize = 3;
export const CellCount = GridSize * GridSize;
export const EmptyValue = 0;
export const HiddenCell: SudokuCell = { value: EmptyValue, isGiven: false, pencilMarks: [] };
export const CenterCellIndex = 40;
export const Digits = [1, 2, 3, 4, 5, 6, 7, 8, 9];
export const ConfettiCount = 90;
export const ConfettiMaximumDelay = 1100;
export const ConfettiMaximumDuration = 3800;
export const CelebrationOverlap = 1500;
export const CelebrationCycleDuration = ConfettiMaximumDelay + ConfettiMaximumDuration - CelebrationOverlap;
export const BestTimesCount = 5;
export const FinishTimesStorageKey = 'sudoku.finishTimes';
