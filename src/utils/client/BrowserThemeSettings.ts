import { getResolvedColorScheme } from './ThemeManager';

export enum ThemeMode {
    LIGHT = 'light',
    DARK = 'dark'
}

export class BrowserThemeSettings {
    private static readonly PREFERS_DARK = '(prefers-color-scheme: dark)';

    public static getCurrentThemeMode(): ThemeMode {
        return getResolvedColorScheme() === 'dark' ? ThemeMode.DARK : ThemeMode.LIGHT;
    }

    public static onThemeChange(callback: (themeMode: ThemeMode) => void): () => void {
        if (typeof window === 'undefined') return () => {};

        const mediaQuery = window.matchMedia(BrowserThemeSettings.PREFERS_DARK);
        const notify = () => callback(BrowserThemeSettings.getCurrentThemeMode());

        mediaQuery.addEventListener('change', notify);
        window.addEventListener('krissh:theme-change', notify);
        window.addEventListener('storage', notify);

        return () => {
            mediaQuery.removeEventListener('change', notify);
            window.removeEventListener('krissh:theme-change', notify);
            window.removeEventListener('storage', notify);
        };
    }
}
