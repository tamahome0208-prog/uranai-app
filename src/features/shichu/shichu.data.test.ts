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
  it('each characterTendency is 100〜200 chars', () => {
    for (const p of SIXTY_PILLARS) {
      expect(p.characterTendency.length, p.characterTendency).toBeGreaterThanOrEqual(100);
      expect(p.characterTendency.length).toBeLessThanOrEqual(200);
    }
  });
  it('each todayFortune is 50〜100 chars', () => {
    for (const p of SIXTY_PILLARS) {
      expect(p.todayFortune.length, p.todayFortune).toBeGreaterThanOrEqual(50);
      expect(p.todayFortune.length).toBeLessThanOrEqual(100);
    }
  });
});
