import { describe, it, expect } from 'vitest';
import { forSign, signFromDate } from './horoscopeLogic';

describe('forSign', () => {
  it('is deterministic for same sign and date', () => {
    const d = new Date(2026, 4, 29); // May 29
    expect(forSign('leo', d)).toEqual(forSign('leo', d));
  });

  it('different signs on same day pick different (statistically) patterns', () => {
    const d = new Date(2026, 4, 29);
    const results = new Set(
      (['aries','taurus','gemini','cancer','leo','virgo','libra','scorpio','sagittarius','capricorn','aquarius','pisces'] as const)
        .map((s) => JSON.stringify(forSign(s, d))),
    );
    expect(results.size).toBeGreaterThanOrEqual(4);
  });

  it('different days for same sign produce variety', () => {
    const variants = new Set<string>();
    for (let day = 1; day <= 28; day++) {
      const d = new Date(2026, 0, day);
      variants.add(JSON.stringify(forSign('leo', d)));
    }
    expect(variants.size).toBeGreaterThanOrEqual(5);
  });
});

describe('signFromDate', () => {
  it('returns capricorn for Jan 1', () => {
    expect(signFromDate(new Date(2026, 0, 1))).toBe('capricorn');
  });
  it('returns leo for Aug 1', () => {
    expect(signFromDate(new Date(2026, 7, 1))).toBe('leo');
  });
  it('handles month boundary: Apr 20 → taurus', () => {
    expect(signFromDate(new Date(2026, 3, 20))).toBe('taurus');
  });
  it('handles cross-year capricorn: Dec 25 → capricorn', () => {
    expect(signFromDate(new Date(2026, 11, 25))).toBe('capricorn');
  });
});
