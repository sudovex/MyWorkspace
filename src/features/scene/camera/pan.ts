/**
 * Swiping along the desk — pure rules for the touch-only sideways pan.
 *
 * A phone held upright is far too narrow to show the whole desk at a size
 * worth looking at. Instead of backing the camera off until everything is
 * tiny, the camera stays close and the visitor drags the room sideways: the
 * helmet's end, the monitor, the calendar's end.
 *
 * The limit shrinks to nothing as the viewport widens, so on a landscape
 * screen there is no pan at all.
 */
import { CAMERA_FOV, deskPoseFor } from './poses';

/** Half-width of what is worth panning to: headphones to certificate, metres. */
export const PAN_CONTENT_HALF_WIDTH = 1.3;
/** A tap may wander this many CSS px before it counts as a drag. */
export const DRAG_SLOP_PX = 10;
/** How far a flick carries on, as seconds of its release speed. */
const FLICK_SECONDS = 0.16;

/** Metres of desk per CSS pixel of drag, so the room sticks to the finger. */
export function metresPerPixel(aspect: number, viewportWidth: number): number {
  return (2 * halfWidthAt(aspect)) / Math.max(1, viewportWidth);
}

/** Half the width of the desk plane visible from the desk pose. */
export function halfWidthAt(aspect: number): number {
  const { position, target } = deskPoseFor(aspect);
  const distance = Math.hypot(
    position[0] - target[0],
    position[1] - target[1],
    position[2] - target[2],
  );
  return distance * Math.tan((CAMERA_FOV * Math.PI) / 360) * aspect;
}

/** How far the camera may slide either way, in metres. */
export function panLimitFor(aspect: number): number {
  if (aspect >= 1) return 0;
  return Math.max(0, PAN_CONTENT_HALF_WIDTH - halfWidthAt(aspect));
}

export function clampPan(pan: number, aspect: number): number {
  const limit = panLimitFor(aspect);
  return Math.min(limit, Math.max(-limit, pan));
}

/** Where a drag released at `speed` (metres/second) comes to rest. */
export function flickTarget(pan: number, speed: number, aspect: number): number {
  return clampPan(pan + speed * FLICK_SECONDS, aspect);
}
