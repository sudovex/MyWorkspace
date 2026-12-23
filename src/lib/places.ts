/**
 * Addresses for the places inside the experience, as URL fragments:
 * `…/#projects` opens the résumé on its projects, `…/#terminal` the terminal.
 * Pure — `features/interface/usePlaces.ts` keeps the address bar in step.
 */
import {
  type GalleryAlbum,
  type PanelId,
  type PhoneView,
  type ResumeSectionId,
} from '@/types/experience';

export type Place =
  | { kind: 'room' }
  | { kind: 'terminal' }
  | {
      kind: 'panel';
      panel: PanelId;
      section?: ResumeSectionId;
      view?: PhoneView;
      album?: GalleryAlbum;
    };

const PLACES: readonly (readonly [string, Place])[] = [
  ['terminal', { kind: 'terminal' }],
  ['resume', { kind: 'panel', panel: 'resume', section: 'summary' }],
  ['experience', { kind: 'panel', panel: 'resume', section: 'experience' }],
  ['projects', { kind: 'panel', panel: 'resume', section: 'projects' }],
  ['skills', { kind: 'panel', panel: 'resume', section: 'skills' }],
  ['education', { kind: 'panel', panel: 'resume', section: 'education' }],
  ['certificates', { kind: 'panel', panel: 'certificates' }],
  ['gallery', { kind: 'panel', panel: 'gallery', album: 'rides' }],
  ['gym', { kind: 'panel', panel: 'gallery', album: 'gym' }],
  ['contact', { kind: 'panel', panel: 'contact', view: 'home' }],
  ['message', { kind: 'panel', panel: 'contact', view: 'message' }],
  ['spotify', { kind: 'panel', panel: 'contact', view: 'spotify' }],
];

/** `null` for a fragment that names nothing here. */
export function placeFromHash(hash: string): Place | null {
  const name = hash.replace(/^#\/?/, '').toLowerCase();
  return PLACES.find(([id]) => id === name)?.[1] ?? null;
}

/** The fragment for a place, `''` for the room itself. */
export function hashForPlace(place: Place): string {
  if (place.kind === 'room') return '';
  if (place.kind === 'terminal') return '#terminal';
  const exact = PLACES.find(
    ([, p]) =>
      p.kind === 'panel' &&
      p.panel === place.panel &&
      (place.section === undefined || p.section === place.section) &&
      (place.view === undefined || p.view === place.view) &&
      (place.album === undefined || p.album === place.album),
  );
  const fallback = PLACES.find(([, p]) => p.kind === 'panel' && p.panel === place.panel);
  const id = (exact ?? fallback)?.[0];
  return id ? `#${id}` : '';
}
