import { useEffect, useId, useRef, useState } from 'react';
import { LuCheck, LuMonitor, LuMoon, LuPalette, LuSun } from 'react-icons/lu';
import {
    ACCENT_THEMES,
    type AccentTheme,
    applyAccentTheme,
    applyColorScheme,
    type ColorSchemePreference,
    getStoredAccentTheme,
    getStoredColorScheme,
    getSystemColorScheme
} from '@utils/client';
import classes from './navbar.module.scss';

export function ThemeSwitcher() {
    const [isOpen, setIsOpen] = useState(false);
    const [scheme, setScheme] = useState<ColorSchemePreference>(() => getStoredColorScheme());
    const [systemScheme, setSystemScheme] = useState<'light' | 'dark'>(() => getSystemColorScheme());
    const [accent, setAccent] = useState<AccentTheme>(() => getStoredAccentTheme());

    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const panelId = useId();

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const onMediaChange = () => setSystemScheme(getSystemColorScheme());
        const onStorageOrTheme = () => {
            setScheme(getStoredColorScheme());
            setAccent(getStoredAccentTheme());
        };

        mediaQuery.addEventListener('change', onMediaChange);
        window.addEventListener('storage', onStorageOrTheme);
        window.addEventListener('krissh:theme-change', onStorageOrTheme);

        return () => {
            mediaQuery.removeEventListener('change', onMediaChange);
            window.removeEventListener('storage', onStorageOrTheme);
            window.removeEventListener('krissh:theme-change', onStorageOrTheme);
        };
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        const onPointerDown = (event: PointerEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
                triggerRef.current?.focus();
            }
        };

        window.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('keydown', onKeyDown);

        return () => {
            window.removeEventListener('pointerdown', onPointerDown);
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [isOpen]);

    const handleSchemeChange = (nextScheme: ColorSchemePreference) => {
        setScheme(nextScheme);
        applyColorScheme(nextScheme);
    };

    const handleAccentChange = (nextAccent: AccentTheme) => {
        setAccent(nextAccent);
        applyAccentTheme(nextAccent);
    };

    const resolvedScheme = scheme === 'system' ? systemScheme : scheme;

    return (
        <div className={classes.theme_switcher} ref={containerRef}>
            <button
                ref={triggerRef}
                type="button"
                className={classes.theme_trigger}
                aria-label="Theme options"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setIsOpen(prev => !prev)}
            >
                <span className={classes.theme_trigger__dot} aria-hidden="true" />
                <LuPalette aria-hidden="true" />
                <span className={classes.theme_trigger__mode} aria-hidden="true">
                    {resolvedScheme === 'dark' ? <LuMoon size={13} /> : <LuSun size={13} />}
                </span>
            </button>

            {isOpen && (
                <div id={panelId} className={classes.theme_popover} role="region" aria-label="Appearance and theme settings">
                    <div className={classes.theme_popover__group}>
                        <span className={classes.theme_popover__label}>Accent</span>
                        <div className={classes.swatch_row} role="group" aria-label="Accent color">
                            {ACCENT_THEMES.map(option => {
                                const isActive = accent === option.id;
                                return (
                                    <button
                                        key={option.id}
                                        type="button"
                                        className={classes.swatch_btn}
                                        style={{ backgroundColor: option.swatchEnd }}
                                        aria-label={`${option.label} accent`}
                                        aria-pressed={isActive}
                                        onClick={() => handleAccentChange(option.id)}
                                    >
                                        {isActive && <LuCheck aria-hidden="true" />}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className={classes.theme_popover__divider} />

                    <div className={classes.theme_popover__group}>
                        <span className={classes.theme_popover__label}>Appearance</span>
                        <div className={classes.scheme_row} role="group" aria-label="Color scheme">
                            <button
                                type="button"
                                className={classes.scheme_btn}
                                aria-pressed={scheme === 'system'}
                                onClick={() => handleSchemeChange('system')}
                            >
                                <LuMonitor aria-hidden="true" />
                                <span>System ({systemScheme})</span>
                            </button>
                            <button
                                type="button"
                                className={classes.scheme_btn}
                                aria-pressed={scheme === 'light'}
                                onClick={() => handleSchemeChange('light')}
                            >
                                <LuSun aria-hidden="true" />
                                <span>Light</span>
                            </button>
                            <button
                                type="button"
                                className={classes.scheme_btn}
                                aria-pressed={scheme === 'dark'}
                                onClick={() => handleSchemeChange('dark')}
                            >
                                <LuMoon aria-hidden="true" />
                                <span>Dark</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
