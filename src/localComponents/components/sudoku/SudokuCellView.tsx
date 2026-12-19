import type { SudokuCell } from '../../types/frontendTypes';
import { getColumn, getRow } from '../../helpers/sudoku/GridHelpers';
import { getWaveStyle } from '../../helpers/sudoku/AnimationHelpers';
import { Digits, EmptyValue } from '../../helpers/sudoku/SudokuConstants';

interface SudokuCellViewProps {
    cell: SudokuCell;
    index: number;
    selectedIndex: number;
    waveOriginIndex: number;
    isHighlighted: boolean;
    onSelect: (index: number) => void;
}

export const SudokuCellView = (props: SudokuCellViewProps) => {
    const {
        cell,
        index,
        selectedIndex,
        waveOriginIndex,
        isHighlighted,
        onSelect,
    } = props;
    const isSelected = index === selectedIndex;
    const hasValue = cell.value !== EmptyValue;
    const hasPencilMarks = !hasValue && cell.pencilMarks.length > 0;
    const classNames = [
        'sudoku-cell',
        cell.isGiven ? 'given' : '',
        isHighlighted ? 'highlighted' : '',
        isSelected ? 'selected' : '',
    ];
    const pencilMarkText = hasPencilMarks ? `, pencil marks ${[...cell.pencilMarks].sort().join(' ')}` : '';
    const valueText = hasValue ? cell.value : 'empty';

    return (
        <div
            id={`cell-${index}`}
            role="gridcell"
            aria-selected={isSelected}
            aria-label={`Row ${getRow(index) + 1}, column ${getColumn(index) + 1}, ${valueText}${pencilMarkText}`}
            className={classNames.filter(Boolean).join(' ')}
            style={getWaveStyle(index, waveOriginIndex)}
            onClick={() => onSelect(index)}
        >
            {hasValue ? cell.value : null}
            {hasPencilMarks
                ? <div className="pencil-marks">
                    {Digits.map(digit => (
                        <span key={digit}>{cell.pencilMarks.includes(digit) ? digit : ''}</span>
                    ))}
                </div>
                : null}
        </div>
    );
};
