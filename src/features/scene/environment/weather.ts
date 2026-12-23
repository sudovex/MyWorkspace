/**
 * Lightning — pure timing, plus the one shared value the scene reads.
 *
 * Rare and soft on purpose. A strike is two gentle swells of light, far from
 * the three-flashes-a-second that can trouble photosensitive visitors, and
 * there is none at all under reduced motion.
 */
/** Seconds between strikes. */
export const STRIKE_GAP_S = { min: 38, max: 95 } as const;
/** How long one strike lights the sky. */
export const STRIKE_SECONDS = 1.5;

export function nextStrikeGap(random: number): number {
  return STRIKE_GAP_S.min + (STRIKE_GAP_S.max - STRIKE_GAP_S.min) * random;
}

const swell = (t: number, at: number, rise: number, fall: number): number =>
  t < at ? Math.exp(-(((t - at) / rise) ** 2)) : Math.exp(-(t - at) / fall);

/** Brightness (0..1) of the sky `seconds` after a strike. */
export function flashAt(seconds: number): number {
  if (seconds < 0 || seconds >= STRIKE_SECONDS) return 0;
  const fadeOut = Math.min(1, (STRIKE_SECONDS - seconds) / 0.35);
  const value =
    0.55 * swell(seconds, 0.09, 0.05, 0.12) + 0.95 * swell(seconds, 0.5, 0.06, 0.24);
  return Math.min(1, value) * fadeOut;
}

/** The sky's brightness this frame. Written by the window, read by its light. */
export const sky = { flash: 0 };
