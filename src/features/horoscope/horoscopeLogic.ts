import { mulberry32 } from '../../lib/rng';
import { HoroscopePattern, PATTERNS, ZodiacSign, ZODIAC_LIST } from './horoscope.data';

const SIGN_INDEX: Record<ZodiacSign, number> = {
  aries: 0, taurus: 1, gemini: 2, cancer: 3,
  leo: 4, virgo: 5, libra: 6, scorpio: 7,
  sagittarius: 8, capricorn: 9, aquarius: 10, pisces: 11,
};

export function forSign(sign: ZodiacSign, date: Date): HoroscopePattern {
  const dayKey = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
  const signSalt = (SIGN_INDEX[sign] + 1) * 2654435761; // Knuth multiplicative hash
  const seed = (dayKey + signSalt) >>> 0;
  const rand = mulberry32(seed);
  const idx = Math.floor(rand() * PATTERNS.length);
  return PATTERNS[idx];
}

export function signFromDate(date: Date): ZodiacSign {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  for (const z of ZODIAC_LIST) {
    const [fm, fd] = z.from;
    const [tm, td] = z.to;
    if (fm <= tm) {
      if ((m === fm && d >= fd) || (m > fm && m < tm) || (m === tm && d <= td)) return z.sign;
    } else {
      // wraps year (capricorn: Dec 22 - Jan 19)
      if ((m === fm && d >= fd) || (m > fm) || (m < tm) || (m === tm && d <= td)) return z.sign;
    }
  }
  return 'capricorn';
}
