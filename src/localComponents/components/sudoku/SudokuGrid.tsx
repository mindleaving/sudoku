import type { SudokuCell } from '../../types/frontendTypes';
import { Digits, EmptyValue, GridSize, HiddenCell } from '../../helpers/sudoku/SudokuConstants';
import { SudokuCellView } from './SudokuCellView';

interface SudokuGridProps {
    cells: SudokuCell[];
    selectedIndex: number;
    highlightedDigit: number;
    isSolved: boolean;
    isPaused: boolean;
    animationCycle: number;
    waveOriginIndex: number;
    onSelect: (index: number) => void;
}

export const SudokuGrid = (props: SudokuGridProps) => {
    const {
        cells,
        selectedIndex,
        highlightedDigit,
        isSolved,
        isPaused,
        animationCycle,
        waveOriginIndex,
        onSelect,
    } = props;

    return (
        <div
            role="grid"
            aria-label="Sudoku"
            aria-activedescendant={`cell-${selectedIndex}`}
            tabIndex={0}
            className={`sudoku-grid position-relative${isSolved ? ' solved' : ''}`}
        >
            {Digits.map((rowNumber, row) => (
                <div key={`${animationCycle}-${rowNumber}`} role="row" className="sudoku-row">
                    {cells.slice(row * GridSize, (row + 1) * GridSize).map((cell, column) => {
                        const index = row * GridSize + column;
                        return (
                            <SudokuCellView
                                key={index}
                                cell={isPaused ? HiddenCell : cell}
                                index={index}
                                selectedIndex={selectedIndex}
                                waveOriginIndex={waveOriginIndex}
                                isHighlighted={!isPaused && cell.value !== EmptyValue && cell.value === highlightedDigit}
                                onSelect={onSelect}
                            />
                        );
                    })}
                </div>
            ))}
            {isPaused
                ? <span className="position-absolute top-50 start-50 translate-middle text-muted">Paused</span>
                : null}
        </div>
    );
};
