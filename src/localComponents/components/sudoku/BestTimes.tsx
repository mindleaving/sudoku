import { Table } from 'react-bootstrap';
import type { FinishTime } from '../../types/frontendTypes';
import type { Difficulty } from '../../types/frontendEnums';
import { formatLocalIsoDate } from '../../helpers/sudoku/FinishTimeHelpers';
import { formatDuration } from '../../helpers/sudoku/TimerHelpers';

interface BestTimesProps {
    difficulty: Difficulty;
    bestTimes: FinishTime[];
    currentFinishedAt: string;
}

export const BestTimes = (props: BestTimesProps) => {
    const { difficulty, bestTimes, currentFinishedAt } = props;
    const isNewBestTime = bestTimes[0]?.finishedAt === currentFinishedAt;

    return (
        <section aria-label="Best times">
            <h2 className="h6 mb-1">Best times ({difficulty})</h2>
            {isNewBestTime ? <div className="small text-success fw-bold">New best time!</div> : null}
            <Table size="sm" className="small mb-0">
                <tbody>
                    {bestTimes.map((finishTime, index) => (
                        <tr
                            key={finishTime.finishedAt}
                            className={finishTime.finishedAt === currentFinishedAt ? 'table-success fw-bold' : ''}
                        >
                            <td>{index + 1}.</td>
                            <td className="font-monospace">{formatDuration(finishTime.duration)}</td>
                            <td className="text-end">{formatLocalIsoDate(finishTime.finishedAt)}</td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </section>
    );
};
