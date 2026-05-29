import { describe, it, expect } from 'vitest';
import { calcDayPillar, validateBirthdate } from './shichuLogic';

describe('calcDayPillar', () => {
  it('returns 甲子 for 1900-01-31 (baseline)', () => {
    const r = calcDayPillar(new Date(1900, 0, 31));
    expect(r.kan).toBe('甲');
    expect(r.shi).toBe('子');
    expect(r.index).toBe(0);
  });

  it('shifts by 1 day → 乙丑', () => {
    const r = calcDayPillar(new Date(1900, 1, 1));
    expect(r.kan).toBe('乙');
    expect(r.shi).toBe('丑');
    expect(r.index).toBe(1);
  });

  it('wraps after 60 days back to 甲子', () => {
    const base = new Date(1900, 0, 31);
    const sixty = new Date(base.getTime() + 60 * 86400000);
    expect(calcDayPillar(sixty).index).toBe(0);
  });

  it('same date always returns same pillar', () => {
    const d = new Date(2000, 5, 15);
    expect(calcDayPillar(d)).toEqual(calcDayPillar(d));
  });
});

describe('validateBirthdate', () => {
  it('rejects future dates', () => {
    const future = new Date();
    future.setFullYear(future.getFullYear() + 1);
    expect(validateBirthdate(future)).toBe('future');
  });
  it('rejects dates before 1900-01-31', () => {
    expect(validateBirthdate(new Date(1900, 0, 30))).toBe('too_old');
  });
  it('accepts valid date', () => {
    expect(validateBirthdate(new Date(2000, 0, 1))).toBe('ok');
  });
});
