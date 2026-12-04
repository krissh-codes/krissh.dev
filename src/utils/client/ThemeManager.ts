export type ColorSchemePreference = 'system' | 'light' | 'dark';
export type ResolvedColorScheme = 'light' | 'dark';
export type AccentTheme = 'violet' | 'ocean' | 'emerald' | 'sunset' | 'rose';

export interface AccentOption {
    id: AccentTheme;
    label: string;
    swatch: string;
    swatchEnd: string;
}

export const ACCENT_THEMES: AccentOption[] = [
    { id: 'violet', label: 'Violet', swatch: '#6d28d9', swatchEnd: '#8b5cf6' },
    { id: 'ocean', label: 'Ocean', swatch: '#1d4ed8', swatchEnd: '#3b82f6' },
    { id: 'emerald', label: 'Emerald', swatch: '#047857', swatchEnd: '#10b981' },
    { id: 'sunset', label: 'Sunset', swatch: '#c2410c', swatchEnd: '#f97316' },
    { id: 'rose', label: 'Rose', swatch: '#be123c', swatchEnd: '#f43f5e' }
];

const SCHEME_STORAGE_KEY = 'color-scheme';
const ACCENT_STORAGE_KEY = 'theme-accent';
const DEFAULT_ACCENT: AccentTheme = 'violet';

const VALID_ACCENTS = new Set<AccentTheme>(ACCENT_THEMES.map(theme => theme.id));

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

export function getStoredAccentTheme(): AccentTheme {
    if (typeof window === 'undefined') return DEFAULT_ACCENT;
    const stored = readStorage(ACCENT_STORAGE_KEY) as AccentTheme | null;
    return stored && VALID_ACCENTS.has(stored) ? stored : DEFAULT_ACCENT;
}

export function applyAccentTheme(accent: AccentTheme) {
    if (typeof document === 'undefined') return;
    document.documentElement.dataset.accent = accent;
    writeStorage(ACCENT_STORAGE_KEY, accent);
    window.dispatchEvent(new CustomEvent('krissh:theme-change'));
}
