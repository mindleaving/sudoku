import { BoxSize, CellCount, Digits, EmptyValue, GridSize } from './SudokuConstants';

export const getRow = (index: number) => Math.floor(index / GridSize);

export const getColumn = (index: number) => index % GridSize;

export const getBox = (index: number) => {
    const boxRow = Math.floor(getRow(index) / BoxSize);
    const boxColumn = Math.floor(getColumn(index) / BoxSize);
    return boxRow * BoxSize + boxColumn;
};

export const AllCellIndices = Array.from({ length: CellCount }, (_, index) => index);

export const Units = [getRow, getColumn, getBox].flatMap(getUnit =>
    Digits.map(digit => AllCellIndices.filter(index => getUnit(index) === digit - 1)));

export const Peers = AllCellIndices.map(index => {
    const unitsOfCell = Units.filter(unit => unit.includes(index));
    const peers = new Set(unitsOfCell.flat());
    return [...peers].filter(peer => peer !== index);
});

export const getCandidates = (values: number[], index: number) => {
    const usedValues = new Set(Peers[index].map(peer => values[peer]));
    return Digits.filter(digit => !usedValues.has(digit));
};

export const replaceAt = <T>(items: T[], index: number, item: T) =>
    items.map((existingItem, existingIndex) => existingIndex === index ? item : existingItem);

export const getEmptyCellIndices = (values: number[]) =>
    AllCellIndices.filter(index => values[index] === EmptyValue);
