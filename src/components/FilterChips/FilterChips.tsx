import type { ReactNode } from 'react';
import classes from './filter-chips.module.scss';

export interface FilterChipItem<T extends string = string> {
    id: T;
    label: string;
    icon?: ReactNode;
}

export interface FilterChipsProps<T extends string = string> {
    items: readonly FilterChipItem<T>[];
    selectedId: T;
    onSelect: (id: T) => void;
    ariaLabel: string;
    className?: string;
}

export function FilterChips<T extends string = string>({ items, selectedId, onSelect, ariaLabel, className }: FilterChipsProps<T>) {
    return (
        <div className={[classes.filter_chips, className].filter(Boolean).join(' ')} role="group" aria-label={ariaLabel}>
            {items.map(item => (
                <button
                    key={item.id}
                    type="button"
                    className={classes.filter_chips__chip}
                    aria-pressed={selectedId === item.id}
                    onClick={() => onSelect(item.id)}
                >
                    {item.icon}
                    <span>{item.label}</span>
                </button>
            ))}
        </div>
    );
}
