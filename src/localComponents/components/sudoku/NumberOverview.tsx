import { Button } from 'react-bootstrap';
import type { SudokuCell } from '../../types/frontendTypes';
import { isDigitCompleted } from '../../helpers/sudoku/GameHelpers';
import { Digits } from '../../helpers/sudoku/SudokuConstants';

interface NumberOverviewProps {
    cells: SudokuCell[];
    highlightedDigit: number;
    isDisabled: boolean;
    onDigitClick: (digit: number) => void;
}

export const NumberOverview = (props: NumberOverviewProps) => {
    const { cells, highlightedDigit, isDisabled, onDigitClick } = props;

    return (
        <div className="number-overview" role="group" aria-label="Highlight number">
            {Digits.map(digit => {
                const isCompleted = isDigitCompleted(cells, digit);
                const isHighlighted = digit === highlightedDigit;
                const variant = isCompleted ? 'outline-success' : 'outline-primary';
                return (
                    <Button
                        key={digit}
                        variant={variant}
                        disabled={isDisabled}
                        active={isHighlighted}
                        aria-pressed={isHighlighted}
                        aria-label={isCompleted ? `${digit}, completed` : `${digit}`}
                        title={`Highlight ${digit}`}
                        className="p-0 fs-4"
                        onClick={() => onDigitClick(digit)}
                    >
                        {isCompleted ? '✓' : digit}
                    </Button>
                );
            })}
        </div>
    );
};
