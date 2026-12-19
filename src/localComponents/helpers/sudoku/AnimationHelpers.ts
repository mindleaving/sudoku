import type { CSSProperties } from 'react';
import { ConfettiCount } from './SudokuConstants';
import { getColumn, getRow } from './GridHelpers';

export const getRandomNumber = (minimum: number, maximum: number) => minimum + Math.random() * (maximum - minimum);

export const getWaveStyle = (index: number, originIndex: number) => {
    const distance = Math.hypot(
        getRow(index) - getRow(originIndex),
        getColumn(index) - getColumn(originIndex));
    const diagonal = getRow(index) + getColumn(index);
    return {
        '--wave-delay': `${Math.round(distance * 90)}ms`,
        '--sweep-delay': `${1300 + diagonal * 90}ms`,
        '--sweep-hue': diagonal * 22,
    } as CSSProperties;
};

export const createConfettiStyles = () =>
    Array.from({ length: ConfettiCount }, () => ({
        '--confetti-x': `${getRandomNumber(-48, 48)}vw`,
        '--confetti-rise': `${getRandomNumber(-55, -15)}vh`,
        '--confetti-rotation': `${getRandomNumber(-1080, 1080)}deg`,
        '--confetti-color': `hsl(${getRandomNumber(0, 360)} 85% 60%)`,
        '--confetti-delay': `${getRandomNumber(500, 1100)}ms`,
        '--confetti-duration': `${getRandomNumber(2200, 3800)}ms`,
    } as CSSProperties));
