import { Digits, EmptyValue } from './SudokuConstants';
import { getCandidates, getEmptyCellIndices, replaceAt, Units } from './GridHelpers';

const findMostConstrainedCell = (values: number[]) => {
    let mostConstrainedCell: { index: number; candidates: number[] } | null = null;
    for (const index of getEmptyCellIndices(values)) {
        const candidates = getCandidates(values, index);
        if (mostConstrainedCell === null || candidates.length < mostConstrainedCell.candidates.length) {
            mostConstrainedCell = { index, candidates };
        }
        if (candidates.length <= 1) {
            break;
        }
    }
    return mostConstrainedCell;
};

export const findSolutions = (
    values: number[],
    maximumCount: number,
    orderCandidates: (candidates: number[]) => number[] = candidates => candidates,
): number[][] => {
    const cell = findMostConstrainedCell(values);
    if (cell === null) {
        return [values];
    }
    const solutions: number[][] = [];
    for (const candidate of orderCandidates(cell.candidates)) {
        const nextValues = replaceAt(values, cell.index, candidate);
        const remainingCount = maximumCount - solutions.length;
        solutions.push(...findSolutions(nextValues, remainingCount, orderCandidates));
        if (solutions.length >= maximumCount) {
            break;
        }
    }
    return solutions;
};

export const hasUniqueSolution = (values: number[]) => findSolutions(values, 2).length === 1;

const fillSingles = (values: number[]) => {
    const filledValues = [...values];
    for (const index of getEmptyCellIndices(values)) {
        const candidates = getCandidates(filledValues, index);
        if (candidates.length === 1) {
            filledValues[index] = candidates[0];
        }
    }
    for (const unit of Units) {
        for (const digit of Digits) {
            const possibleIndices = unit.filter(index =>
                filledValues[index] === EmptyValue && getCandidates(filledValues, index).includes(digit));
            if (possibleIndices.length === 1) {
                filledValues[possibleIndices[0]] = digit;
            }
        }
    }
    return filledValues;
};

export const isSolvableWithSingles = (values: number[]): boolean => {
    const emptyCount = getEmptyCellIndices(values).length;
    if (emptyCount === 0) {
        return true;
    }
    const filledValues = fillSingles(values);
    if (getEmptyCellIndices(filledValues).length === emptyCount) {
        return false;
    }
    return isSolvableWithSingles(filledValues);
};
