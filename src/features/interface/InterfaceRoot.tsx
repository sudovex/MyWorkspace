'use client';

/**
 * The interface layer: everything DOM that sits over the room and is not the
 * monitor's OS — the HUD and dock, the cursor's hover label, the intro title
 * card, the first-visit guide, toasts, and the panels the room's objects open (résumé, gallery,
 * and the phone).
 *
 * It knows nothing about three.js and never imports from `features/scene` or
 * `features/os`; it reads and writes `experienceStore` only.
 */
import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { canOpenPanel, useExperienceStore } from '@/stores/experienceStore';
import { Hud } from './hud/Hud';
import { HoverLabel } from './hud/HoverLabel';
import { IntroTitle } from './hud/IntroTitle';
import { Toast } from './hud/Toast';
import { Memory } from './hud/Memory';
import { Guide } from './guide/Guide';
import { usePlaces } from './usePlaces';

// Panels are a click away, not on screen: they load after the room does.
const loadResume = () => import('./panels/ResumePanel').then((m) => m.ResumePanel);
const loadGallery = () => import('./panels/GalleryPanel').then((m) => m.GalleryPanel);
const loadPhone = () => import('./panels/PhonePanel').then((m) => m.PhonePanel);
const loadCertificates = () =>
  import('./panels/CertificatesPanel').then((m) => m.CertificatesPanel);

const ResumePanel = dynamic(loadResume, { ssr: false });
const GalleryPanel = dynamic(loadGallery, { ssr: false });
const PhonePanel = dynamic(loadPhone, { ssr: false });
const CertificatesPanel = dynamic(loadCertificates, { ssr: false });

/** Fetch every panel once the visitor is somewhere they can open one. */
function usePanelPreload(): void {
  const ready = useExperienceStore((s) => canOpenPanel(s.phase));
  useEffect(() => {
    if (!ready) return;
    void Promise.all([
      loadResume(),
      loadGallery(),
      loadPhone(),
      loadCertificates(),
    ]).catch(
      () => undefined, // offline: opening one will try again
    );
  }, [ready]);
}

interface InterfaceRootProps {
  /** False on the low-power path: there is no room, so no HUD over it. */
  hasRoom: boolean;
}

export function InterfaceRoot({ hasRoom }: InterfaceRootProps) {
  const activePanel = useExperienceStore((s) => s.activePanel);
  usePlaces(hasRoom);
  usePanelPreload();

  return (
    <MotionConfig reducedMotion="user">
      {hasRoom && (
        <>
          <IntroTitle />
          <Hud />
          <HoverLabel />
          <Guide />
        </>
      )}
      <Memory />
      <Toast />
      <AnimatePresence>
        {activePanel === 'resume' && <ResumePanel key="resume" />}
        {activePanel === 'gallery' && <GalleryPanel key="gallery" />}
        {activePanel === 'contact' && <PhonePanel key="contact" />}
        {activePanel === 'certificates' && <CertificatesPanel key="certificates" />}
      </AnimatePresence>
    </MotionConfig>
  );
}
