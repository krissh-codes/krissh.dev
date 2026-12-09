import { useEffect, useState } from 'react';
import { LuMonitor, LuMoon, LuSun } from 'react-icons/lu';
import { applyColorScheme, BrowserThemeSettings, type ColorSchemePreference, getStoredColorScheme, getSystemColorScheme } from '@utils/client';
import classes from './navbar.module.scss';

const SCHEME_CYCLE: ColorSchemePreference[] = ['system', 'light', 'dark'];

export function ThemeSwitcher() {
    const [scheme, setScheme] = useState<ColorSchemePreference>(() => getStoredColorScheme());
    const [systemScheme, setSystemScheme] = useState<'light' | 'dark'>(() => getSystemColorScheme());

    useEffect(() => {
        return BrowserThemeSettings.onThemeChange(() => {
            setScheme(getStoredColorScheme());
            setSystemScheme(getSystemColorScheme());
        });
    }, []);

    const nextScheme = SCHEME_CYCLE[(SCHEME_CYCLE.indexOf(scheme) + 1) % SCHEME_CYCLE.length];

    const getLabel = (value: ColorSchemePreference) => {
        if (value === 'system') return `System (${systemScheme})`;
        return value === 'light' ? 'Light' : 'Dark';
    };

    const currentLabel = getLabel(scheme);
    const nextLabel = getLabel(nextScheme);

    const handleToggle = () => {
        setScheme(nextScheme);
        applyColorScheme(nextScheme);
    };

    const icon = scheme === 'system' ? <LuMonitor aria-hidden="true" /> : scheme === 'light' ? <LuSun aria-hidden="true" /> : <LuMoon aria-hidden="true" />;

    return (
        <div className={classes.theme_switcher}>
            <button type="button" className={classes.theme_trigger} aria-label={`Color scheme: ${currentLabel}. Switch to ${nextLabel}.`} onClick={handleToggle}>
                {icon}
            </button>
            <span className={classes.theme_tooltip} aria-hidden="true">
                {currentLabel}
            </span>
        </div>
    );
}
