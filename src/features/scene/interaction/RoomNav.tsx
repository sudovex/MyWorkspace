'use client';

/**
 * The room, by keyboard. A canvas has nothing to Tab to, so every clickable
 * object also exists as a real button in the page: invisible until focused,
 * then a label above the dock. Focusing one makes the object in the room
 * respond as if hovered; Enter clicks it.
 *
 * For a screen reader this list *is* the room.
 */
import { useEffect } from 'react';
import { useExperienceStore } from '@/stores/experienceStore';
import { HOTSPOT_IDS } from '@/types/experience';
import { HOTSPOTS, activateHotspot } from './hotspots';

export function RoomNav() {
  const active = useExperienceStore(
    (s) => s.phase === 'room_idle' && s.activePanel === null && !s.guideOpen,
  );

  useEffect(() => {
    if (active) return;
    const store = useExperienceStore.getState();
    if (store.hovered?.viaKeyboard) store.setHovered(null);
  }, [active]);

  if (!active) return null;

  return (
    <nav aria-label="Objects in the room">
      <ul>
        {HOTSPOT_IDS.map((id) => {
          const { label, hint } = HOTSPOTS[id];
          return (
            <li key={id}>
              <button
                type="button"
                onFocus={(event) => {
                  // a mouse click also focuses; only the keyboard gets the label
                  if (!event.currentTarget.matches(':focus-visible')) return;
                  useExperienceStore
                    .getState()
                    .setHovered({ id, label, hint, viaKeyboard: true });
                }}
                onBlur={() => useExperienceStore.getState().setHovered(null)}
                onClick={() => activateHotspot(id)}
                className="focus-visible:ring-warm sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:bottom-32 focus-visible:left-1/2 focus-visible:z-40 focus-visible:flex focus-visible:-translate-x-1/2 focus-visible:items-center focus-visible:gap-2.5 focus-visible:rounded-full focus-visible:bg-[#0b0d18] focus-visible:px-4 focus-visible:py-2 focus-visible:whitespace-nowrap focus-visible:ring-2 focus-visible:outline-none"
              >
                <span className="text-[13px] font-semibold text-white">{label}</span>
                <span className="font-mono text-[11px] text-white/70">{hint}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
