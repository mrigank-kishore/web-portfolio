import { ArrowUpRight, Github } from 'lucide-react'
import { profile } from '@/data/profile'

// Full-width contrasting band, so the hands-on work stands apart from the rest of the page.
export default function Labs() {
  return (
    <div className="band" data-bp="<Labs /> · dark band">
      <section id="labs" className="section">
        <p className="eyebrow">Open source and labs</p>
        <h2 className="section-title">Things I build in public</h2>
        <p className="section-intro">Working code you can run, not slides.</p>
        <div className="grid gap-6 md:grid-cols-2">
          {profile.labs.map((lab) => (
            <a
              key={lab.name}
              href={lab.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex flex-col transition-colors hover:border-[var(--accent)]"
              data-goatcounter-click={`lab-${lab.name}`}
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <h3 className="flex items-center gap-2 text-lg font-semibold break-all font-mono">
                  <Github size={20} aria-hidden="true" className="shrink-0" />
                  {lab.name}
                </h3>
                <ArrowUpRight size={20} aria-hidden="true" className="shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent)]" />
              </div>
              <p className="text-[var(--text-secondary)] mb-3">{lab.description}</p>
              <p className="text-sm text-[var(--text-primary)] mb-4">
                <span className="font-semibold">Shows: </span>
                {lab.shows}
              </p>
              <ul className="mt-auto flex flex-wrap gap-2" aria-label={`${lab.name} stack`}>
                {lab.stack.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
