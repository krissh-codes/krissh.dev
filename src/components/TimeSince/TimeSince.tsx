import { WithTooltip } from '../WithTooltip';
import classes from './time-since.module.scss';

interface TimeSinceProps {
    date: Date;
    tooltip?: boolean;
}

export function TimeSince({ date, tooltip }: TimeSinceProps) {
    const currentDate = new Date();
    let years = currentDate.getFullYear() - date.getFullYear();
    let months = currentDate.getMonth() - date.getMonth();

    if (months < 0) {
        years -= 1;
        months += 12;
    }

    const monthsDecimal = Math.round((months / 12) * 10);
    const label = `${monthsDecimal > 0 ? `${years}.${monthsDecimal}` : years} years`;
    const timeElement = <time className={tooltip ? classes.trigger : undefined}>{label}</time>;

    if (!tooltip) {
        return timeElement;
    }

    return (
        <WithTooltip tooltipText={`Since ${date.getFullYear()}`} arrow>
            {timeElement}
        </WithTooltip>
    );
}
