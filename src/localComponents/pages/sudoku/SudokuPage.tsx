import { useCallback, useEffect, useState } from 'react';
import { Button, ButtonGroup, Container } from 'react-bootstrap';
import type { CelebrationCycle, FinishTime, PendingAction, SudokuGame } from '../../types/frontendTypes';
import { Difficulty } from '../../types/frontendEnums';
import { ConfirmDialog } from '../../../sharedCommonComponents/components/ConfirmDialog';
import { BestTimes } from '../../components/sudoku/BestTimes';
import { Confetti } from '../../components/sudoku/Confetti';
import { NumberOverview } from '../../components/sudoku/NumberOverview';
import { SudokuGrid } from '../../components/sudoku/SudokuGrid';
import { TimerDisplay } from '../../components/sudoku/TimerDisplay';
import {
    clearCell,
    createGame,
    enterValue,
    getChangedCellIndices,
    getDigitFromKeyboardEvent,
    isGameSolved,
    isGameStarted,
    moveSelection,
    resetGame,
    togglePencilMark,
} from '../../helpers/sudoku/GameHelpers';
import {
    FirstCelebrationCycle,
    getNextCelebrationCycle,
    getVisibleConfettiCycles,
} from '../../helpers/sudoku/AnimationHelpers';
import { storeFinishTime } from '../../helpers/sudoku/FinishTimeHelpers';
import {
    createRunningTimer,
    getElapsedTime,
    resumeTimer,
    stopTimer,
} from '../../helpers/sudoku/TimerHelpers';
import { CelebrationCycleDuration, CenterCellIndex, EmptyValue } from '../../helpers/sudoku/SudokuConstants';

export const SudokuPage = () => {
    const [game, setGame] = useState(() => createGame(Difficulty.Easy));
    const [history, setHistory] = useState<SudokuGame[]>([]);
    const [selectedIndex, setSelectedIndex] = useState(CenterCellIndex);
    const [clickedDigit, setClickedDigit] = useState<number>(EmptyValue);
    const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);
    const [timer, setTimer] = useState(createRunningTimer);
    const [currentFinishedAt, setCurrentFinishedAt] = useState('');
    const [bestTimes, setBestTimes] = useState<FinishTime[]>([]);
    const [celebrationCycle, setCelebrationCycle] = useState<CelebrationCycle>(FirstCelebrationCycle);
    const isStarted = isGameStarted(game);
    const isSolved = isGameSolved(game);
    const isPaused = timer.startTime === null && !isSolved;
    const waveOriginIndex = celebrationCycle.originIndex ?? selectedIndex;
    const canUndo = history.length > 0 && !isPaused && !isSolved;
    const isDialogOpen = pendingAction !== null;
    const highlightedDigit = clickedDigit !== EmptyValue ? clickedDigit : game.cells[selectedIndex].value;

    useEffect(() => {
        if (!isSolved) {
            return;
        }
        const interval = window.setInterval(
            () => setCelebrationCycle(getNextCelebrationCycle),
            CelebrationCycleDuration);
        return () => {
            window.clearInterval(interval);
            setCelebrationCycle(FirstCelebrationCycle);
        };
    }, [isSolved]);

    const selectCell = useCallback((index: number) => {
        if (isSolved || isPaused) {
            return;
        }
        setSelectedIndex(index);
        if (game.cells[index].value !== EmptyValue) {
            setClickedDigit(EmptyValue);
        }
    }, [game, isPaused, isSolved]);

    const toggleClickedDigit = useCallback((digit: number) => {
        setClickedDigit(currentDigit => currentDigit === digit ? EmptyValue : digit);
    }, []);

    const changeGame = useCallback((nextGame: SudokuGame) => {
        if (nextGame === game) {
            return;
        }
        setHistory(currentHistory => [...currentHistory, game]);
        setGame(nextGame);
    }, [game]);

    const undo = useCallback(() => {
        if (!canUndo) {
            return;
        }
        const previousGame = history[history.length - 1];
        const changedIndices = getChangedCellIndices(game, previousGame);
        setGame(previousGame);
        setHistory(history.slice(0, -1));
        if (changedIndices.length === 1) {
            setSelectedIndex(changedIndices[0]);
        }
    }, [canUndo, game, history]);

    const enterDigit = useCallback((digit: number) => {
        const nextGame = enterValue(game, selectedIndex, digit);
        changeGame(nextGame);
        if (isSolved || !isGameSolved(nextGame)) {
            return;
        }
        const finishTime: FinishTime = {
            difficulty: game.difficulty,
            duration: getElapsedTime(timer),
            finishedAt: new Date().toISOString(),
        };
        setTimer(stopTimer);
        setCurrentFinishedAt(finishTime.finishedAt);
        setBestTimes(storeFinishTime(finishTime));
    }, [changeGame, game, isSolved, selectedIndex, timer]);

    const handleKeyDown = useCallback((event: KeyboardEvent) => {
        if (isDialogOpen || isPaused || event.altKey || event.metaKey) {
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
            const nextGame = clearCell(game, selectedIndex);
            changeGame(nextGame);
            return;
        }
        if (event.ctrlKey && !event.shiftKey && event.key.toLowerCase() === 'z') {
            event.preventDefault();
            undo();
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
            const nextGame = togglePencilMark(game, selectedIndex, digit);
            changeGame(nextGame);
            return;
        }
        enterDigit(digit);
        if (!game.cells[selectedIndex].isGiven) {
            setClickedDigit(EmptyValue);
        }
    }, [
        changeGame,
        enterDigit,
        game,
        isDialogOpen,
        isPaused,
        selectCell,
        selectedIndex,
        undo,
    ]);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    const togglePause = () => {
        setTimer(isPaused ? resumeTimer : stopTimer);
    };

    const startNewGame = (difficulty: Difficulty) => {
        const newGame = createGame(difficulty);
        setGame(newGame);
        setHistory([]);
        setTimer(createRunningTimer);
        setSelectedIndex(CenterCellIndex);
        setClickedDigit(EmptyValue);
    };

    const resetCurrentGame = () => {
        const emptyGame = resetGame(game);
        changeGame(emptyGame);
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
                    isPaused={isPaused}
                    animationCycle={celebrationCycle.count}
                    waveOriginIndex={waveOriginIndex}
                    onSelect={selectCell}
                />
                <div className="game-sidebar d-flex gap-3">
                    <div className="d-flex flex-column gap-3 flex-shrink-0">
                        <TimerDisplay timer={timer} />
                        <NumberOverview
                            cells={game.cells}
                            highlightedDigit={highlightedDigit}
                            isDisabled={isPaused}
                            onDigitClick={toggleClickedDigit}
                        />
                    </div>
                    <div className="d-flex flex-column gap-2 flex-grow-1">
                        <Button variant="outline-primary" disabled={isSolved} onClick={togglePause}>
                            {isPaused ? 'Resume' : 'Pause'}
                        </Button>
                        <Button variant="outline-primary" disabled={!canUndo} onClick={undo}>Undo</Button>
                        <Button onClick={() => requestNewGame(game.difficulty)}>New game</Button>
                        <Button variant="outline-secondary" disabled={!isStarted || isSolved} onClick={requestReset}>
                            Reset
                        </Button>
                        {isSolved
                            ? <BestTimes
                                difficulty={game.difficulty}
                                bestTimes={bestTimes}
                                currentFinishedAt={currentFinishedAt}
                            />
                            : <div className="small text-muted">Hold Ctrl for pencil marks</div>}
                    </div>
                </div>
            </div>
            {isSolved
                ? getVisibleConfettiCycles(celebrationCycle).map(count => (
                    <Confetti key={count} />
                ))
                : null}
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
