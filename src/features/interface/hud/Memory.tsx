'use client';

/**
 * What the room remembers between visits — the neon's colour and which
 * objects have been tried — and the `party`. Renders nothing.
 */
import { useEffect } from 'react';
import {
  FOUND_STORAGE_KEY,
  NEON_COLOURS,
  NEON_STORAGE_KEY,
  neonColour,
  neonIndex,
} from '@/config/neon';
import { readStored, writeStored } from '@/lib/storage';
import { useExperienceStore } from '@/stores/experienceStore';
import { type HotspotId } from '@/types/experience';

/** Slow enough to be a mood, not a strobe. */
const PARTY_STEP_MS = 1100;
const PARTY_STEPS = NEON_COLOURS.length * 3;

export function Memory() {
  const party = useExperienceStore((s) => s.party);

  useEffect(() => {
    const store = useExperienceStore.getState();
    const colour = neonIndex(readStored(NEON_STORAGE_KEY) ?? '');
    if (colour > 0) store.setNeon(colour);
    const found = readStored(FOUND_STORAGE_KEY);
    if (found) store.setFound(found.split(',') as HotspotId[]);

    return useExperienceStore.subscribe((state, previous) => {
      if (state.neon !== previous.neon && !state.party) {
        writeStored(NEON_STORAGE_KEY, neonColour(state.neon).id);
      }
      if (state.found !== previous.found) {
        writeStored(FOUND_STORAGE_KEY, state.found.join(','));
      }
    });
  }, []);

  useEffect(() => {
    if (!party) return;
    const before = useExperienceStore.getState().neon;
    let step = 0;
    const id = window.setInterval(() => {
      step += 1;
      const store = useExperienceStore.getState();
      if (step >= PARTY_STEPS) store.setParty(false);
      else store.cycleNeon();
    }, PARTY_STEP_MS);
    return () => {
      window.clearInterval(id);
      useExperienceStore.getState().setNeon(before);
    };
  }, [party]);

  return null;
}
