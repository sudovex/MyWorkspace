import { ExperienceRoot } from '@/features/experience/ExperienceRoot';
import Link from 'next/link';
import { StructuredData } from './StructuredData';
import { SeoFallback } from '@/features/scene/SeoFallback';

/**
 * Home route.
 *
 * Renders the interactive experience for capable clients and a crawlable,
 * screen-reader-friendly fallback (`SeoFallback`) so the portfolio's substance
 * is never trapped inside a canvas. `/resume/` is the same content as a page
 * to look at.
 */
export default function HomePage() {
  return (
    <main className="relative h-dvh w-full overflow-hidden">
      <StructuredData />
      <Link
        href="/resume"
        prefetch={false}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-black"
      >
        Skip the 3D room: read the résumé as a plain page
      </Link>
      <SeoFallback />
      <ExperienceRoot />
    </main>
  );
}
