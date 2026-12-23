/**
 * Central site + product metadata. Single source for SEO, Open Graph, the boot
 * sequence, and OS chrome.
 *
 * Branding model: the PRODUCT is `WorkspaceOS` (an operating system). The person
 * is modelled as the logged-in DEVELOPER PROFILE (`developer`) rather than
 * making the OS itself personal — mirroring "Welcome back, Shubham Mali".
 */
export const siteConfig = {
  /** Product / OS name. */
  osName: 'WorkspaceOS',
  osVersion: '1.1.0',

  /** The logged-in developer profile shown after boot. */
  developer: {
    name: 'Shubham Mali',
    role: 'Software Engineer',
  },

  /** Search results and link previews. Under ~160 characters. */
  description:
    'Software engineer in Pune — backend, identity and SSO. Step into my desk: ' +
    'a 3D room where the monitor is a real terminal and everything is clickable.',

  /**
   * Where the site lives, base path included, no trailing slash. The deploy
   * workflow sets it from GitHub Pages' own settings.
   */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sudovex.github.io/MyWorkspace'
  ).replace(/\/+$/, ''),
} as const;

/** Absolute address of a path on this site — for previews and search engines. */
export function absoluteUrl(path = '/'): string {
  return `${siteConfig.url}${path.startsWith('/') ? path : `/${path}`}`;
}
