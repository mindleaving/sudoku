import type { GameTimer } from '../../types/frontendTypes';

export const createRunningTimer = (): GameTimer => ({ accumulatedTime: 0, startTime: Date.now() });

export const getElapsedTime = (timer: GameTimer) => {
    if (timer.startTime === null) {
        return timer.accumulatedTime;
    }
    return timer.accumulatedTime + Math.max(0, Date.now() - timer.startTime);
};

export const stopTimer = (timer: GameTimer): GameTimer => ({
    accumulatedTime: getElapsedTime(timer),
    startTime: null,
});

export const resumeTimer = (timer: GameTimer): GameTimer => ({ ...timer, startTime: Date.now() });

export const formatDuration = (duration: number) => {
    const totalSeconds = Math.floor(duration / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor(totalSeconds / 60) % 60;
    const seconds = `${totalSeconds % 60}`.padStart(2, '0');
    if (hours > 0) {
        return `${hours}:${`${minutes}`.padStart(2, '0')}:${seconds}`;
    }
    return `${minutes}:${seconds}`;
};
