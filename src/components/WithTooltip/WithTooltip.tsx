import type { ReactNode } from 'react';
import classes from './with-tooltip.module.scss';

export interface WithTooltipProps {
    tooltipText?: string;
    placement?: 'top' | 'bottom';
    align?: 'center' | 'end';
    arrow?: boolean;
    className?: string;
    children: ReactNode;
}

export function WithTooltip({ tooltipText, placement = 'top', align = 'center', arrow = false, className, children }: WithTooltipProps) {
    if (!tooltipText) {
        return <>{children}</>;
    }

    return (
        <span className={[classes.withTooltip, className].filter(Boolean).join(' ')}>
            {children}
            <span className={classes.tooltip} data-placement={placement} data-align={align} data-arrow={arrow || undefined} aria-hidden="true">
                {tooltipText}
            </span>
        </span>
    );
}
