import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/config/site';

export const dynamic = 'force-static';

/**
 * Crawlers only read this at the root of a domain, so on
 * `sudovex.github.io/MyWorkspace/` it is ignored (which means "allowed"). It
 * starts to count the day the site gets its own domain.
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: absoluteUrl('/sitemap.xml') };
}
