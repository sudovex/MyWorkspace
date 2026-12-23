import { describe, expect, it } from 'vitest';
import { clampPan, flickTarget, halfWidthAt, metresPerPixel, panLimitFor } from './pan';
import { SCREEN } from '../room/layout';

describe('desk pan', () => {
  it('does not exist on landscape screens', () => {
    expect(panLimitFor(16 / 9)).toBe(0);
    expect(panLimitFor(1)).toBe(0);
    expect(clampPan(0.5, 16 / 9)).toBe(0);
  });

  it('shows the whole monitor on an upright phone, and pans to both ends', () => {
    const phone = 390 / 844;
    expect(halfWidthAt(phone)).toBeGreaterThan(SCREEN.width / 2);
    expect(panLimitFor(phone)).toBeGreaterThan(0.5);
    expect(clampPan(9, phone)).toBe(panLimitFor(phone));
    expect(clampPan(-9, phone)).toBe(-panLimitFor(phone));
  });

  it('keeps the room under the finger', () => {
    const phone = 390 / 844;
    expect(metresPerPixel(phone, 390) * 390).toBeCloseTo(2 * halfWidthAt(phone));
  });

  it('carries a flick on, but never past the end', () => {
    const phone = 390 / 844;
    expect(flickTarget(0, 1, phone)).toBeGreaterThan(0);
    expect(flickTarget(0, 100, phone)).toBe(panLimitFor(phone));
  });
});
