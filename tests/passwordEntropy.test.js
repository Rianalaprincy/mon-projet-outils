import { describe, it, expect } from 'vitest';
import {
  getCharsetSize,
  computeEntropy,
  evaluateStrength,
} from '../js/passwordEntropy.js';

describe('getCharsetSize', () => {
  it('returns 0 for an empty string', () => {
    expect(getCharsetSize('')).toBe(0);
  });

  it('counts lowercase letters as 26', () => {
    expect(getCharsetSize('abc')).toBe(26);
  });

  it('counts uppercase letters as 26', () => {
    expect(getCharsetSize('ABC')).toBe(26);
  });

  it('counts digits as 10', () => {
    expect(getCharsetSize('123')).toBe(10);
  });

  it('counts special characters as 33', () => {
    expect(getCharsetSize('!@#')).toBe(33);
  });

  it('sums every character class that is present', () => {
    // lower + upper + digits + special = 26 + 26 + 10 + 33
    expect(getCharsetSize('aA1!')).toBe(95);
  });

  it('combines letters and digits without special chars', () => {
    // lower + upper + digits = 26 + 26 + 10
    expect(getCharsetSize('aB1')).toBe(62);
  });
});

describe('computeEntropy', () => {
  it('returns 0 for empty input', () => {
    expect(computeEntropy('')).toBe(0);
    expect(computeEntropy(undefined)).toBe(0);
  });

  it('computes N * log2(L) rounded', () => {
    // "abcd": L=26, N=4 -> 4 * log2(26) = 18.8 -> 19
    expect(computeEntropy('abcd')).toBe(19);
  });

  it('accounts for larger character sets', () => {
    // "aA1!": L=95, N=4 -> 4 * log2(95) = 26.27 -> 26
    expect(computeEntropy('aA1!')).toBe(26);
  });

  it('grows with password length', () => {
    expect(computeEntropy('aaaaaaaa')).toBeGreaterThan(computeEntropy('aaaa'));
  });
});

describe('evaluateStrength', () => {
  it('classifies weak entropy as critical', () => {
    const r = evaluateStrength(10);
    expect(r.label).toBe('Critique (Faible)');
    expect(r.percent).toBe(25);
    expect(r.color).toBe('red');
  });

  it('classifies medium entropy (>=36)', () => {
    const r = evaluateStrength(36);
    expect(r.label).toBe('Moyen');
    expect(r.percent).toBe(50);
  });

  it('classifies strong entropy (>=60)', () => {
    const r = evaluateStrength(60);
    expect(r.label).toBe('Fort');
    expect(r.percent).toBe(75);
  });

  it('classifies military-grade entropy (>=80)', () => {
    const r = evaluateStrength(80);
    expect(r.label).toBe('Militaire (Trés fort)');
    expect(r.percent).toBe(100);
    expect(r.color).toBe('var(--neon-green)');
  });

  it('uses boundaries inclusively', () => {
    expect(evaluateStrength(35).label).toBe('Critique (Faible)');
    expect(evaluateStrength(59).label).toBe('Moyen');
    expect(evaluateStrength(79).label).toBe('Fort');
  });
});
