import type { Metadata } from 'next';
import Link from 'next/link';
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skills,
} from '@/content';
import { absoluteUrl, siteConfig } from '@/config/site';

const title = `Résumé — ${profile.name}`;
const description = `${profile.role} at ${profile.company}, ${profile.location}. ${profile.tagline}.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl('/resume/') },
  openGraph: {
    type: 'profile',
    url: absoluteUrl('/resume/'),
    title,
    description,
    siteName: siteConfig.osName,
    images: [{ url: absoluteUrl('/og.jpg'), width: 1200, height: 630 }],
  },
};

const LINK =
  'underline decoration-[#b9b0a0] underline-offset-[3px] transition-colors hover:decoration-[#c4452f] hover:text-[#c4452f]';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-10 gap-y-4 border-t border-[#d9d0bf] py-8 sm:grid-cols-[9rem_1fr] print:py-4">
      <h2 className="text-sm font-semibold text-[#a83a26]">{title}</h2>
      <div className="min-w-0 space-y-7 print:space-y-4">{children}</div>
    </section>
  );
}

/**
 * The whole résumé as one plain, fast, printable page — no WebGL, no
 * JavaScript needed to read it. For the reader with thirty seconds, for
 * search engines, and for anyone the room does not work for.
 */
export default function ResumePage() {
  const { links } = profile;
  const contacts = [links.email, links.linkedin, links.github, links.whatsapp];

  return (
    <div className="min-h-dvh bg-[#f6f1e6] text-[#211c18] print:bg-white">
      <main className="mx-auto max-w-[52rem] px-6 py-10 sm:px-10 sm:py-16 print:max-w-none print:p-0">
        <nav
          aria-label="Site"
          className="mb-12 flex flex-wrap items-center justify-between gap-4 text-sm print:hidden"
        >
          <Link href="/" className={LINK}>
            ← Step into the room instead
          </Link>
          <a
            href={profile.resumeUrl}
            className="rounded-full bg-[#211c18] px-4 py-2 font-medium text-[#f6f1e6] transition-colors hover:bg-[#a83a26]"
          >
            Download PDF
          </a>
        </nav>

        <header className="pb-9 print:pb-4">
          <h1 className="text-[clamp(2.4rem,7vw,3.75rem)] leading-none font-semibold tracking-[-0.045em]">
            {profile.name}
          </h1>
          <p className="mt-3 text-lg">
            {profile.role} at {profile.company}
          </p>
          <p className="mt-6 max-w-[38rem] leading-relaxed text-[#4b433a]">
            {profile.summary}
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {contacts.map((contact) => (
              <li key={contact.label}>
                <span className="text-[#6f6558]">{contact.label} </span>
                <a href={contact.url} className={LINK}>
                  {contact.handle}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-[#6f6558]">
            {profile.location}. {profile.availability}.
          </p>
        </header>

        <Section title="Experience">
          {experience.map((job) => (
            <article key={job.id} className="break-inside-avoid">
              <h3 className="text-lg leading-snug font-semibold">
                {job.title}, {job.company}
              </h3>
              <p className="mt-0.5 text-sm text-[#6f6558]">
                {job.start} – {job.end} · {job.location}
              </p>
              <p className="mt-2.5 leading-relaxed text-[#4b433a]">{job.summary}</p>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 leading-relaxed marker:text-[#c4452f]">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </Section>

        <Section title="Projects">
          {projects.map((project) => (
            <article key={project.id} className="break-inside-avoid">
              <h3 className="text-lg font-semibold">{project.name}</h3>
              <p className="mt-1 leading-relaxed text-[#4b433a]">{project.description}</p>
              <p className="mt-1.5 text-sm text-[#6f6558]">
                {project.stack.join(', ')}
                {project.links.map((link) => (
                  <span key={link.url}>
                    {' · '}
                    <a href={link.url} className={LINK}>
                      {link.label}
                    </a>
                  </span>
                ))}
              </p>
            </article>
          ))}
        </Section>

        <Section title="Skills">
          <dl className="space-y-2.5">
            {skills.map((group) => (
              <div key={group.id} className="sm:grid sm:grid-cols-[11rem_1fr] sm:gap-4">
                <dt className="font-medium">{group.label}</dt>
                <dd className="text-[#4b433a]">{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Education">
          {education.map((entry) => (
            <article key={entry.id} className="break-inside-avoid">
              <h3 className="leading-snug font-semibold">{entry.degree}</h3>
              <p className="mt-0.5 text-[#4b433a]">{entry.school}</p>
              <p className="text-sm text-[#6f6558]">{entry.period}</p>
            </article>
          ))}
        </Section>

        <Section title="Certifications">
          <ul className="space-y-1.5">
            {certifications.map((cert) => (
              <li key={cert.id}>
                <a href={cert.url} className={LINK}>
                  {cert.name}
                </a>
                <span className="text-[#6f6558]">, {cert.issuer}</span>
              </li>
            ))}
          </ul>
        </Section>
      </main>
    </div>
  );
}
