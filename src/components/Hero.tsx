import { ArrowRight, Github, Linkedin } from 'lucide-react'
import { profile } from '@/data/profile'

export default function Hero() {
  return (
    <section id="home" className="px-4 sm:px-6 pt-32 pb-16 md:pt-40 md:pb-24 max-w-6xl mx-auto">
      <p className="eyebrow">{profile.role}</p>
      <h1 className="font-display text-5xl md:text-7xl font-semibold tracking-tight text-[var(--text-primary)] mb-6">
        {profile.name}
      </h1>
      <p className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-3xl leading-relaxed mb-6">
        {profile.tagline}
      </p>
      <p className="inline-flex items-start gap-2 text-[var(--text-secondary)] mb-10">
        <span className="mt-2 h-2 w-2 rounded-full bg-[var(--accent)] shrink-0" aria-hidden="true" />
        <span>{profile.status}</span>
      </p>
      <div className="flex flex-col sm:flex-row gap-3 mb-16">
        <a href="#work" className="btn-primary">
          See the work
          <ArrowRight size={18} aria-hidden="true" />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary" data-goatcounter-click="hero-linkedin">
          <Linkedin size={18} aria-hidden="true" />
          LinkedIn
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-secondary" data-goatcounter-click="hero-github">
          <Github size={18} aria-hidden="true" />
          GitHub
        </a>
      </div>
      <dl className="grid grid-cols-2 md:grid-cols-5 gap-px overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--border)]">
        {profile.proof.map((item) => (
          <div key={item.label} className="bg-[var(--surface)] p-5 last:col-span-2 md:last:col-span-1">
            <dt className="sr-only">{item.label}</dt>
            <dd>
              <span className="block font-display text-2xl md:text-3xl font-semibold text-[var(--text-primary)]">
                {item.value}
              </span>
              <span className="block text-sm text-[var(--text-muted)] mt-1">{item.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
