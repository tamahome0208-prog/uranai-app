import { describe, it, expect } from 'vitest';
import { draw } from './tarotLogic';
import { MAJOR_ARCANA } from './tarot.data';

describe('draw', () => {
  it('returns exactly count cards', () => {
    expect(draw(123, 1)).toHaveLength(1);
    expect(draw(123, 3)).toHaveLength(3);
  });

  it('returns unique cards for count=3', () => {
    const r = draw(7, 3);
    const ids = r.map((d) => d.card.id);
    expect(new Set(ids).size).toBe(3);
  });

  it('is deterministic for same seed', () => {
    const a = draw(42, 3);
    const b = draw(42, 3);
    expect(a.map((d) => `${d.card.id}-${d.reversed}-${d.position}`))
      .toEqual(b.map((d) => `${d.card.id}-${d.reversed}-${d.position}`));
  });

  it('count=1 has position 結果', () => {
    expect(draw(1, 1)[0].position).toBe('結果');
  });

  it('count=3 positions are 過去,現在,未来 in order', () => {
    const r = draw(1, 3);
    expect(r.map((d) => d.position)).toEqual(['過去', '現在', '未来']);
  });

  it('all returned cards exist in MAJOR_ARCANA', () => {
    const r = draw(99, 3);
    for (const d of r) {
      expect(MAJOR_ARCANA.find((c) => c.id === d.card.id)).toBeDefined();
    }
  });

  it('reversed is boolean for each card independently', () => {
    const r = draw(2024, 3);
    for (const d of r) {
      expect(typeof d.reversed).toBe('boolean');
    }
  });
});
