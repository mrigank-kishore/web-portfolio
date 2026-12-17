import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import PrintButton from '@/components/PrintButton'
import { profile } from '@/data/profile'
import { caseStudySlugs } from '@/data/case-studies'

// A work-led resume, generated from the same data as the site, so it is never out of date.
// "Save as PDF" uses the browser's print dialog; print styles in globals.css hide the site chrome.

export const metadata: Metadata = {
  title: `Resume | ${profile.name}`,
  description: `Work-led resume of ${profile.name}: ${profile.tagline}`,
  alternates: { canonical: '/resume/' },
}

export default function ResumePage() {
  return (
    <>
      <Navigation />
      <main id="main" className="resume px-4 sm:px-6 pt-28 pb-20 max-w-3xl mx-auto">
        <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-10">
          <p className="text-sm text-[var(--text-muted)]">Always current: generated from the same data as this site.</p>
          <PrintButton />
        </div>

        <header className="mb-8">
          <h1 className="font-display text-4xl font-semibold mb-1">{profile.name}</h1>
          <p className="text-lg text-[var(--text-secondary)] mb-3">{profile.role}</p>
          <p className="text-sm text-[var(--text-secondary)]">
            {profile.location} · <a href={`mailto:${profile.email}`} className="link">{profile.email}</a> ·{' '}
            <a href={profile.linkedin} className="link">{profile.linkedinLabel}</a> ·{' '}
            <a href={profile.github} className="link">github.com/mrigank-kishore</a> ·{' '}
            <a href="https://portfolio.migbuilds.com" className="link">portfolio.migbuilds.com</a>
          </p>
        </header>

        <section className="mb-8">
          <p className="leading-relaxed">{profile.summary}</p>
        </section>

        <section className="mb-8">
          <h2 className="resume-h2">What I do</h2>
          <ul className="space-y-1.5">
            {profile.pillars.map((pillar) => (
              <li key={pillar.id}>
                <span className="font-semibold">{pillar.title}:</span>{' '}
                <span className="text-[var(--text-secondary)]">{pillar.evidence}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="resume-h2">Selected outcomes</h2>
          <ul className="space-y-1.5">
            {profile.projects.map((project) => (
              <li key={project.slug}>
                <span className="font-semibold">
                  {caseStudySlugs.has(project.slug) ? (
                    <a href={`https://portfolio.migbuilds.com/work/${project.slug}/`} className="hover:text-[var(--accent)]">
                      {project.name}
                    </a>
                  ) : (
                    project.name
                  )}
                  :
                </span>{' '}
                <span className="text-[var(--text-secondary)]">{project.impact}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="resume-h2">Experience</h2>
          <ol className="space-y-5">
            {profile.timeline.map((item) => (
              <li key={item.organisation} className="resume-entry">
                <p className="flex flex-wrap justify-between gap-x-4">
                  <span className="font-semibold">{item.organisation}</span>
                  <span className="text-sm text-[var(--text-muted)]">{item.period}</span>
                </p>
                <p className="text-[var(--text-secondary)] mb-1">{item.summary}</p>
                {item.achievements.length > 0 && (
                  <ul className="list-disc pl-5 space-y-0.5 text-sm text-[var(--text-secondary)]">
                    {item.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-8">
          <h2 className="resume-h2">Skills</h2>
          <p className="text-sm text-[var(--text-secondary)]">
            {Array.from(new Set(profile.pillars.flatMap((pillar) => pillar.skills))).join(' · ')}
          </p>
        </section>

        <section className="grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="resume-h2">Certifications</h2>
            <ul className="space-y-1 text-sm">
              {profile.certifications.map((certification) => (
                <li key={certification.name}>
                  {certification.name} <span className="text-[var(--text-muted)]">· {certification.issuer}, {certification.dates}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="resume-h2">Education</h2>
            <p className="text-sm">{profile.education}</p>
          </div>
        </section>
      </main>
    </>
  )
}
