import { describe, expect, it } from 'vitest';
import { hashForPlace, placeFromHash } from './places';

describe('places', () => {
  it.each([
    'terminal',
    'resume',
    'experience',
    'projects',
    'certificates',
    'gallery',
    'gym',
    'contact',
    'message',
    'spotify',
  ])('#%s round-trips', (id) => {
    const place = placeFromHash(`#${id}`);
    expect(place).not.toBeNull();
    if (place) expect(hashForPlace(place)).toBe(`#${id}`);
  });

  it('ignores fragments it does not know', () => {
    expect(placeFromHash('')).toBeNull();
    expect(placeFromHash('#nope')).toBeNull();
  });

  it('names a panel opened without details', () => {
    expect(hashForPlace({ kind: 'panel', panel: 'resume' })).toBe('#resume');
    expect(
      hashForPlace({ kind: 'panel', panel: 'resume', section: 'certifications' }),
    ).toBe('#resume');
    expect(hashForPlace({ kind: 'room' })).toBe('');
  });
});
