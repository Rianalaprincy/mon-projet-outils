import { describe, it, expect } from 'vitest';
import {
  translations,
  detectLanguage,
  translate,
  nextTheme,
  themeIcon,
  DEFAULT_THEME,
} from '../js/i18n.js';

describe('detectLanguage', () => {
  it('prefers a saved language over browser detection', () => {
    expect(detectLanguage('en', 'fr-FR')).toBe('en');
    expect(detectLanguage('fr', 'en-US')).toBe('fr');
  });

  it('falls back to French when the browser language starts with fr', () => {
    expect(detectLanguage(null, 'fr-FR')).toBe('fr');
    expect(detectLanguage(undefined, 'fr')).toBe('fr');
  });

  it('defaults to English for any other browser language', () => {
    expect(detectLanguage(null, 'en-US')).toBe('en');
    expect(detectLanguage(null, 'de-DE')).toBe('en');
  });

  it('defaults to English when nothing is provided', () => {
    expect(detectLanguage(null, undefined)).toBe('en');
    expect(detectLanguage(null, '')).toBe('en');
  });
});

describe('translate', () => {
  it('returns the localized string for a known key', () => {
    expect(translate('en', 'badge_avail')).toBe('Available');
    expect(translate('fr', 'badge_avail')).toBe('Disponible');
  });

  it('returns undefined for an unknown language', () => {
    expect(translate('es', 'badge_avail')).toBeUndefined();
  });

  it('returns undefined for an unknown key', () => {
    expect(translate('en', 'does_not_exist')).toBeUndefined();
  });
});

describe('translations data', () => {
  it('has matching keys for fr and en', () => {
    const frKeys = Object.keys(translations.fr).sort();
    const enKeys = Object.keys(translations.en).sort();
    expect(frKeys).toEqual(enKeys);
  });
});

describe('theme helpers', () => {
  it('toggles between dark and light', () => {
    expect(nextTheme('dark')).toBe('light');
    expect(nextTheme('light')).toBe('dark');
  });

  it('treats any non-dark value as needing dark next', () => {
    expect(nextTheme('anything')).toBe('dark');
  });

  it('maps themes to icons', () => {
    expect(themeIcon('light')).toBe('☀️');
    expect(themeIcon('dark')).toBe('🌙');
  });

  it('defaults to dark theme', () => {
    expect(DEFAULT_THEME).toBe('dark');
  });
});
