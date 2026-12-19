import { useCallback, useEffect, useState } from 'react';
import { Button, ButtonGroup, Container } from 'react-bootstrap';
import type { PendingAction } from '../../types/frontendTypes';
import { Difficulty } from '../../types/frontendEnums';
import { ConfirmDialog } from '../../../sharedCommonComponents/components/ConfirmDialog';
import { Confetti } from '../../components/sudoku/Confetti';
import { Fireworks } from '../../components/sudoku/Fireworks';
import { NumberOverview } from '../../components/sudoku/NumberOverview';
import { SudokuGrid } from '../../components/sudoku/SudokuGrid';
import {
    clearCell,
    createGame,
    enterValue,
    getDigitFromKeyboardEvent,
    isGameSolved,
    isGameStarted,
    moveSelection,
    resetGame,
    togglePencilMark,
} from '../../helpers/sudoku/GameHelpers';
import { CenterCellIndex, EmptyValue } from '../../helpers/sudoku/SudokuConstants';

export const SudokuPage = () => {
    const [game, setGame] = useState(() => createGame(Difficulty.Easy));
    const [selectedIndex, setSelectedIndex] = useState(CenterCellIndex);
    const [clickedDigit, setClickedDigit] = useState<number>(EmptyValue);
    const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);
    const isStarted = isGameStarted(game);
    const isSolved = isGameSolved(game);
    const isDialogOpen = pendingAction !== null;
    const highlightedDigit = clickedDigit !== EmptyValue ? clickedDigit : game.cells[selectedIndex].value;

    const selectCell = useCallback((index: number) => {
        if (isSolved) {
            return;
        }
        setSelectedIndex(index);
        if (game.cells[index].value !== EmptyValue) {
            setClickedDigit(EmptyValue);
        }
    }, [game, isSolved]);

    const toggleClickedDigit = useCallback((digit: number) => {
        setClickedDigit(currentDigit => currentDigit === digit ? EmptyValue : digit);
    }, []);

    const handleKeyDown = useCallback((event: KeyboardEvent) => {
        if (isDialogOpen || event.altKey || event.metaKey) {
            return;
        }
        if (event.key.startsWith('Arrow')) {
            event.preventDefault();
            const nextIndex = moveSelection(selectedIndex, event.key);
            selectCell(nextIndex);
            return;
        }
        if (event.key === 'Backspace' || event.key === 'Delete') {
            event.preventDefault();
            setGame(currentGame => clearCell(currentGame, selectedIndex));
            return;
        }
        const digit = getDigitFromKeyboardEvent(event);
        if (digit === null) {
            return;
        }
        event.preventDefault();
        if (event.repeat) {
            return;
        }
        if (event.ctrlKey) {
            setGame(currentGame => togglePencilMark(currentGame, selectedIndex, digit));
            return;
        }
        setGame(currentGame => enterValue(currentGame, selectedIndex, digit));
        if (!game.cells[selectedIndex].isGiven) {
            setClickedDigit(EmptyValue);
        }
    }, [game, isDialogOpen, selectCell, selectedIndex]);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    const startNewGame = (difficulty: Difficulty) => {
        const newGame = createGame(difficulty);
        setGame(newGame);
        setSelectedIndex(CenterCellIndex);
        setClickedDigit(EmptyValue);
    };

    const resetCurrentGame = () => {
        setGame(resetGame);
        setClickedDigit(EmptyValue);
    };

    const confirmIfStarted = (action: PendingAction) => {
        if (isStarted) {
            setPendingAction(action);
            return;
        }
        action.execute();
    };

    const requestNewGame = (difficulty: Difficulty) => {
        confirmIfStarted({
            title: 'Start a new game?',
            text: `Your current game will be replaced by a new ${difficulty.toLowerCase()} sudoku.`,
            confirmText: 'New game',
            execute: () => startNewGame(difficulty),
        });
    };

    const requestReset = () => {
        confirmIfStarted({
            title: 'Reset this game?',
            text: 'All numbers and pencil marks you entered will be removed.',
            confirmText: 'Reset',
            execute: resetCurrentGame,
        });
    };

    const executePendingAction = () => {
        pendingAction?.execute();
        setPendingAction(null);
    };

    return (
        <Container className="py-3 d-flex flex-column align-items-center gap-3">
            <div className="game-header d-flex flex-wrap align-items-center justify-content-between gap-2">
                <h1 className="h3 m-0" aria-live="polite">{isSolved ? 'Solved!' : 'Sudoku'}</h1>
                <ButtonGroup size="sm" aria-label="Difficulty">
                    {Object.values(Difficulty).map(difficulty => (
                        <Button
                            key={difficulty}
                            variant="outline-primary"
                            active={difficulty === game.difficulty}
                            aria-pressed={difficulty === game.difficulty}
                            onClick={() => requestNewGame(difficulty)}
                        >
                            {difficulty}
                        </Button>
                    ))}
                </ButtonGroup>
            </div>
            <div className="game-layout">
                <SudokuGrid
                    cells={game.cells}
                    selectedIndex={selectedIndex}
                    highlightedDigit={highlightedDigit}
                    isSolved={isSolved}
                    onSelect={selectCell}
                />
                <div className="game-sidebar d-flex gap-3">
                    <NumberOverview
                        cells={game.cells}
                        highlightedDigit={highlightedDigit}
                        onDigitClick={toggleClickedDigit}
                    />
                    <div className="d-flex flex-column gap-2 flex-grow-1">
                        <Button onClick={() => requestNewGame(game.difficulty)}>New game</Button>
                        <Button variant="outline-secondary" disabled={!isStarted} onClick={requestReset}>
                            Reset
                        </Button>
                        <div className="small text-muted">Hold Ctrl for pencil marks</div>
                    </div>
                </div>
            </div>
            {isSolved ? <Fireworks /> : null}
            {isSolved ? <Confetti /> : null}
            {pendingAction
                ? <ConfirmDialog
                    title={pendingAction.title}
                    text={pendingAction.text}
                    confirmText={pendingAction.confirmText}
                    cancelText="Cancel"
                    onConfirm={executePendingAction}
                    onCancel={() => setPendingAction(null)}
                />
                : null}
        </Container>
    );
};
