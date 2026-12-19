import type { Firework, FireworkSpark } from '../../types/frontendTypes';
import { getRandomNumber } from './AnimationHelpers';
import { FinaleFireworkCount, FireworkCount, SparkCount } from './SudokuConstants';

const RiseDuration = 0.7;
const FinaleTime = 5.6;
const Drag = 2.2;
const Gravity = 0.11;
const TrailDuration = 0.09;

const createSpark = (hue: number, isRing: boolean): FireworkSpark => ({
    angle: getRandomNumber(0, Math.PI * 2),
    speed: isRing ? getRandomNumber(0.62, 0.68) : getRandomNumber(0.05, 0.75),
    lifetime: getRandomNumber(1.1, 2),
    hue: hue + getRandomNumber(-20, 20),
});

const createFirework = (launchTime: number): Firework => {
    const hue = getRandomNumber(0, 360);
    const secondaryHue = hue + getRandomNumber(60, 180);
    const sparks = Array.from({ length: SparkCount }, (_, index) => {
        const isRing = index % 3 === 0;
        return createSpark(isRing ? secondaryHue : hue, isRing);
    });
    return {
        launchTime,
        horizontalPosition: getRandomNumber(0.1, 0.9),
        burstHeight: getRandomNumber(0.12, 0.55),
        hue,
        sparks,
    };
};

export const createFireworks = () => {
    const fireworks = Array.from({ length: FireworkCount }, (_, index) =>
        createFirework(0.2 + index * 0.32 + getRandomNumber(0, 0.15)));
    const finale = Array.from({ length: FinaleFireworkCount }, () =>
        createFirework(FinaleTime + getRandomNumber(0, 0.4)));
    return [...fireworks, ...finale];
};

const getSparkPosition = (spark: FireworkSpark, age: number, size: number) => {
    const distance = spark.speed * (1 - Math.exp(-Drag * age)) / Drag * size;
    return {
        x: Math.cos(spark.angle) * distance,
        y: Math.sin(spark.angle) * distance + Gravity * age * age * size,
    };
};

const drawRocket = (
    context: CanvasRenderingContext2D,
    firework: Firework,
    age: number,
    width: number,
    height: number,
) => {
    const progress = age / RiseDuration;
    const easedProgress = 1 - (1 - progress) ** 2;
    const x = firework.horizontalPosition * width;
    const y = height - easedProgress * (1 - firework.burstHeight) * height;
    context.globalAlpha = 1;
    context.strokeStyle = `hsl(${firework.hue} 100% 80%)`;
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x, y + 45 * (1 - progress) + 5);
    context.stroke();
};

const drawFlash = (
    context: CanvasRenderingContext2D,
    firework: Firework,
    age: number,
    size: number,
) => {
    const radius = size * 0.22;
    const gradient = context.createRadialGradient(0, 0, 0, 0, 0, radius);
    gradient.addColorStop(0, `hsl(${firework.hue} 100% 92%)`);
    gradient.addColorStop(1, `hsl(${firework.hue} 100% 60% / 0)`);
    context.globalAlpha = Math.max(0, 1 - age / 0.3) * 0.7;
    context.fillStyle = gradient;
    context.fillRect(-radius, -radius, radius * 2, radius * 2);
};

const drawSparks = (
    context: CanvasRenderingContext2D,
    firework: Firework,
    age: number,
    size: number,
) => {
    for (const spark of firework.sparks) {
        if (age >= spark.lifetime) {
            continue;
        }
        const position = getSparkPosition(spark, age, size);
        const tail = getSparkPosition(spark, Math.max(0, age - TrailDuration), size);
        const remainingLife = 1 - age / spark.lifetime;
        context.globalAlpha = Math.min(1, remainingLife * 2);
        context.strokeStyle = `hsl(${spark.hue} 100% ${55 + remainingLife * 25}%)`;
        context.lineWidth = 1.5 + remainingLife * 2.5;
        context.beginPath();
        context.moveTo(tail.x, tail.y);
        context.lineTo(position.x, position.y);
        context.stroke();
    }
};

export const drawFireworks = (
    context: CanvasRenderingContext2D,
    fireworks: Firework[],
    time: number,
    width: number,
    height: number,
) => {
    const size = Math.max(Math.min(width, height), 500);
    context.clearRect(0, 0, width, height);
    context.lineCap = 'round';
    for (const firework of fireworks) {
        const age = time - firework.launchTime;
        if (age < 0) {
            continue;
        }
        if (age < RiseDuration) {
            drawRocket(context, firework, age, width, height);
            continue;
        }
        const burstAge = age - RiseDuration;
        context.save();
        context.translate(firework.horizontalPosition * width, firework.burstHeight * height);
        drawFlash(context, firework, burstAge, size);
        drawSparks(context, firework, burstAge, size);
        context.restore();
    }
};
