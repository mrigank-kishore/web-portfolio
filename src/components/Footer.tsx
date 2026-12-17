import { profile } from '@/data/profile'
import activity from '@/data/activity.json'
import mediumFeed from '@/data/medium-feed.json'
import Monogram from '@/components/Monogram'

const formatDate = (date: string, withDay = false) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    ...(withDay ? { day: 'numeric' } : {}),
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })

export default function Footer() {
  const latestArticle = mediumFeed[0]
  const links = [
    { label: 'Email', href: `mailto:${profile.email}` },
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'GitHub', href: profile.github },
    { label: 'Medium', href: profile.medium },
    { label: 'Resume', href: '/resume/' },
  ]

  return (
    <footer data-bp="<Footer /> · built at deploy time" className="border-t border-[var(--border)]">
      <div className="px-4 sm:px-6 py-12 max-w-6xl mx-auto grid gap-8 md:grid-cols-3 text-sm">
        <div>
          <p className="flex items-center gap-2 font-display text-lg font-semibold mb-2">
            <Monogram size={24} />
            {profile.name}
          </p>
          <p className="text-[var(--text-secondary)]">{profile.role}, {profile.location}.</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="text-[var(--text-secondary)] hover:text-[var(--accent)]"
                  data-goatcounter-click={`footer-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-1 text-[var(--text-muted)]">
          {activity.github && (
            <p>
              Last shipped:{' '}
              <a href={activity.github.url} target="_blank" rel="noopener noreferrer" className="link">
                {activity.github.repo}
              </a>{' '}
              · {formatDate(activity.github.date)}
            </p>
          )}
          {latestArticle && (
            <p>
              Latest article:{' '}
              <a href={latestArticle.url} target="_blank" rel="noopener noreferrer" className="link">
                {latestArticle.title}
              </a>
            </p>
          )}
        </div>
      </div>
      <div className="px-4 sm:px-6 pb-10 max-w-6xl mx-auto flex flex-wrap justify-between gap-2 text-xs text-[var(--text-muted)]">
        <p>
          Built and hosted by me: Next.js on GitHub Pages, DNS on Cloudflare · Updated {formatDate(activity.builtAt, true)}
        </p>
        <p title="Try it on a keyboard">
          <kbd className="font-mono">↑↑↓↓←→←→BA</kbd>
        </p>
      </div>
    </footer>
  )
}
