import type { ButtonHTMLAttributes, DetailedHTMLProps, MouseEventHandler, ReactNode } from 'react';
import classes from './button.module.scss';

export function Button({ onClick, link, children, variant, tone = 'outline', target, type, disabled, specialIcon, className }: ButtonProps) {
    const toneClass = tone === 'on-band' ? classes.button__on_band : '';
    const sizeClass = variant === 'sm' ? classes.button__small : classes.button__medium;
    const classesName = [classes.button, sizeClass, toneClass, className].filter(Boolean).join(' ');

    if (link) {
        return (
            <a
                href={link}
                target={target ? `_${target}` : undefined}
                rel={target === 'blank' ? 'noopener noreferrer' : undefined}
                className={classesName}
                aria-disabled={disabled}
            >
                {specialIcon && <span className={classes.button__specialIcon}>{specialIcon}</span>}
                {children}
            </a>
        );
    }

    return (
        <button className={classesName} onClick={onClick} type={type ?? 'button'} disabled={disabled}>
            {specialIcon && <span className={classes.button__specialIcon}>{specialIcon}</span>}
            {children}
        </button>
    );
}

interface ButtonProps extends DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> {
    link?: string;
    variant?: 'sm' | 'md';
    tone?: 'outline' | 'on-band';
    target?: 'self' | 'blank';
    children: ReactNode;
    specialIcon?: ReactNode;
    onClick?: MouseEventHandler<HTMLButtonElement>;
}
