import type { ButtonHTMLAttributes, DetailedHTMLProps, MouseEventHandler, ReactNode } from 'react';
import classes from './button.module.scss';

export function Button({ onClick, link, children, variant, target, type, disabled, specialIcon, className }: ButtonProps) {
    const sizeClass = variant === 'sm' ? classes.button__small : classes.button__medium;
    const classesName = [classes.button, sizeClass, className].filter(Boolean).join(' ');
    const content = (
        <>
            {specialIcon && <span className={classes.button__specialIcon}>{specialIcon}</span>}
            {children}
        </>
    );

    if (link) {
        return (
            <a href={link} target={target ? `_${target}` : undefined} rel={target === 'blank' ? 'noopener noreferrer' : undefined} className={classesName} aria-disabled={disabled}>
                {content}
            </a>
        );
    }

    return (
        <button className={classesName} onClick={onClick} type={type ?? 'button'} disabled={disabled}>
            {content}
        </button>
    );
}

interface ButtonProps extends DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> {
    link?: string;
    variant?: 'sm' | 'md';
    tone?: 'outline';
    target?: 'self' | 'blank';
    children: ReactNode;
    specialIcon?: ReactNode;
    onClick?: MouseEventHandler<HTMLButtonElement>;
}
