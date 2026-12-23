'use client';

/**
 * Keeps the address bar and the experience in step.
 *
 *  - Opening a panel or the terminal adds a history entry (`#projects`,
 *    `#terminal`…), so the browser's Back button — the first thing anyone
 *    presses on a phone — closes it instead of leaving the site.
 *  - Closing it any other way goes back over that entry, so history never
 *    fills up with places already left.
 *  - Arriving on a link with a fragment skips the intro and opens the place.
 */
import { useEffect } from 'react';
import { hashForPlace, placeFromHash, type Place } from '@/lib/places';
import { INTRO_PHASES, useExperienceStore } from '@/stores/experienceStore';

type State = ReturnType<typeof useExperienceStore.getState>;

/** Where the visitor is; `null` while in between (intro, camera travelling). */
function placeOf(state: State, hasRoom: boolean): Place | null {
  if (state.activePanel) {
    return {
      kind: 'panel',
      panel: state.activePanel,
      section: state.panelSection ?? undefined,
      view: state.panelView ?? undefined,
      album: state.panelAlbum ?? undefined,
    };
  }
  if (state.phase === 'os_active') {
    // without a room the terminal is home, not somewhere you went
    return hasRoom ? { kind: 'terminal' } : { kind: 'room' };
  }
  if (state.phase === 'room_idle') return { kind: 'room' };
  return null;
}

function goTo(place: Place): void {
  const store = useExperienceStore.getState();
  if (place.kind === 'panel') {
    store.openPanel(place.panel, {
      section: place.section,
      view: place.view,
      album: place.album,
    });
    return;
  }
  if (store.activePanel) store.closePanel();
  const { phase } = useExperienceStore.getState();
  if (place.kind === 'terminal' && phase === 'room_idle') store.enterMonitor();
  if (place.kind === 'room' && (phase === 'os_active' || phase === 'zooming')) {
    store.exitMonitor();
  }
}

const url = (hash: string) =>
  `${window.location.pathname}${window.location.search}${hash}`;

export function usePlaces(hasRoom: boolean): void {
  useEffect(() => {
    /** How many entries of ours sit on top of the page the visitor landed on. */
    let depth = 0;
    /** True while applying Back/Forward: the address is already right. */
    let applying = false;

    const sync = (state: State) => {
      if (applying) return;
      const place = placeOf(state, hasRoom);
      if (!place) return;
      const hash = hashForPlace(place);
      if (hash === window.location.hash) return;
      if (hash === '') {
        if (depth > 0) {
          const steps = depth;
          depth = 0;
          window.history.go(-steps);
        } else window.history.replaceState(null, '', url(''));
        return;
      }
      if (window.location.hash === '') {
        window.history.pushState(null, '', url(hash));
        depth += 1;
        return;
      }
      // a panel over the terminal is one step deeper; panel → panel is not
      const overTerminal =
        window.location.hash === '#terminal' && state.phase === 'os_active';
      const backToTerminal = hash === '#terminal' && depth > 1;
      if (overTerminal) {
        window.history.pushState(null, '', url(hash));
        depth += 1;
      } else if (backToTerminal) {
        depth -= 1;
        window.history.back();
      } else window.history.replaceState(null, '', url(hash));
    };

    const onPop = () => {
      const here = hashForPlace(
        placeOf(useExperienceStore.getState(), hasRoom) ?? { kind: 'room' },
      );
      if (window.location.hash === here) return;
      depth = window.location.hash === '' ? 0 : Math.max(depth - 1, 0);
      applying = true;
      goTo(placeFromHash(window.location.hash) ?? { kind: 'room' });
      applying = false;
    };

    const first = placeFromHash(window.location.hash);
    let arrived = first === null;
    const arrive = () => {
      if (arrived) return;
      const store = useExperienceStore.getState();
      if (hasRoom && INTRO_PHASES.has(store.phase)) store.skipIntro();
      const { phase } = useExperienceStore.getState();
      if (phase !== 'room_idle' && phase !== 'os_active') return;
      arrived = true;
      if (first) goTo(first);
    };
    arrive();

    const unsubscribe = useExperienceStore.subscribe((state) => {
      if (!arrived) arrive();
      else sync(state);
    });
    window.addEventListener('popstate', onPop);
    return () => {
      unsubscribe();
      window.removeEventListener('popstate', onPop);
    };
  }, [hasRoom]);
}
