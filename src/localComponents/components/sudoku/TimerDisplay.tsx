import { useEffect, useState } from 'react';
import type { GameTimer } from '../../types/frontendTypes';
import { formatDuration, getElapsedTime } from '../../helpers/sudoku/TimerHelpers';

interface TimerDisplayProps {
    timer: GameTimer;
}

export const TimerDisplay = (props: TimerDisplayProps) => {
    const { timer } = props;
    const [, setTickCount] = useState(0);

    useEffect(() => {
        if (timer.startTime === null) {
            return;
        }
        const interval = window.setInterval(() => setTickCount(tickCount => tickCount + 1), 200);
        return () => window.clearInterval(interval);
    }, [timer]);

    return (
        <span role="timer" aria-label="Elapsed time" className="fs-1 lh-1 text-center font-monospace">
            {formatDuration(getElapsedTime(timer))}
        </span>
    );
};
