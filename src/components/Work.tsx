import { ArrowRight } from 'lucide-react'
import { profile } from '@/data/profile'
import { caseStudySlugs } from '@/data/case-studies'

const pillarTitles = Object.fromEntries(profile.pillars.map((pillar) => [pillar.id, pillar.title]))

export default function Work() {
  return (
    <section id="work" className="section">
      <p className="eyebrow">Selected work</p>
      <h2 className="section-title">Outcomes first</h2>
      <p className="section-intro">
        Five pieces of work, each with the problem, what I did, and what changed. Numbers come from the work itself.
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        {profile.projects.map((project, index) => (
          <article
            key={project.slug}
            id={`work-${project.slug}`}
            className={`card ${index === 0 ? 'md:col-span-2' : ''}`}
          >
            <p className="text-sm text-[var(--text-muted)] mb-2">{pillarTitles[project.pillar]}</p>
            <h3 className="text-xl font-semibold mb-3">{project.name}</h3>
            <p className="font-display text-lg text-[var(--accent)] mb-4">{project.impact}</p>
            <dl className="space-y-3 text-[var(--text-secondary)]">
              <div>
                <dt className="font-semibold text-[var(--text-primary)]">Problem</dt>
                <dd>{project.problem}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--text-primary)]">What I did</dt>
                <dd>{project.solution}</dd>
              </div>
            </dl>
            {caseStudySlugs.has(project.slug) && (
              <a href={`/work/${project.slug}/`} className="link inline-flex items-center gap-1 font-semibold mt-5">
                Read the case study
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
