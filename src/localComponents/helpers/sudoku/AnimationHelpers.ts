import type { CSSProperties } from 'react';
import type { CelebrationCycle } from '../../types/frontendTypes';
import { CellCount, ConfettiCount, ConfettiMaximumDelay, ConfettiMaximumDuration } from './SudokuConstants';
import { getColumn, getRow } from './GridHelpers';

const getRandomNumber = (minimum: number, maximum: number) => minimum + Math.random() * (maximum - minimum);

export const getWaveStyle = (index: number, originIndex: number) => {
    const distance = Math.hypot(
        getRow(index) - getRow(originIndex),
        getColumn(index) - getColumn(originIndex));
    return { '--wave-delay': `${Math.round(distance * 90)}ms` } as CSSProperties;
};

export const FirstCelebrationCycle: CelebrationCycle = { count: 0, originIndex: null };

export const getNextCelebrationCycle = (cycle: CelebrationCycle): CelebrationCycle => ({
    count: cycle.count + 1,
    originIndex: Math.floor(Math.random() * CellCount),
});

export const getVisibleConfettiCycles = (cycle: CelebrationCycle) =>
    [cycle.count - 1, cycle.count].filter(count => count >= 0);

export const createConfettiStyles = () =>
    Array.from({ length: ConfettiCount }, () => ({
        '--confetti-x': `${getRandomNumber(-48, 48)}vw`,
        '--confetti-rise': `${getRandomNumber(-55, -15)}vh`,
        '--confetti-rotation': `${getRandomNumber(-1080, 1080)}deg`,
        '--confetti-color': `hsl(${getRandomNumber(0, 360)} 85% 60%)`,
        '--confetti-delay': `${getRandomNumber(500, ConfettiMaximumDelay)}ms`,
        '--confetti-duration': `${getRandomNumber(2200, ConfettiMaximumDuration)}ms`,
    } as CSSProperties));
