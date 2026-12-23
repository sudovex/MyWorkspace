import { education, profile, skills } from '@/content';
import { absoluteUrl } from '@/config/site';

/** Tells search engines this site is about a person, and which one. */
export function StructuredData() {
  const { links } = profile;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: absoluteUrl('/'),
    mainEntity: {
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.role,
      worksFor: { '@type': 'Organization', name: profile.company },
      url: absoluteUrl('/'),
      image: absoluteUrl('/og.jpg'),
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Pune',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      },
      alumniOf: education.map((entry) => ({
        '@type': 'CollegeOrUniversity',
        name: entry.school,
      })),
      knowsAbout: skills.flatMap((group) => group.items),
      sameAs: [
        links.github.url,
        links.linkedin.url,
        links.instagram.url,
        profile.website,
      ],
    },
  };
  return (
    <script
      type="application/ld+json"
      // "<" escaped so no text in the content can close the tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
