import { describe, expect, it } from 'vitest';
import { STRIKE_GAP_S, STRIKE_SECONDS, flashAt, nextStrikeGap } from './weather';

const samples = Array.from({ length: 300 }, (_, i) =>
  flashAt((i / 200) * STRIKE_SECONDS),
);

describe('lightning', () => {
  it('stays within 0..1 and is dark before and after', () => {
    for (const value of samples) {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThanOrEqual(1);
    }
    expect(flashAt(-1)).toBe(0);
    expect(flashAt(STRIKE_SECONDS)).toBe(0);
    expect(flashAt(STRIKE_SECONDS - 0.001)).toBeLessThan(0.02);
  });

  it('never flashes more than twice (photosensitivity)', () => {
    const peaks = samples.filter(
      (v, i) => v > (samples[i - 1] ?? 0) && v > (samples[i + 1] ?? 0) && v > 0.1,
    );
    expect(peaks.length).toBe(2);
  });

  it('is rare', () => {
    expect(nextStrikeGap(0)).toBe(STRIKE_GAP_S.min);
    expect(nextStrikeGap(1)).toBe(STRIKE_GAP_S.max);
  });
});
