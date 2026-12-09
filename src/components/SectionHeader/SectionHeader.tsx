import type { ReactNode } from 'react';
import { SlideUp } from '@animations';
import classes from './section-header.module.scss';

export interface SectionHeaderProps {
    eyebrow: string;
    title: string;
    icon: ReactNode;
    onBand?: boolean;
    noMargin?: boolean;
    distance?: string;
    children?: ReactNode;
}

export function SectionHeader({ eyebrow, title, icon, onBand = false, noMargin = false, distance = onBand ? '1.8rem' : '2rem', children }: SectionHeaderProps) {
    return (
        <SlideUp distance={distance}>
            <header className={classes.header} data-on-band={onBand || undefined} data-no-margin={noMargin || undefined}>
                <p className={classes.header__eyebrow}>
                    <span className={classes.header__icon} aria-hidden="true">
                        {icon}
                    </span>
                    <span>{eyebrow}</span>
                </p>
                <h2 className={classes.header__title}>{title}</h2>
                {children}
            </header>
        </SlideUp>
    );
}
