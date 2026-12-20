import { ArrowRight } from 'lucide-react'
import { profile } from '@/data/profile'
import { caseStudySlugs } from '@/data/case-studies'
import { lineColor } from '@/data/metro'

const pillarTitles = Object.fromEntries(profile.pillars.map((pillar) => [pillar.id, pillar.title]))

// Large outcome rows: the outcome is the headline, the problem one line under it.
// The full story lives on each case-study page.
export default function Work() {
  return (
    <section id="work" data-bp="<Work /> · server component" className="section">
      <p className="eyebrow">Selected work</p>
      <h2 className="section-title">Outcomes first</h2>
      <p className="section-intro">
        {profile.projects.length} pieces of work. Each links to the full story: the problem, what I did, the architecture
        and what changed.
      </p>
      <ol className="border-t border-[var(--border)]">
        {profile.projects.map((project, index) => {
          const hasCaseStudy = caseStudySlugs.has(project.slug)
          const Row = hasCaseStudy ? 'a' : 'div'
          return (
            <li key={project.slug} id={`work-${project.slug}`} className="border-b border-[var(--border)]">
              <Row
                {...(hasCaseStudy ? { href: `/work/${project.slug}/` } : {})}
                className="group grid gap-2 py-7 md:grid-cols-12 md:gap-6 md:items-baseline"
              >
                <span className="font-display text-sm text-[var(--text-muted)] md:col-span-1">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="md:col-span-4">
                  <span className="flex items-center gap-2 text-xs uppercase tracking-widest text-[var(--text-muted)] mb-1">
                    <span className="line-swatch" style={{ background: lineColor(project.pillar) }} aria-hidden="true" />
                    {pillarTitles[project.pillar]}
                  </span>
                  <span className="block text-xl font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {project.name}
                  </span>
                </span>
                <span className="md:col-span-6">
                  <span className="block font-display text-xl text-[var(--accent)] mb-1">{project.impact}</span>
                  <span className="block text-[var(--text-secondary)]">{project.problem}</span>
                </span>
                {hasCaseStudy && (
                  <span className="hidden md:flex md:col-span-1 justify-end text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors">
                    <ArrowRight size={22} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </span>
                )}
              </Row>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
