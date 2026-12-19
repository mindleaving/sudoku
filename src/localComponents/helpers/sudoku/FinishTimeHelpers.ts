import type { FinishTime } from '../../types/frontendTypes';
import { Difficulty } from '../../types/frontendEnums';
import { BestTimesCount, FinishTimesStorageKey } from './SudokuConstants';

const isFinishTime = (item: unknown): item is FinishTime => {
    const finishTime = item as FinishTime | null;
    return typeof finishTime === 'object'
        && finishTime !== null
        && Object.values(Difficulty).includes(finishTime.difficulty)
        && Number.isFinite(finishTime.duration)
        && typeof finishTime.finishedAt === 'string';
};

const loadFinishTimes = (): FinishTime[] => {
    try {
        const json = localStorage.getItem(FinishTimesStorageKey);
        const items: unknown = JSON.parse(json ?? '[]');
        return Array.isArray(items) ? items.filter(isFinishTime) : [];
    } catch {
        return [];
    }
};

const saveFinishTimes = (finishTimes: FinishTime[]) => {
    try {
        const json = JSON.stringify(finishTimes);
        localStorage.setItem(FinishTimesStorageKey, json);
    } catch (error) {
        console.warn('Finish time could not be stored', error);
    }
};

export const storeFinishTime = (finishTime: FinishTime) => {
    const finishTimes = [...loadFinishTimes(), finishTime];
    saveFinishTimes(finishTimes);
    return finishTimes
        .filter(otherFinishTime => otherFinishTime.difficulty === finishTime.difficulty)
        .sort((a, b) => a.duration - b.duration)
        .slice(0, BestTimesCount);
};

export const formatLocalIsoDate = (timestamp: string) => {
    const date = new Date(timestamp);
    const month = `${date.getMonth() + 1}`.padStart(2, '0');
    const day = `${date.getDate()}`.padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
};
