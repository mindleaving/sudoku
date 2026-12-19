import { useEffect, useRef } from 'react';
import { createFireworks, drawFireworks } from '../../helpers/sudoku/FireworksHelpers';
import { FireworksDuration } from '../../helpers/sudoku/SudokuConstants';

export const Fireworks = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext('2d');
        const isMotionReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!canvas || !context || isMotionReduced) {
            return;
        }
        const fireworks = createFireworks();
        const startTime = performance.now();
        let animationFrame = 0;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth * window.devicePixelRatio;
            canvas.height = window.innerHeight * window.devicePixelRatio;
            context.scale(window.devicePixelRatio, window.devicePixelRatio);
        };

        const drawFrame = () => {
            const time = (performance.now() - startTime) / 1000;
            drawFireworks(context, fireworks, time, window.innerWidth, window.innerHeight);
            if (time < FireworksDuration) {
                animationFrame = requestAnimationFrame(drawFrame);
            }
        };

        resizeCanvas();
        drawFrame();
        window.addEventListener('resize', resizeCanvas);
        return () => {
            cancelAnimationFrame(animationFrame);
            window.removeEventListener('resize', resizeCanvas);
        };
    }, []);

    return (
        <>
            <div className="fireworks-backdrop" aria-hidden="true" />
            <canvas ref={canvasRef} className="fireworks" aria-hidden="true" />
        </>
    );
};
