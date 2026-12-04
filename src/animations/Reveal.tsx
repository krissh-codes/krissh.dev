import { type CSSProperties, type ElementType, type ReactNode } from 'react';
import { prefersReducedMotion, useReveal } from './useReveal';
import classes from './reveal.module.scss';

export type RevealVariant = 'up' | 'down' | 'fade' | 'scale' | 'left' | 'right';

export interface RevealProps {
    children?: ReactNode;
    variant?: RevealVariant;
    distance?: string;
    scaleFrom?: number;
    delay?: number;
    duration?: number;
    as?: ElementType;
    immediate?: boolean;
    revealed?: boolean;
    threshold?: number;
    rootMargin?: string;
    className?: string;
    style?: CSSProperties;
    'aria-hidden'?: boolean | 'true' | 'false';
    'data-orientation'?: 'landscape' | 'portrait';
}

function getRevealOffset(variant: RevealVariant, distance: string): { x: string; y: string; scale: number } {
    switch (variant) {
        case 'up':
            return { x: '0', y: distance, scale: 1 };
        case 'down':
            return { x: '0', y: `-${distance}`, scale: 1 };
        case 'left':
            return { x: distance, y: '0', scale: 1 };
        case 'right':
            return { x: `-${distance}`, y: '0', scale: 1 };
        case 'scale':
            return { x: '0', y: distance, scale: 0.93 };
        case 'fade':
        default:
            return { x: '0', y: '0', scale: 1 };
    }
}

export function Reveal({
    children,
    variant = 'up',
    distance = '2.4rem',
    scaleFrom,
    delay = 0,
    duration = 620,
    as: Component = 'div',
    immediate = false,
    revealed,
    threshold = 0.01,
    rootMargin,
    className,
    style,
    'aria-hidden': ariaHidden,
    'data-orientation': dataOrientation
}: RevealProps) {
    const isControlled = revealed !== undefined;
    const [ref, observedRevealed] = useReveal<HTMLElement>({
        immediate: isControlled ? true : immediate,
        threshold,
        rootMargin
    });

    const isRevealed = isControlled ? revealed || prefersReducedMotion() : observedRevealed;
    const offset = getRevealOffset(variant, distance);
    const resolvedScale = scaleFrom ?? offset.scale;

    const revealVars = {
        '--reveal-x': offset.x,
        '--reveal-y': offset.y,
        '--reveal-scale': resolvedScale,
        '--reveal-delay': `${delay}ms`,
        '--reveal-duration': `${duration}ms`
    } as CSSProperties;

    return (
        <Component
            ref={isControlled ? undefined : ref}
            className={[classes.reveal, className].filter(Boolean).join(' ')}
            data-revealed={isRevealed}
            data-orientation={dataOrientation}
            style={{ ...revealVars, ...style }}
            aria-hidden={ariaHidden}
        >
            {children}
        </Component>
    );
}
