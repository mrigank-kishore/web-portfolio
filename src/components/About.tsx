import { ChevronDown } from 'lucide-react'
import { profile } from '@/data/profile'

export default function About() {
  return (
    <section id="about" data-bp="<About /> · server component" className="section">
      <p className="eyebrow">About</p>
      <h2 className="section-title">How I got here</h2>
      <div className="grid gap-12 lg:grid-cols-3">
        <div className="lg:col-span-1 space-y-6">
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed">{profile.summary}</p>
          <ul className="space-y-3 text-[var(--text-secondary)]">
            {profile.strengths.map((strength) => (
              <li key={strength} className="flex gap-2">
                <span aria-hidden="true" className="text-[var(--accent)]">→</span>
                {strength}
              </li>
            ))}
          </ul>
        </div>

        {/* The career as a metro line, newest stop first; the current one is filled in, like on the hero map. */}
        <ol className="route lg:col-span-2 space-y-8 self-start">
          {profile.timeline.map((item) => (
            <li key={item.organisation} className={`route-stop ${item.period.endsWith('now') ? 'route-stop-now' : ''}`}>
              <p className="text-sm text-[var(--text-muted)]">{item.period}</p>
              <h3 className="text-lg font-semibold mb-1">{item.organisation}</h3>
              <p className="text-[var(--text-secondary)]">{item.summary}</p>
              {item.achievements.length > 0 && (
                <details className="group mt-2">
                  <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-sm font-medium text-[var(--accent)] [&::-webkit-details-marker]:hidden">
                    What I did
                    <ChevronDown size={16} aria-hidden="true" className="transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="mt-3 list-disc pl-5 space-y-2 text-[var(--text-secondary)]">
                    {item.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                </details>
              )}
            </li>
          ))}
        </ol>
      </div>

      <div className="card grid gap-8 md:grid-cols-3 mt-16">
        <div className="md:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Certifications</h3>
          <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {profile.certifications.map((certification) => (
              <li key={certification.name}>
                <span className="block text-[var(--text-primary)]">{certification.name}</span>
                <span className="block text-sm text-[var(--text-muted)]">
                  {certification.issuer} · {certification.dates}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Education</h3>
          <p className="text-[var(--text-secondary)]">{profile.education}</p>
        </div>
      </div>

      {profile.recommendations.length > 0 && (
        <div className="mt-16">
          <h3 className="text-lg font-semibold mb-4">What colleagues say</h3>
          <ul className="space-y-6">
            {profile.recommendations.map((item) => (
              <li key={item.name}>
                <figure className="border-l-2 border-[var(--accent)] pl-6">
                  <blockquote className="font-display text-2xl leading-snug text-[var(--text-primary)]">“{item.quote}”</blockquote>
                  <figcaption className="mt-3 text-sm text-[var(--text-muted)]">
                    <span className="font-semibold text-[var(--text-secondary)]">{item.name}</span> · {item.context}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <a
            href="https://www.linkedin.com/in/mrvarma/details/recommendations/"
            target="_blank"
            rel="noopener noreferrer"
            className="link mt-6 inline-block text-sm"
          >
            Read all recommendations on LinkedIn
          </a>
        </div>
      )}
    </section>
  )
}
