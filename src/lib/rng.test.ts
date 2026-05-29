import { describe, it, expect } from 'vitest';
import { mulberry32, pickN } from './rng';

describe('mulberry32', () => {
  it('produces deterministic sequence for same seed', () => {
    const a = mulberry32(42);
    const b = mulberry32(42);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });

  it('produces different sequences for different seeds', () => {
    const a = mulberry32(1);
    const b = mulberry32(2);
    expect(a()).not.toEqual(b());
  });

  it('returns values in [0, 1)', () => {
    const rand = mulberry32(123);
    for (let i = 0; i < 100; i++) {
      const v = rand();
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });
});

describe('pickN', () => {
  it('returns exactly N distinct elements', () => {
    const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const picked = pickN(arr, 3, mulberry32(7));
    expect(picked).toHaveLength(3);
    expect(new Set(picked).size).toBe(3);
    for (const p of picked) expect(arr).toContain(p);
  });

  it('is deterministic for same seed', () => {
    const arr = [1, 2, 3, 4, 5];
    const a = pickN(arr, 3, mulberry32(99));
    const b = pickN(arr, 3, mulberry32(99));
    expect(a).toEqual(b);
  });

  it('throws when n > array length', () => {
    expect(() => pickN([1, 2], 3, mulberry32(0))).toThrow();
  });
});
