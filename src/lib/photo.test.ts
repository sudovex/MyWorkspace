import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { gallery } from '@/content';
import { photo } from './photo';

describe('photo', () => {
  it('points gallery photos at their web-sized copies', () => {
    expect(photo('/gallery/ride-01.jpg', 'tile')).toBe('/gallery/web/ride-01-tile.webp');
    expect(photo('/gallery/ride-01.JPG', 'full')).toBe('/gallery/web/ride-01-full.webp');
  });

  it('leaves everything else alone', () => {
    expect(photo('https://example.com/a.jpg', 'tile')).toBe('https://example.com/a.jpg');
  });

  it('every photo the gallery names is in the project', () => {
    for (const item of gallery) {
      if (item.src?.startsWith('/')) expect(existsSync(`public${item.src}`)).toBe(true);
    }
  });
});
