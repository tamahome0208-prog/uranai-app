/**
 * mulberry32 — small fast seedable PRNG.
 * Reference: https://stackoverflow.com/a/47593316
 */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Pick N distinct elements from arr using rand().
 * Fisher–Yates partial shuffle, non-mutating.
 */
export function pickN<T>(arr: readonly T[], n: number, rand: () => number): T[] {
  if (n > arr.length) {
    throw new Error(`pickN: n (${n}) > array length (${arr.length})`);
  }
  const pool = arr.slice();
  const out: T[] = [];
  for (let i = 0; i < n; i++) {
    const j = Math.floor(rand() * pool.length);
    out.push(pool[j]);
    pool.splice(j, 1);
  }
  return out;
}
