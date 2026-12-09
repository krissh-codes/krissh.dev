import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import classes from './glass-button.module.scss';

interface GlassButtonBaseProps {
    children: ReactNode;
    size?: 'sm' | 'md';
    tone?: 'default' | 'subtle';
    className?: string;
}

type GlassButtonAsButton = GlassButtonBaseProps &
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof GlassButtonBaseProps> & {
        href?: undefined;
    };

type GlassButtonAsAnchor = GlassButtonBaseProps &
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof GlassButtonBaseProps> & {
        href: string;
    };

export type GlassButtonProps = GlassButtonAsButton | GlassButtonAsAnchor;

function getGlassButtonClassName(size: 'sm' | 'md' = 'md', tone: 'default' | 'subtle' = 'default', className?: string) {
    const sizeClass = size === 'sm' ? classes.glass_button__sm : classes.glass_button__md;
    const toneClass = tone === 'subtle' ? classes.glass_button__subtle : undefined;
    return [classes.glass_button, sizeClass, toneClass, className].filter(Boolean).join(' ');
}

export function GlassButton(props: GlassButtonProps) {
    if (props.href !== undefined) {
        const { children, size, tone, className, href, target, rel, ...anchorRest } = props;
        const classNames = getGlassButtonClassName(size, tone, className);
        const resolvedRel = rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined);

        return (
            <a href={href} target={target} rel={resolvedRel} className={classNames} {...anchorRest}>
                {children}
            </a>
        );
    }

    const { children, size, tone, className, type = 'button', ...buttonRest } = props;
    const classNames = getGlassButtonClassName(size, tone, className);

    return (
        <button type={type} className={classNames} {...buttonRest}>
            {children}
        </button>
    );
}
