import { describe, it, expect } from 'vitest';
import { SIXTY_PILLARS, TEN_KAN, JUNI_SHI } from './shichu.data';

describe('shichu data', () => {
  it('has exactly 60 day pillars', () => {
    expect(SIXTY_PILLARS).toHaveLength(60);
  });
  it('TEN_KAN has 10 elements', () => {
    expect(TEN_KAN).toHaveLength(10);
  });
  it('JUNI_SHI has 12 elements', () => {
    expect(JUNI_SHI).toHaveLength(12);
  });
  it('each pillar has non-empty texts', () => {
    for (const p of SIXTY_PILLARS) {
      expect(p.characterTendency.length).toBeGreaterThan(20);
      expect(p.todayFortune.length).toBeGreaterThan(10);
    }
  });
});
