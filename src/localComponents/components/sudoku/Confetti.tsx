import { useState } from 'react';
import { createConfettiStyles } from '../../helpers/sudoku/AnimationHelpers';

export const Confetti = () => {
    const [confettiStyles] = useState(createConfettiStyles);

    return (
        <div className="confetti" aria-hidden="true">
            {confettiStyles.map((style, index) => (<span key={index} style={style} />))}
        </div>
    );
};
