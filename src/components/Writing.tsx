import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/data/profile'
import mediumFeed from '@/data/medium-feed.json'

interface Entry {
  title: string
  url?: string
  meta: string
}

const monthYear = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' })

// Upcoming items (from profile.ts) first, then published Medium articles, newest first.
const entries: Entry[] = [
  ...profile.writing.map((item) => ({ title: item.title, url: item.url, meta: `${item.venue} · ${item.status}` })),
  ...mediumFeed.map((article) => ({ title: article.title, url: article.url, meta: `Medium · ${monthYear(article.date)}` })),
]

export default function Writing() {
  return (
    <section id="writing" data-bp="<Writing /> · server component" className="section">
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
        {entries.map((item) => {
          const content = (
            <>
              <span>
                <span className="block text-lg font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                  {item.title}
                </span>
                <span className="block text-sm text-[var(--text-muted)] mt-1">{item.meta}</span>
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
                  className="group flex items-center justify-between gap-4 py-5"
                  data-goatcounter-click="writing-article"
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
