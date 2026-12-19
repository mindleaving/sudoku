import type { SudokuCell } from '../../types/frontendTypes';
import { Digits, EmptyValue, GridSize } from '../../helpers/sudoku/SudokuConstants';
import { SudokuCellView } from './SudokuCellView';

interface SudokuGridProps {
    cells: SudokuCell[];
    selectedIndex: number;
    highlightedDigit: number;
    isSolved: boolean;
    onSelect: (index: number) => void;
}

export const SudokuGrid = (props: SudokuGridProps) => {
    const {
        cells,
        selectedIndex,
        highlightedDigit,
        isSolved,
        onSelect,
    } = props;

    return (
        <div
            role="grid"
            aria-label="Sudoku"
            aria-activedescendant={`cell-${selectedIndex}`}
            tabIndex={0}
            className={`sudoku-grid${isSolved ? ' solved' : ''}`}
        >
            {Digits.map((rowNumber, row) => (
                <div key={rowNumber} role="row" className="sudoku-row">
                    {cells.slice(row * GridSize, (row + 1) * GridSize).map((cell, column) => {
                        const index = row * GridSize + column;
                        return (
                            <SudokuCellView
                                key={index}
                                cell={cell}
                                index={index}
                                selectedIndex={selectedIndex}
                                isHighlighted={cell.value !== EmptyValue && cell.value === highlightedDigit}
                                onSelect={onSelect}
                            />
                        );
                    })}
                </div>
            ))}
        </div>
    );
};
