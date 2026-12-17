import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/data/profile'

export default function Writing() {
  return (
    <section id="writing" className="section">
      <p className="eyebrow">Writing</p>
      <h2 className="section-title">Ideas, written down</h2>
      <p className="section-intro">
        On platform engineering, governance and AI-assisted delivery. More on{' '}
        <a href={profile.medium} target="_blank" rel="noopener noreferrer" className="link">
          Medium
        </a>
        .
      </p>
      <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {profile.writing.map((item) => {
          const content = (
            <>
              <span>
                <span className="block text-lg font-semibold text-[var(--text-primary)]">{item.title}</span>
                <span className="block text-sm text-[var(--text-muted)] mt-1">
                  {item.venue} · {item.status}
                </span>
              </span>
              {item.url && (
                <ArrowUpRight size={20} aria-hidden="true" className="shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent)]" />
              )}
            </>
          )
          return (
            <li key={item.title}>
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-5 hover:text-[var(--accent)]"
                >
                  {content}
                </a>
              ) : (
                <div className="flex items-center justify-between gap-4 py-5">{content}</div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
