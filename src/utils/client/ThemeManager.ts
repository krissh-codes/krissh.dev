export type ColorSchemePreference = 'system' | 'light' | 'dark';
export type ResolvedColorScheme = 'light' | 'dark';

const SCHEME_STORAGE_KEY = 'color-scheme';

function readStorage(key: string): string | null {
    try {
        return window.localStorage.getItem(key);
    } catch {
        return null;
    }
}

function writeStorage(key: string, value: string | null) {
    try {
        if (value === null) {
            window.localStorage.removeItem(key);
        } else {
            window.localStorage.setItem(key, value);
        }
    } catch {
        // Ignore storage errors when site data is restricted
    }
}

export function getSystemColorScheme(): ResolvedColorScheme {
    if (typeof window === 'undefined') return 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getStoredColorScheme(): ColorSchemePreference {
    if (typeof window === 'undefined') return 'system';
    const stored = readStorage(SCHEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
    return 'system';
}

export function getResolvedColorScheme(): ResolvedColorScheme {
    const preference = getStoredColorScheme();
    return preference === 'system' ? getSystemColorScheme() : preference;
}

export function applyColorScheme(preference: ColorSchemePreference) {
    if (typeof document === 'undefined') return;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    const content = preference === 'system' ? 'light dark' : preference;
    if (meta) {
        meta.content = content;
    }
    document.documentElement.style.colorScheme = content;
    writeStorage(SCHEME_STORAGE_KEY, preference === 'system' ? null : preference);
    window.dispatchEvent(new CustomEvent('krissh:theme-change'));
}
