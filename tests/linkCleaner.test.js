import { describe, it, expect } from 'vitest';
import {
  cleanUrl,
  TRACKERS,
  EMPTY_INPUT_MESSAGE,
} from '../js/linkCleaner.js';

describe('cleanUrl', () => {
  it('returns the empty-input message for blank input', () => {
    expect(cleanUrl('')).toBe(EMPTY_INPUT_MESSAGE);
    expect(cleanUrl('   ')).toBe(EMPTY_INPUT_MESSAGE);
    expect(cleanUrl(undefined)).toBe(EMPTY_INPUT_MESSAGE);
  });

  it('strips a single utm parameter', () => {
    expect(cleanUrl('https://example.com/p?utm_source=facebook'))
      .toBe('https://example.com/p');
  });

  it('strips every known tracker but keeps legitimate params', () => {
    const dirty = 'https://example.com/p?id=42&utm_source=fb&fbclid=123&gclid=abc&ref=home';
    const cleaned = cleanUrl(dirty);
    expect(cleaned).toContain('id=42');
    expect(cleaned).toContain('ref=home');
    expect(cleaned).not.toContain('utm_source');
    expect(cleaned).not.toContain('fbclid');
    expect(cleaned).not.toContain('gclid');
  });

  it('leaves clean URLs untouched', () => {
    expect(cleanUrl('https://example.com/path?a=1&b=2'))
      .toBe('https://example.com/path?a=1&b=2');
  });

  it('trims surrounding whitespace', () => {
    expect(cleanUrl('  https://example.com/?utm_medium=email  '))
      .toBe('https://example.com/');
  });

  it('handles all listed trackers', () => {
    const params = TRACKERS.map((t) => `${t}=x`).join('&');
    const cleaned = cleanUrl(`https://example.com/?keep=1&${params}`);
    expect(cleaned).toBe('https://example.com/?keep=1');
  });

  it('falls back to regex cleaning for non-URL strings', () => {
    // Not a valid absolute URL -> triggers the catch branch.
    const cleaned = cleanUrl('example.com/page?utm_source=x&fbclid=y');
    expect(cleaned).not.toContain('utm_source');
    expect(cleaned).not.toContain('fbclid');
  });

  it('regex fallback removes a trailing tracker and dangling separators', () => {
    expect(cleanUrl('page?fbclid=abc')).toBe('page');
  });
});
