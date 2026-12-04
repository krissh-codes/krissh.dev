import type { CSSProperties } from 'react';
import classes from './m3-shapes.module.scss';

export type M3ShapeVariant = 'scallop' | 'clover' | 'burst' | 'squircle' | 'arch';

interface M3ShapeProps {
    variant: M3ShapeVariant;
    className?: string;
    style?: CSSProperties;
    spin?: boolean;
}

export function M3Shape({ variant, className, style, spin = false }: M3ShapeProps) {
    const combinedClass = [classes.shape, spin ? classes.shape__spin : '', className].filter(Boolean).join(' ');

    return (
        <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true" className={combinedClass} style={style}>
            {variant === 'scallop' && (
                <path d="M50,4 C56,4 60,11 66,13 C72,15 79,10 84,15 C89,20 84,27 86,33 C88,39 96,43 96,50 C96,57 88,61 86,67 C84,73 89,80 84,85 C79,90 72,85 66,87 C60,89 56,96 50,96 C44,96 40,89 34,87 C28,85 21,90 16,85 C11,80 16,73 14,67 C12,61 4,57 4,50 C4,43 12,39 14,33 C16,27 11,20 16,15 C21,10 28,15 34,13 C40,11 44,4 50,4 Z" />
            )}

            {variant === 'clover' && (
                <path d="M50,10 C65,10 73,22 68,34 C80,29 90,37 90,50 C90,63 80,71 68,66 C73,78 65,90 50,90 C35,90 27,78 32,66 C20,71 10,63 10,50 C10,37 20,29 32,34 C27,22 35,10 50,10 Z" />
            )}

            {variant === 'burst' && (
                <path d="M50,3 L58,19 L76,12 L75,30 L93,34 L83,50 L93,66 L75,70 L76,88 L58,81 L50,97 L42,81 L24,88 L25,70 L7,66 L17,50 L7,34 L25,30 L24,12 L42,19 Z" strokeLinejoin="round" strokeWidth="8" stroke="currentColor" />
            )}

            {variant === 'squircle' && (
                <rect x="14" y="14" width="72" height="72" rx="24" transform="rotate(15 50 50)" />
            )}

            {variant === 'arch' && (
                <path d="M16,88 L16,48 C16,27 31,12 50,12 C69,12 84,27 84,48 L84,88 C84,91.5 81.5,94 78,94 L22,94 C18.5,94 16,91.5 16,88 Z" />
            )}
        </svg>
    );
}

export function SquigglyDivider({ className }: { className?: string }) {
    return (
        <div className={[classes.divider, className].filter(Boolean).join(' ')} aria-hidden="true">
            <svg viewBox="0 0 274 18" fill="none" className={classes.divider__svg}>
                <path
                    d="M4,9 Q11,2 18,9 T32,9 T46,9 T60,9 T74,9 T88,9 T102,9 T116,9 T130,9 T144,9 T158,9 T172,9 T186,9 T200,9 T214,9 T228,9 T242,9 T256,9 T270,9"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                />
            </svg>
        </div>
    );
}
