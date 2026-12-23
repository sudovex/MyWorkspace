import { asset } from './asset';

export type PhotoSize = 'tile' | 'full';

/**
 * The web-sized copy of a gallery photo (`scripts/photos.mjs` makes them):
 * `/gallery/ride-01.jpg` → `/gallery/web/ride-01-tile.webp`. Anything outside
 * `/gallery/` — a photo hosted elsewhere, say — is used as it is.
 */
export function photo(src: string, size: PhotoSize): string {
  const match = /^\/gallery\/([^/]+)\.(?:jpe?g|png|webp)$/i.exec(src);
  return asset(match ? `/gallery/web/${match[1] ?? ''}-${size}.webp` : src);
}
