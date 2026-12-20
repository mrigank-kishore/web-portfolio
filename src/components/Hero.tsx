import { ArrowRight, FileText, Github, Linkedin } from 'lucide-react'
import { profile } from '@/data/profile'
import MetroMap from '@/components/MetroMap'

export default function Hero() {
  return (
    <section id="home" data-bp="<Hero /> · server component" className="px-4 sm:px-6 pt-28 pb-16 md:pt-36 md:pb-24 max-w-6xl mx-auto">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="eyebrow">{profile.role}</p>
          <h1 className="font-display text-5xl md:text-6xl font-semibold tracking-tight text-[var(--text-primary)] mb-6">
            {profile.name}
          </h1>
          <p className="text-xl text-[var(--text-secondary)] leading-relaxed mb-6">{profile.tagline}</p>
          <p className="flex items-start gap-2 text-[var(--text-secondary)] mb-8">
            <span className="mt-2 h-2 w-2 rounded-full bg-[var(--accent)] shrink-0" aria-hidden="true" />
            <span>{profile.status}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            <a href="#work" className="btn-primary max-sm:px-3 max-sm:text-sm lg:max-xl:px-4 lg:max-xl:text-sm">
              See the work
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="/resume/" className="btn-secondary max-sm:px-3 max-sm:text-sm lg:max-xl:px-4 lg:max-xl:text-sm" data-goatcounter-click="hero-resume">
              <FileText size={18} aria-hidden="true" className="max-sm:hidden" />
              Resume
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary !px-3 max-sm:!px-2.5 lg:max-xl:!px-2.5"
              data-goatcounter-click="hero-linkedin"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} aria-hidden="true" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary !px-3 max-sm:!px-2.5 lg:max-xl:!px-2.5"
              data-goatcounter-click="hero-github"
              aria-label="GitHub"
            >
              <Github size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="lg:col-span-7">
          <MetroMap />
        </div>
      </div>
    </section>
  )
}
