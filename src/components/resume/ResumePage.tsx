import type { ReactNode } from 'react'
import PrintButton from '@/components/PrintButton'
import { caseStudySlugs } from '@/data/case-studies'
import { profile } from '@/data/profile'
import Page from '../site/Page'
import './resume.css'

// Links are written out in full, so that they still work in a saved PDF.
const SITE = 'https://portfolio.migbuilds.com'

const skills = Array.from(new Set(profile.pillars.flatMap((pillar) => pillar.skills)))

// Keeps a range such as "5–10" on one line, without adding invisible characters to the text people copy.
const keepRanges = (text: string) => text.split(/(\d+–\d+)/).map((part, i) => (i % 2 ? <span key={i} className="range">{part}</span> : part))

function Part({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <section id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export default function ResumePage() {
  return (
    <Page>
      <article className="resume">
        <header data-bp="<header> · from profile.ts" className="pad">
          <div>
            <h1>{profile.name}</h1>
            <p className="role">{profile.role}</p>
            <ul className="dotted contact">
              <li>{profile.location}</li>
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <a href={profile.linkedin}>{profile.linkedinLabel}</a>
              </li>
              <li>
                <a href={profile.github}>github.com/mrigank-kishore</a>
              </li>
              <li>
                <a href={SITE}>portfolio.migbuilds.com</a>
              </li>
            </ul>
          </div>
          <PrintButton />
          <p className="summary">{profile.summary}</p>
        </header>

        <div data-bp="<Part /> · server component" className="body pad">
          <Part title="What I do" id="what-i-do">
            <ul className="points">
              {profile.pillars.map(({ id, title, evidence }) => (
                <li key={id}>
                  <strong>{title}:</strong> {evidence}
                </li>
              ))}
            </ul>
          </Part>

          <Part title="Selected outcomes">
            <ul className="points">
              {profile.projects.map(({ slug, name, impact }) => (
                <li key={slug}>
                  <strong>{caseStudySlugs.has(slug) ? <a href={`${SITE}/work/${slug}/`}>{name}</a> : name}:</strong> {keepRanges(impact)}
                </li>
              ))}
            </ul>
          </Part>

          <Part title="Experience">
            <ol className="jobs">
              {profile.timeline.map(({ organisation, period, summary, achievements }) => (
                <li key={organisation}>
                  <div>
                    <h3>{organisation}</h3>
                    <span>{period}</span>
                  </div>
                  <p>{summary}</p>
                  {achievements.length > 0 && (
                    <ul>
                      {achievements.map((achievement) => (
                        <li key={achievement}>{keepRanges(achievement)}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </Part>

          <Part title="Skills">
            <ul className="dotted">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </Part>

          <Part title="Certifications">
            <ul className="points">
              {profile.certifications.map(({ name, issuer, dates }) => (
                <li key={name}>
                  {name}{' '}
                  <span>
                    · {issuer}, {dates}
                  </span>
                </li>
              ))}
            </ul>
          </Part>

          <Part title="Education">
            <p>{profile.education}</p>
          </Part>
        </div>
      </article>
    </Page>
  )
}
